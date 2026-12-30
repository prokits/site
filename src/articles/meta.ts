// What the site knows about an article before its body is loaded: its front matter, plus what
// scripts/articles/scan.ts works out from the body (the reading time and the "On this page" list).
// The scan runs in Node (the Vite plugin) and hands this to the pages as the virtual module
// `virtual:articles`, so the index lists every article without bundling a single body.
//
// Plain data and pure functions only: this file is imported by the browser bundle, by the server
// entry and by the Vite plugin, so it uses no DOM and no Node API.

// The site's seven subject areas, the only values `tag` may take (content/articles/README.md).
export const TAGS = [
  'Robotics and automation',
  'Artificial intelligence and machine learning',
  'Computer vision',
  'Embedded systems and IoT',
  'Autonomous systems',
  'Industrial automation',
  'Physical AI',
] as const

export type Tag = (typeof TAGS)[number]

// One `##` of the body: its id (the heading's own, so the link lands on it) and its words.
export type TocEntry = { id: string; text: string }

export type ArticleMeta = {
  // the folder's name, and the address: /articles/<slug>/
  slug: string
  title: string
  description: string
  // YYYY-MM-DD
  date: string
  author: string
  tag: Tag
  // the 1920x960 photograph the pages show (the WebP beside the front matter's cover when there is one),
  // and its 960x480 copy (the same file when the copy is missing)
  cover: string
  cover640?: string
  cover960: string
  // the front matter's cover as written, a JPEG: the picture on the article's share image
  // (src/share/cards.ts) and the image in its JSON-LD, since not every reader of that takes WebP
  share: string
  coverAlt: string
  featured: boolean
  draft: boolean
  // reading time in whole minutes, at 220 words a minute, code and figures not counted
  minutes: number
  toc: TocEntry[]
}

// The cover's two sizes (content/articles/README.md): every <img> of a cover carries them, so the
// browser reserves the box before the file arrives.
export const COVER = { width: 1920, height: 960 } as const
export const COVER_960 = { width: 960, height: 480 } as const

export const WORDS_PER_MINUTE = 220

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// 2026-12-12 -> "12 Dec 2026". By hand, not Intl: the server and the browser print the same string
// whatever their locale, so the prerendered date never differs from the hydrated one.
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

export function readingLabel(minutes: number): string {
  return `${minutes} min read`
}

// The address of an article's page.
export function articleHref(slug: string): `/articles/${string}/` {
  return `/articles/${slug}/`
}

// The author's initials for the byline's disc: "Tushar Gaurav" -> "TG".
export function initials(name: string): string {
  const parts = name.trim().split(/\s+/)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? '') : ''
  return (first + last).toUpperCase()
}

// The order of the index (and of "More articles"): the featured article first, then by date, newest
// first, then by title A to Z. The first of the list leads the index.
export function sortArticles<T extends Pick<ArticleMeta, 'featured' | 'date' | 'title'>>(list: T[]): T[] {
  return [...list].sort(
    (a, b) =>
      Number(b.featured) - Number(a.featured) ||
      (a.date < b.date ? 1 : a.date > b.date ? -1 : 0) ||
      a.title.localeCompare(b.title, 'en'),
  )
}
