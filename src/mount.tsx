import { StrictMode, type ReactNode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

// Every page renders straight into <body> (system.css allows only header.nav, main, footer.closing and
// nav.actionbar there, so there is no #root wrapper). The build prerenders each page
// (scripts/prerender.mjs): then React hydrates what is already there; in dev it renders on the client.
export function mount(node: ReactNode) {
  const app = <StrictMode>{node}</StrictMode>

  if (document.querySelector('body > main')) {
    hydrateRoot(document.body, app, {
      onRecoverableError(error) {
        console.error('hydration:', error)
      },
    })
  } else {
    createRoot(document.body).render(app)
  }
}
