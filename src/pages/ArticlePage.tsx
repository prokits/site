import { useEffect, useRef } from 'react'
import type { MDXContent } from 'mdx/types'
import { articles } from 'virtual:articles'
import { Arrow } from '@/components/Arrow'
import { ArticleRow } from '@/articles/ArticleRow.tsx'
import { coverName, namer } from '@/articles/covers.ts'
import { COVER, formatDate, initials, readingLabel, type ArticleMeta } from '@/articles/meta.ts'
import { mdxComponents } from '@/articles/mdx.ts'
import { TocList } from '@/articles/Toc.tsx'
import { useReading } from '@/articles/useReading.ts'
import { loadKit } from '@/kit.ts'
import { vars } from '@/lib/utils'
import { Closing } from '@/sections/Closing.tsx'
import { Nav } from '@/sections/Nav.tsx'

// /articles/<slug>/ (.taste-skill/plan-articles.md, "The article"): the header (breadcrumb, title,
// description, byline, cover), then the body in a 12-column grid with "On this page" beside it, then
// two more articles and the closing footer. The kit sizes every main > section to whole screens, so
// nothing here is a <section>: an article is as long as it is.
//
// `Content` is this article's compiled MDX, loaded on its own (src/entries/article.tsx); `meta` is its
// front matter and reading time from the scan (virtual:articles).
export default function ArticlePage({ meta, Content }: { meta: ArticleMeta; Content: MDXContent }) {
  useEffect(() => {
    loadKit('articles')
  }, [])

  const details = useRef<HTMLDetailsElement>(null)
  const { prose, bar, active } = useReading(meta.toc)

  const named = namer()
  const coverStyle = { ...vars({ '--i': 4 }), ...coverName(meta.slug, named(meta.slug)) }
  const more = articles.filter((a) => a.slug !== meta.slug).slice(0, 2)
  const toc = meta.toc

  return (
    <>
      <Nav page="articles" />
      <main id="top" className="ar">
        <div className="ar-progress" aria-hidden="true">
          <span ref={bar} />
        </div>
        <article className="ar-article" aria-labelledby="ar-title">
          <header className="wrap ar-head">
            <nav className="crumbs t-small" aria-label="Breadcrumb" data-rise="" style={vars({ '--i': 0 })}>
              <a className="crumbs__home" href="/articles/">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M7.5 2.5 4 6l3.5 3.5" />
                </svg>
                Articles
              </a>
              <span className="muted" aria-hidden="true">
                /
              </span>
              <span className="muted">{meta.tag}</span>
            </nav>
            <h1 id="ar-title" className="ar-head__title" data-rise="" style={vars({ '--i': 1 })}>
              {meta.title}
            </h1>
            <p className="ar-head__desc" data-rise="" style={vars({ '--i': 2 })}>
              {meta.description}
            </p>
            <div className="byline" data-rise="" style={vars({ '--i': 3 })}>
              <span className="byline__disc" aria-hidden="true">
                {initials(meta.author)}
              </span>
              <span className="byline__text">
                <span className="byline__name">{meta.author}</span>
                <span className="byline__meta">
                  <time dateTime={meta.date}>{formatDate(meta.date)}</time> · {readingLabel(meta.minutes)}
                  {meta.draft ? ' · Draft' : null}
                </span>
              </span>
            </div>
            <div className="ar-cover cover-frame" data-rise="" style={coverStyle}>
              <picture>
                {meta.cover960 !== meta.cover ? <source media="(max-width: 699px)" srcSet={meta.cover960} /> : null}
                <img src={meta.cover} alt={meta.coverAlt} width={COVER.width} height={COVER.height} fetchPriority="high" />
              </picture>
            </div>
          </header>

          <div className="wrap grid ar-body">
            {toc.length ? (
              <aside className="ar-toc">
                <nav className="toc" aria-labelledby="toc-h">
                  <p className="toc__h t-label muted" id="toc-h">
                    On this page
                  </p>
                  <TocList toc={toc} active={active} />
                </nav>
              </aside>
            ) : null}
            <div className="ar-main">
              {toc.length ? (
                <details className="toc-m" ref={details}>
                  <summary className="toc-m__sum">
                    On this page
                    <svg className="toc-m__chev" viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M3 4.5l3 3 3-3" />
                    </svg>
                  </summary>
                  <nav className="toc-m__list" aria-label="On this page">
                    <TocList
                      toc={toc}
                      active={active}
                      onPick={() => {
                        if (details.current) details.current.open = false
                      }}
                    />
                  </nav>
                </details>
              ) : null}
              <div className="prose" ref={prose}>
                <Content components={mdxComponents} />
              </div>
              <div className="ar-end" />
            </div>
          </div>
        </article>

        <div className="wrap ar-more">
          {more.length ? (
            <>
              <h2 className="ar-more__h" id="ar-more">
                More Articles
              </h2>
              <ul className="alist" aria-labelledby="ar-more">
                {more.map((a) => (
                  <ArticleRow key={a.slug} meta={a} named={named(a.slug)} idPrefix="more" />
                ))}
              </ul>
            </>
          ) : null}
          <p className="ar-more__all">
            <a className="link" href="/articles/">
              All Articles
              <Arrow />
            </a>
          </p>
        </div>
      </main>
      <Closing page="articles" />
    </>
  )
}
