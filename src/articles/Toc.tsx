import { useEffect, useRef } from 'react'
import type { TocEntry } from './meta.ts'

// "On this page": one link a `##`, a 1px rail down the list's left edge and a 2px ink marker on it
// beside the section being read (`active`, worked out by the article page; -1 before the first). The
// marker slides between items by transform alone; its height is the item's, by scaleY of a 1px bar.
// Drawn twice by the article page: in the sticky column from 1024 up, and in a <details> under it.
export function TocList({ toc, active, onPick }: { toc: TocEntry[]; active: number; onPick?: () => void }) {
  const list = useRef<HTMLOListElement>(null)
  const marker = useRef<HTMLSpanElement>(null)
  const shown = useRef(false)

  useEffect(() => {
    const ol = list.current
    const bar = marker.current
    if (!ol || !bar) return
    const place = () => {
      const li = ol.children[active] as HTMLElement | undefined
      if (!li || !li.offsetHeight) {
        bar.style.opacity = '0'
        shown.current = false
        return
      }
      // the first time it shows it appears in place; after that it slides
      if (!shown.current) bar.classList.add('is-jump')
      bar.style.transform = `translateY(${li.offsetTop}px) scaleY(${li.offsetHeight})`
      bar.style.opacity = '1'
      if (!shown.current) {
        void bar.offsetWidth
        bar.classList.remove('is-jump')
      }
      shown.current = true
    }
    place()
    // fonts arriving, the window resized, the <details> opened: the items move, the marker follows
    const ro = new ResizeObserver(place)
    ro.observe(ol)
    return () => ro.disconnect()
  }, [active])

  return (
    <div className="toc__rail">
      <ol ref={list} className="toc__list">
        {toc.map((t, i) => (
          <li key={t.id}>
            <a className="toc__link" href={`#${t.id}`} aria-current={i === active ? 'location' : undefined} onClick={onPick}>
              {t.text}
            </a>
          </li>
        ))}
      </ol>
      <span ref={marker} className="toc__marker" aria-hidden="true" />
    </div>
  )
}
