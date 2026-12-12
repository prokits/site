import { LAB } from './labDay'
import { StateGlyph } from './Chrome'

// The four role cards' fragments (#roles, features-2x2): one small piece of the platform each, four
// different kit fragments (search, notify, files, toggles), none of them a #modules screen. Each is
// mounted by the kit (data-ui) and stands as written, with no loop. The same lab day as every window
// on the page; nothing focusable inside (the
// stage is aria-hidden), so the switches are spans, not buttons.

const DOC_PATHS = (
  <>
    <path d="M4 2.5h5l3 3v8H4z" />
    <path d="M9 2.5v3h3" />
  </>
)

// faculty: the coursework and the marking, found from one search
export function FacultySearch() {
  return (
    <div className="ui ui-panel ui-search" data-ui="search">
      <div className="ui-search__field">
        <svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" />
          <path d="m10.5 10.5 3 3" />
        </svg>
        <span className="ui-search__q">
          <span data-search-q="">Lab 3</span>
          <i className="ui-search__caret" />
        </span>
        <kbd className="ui-search__kbd">/</kbd>
      </div>
      <ul className="ui-search__list" data-search-list="">
        <li className="ui-search__row is-sel">
          <span className="ui-search__ico">
            <svg className="ui-icon" viewBox="0 0 16 16">
              {DOC_PATHS}
            </svg>
          </span>
          <span className="ui-search__t">
            <b>Lab 3</b>: Pick and place
          </span>
          <span className="ui-search__m">Coursework</span>
        </li>
        <li className="ui-search__row">
          <span className="ui-search__ico">
            <svg className="ui-icon" viewBox="0 0 16 16">
              <path d="M5.5 2.5h5v2h-5z" />
              <path d="M5.5 3.5H3.5v10h9v-10h-2" />
              <path d="m5.75 9 1.6 1.6 2.9-3.2" />
            </svg>
          </span>
          <span className="ui-search__t">
            <b>Lab 3</b> lab reports, Section A
          </span>
          <span className="ui-search__m">To mark</span>
        </li>
        <li className="ui-search__row">
          <span className="ui-search__ico">
            <svg className="ui-icon" viewBox="0 0 16 16">
              {DOC_PATHS}
            </svg>
          </span>
          <span className="ui-search__t">
            <b>Lab 3</b> rubric
          </span>
          <span className="ui-search__m">Rubric</span>
        </li>
      </ul>
    </div>
  )
}

// the lab in-charge: what the session tells them, newest first
export function InChargeNotify() {
  return (
    <div className="ui ui-notify pf-notify" data-ui="notify">
      <ul className="ui-notify__list" data-notify-list="">
        <li className="ui-note">
          <span className="ui-note__ico pf-note__ico">
            <StateGlyph state="attention" />
          </span>
          <span className="ui-note__text">
            <span className="ui-note__title">
              Station 03 needs attention<time>now</time>
            </span>
            <span className="ui-note__body">Gripper did not close</span>
          </span>
          <span className="ui-btn ui-btn--sm ui-note__btn">Open</span>
        </li>
        <li className="ui-note">
          <span className="ui-note__ico">
            <svg className="ui-icon" viewBox="0 0 16 16">
              <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
            </svg>
          </span>
          <span className="ui-note__text">
            <span className="ui-note__title">
              Group B5 checked in<time>4m</time>
            </span>
            <span className="ui-note__body">Station 05, {LAB.session}</span>
          </span>
        </li>
        <li className="ui-note">
          <span className="ui-note__ico pf-note__ico">
            <StateGlyph state="offline" />
          </span>
          <span className="ui-note__text">
            <span className="ui-note__title">
              Station 08 is offline<time>9m</time>
            </span>
            <span className="ui-note__body">Edge kit, no group at it</span>
          </span>
        </li>
      </ul>
    </div>
  )
}

// students: what Group A4 handed in after Session 2, each with its check
const FILES: Array<{ name: string; kind: string; glyph: 'pdf' | 'video' | 'data' | 'photo' }> = [
  { name: 'Lab report', kind: 'PDF', glyph: 'pdf' },
  { name: 'Recorded run', kind: 'Video', glyph: 'video' },
  { name: 'Waypoints', kind: 'File', glyph: 'data' },
  { name: 'Photographs', kind: 'Images', glyph: 'photo' },
]

const GLYPH = {
  pdf: (
    <>
      <path d="M6.25 2.75h8L18.75 7.25v14H6.25z" />
      <path d="M14 2.75v4.75h4.75M9 12.5h6.5M9 15.5h6.5M9 18.5h4" />
    </>
  ),
  video: (
    <>
      <rect x="3.25" y="5.75" width="12.5" height="12.5" rx="2" />
      <path d="m15.75 10.25 5-3v9.5l-5-3" />
    </>
  ),
  data: (
    <>
      <path d="M6.25 2.75h8L18.75 7.25v14H6.25z" />
      <path d="M14 2.75v4.75h4.75" />
      <circle cx="9.5" cy="16.5" r="1.25" />
      <circle cx="12.5" cy="12.5" r="1.25" />
      <circle cx="15.5" cy="15.5" r="1.25" />
    </>
  ),
  photo: (
    <>
      <rect x="3.25" y="4.75" width="17.5" height="14.5" rx="2" />
      <circle cx="9" cy="10" r="1.75" />
      <path d="m3.75 17.5 5-4.75 3.5 3 3-2.5 5 4.25" />
    </>
  ),
}

const CHECK = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="m4.5 8.2 2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export function StudentFiles() {
  return (
    <div className="ui ui-files pf-files" data-ui="files">
      <ul className="ui-files__grid">
        {FILES.map((f) => (
          <li key={f.name} className="ui-file is-done">
            <span className="ui-file__icon">
              <svg className={`ui-file__glyph pf-file__glyph--${f.glyph}`} viewBox="0 0 24 24" aria-hidden="true">
                {GLYPH[f.glyph]}
              </svg>
            </span>
            <span className="ui-file__name">{f.name}</span>
            <span className="ui-file__kind">{f.kind}</span>
            <span className="ui-file__bar">
              <i />
            </span>
            <span className="ui-file__check">{CHECK}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// the department: what the lab's report to the department holds
const RULES: Array<{ label: string; sub: string; on: boolean }> = [
  { label: 'Sessions', sub: 'Every session in the lab, by week', on: true },
  { label: 'Hardware', sub: 'Stations that needed attention', on: true },
  { label: 'Assessment results', sub: 'Marked lab work, by section', on: true },
  { label: 'Bookings', sub: "The lab's calendar", on: false },
]

export function DepartmentToggles() {
  return (
    <div className="ui ui-panel ui-toggles" data-ui="toggles">
      <div className="ui-head">
        <svg className="ui-icon ui-toggles__ico" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2.5 13.5h11" />
          <path d="M4.5 11V8.5M8 11V4.5M11.5 11V6.5" />
        </svg>
        <div className="ui-title">Report to the department</div>
        <span className="ui-spacer" />
        <div className="ui-meta" data-tg-count="">
          3 of 4 on
        </div>
      </div>
      <ul className="ui-toggles__list">
        {RULES.map((r) => (
          <li key={r.label} className="ui-tg">
            <span className="ui-tg__text">
              <span className="ui-tg__label">{r.label}</span>
              <span className="ui-tg__sub">{r.sub}</span>
            </span>
            <span className={r.on ? 'ui-switch is-on' : 'ui-switch'} aria-hidden="true">
              <i />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
