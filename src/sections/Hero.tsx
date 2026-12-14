import { useRef } from 'react'
import { ArrowRight, Pause, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CHAPTERS, useReel } from './HeroReel'

// The first screen: the film on the page's black, the headline beside it, and the film's seven
// subjects as its index. The index is the film's own controls: a subject plays from its first frame.
export function Hero() {
  const root = useRef<HTMLElement>(null)
  const { active, playing, toggle, show } = useReel(root)

  return (
    <section className="hero opener opener--film" ref={root} data-enter="" data-nav-tone="dark" aria-labelledby="hero-h">
      <div className="opener__media" data-enter-media="">
        <picture>
          <source media="(max-width: 760px)" sizes="100vw"
            srcSet="/media/hero-reel-square-640.webp 640w, /media/hero-reel-square.webp 1080w" />
          <img src="/media/hero-reel-square.webp" alt="" width={1080} height={1080} fetchPriority="high" />
        </picture>
        <video muted loop playsInline preload="none"
          aria-label="A short film of the seven subjects: people assembling a robot, Python packages installing in a terminal, the camera band of a rover, a circuit board being soldered, a rover crossing a campus, an industrial robot arm at work, and a robot arm moving a chess piece." />
      </div>
      <div className="wrap">
        <div className="hero-text opener__intro">
          <h1 id="hero-h">Robotics and AI<br /> Labs for Colleges</h1>
          <p>We supply robotic arms and development kits, train faculty and provide software to run your lab.</p>
          <div className="opener__actions">
            <Button asChild>
              <a href="#demo">Book a Demo <ArrowRight aria-hidden="true" /></a>
            </Button>
            <a className="opener__more" href="/hardware/">See Hardware</a>
          </div>
        </div>
        <div className="film-index" role="group" aria-label="Subjects in the film">
          <p className="film-index__now" aria-hidden="true">{CHAPTERS[active]}</p>
          <button className="film-index__toggle" type="button" onClick={toggle}
            aria-label={playing ? 'Pause the film' : 'Play the film'}>
            {playing ? <Pause aria-hidden="true" fill="currentColor" /> : <Play aria-hidden="true" fill="currentColor" />}
          </button>
          <div className="film-index__chapters">
            {CHAPTERS.map((name, i) => (
              <button key={name} type="button" aria-current={active === i ? 'true' : undefined}
                aria-label={`Play ${name}`} onClick={() => show(i)}>
                <span className="film-index__bar"><b /></span>
                <span className="film-index__name">{name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
