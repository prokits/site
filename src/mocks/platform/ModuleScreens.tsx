import type { ReactNode } from 'react'
import { vars } from '@/lib/utils'
import { LAB, STATIONS } from './labDay'
import { StateChip, StateGlyph, WindowBar } from './Chrome'

// The five module screens of #modules (tabs-tour), one a tab, each built on a different kit fragment
// (doc, calendar, window, checklist, stat) inside the platform's own window bar, so they read as one
// app. Drawn without data-ui: a screen in a hidden tab cannot be measured, so nothing here waits on a
// fragment's script; nothing moves. The same lab day as every other window on the page: Thursday 11
// March (no year), Section B's Session 3 in the Robotics lab, the coursework Lab 3: Pick and place.

const DOC = (
  <svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 2.5h5l3 3v8H4z" />
    <path d="M9 2.5v3h3" />
  </svg>
)

// 1. learning management (doc): the coursework's brief, its hand-in marked and noted
export function CourseworkScreen() {
  return (
    <div className="ui ui-panel pf-win pf-doc">
      <WindowBar parts={['Learning', LAB.section, LAB.work]}>
        <span className="pf-st pf-st--plain">
          <StateGlyph state="done" />
          Published
        </span>
      </WindowBar>
      <div className="pf-doc__files" aria-hidden="true">
        <span className="pf-doc__file is-on">{DOC}Brief</span>
        <span className="pf-doc__file">{DOC}Rubric</span>
        <span className="pf-doc__file">{DOC}Hand-in</span>
      </div>
      <div className="pf-doc__body">
        <article className="ui-doc__page pf-doc__page">
          <div className="ui-doc__label">Brief</div>
          <div className="ui-doc__title">{LAB.work}</div>
          <div className="ui-doc__text">
            Teach the arm three waypoints. Then pick a block from the tray and place it on the marked square, three blocks
            in turn.
          </div>
          <div className="ui-doc__text">
            Record the run. After the session, <mark className="ui-doc__mark pf-mark">hand in the lab report</mark> with
            the run and your waypoints.
          </div>
          <div className="ui-doc__text">
            Keep the emergency stop in reach while the arm moves, and stop the arm before you reach into its space.
          </div>
          <div className="ui-doc__text">The rubric marks the method, the results and safety.</div>
        </article>
        <aside className="ui-doc__note ui-panel is-on pf-doc__note">
          <div className="ui-doc__kind">
            <span className="ui-doc__dot" />
            Hand-in
          </div>
          <div className="ui-doc__msg">The lab report goes to student assessment.</div>
          <div className="ui-doc__where">After {LAB.session}</div>
        </aside>
      </div>
    </div>
  )
}

// 2. lab management (calendar): the lab's month, today's three sessions beside it
// March laid out from a Monday the 1st; the lab is booked on the weekdays; today is Thursday the 11th
const MARCH: Array<{ d: number; out?: boolean; booked?: boolean; today?: boolean }> = [
  ...Array.from({ length: 31 }, (_, i) => {
    const d = i + 1
    return { d, booked: i % 7 < 5, today: d === 11 }
  }),
  ...[1, 2, 3, 4].map((d) => ({ d, out: true })),
]

const BOOKINGS: Array<{ t: string; s: string; who: string; at: 'done' | 'now' }> = [
  { t: '09:00', s: 'Session 1', who: 'Section A', at: 'done' },
  { t: '11:00', s: 'Session 2', who: 'Section A', at: 'done' },
  { t: '14:00', s: LAB.session, who: LAB.section, at: 'now' },
]

export function BookingScreen() {
  return (
    <div className="ui ui-panel pf-win pf-cal">
      <WindowBar parts={['Labs', LAB.room, 'Bookings']}>
        <span className="ui-btn ui-btn--sm">Book the Lab</span>
      </WindowBar>
      <div className="pf-cal__body">
        <div className="ui-calendar pf-cal__month">
          <div className="ui-cal__head">
            <div className="ui-cal__month">March</div>
            <span className="ui-spacer" />
            <span className="ui-cal__nav" aria-hidden="true">
              <svg className="ui-icon" viewBox="0 0 16 16">
                <path d="M10 4 6 8l4 4" />
              </svg>
            </span>
            <span className="ui-cal__nav" aria-hidden="true">
              <svg className="ui-icon" viewBox="0 0 16 16">
                <path d="m6 4 4 4-4 4" />
              </svg>
            </span>
          </div>
          <div className="ui-cal__dow" aria-hidden="true">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="ui-cal__days">
            {MARCH.map((c, i) => (
              <span
                key={i}
                className={`ui-cal__d${c.out ? ' is-out' : ''}${c.booked ? ' pf-booked' : ''}${c.today ? ' pf-today' : ''}`}
              >
                <b>{c.d}</b>
              </span>
            ))}
          </div>
        </div>
        <div className="pf-cal__day">
          <div className="pf-block__h">
            <span>Thursday 11 March</span>
            <span className="pf-block__n">3 sessions</span>
          </div>
          <ul className="pf-book">
            {BOOKINGS.map((b) => (
              <li key={b.s} className={b.at === 'now' ? 'pf-book__row is-now' : 'pf-book__row'}>
                <time className="mono">{b.t}</time>
                <span className="pf-today__who">
                  <b>{b.s}</b>
                  <span>{b.who}</span>
                </span>
                {b.at === 'now' ? (
                  <span className="pf-st pf-st--running pf-st--live">
                    <StateGlyph state="running" />
                    Now
                  </span>
                ) : (
                  <span className="pf-hw__st">
                    <StateGlyph state="done" />
                    Done
                  </span>
                )}
              </li>
            ))}
          </ul>
          <div className="pf-cal__foot">
            <span className="pf-cal__key pf-cal__key--booked" /> Booked
            <span className="pf-cal__key pf-cal__key--today" /> Today
          </div>
        </div>
      </div>
    </div>
  )
}

