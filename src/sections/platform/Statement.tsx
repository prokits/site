// #statement, the page's statement moment `letters-assemble`: one line set very large, its letters
// flying into place as it rises through the screen (scrubbed, no pin; standing as written on a phone,
// under reduced motion and without script). The copy's first choice, "Software that watches the
// hardware", was set at 1440x900, 1024x768 and 390x844: three lines on both desktops and four on a
// phone (three at a smaller size), so this is the second choice, which sets on two lines at all three
// ("One platform / for the lab"; platform.css sizes it down a step on a phone). The copy gives no lines
// under it, so there are none. data-statement marks the section as the page's statement moment (the
// layout checker reads its one line as type by design, not a sparse screen).
export function Statement() {
  return (
    <section
      className="section pf-statement"
      id="statement"
      aria-labelledby="statement-h"
      data-moment="letters-assemble"
      data-statement=""
    >
      <div className="wrap">
        <h2 className="mo-la__type" id="statement-h">
          One Platform for the Lab
        </h2>
      </div>
    </section>
  )
}
