import type { CSSProperties } from 'react'
import { READING_QUERY } from './util'

// The pieces the templates share.

export type Photo = {
  src: string
  // the smaller copies, as an <img srcset> ("/media/x-1200.webp 1200w, /media/x.webp 2400w")
  srcSet?: string
  // where the picture is cropped from (object-position), "50% 50%" when left out
  position?: string
  alt: string
}

// A photograph in its panel: 20-unit corners, cropped to the panel (object-fit: cover). `vw` is about how
// much of the slide's width the panel takes, so the browser picks a fitting copy from srcSet. A panel
// marked `reveal` opens downwards the first time its slide enters (deck.css), and only then.
export function PhotoPanel({ photo, className, vw = 50, reveal = false, style }: {
  photo: Photo
  className?: string
  vw?: number
  reveal?: boolean
  style?: CSSProperties
}) {
  return (
    <div className={['photo', className].filter(Boolean).join(' ')} data-reveal={reveal || undefined} style={style}>
      <img
        src={photo.src}
        srcSet={photo.srcSet}
        sizes={photo.srcSet ? `${READING_QUERY} 100vw, ${vw}vw` : undefined}
        alt={photo.alt}
        style={{ objectPosition: photo.position ?? '50% 50%' }}
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}

// The logo set in a slide's content (the cover's and the close's, larger than the furniture's).
export function Logo({ tone = 'ink', className }: { tone?: 'ink' | 'paper'; className?: string }) {
  return <img className={className} src={`/brand/prokits-logo-${tone}.svg`} alt="Prokits" width={191} height={44} />
}
