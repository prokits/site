import { useState } from 'react'
import { vars } from '@/lib/utils'

const line = '#202325'
const red = '#da1327'
const paper = '#fff'
const grey = '#dce0e6'

type Reading = { value: number }

// An illustrative step response. t is in units of the damped period divided by 2π.
// The first peak is at t = π for every setting, so both curves can share an axis.
function response(decay: number) {
  return Array.from({ length: 391 }, (_, i) => {
    const t = i / 20
    const angle = 1 - Math.exp(-decay * t) * (Math.cos(t) + decay * Math.sin(t))
    return `${i ? 'L' : 'M'}${i + 58} ${(244 - 142 * angle).toFixed(2)}`
  }).join(' ')
}

const reference = response(.31)

function Motor({ value }: Reading) {
  const peak = 102 - 142 * Math.exp(-Math.PI * value)
  return <>
    <path d="M58 20V244H453" />
    <path d="M58 102H453" strokeDasharray="5 6" />
    <path d={reference} stroke="#b1b6bf" />
    <path d={response(value)} stroke={red} strokeWidth={3.5} />
    <circle cx="121" cy={peak} r="5" fill={red} stroke={red} />
    <path d={`M121 ${peak}l24 -22h24`} stroke={red} />
    <text x="178" y={peak - 17}>Peak</text>
    <text x="10" y="107">20°</text><text x="23" y="248">0°</text>
    <text x="403" y="268">Time</text>
  </>
}

const circles = [[146,114],[118,148],[178,154],[149,179],[203,193],[259,206],[189,218],[116,205]]
const squares = [[233,54],[292,102],[335,83],[365,175],[343,132],[383,101],[304,40],[268,75],[383,48]]
const boundary = (value: number) => 80 + 3.35 * value

function Classifier({ value }: Reading) {
  const x = boundary(value)
  return <>
    <path d="M80 238H415M80 238V34" />
    <path d={`M${x - 65} 34l130 204`} strokeDasharray="6 6" />
    {circles.map(([cx,cy]) => <circle key={cx} cx={cx} cy={cy} r="9" fill={paper} />)}
    {squares.map(([cx,cy]) => <rect key={cx} x={cx-9} y={cy-9} width={18} height={18} fill={red} stroke={red} />)}
    <text x="80" y="263">Round</text><text x="330" y="263">Angular</text>
  </>
}

function classificationResult(value: number) {
  const left = ([x,y]: number[]) => x < boundary(value) + (y - 136) * 130 / 204
  const count = circles.filter(left).length + squares.filter(p => !left(p)).length
  return `${count}/${circles.length + squares.length} correct`
}

const holes = [[141,95],[339,95],[339,185],[141,185]]
function Inspection({ value }: Reading) {
  return <>
    {[0,1,2,3].map(i => <path key={i} transform={`translate(${i%2?480:0} ${i>1?280:0}) scale(${i%2?-1:1} ${i>1?-1:1})`}
      d="M55 64V28H91" />)}
    <rect x="106" y="59" width="268" height="162" rx="15" fill={grey} />
    <circle cx="240" cy="140" r="49" /><circle cx="240" cy="140" r="38" fill={paper} />
    {holes.map(([x,y],i) => i + 1 === value ? (
      <g key={x+y} transform={`translate(${x} ${y})`} stroke={red}>
        <rect x="-25" y="-25" width="50" height="50" />
        <path d="M-7 -7l14 14m0 -14l-14 14"/>
      </g>
    ) : <circle key={x+y} cx={x} cy={y} r="12" fill={paper} />)}
  </>
}

function Sensor({ value }: Reading) {
  return <>
    {[51,313].map(x => <g key={x} transform={`translate(${x} 64)`}>
      <rect width="116" height="148" rx="10" fill={paper}/>
      <rect x="24" y="50" width="68" height="44" rx="3" fill={grey} />
      <text x="58" y="78" textAnchor="middle">{value}°C</text>
      {Array.from({length: 9}, (_,i) => <g key={i}>
        <circle cx={12} cy={18+i*14} r="3" /><circle cx={104} cy={18+i*14} r="3" />
      </g>)}
      <path d="M33 22h12v11h12V22h12v11h13M58 94v25h22v14H48v-15H32" />
    </g>)}
    {[12,30,48].map(r => <path key={r} d={`M${215+r*.7} ${138-r*.71}a${r} ${r} 0 0 1 0 ${r*1.42}`} stroke={red} strokeWidth={3}/>)}
    <circle cx="211" cy="138" r="4" fill={red} stroke={red}/>
    <text x="109" y="243" textAnchor="middle">Sensor</text><text x="371" y="243" textAnchor="middle">Receiver</text>
  </>
}

