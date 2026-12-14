// The deck's charts: plain inline SVG in the slide's own colours (deck.css). Each SVG's viewBox is as
// wide as its place on the 1920-unit slide, so one user unit is one unit and the labels are set in the
// deck's sizes (22 units on the stage; reading mode enlarges them for a phone).

export type Bar = { label: string; value: number }

const fmt = (n: number) => n.toLocaleString('en-IN')

// Columns from one baseline: ink, the one the slide is about in red (the last by default), each value on
// its cap and each label under the baseline. No legend, no gridlines, no axis beyond the baseline.
export function BarChart({ data, width, height, highlight = data.length - 1, label }: {
  data: Bar[]
  // the chart's size in units (its width is the width of its cell on the slide)
  width: number
  height: number
  highlight?: number
  // what the chart shows, for screen readers ("India's industrial robot installations by year")
  label: string
}) {
  const band = 64 // under the baseline: the labels
  const head = 52 // over the tallest bar: its value
  const base = height - band
  const max = Math.max(...data.map((d) => d.value))
  const slot = width / data.length
  const w = Math.min(Math.round(slot * 0.46), 112)
  const r = 6
  return (
    <svg className="bars" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${label}: ${data.map((d) => `${d.label}, ${fmt(d.value)}`).join('; ')}`}>
      {data.map((d, i) => {
        const h = Math.max(r * 2, ((base - head) * d.value) / max)
        const x = Math.round(i * slot + (slot - w) / 2)
        const y = base - h
        return (
          <g key={d.label} className={i === highlight ? 'bars__bar is-mark' : 'bars__bar'}>
            <path d={`M${x} ${base}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${base}Z`} />
            <text className="bars__value" x={x + w / 2} y={y - 18} textAnchor="middle">{fmt(d.value)}</text>
            <text className="bars__label" x={x + w / 2} y={base + 44} textAnchor="middle">{d.label}</text>
          </g>
        )
      })}
      <path className="bars__base" d={`M0 ${base}H${width}`} />
    </svg>
  )
}

// A unit chart: `total` filled dots in rows of `columns`, in reading order. The last `marked` of them are
// the point of the slide and take its one red; the rest are quiet (the ground's ink at low opacity).
// Counting the red from the end keeps it one clean block: whole rows at the foot, and the rest of the
// row above them at its right end.
export function UnitChart({ total = 100, marked, columns = 10, label }: {
  total?: number
  marked: number
  columns?: number
  label: string
}) {
  const pitch = 56
  const r = 19
  const rows = Math.ceil(total / columns)
  return (
    <svg className="units" viewBox={`0 0 ${columns * pitch - (pitch - 2 * r)} ${rows * pitch - (pitch - 2 * r)}`} role="img" aria-label={label}>
      {Array.from({ length: total }, (_, i) => (
        <circle
          key={i}
          className={i >= total - marked ? 'units__dot is-mark' : 'units__dot'}
          cx={(i % columns) * pitch + r}
          cy={Math.floor(i / columns) * pitch + r}
          r={r}
        />
      ))}
    </svg>
  )
}
