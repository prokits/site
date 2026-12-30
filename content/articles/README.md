# Writing an article

Each article is a folder here, named by its address: `content/articles/uart-vs-spi/` is served at `/articles/uart-vs-spi/`.

```
content/articles/
  <slug>/
    index.mdx      the article
    figures.tsx    its figures, as React components that return an <svg> (optional)
  _lib/            figure helpers shared by several articles (optional)
```

A folder without an `index.mdx` is never an article, so `_lib/` is safe.

## The top of the file

```yaml
---
title: "UART vs SPI: choosing a serial bus for a robot"
description: "One or two sentences, 160 characters at most. It is the line under the title, the line on the index and the page's meta description."
date: 2026-12-12
author: Tushar Gaurav
tag: Embedded systems and IoT
cover: /media/articles/uart-vs-spi-cover.jpg
coverAlt: "What the photograph shows, in one sentence."
featured: true
draft: false
---
```

- `title`: sentence case, 60 characters at most. It is the page's only h1, so the body has none.
- `tag`: exactly one, and one of the site's seven subject areas: Robotics and automation, Artificial intelligence and machine learning, Computer vision, Embedded systems and IoT, Autonomous systems, Industrial automation, Physical AI.
- `cover`: a 1920 by 960 JPEG in `public/media/articles/`, named `<slug>-cover.jpg`. Run `sh scripts/optimise-media.sh` after adding it: the pages load the WebP copies it writes beside the JPEG (full size, `-960` and `-640`), and the JPEG goes into the article's share image. List the photograph in `CREDITS.md`.
- `featured`: optional. The featured article leads the index; with none, the newest does.
- `draft`: optional. A draft shows in `pnpm dev` and is left out of `pnpm build`.

Reading time and the "On this page" list are worked out from the body.

The share image, the picture an app shows beside a link to the article, is drawn from the title, the author, the reading time and the cover. See it at `/share/articles/<slug>.jpg` in `pnpm dev`. If the title covers the cover's subject, or is hard to read over it, give the article a place or a brightness of its own in `COVER_PLACES` in `src/share/cards.ts`.

## The body

Markdown, with a few rules:

- Sections are `##`, sub-sections `###`. Nothing deeper, and no `#`.
- Every `##` appears in "On this page", so keep each one short (five words or fewer reads best).
- Code is fenced, and the language is named: `c`, `cpp`, `python`, `bash`, `text`. A file name and marked lines are optional: ` ```c title="encoder.c" {4-6} `.
- Tables are GitHub tables. Keep them to five columns or fewer.
- Maths is LaTeX: `$K_p$` in a line, `$$ ... $$` on lines of its own.
- No footnotes and no raw HTML. Link in the sentence instead.

Two components are available without an import:

```mdx
<Figure caption="A UART frame for the byte 0x4B at 8N1. The line idles high.">
  <UartFrame />
</Figure>

<Figure wide caption="...">
  <SpiModes />
</Figure>

<Callout title="A common mistake">
One or two short paragraphs of Markdown.
</Callout>
```

`<Figure>` numbers itself ("Fig. 1") in the order the figures appear, so the caption does not carry a number. A blank line must follow the opening `<Callout>` tag and come before the closing one, or the text inside is not read as Markdown.

## Figures

Import them at the top of `index.mdx`, under the front matter:

```mdx
import { UartFrame, SpiModes } from './figures.tsx'
```

Each figure is a function that returns one `<svg>`:

```tsx
export function UartFrame() {
  return (
    <svg className="fg" viewBox="0 0 640 200" role="img" aria-label="What the figure shows, for a reader who cannot see it.">
      <path className="fg-line" d="M24 60 H120 V140 H180" />
      <text className="fg-text" x="72" y="48" textAnchor="middle">idle</text>
    </svg>
  )
}
```

- Draw on a viewBox **640** wide (**880** for a `wide` figure). The figure is shown at about that many pixels on a desktop, so one unit is about one pixel. Any height.
- Keep text at 12 units or more. On a phone a figure keeps a readable width and scrolls sideways.
- Leave the panel to `<Figure>`: no background rectangle, no border, no title inside the SVG.
- No colours in the file. Draw with the classes below (`src/articles/figures.css`), so every figure follows the site's palette.
- The file is type-checked with the site (`pnpm build`): no unused variables, and types are imported with `import type`.

| Class | Draws |
| --- | --- |
| `fg` | on the `<svg>` itself |
| `fg-line` | a signal, wire or curve in ink, 1.5 wide. Add `fg-line--accent`, `fg-line--muted`, `fg-line--thin`, `fg-line--bold` |
| `fg-guide` | a dashed guide: a sample instant, a threshold. Add `fg-guide--accent` |
| `fg-axis`, `fg-grid` | a plot's axes and its grid lines |
| `fg-fill` | a solid shape in ink: a dot, an arrowhead. Add `fg-fill--accent`, `fg-fill--muted`, `fg-fill--paper`, `fg-fill--soft`, `fg-fill--accent-soft` (the last two shade a span) |
| `fg-box` | a block-diagram node (`<rect rx="8">`). `fg-box--ink` for the one that matters, `fg-box--accent` for a tinted one |
| `fg-text` | mono, 12, grey: values, bits, units, axis ticks. Add `fg-text--ink`, `fg-text--accent`, `fg-text--paper` (on an ink box), `fg-text--sm` |
| `fg-name` | the text face, 13, medium: the name of a signal or a block. Add `fg-name--paper`, `fg-name--muted` |

The accent is for the one thing a figure is about: the edge that samples, the bit in error, the response being tuned. Everything else is ink and grey.
