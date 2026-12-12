import type { CSSProperties } from 'react'

// The cross-document view transition between the index and an article (src/pages/articles.css): each
// cover carries view-transition-name: cover-<slug> on the index, in the "More articles" rows and on the
// article, so the photograph grows from the list into the article's cover and back.

// The view-transition name of an article's cover, the same on the index, in the rows and on the article.
export function coverName(slug: string, named: boolean): CSSProperties | undefined {
  return named ? { viewTransitionName: `cover-${slug}` } : undefined
}

// A page names each article's cover once: the first picture of an article to ask gets the name.
export function namer(): (slug: string) => boolean {
  const seen = new Set<string>()
  return (slug) => (seen.has(slug) ? false : (seen.add(slug), true))
}
