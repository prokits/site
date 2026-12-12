import { useId, useState } from 'react'
import { Check, CircleAlert, CircleDashed, CircleDot, CircleOff, type LucideIcon } from 'lucide-react'
import { LAB, OPEN_STATION, STATIONS, STATE_WORD, STEPS, type Station, type StationState } from './labDay'
import './StationExplorer.css'

const ICON: Record<StationState, LucideIcon> = {
  running: CircleDot,
  idle: CircleDashed,
  offline: CircleOff,
  attention: CircleAlert,
}

// The arm's position follows the current step. Station 02 matches the open run in the coursework.
const ARM_STEPS: Record<string, number> = { '01': 1, '02': 2, '03': 1, '04': 3, '05': 0, '06': 4 }
const VISION_TASK = ['Connect the camera', 'Load the model', 'Locate the block', 'Check the position']
const KIT_TASK = ['Assemble the chassis', 'Wire the motor driver', 'Calibrate the sensors', 'Test the drive']

function Status({ station }: { station: Station }) {
  const Symbol = ICON[station.state]
  return (
    <span className={`sx-status sx-status--${station.state}`}>
      <Symbol size={14} aria-hidden="true" />
      <span>{STATE_WORD[station.state]}</span>
    </span>
  )
}

function Joint({ x, y, radius }: { x: number; y: number; radius: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={radius} fill="#222326" />
      <circle r={radius - 5} fill="#fafaf9" />
      <circle r={radius - 10} fill="#dedfe0" strokeWidth="1" />
      <circle r="3" fill="currentColor" />
      {[0, 90, 180, 270].map((angle) => (
        <circle key={angle} transform={`rotate(${angle})`} cy={radius - 7.5} r="1.2" fill="currentColor" stroke="none" />
      ))}
    </g>
  )
}

function Arm({ step, fault }: { step: number; fault: boolean }) {
  const holding = step === 2
  const done = step > 2
  const [x, y] = [[268, 118], [246, 190], [332, 130], [390, 150], [300, 105]][step]
  // Two equal 170-unit links. Intersect their circles to keep both lengths fixed in every pose.
  const dx = x - 80
  const dy = y - 218
  const k = Math.sqrt(170 ** 2 / (dx ** 2 + dy ** 2) - 0.25)
  const ex = 80 + dx / 2 + dy * k
  const ey = 218 + dy / 2 - dx * k
  const path = `M80 218 L${ex} ${ey} L${x} ${y}`

  return (
    <svg viewBox="0 0 464 308" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 268H446" stroke="#aaaeb1" strokeWidth="1" />
      <path d="M246 249V201Q246 169 278 169H358Q390 169 390 201V249" strokeDasharray="5 5" stroke="#dc2235" strokeWidth="1.6" />
      <path d="M384 240L390 249L396 240" stroke="#dc2235" />
      <path d="M218 256V265H274V256M366 265H414" strokeWidth="4" />
      <g fill="currentColor" stroke="none" fontSize="15" textAnchor="middle">
        <text x="246" y="292">Pick</text>
        <text x="390" y="292">Place</text>
      </g>
      <path d="M48 259L56 218H104L112 259Z" fill="#dadcde" />
      <rect x="32" y="256" width="96" height="11" rx="3" fill="currentColor" />
      <path d={path} strokeWidth="36" />
      <path d={path} stroke="#c4c6c9" strokeWidth="32" />
      <path d={path} stroke="#fefefe" strokeWidth="23" transform="translate(0 -3)" />
      <path d={path} stroke="#aeafb1" strokeWidth="1" strokeDasharray="4 4" />
      <Joint x={80} y={218} radius={28} />
      <Joint x={ex} y={ey} radius={25} />
      <g transform={`translate(${x} ${y})`}>
        <rect x="-12" width="24" height="30" fill="#d8dade" />
        <rect x="-25" y="24" width="50" height="12" rx="2" fill="currentColor" />
        <path d="M-20 30H20" stroke="#999da1" strokeWidth="1" />
        {[-1, 1].map((sign) => (
          <path key={sign} transform={`scale(${sign} 1) translate(${holding ? 0 : 9} 0)`} d="M11 36H20V59H13V53H11Z" fill="#dadcde" />
        ))}
      </g>
      <Joint x={x} y={y} radius={19} />
      <rect x={holding ? x - 12 : done ? 378 : 234} y={holding ? y + 42 : 239} width="24" height="24" rx="2" fill="#e8172b" stroke="none" />
      {fault && <circle cx={x} cy={y + 46} r="42" stroke="#e8172b" strokeDasharray="4 4" />}
    </svg>
  )
}

