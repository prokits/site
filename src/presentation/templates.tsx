import type { CSSProperties, ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Logo, PhotoPanel, type Photo } from './blocks'

// The slide templates. Each one is a composition on the slide's 12-column grid (deck.css, under its
// own class), filled from props, so a deck's file holds only copy, notes and pictures. A block marked
// data-enter settles in when its slide is reached by going forward one slide; data-reveal opens a
// photograph panel the first time. Photographs never carry data-enter: they do not move.
//
// Every size is a token (--t-title, --t-body, …) or a number of units, so reading mode on a phone
// redefines the tokens and collapses the grids, and print sets one unit to one pixel.

// 01: the logo top-left, the title, lead and a mono line bottom-left, a tall photograph on the right
export function Cover({ title, lead, kicker, photo }: { title: string; lead: string; kicker: string; photo: Photo }) {
  return (
    <div className="tpl tpl-cover">
      <Logo className="cover__logo" />
      <div className="cover__text">
        <h1 className="d-display" data-enter>{title}</h1>
        <p className="d-lead cover__lead" data-enter>{lead}</p>
        <p className="d-mono cover__kicker" data-enter>{kicker}</p>
      </div>
      <PhotoPanel photo={photo} className="bleed bleed--right bleed--full cover__photo" vw={42} reveal />
    </div>
  )
}

