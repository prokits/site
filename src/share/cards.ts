import { articles } from 'virtual:articles'
import { COVER, articleHref, readingLabel, type ArticleMeta } from '../articles/meta.ts'
import { privacy } from '../legal/privacy.tsx'
import { terms } from '../legal/terms.tsx'
import { OMX, PRODUCTS, SO101, fromPrice, photo, type Product } from '../shop/products.ts'
import type { Route, StaticRoute } from '../site.ts'

// What each page's share image says and shows: the picture a chat app or a social network puts beside a
// link to the page. How it looks is src/share/ShareCard.tsx, and src/share/render.tsx draws it. The
// prerender writes each one to dist/share/ with the tags that name it, and /share/ in `pnpm dev` shows
// them all (scripts/share.ts).

export const SHARE_SIZE = { width: 1200, height: 630 } as const

/** A picture and where it goes, in the card's own pixels. It may run past the card's edges. Keep the
    subject on the right: the logo and the headline are on the left. */
export type Placed = {
  /** a path from public/ */
  src: string
  x: number
  y: number
  width: number
  /** the file's width divided by its height */
  ratio: number
  /** 1 leaves the picture as it is. Darken a bright photograph until the white headline reads on it */
  brightness?: number
  contrast?: number
  mirror?: boolean
  /** a CSS clip-path, to show part of the picture */
  clip?: string
}

// `alt` says what the picture shows, for people who can't see it.
export type Picture = { alt: string } & (
  /** a photograph that covers the card, with the light over it */
  | { kind: 'photo'; shot: Placed }
  /** things cut out on a transparent ground, in front of a studio wall that is brightest `wall` percent
      across */
  | { kind: 'cutouts'; shots: Placed[]; wall: number }
  /** a window of the software, running off the card's right and bottom edges. x and y are within the window */
  | { kind: 'window'; shot: Placed }
)

export type Card = {
  headline: string
  /** one short line under the headline */
  line?: string
  picture?: Picture
}

// The deck is drawn in the browser only, so it is not a Route, but its link is shared too.
type CardRoute = StaticRoute | '/presentation/1/'

const hasPrice = ({ variants }: Pick<Product, 'variants'>) => variants.some((v) => v.price !== undefined)

// The kits' pictures are 1200x900 (src/shop/products.ts), both arms in one. These grades set the two kits'
// blacks to one level under the card's light.
const so101 = { src: photo('so101-assembled').src, ratio: 4 / 3, brightness: 1.12, contrast: 1.08 }
const omx = { src: photo('omx-assembled').src, ratio: 4 / 3, brightness: 0.92, contrast: 1.15 }

// `unpriced` is the second line until the kit has a price.
const kitCard = (kit: Product, shot: Placed, unpriced: string): Card => ({
  headline: kit.name,
  line: hasPrice(kit) ? `${fromPrice(kit)}, including GST` : unpriced,
  picture: { kind: 'cutouts', wall: 64, shots: [shot], alt: kit.variants[0].alt },
})

const everyVariant = { variants: PRODUCTS.flatMap((p) => p.variants) }

