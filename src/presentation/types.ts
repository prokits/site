import type { ReactNode } from 'react'

// A deck is a list of slides; a slide is its copy (inside `content`, made with the templates in
// templates.tsx), its ground and its furniture. The engine (Deck.tsx) does the rest: the stage, the
// keys, the overview, the presenter view, reading mode on a phone and print.

export type Ground = 'paper' | 'surface' | 'dark'

export type SlideDef = {
  // what the slide says in a few words: screen readers hear "5 of 18: <title>", and the overview and
  // the presenter view use it
  title: string
  ground: Ground
  // the mono label top-left naming the part of the story; leave it out on the cover and the close
  label?: string
  // the source line beside the logo, when the slide cites a figure ("Source: " is added)
  source?: string
  // which furniture the slide carries: all of it (label, logo, source, number), none (the cover), or the
  // number only (the close, whose template places the logo itself)
  furniture?: 'all' | 'none' | 'number'
  // the speaker notes, one paragraph an entry, shown in the presenter view
  notes: string[]
  content: ReactNode
}

export type DeckDef = {
  // the deck's number: its address (/presentation/<id>/) and the presenter view's channel
  id: string
  title: string
  slides: SlideDef[]
}
