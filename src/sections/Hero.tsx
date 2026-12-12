import { Button } from '@/components/ui/button'
import { Arrow } from '@/components/Arrow'
import { HeroReel } from './HeroReel.tsx'

// Hero, dealt `centred` (assets/layout/hero-centred.html) on the page's flat paper: the h1, the lead,
// the two buttons, then the film of the seven subject areas (HeroReel) in the window's slot. No
// ground, no pill and no mark in the h1 (the client's call: the headline stands alone). "See Hardware"
// goes to the hardware page.
export function Hero() {
  return (
    <section className="hero hero--centred" data-enter="" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__c">
            <h1 id="hero-h">Robotics and AI labs for colleges</h1>
            <p className="hero__lead">
              We supply robotic arms and development kits, train faculty and provide software to manage the lab.
            </p>
            <div className="btn-row">
              <Button asChild variant="primary">
                <a href="#demo">
                  Book a Demo
                  <Arrow />
                </a>
              </Button>
              <Button asChild variant="secondary">
                <a href="/hardware/">See Hardware</a>
              </Button>
            </div>
          </div>
          <HeroReel />
        </div>
      </div>
    </section>
  )
}
