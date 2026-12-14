// Each figure illustrates an idea for a practical, with red for the signal being studied.
const line = '#202325'
const red = '#db182a'
const paper = '#fcfbf9'
const grey = '#d9d9d5'

function Motor() {
  const response = (damping: number) => Array.from({ length: 391 }, (_, i) => {
    const t = i / 20
    const angle = 1 - Math.exp(-damping * t) * (Math.cos(t) + damping * Math.sin(t))
    return `${i ? 'L' : 'M'}${i + 58} ${(244 - 142 * angle).toFixed(2)}`
  }).join(' ')
  return <>
    <path d="M58 29V244H453" />
    <path d="M58 102H453" strokeDasharray="5 6" />
    <path d={response(.31)} stroke="#969998" />
    <path d={response(.84)} stroke={red} strokeWidth={3} />
    <circle cx="121" cy="48.3" r="5" fill={line} />
    <text x="136" y="50">Overshoot</text>
    <text x="16" y="107">20°</text><text x="30" y="248">0°</text>
    <text x="411" y="268">Time</text>
  </>
}

function Classifier() {
  return <>
    <path d="M80 238H415M80 238V34" />
    <path d="M115 34L377 237" strokeDasharray="6 6" />
    {[[146,114],[118,148],[178,154],[149,179],[203,193],[259,206],[189,218],[116,205]].map(([x,y]) =>
      <circle key={x} cx={x} cy={y} r="9" fill={paper} />)}
    {[[233,54],[292,102],[335,83],[365,175],[343,132],[383,101],[304,40],[268,75],[383,48]].map(([x,y]) =>
      <rect key={`${x}-${y}`} x={x} y={y} width={17} height={17} fill={red} stroke={red} />)}
    <text x="80" y="263">Round</text><text x="350" y="263">Angular</text>
  </>
}

function Inspection() {
  return <>
    {[0,1,2,3].map(i => <path key={i} transform={`translate(${i%2?480:0} ${i>1?280:0}) scale(${i%2?-1:1} ${i>1?-1:1})`}
      d="M55 64V28H91" />)}
    <rect x="106" y="59" width="268" height="162" rx="15" fill={grey} />
    <circle cx="240" cy="140" r="49" /><circle cx="240" cy="140" r="38" fill={paper} />
    {[[141,95],[141,185],[339,95]].map(([x,y]) => <circle key={x+y} cx={x} cy={y} r="12" fill={paper} />)}
    <g stroke={red}><rect x="314" y="160" width="50" height="50" />
      <path d="M332 178l14 14m0 -14l-14 14M364 185h38v-53" /></g>
    <text x="369" y="120">Missing</text>
  </>
}

function Sensor() {
  return <>
    {[51,313].map(x => <g key={x} transform={`translate(${x} 64)`}>
      <rect width="116" height="148" rx="10" fill={paper}/>
      <rect x="33" y="50" width="50" height="50" rx="3" fill={grey} />
      {Array.from({length: 9}, (_,i) => <g key={i}>
        <circle cx={12} cy={18+i*14} r="3" /><circle cx={104} cy={18+i*14} r="3" />
      </g>)}
      <path d="M33 22h12v11h12V22h12v11h13M58 101v18h22v14H48v-15H32" />
    </g>)}
    {[12,30,48].map(r => <path key={r} d={`M${215+r*.7} ${138-r*.71}a${r} ${r} 0 0 1 0 ${r*1.42}`} stroke={red} strokeWidth={3}/>)}
    <circle cx="211" cy="138" r="4" fill={red} stroke={red}/>
    <text x="80" y="243">Sensor</text><text x="332" y="243">Receiver</text>
  </>
}

function Route() {
  return <>
    <path d="M70 44H410V235H70Z" fill={paper} />
    <path d="M145 44v104h42V44ZM265 235v-97h46v97Z" fill={grey} />
    <path d="M102 203L370 73" strokeDasharray="5 5" stroke="#a5a6aa"/>
    <path d="M102 203H207Q225 203 225 185V91Q225 73 243 73H370" stroke={red} strokeWidth={3}/>
    <circle cx="102" cy="203" r="9" fill={red} stroke={red} />
    <path d="M358 62l12 11-12 11" stroke={red} strokeWidth={3} />
  </>
}

function Belt() {
  return <>
    <rect x="40" y="161" width="400" height="61" rx="30" fill={paper} />
    {Array.from({length:8},(_,i)=><circle key={i} cx={72+i*48} cy="192" r="17" fill={grey} />)}
    {[80,163,246,329].map(x=><rect key={x} x={x} y="108" width="54" height="53" rx="3" fill={grey} />)}
    <path d="M230 65v96" stroke={red} strokeWidth={3} strokeDasharray="4 5" />
    <rect x="200" y="39" width="60" height="27" rx="5" fill={paper} />
    <path d="M290 67H392l-10-10m10 10-10 10" />
  </>
}

function Grip() {
  return <>
    <path d="M202 21V63H278V21M177 63H303V107H177Z" fill={grey}/>
    <path d="M194 107l-45 40v60h25v-46l53-54ZM286 107l45 40v60h-25v-46l-53-54Z" fill={paper}/>
    <rect x="174" y="168" width="12" height="39" fill={red} stroke={red} />
    <rect x="294" y="168" width="12" height="39" fill={red} stroke={red} />
    <rect x="186" y="130" width="108" height="115" rx="50" fill={paper} />
    <path d="M89 187H133l-10-10m10 10-10 10M391 187H347l10-10m-10 10 10 10" stroke={red} strokeWidth={3}/>
  </>
}

const figures = [Motor, Classifier, Inspection, Sensor, Route, Belt, Grip]

export function Experiment({ index }: { index: number }) {
  const Figure = figures[index]
  return (
    <svg key={index} className="experiment" viewBox="0 0 480 280" fill="none" stroke={line}
      strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <Figure />
    </svg>
  )
}
