import { vars } from '@/lib/utils'
import { ProgrammeCalendar } from '@/mocks/ProgrammeCalendar'

// `academy`, split-text-left (the calendar-frame variant) on the band's surface ground, with the dealt
// moment iris-opens: the page's base ground opens through a circle onto this section's own. The .wrap
// is the split's grid, so stacked the words and the frame are its two rows: on a phone (.g2m) and a
// tablet (page CSS, --h: 2) the words take the first screen and the calendar's frame the second.
const PROGRAMMES = [
  ['AI and robotics workshops', 'Hands-on sessions in AI and robotics'],
  ['Faculty development programmes', 'Training for the faculty who teach these subjects'],
  ['Industry-oriented bootcamps', 'Intensive courses aimed at industry practice'],
  ['Semester-long programmes', 'Teaching that runs for a full semester'],
  ['Project-based learning', 'Learning a subject by building a project'],
]

export function Academy() {
  return (
    <section
      className="section ground-surface g2m"
      id="academy"
      data-moment="iris-opens"
      data-moment-opts='{"from": "base"}'
      aria-labelledby="academy-h"
    >
      <div className="wrap grid">
        <div className="span-5 stack-5">
          <h2 id="academy-h">Academy programmes for faculty and students</h2>
          <p className="t-lead">
            The academy has five programmes, from a workshop to a full semester. One of them trains your faculty.
          </p>
          <ul className="rows">
            {PROGRAMMES.map(([name, line]) => (
              <li key={name}>
                <span className="rows__name">{name}</span>
                <p>{line}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="frame frame--split frame--lit span-6 start-7">
          <div className="stage stage--fade-b">
            <div
              className="at-rise fit to-edge"
              style={vars({ '--fit-max': '440px', '--ax': 'max(48px, 50% - 220px)', '--ay': '48px', '--ay-sm': '24px' })}
            >
              <ProgrammeCalendar />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
