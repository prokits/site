// Prerender: the page's static HTML into dist/index.html, where the client hydrates it.
// Runs after `vite build` (the client, into dist) and `vite build --ssr` (the SSR entry, into dist-ssr).
//
// The head is the source index.html's, byte for byte (Vite minifies inline <style>, and the :root block
// stays exactly as start.mjs printed it), with only the entry script swapped for the tags Vite built.
// React hydrates document.body itself, so the body holds exactly what renderToString printed: no
// whitespace text between or after its nodes (comments are fine: hydration skips them). The image
// preloads React's server renderer puts first go to the head, where they belong.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const srcHtml = readFileSync(path.join(root, 'index.html'), 'utf8')
const distPath = path.join(root, 'dist', 'index.html')
const built = readFileSync(distPath, 'utf8')
const ssrDir = path.join(root, 'dist-ssr')
const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

// the tags Vite injected for the app (its module, its CSS, any preloads), in its order
const appTags = built.match(/<(?:script|link)\b[^>]*\b(?:src|href)="\/app\/[^"]+"[^>]*>(?:<\/script>)?/g) || []
if (!appTags.some((t) => t.startsWith('<script'))) throw new Error('prerender: no built app module in dist/index.html')

const entry = '<script type="module" src="/src/main.tsx"></script>'
const m = srcHtml.match(/^([\s\S]*?<\/head>\s*)<body([^>]*)>([\s\S]*?)<\/body>/)
if (!m || !m[1].includes(entry)) throw new Error('prerender: index.html has no entry script or no <body>')
const [, srcHead, bodyAttrs, srcBody] = m
if (!srcBody.includes('<!--app-->')) throw new Error('prerender: no <!--app--> mark in the body')

let app = render()
const hoisted = []
app = app.replace(/^(?:<link\b[^>]*\/?>)+/, (links) => {
  hoisted.push(...links.match(/<link\b[^>]*\/?>/g))
  return ''
})
if (!/^<header class="nav"/.test(app)) throw new Error('prerender: the page does not start with header.nav')

const head = srcHead.replace(entry, [...appTags, ...hoisted].join('\n'))
const comments = (srcBody.match(/<!--(?!app-->)[\s\S]*?-->/g) || []).join('')
writeFileSync(distPath, `${head}<body${bodyAttrs}>${comments}${app}</body></html>`)
rmSync(ssrDir, { recursive: true, force: true })
console.log(`prerender: dist/index.html, ${app.length} characters of markup in <body>, ${hoisted.length} preloads to the head`)
