import { vars } from '@/lib/utils'

// `subjects`, a split on the dealt bg-band ground: the h2, the line and the seven areas as rows on the
// left; on the right one diagram card, the lab at the hub of the seven areas (the hub-branches preset's
// hub, seven spokes with short labels; a hub takes 3 to 8), its pulses running: the split's one loop,
// mounted as the recipes mount it (data-ui-loop on its frame, the pause disc in the frame's corner).
// The band's minimum height (--g-screen) is the section's own screens, as system.css counts them, and
// the .wrap is the split's grid: on a phone (.g2m) the words take the first screen and the frame the
// second; on a tablet the frame is cut (page CSS) so the section stays one screen.
const AREAS = [
  'Robotics and automation',
  'Artificial intelligence and machine learning',
  'Computer vision',
  'Embedded systems and IoT',
  'Autonomous systems',
  'Industrial automation',
  'Physical AI',
]

const SUBJECTS_DIAGRAM = JSON.stringify({
  layout: 'hub',
  alt: 'The lab at the centre of the seven subject areas it teaches.',
  center: { label: 'Lab', icon: 'brand/prokits-mark-paper.svg' },
  spokes: [
    { label: 'Robotics' },
    { label: 'AI and ML' },
    { label: 'Vision' },
    { label: 'Embedded and IoT' },
    { label: 'Autonomous' },
    { label: 'Industrial' },
    { label: 'Physical AI' },
  ],
})

export function Subjects() {
  return (
    <section
      className="section bg-band g2m"
      id="subjects"
      style={vars({ '--g-screen': 'calc(var(--hm, var(--h, 1)) * 100lvh)' })}
      aria-labelledby="subjects-h"
    >
      <div className="wrap grid">
        <div className="span-5 stack-5">
          <h2 id="subjects-h">7 subject areas</h2>
          <p className="t-lead">
            Each hardware line, programme and platform module is there to teach one or more of these areas.
          </p>
          <ul className="rows">
            {AREAS.map((a) => (
              <li key={a}>
                <span className="rows__name">{a}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="frame frame--split span-6 start-7" data-ui-loop="" data-ui-pause-host="">
          <div className="dg" data-diagram={SUBJECTS_DIAGRAM} />
        </div>
      </div>
    </section>
  )
}
