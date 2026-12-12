import type { ReactNode } from 'react'

// `with`, two linked tiles: what this page's offer works with, the other two of hardware, academy and
// platform. The h2 and one line (.section-head), then two open tiles on span-6, built on the kit's
// .tile as line-up and hero-triptych build it (system.css): the picture on top, the words on the page
// ground under it, no box. The whole tile is one link; under the picture its name (h3), one line, and
// the link's label with the kit's text arrow (.link). From 640 to 1023 the two stay side by side; on a
// phone they stack.
//
// The picture area is .tile__media at one fixed ratio for both tiles (.tile--wide, 16:9), so the two
// pictures line up. `visual` fills it:
//   - a photograph: pass the <img> itself (no wrapper), so it is the area's direct child; system.css
//     fills the area with it (object-fit: cover), and on hover the kit's motion layer grows it 3% inside
//     the area's mask (motion.css, "photographs"). The tile itself never moves (system.css .tile).
//   - live UI: pass the fragment in a .stage with its placement (cards.md), as in a card's panel; it
//     holds its finished picture (no loop here) and nothing moves on hover.
// No hover CSS of our own. For the inner pages only.
export type OthersTile = {
  name: string
  line: string
  linkLabel: string
  href: string
  visual: ReactNode
}

type OthersProps = {
  id: string
  h2: string
  line: string
  tiles: [OthersTile, OthersTile]
}

export function Others({ id, h2, line, tiles }: OthersProps) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="section-head">
          <h2 id={`${id}-h`}>{h2}</h2>
          <p className="muted">{line}</p>
        </div>
        <div className="grid">
          {tiles.map((tile) => (
            <a key={tile.href} className="tile tile--wide span-6" href={tile.href}>
              <div className="tile__media">{tile.visual}</div>
              <div className="tile__head">
                <h3>{tile.name}</h3>
              </div>
              <p>{tile.line}</p>
              {/* the label in a paragraph, so the grid does not stretch the .link (and its line) across the tile */}
              <p>
                <span className="link">{tile.linkLabel}</span>
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