// 3. hardware monitoring (window): Station 03's hardware, the gripper that did not close
const PART_ICON: Record<string, ReactNode> = {
  arm: <path d="M3 13.5h6M6 13.5v-3.5l3.5-3.5M9.5 6.5l3-1.5M4.5 10h3" />,
  gripper: <path d="M5 2.5v4.5L3.5 10v3.5M11 2.5v4.5l1.5 3v3.5M5 7h6" />,
  camera: (
    <>
      <rect x="2.5" y="4.5" width="11" height="8" rx="1.5" />
      <circle cx="8" cy="8.5" r="2.25" />
    </>
  ),
  controller: (
    <>
      <rect x="2.5" y="3.5" width="11" height="9" rx="1.5" />
      <path d="M5 6.5h6M5 9.5h3" />
    </>
  ),
  stop: (
    <>
      <circle cx="8" cy="8" r="5.5" />
      <circle cx="8" cy="8" r="2.5" />
    </>
  ),
  power: <path d="M8 2.5V7M5 4.5a4.5 4.5 0 1 0 6 0" />,
  network: <path d="M2.5 6.5a8 8 0 0 1 11 0M4.5 8.75a5 5 0 0 1 7 0M6.5 11a2 2 0 0 1 3 0" />,
}

const PARTS: Array<{ icon: string; part: string; detail: string; st: ReactNode }> = [
  {
    icon: 'arm',
    part: 'Robotic arm',
    detail: 'Holding at waypoint 2',
    st: (
      <span className="pf-st pf-st--idle">
        <StateGlyph state="idle" />
        Paused
      </span>
    ),
  },
  { icon: 'gripper', part: 'Gripper', detail: 'Did not close on block 1', st: <StateChip state="attention" /> },
  { icon: 'camera', part: 'Camera', detail: 'Over the tray', st: <Plain word="Connected" /> },
  { icon: 'controller', part: 'Controller', detail: 'The arm’s controller', st: <Plain word="Connected" /> },
  { icon: 'stop', part: 'Emergency stop', detail: 'In reach of the group', st: <Plain word="Ready" glyph="ready" /> },
  { icon: 'power', part: 'Power', detail: 'Station supply', st: <Plain word="On" /> },
  { icon: 'network', part: 'Network', detail: 'Lab network', st: <Plain word="Connected" /> },
]

function Plain({ word, glyph = 'running' }: { word: string; glyph?: 'running' | 'ready' }) {
  return (
    <span className="pf-hw__st">
      <StateGlyph state={glyph} />
      {word}
    </span>
  )
}

