import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

// The keys, on a small sheet (? opens it, Escape closes it).

const KEYS: [string, string[]][] = [
  ['Next slide', ['→', '↓', 'Space', 'Page Down', 'Enter']],
  ['Previous slide', ['←', '↑', 'Page Up', 'Shift Space']],
  ['First or last slide', ['Home', 'End']],
  ['Go to a slide', ['Number', 'Enter']],
  ['Overview', ['G', 'Esc']],
  ['Presenter view', ['P']],
  ['Fullscreen', ['F']],
  ['This sheet', ['?']],
]

export function KeySheet({ onClose }: { onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null)
  useEffect(() => { close.current?.focus() }, [])
  return (
    <div className="sheet-backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
        <div className="sheet__head">
          <p id="sheet-title" className="sheet__title">Keys</p>
          <button ref={close} type="button" className="sheet__close" aria-label="Close" aria-keyshortcuts="Escape" onClick={onClose}><X /></button>
        </div>
        <dl className="sheet__list">
          {KEYS.map(([what, keys]) => (
            <div key={what}>
              <dt>{what}</dt>
              <dd>{keys.map((k) => <kbd key={k}>{k}</kbd>)}</dd>
            </div>
          ))}
        </dl>
        <p className="sheet__note">Presentation clickers send Page Up and Page Down. On a touch screen, swipe left or right.</p>
      </div>
    </div>
  )
}
