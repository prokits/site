import { useEffect, useLayoutEffect, useRef, useState, type TouchEvent } from 'react'
import { Controls } from './Controls'
import { KeySheet } from './KeySheet'
import { Overview } from './Overview'
import { Presenter } from './Presenter'
import { Slide } from './Slide'
import type { DeckDef } from './types'
import { useDeckNav, useFullscreen, useMedia } from './useDeck'
import { READING_QUERY } from './util'

// The deck engine: a deck (types.ts) in, the presentation out.
//
// The stage is one 16:9 slide, 1920 by 1080 units, where one unit (--u, deck.css) is the smaller of a
// 1920th of the window's width and a 1080th of its height: the slide is laid out in CSS at its real size,
// with no scaling and no script. Every slide is in the page; only the current one is shown, and the rest
// are inert. A slide change is a cut. One slide forward, the new slide's marked blocks settle in.
//
// The same page is the presenter view (?presenter), a page that scrolls on a phone held upright
// (reading mode, deck.css and READING_QUERY) and, printed, one slide a 1920 by 1080 page.

export function Deck({ deck }: { deck: DeckDef }) {
  const presenter = new URLSearchParams(location.search).has('presenter')
  return presenter ? <Presenter deck={deck} /> : <Show deck={deck} />
}

const IDLE = 2500

