import { Button } from '@/components/ui/button'
import { Arrow } from '@/components/Arrow'
import { LabView } from '@/mocks/LabView'

// Hero, dealt `centred` (assets/layout/hero-centred.html) on the page's flat paper: the h1, the lead,
// the two buttons, then the live lab view on the lit frame. No ground, no pill and no mark in the h1
// (the client's call: the headline stands alone).
export function Hero() {
  return (
    <section className="hero hero--centred" data-enter="" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__c">
            <h1 id="hero-h">Robotics and AI labs for colleges</h1>
            <p className="hero__lead">
              Prokits supplies the hardware, the programmes and the platform, so your students learn on real robots.
            </p>
            <div className="btn-row">
              <Button asChild variant="primary">
                <a href="#demo">
                  Book a Demo
                  <Arrow />
                </a>
              </Button>
              <Button asChild variant="secondary">
                <a href="#hardware">See Hardware</a>
              </Button>
            </div>
          </div>
          <div
            className="hero__window"
            role="img"
            aria-label="The Prokits platform showing a live lab view: a list of stations and the telemetry of one robotic arm."
          >
            <div className="ly-piece" aria-hidden="true">
              <LabView />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
