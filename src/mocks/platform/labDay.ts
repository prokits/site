// One lab day, as every window on /platform/ shows it: the Robotics lab, Section B's Session 3, the
// coursework Lab 3: Pick and place. The hero's cards, the session window, the five module screens and
// the four role cards all read from here, so the page reads as one product on one day. People only as
// groups, sections and roles; hardware by the brief's product lines; no specs, no performance figures.
// The accent marks only what is live now (Session 3, the station running at the open row).

export const LAB = {
  room: 'Robotics lab',
  session: 'Session 3',
  section: 'Section B',
  work: 'Lab 3: Pick and place',
}

// A station's state, told by its word and its glyph (StateGlyph), never by colour alone.
export type StationState = 'running' | 'idle' | 'attention' | 'offline'

export const STATE_WORD: Record<StationState, string> = {
  running: 'Running',
  idle: 'Idle',
  attention: 'Needs attention',
  offline: 'Offline',
}

export type Station = { n: string; kind: string; group: string | null; state: StationState; note?: string }

// The session's ten stations. Station 02 (Group B2) is the open one; Station 03 is the one the lab
// in-charge is told about; Station 08 has no group and is offline.
export const STATIONS: Station[] = [
  { n: '01', kind: 'Robotic arm', group: 'B1', state: 'running' },
  { n: '02', kind: 'Robotic arm', group: 'B2', state: 'running' },
  { n: '03', kind: 'Robotic arm', group: 'B3', state: 'attention', note: 'Gripper did not close' },
  { n: '04', kind: 'Robotic arm', group: 'B4', state: 'running' },
  { n: '05', kind: 'Robotic arm', group: 'B5', state: 'idle' },
  { n: '06', kind: 'Robotic arm', group: 'B6', state: 'running' },
  { n: '07', kind: 'Edge kit', group: 'B7', state: 'running' },
  { n: '08', kind: 'Edge kit', group: null, state: 'offline' },
  { n: '09', kind: 'Development kit', group: 'B8', state: 'idle' },
  { n: '10', kind: 'Development kit', group: null, state: 'idle' },
]

export const OPEN_STATION = '02'

// The five modules, named as the sidebar names them (the home page's assessment window has the same).
export const MODULES = ['Learning', 'Labs', 'Hardware', 'Assessment', 'Dashboards'] as const
export type Module = (typeof MODULES)[number]

// Station 02's hardware, in plain statuses (the copy's note: no performance figures).
export const HARDWARE: Array<{ part: string; state: string; glyph: 'on' | 'ready' }> = [
  { part: 'Robotic arm', state: 'Running', glyph: 'on' },
  { part: 'Gripper', state: 'Closed', glyph: 'on' },
  { part: 'Camera', state: 'Connected', glyph: 'on' },
  { part: 'Controller', state: 'Connected', glyph: 'on' },
  { part: 'Emergency stop', state: 'Ready', glyph: 'ready' },
  { part: 'Power', state: 'On', glyph: 'on' },
  { part: 'Network', state: 'Connected', glyph: 'on' },
]

// The task Group B2 works through at Station 02: two steps done, the third now.
export const STEPS: Array<{ label: string; at: 'done' | 'now' | 'next' }> = [
  { label: 'Teach three waypoints', at: 'done' },
  { label: 'Pick a block from the tray', at: 'done' },
  { label: 'Place it on the marked square', at: 'now' },
  { label: 'Record the run', at: 'next' },
  { label: 'Hand in the lab report', at: 'next' },
]