export function HardwareScreen() {
  return (
    <div className="ui ui-panel ui-win ui-win--compact pf-win pf-hwwin">
      <WindowBar parts={['Hardware', LAB.room, 'Station 03']}>
        <span className="ui-btn ui-btn--ghost ui-btn--sm">Tell the Group</span>
      </WindowBar>
      <div className="ui-win__body">
        <nav className="ui-win__side" aria-hidden="true">
          <span className="ui-win__label pf-hwwin__label">
            {LAB.session}
            <i className="pf-live" />
          </span>
          {STATIONS.map((s) => (
            <span key={s.n} className={s.n === '03' ? 'ui-win__nav is-on' : 'ui-win__nav'}>
              Station <span className="mono">{s.n}</span>
              <em className={`pf-hwwin__g is-${s.state}`}>
                <StateGlyph state={s.state} />
              </em>
            </span>
          ))}
        </nav>
        <div className="ui-win__main">
          <div className="pf-hwwin__head">
            <span className="pf-open__name">
              <span className="pf-open__title">Station 03</span>
              <span className="pf-open__sub">
                Robotic arm <i>·</i> Group B3
              </span>
            </span>
            <StateChip state="attention" />
          </div>
          <ul className="ui-win__rows">
            {PARTS.map((p) => (
              <li key={p.part} className={p.icon === 'gripper' ? 'ui-win__row is-sel' : 'ui-win__row'}>
                <span className="pf-part">
                  <svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true">
                    {PART_ICON[p.icon]}
                  </svg>
                </span>
                <span className="ui-win__who">{p.part}</span>
                <span className="ui-win__sub">{p.detail}</span>
                {p.st}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

// 4. student assessment (checklist): Group A4's lab report from Session 2, marked against the rubric
const CHECKS: Array<{ label: string; at: 'done' | 'now' | 'next' }> = [
  { label: 'Read the lab report', at: 'done' },
  { label: 'Watch the recorded run', at: 'done' },
  { label: 'Mark the method', at: 'done' },
  { label: 'Mark the results', at: 'done' },
  { label: 'Mark safety', at: 'now' },
]

const TICK = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="m4.5 8.2 2.3 2.3 4.7-5" />
  </svg>
)

export function AssessmentScreen() {
  return (
    <div className="ui ui-panel pf-win pf-assess">
      <WindowBar parts={['Assessment', 'Lab 3', 'Group A4']}>
        <span className="ui-btn ui-btn--sm">Mark as Assessed</span>
      </WindowBar>
      <div className="pf-assess__body">
        <div className="ui-checks pf-assess__checks">
          <div className="ui-checks__head">
            <div className="ui-title">Rubric</div>
            <span className="ui-spacer" />
            <div className="ui-meta">4 of 5</div>
          </div>
          <div className="ui-checks__bar">
            <i style={vars({ '--k': 0.8 })} />
          </div>
          <ul className="ui-checks__list">
            {CHECKS.map((c) => (
              <li key={c.label} className={`ui-check${c.at === 'done' ? ' is-done' : ''}${c.at === 'now' ? ' pf-check-now' : ''}`}>
                <span className="ui-check__box">{TICK}</span>
                <span className="ui-check__label">{c.label}</span>
              </li>
            ))}
          </ul>
          <div className="pf-assess__note">
            <b>Note to Group A4</b>
            <span className="pf-assess__field">
              The method and the results are clear. Say in the safety section where the emergency stop was during the
              run.
            </span>
          </div>
        </div>
        <div className="pf-assess__side">
          <div className="pf-block__h">
            <span>Handed in</span>
            <span className="pf-block__n">After Session 2</span>
          </div>
          <ul className="pf-hw pf-assess__files">
            <li>
              <span className="pf-cc__file">{DOC}Lab report</span>
              <span className="pf-assess__kind">PDF</span>
            </li>
            <li>
              <span className="pf-cc__file">{DOC}Recorded run</span>
              <span className="pf-assess__kind">Video</span>
            </li>
            <li>
              <span className="pf-cc__file">{DOC}Waypoints</span>
              <span className="pf-assess__kind">File</span>
            </li>
          </ul>
          <div className="pf-assess__who">
            <span className="ui-avatar" data-tone="4">
              A4
            </span>
            <span className="pf-today__who">
              <b>Group A4</b>
              <span>Section A · Station 04</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

// 5. institutional dashboards (stat): the lab's term for the department, this week the one accent
const WEEKS = [0.52, 0.66, 0.6, 0.74, 0.7, 0.82, 0.64, 0.78, 0.86, 0.9]

export function ReportScreen() {
  const gap = 8
  const bw = (400 - gap * (WEEKS.length - 1)) / WEEKS.length
  return (
    <div className="ui ui-panel pf-win pf-report">
      <WindowBar parts={['Dashboards', LAB.room, 'Department report']}>
        <span className="ui-btn ui-btn--ghost ui-btn--sm">Export</span>
      </WindowBar>
      <div className="ui-stat pf-report__stat">
        <div className="ui-stat__head">
          <div className="ui-stat__top">
            <span className="ui-stat__label">Sessions in the lab</span>
            <span className="ui-stat__range">
              This term
              <svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="m4.5 6.5 3.5 3.5 3.5-3.5" />
              </svg>
            </span>
          </div>
          <div className="ui-stat__line">
            <span className="ui-stat__num pf-report__num">On schedule</span>
            <span className="ui-stat__sub">Sections A and B, every week</span>
          </div>
        </div>
        <div className="ui-stat__chart">
          <svg className="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
            <path className="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400" />
            <g className="ui-stat__bars">
              {WEEKS.map((v, i) => (
                <rect key={i} rx="3" x={(i * (bw + gap)).toFixed(2)} y={(120 - v * 120).toFixed(2)} width={bw.toFixed(2)} height={(v * 120).toFixed(2)} />
              ))}
            </g>
          </svg>
          <div className="ui-stat__axis" aria-hidden="true">
            <span>Week 1</span>
            <span>This week</span>
          </div>
        </div>
      </div>
      <ul className="pf-hw pf-report__rows">
        <li>
          <span>Sessions</span>
          <span className="pf-hw__st">
            <StateGlyph state="done" />
            On schedule
          </span>
        </li>
        <li>
          <span>Hardware</span>
          <span className="pf-hw__st">
            <StateGlyph state="attention" />1 station needs attention
          </span>
        </li>
        <li>
          <span>Assessment</span>
          <span className="pf-hw__st">
            <StateGlyph state="next" />3 lab reports to assess
          </span>
        </li>
      </ul>
    </div>
  )
}
