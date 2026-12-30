# Maintaining the Prokits site

Each page (`/`, `/hardware/`, `/academy/`, `/platform/`, `/shop/`, `/shop/so101/`, `/shop/omx/` and the articles' index `/articles/`) has its own HTML file and entry script. Every article (`/articles/<slug>/`) shares one more, `articles/_article.html`, and gets its own head from its front matter.

`pnpm build` type-checks, builds the client (all the pages), renders each page to static HTML (`scripts/prerender.mjs`) and writes it to `dist/index.html`, `dist/hardware/index.html`, `dist/academy/index.html`, `dist/platform/index.html`, `dist/shop/index.html`, `dist/shop/so101/index.html`, `dist/shop/omx/index.html`, `dist/articles/index.html` and one `dist/articles/<slug>/index.html` an article, where React hydrates it. It also draws each page's share image into `dist/share/` (see [Share images](#share-images)). The result is a static site: deploy `dist/` to any static host that serves a folder's `index.html` for its path.

## Where things are

| Path | What it holds |
| --- | --- |
| `index.html` | The home page's head: fonts, the palette and type tokens in `:root`, the kit's stylesheets |
| `hardware/index.html`, `academy/index.html`, `platform/index.html` | The other three pages' heads: the same fonts and palette, and each page's own page type, kit stylesheets and dealt moments |
| `about/index.html`, `careers/index.html`, `privacy/index.html`, `terms/index.html` | The company pages' heads |
| `articles/index.html`, `articles/_article.html` | The articles' index's head, and the one template every article's page is made from (its `<!--article-head-->` becomes the article's title, description and JSON-LD) |
| `src/main.tsx` | The home page's entry |
| `src/entries/` | The other pages' entries, one file a page (`articles.tsx` for the index, `article.tsx` for every article) |
| `src/mount.tsx` | Puts a page into `<body>`: hydrates the prerendered page, or renders it in dev |
| `src/site.ts` | The pages' ids and routes, and where "Book a Demo" goes from each |
| `src/kit.ts` | Loads the kit's scripts once React has drawn the page, each page only the ones it needs |
| `src/Page.tsx` | The home page, section by section |
| `src/pages/` | The other pages, section by section, and each page's own CSS: `ArticlesPage.tsx` (the index), `ArticlePage.tsx` (an article) and `articles.css` (both); `AboutPage.tsx` and `CareersPage.tsx`, with what they share in `company.css`; `LegalPage.tsx` and `legal.css`, one page for both legal documents |
| `src/company.ts` | The company facts and contact addresses the company pages print, with the ones still to be confirmed (see [the company pages](company-pages.md)) |
| `src/legal/` | The Privacy Policy and the Terms of Service as text, one file each. Company decisions are marked `TODO(company)` beside the text they affect |
| `content/articles/` | The articles, one folder each (`<slug>/index.mdx`, and `figures.tsx` when it has drawn figures). `README.md` there is the authoring guide |
| `src/articles/` | What the article pages are made of: the front matter's type and the date and reading-time helpers (`meta.ts`), an article's head (`head.ts`), the index row, the contents list, the code block with its copy button, `<Figure>` and `<Callout>`, the body's type (`prose.css`) and the figures' drawing classes (`figures.css`) |
| `scripts/articles/` | The Vite plugin that reads `content/articles/`: it checks the front matter, lists the articles for the index (`virtual:articles`), compiles each `.mdx` with its code highlighted, its maths set and its headings given ids, and serves `/articles/<slug>/` in `pnpm dev` |
| `src/sections/` | Home page sections, including the project diagrams (`Experiment.tsx`) and article links (`Reading.tsx`). The navigation and footer appear on every page. `catalogue.ts` supplies hardware links and `labPlan.ts` calculates station counts for the planner and demo request |
| `src/sections/hardware/`, `src/sections/academy/`, `src/sections/platform/` | The three inner pages' sections, one file each |
| `src/sections/about/`, `src/sections/careers/` | The About and Careers sections. Openings go in `careers/roles.ts` |
| `src/sections/shared/` | Sections the inner pages share: the questions (`Faq.tsx`) and the two linked tiles to the other pages (`Others.tsx`) |
| `src/mocks/` | The product screens drawn in HTML (hardware panels, calendar, assessment app) |
| `src/mocks/platform/` | The interactive session (`StationExplorer.tsx`) on Home and Platform, the five module screens and the role cards. `labDay.ts` holds the sample data |
| `src/components/ui/` | shadcn components (button, input, label, select, textarea) |
| `src/page.css`, `src/home.css` | Shared styles and home page styles, respectively |
| `src/opener.css` | The dark first screen Home, Hardware, Academy and About share: the picture on the right, the headline beside it. The header's light-on-dark state over it is in `page.css`; a section opts in with `data-nav-tone="dark"` |
| `presentation/1/index.html`, `src/presentation/` | The slide deck at `/presentation/1` (see [The presentation](#the-presentation)) |
| `shop/`, `src/pages/ShopPage.tsx`, `src/pages/KitPage.tsx`, `src/pages/shop.css`, `src/shop/` | The shop and each kit's own page: their heads, the pages and their styles, the catalogue (`products.ts`), each kit's specifications and box contents (`so101.ts`, `omx.ts`) and the card each product gets (see [The shop](#the-shop)) |
| `src/share/` | The share images: what each page's says and shows (`cards.ts`), how they look (`ShareCard.tsx`), and what draws them (`render.tsx`), with a font it needs for the ₹ (see [Share images](#share-images)) |
| `src/entry-server.tsx` | Renders each page to HTML for the prerender, and passes it the share images |
| `scripts/prerender.mjs` | Writes the prerendered pages into `dist/`, each article with its own head, and every page's share image and its tags |
| `scripts/share.ts` | Shows the share images at `/share/` in `pnpm dev` |
| `public/assets/` | The design kit: layout, type, motion, UI fragments, diagrams, moments, scenes. Loaded as plain files, never bundled. Do not edit |
| `public/brand/` | The Prokits logo and mark, in ink and paper |
| `public/media/` | The hero film and posters, equipment (`hw-*`), programmes (`ac-*`), software (`pf-*`), linked tiles (`tile-*`), article covers (`articles/`), the shop's product photographs (`shop/`) and two pictures only the share images use (`share/`). Photographs are WebP; only the article covers keep a JPEG, for their share images and JSON-LD. Home reuses the equipment and programme photos |
| `scripts/build-reel.py` | Cuts the hero film from its source clips |
| `scripts/optimise-media.sh` | Turns new photographs into WebP at the sizes the pages ask for, and encodes the film's AV1 versions |
| `CREDITS.md` | The stock clips and the stock photographs, their authors, what was changed in each, and the licence |
| `Logo/` | The logo files as supplied |
| `.taste-skill/` | The design plans (`plan.md` for the home page, `plan-pages.md` for the other three), the copy sheets (`copy.md`, `copy-pages.md`, and `copy-about.md`, `copy-careers.md` and `copy-legal.md` for the company pages), the articles' plan (`plan-articles.md`) and the checker results |

## Articles

An article is `content/articles/<slug>/index.mdx`: front matter, then Markdown with two components, `<Figure>` and `<Callout>`, that need no import. `content/articles/README.md` lists the fields, the tags, the cover sizes and what the build checks. `pnpm dev` shows drafts and updates an article as it is saved; `pnpm build` leaves drafts out and stops on an article with a missing field, an unknown tag or a cover that is not in `public/`.

The code in an article is coloured at build time (Shiki, with the site's own theme in `scripts/articles/rehype.ts`) and its maths is set as MathML (KaTeX), so neither ships a highlighter or a maths library to the browser. The index carries the articles' titles and covers but none of their bodies, and each article's page loads only its own.

## Changing the copy

Edit the section components in `src/sections/` and the closing invitations in `src/pages/`. Check the corresponding HTML title and description when changing a page's offer. The site uses Indian English. The project examples describe teaching ideas, not specifications or guaranteed outcomes.

## The hero film

The film behind the headline is seven clips of 2.8 seconds, one for each subject area, in a 19.6 second loop. It plays muted, pauses when the hero is off screen or when the visitor presses pause, and stays on its poster for visitors who ask for reduced motion or browse without scripts. The bars at its foot are its index: one for each clip, filled as the clip plays, with the current subject named beside them. A click on a bar plays that subject from its first frame. `src/sections/HeroReel.tsx` holds the playback, `src/sections/Hero.tsx` the markup and `src/opener.css` the layout.

The film fills the whole first screen, with the header, the words and the index on it. Wide screens play the whole 16:9 frame (`hero-reel.mp4`, its AV1 copy and its poster). Upright phones and tablets play a 3:4 cut (`hero-reel-tall.mp4`, likewise), cropped around each clip's subject. `TALL` in `src/sections/HeroReel.tsx` holds the media query that picks between them.

The text is white, so the film has to stay dark enough behind it. Two things see to that: one even tint over the picture (`src/opener.css`) and each clip's own exposure (`gamma` and `white` in `scripts/build-reel.py`). After a change to either, check that the menu, the paragraph and the subject's name still have a contrast of 4.5:1 on every clip.

The clips are stock footage from Pexels (`CREDITS.md`). Replace the wide and tall MP4s in `public/media/`, each with a JPEG poster of its first frame (`hero-reel.jpg`, `hero-reel-tall.jpg`), or re-cut them with the first command, which writes both. Then run the second command. It encodes the AV1 versions and turns the posters into WebP. It needs FFmpeg with `libsvtav1` and cwebp.

```sh
python3 scripts/build-reel.py path/to/sources   # the sources named <id>.mp4, as listed in the script
sh scripts/optimise-media.sh
```

The browser uses AV1 when supported and falls back to the original MP4. An AV1 file is only re-encoded when it is older than its MP4; delete it to force a new one. If the clip length changes, update `SEGMENT` in `HeroReel.tsx`. The names in the index follow `TAGS` in `src/articles/meta.ts`, which also determines the order of the subjects, examples and diagrams.

## Photographs

The pages load WebP. To replace a photograph, save the new one as a JPEG or PNG in `public/media/` under the same name (`hw-hero.jpg` replaces `hw-hero.webp`) and run `sh scripts/optimise-media.sh`. It writes the full-size WebP and the smaller copies the pages ask for, then deletes the JPEG or PNG, so keep the original somewhere else. A new photograph also needs its widths in `sizes()` in the script and a `srcSet` in its component. Article covers are the exception: their JPEG stays, because the article names it (`content/articles/README.md`).

## Share images

Each page has its own share image, the picture a chat app or social network shows beside a link to it. The build draws them as 1200 by 630 JPEGs with Takumi, which needs no browser. The path follows the page's: `/shop/so101/` has `/share/shop/so101.jpg`, and Home has `/share/home.jpg`. `scripts/prerender.mjs` writes the tags that name the image, so the HTML heads must not have an `og:image` of their own.

- **See them:** run `pnpm dev` and open [localhost:5173/share/](http://localhost:5173/share/). It shows every card with its alt text. After an edit, refresh the page.
- **Change what a card says or shows:** `src/share/cards.ts`. Each page has a headline and, if it needs them, a second line and a picture. Kits take their names, prices and pictures from `src/shop/products.ts`, the legal pages their titles from `src/legal/`, and articles everything from their front matter.
- **Move or replace a picture:** `x`, `y` and `width` in `cards.ts` place it on the card, in pixels, and it may run past the edges. Keep its subject on the right, since the logo and the headline are on the left. If the headline is hard to read over a bright photograph, lower its `brightness`.
- **Change how they all look:** `src/share/ShareCard.tsx`: the red lamp from the left, the white one from the right, the studio wall, the logo and the type. It is drawn by Takumi, not a browser, so it uses inline styles only.
- **Update the Platform's picture:** `public/media/share/platform-window.webp` is a screenshot, so it doesn't follow the software. When the session window at the top of `/platform/` changes, take it again at twice the size, crop it to the window (2560 by 1020) and save it as WebP under the same name.
- **Add one for a new page:** add the page's address to `StaticRoute` in `src/site.ts`. `pnpm build` then stops until `cards.ts` has a card for it. A new article needs nothing, but look at its card once.

The build also stops if a picture is missing, or if a headline has a character the fonts don't have.

Apps keep the preview of an address they have seen. The image's address ends in a code made from the file (`?v=5f5ca2ce`), so a changed card gets a new address. A link that was already shared can still show the old card until the app reads the page again.

## The shop

`/shop/` lists two products, the SO101 Arm Kit and the OMX Arm Kit (what ROBOTIS sells as the OMX-AI), one card each, with the lowest price ("From ₹48,000"). A card opens the kit's own page, `/shop/so101/` or `/shop/omx/`, the only place that offers the two variants, Assembled and Unassembled. That page also has the specifications and what is in the box. There is no cart, checkout or stock count: "Enquire" opens the demo form on Home with the chosen variant written into the message (`?item=<id>`, read by `src/sections/Demo.tsx`).

- **Change a price, a name or a line:** `src/shop/products.ts`. Prices are in rupees, GST included. A variant with no `price` says "Ask for Price", and its enquiry asks for one. The SO101's prices are also in the descriptions in `shop/index.html` and `shop/so101/index.html`, so change them there too. The share images follow by themselves, but the shop's shows part of each picture (`clip` in `src/share/cards.ts`), so check it at `/share/` when an Assembled picture changes.
- **Change the specifications or the box contents:** `src/shop/so101.ts` and `src/shop/omx.ts`, which also say where each figure came from.
- **Pictures:** 4:3, cut out on a transparent ground with their own margin (1200 x 900 PNG). Save one as `public/media/shop/<variant id>.png` and run `sh scripts/optimise-media.sh`. A photograph with its own background also works if it fills the 4:3 frame. Update the variant's `alt` to match.
- **Add a kit:** add a product to `src/shop/products.ts`, a facts file beside `omx.ts` and its pictures. Then give it a page as `/shop/omx/` has one: `shop/omx/index.html`, `src/entries/shop-omx.tsx`, and a line each in `vite.config.ts`, `src/entry-server.tsx`, `scripts/prerender.mjs`, `src/share/cards.ts` and the `StaticRoute` type in `src/site.ts`. A variant's `id` must not end in a hyphen and a number: the image script reads that as a smaller copy.

**Before launch, replace the pictures** with photographs of the kits Prokits ships. The SO101's present Unassembled one is under CC BY 4.0, which requires a visible credit wherever it is published, and the site prints none. When a product's pictures are Prokits' own, delete its `standIn` in `src/shop/products.ts`: that removes the note under them, and the reminder the build prints.

## The presentation

`/presentation/1` is a slide deck for demo calls: 21 slides (19, then two appendix slides), rendered in the browser only (it is not prerendered; the prerender only adds its share image's tags). Its head is `presentation/1/index.html` and its entry is `src/entries/presentation-1.tsx`.

- **The slides** are in `src/presentation/decks/one/slides.tsx`, one object a slide, in order. To change a word, change it there. Each slide has a title (used in its screen-reader label and the overview), a ground (`paper`, `surface` or `dark`), the mono label at its top left, the source line for any figure it cites, and its copy set in a template. A long source line wraps to two lines and the slide's body gives up the room.
- **The sources** on slide 20 come from `SOURCES` at the top of `slides.tsx`, one row a figure. The slide splits them into two columns of six and holds fourteen rows at most.
- **The photo credits** on slide 21 come from `PHOTOS`, just below, one row a photograph, each linked to its page on Wikimedia Commons. The licences ask for this credit wherever the deck is shown, so the slide stays in every copy and PDF. A new photograph needs a row there and in `CREDITS.md`.
- **The speaker notes** are each slide's `notes`, one paragraph an entry. They only appear in the presenter view.
- **The photographs** are listed in `src/presentation/decks/one/images.ts`. Change a `src` there and every slide, thumbnail and presenter view follows. The photographs of people are open-licence stand-ins from Wikimedia Commons, in `public/media/deck/`, cropped so that no face can be recognised; the hardware ones are the site's own. Replace them with photographs of real sessions when there are some.
- **The engine** is in `src/presentation/`: the stage, keys, overview, presenter view, templates, charts and `deck.css`. A second deck is a new folder under `decks/`, a new entry and HTML file like deck 1's, one more `input` in `vite.config.ts`, a card in `src/share/cards.ts` and its address in the presentations' list in `scripts/prerender.mjs`.

**Keys.** Next is → ↓ Space Page Down or Enter. Previous is ← ↑ Page Up or Shift Space. Home and End go to the first and last slides. Type a number and press Enter to jump to that slide. G or Esc opens the overview. P opens the presenter view in a new window: the current slide with the next one under it on the left, the notes down the right (they scroll if they run long), and a clock and a timer in the bar at the bottom. The two windows stay on the same slide, and either can drive. F is fullscreen and ? lists the keys. Clickers send Page Up and Page Down. On a touch screen, swipe left or right. On a phone held upright the deck becomes a page that scrolls.

**PDF.** Open the deck in Chrome, press Cmd+P, choose Save as PDF and turn on Background graphics. Every slide prints as one 1920 by 1080 page.

**Visibility.** The deck is unlisted, not protected. Nothing on the site links to it, and it asks search engines not to index it (`noindex, nofollow`). Anyone who has the address can still open it.

## Before it goes live

Set these **public** values in the host's build environment or `.env.local`, then run `pnpm build` again. Do not put secrets in `VITE_` variables.

- `VITE_SITE_URL`: only if the site moves. Canonical links, `og:url` and the share images' addresses use `https://www.prokits.in` (`SITE_ORIGIN` in `src/site.ts`) unless this names another origin, including HTTPS, without a path. Set it to a test deployment's own origin to try that deployment's share images.
- `VITE_DEMO_ENDPOINT`: a root-relative path or HTTPS URL accepting a multipart POST. Takes precedence over email. Fields: `name`, `email`, `institution`, `role`, `interest`, `message`. Return a 2xx response only after accepting the request. A cross-origin endpoint must allow the site's origin. The static site does not provide a booking service.
- `VITE_CONTACT_GENERAL`, `VITE_CONTACT_PRIVACY`, `VITE_CONTACT_CAREERS`: the addresses Careers and the legal pages print. Without them they show `prokits.example` addresses, which cannot receive mail.
- `VITE_DEMO_EMAIL`: alternative to an endpoint. The visitor must send the draft in their own mail app. Without either setting the form uses `hello@prokits.example`, which cannot receive mail.

The company facts in `src/company.ts` (the legal name, registered office, courts and a named Grievance Officer) and the Privacy Policy and Terms of Service, which need a lawyer's review, are listed in [The company pages](company-pages.md), with the facts on About and Careers to confirm.

Check delivery with the chosen provider before promotion. The calculator passes only class size and group size in the URL. Its station estimate assumes one group per station, all groups working at once. Visitors can edit the proposed message before sending.

The OMX kit has no prices yet. The shop's pictures are stand-ins, and one can't be published without a credit: see [The shop](#the-shop).

The footage, photos and article covers are stock stand-ins. Replace them with the company's own material, and refresh the smaller sizes and alt text. The share images use the same files: check them at `/share/` afterwards, and update their alt text in `src/share/cards.ts`. [Media credits](../CREDITS.md) lists the source of each image. Confirm the illustrated exercises, hardware capabilities, lab statuses and assessment workflow with the product team. The interface and coursework use sample data, not a live integration.
