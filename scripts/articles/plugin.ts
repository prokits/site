// The articles in Vite (vite.config.ts): content/articles/<slug>/index.mdx becomes /articles/<slug>/.
//
//   virtual:articles          every article's front matter and reading time (scan.ts), sorted, for the
//                             index and "More articles". Drafts in `pnpm dev`, never in `pnpm build`.
//   virtual:article-loaders   one dynamic import a slug, so an article page loads its own body and no
//                             other, and the index loads none.
//   *.mdx                     compiled by MDX with the site's syntax (markdown.ts) and HTML (rehype.ts):
//                             code highlighted and maths set at build time, nothing of either shipped.
//
// In dev, /articles/<slug>/ answers with articles/_article.html and that article's head (the site
// runs appType 'mpa', which serves only files that exist); an unknown slug falls through to Vite's
// 404. A change in an article's body updates the page in place (React Fast Refresh: the compiled
// module exports one component); a change in what the index shows (the front matter, a `##`, the
// reading time) or a new or removed article reloads the page. The build writes each article's page
// from the same template (scripts/prerender.mjs).
import fs from 'node:fs'
import path from 'node:path'
import { createProcessor } from '@mdx-js/mdx'
import rehypeKatex from 'rehype-katex'
import type { Plugin, ViteDevServer } from 'vite'
import { articleHead } from '../../src/articles/head.ts'
import { SITE_ORIGIN } from '../../src/site.ts'
import { remarkHeadingIds, syntaxPlugins } from './markdown.ts'
import { rehypeCode, rehypeGuardSafe, rehypeHeadingLinks, rehypeMathTidy } from './rehype.ts'
import { CONTENT_DIR, scanArticles, type Problem, type Scan } from './scan.ts'

const LIST_ID = 'virtual:articles'
const LOADERS_ID = 'virtual:article-loaders'
const resolved = (id: string) => `\0${id}`

// The template every article page starts from: its head, less the article's own tags.
export const ARTICLE_TEMPLATE = 'articles/_article.html'
export const HEAD_MARK = '<!--article-head-->'

const say = (p: Problem) => `${p.file}: ${p.message}`

export function articles(): Plugin[] {
  let root = process.cwd()
  let dev = false
  let scan: Scan = { articles: [], errors: [], warnings: [] }
  let contentDir = ''
  let reported = new Set<string>()

  // each warning once a run (the dev server rescans on every save)
  const report = (warn: (m: string) => void, s: Scan) => {
    for (const p of [...s.errors, ...s.warnings]) {
      const line = say(p)
      if (!reported.has(line)) warn(line)
      reported.add(line)
    }
  }
  const rescan = () => (scan = scanArticles(root, { drafts: dev }))

  const processor = (development: boolean) =>
    createProcessor({
      development,
      remarkPlugins: [...syntaxPlugins, remarkHeadingIds],
      rehypePlugins: [
        [rehypeKatex, { output: 'mathml', strict: 'ignore' }],
        rehypeMathTidy,
        rehypeCode,
        rehypeHeadingLinks,
        rehypeGuardSafe,
      ],
    })
  let compiler: ReturnType<typeof processor> | undefined

  const listModule = () => `export const articles = ${JSON.stringify(scan.articles)}\n`
  const loadersModule = () =>
    `export const loaders = {\n${scan.articles
      .map((a) => `  ${JSON.stringify(a.slug)}: () => import(${JSON.stringify(`/${CONTENT_DIR}/${a.slug}/index.mdx`)}),`)
      .join('\n')}\n}\n`

  const invalidate = (server: ViteDevServer) => {
    for (const id of [LIST_ID, LOADERS_ID]) {
      for (const env of Object.values(server.environments)) {
        const mod = env.moduleGraph.getModuleById(resolved(id))
        if (mod) env.moduleGraph.invalidateModule(mod)
      }
    }
  }

  const core: Plugin = {
    name: 'prokits:articles',
    enforce: 'pre',
    configResolved(config) {
      root = config.root
      dev = config.command === 'serve'
      contentDir = path.join(root, CONTENT_DIR) + path.sep
    },
    buildStart() {
      reported = new Set()
      rescan()
      if (dev) report((m) => this.warn(m), scan)
      else {
        for (const p of scan.warnings) this.warn(say(p))
        if (scan.errors.length) this.error(`articles:\n${scan.errors.map(say).join('\n')}`)
      }
    },
    resolveId(id) {
      if (id === LIST_ID || id === LOADERS_ID) return resolved(id)
    },
    load(id) {
      if (id === resolved(LIST_ID)) return listModule()
      if (id === resolved(LOADERS_ID)) return loadersModule()
    },
    async transform(code, id) {
      const file = id.split('?')[0]
      if (!file.endsWith('.mdx') || !file.startsWith(contentDir)) return
      compiler ??= processor(dev)
      const out = await compiler.process({ path: file, value: code })
      const rel = path.relative(root, file)
      for (const m of out.messages) this.warn(`${rel}: ${m.reason}`)
      return { code: String(out.value), map: null }
    },

    configureServer(server) {
      const log = (m: string) => server.config.logger.warn(`articles: ${m}`, { timestamp: true })
      // an article's address: the template with its head, through Vite's own HTML pipeline
      server.middlewares.use(async (req, res, next) => {
        const url = req.url ?? ''
        // the template is not a page of its own (the build does not ship it either)
        if (url.split(/[?#]/)[0] === `/${ARTICLE_TEMPLATE}`) {
          res.statusCode = 404
          return res.end()
        }
        const m = /^\/articles\/([^/?#]+)(\/?)(?:[?#].*)?$/.exec(url)
        if (!m || m[1].includes('.')) return next()
        const meta = scan.articles.find((a) => a.slug === m[1])
        if (!meta) return next()
        if (!m[2]) {
          res.statusCode = 301
          res.setHeader('Location', `/articles/${meta.slug}/`)
          return res.end()
        }
        try {
          const template = fs.readFileSync(path.join(root, ARTICLE_TEMPLATE), 'utf8')
          const html = await server.transformIndexHtml(url, template.replace(HEAD_MARK, articleHead(meta, SITE_ORIGIN)), req.originalUrl)
          res.setHeader('Content-Type', 'text/html')
          res.end(html)
        } catch (e) {
          next(e)
        }
      })
      // a new, removed or renamed article: scan again and reload (the watcher sees content/ already)
      const onFolder = (file: string) => {
        if (!file.startsWith(contentDir) || !file.endsWith(`${path.sep}index.mdx`)) return
        rescan()
        report(log, scan)
        invalidate(server)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', onFolder)
      server.watcher.on('unlink', onFolder)
    },

    hotUpdate({ type, file, server }) {
      if (this.environment.name !== 'client' || type !== 'update') return
      if (!file.startsWith(contentDir) || !file.endsWith('.mdx')) return
      // the body alone changed: the compiled module updates itself (Fast Refresh). What the index or
      // the contents list shows changed: the list module is stale, so reload the page.
      const before = JSON.stringify(scan.articles)
      rescan()
      report((m) => server.config.logger.warn(`articles: ${m}`, { timestamp: true }), scan)
      if (JSON.stringify(scan.articles) === before) return
      invalidate(server)
      this.environment.hot.send({ type: 'full-reload' })
      return []
    },
  }

  return [core]
}
