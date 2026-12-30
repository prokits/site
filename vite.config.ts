import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Connect, type Plugin } from 'vite'
import { articles } from './scripts/articles/plugin.ts'
import { shareImages } from './scripts/share.ts'

const page = (file: string) => path.resolve(import.meta.dirname, file)

// The presentations, /presentation/<n>/ (presentation/<n>/index.html, src/entries/presentation-<n>.tsx):
// rendered in the browser only, so they are build inputs but not in the prerender. A static host sends
// /presentation/1 on to /presentation/1/ by itself; this does the same in `pnpm dev` and `pnpm preview`.
function presentationSlash(): Plugin {
  const redirect: Connect.NextHandleFunction = (req, res, next) => {
    const [pathname, query] = (req.url ?? '').split('?')
    if (/^\/presentation\/\d+$/.test(pathname)) {
      res.statusCode = 301
      res.setHeader('Location', `${pathname}/${query ? `?${query}` : ''}`)
      res.end()
      return
    }
    next()
  }
  return {
    name: 'presentation-slash',
    configureServer(server) { server.middlewares.use(redirect) },
    configurePreviewServer(server) { server.middlewares.use(redirect) },
  }
}

// https://vite.dev/config/
// The kit lives as plain files in public/assets (copied byte for byte from the skill) and is never
// bundled: Vite's own output goes to dist/app, so dist/assets holds only the kit.
// Four static pages, each its own HTML file and entry: / (index.html, src/main.tsx) and /hardware/,
// /academy/, /platform/ (<page>/index.html, src/entries/<page>.tsx). scripts/prerender.mjs lists the
// same four. appType 'mpa' serves each folder's index.html in dev and answers an unknown path with a
// 404, as the static host will, instead of the home page.
//
// The articles (scripts/articles/plugin.ts): the index, /articles/ (articles/index.html,
// src/entries/articles.tsx), and one page an article, /articles/<slug>/, all built from one template
// (articles/_article.html, src/entries/article.tsx) that the prerender writes out once a slug. Each
// article's body is its own chunk (the manifest tells the prerender which, to preload it). The react
// plugin takes .mdx too, so an edit to an article's body updates the page in place in dev.
//
// The share images (src/share/) are drawn by the prerender; scripts/share.ts shows them at /share/ in dev.
export default defineConfig({
  plugins: [presentationSlash(), articles(), shareImages(), react({ include: /\.(mdx|[jt]sx?)$/ }), tailwindcss()],
  appType: 'mpa',
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    assetsDir: 'app',
    manifest: true,
    // Vite 8's name for rollupOptions (still accepted, but deprecated)
    rolldownOptions: {
      input: {
        index: page('index.html'),
        hardware: page('hardware/index.html'),
        academy: page('academy/index.html'),
        platform: page('platform/index.html'),
        shop: page('shop/index.html'),
        'shop-so101': page('shop/so101/index.html'),
        'shop-omx': page('shop/omx/index.html'),
        articles: page('articles/index.html'),
        article: page('articles/_article.html'),
        about: page('about/index.html'),
        careers: page('careers/index.html'),
        privacy: page('privacy/index.html'),
        terms: page('terms/index.html'),
        'presentation-1': page('presentation/1/index.html'),
      },
    },
  },
})
