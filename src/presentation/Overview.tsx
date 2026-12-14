import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { Slide } from './Slide'
import type { SlideDef } from './types'
import { two } from './util'

// The overview: every slide as a live thumbnail (the slide itself at a small --u), four to a row, the
// current one ringed in red. Click one, or move with the arrow keys (Deck.tsx) and press Enter. Opened
// by a click it fades and scales in; opened by a key it is there at once.

export function Overview({ slides, current, animated, onPick, onClose }: {
  slides: SlideDef[]
  current: number
  animated: boolean
  onPick: (i: number) => void
  onClose: () => void
}) {
  const grid = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const b = grid.current?.querySelector<HTMLButtonElement>(`[data-i="${current}"]`)
    b?.focus({ preventScroll: true })
    b?.scrollIntoView({ block: 'nearest' })
    // on opening (picking a slide closes the overview, so `current` does not change while it is open)
  }, [current])

  return (
    <div className={animated ? 'overview is-animated' : 'overview'} role="dialog" aria-modal="true" aria-label="All slides">
      <div className="overview__head">
        <p className="overview__title">All slides <span>{slides.length}</span></p>
        <button type="button" className="overview__close" aria-label="Close the overview" aria-keyshortcuts="Escape" onClick={onClose}>
          <X />
        </button>
      </div>
      <ol className="overview__grid" ref={grid}>
        {slides.map((s, i) => (
          <li key={i}>
            <button
              type="button"
              className={i === current ? 'thumb is-current' : 'thumb'}
              data-i={i}
              aria-label={`${i + 1}: ${s.title}`}
              aria-current={i === current ? 'true' : undefined}
              onClick={() => onPick(i)}
            >
              <span className="thumb__frame"><Slide slide={s} index={i} count={slides.length} copy /></span>
              <span className="thumb__num" aria-hidden="true">{two(i + 1)}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
