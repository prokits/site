import { Arrowhead, cellX, edges, levelY, wavePath } from '../_lib/wave.tsx'
import type { Lane, Level } from '../_lib/wave.tsx'
import { Axes, linePath, px, py } from '../_lib/plot.tsx'
import type { Frame } from '../_lib/plot.tsx'

/* One quarter of an encoder cycle per cell. Forward (A leads B) runs 00, 10, 11, 01 as AB. */
const FWD_A: Level[] = [0, 1, 1, 0]
const FWD_B: Level[] = [0, 0, 1, 1]
const REV_A: Level[] = [0, 0, 1, 1]
const REV_B: Level[] = [0, 1, 1, 0]
const repeat = (pattern: Level[], cells: number): Level[] => Array.from({ length: cells }, (_, i) => pattern[i % pattern.length])

/* ------------------------------------------------------------ A and B */

function Direction({ x, title, a, b, note }: { x: number; title: string; a: Level[]; b: Level[]; note: string }) {
  const laneA: Lane = { x: x + 24, top: 48, h: 32, cell: 24 }
  const laneB: Lane = { ...laneA, top: 104 }
  const rises = edges(a, laneA).filter((e) => e.rising)
  return (
    <g>
      <text className="fg-name" x={x} y="12">{title}</text>
      <text className="fg-text" x={x} y="32">{note}</text>
      <text className="fg-name" x={x + 16} y="68" textAnchor="end">A</text>
      <text className="fg-name" x={x + 16} y="124" textAnchor="end">B</text>
      {rises.map((e, i) => (
        <path key={i} className="fg-guide fg-guide--accent" d={`M${e.x} ${laneA.top + laneA.h} V${laneB.top + laneB.h + 6}`} />
      ))}
      <path className="fg-line" d={wavePath(a, laneA)} />
      <path className="fg-line" d={wavePath(b, laneB)} />
      {rises.map((e, i) => (
        <g key={i}>
          <path className="fg-line fg-line--accent fg-line--bold" d={`M${e.x} ${laneA.top + laneA.h} V${laneA.top}`} />
          <circle className="fg-fill fg-fill--accent" cx={e.x} cy={levelY(laneB, b[e.cell])} r="3.5" />
        </g>
      ))}
      {a.map((_, i) => (
        <text key={i} className="fg-text" x={cellX(laneA, i)} y="164" textAnchor="middle">
          {a[i]}{b[i]}
        </text>
      ))}
    </g>
  )
}

export function QuadratureAB() {
  return (
    <svg
      className="fg"
      viewBox="0 0 640 172"
      role="img"
      aria-label="Channels A and B of a quadrature encoder, a quarter of a cycle apart, for both directions. Turning forward, A changes first and B is low at every rising edge of A; the states run 00, 10, 11, 01. Turning in reverse, B changes first and B is high at every rising edge of A; the states run 00, 01, 11, 10."
    >
      <Direction x={0} title="Forward" note="A leads, so B is low when A rises" a={repeat(FWD_A, 11)} b={repeat(FWD_B, 11)} />
      <Direction x={336} title="Reverse" note="B leads, so B is high when A rises" a={repeat(REV_A, 11)} b={repeat(REV_B, 11)} />
    </svg>
  )
}

/* -------------------------------------------------------- state cycle */

const STATES = ['00', '01', '10', '11']
/* the decoder's table, in the order the C code holds it: row = old state, column = new state */
const STEP: (number | null)[][] = [
  [0, -1, +1, null],
  [+1, 0, null, -1],
  [-1, null, 0, +1],
  [null, +1, -1, 0],
]
const stepText = (s: number | null) => (s === null ? '×' : s > 0 ? '+1' : s < 0 ? '−1' : '0')

