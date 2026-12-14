import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, LayoutGrid, Maximize, Minimize, Presentation } from 'lucide-react'
import { two } from './util'

// The control bar: a dark pill floating over the slide's foot. Deck.tsx decides when it shows (the
// pointer moved in the last 2.5 s, or it is hovered, or a key's focus is in it).
//
// Tooltips: each button's name and key, above it. The first waits 400 ms; while one is open, or just
// after one closed, the next opens at once and without its animation, so running along the bar reads
// as one tooltip moving.

type Action = { id: string; label: string; keys: string; icon: ReactNode; onClick: () => void; disabled?: boolean; hidden?: boolean }

const DELAY = 400
const GRACE = 300

export function Controls({ shown, index, count, typed, fullscreen, canFullscreen, onPrev, onNext, onOverview, onPresenter, onFullscreen, onHover, onFocusIn }: {
  shown: boolean
  index: number
  count: number
  // digits typed towards a jump ("12"), shown in the counter until Enter
  typed: string
  fullscreen: boolean
  canFullscreen: boolean
  onPrev: () => void
  onNext: () => void
  onOverview: () => void
  onPresenter: () => void
  onFullscreen: () => void
  onHover: (on: boolean) => void
  onFocusIn: (on: boolean) => void
}) {
  const [tip, setTip] = useState<{ id: string; instant: boolean } | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const closedAt = useRef(0)
  const open = useRef(false)

  const show = (id: string, now = false) => {
    clearTimeout(timer.current)
    const warm = open.current || performance.now() - closedAt.current < GRACE
    if (warm || now) {
      open.current = true
      setTip({ id, instant: warm })
    } else {
      timer.current = window.setTimeout(() => { open.current = true; setTip({ id, instant: false }) }, DELAY)
    }
  }
  const hide = () => {
    clearTimeout(timer.current)
    if (open.current) closedAt.current = performance.now()
    open.current = false
    setTip(null)
  }
  useEffect(() => () => clearTimeout(timer.current), [])
  // a hidden bar shows no tooltip
  const current = shown ? tip : null

  const actions: Action[][] = [
    [
      { id: 'prev', label: 'Previous', keys: '←', icon: <ChevronLeft />, onClick: onPrev, disabled: index === 0 },
      { id: 'next', label: 'Next', keys: '→', icon: <ChevronRight />, onClick: onNext, disabled: index === count - 1 },
    ],
    [
      { id: 'overview', label: 'Overview', keys: 'G', icon: <LayoutGrid />, onClick: onOverview },
      { id: 'presenter', label: 'Presenter View', keys: 'P', icon: <Presentation />, onClick: onPresenter },
      { id: 'fullscreen', label: fullscreen ? 'Exit Fullscreen' : 'Fullscreen', keys: 'F', icon: fullscreen ? <Minimize /> : <Maximize />, onClick: onFullscreen, hidden: !canFullscreen },
    ],
  ]

  const button = (a: Action) => a.hidden ? null : (
    <span className="bar__item" key={a.id}>
      <button
        type="button"
        className="bar__btn"
        aria-label={a.label}
        aria-keyshortcuts={a.keys === '←' ? 'ArrowLeft' : a.keys === '→' ? 'ArrowRight' : a.keys}
        aria-disabled={a.disabled || undefined}
        onClick={a.disabled ? undefined : a.onClick}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') show(a.id) }}
        onPointerLeave={hide}
        onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) show(a.id, true) }}
        onBlur={hide}
      >
        {a.icon}
      </button>
      {current?.id === a.id && (
        <span className={current.instant ? 'tip is-instant' : 'tip'} aria-hidden="true">
          {a.label}<kbd>{a.keys}</kbd>
        </span>
      )}
    </span>
  )

  return (
    <div
      className={shown ? 'bar is-shown' : 'bar'}
      role="toolbar"
      aria-label="Slide controls"
      onPointerEnter={() => onHover(true)}
      onPointerLeave={() => onHover(false)}
      onFocus={(e) => onFocusIn(e.target.matches(':focus-visible'))}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onFocusIn(false) }}
    >
      {button(actions[0][0])}
      <span className={typed ? 'bar__count is-typing' : 'bar__count'} aria-live="off">
        {typed ? typed.padStart(2, '0') : two(index + 1)} <span className="bar__of">/ {two(count)}</span>
      </span>
      {button(actions[0][1])}
      <span className="bar__rule" aria-hidden="true" />
      {actions[1].map(button)}
    </div>
  )
}