function Show({ deck }: { deck: DeckDef }) {
  const slides = deck.slides
  const n = slides.length
  const { entry, go } = useDeckNav(n, `prokits-deck-${deck.id}`)
  const i = entry.index
  const reading = useMedia(READING_QUERY)
  const fullscreen = useFullscreen()
  const [overview, setOverview] = useState<null | 'click' | 'key'>(null)
  const [sheet, setSheet] = useState(false)
  const [moved, setMoved] = useState(true)
  const [hover, setHover] = useState(false)
  const [focusIn, setFocusIn] = useState(false)
  const [typed, setTyped] = useState('')
  const sections = useRef<(HTMLElement | null)[]>([])
  const back = useRef<HTMLElement | null>(null)
  const stage = useRef<HTMLElement | null>(null)
  const idleTimer = useRef<number | undefined>(undefined)
  const typedTimer = useRef<number | undefined>(undefined)
  const touch = useRef<{ x: number; y: number; t: number } | null>(null)

  // the stagger: each slide's entering blocks numbered in reading order, and a gap between them that
  // keeps the whole entrance within about 500 ms
  useLayoutEffect(() => {
    for (const s of sections.current) {
      if (!s) continue
      const blocks = [...s.querySelectorAll<HTMLElement>('[data-enter]')]
      blocks.forEach((b, k) => b.style.setProperty('--i', String(k)))
      s.style.setProperty('--stagger', `${Math.min(45, 220 / Math.max(1, blocks.length - 1))}ms`)
    }
  }, [])

  // the bar: shown for 2.5 s after the pointer moves (and at first), and while hovered or keyboard-focused
  const nudge = () => {
    setMoved(true)
    clearTimeout(idleTimer.current)
    idleTimer.current = window.setTimeout(() => setMoved(false), IDLE)
  }
  useEffect(() => {
    idleTimer.current = window.setTimeout(() => setMoved(false), IDLE)
    const onMove = (e: PointerEvent) => { if (e.pointerType !== 'touch' || e.type === 'pointerdown') nudge() }
    addEventListener('pointermove', onMove)
    addEventListener('pointerdown', onMove)
    return () => { removeEventListener('pointermove', onMove); removeEventListener('pointerdown', onMove); clearTimeout(idleTimer.current) }
  }, [])
  const shown = moved || hover || focusIn || typed !== ''

  // reading mode: a deep link (#7) scrolls to its slide, on load, when the phone is turned upright and
  // when the browser's back or forward changes the address
  useEffect(() => {
    if (reading && i > 0) sections.current[i]?.scrollIntoView()
  }, [reading, i])

  // a dialog closing hands focus back to what had it, or to the stage: otherwise the next Tab would
  // start from where the dialog was, after everything, and leave the page
  const keepFocus = () => { back.current = document.activeElement as HTMLElement | null }
  const giveFocusBack = () => requestAnimationFrame(() => {
    const el = back.current
    if (el && el !== document.body && el.isConnected) el.focus({ preventScroll: true })
    else stage.current?.focus({ preventScroll: true })
  })
  const openOverview = (how: 'click' | 'key') => {
    if (!sheet) keepFocus()
    setSheet(false)
    setOverview(how)
  }
  const closeOverview = () => { setOverview(null); giveFocusBack() }
  const openSheet = () => { keepFocus(); setSheet(true) }
  const closeSheet = () => { setSheet(false); giveFocusBack() }
  const pick = (k: number) => { go(k, 'jump'); closeOverview() }
  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void document.documentElement.requestFullscreen?.().catch(() => {})
  }
  const openPresenter = () => {
    window.open(`${location.pathname}?presenter#${i + 1}`, `prokits-presenter-${deck.id}`, 'popup,width=1280,height=800')
  }

  // the keys
  useEffect(() => {
    if (reading) return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key
      const onControl = (e.target as HTMLElement).closest?.('button, a, input, textarea, select, [contenteditable]')

      if (sheet) {
        if (k === 'Escape' || k === '?') { e.preventDefault(); closeSheet() }
        return
      }
      if (k === '?') { e.preventDefault(); openSheet(); return }

      if (overview) {
        if (k === 'Escape' || k === 'g' || k === 'G') { e.preventDefault(); closeOverview(); return }
        const thumbs = [...document.querySelectorAll<HTMLButtonElement>('.overview .thumb')]
        const at = thumbs.indexOf(document.activeElement as HTMLButtonElement)
        const cols = getComputedStyle(document.querySelector('.overview__grid')!).gridTemplateColumns.split(' ').length || 4
        const move = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols } as Record<string, number>
        let to: number | null = null
        if (k in move) to = Math.min(n - 1, Math.max(0, (at < 0 ? i : at) + move[k]))
        if (k === 'Home') to = 0
        if (k === 'End') to = n - 1
        if (to !== null) { e.preventDefault(); thumbs[to]?.focus(); thumbs[to]?.scrollIntoView({ block: 'nearest' }) }
        return
      }

      if (/^[0-9]$/.test(k)) {
        clearTimeout(typedTimer.current)
        setTyped((t) => (t + k).slice(-3))
        typedTimer.current = window.setTimeout(() => setTyped(''), 2000)
        return
      }
      if (k === 'Enter' && typed) {
        e.preventDefault()
        clearTimeout(typedTimer.current)
        go(Number(typed) - 1, 'jump')
        setTyped('')
        return
      }
      if ((k === 'Enter' || k === ' ') && onControl) return
      if (typed && k === 'Escape') { setTyped(''); return }

      if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === 'Enter' || (k === ' ' && !e.shiftKey)) {
        e.preventDefault(); go(i + 1, e.repeat ? 'jump' : 'step')
      } else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || (k === ' ' && e.shiftKey)) {
        e.preventDefault(); go(i - 1, 'jump')
      } else if (k === 'Home') { e.preventDefault(); go(0, 'jump') }
      else if (k === 'End') { e.preventDefault(); go(n - 1, 'jump') }
      else if (k === 'Escape' || k === 'g' || k === 'G') { e.preventDefault(); openOverview('key') }
      else if (k === 'f' || k === 'F') { e.preventDefault(); toggleFullscreen() }
      else if (k === 'p' || k === 'P') { e.preventDefault(); openPresenter() }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  // a flick left or right on a touch screen (landscape; upright, the deck is a page)
  const onTouchStart = (e: TouchEvent) => {
    if (e.touches.length !== 1) { touch.current = null; return }
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: performance.now() }
  }
  const onTouchEnd = (e: TouchEvent) => {
    const s = touch.current
    touch.current = null
    if (!s || reading) return
    const dx = e.changedTouches[0].clientX - s.x
    const dy = e.changedTouches[0].clientY - s.y
    const dt = Math.max(1, performance.now() - s.t)
    if (Math.abs(dx) < 24 || Math.abs(dx) < Math.abs(dy) * 1.3) return
    if (Math.abs(dx) > 60 || Math.abs(dx) / dt > 0.3) {
      if (dx < 0) go(i + 1, 'step')
      else go(i - 1, 'jump')
    }
  }

  const ground = slides[i].ground
  const modal = overview !== null || sheet
  const cls = ['deck', fullscreen && 'is-fullscreen', !shown && 'is-idle'].filter(Boolean).join(' ')

  return (
    <div className={cls}>
      <header className="reading-bar">
        <img src="/brand/prokits-logo-ink.svg" alt="Prokits" width={87} height={20} />
        <p>{n} slides</p>
      </header>
      <main ref={stage} tabIndex={-1} className="stage" data-ground={ground} inert={modal} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} aria-label={deck.title}>
        {slides.map((s, k) => {
          const now = k === i
          const c = now ? ['is-current', entry.how === 'step' && 'is-entering', entry.reveal && 'is-revealing'].filter(Boolean).join(' ') : undefined
          return (
            <Slide
              key={k}
              ref={(el) => { sections.current[k] = el }}
              slide={s}
              index={k}
              count={n}
              className={c}
              inert={!reading && !now}
            />
          )
        })}
        <div className="progress" aria-hidden="true">
          <i style={{ transform: `scaleX(${(i + 1) / n})` }} />
        </div>
        <Controls
          shown={shown}
          index={i}
          count={n}
          typed={typed}
          fullscreen={fullscreen}
          canFullscreen={typeof document !== 'undefined' && document.fullscreenEnabled}
          onPrev={() => go(i - 1, 'jump')}
          onNext={() => go(i + 1, 'step')}
          onOverview={() => openOverview('click')}
          onPresenter={openPresenter}
          onFullscreen={toggleFullscreen}
          onHover={setHover}
          onFocusIn={setFocusIn}
        />
      </main>
      <p className="sr-only" aria-live="polite">{entry.seq > 0 ? `Slide ${i + 1} of ${n}: ${slides[i].title}` : ''}</p>
      {overview && <Overview slides={slides} current={i} animated={overview === 'click'} onPick={pick} onClose={closeOverview} />}
      {sheet && <KeySheet onClose={closeSheet} />}
    </div>
  )
}
