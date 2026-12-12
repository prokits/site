import type { ReactNode } from 'react'
import { MarkGlyph } from '@/components/Arrow'
import { STATE_WORD, type Module, type StationState } from './labDay'

// The platform's own chrome, shared by every window on /platform/ (the session window, the five module
// screens, the hero's cards), so they read as one app: the window dots, the client's mark, the crumb
// that names the module first, and one way of telling a state (a glyph and a word, never colour alone).

// The five modules' icons, in the sidebar and in each screen's crumb.
const MODULE_ICON: Record<Module, ReactNode> = {
  Learning: (
    <>
      <path d="M2.5 3.5h3.8c.9 0 1.7.8 1.7 1.7v8c0-.8-.7-1.5-1.5-1.5h-4z" />
      <path d="M13.5 3.5H9.7c-.9 0-1.7.8-1.7 1.7v8c0-.8.7-1.5 1.5-1.5h4z" />
    </>
  ),
  Labs: (
    <>
      <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" />
      <path d="M2.5 6.75h11M5.5 2v3M10.5 2v3" />
    </>
  ),
  Hardware: (
    <>
      <rect x="4.5" y="4.5" width="7" height="7" rx="1" />
      <path d="M6.5 2v2.5M9.5 2v2.5M6.5 11.5V14M9.5 11.5V14M2 6.5h2.5M2 9.5h2.5M11.5 6.5H14M11.5 9.5H14" />
    </>
  ),
  Assessment: (
    <>
      <path d="M5.5 2.5h5v2h-5z" />
      <path d="M5.5 3.5H3.5v10h9v-10h-2" />
      <path d="m5.75 9 1.6 1.6 2.9-3.2" />
    </>
  ),
  Dashboards: (
    <>
      <path d="M2.5 13.5h11" />
      <path d="M4.5 11V8.5M8 11V4.5M11.5 11V6.5" />
    </>
  ),
}

export function ModuleIcon({ name }: { name: Module }) {
  return (
    <svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true">
      {MODULE_ICON[name]}
    </svg>
  )
}

export function Dots() {
  return (
    <span className="ui-dots" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  )
}

// The crumb: the mark, the module, then the path, its last part in the ink.
export function Crumb({ parts }: { parts: string[] }) {
  const last = parts.length - 1
  return (
    <span className="pf-crumb">
      <MarkGlyph />
      {parts.map((p, i) =>
        i === last ? (
          <b key={p}>{p}</b>
        ) : (
          <span key={p} className="pf-crumb__part">
            {p}
            <i>/</i>
          </span>
        ),
      )}
    </span>
  )
}

// A window's bar: the dots, the crumb, and what sits at its right (a status, a search, a button).
export function WindowBar({ parts, children }: { parts: string[]; children?: ReactNode }) {
  return (
    <div className="pf-bar">
      <Dots />
      <Crumb parts={parts} />
      <span className="ui-spacer" />
      {children}
    </div>
  )
}

export function SearchBox() {
  return (
    <span className="ui-win__search pf-search" aria-hidden="true">
      <svg className="ui-icon" viewBox="0 0 16 16">
        <circle cx="7" cy="7" r="4.5" />
        <path d="m10.5 10.5 3 3" />
      </svg>
      <span className="ui-win__ph">Search</span>
      <span className="ui-kbd">/</span>
    </span>
  )
}

// A state's glyph: a filled disc (running), a ring (idle), a triangle (needs attention), a struck
// ring (offline). The shape carries the state as much as the word does.
export function StateGlyph({ state }: { state: StationState | 'ready' | 'done' | 'now' | 'next' }) {
  switch (state) {
    case 'running':
    case 'now':
      return (
        <svg className="pf-glyph" viewBox="0 0 12 12" aria-hidden="true">
          <circle cx="6" cy="6" r="3.6" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'attention':
      return (
        <svg className="pf-glyph" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M6 1.6 10.9 10.2H1.1z" fill="currentColor" stroke="none" />
          <path d="M6 4.9v2.4" className="pf-glyph__cut" />
          <circle cx="6" cy="8.75" r=".55" className="pf-glyph__dot" />
        </svg>
      )
    case 'offline':
      return (
        <svg className="pf-glyph" viewBox="0 0 12 12" aria-hidden="true">
          <circle cx="6" cy="6" r="3.75" />
          <path d="M3.4 8.6 8.6 3.4" />
        </svg>
      )
    case 'done':
      return (
        <svg className="pf-glyph" viewBox="0 0 12 12" aria-hidden="true">
          <circle cx="6" cy="6" r="5" fill="currentColor" stroke="none" />
          <path d="m3.9 6.1 1.5 1.5 2.8-3" className="pf-glyph__cut" />
        </svg>
      )
    case 'ready':
      return (
        <svg className="pf-glyph" viewBox="0 0 12 12" aria-hidden="true">
          <circle cx="6" cy="6" r="3.75" />
          <circle cx="6" cy="6" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      )
    default:
      return (
        <svg className="pf-glyph" viewBox="0 0 12 12" aria-hidden="true">
          <circle cx="6" cy="6" r="3.75" />
        </svg>
      )
  }
}

// A station's state as a chip: the glyph and the word; `live` puts the window's one accent on it.
export function StateChip({ state, live = false }: { state: StationState; live?: boolean }) {
  return (
    <span className={`pf-st pf-st--${state}${live ? ' pf-st--live' : ''}`}>
      <StateGlyph state={state} />
      {STATE_WORD[state]}
    </span>
  )
}
