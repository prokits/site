import type { Ref } from 'react'
import type { SlideDef } from './types'
import { two } from './util'

// One slide: its ground and its furniture around the content. The same component draws the slide on the
// stage, in the overview's thumbnails and in the presenter view; each of those sets its own --u (one
// 1920th of the slide's width), so the copy is laid out once and every size follows.
//
// On the stage the slide is a <section aria-roledescription="slide">; a copy (a thumbnail, the
// presenter's views) is a plain <div> hidden from assistive technology.

type Props = {
  slide: SlideDef
  index: number
  count: number
  copy?: boolean
  className?: string
  inert?: boolean
  ref?: Ref<HTMLElement>
}

export function Slide({ slide, index, count, copy = false, className, inert, ref }: Props) {
  const furniture = slide.furniture ?? 'all'
  const dark = slide.ground === 'dark'
  const cls = ['slide', className].filter(Boolean).join(' ')
  const inner = (
    <>
      {furniture === 'all' && slide.label && <p className="slide__label">{slide.label}</p>}
      <div className="slide__body">{slide.content}</div>
      {furniture !== 'none' && (
        <div className="slide__foot">
          {furniture === 'all' && (
            <img className="slide__logo" src={dark ? '/brand/prokits-logo-paper.svg' : '/brand/prokits-logo-ink.svg'} alt="" width={113} height={26} />
          )}
          {furniture === 'all' && slide.source && <p className="slide__source">Source: {slide.source}</p>}
          <p className="slide__num" aria-hidden="true">{two(index + 1)}</p>
        </div>
      )}
    </>
  )
  const data = { 'data-ground': slide.ground, 'data-furniture': furniture, 'data-slide': index + 1 }
  if (copy) {
    return <div className={cls} {...data} aria-hidden="true" inert>{inner}</div>
  }
  return (
    <section
      ref={ref}
      className={cls}
      {...data}
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${count}: ${slide.title}`}
      inert={inert}
    >
      {inner}
    </section>
  )
}
