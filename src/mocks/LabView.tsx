import { MarkGlyph } from '@/components/Arrow'
import { vars } from '@/lib/utils'

// The hero's window: the platform's live lab view. Stations on the left (one selected), the selected
// station's run on the right, told in the hero's own stepped loop (layout.js [data-ly-steps]): the task
// stays, then the arm's telemetry, the result, and the two actions. Under the telemetry, held still, the
// arm's six joints and the task's five steps, so the pane is filled to the fold in every state of the
// loop. Light UI on the sage frame.
const STATIONS = [
  { id: '04', kind: 'Robotic arm', group: 'Group B2', state: 'Running', live: true, sel: true },
  { id: '01', kind: 'Robotic arm', group: 'Group A1', state: 'Running', live: true },
  { id: '02', kind: 'Development kit', group: 'Group A2', state: 'Idle' },
  { id: '03', kind: 'Edge kit', group: 'Group A3', state: 'Running', live: true },
  { id: '05', kind: 'Robotic arm', group: 'Group B1', state: 'Charging' },
  { id: '06', kind: 'Development kit', group: 'Group B3', state: 'Offline' },
  { id: '07', kind: 'Edge kit', group: 'Group B4', state: 'Idle' },
]

// the arm's six joints under the run: each angle on a track centred on 0, in mono at the right
const JOINTS = [
  { id: 'J1', deg: 42.1 },
  { id: 'J2', deg: -18.6 },
  { id: 'J3', deg: 77.3 },
  { id: 'J4', deg: 0 },
  { id: 'J5', deg: 61.4 },
  { id: 'J6', deg: -12 },
]
const deg = (d: number) => `${d < 0 ? '\u2212' : ''}${Math.abs(d).toFixed(1)}°`

export function LabView() {
  return (
    <div className="ui ui-panel lab">
      <div className="lab__bar">
        <span className="ui-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="lab__crumb">
          <MarkGlyph eager />
          Robotics lab <i>·</i> <b>Session 3</b>
        </span>
        <span className="ui-spacer" />
        <span className="lab__count mono">12 stations · 11 online</span>
      </div>
      <div className="lab__body">
        <ul className="lab__list">
          {STATIONS.map((s) => (
            <li key={s.id} className={s.sel ? 'lab__st is-sel' : 'lab__st'}>
              <span className="lab__id mono">{s.id}</span>
              <span className="lab__who">
                <b>{s.kind}</b>
                <span>{s.group}</span>
              </span>
              <span className={s.live ? 'lab__state is-live' : 'lab__state'}>
                <span className="lab__state-t">{s.state}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="lab__main">
          <div className="lab__head">
            <div>
              <div className="lab__title">Station 04 · Robotic arm</div>
              <div className="lab__sub mono">ARM-04 · Group B2</div>
            </div>
            <span className="ui-chip ui-chip--accent">Running</span>
          </div>
          <div className="lab__steps" data-ly-steps="900">
            <div className="lab__task">Pick and place, task 3 of 5 · Group B2</div>
            <div className="lab__tele mono" data-step="">
              Arm moving to pick position · J1 42.1° J2 −18.6° J3 77.3°
            </div>
            <div className="lab__block">
              <div className="lab__h">Joints</div>
              <ul className="lab__joints">
                {JOINTS.map((j) => {
                  const a = j.deg / 180
                  return (
                    <li key={j.id} className="lab__joint">
                      <span className="lab__jl mono">{j.id}</span>
                      <span className="lab__track">
                        <i style={vars({ '--l': `${50 + Math.min(0, a) * 50}%`, '--w': `${Math.abs(a) * 50}%` })} />
                      </span>
                      <span className="lab__deg mono">{deg(j.deg)}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="lab__block">
              <div className="lab__h">
                Pick and place<span className="lab__h-n">Task 3 of 5</span>
              </div>
              <span className="lab__marks">
                {[1, 2, 3, 4, 5].map((n) => (
                  <i key={n} className={n < 3 ? 'is-done' : n === 3 ? 'is-now' : undefined} />
                ))}
              </span>
            </div>
            <div className="lab__result" data-step="">
              <span className="lab__blocks" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              Placed 5 of 5 blocks. Run saved to Group B2&rsquo;s lab record.
            </div>
            <div className="lab__acts" data-step="">
              <span className="ui-btn">Assess run</span>
              <span className="ui-btn ui-btn--ghost">Replay</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
