import { useEffect, useRef, useState, type RefObject } from 'react'
import { TAGS } from '@/articles/meta'
import { titleCase } from '@/lib/utils'

// The hero's film: seven clips of 2.8 s, one for each subject area and in the same order as TAGS,
// cut into one loop (public/media/hero-reel-square.mp4 and its AV1 copy). The clips are stock
// stand-ins (CREDITS.md lists each one), so the index names the subject on screen, never a product.
// To swap in Prokits' own footage, re-cut with scripts/build-reel.py and keep SEGMENT in step.
//
// The poster is a real <picture> under the video, so the hero stands without script and under
// reduced motion (the film then waits for the play button). The hook picks the file, starts the film,
// pauses it while the hero is off screen and fills the index bar by bar with the playhead.
export const SEGMENT = 2.8
export const CHAPTERS = TAGS.map(tag => titleCase(tag.startsWith('Artificial') ? 'AI and machine learning' : tag))

export function useReel(root: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const controls = useRef({ toggle() {}, show(_chapter: number) {} })

  useEffect(() => {
    const box = root.current
    const video = box?.querySelector('video')
    const bars = box ? [...box.querySelectorAll<HTMLElement>('.film-index__bar b')] : []
    if (!box || !video || bars.length !== CHAPTERS.length) return

    let wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches // playing, until the visitor pauses
    let onScreen = false
    let shown = -1
    let frame = 0

    const paint = () => {
      const t = video.currentTime % (SEGMENT * CHAPTERS.length)
      const i = Math.min(CHAPTERS.length - 1, Math.floor(t / SEGMENT))
      if (i !== shown) {
        shown = i
        bars.forEach((bar, k) => { if (k !== i) bar.style.transform = `scaleX(${k < i ? 1 : 0})` })
        setActive(i)
      }
      bars[i].style.transform = `scaleX(${(t - i * SEGMENT) / SEGMENT})`
    }
    const loop = () => {
      paint()
      frame = video.paused ? 0 : requestAnimationFrame(loop)
    }
    const sync = () => {
      setPlaying(!video.paused)
      cancelAnimationFrame(frame)
      if (!video.paused) frame = requestAnimationFrame(loop)
    }
    const load = () => {
      if (video.src) return
      const av1 = video.canPlayType('video/mp4; codecs="av01.0.08M.08"')
      video.src = `/media/hero-reel-square${av1 ? '-av1' : ''}.mp4`
    }
    const apply = () => {
      if (wanted && onScreen) {
        load()
        video.play().catch(() => {}) // a browser that refuses autoplay leaves the poster and the play button
      } else {
        video.pause()
      }
    }
    const fallback = () => {
      if (!video.src.endsWith('-av1.mp4')) return
      video.src = '/media/hero-reel-square.mp4'
      apply()
    }

    controls.current = {
      toggle() {
        wanted = video.paused
        apply()
      },
      // A chapter is a request to watch that subject, so the film plays from its first frame.
      show(chapter) {
        load()
        const seek = () => { video.currentTime = chapter * SEGMENT + 0.02 }
        if (video.readyState > 0) seek()
        else video.addEventListener('loadedmetadata', seek, { once: true })
        wanted = true
        apply()
      },
    }

    video.muted = true
    video.defaultMuted = true
    video.addEventListener('error', fallback)
    video.addEventListener('play', sync)
    video.addEventListener('pause', sync)
    video.addEventListener('seeked', paint)
    const seen = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      apply()
    })
    seen.observe(box)

    return () => {
      seen.disconnect()
      cancelAnimationFrame(frame)
      video.removeEventListener('error', fallback)
      video.removeEventListener('play', sync)
      video.removeEventListener('pause', sync)
      video.removeEventListener('seeked', paint)
    }
  }, [root])

  return {
    active,
    playing,
    toggle: () => controls.current.toggle(),
    show: (chapter: number) => controls.current.show(chapter),
  }
}
