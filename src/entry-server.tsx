import type { ReactElement } from 'react'
import { renderToString } from 'react-dom/server'
import { articles } from 'virtual:articles'
import { loaders } from 'virtual:article-loaders'
import { articleHead } from './articles/head.ts'
import { articleHref } from './articles/meta.ts'
import { SITE_ORIGIN, type Route } from './site.ts'
import Page from './Page.tsx'
import HardwarePage from './pages/HardwarePage.tsx'
import AcademyPage from './pages/AcademyPage.tsx'
import PlatformPage from './pages/PlatformPage.tsx'
import ShopPage from './pages/ShopPage.tsx'
import KitPage from './pages/KitPage.tsx'
import { OMX, SO101 } from './shop/products.ts'
import { OMX_FACTS } from './shop/omx.ts'
import { SO101_FACTS } from './shop/so101.ts'
import ArticlesPage from './pages/ArticlesPage.tsx'
import ArticlePage from './pages/ArticlePage.tsx'
import AboutPage from './pages/AboutPage.tsx'
import CareersPage from './pages/CareersPage.tsx'
import LegalPage from './pages/LegalPage.tsx'
import { privacy } from './legal/privacy.tsx'
import { terms } from './legal/terms.tsx'

// every page's share image, drawn and tagged by the prerender too
export { SHARE_SIZE as shareSize, shareCards } from './share/cards.ts'
export { renderShareImage } from './share/render.tsx'

const siteUrl = new URL(import.meta.env.VITE_SITE_URL?.trim() || SITE_ORIGIN)
export const siteOrigin = siteUrl.origin
if (!/^https?:$/.test(siteUrl.protocol) || siteUrl.href !== `${siteOrigin}/`) {
  throw new Error('VITE_SITE_URL must be an HTTP or HTTPS origin without a path, query or fragment.')
}

// Built by `vite build --ssr` and called by scripts/prerender.mjs once a route: that page's markup as
// static HTML, so every word exists with scripts off and before the kit's scripts run.
const PAGES: Record<string, () => ReactElement> = {
  '/': () => <Page />,
  '/hardware/': () => <HardwarePage />,
  '/academy/': () => <AcademyPage />,
  '/platform/': () => <PlatformPage />,
  '/shop/': () => <ShopPage />,
  '/shop/so101/': () => <KitPage product={SO101} facts={SO101_FACTS} />,
  '/shop/omx/': () => <KitPage product={OMX} facts={OMX_FACTS} />,
  '/articles/': () => <ArticlesPage />,
  '/about/': () => <AboutPage />,
  '/careers/': () => <CareersPage />,
  '/privacy/': () => <LegalPage doc={privacy} />,
  '/terms/': () => <LegalPage doc={terms} />,
}

export async function render(route: Route): Promise<string> {
  const page = PAGES[route]
  if (page) return renderToString(page())
  // an article: its body is its own module, loaded here as the browser will load it
  const meta = articles.find((a) => articleHref(a.slug) === route)
  const load = meta && loaders[meta.slug]
  if (!meta || !load) throw new Error(`render: no page for the route ${route}`)
  const { default: Content } = await load()
  return renderToString(<ArticlePage meta={meta} Content={Content} />)
}

// The articles the build publishes (drafts are left out by the scan): each one's route, its source
// file (the prerender finds its chunk in Vite's manifest by it) and its own head tags.
export function articlePages(): Array<{ route: Route; slug: string; source: string; head: string }> {
  return articles.map((a) => ({
    route: articleHref(a.slug),
    slug: a.slug,
    source: `content/articles/${a.slug}/index.mdx`,
    head: articleHead(a, siteOrigin),
  }))
}
