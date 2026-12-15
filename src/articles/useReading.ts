import { useEffect, useRef, useState, type RefObject } from 'react'
import type { TocEntry } from './meta.ts'

// Shared by an article's page (src/pages/ArticlePage.tsx) and the legal documents (src/pages/LegalPage.tsx).
// Where the reader is: the progress bar on the nav's foot (0 at the top of the page, full when the
// body's last line reaches the foot of the screen), and the `##` being read (the last whose top has
// passed 30% of the screen's height; -1 above the first). Driven by the reader's own scroll, read once
// a frame; the bar moves by transform and never re-renders the page.
export function useReading(toc: TocEntry[]): {
  prose: RefObject<HTMLDivElement | null>
  bar: RefObject<HTMLSpanElement | null>
  active: number
} {
  const prose = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(-1)

  useEffect(() => {
    const body = prose.current
    if (!body) return
    let frame = 0

    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const last = body.lastElementChild ?? body
      const end = last.getBoundingClientRect().bottom + window.scrollY - vh
      const p = end <= 0 ? 1 : Math.min(1, Math.max(0, window.scrollY / end))
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
      // looked up each time: in dev an edit to the body may put new headings in place of the old
      let a = -1
      toc.forEach((t, i) => {
        const h = document.getElementById(t.id)
        if (h && h.getBoundingClientRect().top <= vh * 0.3) a = i
      })
      setActive(a)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    // the body's height changes as fonts and pictures arrive
    const ro = new ResizeObserver(schedule)
    ro.observe(body)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      ro.disconnect()
    }
  }, [toc])

  return { prose, bar, active }
}