// One a page: a page without a card does not type-check.
const CARDS: Record<CardRoute, Card> = {
  '/': {
    headline: 'Robotics and AI labs for colleges.',
    picture: {
      kind: 'cutouts',
      wall: 70,
      shots: [{ src: '/media/share/arm.webp', x: 56, y: -46, width: 1290, ratio: 16 / 9 }],
      alt: 'A black and silver robot arm with a two-finger gripper.',
    },
  },
  '/hardware/': {
    headline: 'Hardware for the robotics lab.',
    picture: {
      kind: 'photo',
      shot: { src: '/media/hw-hero.webp', x: 0, y: -130, width: 1200, ratio: 3 / 2, brightness: 1.9 },
      alt: 'A silver robot arm with a soft gripper.',
    },
  },
  '/academy/': {
    headline: 'Learn robotics by building robots.',
    line: 'Workshops, courses and faculty training',
    picture: {
      kind: 'photo',
      shot: { src: '/media/ac-projects.webp', x: -260, y: -80, width: 1460, ratio: 3 / 2, brightness: 0.88 },
      alt: 'A person in safety glasses tightens a screw on a small robot at a workbench.',
    },
  },
  '/platform/': {
    headline: 'Software that runs your robotics lab.',
    picture: {
      kind: 'window',
      shot: { src: '/media/share/platform-window.webp', x: 0, y: 0, width: 1606, ratio: 2560 / 1020 },
      alt: 'A lab session in the software: a list of stations, each marked running, idle, offline or needing attention.',
    },
  },
  '/shop/': {
    headline: hasPrice(everyVariant) ? `Robot arm kits, ${fromPrice(everyVariant).replace('From', 'from')}.` : 'Robot arm kits.',
    picture: {
      kind: 'cutouts',
      wall: 64,
      // the follower arm of each kit, cut from the picture of the pair
      shots: [
        { ...so101, x: 240, y: 74, width: 740, clip: 'polygon(0% 0%, 78% 0%, 78% 37%, 64% 41%, 45% 41%, 36% 60%, 0% 60%)' },
        { ...omx, x: 742, y: -12, width: 880, clip: 'polygon(0% 0%, 47% 0%, 52% 30%, 52% 88%, 0% 88%)' },
      ],
      alt: 'Two small robot arms side by side, the follower arms of the SO101 and OMX kits.',
    },
  },
  '/shop/so101/': kitCard(SO101, { ...so101, x: 424, y: -14, width: 800 }, 'A leader and follower pair of open-source arms'),
  '/shop/omx/': kitCard(OMX, { ...omx, x: 452, y: -8, width: 800 }, 'The leader and follower pair from ROBOTIS'),
  '/articles/': {
    headline: 'Practical robotics articles.',
    picture: {
      kind: 'photo',
      shot: { src: '/media/hw-edge.webp', x: -90, y: -150, width: 1380, ratio: 4 / 3, brightness: 1.1, mirror: true },
      alt: 'A small microcontroller board, close up, on a dark surface.',
    },
  },
  '/about/': {
    headline: 'We work with robots every day.',
    picture: {
      kind: 'photo',
      shot: { src: '/media/hw-band.webp', x: 0, y: -236, width: 1300, ratio: 3 / 2, mirror: true },
      alt: 'Hands solder a small circuit board held in a clamp at a dark workbench.',
    },
  },
  '/careers/': {
    headline: 'Build robotics labs for colleges.',
    picture: {
      kind: 'photo',
      shot: { src: '/media/hw-lab.webp', x: 0, y: -190, width: 1240, ratio: 4 / 3, brightness: 1.15 },
      alt: 'An oscilloscope and a signal generator on a lab bench.',
    },
  },
  '/privacy/': { headline: privacy.title },
  '/terms/': { headline: terms.title },
  '/presentation/1/': {
    headline: 'Robotics and AI labs for India’s schools and colleges.',
    picture: {
      kind: 'photo',
      shot: { src: '/media/ac-hero.webp', x: 0, y: -100, width: 1200, ratio: 3 / 2, brightness: 0.68 },
      alt: 'Three people in safety glasses work on a small robot at a bench.',
    },
  },
}

// Where an article's cover goes. A cover's subject is near its centre (CREDITS.md), so this puts it right
// of the card's centre, and a little darker than the photograph, for the title. A cover that needs its own
// place or brightness has it below, by slug.
const COVER_PLACE = { x: 0, y: -55, width: 1480, brightness: 0.8 }
const COVER_PLACES: Record<string, Partial<Placed> | undefined> = {
  'uart-vs-spi': { x: -30, y: 0, width: 1260, brightness: 1 },
  'quadrature-encoders': { y: -150, width: 1560, brightness: 0.72 },
  'pid-position-loop': { y: -110, brightness: 1 },
}

const articleCard = (meta: ArticleMeta): Card => ({
  // set this large, a typewriter's apostrophe shows
  headline: meta.title.replaceAll("'", '’'),
  line: `${meta.author}, ${readingLabel(meta.minutes)}`,
  picture: {
    kind: 'photo',
    shot: { src: meta.share, ratio: COVER.width / COVER.height, ...COVER_PLACE, ...COVER_PLACES[meta.slug] },
    alt: meta.coverAlt,
  },
})

// og:image:alt: the card's words, then what its picture shows.
const altOf = ({ headline, line, picture }: Card) =>
  [headline, line, picture?.alt].flatMap((s) => (s ? (/[.!?]$/.test(s) ? s : `${s}.`) : [])).join(' ')

export type ShareCardEntry = {
  route: Route | CardRoute
  /** the image's path on the site, which mirrors the page's: /shop/so101/ -> /share/shop/so101.jpg */
  src: string
  alt: string
  card: Card
}

// Every page's card, the articles' included (drafts only in `pnpm dev`, as in the index).
export function shareCards(): ShareCardEntry[] {
  const all: Array<[ShareCardEntry['route'], Card]> = [
    ...(Object.entries(CARDS) as Array<[CardRoute, Card]>),
    ...articles.map((a): [Route, Card] => [articleHref(a.slug), articleCard(a)]),
  ]
  return all.map(([route, card]) => ({
    route,
    src: `/share/${route === '/' ? 'home' : route.slice(1, -1)}.jpg`,
    alt: altOf(card),
    card,
  }))
}
