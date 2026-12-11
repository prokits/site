import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './page.css'
import Page from './Page.tsx'

// The page renders straight into <body> (system.css allows only header.nav, main, footer.closing and
// nav.actionbar there, so there is no #root wrapper). The build prerenders it (scripts/prerender.mjs):
// then React hydrates what is already there; in dev it renders on the client.
const app = (
  <StrictMode>
    <Page />
  </StrictMode>
)

if (document.querySelector('body > main')) {
  hydrateRoot(document.body, app, {
    onRecoverableError(error) {
      console.error('hydration:', error)
    },
  })
} else {
  createRoot(document.body).render(app)
}
