import type { CSSProperties } from 'react'
import { SHARE_SIZE, type Card, type Placed } from './cards.ts'

// How every share image looks (src/share/cards.ts holds what each one says and shows): a robot, a kit or
// a workbench lit by two lamps, Prokits red from the left and white from the right, with the headline in
// white on the red side. This file alone decides the look: change it here and check /share/ in `pnpm dev`.
//
// Takumi draws it, not a browser (src/share/render.tsx), on a canvas of 1200x630. So: inline styles, no
// class names, no hooks; and an <img> takes any path in public/, such as /brand/prokits-logo-paper.svg.

// Mona Sans as the site serves it has no ₹, so the second family supplies it.
const FONT = "'Mona Sans', 'Mona Sans Ext'"
const RED = '232, 23, 43'

const full: CSSProperties = { position: 'absolute', left: 0, top: 0, ...SHARE_SIZE }

// The two lamps, multiplied over whatever is behind them, as light falls on it.
const Lamps = () => (
  <div
    style={{
      ...full,
      background: 'linear-gradient(100deg, #ff1a2e 0%, #f3152a 30%, #ff8a84 52%, #ffffff 72%)',
      mixBlendMode: 'multiply',
    }}
  />
)

// The red lamp's glow in the air, which also lifts the blacks a multiplied light can't reach.
const Haze = ({ strength }: { strength: number }) => (
  <div
    style={{
      ...full,
      background: `radial-gradient(900px 620px at 8% 30%, rgba(${RED}, ${strength}), rgba(${RED}, 0) 70%)`,
      mixBlendMode: 'screen',
    }}
  />
)

// A grey studio wall for what has no background of its own: brightest `at` percent across, behind the
// subject, and black at the edges.
const Wall = ({ at }: { at: number }) => (
  <>
    <div style={{ ...full, background: `radial-gradient(820px 600px at ${at}% 38%, #8d9391 0%, #5a5f5e 34%, #26292a 68%, #0c0d0e 100%)` }} />
    <div style={{ ...full, background: 'radial-gradient(700px 560px at 12% 34%, #8a8a8a, rgba(138, 138, 138, 0) 72%)' }} />
  </>
)

const Shot = ({ src, x, y, width, ratio, brightness = 1, contrast = 1, mirror, clip }: Placed) => (
  <img
    src={src}
    style={{
      position: 'absolute', left: x, top: y, width, height: Math.round(width / ratio),
      ...((brightness !== 1 || contrast !== 1) && { filter: `brightness(${brightness}) contrast(${contrast})` }),
      ...(mirror && { transform: 'scaleX(-1)' }),
      ...(clip && { clipPath: clip }),
    }}
  />
)

function Scene({ picture }: { picture: Card['picture'] }) {
  switch (picture?.kind) {
    case 'photo':
      return (
        <>
          <Shot {...picture.shot} />
          <Lamps />
          <Haze strength={0.3} />
        </>
      )
    // The cut-outs and the window stand in front of the light, so they stay crisp.
    case 'cutouts':
      return (
        <>
          <Wall at={picture.wall} />
          <Lamps />
          <Haze strength={0.18} />
          {picture.shots.map((shot) => <Shot key={shot.src} {...shot} />)}
        </>
      )
    case 'window':
      return (
        <>
          <Wall at={80} />
          <Lamps />
          <Haze strength={0.18} />
          <div
            style={{
              position: 'absolute', left: WINDOW_LEFT, top: 76, width: 1240, height: 640, borderRadius: 20, overflow: 'hidden',
              boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.4), 0 0 110px 16px rgba(255, 40, 60, 0.5), 0 40px 90px rgba(0, 0, 0, 0.6)',
            }}
          >
            <Shot {...picture.shot} />
          </div>
        </>
      )
    // no picture: the red lamp on its own, on a bare wall
    case undefined:
      return (
        <>
          <div style={{ ...full, background: 'radial-gradient(1000px 700px at 16% 34%, #9a9a9a, rgba(154, 154, 154, 0) 74%)' }} />
          <Lamps />
          <Haze strength={0.25} />
        </>
      )
  }
}

const MARGIN = 60
const WINDOW_LEFT = 572
const LOGO = { width: 226, height: 52 }

export function ShareCard({ card: { headline, line, picture } }: { card: Card }) {
  // Long headlines, mostly the articles' titles, are a size smaller and run wider.
  const long = headline.length > 44
  const width = picture?.kind === 'window' ? WINDOW_LEFT - MARGIN - 42 : long ? 920 : 760
  return (
    <div
      style={{
        display: 'block', position: 'relative', ...SHARE_SIZE, overflow: 'hidden',
        background: '#060607', color: '#fff', fontFamily: FONT,
      }}
    >
      <Scene picture={picture} />
      <img src="/brand/prokits-logo-paper.svg" style={{ position: 'absolute', left: MARGIN, top: 54, ...LOGO }} />
      <div
        style={{
          position: 'absolute', left: MARGIN, bottom: 56, width,
          fontSize: long ? 68 : 76, lineHeight: 1.04, fontWeight: 620, letterSpacing: '-0.035em', textWrap: 'balance',
        }}
      >
        {headline}
        {line && (
          <div style={{ fontSize: 30, lineHeight: 1.25, fontWeight: 500, letterSpacing: '-0.012em', marginTop: 18 }}>{line}</div>
        )}
      </div>
    </div>
  )
}
