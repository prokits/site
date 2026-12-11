import { renderToString } from 'react-dom/server'
import Page from './Page.tsx'

// Built by `vite build --ssr` and called by scripts/prerender.mjs: the page's markup as static HTML,
// so every word exists with scripts off and before the kit's scripts run.
export function render(): string {
  return renderToString(<Page />)
}
