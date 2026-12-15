import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

// Copies an address and says so: the icon and its word swap in place with a short blurred crossfade, so
// the two never read as two objects, then swap back. The button keeps one width (both faces share a
// grid cell). A screen reader hears "Email address copied" from the live region.
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      return
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button type="button" className="cr-copy" onClick={copy} data-copied={copied ? '' : undefined} aria-label="Copy email address">
      <span className="cr-copy__face" aria-hidden="true">
        <Copy size={15} strokeWidth={1.8} /> Copy
      </span>
      <span className="cr-copy__face cr-copy__face--done" aria-hidden="true">
        <Check size={15} strokeWidth={2} /> Copied
      </span>
      <span className="sr-only" role="status">{copied ? 'Email address copied' : ''}</span>
    </button>
  )
}
