import { render } from 'takumi-js'
import { SHARE_SIZE, type ShareCardEntry } from './cards.ts'
import { ShareCard } from './ShareCard.tsx'

// Draws one page's share image as a JPEG: in the build (scripts/prerender.mjs, through
// src/entry-server.tsx) and for the dev server (scripts/share.ts). Neither this file nor Takumi is ever
// in the browser's bundle. It reads no files itself: the caller passes `read`, which takes a path from
// the project's root.

export type ReadFile = (file: string) => Uint8Array<ArrayBuffer>

const FONTS = {
  'Mona Sans': 'public/fonts/mona-sans.woff2',
  // the same typeface's Latin Extended half, for the ₹. No page loads it, so it is not in public/
  'Mona Sans Ext': 'src/share/mona-sans-latin-ext.woff2',
}

export async function renderShareImage({ route, card }: ShareCardEntry, read: ReadFile): Promise<Uint8Array<ArrayBuffer>> {
  const fail = (message: string) => new Error(`share image for ${route}: ${message}`)
  return render(<ShareCard card={card} />, {
    ...SHARE_SIZE,
    format: 'jpeg',
    quality: 86,
    fonts: Object.entries(FONTS).map(([name, file]) => ({ name, data: read(file) })),
    images: {
      // every <img> of the card: its src is a path in public/
      fetch: async (src) => {
        try {
          return new Response(read(`public${src}`))
        } catch {
          throw fail(`cannot read the picture ${src} from public/`)
        }
      },
    },
    // a character none of the fonts has: Mona Sans would draw it as a GitHub logo
    loadFallbacks: (missing) => {
      throw fail(`the fonts have no "${missing.map((m) => m.grapheme).join('')}"`)
    },
  })
}
