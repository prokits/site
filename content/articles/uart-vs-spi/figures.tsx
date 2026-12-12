import { Arrowhead, bitsOf, busPath, cellX, clockLevels, edges, levelY, wavePath } from '../_lib/wave.tsx'
import type { Lane, Level } from '../_lib/wave.tsx'

/* ------------------------------------------------------------------ wiring */

export function BusWiring() {
  return (
    <svg
      className="fg"
      viewBox="0 0 880 280"
      role="img"
      aria-label="Two wiring diagrams. UART: two devices, each TX wired to the other's RX, plus a shared ground. SPI: a controller drives SCK and MOSI to two peripherals and reads MISO from both; each peripheral has its own chip-select line from the controller."
    >
      {/* UART */}
      <text className="fg-name" x="0" y="36">UART</text>
      <text className="fg-text" x="0" y="56">one wire each way, no clock</text>
      <rect className="fg-box" x="0" y="96" width="104" height="168" rx="8" />
      <rect className="fg-box" x="232" y="96" width="104" height="168" rx="8" />
      <text className="fg-name" x="52" y="120" textAnchor="middle">Device A</text>
      <text className="fg-name" x="284" y="120" textAnchor="middle">Device B</text>
      <text className="fg-text fg-text--ink" x="92" y="180" textAnchor="end">TX</text>
      <text className="fg-text fg-text--ink" x="92" y="204" textAnchor="end">RX</text>
      <text className="fg-text fg-text--ink" x="92" y="252" textAnchor="end">GND</text>
      <text className="fg-text fg-text--ink" x="244" y="180">TX</text>
      <text className="fg-text fg-text--ink" x="244" y="204">RX</text>
      <text className="fg-text fg-text--ink" x="244" y="252">GND</text>
      <path className="fg-line" d="M104 176 H144 L192 200 H226" />
      <path className="fg-line" d="M232 176 H192 L144 200 H110" />
      <path className="fg-line fg-line--muted" d="M104 248 H232" />
      <Arrowhead x={232} y={200} dir="right" />
      <Arrowhead x={104} y={200} dir="left" />

      {/* SPI */}
      <text className="fg-name" x="400" y="36">SPI</text>
      <text className="fg-text" x="400" y="56">shared clock and data,</text>
      <text className="fg-text" x="400" y="72">one select line each</text>
      <rect className="fg-box" x="400" y="96" width="104" height="168" rx="8" />
      <rect className="fg-box" x="588" y="16" width="168" height="80" rx="8" />
      <rect className="fg-box" x="776" y="128" width="104" height="136" rx="8" />
      <text className="fg-name" x="452" y="120" textAnchor="middle">Controller</text>
      <text className="fg-name" x="672" y="40" textAnchor="middle">Peripheral 1</text>
      <text className="fg-name" x="828" y="152" textAnchor="middle">Peripheral 2</text>
      {/* controller pins */}
      <text className="fg-text fg-text--ink" x="492" y="156" textAnchor="end">CS0</text>
      <text className="fg-text fg-text--ink" x="492" y="180" textAnchor="end">SCK</text>
      <text className="fg-text fg-text--ink" x="492" y="204" textAnchor="end">MOSI</text>
      <text className="fg-text fg-text--ink" x="492" y="228" textAnchor="end">MISO</text>
      <text className="fg-text fg-text--ink" x="492" y="252" textAnchor="end">CS1</text>
      {/* peripheral 2 pins */}
      <text className="fg-text fg-text--ink" x="788" y="180">SCK</text>
      <text className="fg-text fg-text--ink" x="788" y="204">MOSI</text>
      <text className="fg-text fg-text--ink" x="788" y="228">MISO</text>
      <text className="fg-text fg-text--ink" x="788" y="252">CS</text>
      {/* peripheral 1 pins, along its lower edge */}
      <text className="fg-text fg-text--ink" x="612" y="84" textAnchor="middle">CS</text>
      <text className="fg-text fg-text--ink" x="652" y="84" textAnchor="middle">SCK</text>
      <text className="fg-text fg-text--ink" x="692" y="84" textAnchor="middle">MOSI</text>
      <text className="fg-text fg-text--ink" x="732" y="84" textAnchor="middle">MISO</text>
      {/* data and select lines */}
      <path className="fg-line" d="M504 200 H770" />
      <path className="fg-line" d="M776 224 H510" />
      <path className="fg-line" d="M692 200 V102" />
      <path className="fg-line" d="M732 224 V96" />
      <path className="fg-line fg-line--muted" d="M504 152 H612 V102" />
      <path className="fg-line fg-line--muted" d="M504 248 H770" />
      <Arrowhead x={776} y={200} dir="right" />
      <Arrowhead x={504} y={224} dir="left" />
      <Arrowhead x={692} y={96} dir="up" />
      <Arrowhead x={612} y={96} dir="up" className="fg-fill fg-fill--muted" />
      <Arrowhead x={776} y={248} dir="right" className="fg-fill fg-fill--muted" />
      <circle className="fg-fill" cx="692" cy="200" r="3" />
      <circle className="fg-fill" cx="732" cy="224" r="3" />
      {/* the clock, drawn last so it sits over the lines it crosses */}
      <path className="fg-line fg-line--accent" d="M504 176 H770" />
      <path className="fg-line fg-line--accent" d="M652 176 V102" />
      <Arrowhead x={776} y={176} dir="right" className="fg-fill fg-fill--accent" />
      <Arrowhead x={652} y={96} dir="up" className="fg-fill fg-fill--accent" />
      <circle className="fg-fill fg-fill--accent" cx="652" cy="176" r="3" />
    </svg>
  )
}

