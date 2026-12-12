# Prokits

Prokits supplies hardware, teaching programmes and software for college robotics and AI labs. The site uses React, TypeScript, Vite and Tailwind CSS.

![Prokits homepage showing two people assembling a robot in a lab](docs/homepage.jpg)

## Run locally

```sh
pnpm install
pnpm dev
```

Open [localhost:5173](http://localhost:5173). Run `pnpm build` to generate the static site in `dist/` and `pnpm preview` to serve it locally.

Before deploying, set `VITE_SITE_URL` and either `VITE_DEMO_ENDPOINT` or `VITE_DEMO_EMAIL` in the build environment. The default demo address is a placeholder and cannot receive requests. See the [launch checklist](docs/maintenance.md#before-it-goes-live).

## Writing an article

Articles are MDX files, one folder each: `content/articles/<slug>/index.mdx`, published at `/articles/<slug>/` and listed at `/articles/`. Add a folder, write the front matter and the body, and run `pnpm dev` to see it at [localhost:5173/articles/](http://localhost:5173/articles/); the page updates as you save. [`content/articles/README.md`](content/articles/README.md) has the rules: the front matter, the cover, figures, callouts, code and maths.

[Maintenance guide](docs/maintenance.md) · [Launch checklist](docs/maintenance.md#before-it-goes-live) · [Media credits](CREDITS.md)
