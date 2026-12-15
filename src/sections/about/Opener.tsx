import { ArrowDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Arrow } from '@/components/Arrow'
import { demoHref } from '@/site.ts'

// The figures at the foot of the first screen, each over a hairline like the film's index on Home
// (src/sections/Hero.tsx). All four are the catalogue's own counts (src/articles/meta.ts TAGS, the
// hardware lines, the Academy's formats) and the rollout's length (Rollout.tsx).
const FACTS = [
  { figure: '7', label: 'Subject areas' },
  { figure: '4', label: 'Lines of lab hardware' },
  { figure: '5', label: 'Programme formats' },
  { figure: '8', label: 'Weeks to the first practical' },
]

// The first screen, the opener Home, Hardware and Academy share (src/opener.css): hands soldering at a
// workbench on the right, the headline beside it, then the four figures.
export function AboutOpener() {
  return (
    <section className="hero opener ab-opener" data-enter="" data-nav-tone="dark" aria-labelledby="hero-h">
      <div className="opener__media" data-enter-media="">
        <img
          src="/media/hw-band.webp"
          srcSet="/media/hw-band-1200.webp 1200w, /media/hw-band.webp 2400w"
          sizes="(max-width: 760px) 150vw, (orientation: portrait) 100vw, 150svh"
          alt="Hands solder a small circuit board held in a clamp at a dark workbench."
          width={2400}
          height={1600}
          fetchPriority="high"
        />
      </div>
      <div className="wrap">
        <div className="hero-text opener__intro">
          <h1 id="hero-h">We Work with Robots<br /> Every Day</h1>
          <p>We’re a small team of robotics engineers. We supply robotics and AI labs to colleges in India, train the faculty and stay for the first practicals.</p>
          <div className="opener__actions">
            <Button asChild>
              <a href={demoHref('about')}>Book a Demo <Arrow /></a>
            </Button>
            <a className="opener__more" href="#locked">How We Work <ArrowDown aria-hidden="true" /></a>
          </div>
        </div>
        <dl className="ab-facts" aria-label="Prokits in figures">
          {FACTS.map(({ figure, label }) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd>
                <span className="ab-facts__bar" aria-hidden="true"><b /></span>
                <span className="ab-facts__figure">{figure}</span>
                <span className="ab-facts__label" aria-hidden="true">{label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
