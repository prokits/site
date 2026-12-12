import { useEffect, useRef, useState, type ComponentProps, type RefObject } from 'react'

// A fenced code block. The code arrives highlighted (scripts/articles/rehype.ts: Shiki at build time,
// one span a line, `data-lang` and `data-title` from the fence); this draws the ink frame around it: the
// head row with the file name (or the language) and the copy button, then the code, which scrolls
// sideways inside itself and never wraps.
type PreProps = ComponentProps<'pre'> & { 'data-lang'?: string; 'data-title'?: string }

export function CodeBlock({ 'data-lang': lang, 'data-title': title, children, ...rest }: PreProps) {
  const pre = useRef<HTMLPreElement>(null)
  // any other <pre> (none in the guide) stays as written
  if (!lang) return <pre {...rest}>{children}</pre>

  return (
    <div className="code" data-lang={lang}>
      <div className="code__head">
        <span className="code__name">{title ?? lang}</span>
        <CopyButton source={pre} />
      </div>
      {/* focusable, so the keyboard can scroll a long line into view */}
      <pre ref={pre} className="code__pre" tabIndex={0}>
        {children}
      </pre>
    </div>
  )
}

// Copies the block's text. After a click the icon is a tick and "Copied" fades in beside it for 1.5s;
// a polite live region says the same to a screen reader.
const SHOWN_MS = 1500

function CopyButton({ source }: { source: RefObject<HTMLPreElement | null> }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    const text = source.current?.textContent ?? ''
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // no clipboard API (an insecure origin, an old browser): the selection way
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      area.remove()
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), SHOWN_MS)
  }

  return (
    <div className="code__copy" data-copied={copied ? '' : undefined}>
      <span className="code__copied" aria-hidden="true">
        Copied
      </span>
      <button type="button" className="code__btn" aria-label="Copy code" onClick={copy}>
        <svg className="code__icon code__icon--copy" viewBox="0 0 16 16" aria-hidden="true">
          <rect x="5.25" y="5.25" width="8" height="8" rx="1.75" />
          <path d="M10.75 5.25V4A1.75 1.75 0 0 0 9 2.25H4A1.75 1.75 0 0 0 2.25 4v5A1.75 1.75 0 0 0 4 10.75h1.25" />
        </svg>
        <svg className="code__icon code__icon--done" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8.5 6.25 11.75 13 5" />
        </svg>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </div>
  )
}
