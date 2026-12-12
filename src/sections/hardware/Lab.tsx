import { useState } from 'react'
import { labPlan } from '../labPlan'

export function Lab() {
  const [students, setStudents] = useState('24')
  const [group, setGroup] = useState('3')
  const plan = labPlan(students, group)

  return (
    <section className="section photo-band photo-band--bleed" id="lab" aria-labelledby="lab-h">
      <img
        src="/media/hw-band.webp"
        srcSet="/media/hw-band-1200.webp 1200w, /media/hw-band.webp 2400w"
        sizes="(max-width: 780px) 100vw, 115vw"
        alt="A person soldering a small circuit board under a warm lamp."
        width={2400}
        height={1600}
        loading="lazy"
      />
      <div className="wrap">
        <div className="lab-plan">
          <h2 id="lab-h">Lab station calculator</h2>
          <p>Use your largest class. Each group gets one station so everyone can work at the same time.</p>
          <div className="lab-inputs">
            <label>Class size
              <input id="class-size" type="number" inputMode="numeric" min="1" step="1"
                value={students} onChange={e => setStudents(e.target.value)} />
            </label>
            <label>Students per group
              <input id="group-size" type="number" inputMode="numeric" min="1" step="1"
                value={group} onChange={e => setGroup(e.target.value)} />
            </label>
          </div>
          <div className="lab-result">
            <output htmlFor="class-size group-size" aria-live="polite">
              {plan ? `${plan.stations} ${plan.stations === 1 ? 'station' : 'stations'} needed` : 'Enter positive whole numbers.'}
            </output>
            {plan && (
              <a className="link" href={`/?interest=hardware&students=${plan.students}&group=${plan.group}#demo`}>
                Include in demo request
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
