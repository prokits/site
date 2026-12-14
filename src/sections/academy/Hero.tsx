import { ArrowDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function AcademyHero() {
  return (
    <section className="hero opener ac-opener" data-enter="" data-nav-tone="dark" aria-labelledby="hero-h">
      <div className="opener__media" data-enter-media="">
        <img
          src="/media/ac-projects.webp"
          srcSet="/media/ac-projects-1200.webp 1200w, /media/ac-projects.webp 2400w"
          sizes="(max-width: 760px) 150vw, (orientation: portrait) 100vw, 150svh"
          alt="A student in safety glasses tightens a screw on a small robot at a workbench."
          width={2400}
          height={1600}
          fetchPriority="high"
        />
      </div>
      <div className="wrap">
        <div className="hero-text opener__intro">
          <h1 id="hero-h">Prokits Academy</h1>
          <p>Robotics and AI workshops, semester courses and faculty training on the equipment you’ll use in class.</p>
          <div className="opener__actions">
            <Button asChild>
              <a href="#programmes">View Programmes <ArrowDown aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