/* -------------------------------------------------------------- UART frame */

const BYTE = 0x4b
const FRAME_BITS = bitsOf(BYTE, 'lsb')
/* idle, start, eight data bits, stop, idle */
const FRAME: Level[] = [1, 0, ...FRAME_BITS, 1, 1]
const CELL_NAMES = ['idle', 'start', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'stop', 'idle']
/* the cells a receiver samples: start, data and stop */
const SAMPLED = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export function UartFrame() {
  const lane: Lane = { x: 40, top: 64, h: 48, cell: 48 }
  const x0 = cellX(lane, 1, 0)
  const x1 = cellX(lane, 10, 1)
  return (
    <svg
      className="fg"
      viewBox="0 0 640 188"
      role="img"
      aria-label="A UART frame for the byte 0x4B at 8N1. The line idles high, drops for one start bit, carries the data bits 1 1 0 1 0 0 1 0 with the least significant bit first, then returns high for the stop bit. The receiver samples the middle of each of the ten bit periods."
    >
      <path className="fg-line fg-line--muted fg-line--thin" d={`M${x0} 18 V30 M${x0} 24 H${x1} M${x1} 18 V30`} />
      <text className="fg-text" x={(x0 + x1) / 2} y="14" textAnchor="middle">one frame, 10 bit periods</text>
      {CELL_NAMES.map((name, i) => (
        <text key={i} className="fg-text" x={cellX(lane, i)} y="50" textAnchor="middle">{name}</text>
      ))}
      <text className="fg-name" x="0" y="92">TX</text>
      {SAMPLED.map((i) => (
        <path key={i} className="fg-guide fg-guide--accent" d={`M${cellX(lane, i)} 58 V118`} />
      ))}
      <path className="fg-line" d={wavePath(FRAME, lane)} />
      {SAMPLED.map((i) => (
        <circle key={i} className="fg-fill fg-fill--accent" cx={cellX(lane, i)} cy={levelY(lane, FRAME[i])} r="3.5" />
      ))}
      {SAMPLED.map((i) => (
        <text key={i} className="fg-text fg-text--ink" x={cellX(lane, i)} y="138" textAnchor="middle">{FRAME[i]}</text>
      ))}
      <path className="fg-line fg-line--muted fg-line--thin" d={`M${cellX(lane, 2, 0)} 148 V154 H${cellX(lane, 9, 1)} V148`} />
      <text className="fg-text" x={cellX(lane, 6, 0)} y="174" textAnchor="middle">0x4B = 0100 1011, least significant bit first</text>
    </svg>
  )
}

/* -------------------------------------------------------------- baud drift */

/* a receiver whose bit period is longer than the sender's by `error` samples bit k at (k + 0.5)(1 + error) */
const LIMIT = 0.5 / 9.5
const DRIFT_ROWS = [
  { error: 0.025, y: 140, name: '2.5% slow', sum: '9.5 bits × 2.5% = 0.24 bit late' },
  { error: LIMIT, y: 196, name: '5.3% slow', sum: '9.5 bits × 5.3% = 0.5 bit late' },
]

