// The kit's drawn arrow (system.css .m-arrow, animated by motion.js): the last child of a primary button.
export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  )
}

// The client's mark (both discs and the red lens) as a small brand glyph inside a UI mock.
// Lazy below the fold; the hero's window passes eager, as it is on the first screen. The path is
// root-absolute: the nav's menu cards draw it on every page, /hardware/ and the others too.
export function MarkGlyph({ eager = false }: { eager?: boolean }) {
  return (
    <img
      className="pk-glyph"
      src="/brand/prokits-mark-ink.svg"
      alt=""
      width={9}
      height={16}
      loading={eager ? undefined : "lazy"}
    />
  )
}
