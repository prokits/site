import type { ArticleMeta } from './meta.ts'

// Each article's own head tags, written where articles/_article.html has its <!--article-head-->
// mark: by the dev server for every request (scripts/articles/plugin.ts) and by the prerender for
// every built page (scripts/prerender.mjs, through src/entry-server.tsx), which adds the share image's
// tags as it does for every page. The rest of the head (the fonts, the palette, the kit's stylesheets) is
// the template's, the same for every article.

const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const text = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

export function articleTitle(meta: Pick<ArticleMeta, 'title'>): string {
  return `${meta.title} · Prokits`
}

export function articleHead(meta: ArticleMeta, origin: string): string {
  const title = articleTitle(meta)
  // JSON in a <script>: "<" escaped, so no "</script>" in a title or description can end it early
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    author: { '@type': 'Person', name: meta.author },
    image: origin + meta.share,
  }).replace(/</g, '\\u003c')

  return [
    `<title>${text(title)}</title>`,
    `<meta name="description" content="${attr(meta.description)}">`,
    `<meta name="author" content="${attr(meta.author)}">`,
    `<meta property="og:type" content="article">`,
    `<meta property="og:title" content="${attr(title)}">`,
    `<meta property="og:description" content="${attr(meta.description)}">`,
    `<meta property="article:published_time" content="${attr(meta.date)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json">${ld}</script>`,
  ].join('\n')
}
