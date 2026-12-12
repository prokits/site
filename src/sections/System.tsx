import { MarkGlyph } from '@/components/Arrow'
import { vars } from '@/lib/utils'

// `system`: the page's one effect, the big scene parts-lock-into-the-whole (assets/scenes; markup from
// its scene.js header). The word "Robotics" steps into its place in the lab dashboard's title while
// the dashboard's four panels lock together; then three layers ink in (the in-session numbers, the lab
// in-charge's note, the platform's booking), and the screen steps aside for the heading and the rows.
// The screen is the page's one [data-visual] frame: a drawn UI, which cards.md marks so it never counts
// as a band (stacked full width on a tablet and a phone, it would otherwise read as one).
const ROWS = [
  { name: 'Robotic arms', units: 6, inSession: 5, mark: true },
  { name: 'Development kits', units: 12, inSession: 9 },
  { name: 'Edge-computing kits', units: 8, inSession: 8 },
  { name: 'Lab benches', units: 10, inSession: 7 },
]

// the lab's week under the table, so the main pane is filled to its foot
const WEEK = [
  { day: 'Tue', what: 'AI and robotics workshop', who: 'Section A' },
  { day: 'Wed', what: 'Faculty development programme' },
  { day: 'Thu', what: 'Industry-oriented bootcamp', who: 'Groups B1 to B4' },
  { day: 'Fri', what: 'Project review', who: 'Group B2' },
]

export function System() {
  return (
    <section
      className="sc"
      id="system"
      data-big-scene="parts-lock-into-the-whole"
      data-big-scene-opts='{"hold": 1}'
      style={vars({ '--h': 1 })}
      aria-labelledby="pl-h"
    >
      <div className="sc__stage">
        <p className="pl__word" aria-hidden="true">
          Robotics
        </p>
        <div
          className="pl__ui dash"
          data-ui=""
          data-visual=""
          role="img"
          aria-label="The Prokits platform showing the lab dashboard."
        >
          <div className="pl__panel pl__bar">
            <span className="dash__brand">
              <MarkGlyph />
              <b>Prokits</b>
            </span>
            <span className="dash__tab is-on">Labs</span>
            <span className="dash__tab">Programmes</span>
            <span className="dash__tab">Assessment</span>
          </div>
          <div className="pl__panel pl__side">
            <small>Labs</small>
            <span className="is-on">Robotics lab</span>
            <span>AI and vision lab</span>
            <span>Embedded lab</span>
            <small>Programmes</small>
            <span>Workshop</span>
            <span>Bootcamp</span>
            <span>Semester</span>
          </div>
          <div className="pl__panel pl__main">
            <p className="pl__title">
              <span className="pl__title-word">Robotics</span>
              {' lab'}
            </p>
            <p className="dash__meta">
              <span className="dash__live" aria-hidden="true" />
              Session 3 · in session now
            </p>
            <table className="dash__table">
              <thead>
                <tr>
                  <th>Hardware</th>
                  <th className="n">Units</th>
                  <th className="n">In session</th>
                  <th>Use</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.name}>
                    {r.mark ? (
                      <td>
                        <span className="dash__marked" data-layer="2">
                          {r.name}
                        </span>
                      </td>
                    ) : (
                      <td>{r.name}</td>
                    )}
                    <td className="n mono">{r.units}</td>
                    <td className="n mono" data-layer="1">
                      {r.inSession}
                    </td>
                    <td>
                      <span
                        className="dash__bar"
                        style={vars({ '--v': (r.inSession / r.units).toFixed(2) })}
                      >
                        <b data-layer="1" data-ink="x" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="dash__h dash__week-h">This week</p>
            <ul className="dash__week">
              {WEEK.map((w) => (
                <li key={w.day}>
                  <span className="dash__day mono">{w.day}</span>
                  <span className="dash__what">{w.what}</span>
                  {w.who ? <span className="dash__who">{w.who}</span> : null}
                </li>
              ))}
            </ul>
          </div>
          <div className="pl__panel pl__insp">
            <p className="dash__h">Notes</p>
            <div className="dash__note" data-layer="2">
              <b>
                <i>LI</i>Lab in-charge
              </b>
              Group B4 needs a second arm for Thursday&rsquo;s bootcamp.
            </div>
            <div className="dash__note dash__note--platform" data-layer="3">
              <b>
                <i>
                  <MarkGlyph />
                </i>
                Prokits
              </b>
              Arm 05 is free on Thursday at 14:00. Booked for Group B4.
            </div>
          </div>
        </div>
        <div className="pl__spec">
          <h2 id="pl-h">How the lab fits together</h2>
          <dl>
            <div>
              <dt>Hardware</dt>
              <dd>4 lines: arms, kits, lab equipment</dd>
            </div>
            <div>
              <dt>Academy</dt>
              <dd>5 programmes, workshop to semester</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>5 modules for one lab day</dd>
            </div>
            <div>
              <dt>Subjects</dt>
              <dd>7 subject areas</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
