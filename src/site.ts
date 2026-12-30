// The site's pages. Each page component passes its id to the nav, the footer and the kit loader;
// the server entry renders by route. vite.config.ts (the build's inputs) and scripts/prerender.mjs (the
// files it writes) list the same pages.
//
// 'articles' is both kinds of article page: the index (/articles/) and every article
// (/articles/<slug>/, one a folder in content/articles/). The nav marks "Articles" on all of them.
// 'shop' is the shop and its products' pages, /shop/so101/ and /shop/omx/, in the same way.
//
// The company pages, /about/ and /careers/, and the two legal documents, /privacy/ and /terms/, are
// linked from the footer, not the main nav.
export type PageId = 'home' | 'hardware' | 'academy' | 'platform' | 'shop' | 'articles' | 'about' | 'careers' | 'privacy' | 'terms'
export type StaticRoute =
  | '/' | '/hardware/' | '/academy/' | '/platform/' | '/shop/' | '/shop/so101/' | '/shop/omx/' | '/articles/'
  | '/about/' | '/careers/' | '/privacy/' | '/terms/'
export type Route = StaticRoute | `/articles/${string}/`

// Where the site lives, for the addresses that must be absolute (canonical links, share tags, JSON-LD).
// VITE_SITE_URL overrides it for a build (src/entry-server.tsx).
export const SITE_ORIGIN = 'https://www.prokits.in'

// A section of the home page: a plain #id on the home page itself, the root-absolute address elsewhere,
// so the home page's own links stay as they were.
export function homeHref(page: PageId, hash: `#${string}`): string {
  return page === 'home' ? hash : `/${hash}`
}

// The main action, "Book a Demo", is the form on the home page. From an inner page it names that page,
// so the form opens with "Interested in" already on it (src/sections/Demo.tsx reads ?interest=); the
// shop asks about hardware. An
// article is about none of the three, so from the articles (and the company and legal pages) the form
// opens with nothing chosen.
export function demoHref(page: PageId): string {
  if (page === 'home') return '#demo'
  if (page === 'hardware' || page === 'academy' || page === 'platform') return `/?interest=${page}#demo`
  if (page === 'shop') return '/?interest=hardware#demo'
  return '/#demo'
}
