import '../index.css'
import '../page.css'
import '../pages/articles.css'
import '../articles/prose.css'
import '../articles/toc.css'
import '../articles/figures.css'
import { articles } from 'virtual:articles'
import { loaders } from 'virtual:article-loaders'
import { mount } from '../mount.tsx'
import ArticlePage from '../pages/ArticlePage.tsx'

// /articles/<slug>/ (every article's page is articles/_article.html with that article's head, written by
// the prerender): the shared CSS, the article pages' own, the body's type and the figures' classes. The
// slug is the address's second part; only that article's body is loaded (its own chunk, preloaded by
// the page's head), then the page is hydrated with it.
const slug = decodeURIComponent(window.location.pathname.split('/')[2] ?? '')
const meta = articles.find((a) => a.slug === slug)
const load = loaders[slug]

if (meta && load) {
  void load().then(({ default: Content }) => mount(<ArticlePage meta={meta} Content={Content} />))
}
