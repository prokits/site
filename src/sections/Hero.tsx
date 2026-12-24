import { useRef } from 'react'
import { ArrowRight, Pause, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CHAPTERS, TALL, useReel } from './HeroReel'

// The first screen: the film, corner to corner, with the headline on it and the film's seven subjects as
// its index. The index is the film's own controls: a subject plays from its first frame.
export function Hero() {
  const root = useRef<HTMLElement>(null)
  const { active, playing, toggle, show } = useReel(root)

  return (
    <section className="hero opener opener--film" ref={root} data-enter="" data-nav-tone="dark" aria-labelledby="hero-h">
      <div className="opener__media" data-enter-media="">
        <picture>
          <source media={TALL} sizes="100vw"
            srcSet="/media/hero-reel-tall-540.webp 540w, /media/hero-reel-tall.webp 810w" />
          <img src="/media/hero-reel.webp" srcSet="/media/hero-reel-1200.webp 1200w, /media/hero-reel.webp 1920w" sizes="100vw"
            alt="" width={1920} height={1080} fetchPriority="high" />
        </picture>
        <video muted loop playsInline preload="none"
          aria-label="A short film of the seven subjects: people assembling a robot, Python packages installing in a terminal, the camera band of a rover, a circuit board being soldered, a rover crossing a campus, an industrial robot arm at work, and a robot arm moving a chess piece." />
      </div>
      <div className="wrap">
        <div className="hero-text opener__intro">
          <h1 id="hero-h">Robotics and AI<br /> Labs for Colleges</h1>
          <div className="opener__aside">
            <p>We supply robotic arms and development kits, train faculty and provide software to run your lab.</p>
            <div className="opener__actions">
              <Button asChild>
                <a href="#demo">Book a Demo <ArrowRight aria-hidden="true" /></a>
              </Button>
              <a className="opener__more" href="/hardware/">See Hardware</a>
            </div>
          </div>
        </div>
        <div className="film-index" role="group" aria-label="Subjects in the film">
          <button className="film-index__toggle" type="button" onClick={toggle}
            aria-label={playing ? 'Pause the film' : 'Play the film'}>
            {playing ? <Pause aria-hidden="true" fill="currentColor" /> : <Play aria-hidden="true" fill="currentColor" />}
          </button>
          <p className="film-index__now" aria-hidden="true">{CHAPTERS[active]}</p>
          <div className="film-index__chapters">
            {CHAPTERS.map((name, i) => (
              <button key={name} type="button" aria-current={active === i ? 'true' : undefined}
                aria-label={`Play ${name}`} title={name} onClick={() => show(i)}>
                <span className="film-index__bar"><b /></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
