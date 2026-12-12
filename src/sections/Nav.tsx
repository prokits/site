import { Button } from '@/components/ui/button'
import { vars } from '@/lib/utils'
import { ArmWindow, BuildChecklist, EdgeNotify, LAB_DIAGRAM_STILL } from '@/mocks/HardwareMocks'
import type { ReactNode } from 'react'

// The bar, dealt nav-cards: the client's logo, four words, the main action. "Hardware" opens the panel of
// four menu cards, one per hardware line (its name and grey line from the copy), each panel a small
// still crop of that line's visual in the hardware section; on a phone system.js turns the bar into a
// sheet, where the cards are plain rows.
const CARDS: Array<[string, string, ReactNode]> = [
  [
    'Preassembled robotic arms',
    'Arms that arrive assembled',
    <div className="stage stage--fade-br">
      <div className="at-corner" style={vars({ '--ax': '16px', '--ay': '16px' })}>
        <ArmWindow />
      </div>
    </div>,
  ],
  [
    'Robotics development kits',
    'Kits for students who develop their own robots',
    <div className="stage stage--fade-br">
      <div className="at-corner" style={vars({ '--ax': '16px', '--ay': '16px' })}>
        <BuildChecklist />
      </div>
    </div>,
  ],
  [
    'AI edge-computing kits',
    'Kits that run AI models on the device itself',
    <div className="stage stage--fade-br">
      <div className="at-corner" style={vars({ '--ax': '16px', '--ay': '16px' })}>
        <EdgeNotify />
      </div>
    </div>,
  ],
  [
    'Complete laboratory equipment',
    'The equipment for a whole lab, from one supplier',
    <div className="dg" data-diagram={LAB_DIAGRAM_STILL} data-dg-still="" />,
  ],
]

export function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <a className="nav__logo" href="#top">
          <img src="brand/prokits-logo-ink.svg" alt="Prokits" width={104} height={24} />
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="#hardware">
              {'Hardware '}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M3 4.5l3 3 3-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                {CARDS.map(([name, line, crop]) => (
                  <a key={name} className="menu-card span-3" href="#hardware">
                    <div className="panel" data-ui-still="">
                      {crop}
                    </div>
                    <span className="t-card">{name}</span>
                    <span className="t-small muted">{line}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#academy">
              Academy
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#platform">
              Platform
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#subjects">
              Subjects
            </a>
          </div>
        </nav>
        <div className="nav__actions">
          <Button asChild variant="primary">
            <a href="#demo">Book a Demo</a>
          </Button>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  )
}
