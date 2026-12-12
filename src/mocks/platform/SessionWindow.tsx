import { HARDWARE, LAB, MODULES, OPEN_STATION, STATIONS, STEPS } from './labDay'
import { Crumb, Dots, ModuleIcon, SearchBox, StateChip, StateGlyph, WindowBar } from './Chrome'

// The session window (#session, app-frame): the kit's window as the list pane (its bar, the module
// sidebar, the session's ten stations with their states) beside the open station (Station 02, Group
// B2): its task, what the station has logged, the state of its hardware in plain words, and who worked
// at it earlier today. Drawn as live HTML in the kit's tokens; nothing in it moves.

export function StationList() {
  return (
    <div className="ui ui-panel pf-list">
      <WindowBar parts={['Labs', LAB.room, LAB.session]}>
        <SearchBox />
      </WindowBar>
      <div className="pf-list__body">
        <nav className="pf-side" aria-hidden="true">
          {MODULES.map((m) => (
            <span key={m} className={m === 'Labs' ? 'pf-side__item is-on' : 'pf-side__item'}>
              <ModuleIcon name={m} />
              {m}
              {m === 'Hardware' ? <em>1</em> : null}
            </span>
          ))}
          <span className="pf-side__label">Today</span>
          <span className="pf-side__item pf-side__item--sub">Session 1</span>
          <span className="pf-side__item pf-side__item--sub">Session 2</span>
          <span className="pf-side__item pf-side__item--sub is-here">
            {LAB.session}
            <i className="pf-live" />
          </span>
        </nav>
        <div className="pf-list__main">
          <div className="pf-list__head">
            <span>
              {LAB.section} <i>·</i> {LAB.work}
            </span>
            <span className="pf-list__count">10 stations</span>
          </div>
          <ul className="pf-rows">
            {STATIONS.map((s) => (
              <li key={s.n} className={s.n === OPEN_STATION ? 'pf-row is-sel' : 'pf-row'}>
                <span className="pf-row__id mono">{s.n}</span>
                <span className="pf-row__name">{`Station ${s.n}`}</span>
                <span className="pf-row__sub">
                  {s.kind}
                  <i>·</i>
                  {s.group ? `Group ${s.group}` : 'No group'}
                </span>
                <StateChip state={s.state} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

// newest first: Group B2's run at Station 02 so far
const LOG = [
  ['14:36', 'Block 3 picked from the tray'],
  ['14:34', 'Block 2 placed on its square'],
  ['14:31', 'Block 2 picked from the tray'],
  ['14:29', 'Block 1 placed on its square'],
  ['14:27', 'Block 1 picked from the tray'],
  ['14:22', 'Three waypoints saved'],
  ['14:08', 'Group B2 checked in'],
  ['14:05', 'Session 3 opened'],
]

const TODAY = [
  { s: 'Session 1', who: 'Section A · Group A2', at: 'done' as const, word: 'Done' },
  { s: 'Session 2', who: 'Section A · Group A4', at: 'done' as const, word: 'Done' },
  { s: 'Session 3', who: 'Section B · Group B2', at: 'now' as const, word: 'Now' },
]

export function OpenStation() {
  return (
    <div className="ui pf-open">
      <div className="pf-bar pf-open__bar">
        <Dots />
        <Crumb parts={['Labs', LAB.session, `Station ${OPEN_STATION}`]} />
        <span className="ui-spacer" />
        <span className="ui-btn ui-btn--ghost ui-btn--sm pf-open__act">Message Group</span>
        <span className="ui-btn ui-btn--sm">Pause Station</span>
      </div>
      <div className="pf-open__head">
        <span className="pf-open__id mono">{OPEN_STATION}</span>
        <span className="pf-open__name">
          <span className="pf-open__title">{`Station ${OPEN_STATION}`}</span>
          <span className="pf-open__sub">
            Robotic arm <i>·</i> Group B2
            <span className="pf-open__sec">
              {' '}
              <i>·</i> {LAB.section}
            </span>
          </span>
        </span>
        <StateChip state="running" live />
      </div>
      <div className="pf-open__cols">
        <div className="pf-col">
          <section className="pf-block pf-block--task">
            <div className="pf-block__h">
              <span>Task</span>
              <span className="pf-block__n">Step 3 of 5</span>
            </div>
            <div className="pf-task">{LAB.work}</div>
            <span className="pf-seg" aria-hidden="true">
              {STEPS.map((s) => (
                <i key={s.label} className={`is-${s.at}`} />
              ))}
            </span>
            <ul className="pf-steps">
              {STEPS.map((s) => (
                <li key={s.label} className={`pf-step is-${s.at}`}>
                  <StateGlyph state={s.at} />
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="pf-block pf-block--log">
            <div className="pf-block__h">
              <span>Activity</span>
              <span className="pf-block__n">Group B2</span>
            </div>
            <ul className="pf-log">
              {LOG.map(([t, what]) => (
                <li key={t}>
                  <time className="mono">{t}</time>
                  <span>{what}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <div className="pf-col">
          <section className="pf-block pf-block--hw">
            <div className="pf-block__h">
              <span>Hardware</span>
              <span className="pf-block__n">All connected</span>
            </div>
            <ul className="pf-hw">
              {HARDWARE.map((h) => (
                <li key={h.part}>
                  <span>{h.part}</span>
                  <span className="pf-hw__st">
                    <StateGlyph state={h.glyph === 'ready' ? 'ready' : 'running'} />
                    {h.state}
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <section className="pf-block pf-block--today">
            <div className="pf-block__h">
              <span>Today at this station</span>
            </div>
            <ul className="pf-hw pf-today">
              {TODAY.map((t) => (
                <li key={t.s}>
                  <span className="pf-today__who">
                    <b>{t.s}</b>
                    <span>{t.who}</span>
                  </span>
                  <span className="pf-hw__st">
                    <StateGlyph state={t.at} />
                    {t.word}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