export function StateCycle() {
  const colX = (c: number) => 452 + c * 52
  const rowY = (r: number) => 92 + r * 36
  return (
    <svg
      className="fg"
      viewBox="0 0 640 228"
      role="img"
      aria-label="The four encoder states as a ring: 00, 10, 11, 01. Stepping one way round the ring adds one to the count, stepping the other way subtracts one, and a jump across the ring, where both bits change, is invalid. Beside it, the same rule as a four by four table of old state against new state."
    >
      {/* the ring: forward on the outside, reverse on the inside */}
      <rect className="fg-box" x="24" y="32" width="64" height="40" rx="8" />
      <rect className="fg-box" x="200" y="32" width="64" height="40" rx="8" />
      <rect className="fg-box" x="200" y="152" width="64" height="40" rx="8" />
      <rect className="fg-box" x="24" y="152" width="64" height="40" rx="8" />
      <text className="fg-text fg-text--ink" x="56" y="56" textAnchor="middle">00</text>
      <text className="fg-text fg-text--ink" x="232" y="56" textAnchor="middle">10</text>
      <text className="fg-text fg-text--ink" x="232" y="176" textAnchor="middle">11</text>
      <text className="fg-text fg-text--ink" x="56" y="176" textAnchor="middle">01</text>
      <path className="fg-guide fg-guide--accent" d="M92 76 L196 148" />
      <path className="fg-guide fg-guide--accent" d="M196 76 L92 148" />
      {/* forward, +1 */}
      <path className="fg-line" d="M88 44 H192" />
      <path className="fg-line" d="M244 72 V144" />
      <path className="fg-line" d="M200 180 H96" />
      <path className="fg-line" d="M44 152 V80" />
      <Arrowhead x={200} y={44} dir="right" />
      <Arrowhead x={244} y={152} dir="down" />
      <Arrowhead x={88} y={180} dir="left" />
      <Arrowhead x={44} y={72} dir="up" />
      {/* reverse, -1 */}
      <path className="fg-line fg-line--muted" d="M200 60 H96" />
      <path className="fg-line fg-line--muted" d="M220 152 V80" />
      <path className="fg-line fg-line--muted" d="M88 164 H192" />
      <path className="fg-line fg-line--muted" d="M68 72 V144" />
      <Arrowhead x={88} y={60} dir="left" className="fg-fill fg-fill--muted" />
      <Arrowhead x={220} y={72} dir="up" className="fg-fill fg-fill--muted" />
      <Arrowhead x={200} y={164} dir="right" className="fg-fill fg-fill--muted" />
      <Arrowhead x={68} y={152} dir="down" className="fg-fill fg-fill--muted" />
      <text className="fg-text fg-text--ink" x="144" y="32" textAnchor="middle">forward +1</text>
      <text className="fg-text" x="144" y="208" textAnchor="middle">reverse −1</text>
      <rect className="fg-box fg-box--accent" x="108" y="100" width="72" height="24" rx="8" />
      <text className="fg-text fg-text--accent" x="144" y="116" textAnchor="middle">skipped</text>

      {/* the same rule as the lookup table */}
      <text className="fg-text" x={(colX(0) + colX(3)) / 2} y="28" textAnchor="middle">new state AB</text>
      <text className="fg-text" x="400" y="56" textAnchor="middle">old</text>
      {STATES.map((s, c) => (
        <text key={s} className="fg-text fg-text--ink" x={colX(c)} y="56" textAnchor="middle">{s}</text>
      ))}
      {STATES.map((s, r) => (
        <text key={s} className="fg-text fg-text--ink" x="400" y={rowY(r) + 4} textAnchor="middle">{s}</text>
      ))}
      <path className="fg-grid" d={`M424 68 H632 M424 ${rowY(3) + 22} H632 M424 68 V${rowY(3) + 22} M632 68 V${rowY(3) + 22}`} />
      {STEP.map((row, r) =>
        row.map((s, c) => (
          <g key={`${r}${c}`}>
            {s === null && <rect className="fg-fill fg-fill--accent-soft" x={colX(c) - 22} y={rowY(r) - 14} width="44" height="28" rx="6" />}
            <text className={`fg-text ${s === null ? 'fg-text--accent' : s === 0 ? '' : 'fg-text--ink'}`} x={colX(c)} y={rowY(r) + 4} textAnchor="middle">
              {stepText(s)}
            </text>
          </g>
        )),
      )}
    </svg>
  )
}

/* ------------------------------------------------------ 1x, 2x and 4x */

