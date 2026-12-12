import { Button } from '@/components/ui/button'
import { Arrow } from '@/components/Arrow'
import { demoHref } from '@/site.ts'

// The hero, dealt `photo` (assets/layout/hero-photo.html, layout.css "hero--photo"): the photograph over
// the whole first screen and the words straight on its empty dark left half (data-box="none",
// data-tone="dark"): no box, no scrim, no facts. The h1 on the three lines the copy breaks it into, the
// lead, then the two buttons. From 1023px down the kit moves the photograph under the header and the
// words onto the page ground. Where the photograph is cut (--ly-pos, --ly-pos-phone) is set in
// hardware.css (.hw-hero).
export function HardwareHero() {
  return (
    <section
      className="hero hero--photo hw-hero"
      data-enter=""
      data-calm="left"
      data-box="none"
      data-tone="dark"
      aria-labelledby="hero-h"
    >
      <img
        className="hero__bg"
        src="/media/hw-hero.webp"
        srcSet="/media/hw-hero-1200.webp 1200w, /media/hw-hero.webp 2400w"
        sizes="(max-width: 1023px) 130vw, 100vw"
        alt="A silver robot arm with a soft gripper against a dark grey backdrop."
        width={2400}
        height={1600}
        fetchPriority="high"
      />
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__text">
            <h1 id="hero-h">
              Lab hardware
              <br />
              for robotics
              <br />
              and AI
            </h1>
            <p className="hero__lead">
              Prokits equips college labs with robotic arms, kits for building robots and devices that run AI models locally.
            </p>
            <div className="btn-row">
              <Button asChild variant="primary">
                <a href={demoHref('hardware')}>
                  Book a Demo
                  <Arrow />
                </a>
              </Button>
              <Button asChild variant="secondary">
                <a href="#lines">Browse Equipment</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
