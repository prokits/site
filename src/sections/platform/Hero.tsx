import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Arrow } from '@/components/Arrow'
import { demoHref } from '@/site.ts'
import { vars } from '@/lib/utils'
import { LAB } from '@/mocks/platform/labDay'
import { ModuleIcon, StateChip, StateGlyph } from '@/mocks/platform/Chrome'

// Hero, dealt `triptych` (assets/layout/hero-triptych.html): the h1 and its line on span-3, the collage
// on span-6, the one 64px button on span-3 at the right line. The collage holds five sets, one a module
// in the copy's order; layout.js crossfades them every 2.8 s (on a phone, under reduced motion and
// before the script, the first set stands). Each set is a lab photograph and one or two small cards of
// the platform drawn in platform.css in container units, never under 13px; in a phone's narrow collage
// the first set (the one a phone shows) stacks its card above the photograph and drops its note. Every set's photograph ends at 96% of the collage's width and height, so the kit's
// pause disc sits on its quiet corner; no card covers a face.

type Box = [number, number, number, number]
type Photo = { src: string; w: number; h: number; pos: string; box: Box; sm?: Box }

// a piece's place: left, top, width (and height) in % of the collage, set as custom properties so the
// first set can take another place in a phone's narrow collage (platform.css, `sm`)
function place(at: number[], sm?: number[]) {
  const keys = ['--l', '--t', '--w', '--h']
  const out: Record<string, string> = {}
  at.forEach((v, i) => (out[keys[i]] = `${v}%`))
  sm?.forEach((v, i) => (out[`${keys[i]}-s`] = `${v}%`))
  return out
}