export function BaudDrift() {
  const lane: Lane = { x: 40, top: 40, h: 48, cell: 48 }
  const startEdge = cellX(lane, 1, 0)
  const frameEnd = cellX(lane, 10, 1)
  return (
    <svg
      className="fg"
      viewBox="0 0 640 228"
      role="img"
      aria-label="The same UART frame with the sample instants of two receivers whose clocks run slow. Each sample lands later than the one before. At 2.5 percent slow the stop-bit sample is 0.24 of a bit late and still inside the stop bit. At 5.3 percent slow it is half a bit late, on the edge of the frame."
    >
      <text className="fg-text" x={startEdge + 12} y="16">the receiver restarts its count on this edge</text>
      <path className="fg-line fg-line--muted fg-line--thin" d={`M${startEdge} 8 V26`} />
      <Arrowhead x={startEdge} y={34} dir="down" className="fg-fill fg-fill--muted" />
      <path className="fg-line" d={wavePath(FRAME.slice(0, 11), lane)} />
      {CELL_NAMES.slice(1, 11).map((name, i) => (
        <text key={i} className="fg-text" x={cellX(lane, i + 1)} y="110" textAnchor="middle">{name}</text>
      ))}
      {DRIFT_ROWS.map((row) => (
        <g key={row.name}>
          <text className="fg-text fg-text--ink" x={startEdge - 8} y={row.y + 4} textAnchor="end">{row.name}</text>
          {/* a ruler: bit boundaries as ticks, bit centres as short marks */}
          <path className="fg-line fg-line--muted fg-line--thin" d={`M${startEdge} ${row.y} H${frameEnd}`} />
          {SAMPLED.map((i) => (
            <path key={i} className="fg-line fg-line--muted fg-line--thin" d={`M${cellX(lane, i, 0)} ${row.y - 8} V${row.y + 8}`} />
          ))}
          <path className="fg-line fg-line--muted fg-line--thin" d={`M${frameEnd} ${row.y - 8} V${row.y + 8}`} />
          {SAMPLED.map((i) => {
            const k = i - 1
            const centre = cellX(lane, i)
            const actual = startEdge + (k + 0.5) * (1 + row.error) * lane.cell
            return (
              <g key={i}>
                <path className="fg-line fg-line--thin" d={`M${centre} ${row.y - 4} V${row.y + 4}`} />
                <path className="fg-line fg-line--accent fg-line--bold" d={`M${centre} ${row.y} H${actual}`} />
                <circle className="fg-fill fg-fill--accent" cx={actual} cy={row.y} r="3.5" />
              </g>
            )
          })}
          <text className="fg-text" x={frameEnd} y={row.y + 28} textAnchor="end">{row.sum}</text>
        </g>
      ))}
    </svg>
  )
}

/* ------------------------------------------------------------ SPI transfer */

const MOSI_BYTE = 0xb2
const MISO_BYTE = 0x2d
const MOSI_BITS = bitsOf(MOSI_BYTE, 'msb')
const MISO_BITS = bitsOf(MISO_BYTE, 'msb')

/* Half a clock period per cell: two cells idle, one of lead-in after CS falls, eight bits of two cells
   each (SCK low, then high), one of lead-out, one idle. */
const twice = (bits: (0 | 1)[]): Level[] => bits.flatMap((b): Level[] => [b, b])
const CS_LEVELS: Level[] = [1, 1, ...Array<Level>(18).fill(0), 1]
const SCK_LEVELS: Level[] = [0, 0, 0, ...Array.from({ length: 8 }).flatMap((): Level[] => [0, 1]), 0, 0]
const MOSI_LEVELS: Level[] = [0, 0, MOSI_BITS[0], ...twice(MOSI_BITS), MOSI_BITS[7], 0]
const MISO_LEVELS: Level[] = ['z', 'z', MISO_BITS[0], ...twice(MISO_BITS), MISO_BITS[7], 'z']

