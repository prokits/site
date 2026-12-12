import { MarkGlyph } from '@/components/Arrow'

// The platform's assessment screen (app-frame: the kit's window as the list, its doc as the open item).
// The list: lab submissions by group. The window's still picture takes the first "To assess" row as
// assessed and opens the second, Group B2's, which is the report open beside it.
const SUBMISSIONS = [
  { g: 'A3', tone: 1, lab: 'Lab 3 · Pick and place', st: 'To assess', age: '2m' },
  { g: 'B2', tone: 3, lab: 'Lab 3 · Pick and place', st: 'To assess', age: '6m' },
  { g: 'A1', tone: 4, lab: 'Lab 3 · Pick and place', st: 'To assess', age: '11m' },
  { g: 'B4', tone: 2, lab: 'Lab 2 · Line follower', st: 'In review', age: '1h' },
  { g: 'A2', tone: 5, lab: 'Lab 2 · Line follower', st: 'In review', age: '2h' },
  { g: 'B1', tone: 1, lab: 'Lab 2 · Line follower', st: 'Assessed', age: '3h' },
  { g: 'B3', tone: 4, lab: 'Lab 2 · Line follower', st: 'Assessed', age: '4h' },
  { g: 'A4', tone: 2, lab: 'Lab 1 · Joint calibration', st: 'Assessed', age: '1d' },
  { g: 'B5', tone: 3, lab: 'Lab 1 · Joint calibration', st: 'Assessed', age: '1d' },
  { g: 'A5', tone: 5, lab: 'Lab 1 · Joint calibration', st: 'Assessed', age: '2d' },
]

const MODULES = ['Learning', 'Labs', 'Hardware', 'Assessment', 'Dashboards']

export function SubmissionsWindow() {
  return (
    <div
      className="ui ui-panel ui-win"
      data-ui="window"
      data-open="To assess"
      data-work="In review"
      data-done="Assessed"
    >
      <div className="ui-win__bar">
        <span className="ui-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ui-win__crumb">
          <MarkGlyph />
          Assessment <i>/</i> <b>To assess</b>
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
          {MODULES.map((m) => (
            <span key={m} className={m === 'Assessment' ? 'ui-win__nav is-on' : 'ui-win__nav'}>
              {m}
              {m === 'Assessment' ? <em>3</em> : null}
            </span>
          ))}
        </nav>
        <div className="ui-win__main">
          <div className="ui-win__cols" aria-hidden="true">
            <span>Group</span>
            <span>Submission</span>
            <span>Status</span>
            <span>Age</span>
          </div>
          <ul className="ui-win__rows">
            {SUBMISSIONS.map((s) => (
              <li key={s.g} className="ui-win__row" data-row="">
                <span className="ui-avatar" data-tone={s.tone}>
                  {s.g}
                </span>
                <span className="ui-win__who">{`Group ${s.g}`}</span>
                <span className="ui-win__sub">{s.lab}</span>
                <span className={s.st === 'Assessed' ? 'ui-win__st is-done' : 'ui-win__st'} data-st="">
                  {s.st}
                </span>
                <span className="ui-win__age">{s.age}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

// The open item: Group B2's lab report, the rubric and the action at its top, one marked phrase with
// the faculty's comment beside it.
export function AssessmentDoc() {
  return (
    <div className="ui ui-doc report" data-ui="doc">
      <article className="ui-doc__page">
        <div className="ui-doc__label">Lab report · submitted 6m ago</div>
        <div className="ui-doc__title">Lab 3: Pick and place · Group B2</div>
        <div className="report__rubric">
          <span className="report__key">Rubric</span>
          <span className="ui-chip ui-chip--plain">Method</span>
          <span className="ui-chip ui-chip--plain">Results</span>
          <span className="ui-chip ui-chip--plain">Safety</span>
          <span className="ui-spacer" />
          <span className="ui-btn ui-btn--sm">Mark as Assessed</span>
        </div>
        <div className="ui-doc__text">
          Aim: move five blocks from the tray to the marked squares with the robotic arm, on a path we taught it.
        </div>
        <div className="ui-doc__text">
          {'Method: we taught three waypoints and set the gripper to close on '}
          <mark className="ui-doc__mark is-on">the second sensor reading</mark>, so a block would not slip.
        </div>
        <div className="ui-doc__text">Result: five of five blocks placed. The run is saved to our lab record.</div>
        <div className="ui-doc__text">Next: the same task with the camera finding the blocks on the tray.</div>
        <div className="ui-doc__text">
          Safety: the arm ran inside the marked area, and the stop button was in reach for the whole run.
        </div>
      </article>
      <aside className="ui-doc__note ui-panel is-on" aria-live="polite">
        <div className="ui-doc__kind">
          <span className="ui-doc__dot" />
          <span data-doc-kind="">Comment</span>
        </div>
        <div className="ui-doc__msg" data-doc-msg="">
          Say which sensor, and why the second reading.
        </div>
        <div className="ui-doc__where" data-doc-where="">
          Faculty · Rubric: Method
        </div>
      </aside>
    </div>
  )
}
