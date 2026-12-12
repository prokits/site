import { Button } from '@/components/ui/button'
import { Arrow } from '@/components/Arrow'
import { demoHref } from '@/site.ts'

export function AcademyHero() {
  return (
    <section className="hero hero--film ac-hero" data-enter="" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text hero__in">
          <div className="hero__media hero__fill" data-moment="picture-develops">
            <img
              src="/media/ac-hero.webp"
              srcSet="/media/ac-hero-1200.webp 1200w, /media/ac-hero.webp 2400w"
              sizes="(max-width: 1023px) 150vh, min(1280px, 100vw - 160px)"
              alt="Three people in aprons and safety glasses work on a small robot at a steel bench."
              width={2400}
              height={1600}
              fetchPriority="high"
            />
            <div className="hero__over">
              <div>
                <h1 id="hero-h">Robotics and AI programmes for colleges</h1>
                <p className="hero__lead">
                  Prokits Academy runs workshops, semester courses and faculty training on lab equipment.
                </p>
                <div className="btn-row">
                  <Button asChild variant="primary">
                    <a href={demoHref('academy')}>
                      Book a Demo
                      <Arrow />
                    </a>
                  </Button>
                  <Button asChild variant="secondary">
                    <a href="#programmes">View Programmes</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