export function SpiTransfer() {
  const cell = 28
  const lane = (top: number): Lane => ({ x: 48, top, h: 32, cell })
  const cs = lane(24)
  const sck = lane(88)
  const mosi = lane(144)
  const miso = lane(216)
  const rising = edges(SCK_LEVELS, sck).filter((e) => e.rising)
  return (
    <svg
      className="fg"
      viewBox="0 0 640 276"
      role="img"
      aria-label="An SPI transfer of one byte in mode 0. Chip select goes low, the clock gives eight pulses from an idle-low level, and chip select returns high. MOSI carries 0xB2 and MISO carries 0x2D, most significant bit first. Both lines change on falling clock edges and are sampled on the eight rising edges."
    >
      <text className="fg-name" x="40" y="44" textAnchor="end">CS</text>
      <text className="fg-name" x="40" y="108" textAnchor="end">SCK</text>
      <text className="fg-name" x="40" y="164" textAnchor="end">MOSI</text>
      <text className="fg-name" x="40" y="236" textAnchor="end">MISO</text>
      {rising.map((e, k) => (
        <text key={k} className="fg-text" x={e.x} y="78" textAnchor="middle">b{7 - k}</text>
      ))}
      {rising.map((e, k) => (
        <path key={k} className="fg-guide fg-guide--accent" d={`M${e.x} ${sck.top + sck.h} V${miso.top + miso.h + 6}`} />
      ))}
      <path className="fg-line" d={wavePath(CS_LEVELS, cs)} />
      <path className="fg-line" d={wavePath(SCK_LEVELS, sck)} />
      <path className="fg-line" d={wavePath(MOSI_LEVELS, mosi)} />
      <path className="fg-line" d={wavePath(MISO_LEVELS, miso)} />
      {rising.map((e, k) => (
        <g key={k}>
          <path className="fg-line fg-line--accent fg-line--bold" d={`M${e.x} ${sck.top + sck.h} V${sck.top}`} />
          <circle className="fg-fill fg-fill--accent" cx={e.x} cy={levelY(mosi, MOSI_BITS[k])} r="3.5" />
          <circle className="fg-fill fg-fill--accent" cx={e.x} cy={levelY(miso, MISO_BITS[k])} r="3.5" />
          <text className="fg-text fg-text--ink" x={e.x} y={mosi.top + mosi.h + 22} textAnchor="middle">{MOSI_BITS[k]}</text>
          <text className="fg-text fg-text--ink" x={e.x} y={miso.top + miso.h + 22} textAnchor="middle">{MISO_BITS[k]}</text>
        </g>
      ))}
      <text className="fg-text" x="636" y={mosi.top + mosi.h + 22} textAnchor="end">0xB2</text>
      <text className="fg-text" x="636" y={miso.top + miso.h + 22} textAnchor="end">0x2D</text>
    </svg>
  )
}

/* --------------------------------------------------------------- SPI modes */

interface Mode {
  n: number
  cpol: 0 | 1
  cpha: 0 | 1
  edge: string
}

const MODES: Mode[] = [
  { n: 0, cpol: 0, cpha: 0, edge: 'sample on rising' },
  { n: 1, cpol: 0, cpha: 1, edge: 'sample on falling' },
  { n: 2, cpol: 1, cpha: 0, edge: 'sample on falling' },
  { n: 3, cpol: 1, cpha: 1, edge: 'sample on rising' },
]

function ModePanel({ mode, x, y }: { mode: Mode; x: number; y: number }) {
  const sck: Lane = { x: x + 48, top: y + 32, h: 24, cell: 28 }
  const levels = clockLevels(mode.cpol, 3, 1, 1)
  const all = edges(levels, sck)
  /* the first edge of each period leaves the idle level; CPHA picks which of the two samples */
  const sample = all.filter((_, i) => i % 2 === mode.cpha)
  const shift = all.filter((_, i) => i % 2 !== mode.cpha)
  const dataTop = y + 80
  const end = sck.x + levels.length * sck.cell
  return (
    <g>
      <text className="fg-name" x={x} y={y + 12}>Mode {mode.n}</text>
      <text className="fg-text" x={x + 64} y={y + 12}>CPOL {mode.cpol}, CPHA {mode.cpha}: {mode.edge}</text>
      <text className="fg-name" x={x + 40} y={sck.top + 16} textAnchor="end">SCK</text>
      <text className="fg-name" x={x + 40} y={dataTop + 16} textAnchor="end">data</text>
      <path className="fg-line" d={wavePath(levels, sck)} />
      <path className="fg-line" d={busPath(sck.x, end, shift.map((e) => e.x), dataTop, 24)} />
      {sample.map((e, i) => (
        <g key={i}>
          <path className="fg-guide fg-guide--accent" d={`M${e.x} ${sck.top + sck.h} V${dataTop + 24}`} />
          <path className="fg-line fg-line--accent fg-line--bold" d={`M${e.x} ${sck.top} V${sck.top + sck.h}`} />
          <circle className="fg-fill fg-fill--accent" cx={e.x} cy={dataTop + 12} r="3.5" />
        </g>
      ))}
    </g>
  )
}

export function SpiModes() {
  return (
    <svg
      className="fg"
      viewBox="0 0 640 252"
      role="img"
      aria-label="The four SPI modes, each as a clock and a data line. Mode 0: clock idles low, data sampled on the rising edge. Mode 1: clock idles low, sampled on the falling edge. Mode 2: clock idles high, sampled on the falling edge. Mode 3: clock idles high, sampled on the rising edge. In every mode the data changes on the edge that does not sample."
    >
      <ModePanel mode={MODES[0]} x={0} y={0} />
      <ModePanel mode={MODES[1]} x={336} y={0} />
      <ModePanel mode={MODES[2]} x={0} y={144} />
      <ModePanel mode={MODES[3]} x={336} y={144} />
    </svg>
  )
}