export function CountingModes() {
  const laneA: Lane = { x: 56, top: 16, h: 32, cell: 40 }
  const laneB: Lane = { ...laneA, top: 72 }
  const a = repeat(FWD_A, 12)
  const b = repeat(FWD_B, 12)
  const edgesA = edges(a, laneA)
  const edgesB = edges(b, laneB)
  const all = [...edgesA, ...edgesB].sort((p, q) => p.x - q.x)
  const rows = [
    { name: '1x', y: 140, at: edgesA.filter((e) => e.rising), sum: '1 per cycle' },
    { name: '2x', y: 176, at: edgesA, sum: '2 per cycle' },
    { name: '4x', y: 212, at: all, sum: '4 per cycle' },
  ]
  const end = laneA.x + 12 * laneA.cell
  return (
    <svg
      className="fg"
      viewBox="0 0 640 232"
      role="img"
      aria-label="Three cycles of channels A and B with the edges each counting mode uses. 1x counts the rising edges of A, one per cycle. 2x counts both edges of A, two per cycle. 4x counts every edge of both channels, four per cycle."
    >
      <text className="fg-name" x="40" y="36" textAnchor="end">A</text>
      <text className="fg-name" x="40" y="92" textAnchor="end">B</text>
      {all.map((e, i) => (
        <path key={i} className="fg-guide" d={`M${e.x} 112 V224`} />
      ))}
      <path className="fg-line" d={wavePath(a, laneA)} />
      <path className="fg-line" d={wavePath(b, laneB)} />
      {rows.map((row) => (
        <g key={row.name}>
          <text className="fg-name" x="40" y={row.y + 5} textAnchor="end">{row.name}</text>
          <path className="fg-line fg-line--muted fg-line--thin" d={`M${laneA.x} ${row.y} H${end}`} />
          {row.at.map((e, i) => (
            <path key={i} className="fg-line fg-line--accent fg-line--bold" d={`M${e.x} ${row.y - 10} V${row.y + 10}`} />
          ))}
          <text className="fg-text" x="640" y={row.y + 4} textAnchor="end">{row.sum}</text>
        </g>
      ))}
    </svg>
  )
}

/* ------------------------------------------------ speed quantisation */

/* 6533.33 counts per output revolution, so one count in a 1 ms window reads as 9.18 rpm */
const RPM_PER_COUNT = (1000 * 60) / (19600 / 3)

/* 1 ms samples, t = 0 to 120 ms. Produced by running the article's encoder.c against simulated edges. */
const WINDOW_COUNTS = '2322222222222222222221222212221221221212121212121121211121112111112111111111111011111011101110110101011010010100100100100'
const EDGE_RPM = [
  19.99, 19.95, 19.79, 19.64, 19.50, 19.35, 19.21, 19.07, 18.93, 18.78, 18.63,
  18.50, 18.33, 18.18, 18.04, 17.87, 17.73, 17.58, 17.41, 17.25, 17.10, 16.94,
  16.85, 16.68, 16.53, 16.34, 16.23, 16.10, 15.93, 15.74, 15.62, 15.49, 15.31,
  15.18, 15.03, 14.85, 14.72, 14.57, 14.44, 14.28, 14.13, 13.99, 13.85, 13.69,
  13.54, 13.39, 13.23, 13.07, 12.92, 12.81, 12.64, 12.48, 12.32, 12.15, 12.02,
  11.93, 11.74, 11.57, 11.45, 11.32, 11.14, 10.95, 10.83, 10.70, 10.57, 10.44,
  10.24, 10.03, 9.90, 9.76, 9.61, 9.47, 9.32, 9.17, 9.02, 8.87, 8.71,
  8.55, 8.39, 8.39, 8.22, 8.06, 7.88, 7.70, 7.53, 7.53, 7.33, 7.15,
  6.95, 6.81, 6.75, 6.55, 6.33, 6.33, 6.11, 5.88, 5.88, 5.64, 5.64,
  5.39, 5.30, 5.13, 4.85, 4.85, 4.55, 4.55, 4.52, 4.24, 4.24, 3.90,
  3.90, 3.65, 3.53, 3.53, 3.15, 3.12, 3.12, 3.10, 2.63, 2.63, 2.63,
]