function Route({ value }: Reading) {
  const obstacle = 120 + value
  const turn = (obstacle + 42 + 305) / 2
  return <>
    <path d="M70 44H410V235H70Z" fill={paper} />
    <rect x={obstacle} y="44" width="42" height="113" fill={grey} />
    <path d="M305 235v-97h46v97Z" fill={grey} />
    <path d="M102 203L370 73" strokeDasharray="5 5" stroke="#a5a6aa"/>
    <path d={`M102 203H${turn-18}q18 0 18-18V91q0-18 18-18H370`} stroke={red} strokeWidth={3}/>
    <circle cx="102" cy="203" r="9" fill={red} stroke={red} />
    <path d="M358 62l12 11-12 11" stroke={red} strokeWidth={3} />
  </>
}

const parts = [0, 83, 166, 249]
const partX = (value: number, offset: number) => 170 + value * 3 - offset
function Belt({ value }: Reading) {
  return <>
    <rect x="40" y="161" width="400" height="61" rx="30" fill={paper} />
    {Array.from({length:8},(_,i)=><circle key={i} cx={72+i*48} cy="192" r="17" fill={grey} />)}
    {parts.map(offset => {
      const x = partX(value, offset)
      if (x < 30 || x > 450) return null
      return <rect key={offset} x={x - 27} y="108" width="54" height="53" rx="3" fill={x >= 230 ? red : grey} />
    })}
    <path d="M230 65v96" stroke={red} strokeWidth={3} strokeDasharray="4 5" />
    <rect x="200" y="39" width="60" height="27" rx="5" fill={paper} />
    <path d="M290 67H392l-10-10m10 10-10 10" />
  </>
}

function Grip({ value }: Reading) {
  const dx = value * .2
  return <>
    <path d="M202 21V63H278V21M164 63H316V107H164Z" fill={grey}/>
    {[-1, 1].map(side => (
      <g key={side} transform={`translate(${240 - side * dx} 0) scale(${side} 1)`}>
        <path d={`M${46 + dx} 107L91 147v60H66v-46L${13 + dx} 107Z`} fill={paper}/>
        <rect x="54" y="168" width="12" height="39" fill={red} stroke={red} />
        <path d="M151 187H107l10-10m-10 10 10 10" stroke={red} strokeWidth={3}/>
      </g>
    ))}
    <ellipse cx="240" cy="187" rx={54-dx} ry={55+dx} fill={paper} />
  </>
}

// These controls change the illustrations only. No hardware settings or measured lab results.
const experiments = [
  {
    figure: Motor, label: 'Damping', min: .22, max: 1.3, step: .01, start: .56,
    read: (v: number) => `Peak ${(20 * (1 + Math.exp(-Math.PI * v))).toFixed(1)}°`,
  },
  {
    figure: Classifier, label: 'Decision boundary', min: 20, max: 80, start: 40,
    read: classificationResult,
  },
  {
    figure: Inspection, label: 'Missing hole', min: 0, max: 4, start: 3,
    read: (v: number) => ['None', 'Top left', 'Top right', 'Bottom right', 'Bottom left'][v],
  },
  {
    figure: Sensor, label: 'Motor temperature', min: 20, max: 80, start: 32,
    read: (v: number) => `${v}°C`,
  },
  {
    figure: Route, label: 'Obstacle position', min: 0, max: 100, start: 30,
    read: (v: number) => `${v}%`,
  },
  {
    figure: Belt, label: 'Belt travel', min: 0, max: 110, start: 60,
    read: (v: number) => `${parts.filter(offset => partX(v, offset) >= 230).length}/4 counted`,
  },
  {
    figure: Grip, label: 'Grip pressure', min: 0, max: 100, start: 25,
    read: (v: number) => `${v}%`,
  },
]

export function Experiment({ index }: { index: number }) {
  const { figure: Figure, label, min, max, step = 1, start, read } = experiments[index]
  const [value, setValue] = useState(start)
  const reading = read(value)
  const describeSetting = Figure === Motor || Figure === Classifier || Figure === Belt
  return (
    <>
      <svg className="experiment" viewBox="0 0 480 280" fill="none" stroke={line}
        strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <Figure value={value} />
      </svg>
      <div className="experiment-control">
        <label htmlFor="setting">{label}</label>
        <span aria-hidden="true">{reading}</span>
        <input id="setting" type="range" min={min} max={max} step={step} value={value}
          style={vars({ '--progress': `${100 * (value - min) / (max - min)}%` })}
          aria-valuetext={describeSetting ? `${value}, ${reading}` : reading}
          onChange={e => setValue(e.currentTarget.valueAsNumber)} />
      </div>
    </>
  )
}
