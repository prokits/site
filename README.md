# Prokits site

The one-page marketing site for Prokits: Vite, React 19, TypeScript, Tailwind v4 and shadcn.

## Run it

```sh
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # static site in dist/
pnpm preview    # serve dist/
```

`pnpm build` type-checks, builds the client, renders the page to static HTML (`scripts/prerender.mjs`) and writes it to `dist/index.html`, where React hydrates it. The result is a static site: deploy `dist/` to any static host.

## Where things are

| Path | What it holds |
| --- | --- |
| `index.html` | The head: fonts, the palette and type tokens in `:root`, the kit's stylesheets |
| `src/Page.tsx` | The page, section by section |
| `src/sections/` | One file per section: nav, hero, system, hardware, academy, platform, statement, subjects, demo, closing |
| `src/mocks/` | The product screens drawn in HTML (lab view, calendar, assessment app) |
| `src/components/ui/` | shadcn components (button, input, label, select, textarea) |
| `src/page.css` | The page's own CSS |
| `public/assets/` | The design kit: layout, type, motion, diagrams, scenes. Loaded as plain files, never bundled. Do not edit |
| `public/brand/` | The Prokits logo and mark, in ink and paper |
| `Logo/` | The logo files as supplied |
| `.taste-skill/` | The design plan, the copy sheet and the checker results |

## Changing the copy

Every line on the page comes from `.taste-skill/copy.md`. Change it there first, then in the section's file, so the two stay in step.

## Before it goes live

- The demo form opens the visitor's mail app addressed to `hello@prokits.example`, a stand-in. Set the real address, or point the form at a form service, in `src/sections/Demo.tsx`.
- Set the real domain in the canonical and share tags in `index.html`.
- The page has no photographs. Product shots of the arms, kits and lab benches would replace the drawn panels in the hardware section.
