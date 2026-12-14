import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { Slide } from './Slide'
import type { DeckDef } from './types'
import { useDeckNav, useNow } from './useDeck'
import { two } from './util'

// The presenter view (/presentation/<id>/?presenter, opened by P). The notes are the main thing: they run
// the full height of the right column in large type, one paragraph a note, and scroll there if long. The
// left column holds the current slide and, under it, the next one small with its title beside it. The
// bar along the foot: previous, the slide's number, next, a clock and the time since the view opened
// (with a reset). It follows the main window over a BroadcastChannel and drives it: the keys and buttons
// here move both. The founder shares the main window and keeps this one.

const clock = (t: number) => new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
const span = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(s / 3600)
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const ss = String(s % 60).padStart(2, '0')
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`
}

export function Presenter({ deck }: { deck: DeckDef }) {
  const n = deck.slides.length
  const { entry, go } = useDeckNav(n, `prokits-deck-${deck.id}`, true)
  const now = useNow()
  const [start, setStart] = useState(() => Date.now())
  const [typed, setTyped] = useState('')
  const typedTimer = useRef<number | undefined>(undefined)
  const i = entry.index
  const slide = deck.slides[i]
  const next = deck.slides[i + 1]

  useEffect(() => { document.title = `Presenter view: ${deck.title}` }, [deck.title])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const onControl = (e.target as HTMLElement).closest?.('button, a')
      const k = e.key
      if (/^[0-9]$/.test(k)) {
        clearTimeout(typedTimer.current)
        setTyped((t) => (t + k).slice(-3))
        typedTimer.current = window.setTimeout(() => setTyped(''), 2000)
        return
      }
      if (k === 'Enter' && typed) { e.preventDefault(); go(Number(typed) - 1, 'jump'); setTyped(''); return }
      if ((k === 'Enter' || k === ' ') && onControl) return
      if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === 'Enter' || (k === ' ' && !e.shiftKey)) {
        e.preventDefault(); go(i + 1, e.repeat ? 'jump' : 'step')
      } else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || (k === ' ' && e.shiftKey)) {
        e.preventDefault(); go(i - 1, 'jump')
      } else if (k === 'Home') { e.preventDefault(); go(0, 'jump') }
      else if (k === 'End') { e.preventDefault(); go(n - 1, 'jump') }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [go, i, n, typed])

  return (
    <div className="presenter">
      <div className="presenter__main">
        <section className="presenter__now" aria-label={`Slide ${i + 1} of ${n}: ${slide.title}`}>
          <div className="presenter__frame">
            <Slide slide={slide} index={i} count={n} copy />
          </div>
        </section>
        <section className="presenter__next" aria-label="Next slide">
          {next ? (
            <div className="presenter__frame presenter__frame--next">
              <Slide slide={next} index={i + 1} count={n} copy />
            </div>
          ) : (
            <p className="presenter__end">End of the deck</p>
          )}
          <div className="presenter__nextinfo">
            <p className="presenter__label">{next ? `Next · ${two(i + 2)}` : 'Next'}</p>
            {next && <p className="presenter__nexttitle">{next.title}</p>}
          </div>
        </section>
      </div>
      <aside className="presenter__notes" aria-live="polite">
        <p className="presenter__label">Notes · {two(i + 1)} · {slide.title}</p>
        {slide.notes.map((p) => <p key={p} className="presenter__note">{p}</p>)}
      </aside>
      <footer className="presenter__bar">
        <div className="presenter__nav">
          <button type="button" className="pbtn" aria-label="Previous" aria-keyshortcuts="ArrowLeft" aria-disabled={i === 0 || undefined} onClick={() => go(i - 1, 'jump')}><ChevronLeft /></button>
          <p className="presenter__count"><span>{typed ? typed.padStart(2, '0') : two(i + 1)}</span> / {two(n)}</p>
          <button type="button" className="pbtn" aria-label="Next" aria-keyshortcuts="ArrowRight" aria-disabled={i === n - 1 || undefined} onClick={() => go(i + 1, 'step')}><ChevronRight /></button>
        </div>
        <div className="presenter__times">
          <p><span className="presenter__label">Clock</span> <time>{clock(now)}</time></p>
          <p><span className="presenter__label">Elapsed</span> <time>{span(now - start)}</time></p>
          <button type="button" className="pbtn pbtn--text" onClick={() => setStart(Date.now())}><RotateCcw /> Reset</button>
        </div>
      </footer>
    </div>
  )
}
