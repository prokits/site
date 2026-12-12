// The site's pages. Each page component passes its id to the nav, the footer and the kit loader;
// the server entry renders by route. vite.config.ts (the build's inputs) and scripts/prerender.mjs (the
// files it writes) list the same pages.
//
// 'articles' is both kinds of article page: the index (/articles/) and every article
// (/articles/<slug>/, one a folder in content/articles/). The nav marks "Articles" on all of them.
export type PageId = 'home' | 'hardware' | 'academy' | 'platform' | 'articles'
export type Route = '/' | '/hardware/' | '/academy/' | '/platform/' | '/articles/' | `/articles/${string}/`

// A section of the home page: a plain #id on the home page itself, the root-absolute address elsewhere,
// so the home page's own links stay as they were.
export function homeHref(page: PageId, hash: `#${string}`): string {
  return page === 'home' ? hash : `/${hash}`
}

// The main action, "Book a Demo", is the form on the home page. From an inner page it names that page,
// so the form opens with "Interested in" already on it (src/sections/Demo.tsx reads ?interest=). An
// article is about none of the three, so from the articles the form opens with nothing chosen.
export function demoHref(page: PageId): string {
  if (page === 'home') return '#demo'
  if (page === 'articles') return '/#demo'
  return `/?interest=${page}#demo`
}
