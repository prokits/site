import { ArrowDown, Calculator } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HardwareHero() {
  return (
    <section className="hero opener hw-opener" data-enter="" data-nav-tone="dark" aria-labelledby="hero-h">
      <div className="opener__media" data-enter-media="">
        <img
          src="/media/hw-hero.webp"
          srcSet="/media/hw-hero-1200.webp 1200w, /media/hw-hero.webp 2400w"
          sizes="(max-width: 760px) 150vw, (orientation: portrait) 100vw, 150svh"
          alt="A silver robot arm with a soft gripper against a dark grey backdrop."
          width={2400}
          height={1600}
          fetchPriority="high"
        />
      </div>
      <div className="wrap">
        <div className="hero-text opener__intro">
          <h1 id="hero-h">Robotics and AI<br /> Hardware</h1>
          <p>Choose a preassembled arm, build a robot from a kit or run a vision model directly on an edge AI board.</p>
          <div className="opener__actions">
            <Button asChild>
              <a href="#lines">Browse Equipment <ArrowDown aria-hidden="true" /></a>
            </Button>
            <a className="opener__more" href="#lab"><Calculator aria-hidden="true" /> Station Calculator</a>
          </div>
        </div>
      </div>
    </section>
  )
}
