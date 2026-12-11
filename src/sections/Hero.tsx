import { Button } from '@/components/ui/button'
import { Arrow } from '@/components/Arrow'
import { LabView } from '@/mocks/LabView'
import { vars } from '@/lib/utils'

// Hero, dealt `centred` (assets/layout/hero-centred.html) on the bg-mist ground (its mist lowered to
// half, --g-k 0.5, so the blush is a whisper on the paper): the pill, the h1 with
// the client's mark inline, the lead, the two buttons, then the live lab view on the lit frame.
export function Hero() {
  return (
    <section
      className="hero hero--centred bg-mist"
      data-enter=""
      aria-labelledby="hero-h"
      style={vars({ '--g-k': 0.5 })}
    >
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__c">
            <a className="pill" href="#subjects">
              <span>7 subject areas</span>
              <span className="muted">Robotics, AI and five more</span>
            </a>
            <h1 id="hero-h" aria-label="Robotics and AI labs for colleges">
              <span className="ly-mark pk-mark" aria-hidden="true">
                <img src="brand/prokits-mark-ink.svg" alt="" width={249} height={442} />
              </span>
              {'Robotics and AI labs for colleges'}
            </h1>
            <p className="hero__lead">
              Prokits supplies the hardware, the programmes and the platform, so your students learn on real robots.
            </p>
            <div className="btn-row">
              <Button asChild variant="primary">
                <a href="#demo">
                  Book a demo
                  <Arrow />
                </a>
              </Button>
              <Button asChild variant="secondary">
                <a href="#hardware">See the hardware</a>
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
