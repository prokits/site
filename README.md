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
| `src/mocks/` | The product screens drawn in HTML (hardware panels, calendar, assessment app) |
| `src/components/ui/` | shadcn components (button, input, label, select, textarea) |
| `src/page.css` | The page's own CSS |
| `public/assets/` | The design kit: layout, type, motion, diagrams, scenes. Loaded as plain files, never bundled. Do not edit |
| `public/brand/` | The Prokits logo and mark, in ink and paper |
| `public/media/` | The hero film (a wide cut, a square cut for tablets and phones, and a poster for each) and the photograph in the About section |
| `scripts/build-reel.py` | Cuts the hero film from its source clips |
| `CREDITS.md` | The stock clips and the stock photograph, their authors and the licence |
| `Logo/` | The logo files as supplied |
| `.taste-skill/` | The design plan, the copy sheet and the checker results |

## Changing the copy

Every line on the page comes from `.taste-skill/copy.md`. Change it there first, then in the section's file, so the two stay in step.

## The hero film

The film under the headline is seven clips of 2.8 seconds, one for each subject area, in a 19.6 second loop. It plays muted, pauses when the hero is off screen or when the visitor presses pause, and stays on its poster for visitors who ask for reduced motion. `src/sections/HeroReel.tsx` holds it.

The clips are stock footage from Pexels (`CREDITS.md`). To use your own footage, replace the four files in `public/media/`, or re-cut them:

```sh
python3 scripts/build-reel.py path/to/sources   # the sources named <id>.mp4, as listed in the script
```

If the new cut has a different number of clips or a different clip length, change `SEGMENT` and `SUBJECTS` in `HeroReel.tsx` so the caption and the rail stay in step.

## Before it goes live

- The demo form opens the visitor's mail app addressed to `hello@prokits.example`, a stand-in. Set the real address, or point the form at a form service, in `src/sections/Demo.tsx`.
- Set the real domain in the canonical and share tags in `index.html`.
- The hero film and the photograph in the About section are stock, not Prokits' own. None of the people, robots or places in them are Prokits students, products or labs, and the page does not say they are. Replace them with footage and photographs of real Prokits labs when you have them. The photograph is `public/media/about-lab.jpg` and `about-lab-480.jpg`, both 4:5.
- The hardware section has no photographs. Product shots of the arms, kits and lab benches would replace its drawn panels.
