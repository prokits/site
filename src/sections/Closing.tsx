import { vars } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Arrow } from '@/components/Arrow'

// footer.closing#contact: row 1 the dealt close (close-type: the h2, the small line, the one big button),
// row 2 footer-columns (the logo and the client's tagline, four columns named and ordered as the nav,
// the legal row). No Privacy or Terms (no such pages), no socials, no credits (no third-party pictures).
const COLUMNS: Array<[string, string, string[]]> = [
  ['Hardware', '#hardware', ['Preassembled robotic arms', 'Robotics development kits', 'AI edge-computing kits', 'Complete laboratory equipment']],
  [
    'Academy',
    '#academy',
    [
      'AI and robotics workshops',
      'Faculty development programmes',
      'Industry-oriented bootcamps',
      'Semester-long programmes',
      'Project-based learning',
    ],
  ],
  [
    'Platform',
    '#platform',
    ['Learning management', 'Lab management', 'Hardware monitoring', 'Student assessment', 'Institutional dashboards'],
  ],
  [
    'Subjects',
    '#subjects',
    [
      'Robotics and automation',
      'Artificial intelligence and machine learning',
      'Computer vision',
      'Embedded systems and\u00a0IoT',
      'Autonomous systems',
      'Industrial automation',
      'Physical AI',
    ],
  ],
]

export function Closing() {
  return (
    <footer className="footer closing" id="contact" style={vars({ "--hm": 2 })} aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">A robotics and AI lab from one supplier</h2>
            <p className="t-small muted">Hardware, programmes and a platform across 7 subject areas.</p>
          </div>
          <Button asChild variant="primary" size="xl">
            <a href="#demo">
              Book a Demo
              <Arrow />
            </a>
          </Button>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="#top">
                <img src="brand/prokits-logo-ink.svg" alt="Prokits" width={104} height={24} loading="lazy" />
              </a>
              <p className="footer__lede">Building the next generation of industry-ready talent.</p>
            </div>
            {COLUMNS.map(([head, href, links]) => (
              <div key={head} className="span-2 footer__col">
                <h3>{head}</h3>
                <ul>
                  {links.map((l) => (
                    <li key={l}>
                      <a href={href}>{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 Prokits</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
