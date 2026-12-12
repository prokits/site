// `statement`, the page's one statement on its own ground with the word-highlight moment, beside its one
// picture: the client's mark (both discs and the red lens). The label, then a top-aligned grid: the
// statement on 8 columns, the mark on the last 3 at the column's full width (the last 4 on a tablet;
// a phone leaves it out). The mark never moves.
export function Statement() {
  return (
    <section className="section statement" id="statement" data-moment="word-highlight" aria-label="About Prokits">
      <div className="wrap stack-5">
        <p className="t-label">About Prokits</p>
        <div className="grid grid--top statement__grid">
          <p className="mo-wh__text span-8">
            {'Prokits is an applied technology education company that helps colleges and universities teach emerging technologies on '}
            <strong>real hardware</strong>
            {', with software and practical work.'}
          </p>
          <img
            className="statement__mark span-3 start-10"
            src="brand/prokits-mark-ink.svg"
            alt="The Prokits mark: two discs that overlap in a red lens"
            width={249}
            height={442}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
