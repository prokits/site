import type { ComponentProps, ReactNode } from 'react'

// The blocks an article's MDX uses without an import (content/articles/README.md), and the wrappers
// the body's Markdown is drawn with (src/articles/mdx.ts maps them). Their look is in
// src/articles/prose.css.

// <Figure caption wide?>: one drawing (an <svg class="fg"> from the article's figures.tsx) on a surface
// panel, then "Fig. n" (a CSS counter over the article, so the caption carries no number) and the
// caption. A wide figure runs to 920px from the body's left edge. On a phone the panel scrolls sideways
// and the drawing keeps a readable width.
export function Figure({ caption, wide = false, children }: { caption: string; wide?: boolean; children: ReactNode }) {
  return (
    <figure className={wide ? 'fig fig--wide' : 'fig'}>
      <div className="fig__panel">{children}</div>
      <figcaption className="fig__caption">
        <span className="fig__num" aria-hidden="true" />
        <span className="t-small muted">{caption}</span>
      </figcaption>
    </figure>
  )
}

// <Callout title?>: a short aside on a surface panel with the accent bar down its left edge. Its text
// is Markdown (a blank line after the opening tag and before the closing one).
export function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="callout" role="note">
      {title ? <p className="callout__title t-label">{title}</p> : null}
      <div className="callout__body">{children}</div>
    </div>
  )
}

// A GitHub table, in a frame that scrolls sideways when the table is wider than the column.
export function Table(props: ComponentProps<'table'>) {
  return (
    <div className="table-frame">
      <table {...props} />
    </div>
  )
}

// A link in running text: a class of its own, so the kit's drawn underline for p a:not([class])
// (motion.css) leaves it to the body's own underline (prose.css).
export function ProseLink({ className, ...props }: ComponentProps<'a'>) {
  return <a className={className ?? 'plink'} {...props} />
}

// A photograph written in Markdown loads when it nears the screen.
export function ProseImage(props: ComponentProps<'img'>) {
  return <img loading="lazy" decoding="async" {...props} />
}
