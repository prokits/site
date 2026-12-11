import { MarkGlyph } from '@/components/Arrow'
import { vars } from '@/lib/utils'

// The four hardware lines, each as the platform shows it (kit fragments pasted and rewritten):
// the arm's joints (window, compact), a student build (checklist), an edge kit's run (notify), and the
// lab with its four lines (a hub diagram).

// (a) Arm 03's device window: one row per joint, its angle in mono and a small bar; the arm works down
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

// (b) a student build on a development kit: two of six steps done, the third in progress.
const STEPS = [
  { label: 'Assemble chassis', done: true },
  { label: 'Wire motor driver', done: true },
  { label: 'Calibrate sensors', now: true },
  { label: 'Test run' },
  { label: 'Tune line following' },
  { label: 'Record the run' },
]

export function BuildChecklist() {
  return (
    <div className="ui ui-panel ui-checks" data-ui="checklist">
      <div className="ui-checks__head">
        <div className="ui-title">Line follower build</div>
        <span className="ui-spacer" />
        <div className="ui-meta" data-checks-count="">
          2 of 6
        </div>
      </div>
      <div className="ui-checks__bar">
        <i data-checks-bar="" style={vars({ '--k': 0.333 })} />
      </div>
      <ul className="ui-checks__list">
        {STEPS.map((s) => (
          <li key={s.label} className={s.done ? 'ui-check is-done' : 'ui-check'}>
            <span className="ui-check__box">
              <svg viewBox="0 0 16 16">
                <path d="m4.5 8.2 2.3 2.3 4.7-5" />
              </svg>
            </span>
            <span className="ui-check__label">{s.label}</span>
            {s.now ? <span className="ui-chip ui-chip--plain build__now">In progress</span> : null}
          </li>
        ))}
      </ul>
    </div>
  )
}

// (c) an AI edge-computing kit running a model on the device, newest first.
export function EdgeNotify() {
  return (
    <div className="ui ui-notify" data-ui="notify">
      <ul className="ui-notify__list" data-notify-list="">
        <li className="ui-note">
          <span className="ui-note__ico">
            <svg className="ui-icon" viewBox="0 0 16 16">
              <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
            </svg>
          </span>
          <span className="ui-note__text">
            <span className="ui-note__title">
              Edge kit 07<time>now</time>
            </span>
            <span className="ui-note__body">Results sent to Group A3</span>
          </span>
          <span className="ui-btn ui-btn--sm ui-note__btn">View</span>
        </li>
        <li className="ui-note">
          <span className="ui-note__ico">
            <svg className="ui-icon" viewBox="0 0 16 16">
              <circle cx="8" cy="8" r="5.5" />
              <path d="M8 5v3l2 1.5" />
            </svg>
          </span>
          <span className="ui-note__text">
            <span className="ui-note__title">
              Edge kit 07<time>1m</time>
            </span>
            <span className="ui-note__body">Running on device</span>
          </span>
        </li>
        <li className="ui-note">
          <span className="ui-note__ico">
            <svg className="ui-icon" viewBox="0 0 16 16">
              <path d="M4 2.5h5l3 3v8H4z" />
              <path d="M9 2.5v3h3" />
            </svg>
          </span>
          <span className="ui-note__text">
            <span className="ui-note__title">
              Edge kit 07<time>3m</time>
            </span>
            <span className="ui-note__body">Model loaded</span>
          </span>
        </li>
        <li className="ui-note">
          <span className="ui-note__ico">
            <svg className="ui-icon" viewBox="0 0 16 16">
              <path d="M8 12.5v-9" />
              <path d="m4.5 7 3.5-3.5L11.5 7" />
            </svg>
          </span>
          <span className="ui-note__text">
            <span className="ui-note__title">
              Group A3<time>5m</time>
            </span>
            <span className="ui-note__body">Model sent to Edge kit 07</span>
          </span>
        </li>
        <li className="ui-note">
          <span className="ui-note__ico">
            <svg className="ui-icon" viewBox="0 0 16 16">
              <path d="M2.5 5.5h2l1-1.5h5l1 1.5h2v7h-11z" />
              <circle cx="8" cy="8.7" r="2.2" />
            </svg>
          </span>
          <span className="ui-note__text">
            <span className="ui-note__title">
              Edge kit 07<time>8m</time>
            </span>
            <span className="ui-note__body">Camera connected</span>
          </span>
        </li>
      </ul>
    </div>
  )
}

// (d) the lab at the hub of its four hardware lines (the hub-tools preset's shape, the client's words).
export const LAB_DIAGRAM = JSON.stringify({
  layout: 'hub',
  alt: 'The lab at the centre of its four hardware lines: arms, development kits, edge kits and benches.',
  center: { label: 'Lab', icon: 'brand/prokits-mark-paper.svg' },
  spokes: [{ label: 'Arms' }, { label: 'Development kits' }, { label: 'Edge kits' }, { label: 'Benches' }],
})

export const LAB_DIAGRAM_STILL = JSON.stringify({
  ...JSON.parse(LAB_DIAGRAM),
  motion: { pulse: 'none' },
})
