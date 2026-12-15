import type { ReactNode } from 'react'

// A legal document (src/legal/privacy.tsx, src/legal/terms.tsx), drawn by src/pages/LegalPage.tsx:
// the title and the "Last updated" date, the short version in a few plain sentences, an opening
// paragraph or two, then numbered sections with a contents list beside them.
//
// `body` is JSX in the classes of src/articles/prose.css (the article body's type): <p>, <ul>/<ol>,
// <h3> for a sub-heading, <strong>, and <a className="plink"> for a link in a sentence.
export type LegalSection = {
  id: string // the anchor, lower-case words joined by hyphens (#what-we-collect)
  title: string // in the contents list and as the section's h2, without its number
  body: ReactNode
}

export type LegalDoc = {
  slug: 'privacy' | 'terms'
  title: string
  description: string // the page's meta description
  updated: string // ISO date, from LEGAL_UPDATED in src/company.ts
  summary: string[] // "The short version": three to five plain sentences, each one complete
  intro: ReactNode // one or two <p> before section 1: who "we" are and what this covers
  sections: LegalSection[]
}
