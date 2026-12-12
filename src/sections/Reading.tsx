import { articles } from 'virtual:articles'
import { articleHref, readingLabel } from '@/articles/meta'
import { coverName } from '@/articles/covers'

export function Reading() {
  const published = articles.filter(article => !article.draft).slice(0, 3)
  if (!published.length) return null
  return (
    <section className="section" id="reading" aria-labelledby="reading-h">
      <div className="wrap">
        <div className="home-heading">
          <h2 id="reading-h">Engineering articles</h2>
          <a className="link" href="/articles/">All articles</a>
        </div>
        <div className="reading-list">
          {published.map(article => (
            <a key={article.slug} href={articleHref(article.slug)}>
              <div className="reading-cover" style={coverName(article.slug, true)}>
                <img src={article.cover960} alt=""
                  srcSet={article.cover640 && article.cover960 !== article.cover ? `${article.cover640} 640w, ${article.cover960} 960w, ${article.cover} 1920w` : undefined}
                  sizes="(max-width: 639px) 100vw, (max-width: 850px) 32vw, min(46vw, 720px)" width={960} height={480} loading="lazy" />
              </div>
              <div className="reading-meta">
                <span>{article.tag}</span>
                <span>{readingLabel(article.minutes)}</span>
              </div>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
