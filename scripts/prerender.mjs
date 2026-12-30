// Prerender: each page's static HTML into dist/<page>/index.html, where the client hydrates it.
// Runs after `vite build` (the client, every page, into dist) and `vite build --ssr` (the SSR entry,
// into dist-ssr).
//
// Each page keeps the head Vite built for it. React hydrates document.body itself, so the body holds
// exactly what renderToString printed, with no whitespace text between or after its nodes (comments
// are fine, hydration skips them). Move the server renderer's image preloads to the head.
//
// The articles: the index (articles/index.html) like the four, and one page an article the build
// publishes (src/entry-server.tsx articlePages: drafts are left out), all written from one template,
// articles/_article.html, with that article's own head tags at its <!--article-head--> mark and a
// modulepreload of its body's chunk (found in Vite's manifest). The template itself and the manifest
// are removed from dist/ at the end.
//
// The share images: every page's card (src/share/) is drawn into dist/share/, and its tags are written
// into the page's head here, in one place. The presentations are not prerendered, but they get theirs too.
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, rmSync, mkdirSync, existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')
const { render, articlePages, shareCards, renderShareImage, shareSize, siteOrigin } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const manifestPath = path.join(dist, '.vite', 'manifest.json')
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {}

const ARTICLE_TEMPLATE = 'articles/_article.html'
const HEAD_MARK = '<!--article-head-->'

