// Small helpers the engine shares (kept out of the component files, so each of those exports only
// components and fast refresh keeps working).

// a slide number as the deck prints it: two digits, "05"
export const two = (n: number) => String(n).padStart(2, '0')

// the phone's reading mode: the deck becomes a page that scrolls (deck.css has the same query)
export const READING_QUERY = '(max-width: 720px) and (orientation: portrait)'

// a slide's number from the address's hash (#5), within the deck, or null
export function hashIndex(hash: string, count: number): number | null {
  const n = Number.parseInt(hash.replace(/^#/, ''), 10)
  return Number.isFinite(n) && n >= 1 && n <= count ? n - 1 : null
}
