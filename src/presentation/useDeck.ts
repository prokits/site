import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { hashIndex } from './util'

// Where the deck is, and how it got there.
//
// `how` is 'step' only for one slide forward (a key, a click, a swipe, or the other window doing the
// same): that is the one move whose slide settles in (deck.css). Going back, a jump (Home, End, a
// number, the overview, the address) and a held key are 'jump': the slide is shown complete at once.
// `reveal` is true the first time a slide is reached by a step, so its photograph opens only once.
//
// The slide's number is in the address (#5): it survives a reload, and each move is a history entry,
// so the browser's back and forward walk the slides visited. A BroadcastChannel keeps the presenter
// view and the main window on the same slide; either can drive. A window that `follows` (the presenter
// view) asks on opening where the deck is; the main window keeps the slide in its own address.

export type How = 'step' | 'jump'
export type Entry = { index: number; how: How; reveal: boolean; seq: number }
type From = 'local' | 'remote' | 'history'
type Message = { type: 'go'; index: number; how: How } | { type: 'hello' }

export function useDeckNav(count: number, channelName: string, follow = false) {
  const [entry, setEntry] = useState<Entry>(() => ({ index: hashIndex(location.hash, count) ?? 0, how: 'jump', reveal: false, seq: 0 }))
  const current = useRef(entry)
  const seen = useRef(new Set<number>([entry.index]))
  const channel = useRef<BroadcastChannel | null>(null)

  const go = useCallback((target: number, how: How = 'jump', from: From = 'local') => {
    const i = Math.min(count - 1, Math.max(0, target))
    const cur = current.current
    if (i === cur.index) return
    const step = how === 'step' && i === cur.index + 1
    const next: Entry = { index: i, how: step ? 'step' : 'jump', reveal: step && !seen.current.has(i), seq: cur.seq + 1 }
    seen.current.add(i)
    current.current = next
    setEntry(next)
    if (from !== 'history') history.pushState(history.state, '', `#${i + 1}`)
    if (from !== 'remote') channel.current?.postMessage({ type: 'go', index: i, how: next.how } satisfies Message)
  }, [count])

  // the address: back, forward, or a number typed into it
  useEffect(() => {
    const onPop = () => go(hashIndex(location.hash, count) ?? 0, 'jump', 'history')
    addEventListener('popstate', onPop)
    return () => removeEventListener('popstate', onPop)
  }, [go, count])

  // the other window
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return
    const ch = new BroadcastChannel(channelName)
    channel.current = ch
    ch.onmessage = (e: MessageEvent<Message>) => {
      const m = e.data
      if (m?.type === 'go') go(m.index, m.how, 'remote')
      if (m?.type === 'hello') ch.postMessage({ type: 'go', index: current.current.index, how: 'jump' } satisfies Message)
    }
    if (follow) ch.postMessage({ type: 'hello' } satisfies Message)
    return () => { ch.close(); channel.current = null }
  }, [channelName, go, follow])

  // once a step's entrance has played, the slide is simply shown: nothing replays it later (a rotated
  // phone, the overview closing)
  useEffect(() => {
    if (entry.how !== 'step') return
    const t = setTimeout(() => {
      setEntry((e) => {
        if (e.seq !== entry.seq) return e
        const settled = { ...e, how: 'jump' as How, reveal: false }
        current.current = settled
        return settled
      })
    }, 1400)
    return () => clearTimeout(t)
  }, [entry.how, entry.seq])

  return { entry, go }
}

// a media query's answer, kept current
export function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(query)
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => matchMedia(query).matches,
  )
}

// the time now, once a second
export function useNow() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  return now
}

// whether the page is in fullscreen
export function useFullscreen() {
  return useSyncExternalStore(
    (cb) => {
      document.addEventListener('fullscreenchange', cb)
      return () => document.removeEventListener('fullscreenchange', cb)
    },
    () => !!document.fullscreenElement,
  )
}
