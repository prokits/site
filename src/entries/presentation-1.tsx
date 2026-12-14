import '../presentation/deck.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Deck } from '../presentation/Deck.tsx'
import deck from '../presentation/decks/one/slides.tsx'

// /presentation/1/ (presentation/1/index.html): deck 1, rendered in the browser only. It is not in the
// prerender (scripts/prerender.mjs) or the server entry, and nothing on the site links to it.
createRoot(document.getElementById('deck')!).render(
  <StrictMode>
    <Deck deck={deck} />
  </StrictMode>,
)