function PhotoPiece({ photo, first = false }: { photo: Photo; first?: boolean }) {
  const small = photo.src.replace(/\.webp$/, '-600.webp')
  return (
    <div className="ly-piece" style={vars(place(photo.box, photo.sm))}>
      <img
        src={photo.src}
        srcSet={`${small} 600w, ${photo.src} ${photo.w}w`}
        sizes="(max-width: 639px) 92vw, (max-width: 1023px) 90vw, 40vw"
        width={photo.w}
        height={photo.h}
        alt=""
        style={vars({ objectPosition: photo.pos })}
        {...(first ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
      />
    </div>
  )
}

// a card's place in the collage: left, top and width in %; its height is its content's
type CardProps = { at: [number, number, number]; sm?: [number, number, number]; className?: string; children: ReactNode }
function Card({ at, sm, className, children }: CardProps) {
  return (
    <div className={`ly-piece ui pf-cc ${className ?? ''}`} style={vars(place(at, sm))}>
      {children}
    </div>
  )
}

function Label({ module, children }: { module: Parameters<typeof ModuleIcon>[0]['name']; children: ReactNode }) {
  return (
    <span className="pf-cc__label">
      <ModuleIcon name={module} />
      {children}
    </span>
  )
}

const DOC = (
  <svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 2.5h5l3 3v8H4z" />
    <path d="M9 2.5v3h3" />
  </svg>
)

export function PlatformHero() {
  return (
    <section className="hero hero--triptych pf-hero" data-enter="" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="span-3">
            <h1 id="hero-h">
              Lab software <br className="pf-br" />
              for robotics <br className="pf-br" />
              and AI
            </h1>
            <p className="hero__lead">
              Schedule practicals, see which stations need attention and mark each group’s lab report in Prokits.
            </p>
          </div>

          <div
            className="ly-collage pf-collage span-6 start-4"
            role="img"
            aria-label="Lab teaching, from preparing coursework to reviewing student reports."
          >
            {/* learning management: the coursework, and a group that has opened it */}
            <div className="ly-collage__set is-on">
              <PhotoPiece first photo={{ src: '/media/pf-learning.webp', w: 1200, h: 675, pos: '60% 40%', box: [4, 36, 92, 60], sm: [4, 50, 92, 46] }} />
              <Card at={[4, 4, 54]} sm={[4, 4, 78]}>
                <Label module="Learning">
                  Learning <i>·</i> {LAB.section}
                </Label>
                <span className="pf-cc__title">{LAB.work}</span>
                <span className="pf-cc__rows">
                  <span className="pf-cc__row">
                    <span className="pf-cc__file">{DOC}Brief</span>
                    <span className="pf-cc__muted">Read before the session</span>
                  </span>
                  <span className="pf-cc__row">
                    <span className="pf-cc__file">{DOC}Rubric</span>
                    <span className="pf-cc__muted">Method, results, safety</span>
                  </span>
                  <span className="pf-cc__row">
                    <span className="pf-cc__file">{DOC}Hand-in</span>
                    <span className="pf-cc__muted">Lab report</span>
                  </span>
                </span>
              </Card>
              <Card at={[61, 26, 35]} className="pf-cc--note pf-cc--wide">
                <span className="ui-avatar pf-cc__av" data-tone="3">
                  B2
                </span>
                <span className="pf-cc__stack">
                  <b>Group B2 opened it</b>
                  <span className="pf-cc__muted">Before {LAB.session}</span>
                </span>
              </Card>
            </div>

            {/* lab management: the room's bookings today, and its ten stations */}
            <div className="ly-collage__set" aria-hidden="true">
              <PhotoPiece photo={{ src: '/media/pf-lab.webp', w: 1200, h: 1800, pos: '55% 30%', box: [38, 4, 58, 92] }} />
              <Card at={[4, 12, 50]}>
                <Label module="Labs">
                  Labs <i>·</i> {LAB.room}
                </Label>
                <span className="pf-cc__title">Today</span>
                <span className="pf-cc__rows">
                  <span className="pf-cc__row">
                    <span className="pf-cc__stack">
                      <b>Session 1</b>
                      <span className="pf-cc__muted">Section A</span>
                    </span>
                    <span className="pf-cc__time mono">09:00</span>
                  </span>
                  <span className="pf-cc__row">
                    <span className="pf-cc__stack">
                      <b>Session 2</b>
                      <span className="pf-cc__muted">Section A</span>
                    </span>
                    <span className="pf-cc__time mono">11:00</span>
                  </span>
                  <span className="pf-cc__row is-now">
                    <span className="pf-cc__stack">
                      <b>{LAB.session}</b>
                      <span className="pf-cc__muted">{LAB.section}</span>
                    </span>
                    <span className="pf-st pf-st--running pf-st--live">
                      <StateGlyph state="running" />
                      Now
                    </span>
                  </span>
                </span>
              </Card>
              <Card at={[8, 64, 38]} className="pf-cc--grid">
                <span className="pf-cc__label">Stations</span>
                <span className="pf-cc__stations">
                  {(['running', 'running', 'attention', 'running', 'idle', 'running', 'running', 'offline', 'idle', 'idle'] as const).map(
                    (s, i) => (
                      <span key={i} className={`pf-cc__station is-${s}`}>
                        <StateGlyph state={s} />
                      </span>
                    ),
                  )}
                </span>
              </Card>
            </div>

            {/* hardware monitoring: one station's hardware, and the station that needs attention */}
            <div className="ly-collage__set" aria-hidden="true">
              <PhotoPiece photo={{ src: '/media/pf-monitoring.webp', w: 1200, h: 1800, pos: '40% 30%', box: [38, 4, 58, 92] }} />
              <Card at={[4, 13, 38]} className="pf-cc--note">
                <span className="pf-cc__ico">
                  <StateGlyph state="attention" />
                </span>
                <span className="pf-cc__stack">
                  <b>Station 03</b>
                  <span className="pf-cc__muted">Needs attention</span>
                </span>
              </Card>
              <Card at={[4, 42, 44]}>
                <Label module="Hardware">
                  Hardware <i>·</i> Station 02
                </Label>
                <span className="pf-cc__rows">
                  <span className="pf-cc__row">
                    <span>Robotic arm</span>
                    <StateChip state="running" live />
                  </span>
                  <span className="pf-cc__row">
                    <span>Gripper</span>
                    <span className="pf-cc__state">
                      <StateGlyph state="running" />
                      Closed
                    </span>
                  </span>
                  <span className="pf-cc__row">
                    <span>Camera</span>
                    <span className="pf-cc__state">
                      <StateGlyph state="running" />
                      Connected
                    </span>
                  </span>
                  <span className="pf-cc__row">
                    <span>Emergency stop</span>
                    <span className="pf-cc__state">
                      <StateGlyph state="ready" />
                      Ready
                    </span>
                  </span>
                </span>
              </Card>
            </div>

            {/* student assessment: Group A4's lab report (Session 2, earlier the same day) against the rubric */}
            <div className="ly-collage__set" aria-hidden="true">
              <PhotoPiece photo={{ src: '/media/pf-assessment.webp', w: 1200, h: 800, pos: '40% 50%', box: [4, 26, 92, 70] }} />
              <Card at={[38, 4, 58]}>
                <Label module="Assessment">
                  Assessment <i>·</i> {LAB.work}
                </Label>
                <span className="pf-cc__title">Group A4 · Lab report</span>
                <span className="pf-cc__rows">
                  <span className="pf-cc__row">
                    <span>Method</span>
                    <span className="pf-cc__state">
                      <StateGlyph state="done" />
                      Marked
                    </span>
                  </span>
                  <span className="pf-cc__row">
                    <span>Results</span>
                    <span className="pf-cc__state">
                      <StateGlyph state="done" />
                      Marked
                    </span>
                  </span>
                  <span className="pf-cc__row">
                    <span>Safety</span>
                    <span className="pf-cc__state pf-cc__muted">
                      <StateGlyph state="next" />
                      To mark
                    </span>
                  </span>
                </span>
                <span className="pf-cc__btn">Mark as Assessed</span>
              </Card>
            </div>

            {/* institutional dashboards: the lab's term for the department, laid on the tablet */}
            <div className="ly-collage__set" aria-hidden="true">
              <PhotoPiece photo={{ src: '/media/pf-dashboards.webp', w: 1200, h: 800, pos: '0% 50%', box: [4, 4, 92, 92] }} />
              <Card at={[8, 26, 46]}>
                <Label module="Dashboards">
                  Dashboards <i>·</i> {LAB.room}
                </Label>
                <span className="pf-cc__title">Sessions this term</span>
                <span className="pf-cc__bars" aria-hidden="true">
                  {[0.55, 0.7, 0.62, 0.8, 0.74, 0.86, 0.68, 0.9].map((v, i) => (
                    <i key={i} style={vars({ '--v': v })} />
                  ))}
                </span>
                <span className="pf-cc__rows">
                  <span className="pf-cc__row">
                    <span>Sessions</span>
                    <span className="pf-cc__muted">On schedule</span>
                  </span>
                  <span className="pf-cc__row">
                    <span>Hardware</span>
                    <span className="pf-cc__muted">1 needs attention</span>
                  </span>
                  <span className="pf-cc__row">
                    <span>Assessment</span>
                    <span className="pf-cc__muted">3 to assess</span>
                  </span>
                </span>
              </Card>
            </div>
          </div>

          <div className="span-3 start-10 hero__cta">
            <Button asChild variant="primary">
              <a href={demoHref('platform')}>
                Book a Demo
                <Arrow />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
