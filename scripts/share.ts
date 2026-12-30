// The share images in `pnpm dev`: /share/<page>.jpg draws that page's card when it is asked for, through
// the dev server's own modules, so an edit to src/share/ or to an article's title shows on refresh; and
// /share/ is one plain page with all of them. The build has neither: it writes the images as files
// (scripts/prerender.mjs).
import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

// what the page needs of src/share/cards.ts's ShareCardEntry
type Entry = { route: string; src: string; alt: string }

const text = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const sheet = (cards: Entry[]) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Share images</title>
<style>
body { margin: 32px; font: 14px/1.5 system-ui, sans-serif; background: #e4e6e8; color: #111; }
main { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(480px, 100%), 1fr)); gap: 32px; }
figure { margin: 0; } img { display: block; width: 100%; aspect-ratio: 1200 / 630; background: #ccc; } p { margin: 8px 0 0; }
</style></head><body><main>
${cards.map(({ route, src, alt }) => `<figure><a href="${src}"><img src="${src}" alt=""></a><figcaption><p><a href="${route}">${route}</a></p><p>${text(alt)}</p></figcaption></figure>`).join('\n')}
</main></body></html>`

export function shareImages(): Plugin {
  return {
    name: 'prokits:share-images',
    apply: 'serve',
    configureServer(server) {
      const read = (file: string) => fs.readFileSync(path.join(server.config.root, file))
      server.middlewares.use(async (req, res, next) => {
        const pathname = (req.url ?? '').split(/[?#]/)[0]
        if (!pathname.startsWith('/share/')) return next()
        try {
          const { shareCards } = await server.ssrLoadModule('/src/share/cards.ts')
          const cards: Entry[] = shareCards()
          res.setHeader('Cache-Control', 'no-store')
          if (pathname === '/share/') {
            res.setHeader('Content-Type', 'text/html')
            return res.end(sheet(cards))
          }
          const entry = cards.find((c) => c.src === pathname)
          if (!entry) return next()
          const { renderShareImage } = await server.ssrLoadModule('/src/share/render.tsx')
          const jpeg = await renderShareImage(entry, read)
          res.setHeader('Content-Type', 'image/jpeg')
          res.end(jpeg)
        } catch (e) {
          next(e)
        }
      })
    },
  }
}
