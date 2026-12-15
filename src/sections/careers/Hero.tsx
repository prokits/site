import { Button } from '@/components/ui/button'
import { Arrow } from '@/components/Arrow'
import { vars } from '@/lib/utils'
import { careersMail } from './mail.ts'

// The first screen on the page's own white: the headline in very large type at the left, the lead and
// the two actions at the right on its last line, then a lab bench across the page.
export function CareersHero() {
  return (
    <section className="cr-hero" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="cr-hero__text">
          <h1 id="hero-h" data-rise="" style={vars({ '--i': 0 })}>
            Build Robotics Labs<br /> for Colleges
          </h1>
          <div className="cr-hero__side" data-rise="" style={vars({ '--i': 1 })}>
            <p>
              Prokits is a small team that works with industrial robots every day. We supply robotics and AI labs to
              colleges in India and train the faculty who teach in them.
            </p>
            <div className="cr-hero__actions">
              <Button asChild>
                <a href={careersMail()}>Write to Us <Arrow /></a>
              </Button>
              <a className="link" href="#hire">How We Hire</a>
            </div>
          </div>
        </div>
        <figure className="cr-hero__photo" data-rise="" style={vars({ '--i': 2 })}>
          <img
            src="/media/hw-lab.webp"
            srcSet="/media/hw-lab-800.webp 800w, /media/hw-lab.webp 1600w"
            sizes="(max-width: 1440px) calc(100vw - 2 * var(--gut)), 1360px"
            alt="An oscilloscope, a signal generator and power supplies on a lab bench, with people out of focus behind."
            width={1600}
            height={1200}
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  )
}
