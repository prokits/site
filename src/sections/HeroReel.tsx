import { TAGS } from '@/articles/meta'
import { titleCase } from '@/lib/utils'
import { useEffect, useRef } from 'react'

// The hero's film: seven clips of 2.8 s, one per subject area and in the brief's order, cut into one
// loop (public/media/hero-reel.mp4, and a square cut for tablets and phones). The clips are stock
// stand-ins (CREDITS.md lists each one), so the caption names the subject on screen, never a product.
// To swap in Prokits' own footage: replace the original MP4s and posters, rebuild responsive media, and keep
// SEGMENT and SUBJECTS in step with the new cut (scripts/build-reel.py cuts both files and posters).
//
// The poster is a real <picture> under the video, so the hero stands without script and under reduced
// motion (the film then waits for the play button). Script picks the file, starts the film, pauses it
// while the hero is off screen, and moves the caption and the rail with the picture, frame by frame.
// The rail is one bar cut into seven by a mask (page.css), with one fill that runs to the playhead.
const SUBJECTS = TAGS.map(titleCase)
const SEGMENT = 2.8
const GAP = 6

const PAUSE = 'M4 2.5h3v11H4zM9 2.5h3v11H9z'
const PLAY = 'M4.5 2.5l9 5.5-9 5.5z'

export function HeroReel() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const box = root.current
    const video = box?.querySelector('video')
    const button = box?.querySelector<HTMLButtonElement>('.reel__toggle')
    const name = box?.querySelector('.reel__label')
    const rail = box?.querySelector<HTMLElement>('.reel__rail')
    const fill = rail?.querySelector<HTMLElement>('b')
    if (!box || !video || !button || !name || !rail || !fill) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let wanted = !still // what the visitor asked for: playing, until they press pause
    let onScreen = false
    let shown = -1
    let frame = 0
    let width = rail.clientWidth // the rail: seven bars with a 6px gap between them (page.css)

    const paint = () => {
      const t = video.currentTime % (SEGMENT * SUBJECTS.length)
      const i = Math.min(SUBJECTS.length - 1, Math.floor(t / SEGMENT))
      if (i !== shown) {
        shown = i
        name.textContent = SUBJECTS[i]
      }
      // the fill runs to the playhead: i whole bars and their gaps, then this clip's share of its own bar
      const bar = (width - GAP * (SUBJECTS.length - 1)) / SUBJECTS.length
      const x = i * (bar + GAP) + ((t - i * SEGMENT) / SEGMENT) * bar
      fill.style.transform = `scaleX(${width > 0 ? x / width : 0})`
    }
    const loop = () => {
      paint()
      frame = video.paused ? 0 : requestAnimationFrame(loop)
    }
    const sync = () => {
      const paused = video.paused
      button.classList.toggle('is-paused', paused)
      button.setAttribute('aria-label', paused ? 'Play the film' : 'Pause the film')
      button.querySelector('path')?.setAttribute('d', paused ? PLAY : PAUSE)
      box.classList.toggle('is-playing', !paused)
      cancelAnimationFrame(frame)
      if (!paused) frame = requestAnimationFrame(loop)
    }
    const base = window.matchMedia('(max-width: 1023px)').matches ? '/media/hero-reel-square' : '/media/hero-reel'
    const av1 = video.canPlayType('video/mp4; codecs="av01.0.08M.08"')
    const apply = () => {
      if (wanted && onScreen) {
        if (!video.currentSrc && !video.src) {
          video.src = av1 ? `${base}-av1.mp4` : `${base}.mp4`
        }
        video.play().catch(() => {}) // a browser that refuses autoplay leaves the poster and the play button
      } else {
        video.pause()
      }
    }
    const fallback = () => {
      if (!video.src.endsWith('-av1.mp4')) return
      video.src = `${base}.mp4`
      apply()
    }
    const toggle = () => {
      wanted = video.paused
      apply()
    }

    video.muted = true
    video.defaultMuted = true
    video.addEventListener('error', fallback)
    video.addEventListener('play', sync)
    video.addEventListener('pause', sync)
    video.addEventListener('seeked', paint)
    button.addEventListener('click', toggle)
    const seen = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      apply()
    })
    seen.observe(box)
    const sized = new ResizeObserver(() => {
      width = rail.clientWidth
      paint()
    })
    sized.observe(rail)
    sync()

    return () => {
      seen.disconnect()
      sized.disconnect()
      cancelAnimationFrame(frame)
      video.removeEventListener('error', fallback)
      video.removeEventListener('play', sync)
      video.removeEventListener('pause', sync)
      video.removeEventListener('seeked', paint)
      button.removeEventListener('click', toggle)
    }
  }, [])

  return (
    <div className="hero__window reel" ref={root}>
      <picture>
        <source media="(max-width: 1023px)" srcSet="/media/hero-reel-square-640.webp 640w, /media/hero-reel-square.webp 1080w" sizes="100vw" width={1080} height={1080} />
        <img src="/media/hero-reel.webp" alt="" width={1920} height={800} fetchPriority="high" />
      </picture>
      <video
        muted
        loop
        playsInline
        preload="none"
        aria-label="A short film of the seven subject areas: people working on a robot arm, Python packages installing in a terminal, the camera band of a delivery rover, a circuit board being soldered, the rover crossing a campus, an industrial robot arm at work, and a robot arm moving a chess piece."
      />
      <div className="reel__foot">
        <p className="reel__label">{SUBJECTS[0]}</p>
        <div className="reel__rail" aria-hidden="true">
          <b />
        </div>
      </div>
      <button className="loop-pause reel__toggle is-paused" type="button" aria-label="Play the film">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d={PLAY} />
        </svg>
      </button>
    </div>
  )
}
