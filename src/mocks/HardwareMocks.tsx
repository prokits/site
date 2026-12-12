import { MarkGlyph } from '@/components/Arrow'
import { vars } from '@/lib/utils'

// Arm 03's device window: one row per joint, its angle in mono and a small bar; the arm works down
// the queued joints (Queued, then Moving, then Holding), the window's own loop.
const JOINTS = [
  { j: 'J1', name: 'Base', deg: '−12.4°', v: 0.07, st: 'Holding' },
  { j: 'J2', name: 'Shoulder', deg: '35.0°', v: 0.19, st: 'Holding' },
  { j: 'J3', name: 'Elbow', deg: '88.2°', v: 0.49, st: 'Queued' },
  { j: 'J4', name: 'Wrist 1', deg: '−4.6°', v: 0.03, st: 'Queued' },
  { j: 'J5', name: 'Wrist 2', deg: '61.3°', v: 0.34, st: 'Queued' },
  { j: 'J6', name: 'Wrist 3', deg: '0.0°', v: 0, st: 'Queued' },
]

export function ArmWindow() {
  return (
    <div
      className="ui ui-panel ui-win ui-win--compact arm"
      data-ui="window"
      data-ui-opts='{"compact":true}'
      data-open="Queued"
      data-work="Moving"
      data-done="Holding"
    >
      <div className="ui-win__bar">
        <span className="ui-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ui-win__crumb">
          <MarkGlyph />
          Arm 03 <i>·</i> <b>Online</b>
        </span>
        <span className="ui-spacer" />
        <span className="ui-win__search" aria-hidden="true">
          <svg className="ui-icon" viewBox="0 0 16 16">
            <circle cx="7" cy="7" r="4.5" />
            <path d="m10.5 10.5 3 3" />
          </svg>
          <span className="ui-win__ph">Search</span>
          <span className="ui-kbd">/</span>
        </span>
      </div>
      <div className="ui-win__body">
        <nav className="ui-win__side" aria-hidden="true">
          <span className="ui-win__nav is-on">
            Joints<em>6</em>
          </span>
          <span className="ui-win__nav">Tasks</span>
          <span className="ui-win__nav">Runs</span>
          <span className="ui-win__nav">Log</span>
        </nav>
        <div className="ui-win__main">
          <div className="ui-win__cols" aria-hidden="true">
            <span>Joint</span>
            <span>Angle</span>
            <span>Status</span>
            <span />
          </div>
          <ul className="ui-win__rows">
            {JOINTS.map((r) => (
              <li key={r.j} className="ui-win__row" data-row="">
                <span className="ui-avatar arm__j mono">{r.j}</span>
                <span className="ui-win__who">{r.name}</span>
                <span className="ui-win__sub">
                  <span className="mono">{r.deg}</span>
                  <span className="arm__bar" aria-hidden="true">
                    <i style={vars({ '--v': r.v })} />
                  </span>
                </span>
                <span className={r.st === 'Holding' ? 'ui-win__st is-done' : 'ui-win__st'} data-st="">
                  {r.st}
                </span>
                <span className="ui-win__age" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
