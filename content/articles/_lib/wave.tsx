/* Digital waveforms for article figures. Every trace in the series is drawn from a list of levels,
   one per cell, so bit widths, heights and edges are the same in every timing diagram. */

/** 1 is high, 0 is low, 'z' is a released line (nobody drives it), drawn at mid height. */
export type Level = 0 | 1 | 'z'

/** Where a trace sits: `x` is the left end, `top` the y of a high level, `h` the swing down to low,
    `cell` the width of one entry of the levels list. */
export interface Lane {
  x: number
  top: number
  h: number
  cell: number
}

const yOf = (lane: Lane, level: Level) =>
  level === 1 ? lane.top : level === 0 ? lane.top + lane.h : lane.top + lane.h / 2

/** The x of a point inside cell `i`: 0 is its left edge, 0.5 its centre, 1 its right edge. */
export const cellX = (lane: Lane, i: number, frac = 0.5) => lane.x + (i + frac) * lane.cell

/** The y of a level in this lane (for a dot on the trace at a sample instant). */
export const levelY = (lane: Lane, level: Level) => yOf(lane, level)

/** An SVG path for a trace with square edges: one level per cell. */
export function wavePath(levels: Level[], lane: Lane): string {
  if (levels.length === 0) return ''
  let d = `M${lane.x} ${yOf(lane, levels[0])}`
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] !== levels[i - 1]) d += ` H${lane.x + i * lane.cell} V${yOf(lane, levels[i])}`
  }
  return d + ` H${lane.x + levels.length * lane.cell}`
}

export interface Edge {
  x: number
  rising: boolean
  /** index of the cell the edge leads into */
  cell: number
}

/** Every edge between two driven levels, left to right. */
export function edges(levels: Level[], lane: Lane): Edge[] {
  const out: Edge[] = []
  for (let i = 1; i < levels.length; i++) {
    const a = levels[i - 1]
    const b = levels[i]
    if (a !== b && a !== 'z' && b !== 'z') out.push({ x: lane.x + i * lane.cell, rising: b === 1, cell: i })
  }
  return out
}

/** A clock: `idle` level for `lead` cells, then `cycles` periods of two cells each, then idle again
    for `tail` cells. The first edge of each period leaves the idle level. */
export function clockLevels(idle: 0 | 1, cycles: number, lead = 1, tail = 1): Level[] {
  const active: Level = idle === 1 ? 0 : 1
  const out: Level[] = []
  for (let i = 0; i < lead; i++) out.push(idle)
  for (let i = 0; i < cycles; i++) out.push(active, idle)
  for (let i = 0; i < tail; i++) out.push(idle)
  return out
}

/** A data bus drawn as two rails that cross wherever the value changes: `changes` are the x positions
    of the crossings, between `x0` and `x1`. Use it when the bits themselves do not matter. */
export function busPath(x0: number, x1: number, changes: number[], top: number, h: number, slope = 4): string {
  const bottom = top + h
  const xs = changes.filter((x) => x > x0 && x < x1).sort((a, b) => a - b)
  let upper = `M${x0} ${top}`
  let lower = `M${x0} ${bottom}`
  let high = true
  for (const x of xs) {
    upper += ` H${x - slope} L${x + slope} ${high ? bottom : top}`
    lower += ` H${x - slope} L${x + slope} ${high ? top : bottom}`
    high = !high
  }
  return `${upper} H${x1} ${lower} H${x1}`
}

/** The bits of a byte in the order they are sent. */
export function bitsOf(byte: number, order: 'lsb' | 'msb', width = 8): (0 | 1)[] {
  const out: (0 | 1)[] = []
  for (let i = 0; i < width; i++) {
    const bit = order === 'lsb' ? i : width - 1 - i
    out.push(((byte >> bit) & 1) as 0 | 1)
  }
  return out
}

/** A small solid arrowhead with its tip at (x, y), pointing along `dir`. */
export function Arrowhead({ x, y, dir, className = 'fg-fill' }: { x: number; y: number; dir: 'left' | 'right' | 'up' | 'down'; className?: string }) {
  const s = 4
  const l = 8
  const points =
    dir === 'right'
      ? `${x} ${y} ${x - l} ${y - s} ${x - l} ${y + s}`
      : dir === 'left'
        ? `${x} ${y} ${x + l} ${y - s} ${x + l} ${y + s}`
        : dir === 'down'
          ? `${x} ${y} ${x - s} ${y - l} ${x + s} ${y - l}`
          : `${x} ${y} ${x - s} ${y + l} ${x + s} ${y + l}`
  return <polygon className={className} points={points} />
}
