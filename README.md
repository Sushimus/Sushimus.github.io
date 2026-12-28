# sushimus.github.io

Personal portfolio site, live at **https://sushimus.github.io**.

Built with [Astro](https://astro.build) (static pages) plus a few React "islands" for the interactive bits.
Hosted on GitHub Pages and published automatically.

## Run it locally

Needs [Node.js](https://nodejs.org) 22 or newer.

```sh
npm install      # once, or after dependencies change
npm run dev      # http://localhost:4321, reloads as you edit
npm run check    # type check, lint and formatting check (what CI runs)
npm run format   # auto-format everything
npm run build    # production build into dist/
```

## How publishing works

Every push runs `.github/workflows/deploy.yml`: install → `npm run check` → `npm run build`.
Pushes to `master` are then deployed to GitHub Pages. If a check fails, nothing is published.

## Pages

| URL            | What                                      | Linked from home? |
| -------------- | ----------------------------------------- | ----------------- |
| `/`            | Portfolio: About + project cards          | —                 |
| `/brew`        | Pop-up wall of cat photos                 | No (hidden)       |
| `/moss`        | _Of Moss and Bones_ text adventure        | No (hidden)       |
| `/cobblemon`   | Cobblemon → FTB Quests exporter           | No (hidden)       |
| `/moss/editor` | Encounter editor — **`npm run dev` only** | Never published   |

Old URLs (`/cat`, `/quests`, `/ftb`, `/bones`, …) redirect; see `redirects` in `astro.config.mjs`.

## Where things live

```
src/
  content/        ← words and data: projects/*.md, about.md, slogans.json, moss/
  assets/         ← images and fonts (optimized at build time)
  styles/         ← tokens.css (colors/sizes), theme.css (day/night), global.css
  layouts/        ← BaseLayout.astro (<head>, theme switch, random tab title)
  components/     ← SiteHeader, Panel, ProjectCard, SlidingPhotos
  islands/        ← React apps: moss/ (game + editor), cobblemon/ (exporter)
  pages/          ← one file per URL
  cat-game/       ← the game on the 404 page (its page file is pages/404.astro)
  dev-pages/      ← pages that only exist in `npm run dev`
```

See `CLAUDE.md` for step-by-step recipes (adding a project, photos, encounters, …).