export function SpeedQuantisation() {
  const f: Frame = { x: 48, y: 40, w: 504, h: 200, t0: 0, t1: 120, v0: 0, v1: 30 }
  const windowPts: number[] = []
  const edgePts: number[] = []
  for (let i = 0; i < WINDOW_COUNTS.length; i++) {
    windowPts.push(i, Number(WINDOW_COUNTS[i]) * RPM_PER_COUNT)
    edgePts.push(i, EDGE_RPM[i])
  }
  return (
    <svg
      className="fg"
      viewBox="0 0 640 288"
      role="img"
      aria-label="Speed of the output shaft over 120 milliseconds as it slows from 20 to 2 revolutions per minute, with two estimates. Counting edges in each 1 millisecond window can only read 0, 9.2, 18.4 or 27.6 rpm and jumps between them. Dividing counts by the time between edges follows the true speed to within about half an rpm."
    >
      <path className="fg-line fg-line--muted fg-line--thin" d="M48 12 H72" />
      <text className="fg-text" x="80" y="16">true speed</text>
      <path className="fg-line" d="M184 12 H208" />
      <text className="fg-text" x="216" y="16">counts per 1 ms window</text>
      <path className="fg-line fg-line--accent" d="M408 12 H432" />
      <text className="fg-text" x="440" y="16">counts ÷ time between edges</text>
      <Axes frame={f} xTicks={[0, 20, 40, 60, 80, 100, 120]} yTicks={[0, 10, 20, 30]} xLabel="time, ms" yLabel="rpm">
        {[1, 2, 3].map((n) => (
          <g key={n}>
            <path className="fg-guide" d={`M${f.x} ${py(f, n * RPM_PER_COUNT)} H${f.x + f.w}`} />
            <text className="fg-text" x={f.x + f.w + 8} y={py(f, n * RPM_PER_COUNT) + 4}>
              {n} {n === 1 ? 'count' : 'counts'}
            </text>
          </g>
        ))}
        <path className="fg-line fg-line--muted fg-line--thin" d={`M${px(f, 0)} ${py(f, 20)} L${px(f, 120)} ${py(f, 2)}`} />
        <path className="fg-line fg-line--thin" d={linePath(f, windowPts, true)} />
        <path className="fg-line fg-line--accent" d={linePath(f, edgePts, true)} />
      </Axes>
    </svg>
  )
}

/* ------------------------------------------------------ pull-up edge */

/* V(t) = 3.3 (1 - exp(-t / RC)) with C = 200 pF: the rising edge of an open-collector output */
const VDD = 3.3
const VIH = 2.0
const C_LINE = 200e-12
const riseCurve = (r: number, tEndUs: number): number[] => {
  const pts: number[] = []
  for (let i = 0; i <= 120; i++) {
    const t = (tEndUs * i) / 120
    pts.push(t, VDD * (1 - Math.exp((-t * 1e-6) / (r * C_LINE))))
  }
  return pts
}
const crossUs = (r: number) => -r * C_LINE * Math.log(1 - VIH / VDD) * 1e6

export function PullUpEdge() {
  const f: Frame = { x: 48, y: 40, w: 544, h: 176, t0: 0, t1: 30, v0: 0, v1: 3.5 }
  const weak = 50e3
  const strong = 2.2e3
  const tWeak = crossUs(weak)
  const tStrong = crossUs(strong)
  return (
    <svg
      className="fg"
      viewBox="0 0 640 264"
      role="img"
      aria-label="The rising edge of an open-collector encoder output into 200 picofarads, for two pull-up resistors to 3.3 volts. With 2.2 kilohms the line passes the 2.0 volt input threshold in 0.4 microseconds. With the 50 kilohm internal pull-up it takes 9.3 microseconds."
    >
      <path className="fg-line fg-line--accent" d="M48 12 H72" />
      <text className="fg-text" x="80" y="16">2.2 kΩ external pull-up</text>
      <path className="fg-line" d="M280 12 H304" />
      <text className="fg-text" x="312" y="16">50 kΩ internal pull-up</text>
      <Axes frame={f} xTicks={[0, 5, 10, 15, 20, 25, 30]} yTicks={[0, 1, 2, 3]} xLabel="time after the output releases, µs" yLabel="V">
        <path className="fg-guide" d={`M${f.x} ${py(f, VIH)} H${f.x + f.w}`} />
        <text className="fg-text" x={f.x + f.w} y={py(f, VIH) - 8} textAnchor="end">input reads high above 2.0 V</text>
        <path className="fg-line" d={linePath(f, riseCurve(weak, 30))} />
        <path className="fg-line fg-line--accent" d={linePath(f, riseCurve(strong, 30))} />
        <circle className="fg-fill" cx={px(f, tWeak)} cy={py(f, VIH)} r="3.5" />
        <circle className="fg-fill fg-fill--accent" cx={px(f, tStrong)} cy={py(f, VIH)} r="3.5" />
        <text className="fg-text fg-text--ink" x={px(f, tWeak) + 8} y={py(f, VIH) + 20}>{tWeak.toFixed(1)} µs</text>
        <text className="fg-text fg-text--accent" x={px(f, tStrong) + 10} y={py(f, VIH) + 20}>{tStrong.toFixed(1)} µs</text>
      </Axes>
    </svg>
  )
}
