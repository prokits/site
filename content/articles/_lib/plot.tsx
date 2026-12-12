/* Line plots for article figures: one frame, linear scales, ticks outside the frame. */
import type { ReactNode } from 'react'

/** The plotting area in SVG units and the data range it shows. */
export interface Frame {
  x: number
  y: number
  w: number
  h: number
  t0: number
  t1: number
  v0: number
  v1: number
}

export const px = (f: Frame, t: number) => f.x + ((t - f.t0) / (f.t1 - f.t0)) * f.w
export const py = (f: Frame, v: number) => f.y + f.h - ((v - f.v0) / (f.v1 - f.v0)) * f.h

const r1 = (n: number) => Math.round(n * 10) / 10

/** A path through `pts`, a flat list t0, v0, t1, v1, and so on. With `step`, each value holds until
    the next sample (a sampled signal); without it the points are joined directly. */
export function linePath(f: Frame, pts: readonly number[], step = false): string {
  let d = ''
  for (let i = 0; i + 1 < pts.length; i += 2) {
    const x = r1(px(f, pts[i]))
    const y = r1(py(f, pts[i + 1]))
    if (i === 0) d = `M${x} ${y}`
    else d += step ? ` H${x} V${y}` : ` L${x} ${y}`
  }
  return d
}

/** The part of a flat t, v list that lies between `t0` and `t1`, with the ends interpolated. */
export function between(pts: readonly number[], t0: number, t1: number): number[] {
  const out: number[] = []
  const at = (i: number, t: number) => pts[i - 1] + ((t - pts[i - 2]) / (pts[i] - pts[i - 2])) * (pts[i + 1] - pts[i - 1])
  for (let i = 0; i + 1 < pts.length; i += 2) {
    const t = pts[i]
    if (i >= 2 && pts[i - 2] < t0 && t > t0) out.push(t0, at(i, t0))
    if (i >= 2 && pts[i - 2] < t1 && t > t1) out.push(t1, at(i, t1))
    if (t >= t0 && t <= t1) out.push(t, pts[i + 1])
  }
  return out
}

interface AxesProps {
  frame: Frame
  xTicks: number[]
  yTicks: number[]
  xLabel: string
  yLabel: string
  /** how a y tick is written; the number itself by default */
  yFormat?: (v: number) => string
  /** leave out the x tick labels and the x label: the upper of two plots that share a time axis */
  hideX?: boolean
  children?: ReactNode
}

/** Grid lines, the left and bottom axes, tick labels and the two axis labels. Curves go in as children,
    so they are drawn over the grid. */
export function Axes({ frame: f, xTicks, yTicks, xLabel, yLabel, yFormat, hideX, children }: AxesProps) {
  const bottom = f.y + f.h
  return (
    <g>
      {yTicks.map((v) => (
        <path key={`gy${v}`} className="fg-grid" d={`M${f.x} ${r1(py(f, v))} H${f.x + f.w}`} />
      ))}
      {xTicks.map((t) => (
        <path key={`gx${t}`} className="fg-grid" d={`M${r1(px(f, t))} ${f.y} V${bottom}`} />
      ))}
      {children}
      <path className="fg-axis" d={`M${f.x} ${f.y} V${bottom} H${f.x + f.w}`} />
      {yTicks.map((v) => (
        <text key={`ty${v}`} className="fg-text" x={f.x - 8} y={r1(py(f, v)) + 4} textAnchor="end">
          {yFormat ? yFormat(v) : v}
        </text>
      ))}
      {!hideX &&
        xTicks.map((t) => (
          <text key={`tx${t}`} className="fg-text" x={r1(px(f, t))} y={bottom + 20} textAnchor="middle">
            {t}
          </text>
        ))}
      {!hideX && (
        <text className="fg-text" x={f.x + f.w} y={bottom + 40} textAnchor="end">
          {xLabel}
        </text>
      )}
      <text className="fg-text" x={f.x - 48} y={f.y - 12}>
        {yLabel}
      </text>
    </g>
  )
}
