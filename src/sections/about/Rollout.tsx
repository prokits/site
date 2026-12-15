import { useEffect, useRef } from 'react'
import { vars } from '@/lib/utils'

type Step = { range: string; from: number; to: number; name: string; text: string }

// First call to first practical (the deck's slide 15), drawn as a Gantt chart: one row a step, its name,
// a track of the eight weeks with its bar across its own weeks, and what happens. The bars draw
// themselves left to right, one row after another, the first time the chart comes into view: the order
// is the point, so it is shown once. Without script, for reduced motion, or when
// the ruler is already on screen at load, they are simply there.
const STEPS: Step[] = [
  { range: 'Weeks 1 to 2', from: 1, to: 2, name: 'Plan', text: 'We visit the room, read your syllabus and size the lab for your largest class.' },
  { range: 'Weeks 3 to 5', from: 3, to: 5, name: 'Install', text: 'The hardware arrives, and we set up the benches and test every station.' },
  { range: 'Week 6', from: 6, to: 6, name: 'Train', text: 'Faculty and the lab in-charge work through every practical before students arrive.' },
  { range: 'Weeks 7 to 8', from: 7, to: 8, name: 'Run', text: 'The first sections take their first practical, with us in the room.' },
]
const WEEKS = 8

export function Rollout() {
  const ruler = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ruler.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < innerHeight) return
    el.dataset.armed = ''
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.dataset.drawn = ''
        io.disconnect()
      },
      { rootMargin: '0px 0px -22% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className="ab-rollout" aria-labelledby="rollout-h">
      <div className="wrap">
        <div className="co-head co-head--split">
          <h2 id="rollout-h">Eight Weeks to the First Practical</h2>
          <p>This is our plan for a standard lab, from your first call to your students’ first practical.</p>
        </div>
        <div className="ab-weeks" ref={ruler} style={vars({ '--weeks': WEEKS })}>
          <div className="ab-weeks__head" aria-hidden="true">
            <ol className="ab-weeks__ruler">
              {Array.from({ length: WEEKS }, (_, i) => (
                <li key={i}>Wk {i + 1}</li>
              ))}
            </ol>
          </div>
          <ol className="ab-weeks__steps">
            {STEPS.map((s, i) => (
              <li key={s.name} className="ab-step" style={vars({ '--from': s.from, '--to': s.to + 1, '--n': i })}>
                <div className="ab-step__label">
                  <p className="co-num">{s.range}</p>
                  <h3 className="ab-step__name">{s.name}</h3>
                </div>
                <div className="ab-step__track" aria-hidden="true">
                  <span className="ab-step__bar" />
                </div>
                <p className="ab-step__text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="ab-rollout__note">Rooms that need civil or electrical work first take longer. We’ll say so after we see the room.</p>
      </div>
    </section>
  )
}
