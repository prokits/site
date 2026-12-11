// The academy's month in the platform (the kit's calendar, rewritten): February 2027, which starts on a
// Monday and has four whole weeks. The faculty development programme is the week's range, the semester
// programme the band that runs under the whole month, and the dated rows are the workshop (two days),
// the faculty programme, the bootcamp and the project review.
const DAYS = Array.from({ length: 28 }, (_, i) => i + 1)
const START = 8
const END = 12

function dayClass(d: number) {
  if (d === START) return 'ui-cal__d is-start'
  if (d === END) return 'ui-cal__d is-end'
  if (d > START && d < END) return 'ui-cal__d is-in'
  return 'ui-cal__d'
}

const EVENTS = [
  { d: 4, title: 'AI and robotics workshop', sub: 'Thu and Fri · Robotics lab' },
  { d: 8, title: 'Faculty development programme', sub: 'Mon to Fri · Faculty' },
  { d: 17, title: 'Industry-oriented bootcamp', sub: 'Wed · Groups B1 to B4' },
  { d: 26, title: 'Project review', sub: 'Fri · Project-based learning' },
]

export function ProgrammeCalendar() {
  return (
    <div className="ui ui-panel ui-calendar" data-ui="calendar" data-start={START} data-end={END} data-month="Feb">
      <div className="ui-cal__head">
        <div className="ui-cal__month">
          February <span>2027</span>
        </div>
        <span className="ui-spacer" />
        <span className="ui-chip ui-chip--plain ui-chip--ink" data-cal-range="">
          Feb 8 – 12
        </span>
        <span className="ui-cal__nav" aria-hidden="true">
          <svg className="ui-icon" viewBox="0 0 16 16">
            <path d="M10 4 6 8l4 4" />
          </svg>
        </span>
        <span className="ui-cal__nav" aria-hidden="true">
          <svg className="ui-icon" viewBox="0 0 16 16">
            <path d="m6 4 4 4-4 4" />
          </svg>
        </span>
      </div>
      <div className="cal-band">
        <span className="cal-band__dot" aria-hidden="true" />
        <span className="cal-band__name">Semester-long programme</span>
        <span className="cal-band__note">Runs all month</span>
      </div>
      <div className="ui-cal__dow" aria-hidden="true">
        <span>Mo</span>
        <span>Tu</span>
        <span>We</span>
        <span>Th</span>
        <span>Fr</span>
        <span>Sa</span>
        <span>Su</span>
      </div>
      <div className="ui-cal__days">
        {DAYS.map((d) => (
          <span key={d} className={dayClass(d)} data-d={d}>
            <b>{d}</b>
          </span>
        ))}
      </div>
      <div className="ui-cal__events">
        {EVENTS.map((e) => (
          <div key={e.d} className="ui-cal__ev" data-ev={e.d}>
            <span className="ui-cal__date">
              <b>{e.d}</b>
              <i>Feb</i>
            </span>
            <span className="ui-cal__evtext">
              <span className="ui-cal__evtitle">{e.title}</span>
              <span className="ui-cal__evsub">{e.sub}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
