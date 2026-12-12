# Maintaining the Prokits site

Each page (`/`, `/hardware/`, `/academy/`, `/platform/` and the articles' index `/articles/`) has its own HTML file and entry script. Every article (`/articles/<slug>/`) shares one more, `articles/_article.html`, and gets its own head from its front matter.

`pnpm build` type-checks, builds the client (all the pages), renders each page to static HTML (`scripts/prerender.mjs`) and writes it to `dist/index.html`, `dist/hardware/index.html`, `dist/academy/index.html`, `dist/platform/index.html`, `dist/articles/index.html` and one `dist/articles/<slug>/index.html` an article, where React hydrates it. The result is a static site: deploy `dist/` to any static host that serves a folder's `index.html` for its path.

## Where things are

| Path | What it holds |
| --- | --- |
| `index.html` | The home page's head: fonts, the palette and type tokens in `:root`, the kit's stylesheets |
| `hardware/index.html`, `academy/index.html`, `platform/index.html` | The other three pages' heads: the same fonts and palette, and each page's own page type, kit stylesheets and dealt moments |
| `articles/index.html`, `articles/_article.html` | The articles' index's head, and the one template every article's page is made from (its `<!--article-head-->` becomes the article's title, description, share tags and JSON-LD) |
| `src/main.tsx` | The home page's entry |
| `src/entries/` | The other pages' entries, one file a page (`articles.tsx` for the index, `article.tsx` for every article) |
| `src/mount.tsx` | Puts a page into `<body>`: hydrates the prerendered page, or renders it in dev |
| `src/site.ts` | The pages' ids and routes, and where "Book a Demo" goes from each |
| `src/kit.ts` | Loads the kit's scripts once React has drawn the page, each page only the ones it needs |
| `src/Page.tsx` | The home page, section by section |
| `src/pages/` | The other pages, section by section, and each page's own CSS: `ArticlesPage.tsx` (the index), `ArticlePage.tsx` (an article) and `articles.css` (both) |
| `content/articles/` | The articles, one folder each (`<slug>/index.mdx`, and `figures.tsx` when it has drawn figures). `README.md` there is the authoring guide |
| `src/articles/` | What the article pages are made of: the front matter's type and the date and reading-time helpers (`meta.ts`), an article's head (`head.ts`), the index row, the contents list, the code block with its copy button, `<Figure>` and `<Callout>`, the body's type (`prose.css`) and the figures' drawing classes (`figures.css`) |
| `scripts/articles/` | The Vite plugin that reads `content/articles/`: it checks the front matter, lists the articles for the index (`virtual:articles`), compiles each `.mdx` with its code highlighted, its maths set and its headings given ids, and serves `/articles/<slug>/` in `pnpm dev` |
| `src/sections/` | Home page sections, including the project diagrams (`Experiment.tsx`) and article links (`Reading.tsx`). The navigation and footer appear on every page. `catalogue.ts` supplies hardware links and `labPlan.ts` calculates station counts for the planner and demo request |
| `src/sections/hardware/`, `src/sections/academy/`, `src/sections/platform/` | The three inner pages' sections, one file each |
| `src/sections/shared/` | Sections the inner pages share: the questions (`Faq.tsx`) and the two linked tiles to the other pages (`Others.tsx`) |
| `src/mocks/` | The product screens drawn in HTML (hardware panels, calendar, assessment app) |
| `src/mocks/platform/` | The interactive session (`StationExplorer.tsx`) on Home and Platform, the five module screens and the role cards. `labDay.ts` holds the sample data |
| `src/components/ui/` | shadcn components (button, input, label, select, textarea) |
| `src/page.css`, `src/home.css` | Shared styles and home page styles, respectively |
| `src/entry-server.tsx` | Renders each page to HTML for the prerender |
| `scripts/prerender.mjs` | Writes the prerendered pages into `dist/`, each article with its own head |
| `public/assets/` | The design kit: layout, type, motion, UI fragments, diagrams, moments, scenes. Loaded as plain files, never bundled. Do not edit |
| `public/brand/` | The Prokits logo and mark, in ink and paper |
| `public/media/` | The hero film and posters, equipment (`hw-*`), programmes (`ac-*`), software (`pf-*`), linked tiles (`tile-*`) and article covers (`articles/`). Photographs are WebP; only the article covers keep a JPEG, as their share image. Home reuses the equipment and programme photos |
| `scripts/build-reel.py` | Cuts the hero film from its source clips |
| `scripts/optimise-media.sh` | Turns new photographs into WebP at the sizes the pages ask for, and encodes the film's AV1 versions |
| `CREDITS.md` | The stock clips and the stock photographs, their authors, what was changed in each, and the licence |
| `Logo/` | The logo files as supplied |
| `.taste-skill/` | The design plans (`plan.md` for the home page, `plan-pages.md` for the other three), the copy sheets (`copy.md`, `copy-pages.md`), the articles' plan (`plan-articles.md`) and the checker results |