// a dynamic chunk and the chunks it imports, as modulepreload tags
function preloadsFor(source) {
  const seen = new Set()
  const walk = (key) => {
    const chunk = manifest[key]
    if (!chunk || seen.has(chunk.file)) return
    seen.add(chunk.file)
    for (const k of chunk.imports || []) walk(k)
  }
  walk(source)
  if (!seen.size) throw new Error(`prerender: no chunk for ${source} in Vite's manifest`)
  return [...seen].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`)
}

const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const cards = new Map(shareCards().map((c) => [c.route, c]))

// Draws a page's share image into dist/share/ and returns the tags for its head. Apps keep a preview by
// the image's address, so the address carries a hash of the file: a changed card gets a new one.
async function shareTags(route) {
  const card = cards.get(route)
  if (!card) throw new Error(`prerender ${route}: no share card in src/share/cards.ts`)
  const jpeg = await renderShareImage(card, (file) => readFileSync(path.join(root, file)))
  const file = path.join(dist, card.src)
  mkdirSync(path.dirname(file), { recursive: true })
  writeFileSync(file, jpeg)
  const version = createHash('sha256').update(jpeg).digest('hex').slice(0, 8)
  return [
    ['og:site_name', 'Prokits'],
    ['og:url', siteOrigin + route],
    ['og:image', `${siteOrigin}${card.src}?v=${version}`],
    ['og:image:type', 'image/jpeg'],
    ['og:image:width', shareSize.width],
    ['og:image:height', shareSize.height],
    ['og:image:alt', card.alt],
  ].map(([property, content]) => `<meta property="${property}" content="${attr(String(content))}">`).join('\n')
}

// The pages: the route render() takes, the source HTML (relative to the project, and to dist/ for the
// built file), the entry script it names, and for an article where it is written, its head and preloads.
// vite.config.ts lists the same source HTML files as its inputs.
const PAGES = [
  { route: '/', html: 'index.html', entry: '/src/main.tsx' },
  { route: '/hardware/', html: 'hardware/index.html', entry: '/src/entries/hardware.tsx' },
  { route: '/academy/', html: 'academy/index.html', entry: '/src/entries/academy.tsx' },
  { route: '/platform/', html: 'platform/index.html', entry: '/src/entries/platform.tsx' },
  { route: '/shop/', html: 'shop/index.html', entry: '/src/entries/shop.tsx' },
  { route: '/shop/so101/', html: 'shop/so101/index.html', entry: '/src/entries/shop-so101.tsx' },
  { route: '/shop/omx/', html: 'shop/omx/index.html', entry: '/src/entries/shop-omx.tsx' },
  { route: '/articles/', html: 'articles/index.html', entry: '/src/entries/articles.tsx' },
  { route: '/about/', html: 'about/index.html', entry: '/src/entries/about.tsx' },
  { route: '/careers/', html: 'careers/index.html', entry: '/src/entries/careers.tsx' },
  { route: '/privacy/', html: 'privacy/index.html', entry: '/src/entries/privacy.tsx' },
  { route: '/terms/', html: 'terms/index.html', entry: '/src/entries/terms.tsx' },
  ...articlePages().map((a) => ({
    route: a.route,
    html: ARTICLE_TEMPLATE,
    out: `articles/${a.slug}/index.html`,
    entry: '/src/entries/article.tsx',
    head: a.head,
    preloads: preloadsFor(a.source),
  })),
]

for (const { route, html, out = html, entry, head: ownHead, preloads = [] } of PAGES) {
  const srcHtml = readFileSync(path.join(root, html), 'utf8')
  const built = readFileSync(path.join(dist, html), 'utf8')
  const where = `prerender ${route}`

  // the tags Vite injected for this page's app (its module, its CSS, any preloads), in its order
  const appTags = built.match(/<(?:script|link)\b[^>]*\b(?:src|href)="\/app\/[^"]+"[^>]*>(?:<\/script>)?/g) || []
  if (!appTags.some((t) => t.startsWith('<script'))) throw new Error(`${where}: no built app module in dist/${html}`)
  const ownPreloads = preloads.filter((p) => !appTags.some((t) => t.includes(p.match(/href="([^"]+)"/)[1])))

  const tag = `<script type="module" src="${entry}"></script>`
  const m = srcHtml.match(/^([\s\S]*?<\/head>\s*)<body([^>]*)>([\s\S]*?)<\/body>/)
  if (!m || !m[1].includes(tag)) throw new Error(`${where}: ${html} has no entry script ${entry} or no <body>`)
  const [, srcHead, bodyAttrs, srcBody] = m
  if (!srcBody.includes('<!--app-->')) throw new Error(`${where}: no <!--app--> mark in the body of ${html}`)
  if (ownHead !== undefined && !srcHead.includes(HEAD_MARK)) throw new Error(`${where}: no ${HEAD_MARK} mark in the head of ${html}`)

  let app = await render(route)
  const hoisted = []
  app = app.replace(/^(?:<link\b[^>]*\/?>)+/, (links) => {
    hoisted.push(...links.match(/<link\b[^>]*\/?>/g))
    return ''
  })
  if (!/^<header class="nav(?: |")/.test(app)) throw new Error(`${where}: the page does not start with header.nav`)

  let head = srcHead.replace(tag, [...appTags, ...ownPreloads, ...hoisted].join('\n'))
  if (ownHead !== undefined) head = head.replace(HEAD_MARK, ownHead)
  const share = await shareTags(route)
  head = head.replace('</head>', () => `<link rel="canonical" href="${siteOrigin}${route}">\n${share}\n</head>`)
  if (route === '/' && app.includes('mailto:hello@prokits.example')) {
    console.warn('Demo requests still use a placeholder. Set VITE_DEMO_ENDPOINT or VITE_DEMO_EMAIL before launch.')
  }
  // the company facts in src/company.ts that are still stand-ins (the legal entity, the address, the
  // grievance officer, the courts, the contact addresses)
  if (app.includes('[to be confirmed]') || /@prokits\.example\b/.test(app.replace('mailto:hello@prokits.example', ''))) {
    console.warn(`${where}: still prints a placeholder from src/company.ts. Fill it in before launch.`)
  }
  // the shop's pictures of kits Prokits didn't photograph (src/shop/products.ts, standIn)
  if (app.includes('data-photos="stand-in"')) {
    const credit = app.includes('so101-unassembled') ? ' The licence of so101-unassembled (CC BY 4.0) requires a credit that the page does not print.' : ''
    console.warn(`${where}: the product pictures are stand-ins. Replace them before launch (docs/maintenance.md, The shop).${credit}`)
  }
  const comments = (srcBody.match(/<!--(?!app-->)[\s\S]*?-->/g) || []).join('')
  mkdirSync(path.dirname(path.join(dist, out)), { recursive: true })
  writeFileSync(path.join(dist, out), `${head}<body${bodyAttrs}>${comments}${app}</body></html>`)
  console.log(`prerender: dist/${out}, ${app.length} characters of markup in <body>, ${hoisted.length + ownPreloads.length} preloads to the head`)
}

// the presentations: only the share image's tags are added to the page Vite built
for (const route of ['/presentation/1/']) {
  const file = path.join(dist, route, 'index.html')
  const share = await shareTags(route)
  writeFileSync(file, readFileSync(file, 'utf8').replace('</head>', () => `${share}\n</head>`))
}
console.log(`prerender: ${cards.size} share images in dist/share`)

rmSync(path.join(dist, ARTICLE_TEMPLATE), { force: true })
rmSync(path.join(dist, '.vite'), { recursive: true, force: true })
rmSync(ssrDir, { recursive: true, force: true })
