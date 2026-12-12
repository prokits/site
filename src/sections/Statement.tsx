// `statement`, the page's one statement on its own ground with the word-highlight moment, beside its one
// picture: a photograph of practical work at a lab bench. The label, then a top-aligned grid: the
// statement on 7 columns, the photograph on the last 4 (8 and 4 on a tablet; under the statement on a
// phone). The photograph is a stock stand-in (CREDITS.md) with the hero film's grade, and never moves.
export function Statement() {
  return (
    <section className="section statement" id="statement" data-moment="word-highlight" aria-label="About Prokits">
      <div className="wrap stack-5">
        <p className="t-label">About Prokits</p>
        <div className="grid grid--top statement__grid">
          <p className="mo-wh__text span-7">
            {'Prokits is an applied technology education company that helps colleges and universities teach emerging technologies on '}
            <strong>real hardware</strong>
            {', with software and practical work.'}
          </p>
          <img
            className="statement__photo span-4 start-9"
            src="media/about-lab.jpg"
            srcSet="media/about-lab-480.jpg 480w, media/about-lab.jpg 960w"
            sizes="(max-width: 639px) calc(100vw - 48px), 30vw"
            alt="A person in safety glasses and an apron works on a circuit board at a lab bench, with a second person at a bench behind."
            width={960}
            height={1200}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
