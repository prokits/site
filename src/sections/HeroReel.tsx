import { useEffect, useRef, useState, type RefObject } from 'react'
import { TAGS } from '@/articles/meta'
import { titleCase } from '@/lib/utils'

// The hero's film: seven clips of 2.8 s, one for each subject area and in the same order as TAGS,
// cut into one loop: the whole 16:9 frame (public/media/hero-reel.mp4) for wide screens and a 3:4 crop
// (hero-reel-tall.mp4) for upright ones, each with an AV1 copy. The clips are stock
// stand-ins (CREDITS.md lists each one), so the index names the subject on screen, never a product.
// To swap in Prokits' own footage, re-cut with scripts/build-reel.py and keep SEGMENT in step.
//
// The poster is a real <picture> under the video, so the hero stands without script and under
// reduced motion (the film then waits for the play button). The hook picks the file, starts the film,
// pauses it while the hero is off screen and fills the index bar by bar with the playhead.
export const SEGMENT = 2.8
// Upright screens, where the tall cut keeps each clip's subject in the picture.
export const TALL = '(orientation: portrait)'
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
    const tall = matchMedia(TALL)
    let av1 = Boolean(video.canPlayType('video/mp4; codecs="av01.0.08M.08"'))
    const file = () => `/media/hero-reel${tall.matches ? '-tall' : ''}${av1 ? '-av1' : ''}.mp4`
    const load = () => {
      if (!video.src) video.src = file()
    }
    // The other cut, from the same moment: the tablet was turned, or the first choice would not decode.
    const swap = () => {
      if (!video.src) return
      const t = video.currentTime
      video.preload = 'auto' // a paused film loads too, to show the frame it was paused on
      video.src = file()
      if (t) video.addEventListener('loadedmetadata', () => { video.currentTime = t }, { once: true })
      apply()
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
      if (!av1) return
      av1 = false
      swap()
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
    tall.addEventListener('change', swap)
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
      tall.removeEventListener('change', swap)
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