## Articles

An article is `content/articles/<slug>/index.mdx`: front matter, then Markdown with two components, `<Figure>` and `<Callout>`, that need no import. `content/articles/README.md` lists the fields, the tags, the cover sizes and what the build checks. `pnpm dev` shows drafts and updates an article as it is saved; `pnpm build` leaves drafts out and stops on an article with a missing field, an unknown tag or a cover that is not in `public/`.

The code in an article is coloured at build time (Shiki, with the site's own theme in `scripts/articles/rehype.ts`) and its maths is set as MathML (KaTeX), so neither ships a highlighter or a maths library to the browser. The index carries the articles' titles and covers but none of their bodies, and each article's page loads only its own.

## Changing the copy

Edit the section components in `src/sections/` and the closing invitations in `src/pages/`. Check the corresponding HTML title and description when changing a page's offer. The site uses Indian English. The project examples describe teaching ideas, not specifications or guaranteed outcomes.

## The hero film

The film under the headline is seven clips of 2.8 seconds, one for each subject area, in a 19.6 second loop. It plays muted, pauses when the hero is off screen or when the visitor presses pause, and stays on its poster for visitors who ask for reduced motion. `src/sections/HeroReel.tsx` holds it.

The clips are stock footage from Pexels (`CREDITS.md`). Replace the wide and square MP4s in `public/media/`, each with a JPEG poster of its first frame (`hero-reel.jpg`, `hero-reel-square.jpg`), or re-cut them with the first command, which writes both. Then run the second command. It encodes the AV1 versions and turns the posters into WebP. It needs FFmpeg with `libsvtav1` and cwebp.

```sh
python3 scripts/build-reel.py path/to/sources   # the sources named <id>.mp4, as listed in the script
sh scripts/optimise-media.sh
```

The browser uses AV1 when supported and falls back to the original MP4. An AV1 file is only re-encoded when it is older than its MP4; delete it to force a new one. If the clip length changes, update `SEGMENT` in `HeroReel.tsx`. The captions follow `TAGS` in `src/articles/meta.ts`, which also determines the order of the subjects, examples and diagrams.

## Photographs

The pages load WebP. To replace a photograph, save the new one as a JPEG or PNG in `public/media/` under the same name (`hw-hero.jpg` replaces `hw-hero.webp`) and run `sh scripts/optimise-media.sh`. It writes the full-size WebP and the smaller copies the pages ask for, then deletes the JPEG or PNG, so keep the original somewhere else. A new photograph also needs its widths in `sizes()` in the script and a `srcSet` in its component. Article covers are the exception: their JPEG stays as the share image (`content/articles/README.md`).

## Before it goes live

Set these **public** values in the host's build environment or `.env.local`, then run `pnpm build` again. Do not put secrets in `VITE_` variables.

- `VITE_SITE_URL`: the production origin, including HTTPS, without a path. The build adds canonical links, `og:url` and absolute image URLs for all pages. Articles use their covers; other pages share `public/share.jpg` (1200 by 630).
- `VITE_DEMO_ENDPOINT`: a root-relative path or HTTPS URL accepting a multipart POST. Takes precedence over email. Fields: `name`, `email`, `institution`, `role`, `interest`, `message`. Return a 2xx response only after accepting the request. A cross-origin endpoint must allow the site's origin. The static site does not provide a booking service.
- `VITE_DEMO_EMAIL`: alternative to an endpoint. The visitor must send the draft in their own mail app. Without either setting the form uses `hello@prokits.example`, which cannot receive mail.

Check delivery with the chosen provider before promotion. The calculator passes only class size and group size in the URL. Its station estimate assumes one group per station, all groups working at once. Visitors can edit the proposed message before sending.

The footage, photos and article covers are stock stand-ins. Replace them with the company's own material, including the share image, and refresh the smaller sizes and alt text. [Media credits](../CREDITS.md) lists the source of each image. Confirm the illustrated exercises, hardware capabilities, lab statuses and assessment workflow with the product team. The interface and coursework use sample data, not a live integration.
