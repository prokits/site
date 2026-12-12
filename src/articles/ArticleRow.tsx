import { vars } from '@/lib/utils'
import { coverName } from './covers.ts'
import { COVER, COVER_960, articleHref, formatDate, readingLabel, type ArticleMeta } from './meta.ts'

// One article in a list: the index's "More articles" and the two under an article. The whole row is one
// link: the thumbnail (the -960 cover at 16:10), the title, two lines of the description, the mono meta
// line, and an arrow at the right edge. On a phone the words come first and a square thumbnail sits at
// the right, with no arrow. Its look is in src/pages/articles.css (.arow).
//
// `named`: whether this row's picture carries the article's view-transition-name (cover-<slug>), so the
// photograph grows from the list into the article's cover. A page gives it to the first row of an
// article only (a name may appear once a page). `rise`: its place in the page's entrance, if any.
export function ArticleRow({ meta, named, rise, idPrefix }: { meta: ArticleMeta; named: boolean; rise?: number; idPrefix: string }) {
  const titleId = `${idPrefix}-${meta.slug}`
  const small = meta.cover960 !== meta.cover
  return (
    <li className="alist__item" data-rise={rise === undefined ? undefined : ''} style={rise === undefined ? undefined : vars({ '--i': rise })}>
      <a className="arow" href={articleHref(meta.slug)} aria-labelledby={titleId}>
        <div className="arow__thumb cover-frame" style={coverName(meta.slug, named)}>
          <img
            src={meta.cover960}
            srcSet={small && meta.cover640 ? `${meta.cover640} 640w, ${meta.cover960} 960w` : undefined}
            sizes="240px"
            alt=""
            width={small ? COVER_960.width : COVER.width}
            height={small ? COVER_960.height : COVER.height}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="arow__words">
          <h3 className="arow__title" id={titleId}>
            {meta.title}
          </h3>
          <p className="arow__desc">{meta.description}</p>
          <p className="arow__meta">
            <time dateTime={meta.date}>{formatDate(meta.date)}</time> · {readingLabel(meta.minutes)} · {meta.tag}
            {meta.draft ? ' · Draft' : null}
          </p>
        </div>
        <svg className="arow__arrow" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" />
        </svg>
      </a>
    </li>
  )
}
