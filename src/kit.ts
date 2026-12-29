import type { PageId } from './site.ts'

const SHARED = ['/assets/system.js', '/assets/motion/motion.js']
const PRODUCT = [...SHARED, '/assets/layout/layout.js']
const KIT: Record<PageId, string[]> = {
  home: PRODUCT,
  hardware: PRODUCT,
  academy: PRODUCT,
  platform: [...PRODUCT, '/assets/moments/moments.js'],
  shop: SHARED,
  articles: SHARED,
  about: SHARED,
  careers: SHARED,
  privacy: SHARED,
  terms: SHARED,
}

let loaded = false

// Called from each page component's useEffect, so it runs once React has committed the page.
export function loadKit(page: PageId) {
  if (loaded || typeof document === 'undefined') return
  loaded = true
  for (const src of KIT[page]) {
    const s = document.createElement('script')
    s.type = 'module'
    s.src = src
    document.head.appendChild(s)
  }
  holdLinkedSection()
}

// A link from another page to a section of this one (/?interest=hardware#demo, /#subjects) lands where
// the browser scrolls on load, before the kit's scripts run. Some of them then make a section above
// the target taller (for example, on font load), and the browser does not follow,
// so the visitor would stop a screen short. Until the visitor scrolls, touches, clicks or types, and
// for three seconds at most, each change in the height of <main> puts the linked section back at the
// top of the screen. Only on a fresh visit: a reload or a step back keeps the place the browser restores.
function holdLinkedSection() {
  const id = decodeURIComponent(location.hash.slice(1))
  const target = id ? document.getElementById(id) : null
  const main = document.querySelector('main')
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
  if (!target || !main || nav?.type !== 'navigate' || typeof ResizeObserver === 'undefined') return

  const ro = new ResizeObserver(() => target.scrollIntoView({ block: 'start', behavior: 'instant' }))
  const ends = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
  const stop = () => {
    ro.disconnect()
    for (const e of ends) removeEventListener(e, stop)
  }
  ro.observe(main)
  for (const e of ends) addEventListener(e, stop, { passive: true })
  setTimeout(stop, 3000)
}
