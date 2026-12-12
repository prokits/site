import { useEffect } from 'react'
import { articles } from 'virtual:articles'
import { Arrow } from '@/components/Arrow'
import { ArticleRow } from '@/articles/ArticleRow.tsx'
import { coverName, namer } from '@/articles/covers.ts'
import { COVER, COVER_960, articleHref, formatDate, readingLabel, type ArticleMeta } from '@/articles/meta.ts'
import { loadKit } from '@/kit.ts'
import { vars } from '@/lib/utils'
import { Closing } from '@/sections/Closing.tsx'
import { Nav } from '@/sections/Nav.tsx'

// /articles/ (.taste-skill/plan-articles.md, "The index"): the h1 and the lead, the featured article
// (the first of the sorted list: the one marked `featured`, else the newest), then the rest as rows.
// The kit sizes every main > section to whole screens, so the blocks here are plain <div>s with their
// own padding (src/pages/articles.css). With no article at all the page is the top block alone.
// The list comes from `virtual:articles` (front matter only): no article's body is in this page.
export default function ArticlesPage() {
  useEffect(() => {
    loadKit('articles')
  }, [])

  const [lead, ...rest] = articles
  const named = namer()

  return (
    <>
      <Nav page="articles" />
      <main id="top" className="ax">
        <div className="wrap ax-top">
          <h1 data-rise="" style={vars({ '--i': 0 })}>
            Articles
          </h1>
          <p className="ax-top__lead" data-rise="" style={vars({ '--i': 1 })}>
            Follow a signal from the sensor on a motor shaft to the code that stops a robot joint at 20°.
          </p>
        </div>
        {lead ? (
          <div className="wrap ax-feat" data-rise="" style={vars({ '--i': 2 })}>
            <Featured meta={lead} named={named(lead.slug)} />
          </div>
        ) : null}
        {rest.length ? (
          <div className="wrap ax-list">
            <h2 className="ax-list__h" id="ax-more">
              More articles
            </h2>
            <ul className="alist" aria-labelledby="ax-more">
              {rest.map((a, i) => (
                <ArticleRow key={a.slug} meta={a} named={named(a.slug)} rise={Math.min(3 + i, 8)} idPrefix="ax" />
              ))}
            </ul>
          </div>
        ) : null}
      </main>
      <Closing page="articles" />
    </>
  )
}

// The lead article: one link, the cover in seven columns, the words in five running to the cover's foot.
// Its accessible name is the title and the label; the description describes it.
function Featured({ meta, named }: { meta: ArticleMeta; named: boolean }) {
  const small = meta.cover960 !== meta.cover
  return (
    <a className="feat" href={articleHref(meta.slug)} aria-labelledby="feat-title feat-go" aria-describedby="feat-desc">
      <div className="feat__cover cover-frame" style={coverName(meta.slug, named)}>
        <img
          src={meta.cover}
          srcSet={small ? `${meta.cover960} ${COVER_960.width}w, ${meta.cover} ${COVER.width}w` : undefined}
          sizes={small ? '(min-width: 1024px) 56vw, 100vw' : undefined}
          alt=""
          width={COVER.width}
          height={COVER.height}
          fetchPriority="high"
        />
      </div>
      <div className="feat__words">
        <div>
          <p className="t-label muted">{meta.tag}</p>
          <h2 className="feat__title" id="feat-title">
            {meta.title}
          </h2>
          <p className="feat__desc" id="feat-desc">
            {meta.description}
          </p>
        </div>
        <div className="feat__foot">
          <p className="feat__byline">
            {meta.author} · <time dateTime={meta.date}>{formatDate(meta.date)}</time> · {readingLabel(meta.minutes)}
            {meta.draft ? ' · Draft' : null}
          </p>
          <span className="feat__go" id="feat-go">
            <span className="feat__label">Read article</span>
            <Arrow />
          </span>
        </div>
      </div>
    </a>
  )
}