function Bench({ camera }: { camera: boolean }) {
  return (
    <svg viewBox="0 0 464 308" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="92" y="46" width="280" height="216" rx="6" fill="#fff" />
      {camera ? (
        <>
          <path d="M114 98V68H144M320 68H350V98M114 210V240H144M320 240H350V210" strokeWidth="4" />
          <circle cx="170" cy="186" r="28" fill="#d6d8da" />
          <rect x="243" y="112" width="54" height="54" transform="rotate(16 270 139)" fill="#e8172b" stroke="none" />
          <path d="M270 46V262M92 139H372" strokeWidth="1" strokeDasharray="4 5" />
          <rect x="228" y="97" width="84" height="84" stroke="#e8172b" />
        </>
      ) : (
        <>
          {[111, 353].map((x) => (
            <g key={x}>
              <rect x={x - 44} y="112" width="43" height="92" rx="8" fill="#252629" />
              <rect x={x - 1} y="128" width="43" height="60" rx="3" fill="#d6d8da" />
            </g>
          ))}
          <rect x="182" y="110" width="100" height="94" rx="4" fill="#f2f3f3" />
          <rect x="209" y="134" width="46" height="46" fill="#252629" />
          <path d="M134 128V80H219V110M333 128V80H245V110" stroke="#e8172b" strokeWidth="4" />
          <path d="M134 188V229H219V204M333 188V229H245V204" strokeWidth="4" />
        </>
      )}
    </svg>
  )
}

function StationDetails({ station }: { station: Station }) {
  const camera = station.kind === 'Edge kit'
  const arm = station.kind === 'Robotic arm'
  const steps = arm ? STEPS.map((s) => s.label) : camera ? VISION_TASK : KIT_TASK
  const current = arm ? ARM_STEPS[station.n] : station.state === 'running' ? 2 : 0
  const title = arm ? LAB.work : camera ? 'Block detection' : 'Line follower'
  const active = station.state === 'running' || station.state === 'attention'

  return (
    <div className="sx-detail">
      <div className="sx-canvas">
        <div className="sx-heading">
          <div>
            <strong>Station {station.n}</strong>
            <span>{station.kind}</span>
          </div>
          <Status station={station} />
        </div>
        {arm ? <Arm step={current} fault={!!station.note} /> : <Bench camera={camera} />}
      </div>
      <div className="sx-task">
        <span>{station.group ? `Group ${station.group}` : 'No group assigned'}</span>
        <strong>{title}</strong>
        <ol>
          {steps.map((step, i) => (
            <li key={step} aria-current={active && i === current ? 'step' : undefined}>
              {i < current ? <Check aria-label="Completed" size={18} /> : <span>{i + 1}</span>}
              {step}
            </li>
          ))}
        </ol>
        <div className="sx-summary">
          {station.note || (active ? `Step ${current + 1} of ${steps.length}` : station.state === 'offline' ? 'Station disconnected' : 'Waiting to start')}
        </div>
      </div>
    </div>
  )
}

export function StationExplorer() {
  const [station, select] = useState(() => STATIONS.find((s) => s.n === OPEN_STATION) ?? STATIONS[0])
  const name = useId()

  return (
    <div className="sx">
      <div className="sx-bar">
        <img src="/brand/prokits-mark-ink.svg" alt="Prokits" width={12} height={22} loading="lazy" />
        <strong>{LAB.room}</strong>
        <span>{LAB.section}</span>
        <span>{LAB.session}</span>
        <span>Sample session</span>
      </div>
      <div className="sx-body">
        <div className="sx-choices" role="group" aria-label="Choose a station">
          {STATIONS.map((s) => (
            <label key={s.n}>
              <input
                type="radio"
                name={name}
                value={s.n}
                checked={station.n === s.n}
                onChange={() => select(s)}
                aria-label={`Station ${s.n}, ${s.kind}, ${STATE_WORD[s.state]}`}
              />
              <span><span>Station </span>{s.n}</span>
              <Status station={s} />
            </label>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <StationDetails station={station} />
        </div>
      </div>
    </div>
  )
}
