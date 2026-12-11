import type { CSSProperties } from 'react'

// Joins class names, dropping the empty ones. The kit's classes never conflict the way Tailwind
// utilities do, so nothing needs merging.
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim()
}

// Custom properties for a style attribute (style={vars({ '--h': 2 })}).
export function vars(v: Record<string, string | number>): CSSProperties {
  return v as CSSProperties
}