// a number slide: the figure very large, the sentence it starts, a picture of it on the right and, under
// a hairline below the sentence, supporting facts in a row (a figure and a muted line each)
export function NumberSlide({ figure, line, aside, facts = [] }: {
  figure: string
  line: string
  aside: ReactNode
  facts?: { figure: string; line: string }[]
}) {
  return (
    <div className="tpl tpl-number">
      <div className="number__text">
        <p className="d-figure" data-enter>{figure}</p>
        <h2 className="d-title number__line" data-enter>{line}</h2>
        {facts.length > 0 && (
          <ul className="number__facts" style={{ '--n': facts.length } as CSSProperties}>
            {facts.map((f) => (
              <li key={f.figure} data-enter>
                <p className="d-fact">{f.figure}</p>
                <p className="d-body d-muted">{f.line}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="number__aside" data-enter>{aside}</div>
    </div>
  )
}

// a chart under the title on seven columns, and stacked facts (a figure and a line each) on the right
export function ChartFacts({ title, chart, facts }: { title: string; chart: ReactNode; facts: { figure: string; line: string }[] }) {
  return (
    <div className="tpl tpl-chart">
      <h2 className="d-title chart__title" data-enter>{title}</h2>
      <div className="chart__plot" data-enter>{chart}</div>
      <ul className="chart__facts">
        {facts.map((f) => (
          <li key={f.figure} data-enter>
            <p className="d-stat">{f.figure}</p>
            <p className="d-body d-muted">{f.line}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

// the title and a lead on five columns, a ruled list on seven: a mono tag, a strong line and a muted one
export function TitleList({ title, lead, items }: { title: string; lead: string; items: { tag: string; line: string; detail: string }[] }) {
  return (
    <div className="tpl tpl-titlelist">
      <div className="titlelist__head">
        <h2 className="d-title" data-enter>{title}</h2>
        <p className="d-lead d-muted" data-enter>{lead}</p>
      </div>
      <ul className="titlelist__items ruled">
        {items.map((it) => (
          <li key={it.tag} data-enter>
            <p className="d-mono">{it.tag}</p>
            <div>
              <p className="d-body d-strong">{it.line}</p>
              <p className="d-small d-muted">{it.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

// half the slide a photograph (left or right, run to the slide's edge), the other half the title and a
// list (numbered 01, 02 … when `numbered`)
export function PhotoList({ title, items, photo, side, numbered = false }: {
  title: string
  items: { line: string; detail: string }[]
  photo: Photo
  side: 'left' | 'right'
  numbered?: boolean
}) {
  return (
    <div className={`tpl tpl-photolist tpl-photolist--${side}${numbered ? ' is-numbered' : ''}`}>
      <div className="photolist__text">
        <h2 className="d-title" data-enter>{title}</h2>
        <ol className="photolist__items ruled">
          {items.map((it, i) => (
            <li key={it.line} data-enter>
              {numbered && <p className="d-mono photolist__n">{String(i + 1).padStart(2, '0')}</p>}
              <div>
                <p className="d-body d-strong">{it.line}</p>
                <p className={`${numbered ? 'd-body' : 'd-small'} d-muted`}>{it.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <PhotoPanel photo={photo} className={`bleed bleed--${side} photolist__photo`} vw={48} reveal />
    </div>
  )
}

// the left column read top to bottom: the title, a lead paragraph straight under it and, anchored at the
// column's foot, a statement in the display face; provenance cards stacked down the right
export function Intro({ title, lead, statement, cards }: {
  title: string
  lead: string
  statement: string
  cards: { tag: string; name: string; line: string }[]
}) {
  return (
    <div className="tpl tpl-intro">
      <div className="intro__text">
        <h2 className="d-title" data-enter>{title}</h2>
        <p className="d-lead intro__lead" data-enter>{lead}</p>
        <p className="d-statement intro__statement" data-enter>{statement}</p>
      </div>
      <ul className="intro__cards">
        {cards.map((c) => (
          <li key={c.name} className="card" data-enter>
            <p className="d-mono d-muted">{c.tag}</p>
            <p className="d-name">{c.name}</p>
            <p className="d-body d-muted">{c.line}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

// two columns compared row by row: a mono header, ruled rows, the left cell muted, an arrow, the right
// cell in ink
export function Compare({ title, heads, rows }: { title: string; heads: [string, string]; rows: [string, string][] }) {
  return (
    <div className="tpl tpl-compare">
      <h2 className="d-title compare__title" data-enter>{title}</h2>
      <table className="compare__table">
        <thead>
          <tr data-enter>
            <th scope="col" className="d-mono">{heads[0]}</th>
            <td aria-hidden="true" />
            <th scope="col" className="d-mono">{heads[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([from, to]) => (
            <tr key={to} data-enter>
              <td className="d-compare d-muted">{from}</td>
              <td className="compare__arrow" aria-hidden="true"><ArrowRight strokeWidth={1.5} /></td>
              <td className="d-compare">{to}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// cards with a photograph on top: `filled` (their own ground, the photograph flush with the card's top)
// or `open` (no ground: the photograph's panel, then the words)
export function PhotoCards({ title, cards, variant }: {
  title: string
  cards: { photo: Photo; name: string; figure?: string; text: string }[]
  variant: 'filled' | 'open'
}) {
  return (
    <div className={`tpl tpl-cards tpl-cards--${variant}`} style={{ '--n': cards.length } as CSSProperties}>
      <h2 className="d-title cards__title" data-enter>{title}</h2>
      <ul className="cards__list">
        {cards.map((c) => (
          <li key={c.name} className="cards__item">
            <PhotoPanel photo={c.photo} className="cards__photo" vw={variant === 'filled' ? 30 : 22} />
            <div className="cards__words" data-enter>
              <p className={variant === 'filled' ? 'd-name' : 'd-body d-strong'}>{c.name}</p>
              {c.figure && <p className="d-mono d-muted">{c.figure}</p>}
              <p className="d-body d-muted">{c.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

// a four-by-two grid with no empty cell: the title in the first cell, then the tiles (a figure, a mono
// tag and a strong name each). The list is a subgrid of the slide's grid, its first tile in the second
// cell, so the title and the tiles share one set of columns and rows.
export function Tiles({ title, tiles }: { title: string; tiles: { figure: ReactNode; tag: string; name: string }[] }) {
  return (
    <div className="tpl tpl-tiles">
      <h2 className="d-title tiles__title" data-enter>{title}</h2>
      <ul className="tiles__grid">
        {tiles.map((t) => (
          <li key={t.name} className="tiles__tile" data-enter>
            <div className="tiles__figure">{t.figure}</div>
            <p className="d-mono d-muted">{t.tag}</p>
            <p className="d-body d-strong">{t.name}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

// software: the title across, the modules listed on four columns (one marked as the one shown) and a
// line under them, the product's screen on eight columns, its foot cut by the slide's bottom edge
export function Product({ title, modules, shown, note, screen }: { title: string; modules: string[]; shown: number; note: string; screen: Photo }) {
  return (
    <div className="tpl tpl-product">
      <h2 className="d-title product__title" data-enter>{title}</h2>
      <div className="product__side">
        <ul className="product__modules ruled" data-enter>
          {modules.map((m, i) => (
            <li key={m} className={i === shown ? 'd-body is-shown' : 'd-body d-muted'} aria-current={i === shown ? 'true' : undefined}>
              {m}
            </li>
          ))}
        </ul>
        <p className="d-body product__note" data-enter>{note}</p>
      </div>
      <PhotoPanel photo={screen} className="product__screen" vw={60} reveal />
    </div>
  )
}

// two columns, each a photograph strip, a heading and ruled lines
export function Columns({ title, columns }: { title: string; columns: { photo: Photo; heading: string; lines: string[] }[] }) {
  return (
    <div className="tpl tpl-columns">
      <h2 className="d-title columns__title" data-enter>{title}</h2>
      {columns.map((c) => (
        <div key={c.heading} className="columns__col">
          <PhotoPanel photo={c.photo} className="columns__photo" vw={45} />
          <h3 className="d-heading" data-enter>{c.heading}</h3>
          <ul className="ruled columns__lines" data-enter>
            {c.lines.map((l) => <li key={l} className="d-body">{l}</li>)}
          </ul>
        </div>
      ))}
    </div>
  )
}

export type Cell = string | null | { text: string; mark: true }

// capacity: a worked sum (one factor a line, in mono) and its result large on the left, a week's
// timetable on the right (free cells drawn empty, one cell may be marked)
export function Capacity({ title, factors, result, resultLine, days, times, cells, caption }: {
  title: string
  factors: [string, string][]
  result: string
  resultLine: string
  days: string[]
  times: string[]
  // by time, then by day
  cells: Cell[][]
  caption: string
}) {
  return (
    <div className="tpl tpl-capacity">
      <h2 className="d-title capacity__title" data-enter>{title}</h2>
      <div className="capacity__sum">
        <p className="capacity__factors" data-enter>
          {factors.map(([n, what], i) => (
            <span key={what}>
              <span className="capacity__op" aria-hidden="true">{i ? '×' : ''}</span>
              <span className="capacity__n">{n}</span> {what}
            </span>
          ))}
        </p>
        <div className="capacity__result" data-enter>
          <p className="d-result">{result}</p>
          <p className="d-body">{resultLine}</p>
        </div>
      </div>
      <figure className="capacity__week" data-enter>
        <table className="week">
          <thead>
            <tr>
              <td />
              {days.map((d) => <th key={d} scope="col" className="d-mono">{d}</th>)}
            </tr>
          </thead>
          <tbody>
            {times.map((t, r) => (
              <tr key={t}>
                <th scope="row" className="d-mono">{t}</th>
                {days.map((d, c) => {
                  const cell = cells[r]?.[c] ?? null
                  const text = typeof cell === 'string' ? cell : cell?.text
                  const cls = cell === null ? 'week__cell is-free' : typeof cell === 'object' ? 'week__cell is-mark' : 'week__cell'
                  return (
                    <td key={d} className={cls} data-day={d}>
                      {text ? <span>{text}</span> : <span className="sr-only">Free</span>}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <figcaption className="d-mono d-muted">{caption}</figcaption>
      </figure>
    </div>
  )
}

// a rollout: a schedule under the title (equal columns of weeks with mono headers and faint column
// hairlines, one bar a step on its own row, spanning its weeks, the last bar red), then the steps in
// equal columns under one hairline (a mono number and range, a strong name, a short text). The schedule
// only draws what the steps already say, so it is hidden from screen readers (and on a phone).
export function Timeline({ title, steps, total, unit }: {
  title: string
  // `from` and `to` are the first and last week of the step, counted from 1
  steps: { range: string; from: number; to: number; name: string; text: string }[]
  // how many weeks the schedule shows, and the header of each ("Wk" gives "WK 1" … "WK 8")
  total: number
  unit: string
}) {
  const weeks = Array.from({ length: total }, (_, w) => w + 1)
  return (
    <div className="tpl tpl-timeline">
      <h2 className="d-title timeline__title" data-enter>{title}</h2>
      <div className="gantt" style={{ '--weeks': total, '--rows': steps.length } as CSSProperties} data-enter aria-hidden="true">
        {weeks.map((w) => <i key={`c${w}`} className="gantt__col" style={{ gridColumn: w }} />)}
        {weeks.map((w) => <p key={`h${w}`} className="d-mono gantt__wk" style={{ gridColumn: w }}>{unit} {w}</p>)}
        {steps.map((s, i) => (
          <p
            key={s.name}
            className={i === steps.length - 1 ? 'gantt__bar is-mark' : 'gantt__bar'}
            style={{ gridColumn: `${s.from} / ${s.to + 1}`, gridRow: i + 2 }}
          >
            {s.name}
          </p>
        ))}
      </div>
      <ol className="timeline__steps">
        {steps.map((s, i) => (
          <li key={s.name} data-enter>
            <p className="d-mono timeline__meta"><span>{String(i + 1).padStart(2, '0')}</span><span className="d-muted">{s.range}</span></p>
            <p className="d-heading">{s.name}</p>
            <p className="d-body d-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

// the title on the left, four open cards two by two on the right
export function Roles({ title, roles }: { title: string; roles: { name: string; text: string }[] }) {
  return (
    <div className="tpl tpl-roles">
      <h2 className="d-title roles__title" data-enter>{title}</h2>
      <ul className="roles__grid">
        {roles.map((r) => (
          <li key={r.name} className="open" data-enter>
            <p className="d-heading">{r.name}</p>
            <p className="d-lead d-muted">{r.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

// steps that rise from left to right: blocks of growing height on one baseline, the words at each top
export function Stairs({ title, steps }: { title: string; steps: { duration: string; name: string; text: string }[] }) {
  return (
    <div className="tpl tpl-stairs">
      <h2 className="d-title stairs__title" data-enter>{title}</h2>
      <ol className="stairs__steps" style={{ '--n': steps.length } as CSSProperties}>
        {steps.map((s, i) => (
          <li key={s.name} style={{ '--k': i } as CSSProperties} data-enter>
            <p className="d-mono">{s.duration}</p>
            <p className="d-heading">{s.name}</p>
            <p className="d-body d-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

// money: the title, then a full-width ruled table where the amount leads (large, in tabular figures,
// on the first four columns) and the scheme's name and a muted line sit to its right; one line under it
export function Funding({ title, rows, note }: { title: string; rows: { amount: string; name: string; line: string }[]; note: string }) {
  return (
    <div className="tpl tpl-funding">
      <h2 className="d-title funding__title" data-enter>{title}</h2>
      <ul className="funding__rows ruled">
        {rows.map((r) => (
          <li key={r.name} data-enter>
            <p className="d-amount">{r.amount}</p>
            <div>
              <p className="d-lead d-strong">{r.name}</p>
              <p className="d-body d-muted">{r.line}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="d-body funding__note" data-enter>{note}</p>
    </div>
  )
}

// a row: what it is, where it comes from and, when the source must be linked (a photograph's licence
// asks for it), the address its text opens
export type SourceRow = [key: string, text: string, href?: string]
export type SourceGroup = { head?: string; rows: SourceRow[] }

// a date's day stays on the line of its month ("12 November 2026")
const keepDates = (s: string) => s.replace(/\b(\d{1,2}) (?=[A-Z][a-z]+ \d{4})/g, '$1\u00a0')

// an appendix: the title, then ruled rows in two columns, each a mono key (what the figure is) and the
// source it comes from. Groups follow one another; a group after the first is headed in mono. The rows
// fill the left column first, then the right, half each, on rows shared across both columns, so the
// keys and the hairlines line up.
export function Sources({ title, groups, columns = 2 }: { title: string; groups: SourceGroup[]; columns?: 1 | 2 }) {
  type Item = { kind: 'head'; text: string } | { kind: 'row'; key: string; text: string; href?: string; last: boolean }
  const items: Item[] = groups.flatMap((g, k) => [
    ...(k > 0 && g.head ? [{ kind: 'head' as const, text: g.head }] : []),
    ...g.rows.map(([key, text, href], i) => ({ kind: 'row' as const, key, text, href, last: i === g.rows.length - 1 })),
  ])
  // one column: every row runs the slide's width, on one line (a short list, such as the photo credits)
  const half = columns === 1 ? items.length : Math.ceil(items.length / 2)
  return (
    <div className="tpl tpl-sources">
      <h2 className="d-title sources__title" data-enter>{title}</h2>
      <div className={columns === 1 ? 'sources__grid sources__grid--one' : 'sources__grid'} style={{ '--rows': half } as CSSProperties}>
        {items.map((it, i) => {
          // every row is ruled above; the last of a group, and the last of each column, below too
          const bottom = it.kind === 'row' && (it.last || i === half - 1 || i === items.length - 1)
          return it.kind === 'head' ? (
            <h3 key={`h${i}`} className="d-mono sources__head" data-enter>{it.text}</h3>
          ) : (
            <div key={it.key} className={bottom ? 'sources__row is-last' : 'sources__row'} data-enter>
              <p className="d-mono d-muted">{it.key}</p>
              <p className="d-small">
                {it.href ? <a className="sources__link" href={it.href} target="_blank" rel="noreferrer">{keepDates(it.text)}</a> : keepDates(it.text)}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// the close: the logo top-left, the title large, one line, the button and the site's address
export function Close({ title, line, action, host }: { title: string; line: string; action: { label: string; href: string }; host: string }) {
  return (
    <div className="tpl tpl-close">
      <Logo tone="paper" className="close__logo" />
      <div className="close__text">
        <h2 className="d-display" data-enter>{title}</h2>
        <p className="d-lead close__line" data-enter>{line}</p>
        <p className="close__actions" data-enter>
          <a className="button" href={action.href}>{action.label}</a>
          <span className="d-mono d-muted close__host">{host}</span>
        </p>
      </div>
    </div>
  )
}
