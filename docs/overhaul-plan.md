# sushimus.github.io â€” Overhaul Plan

_Drafted 2026-12-21 from a grilling session._

## Status (2026-12-21)

| Phase                      | State                                                                                                                                                                                                                         |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0 Safety net               | âœ… Mirror backup at `C:\Users\sushi\Backups\Sushimus.github.io\repo-mirror.git`; live reference screenshots taken                                                                                                            |
| 1 Clean house              | âœ… Email removed from live site; Brew's Instagram footage kept in `src/assets/photos/brew/instagram/` (never published) with a copy in `C:\Users\sushi\Backups\Sushimus.github.io\brew-instagram`; dependabot branch deleted |
| 2â€“5 Rebuild + automation | âœ… Done on the `overhaul` branch                                                                                                                                                                                             |
| 6 Visual parity            | â³ Awaiting owner sign-off                                                                                                                                                                                                    |
| 7 Cutover                  | â³ Needs owner: Settings â†’ Pages â†’ Source = "GitHub Actions", then merge                                                                                                                                                  |
| 8 History rewrite          | â³ Needs owner OK on the file list                                                                                                                                                                                            |
| 9 Docs                     | âœ… `README.md`, `CLAUDE.md`                                                                                                                                                                                                  |

**Changes from the plan made during the build:**

- Both photo columns mix cat and personal photos, matching how the old site actually behaved
  (the plan wrongly said cats left / personal right).
- Brew and the sliding photos use small plain scripts instead of React; React is only used for
  the Moss game/editor and the Cobblemon tool.
- Buggos 2 has no wide capsule image on Steam, so its card keeps the cropped-cover fallback on phones.
- The header title now shows on all screens (the old site hid it on any screen 16:9 or narrower).
- Landscape vs portrait background art is chosen by orientation instead of "wider than 16:9".

## Goal

Rebuild how the site works so it is orderly, modern and easy for Claude-assisted edits. Keep how it **looks**: day/night pixel backgrounds, translucent panels, outlined text, sliding photo columns. Delete everything else and redo it properly.

## Decisions (settled)

| Topic                  | Decision                                                                                                                             |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Purpose                | Portfolio for jobs. Updated every few months.                                                                                        |
| Who edits              | Mostly Claude, so the setup must be conventional and well documented.                                                                |
| Framework              | **Astro**: real static pages. The interactive tools are React "islands" inside it.                                                   |
| Hosting                | GitHub Pages on `sushimus.github.io`. No custom domain for now.                                                                      |
| Publishing             | **GitHub Action builds and deploys on every push to `master`.** No `gh-pages` branch, no Windows-only script.                        |
| Home / projects        | Cards work as they do now (Praise Dead, Buggos, Buggos 2 â†’ Steam). Each project's text becomes one data file.                      |
| Sections kept          | Brew (cats), Of Moss and Bones (game), Cobblemon quest exporter.                                                                     |
| Navigation             | Side pages stay **hidden**: reachable by URL, not linked from home.                                                                  |
| Moss encounter editor  | **Dev-only.** Available when running locally, never published.                                                                       |
| Old URLs               | Clean URLs (`/brew`, `/moss`, `/cobblemon`), plus an explicit list of old aliases that redirect. Anything else gets a real 404 page. |
| Contact                | **No email and no socials** on the site for now. Email comes back later.                                                             |
| Personal photos        | Keep them in the sliding columns.                                                                                                    |
| Buggcraft / Slimecraft | Left out for now. The assets stay in the repo for later.                                                                             |
| Visual fidelity        | Same look with small polish: consistent spacing, and the Cobblemon page gets the site styling.                                       |
| Repo size              | Move the Instagram footage out of the repo and **rewrite git history** to drop old big files.                                        |
| Email in history       | Only removed from the live site. Old commits are not scrubbed.                                                                       |
| Rollout                | Build on an `overhaul` branch, compare screenshots, then swap over in one go.                                                        |

## Defaults I chose (tell me if any are wrong)

- **Random tab-title slogans stay.** They're part of the personality.
- **The Instagram footage moves to** `C:\Users\sushi\Backups\Sushimus.github.io\brew-instagram\`, outside the repo.
- **The Steam capsule images become local copies** instead of hotlinks, so the cards can't break if Steam changes its URLs.
- **Photos are optimized at build time** (resized and converted to WebP). The originals stay in the repo; visitors download much less.
- **Unused files are deleted**: `index.css`, `Maker.ttf`, `VT323-Regular.ttf`, `vite.svg`, `react.svg`, `brew_4_panel.jpg`, `the_many_faces_of_brew.png`. The `.aseprite` source files are kept.
- **The stale dependabot branch is deleted.**

---

## Target structure

```
Sushimus.github.io/
â”œâ”€ .github/workflows/deploy.yml   # check â†’ build â†’ deploy to Pages
â”œâ”€ CLAUDE.md                      # conventions + "how to add X" recipes
â”œâ”€ README.md                      # what this is, how to run it
â”œâ”€ astro.config.mjs               # site URL, redirects, React integration
â”œâ”€ public/                        # served as-is: favicon
â”œâ”€ src/
â”‚  â”œâ”€ layouts/BaseLayout.astro    # <head>, slogan title, theme script, header
â”‚  â”œâ”€ components/
â”‚  â”‚  â”œâ”€ SiteHeader.astro
â”‚  â”‚  â”œâ”€ Panel.astro              # the layered translucent text block
â”‚  â”‚  â”œâ”€ ProjectCard.astro
â”‚  â”‚  â””â”€ SlidingPhotos.astro      # CSS-animated photo columns
â”‚  â”œâ”€ islands/                    # React, only where interactivity is needed
â”‚  â”‚  â”œâ”€ BrewWall.tsx
â”‚  â”‚  â”œâ”€ moss/Game.tsx
â”‚  â”‚  â”œâ”€ moss/Editor.tsx          # dev-only
â”‚  â”‚  â””â”€ cobblemon/Exporter.tsx (+ quest-generation modules)
â”‚  â”œâ”€ content/                    # all editable content lives here
â”‚  â”‚  â”œâ”€ projects/*.md            # one file per project card
â”‚  â”‚  â”œâ”€ about.md
â”‚  â”‚  â”œâ”€ slogans.json
â”‚  â”‚  â””â”€ moss/encounters/*.json, moss/ascii/*.txt
â”‚  â”œâ”€ assets/                     # images/fonts processed at build
â”‚  â”‚  â”œâ”€ theme/                   # backgrounds, border, buttons (day/night)
â”‚  â”‚  â”œâ”€ photos/brew/  photos/me/
â”‚  â”‚  â”œâ”€ projects/                # card images
â”‚  â”‚  â””â”€ fonts/comfortaa.ttf
â”‚  â”œâ”€ styles/
â”‚  â”‚  â”œâ”€ tokens.css               # colors, spacing, fonts as CSS variables
â”‚  â”‚  â”œâ”€ theme.css                # day/night via [data-time], weekday via [data-day]
â”‚  â”‚  â””â”€ global.css
â”‚  â””â”€ pages/
â”‚     â”œâ”€ index.astro              # home / portfolio
â”‚     â”œâ”€ brew.astro
â”‚     â”œâ”€ moss/index.astro
â”‚     â”œâ”€ moss/editor.astro        # only generated in dev
â”‚     â”œâ”€ cobblemon.astro
â”‚     â””â”€ 404.astro
â””â”€ docs/overhaul-plan.md          # this file
```

**Rule of thumb:** _content_ lives in `src/content`, _look_ lives in `src/styles`, _structure_ lives in `src/components` and `src/layouts`. Adding a project means adding one Markdown file and one image.

---

## Phases

### Phase 0 â€” Safety net

1. Make a full mirror backup of the repo (`git clone --mirror`) in `C:\Users\sushi\Backups\`. This is the undo button for everything below, especially the history rewrite.
2. Take reference screenshots of the **live** site: home, brew, moss and cobblemon, each at desktop and mobile, day and night. These are the visual target.

### Phase 1 â€” Clean house (on `master`, small and safe)

1. Move `src/assets/brew/todo/` (37 MB) to the backup folder and remove it from the repo.
2. Remove the email `mailto` button from the live site right away. Use a quick patch plus the existing deploy, so this doesn't wait for the rebuild.
3. Delete the stale dependabot branch.

### Phase 2 â€” Scaffold (branch `overhaul`)

1. Create a fresh Astro + TypeScript project with the React integration. Set `site: "https://sushimus.github.io"` in the config.
2. Add Prettier, ESLint and `astro check`, with a single `npm run check` script that runs all three.
3. Add `.gitattributes` so line endings are consistent. Write every path in the code with exact case, because the current `brew.css` vs `Brew.css` mismatch would break the build on Linux CI.

### Phase 3 â€” Port the look (design system)

1. **Tokens**: move every color, radius, outline and spacing value into `tokens.css`. That covers the dusty pink `rgba(205,145,142,â€¦)`, the lavender `rgba(142,145,205,â€¦)`, the outline `#190f12`, the title `#e4d1d0`, and the Moss palette (moss green, bone white, dirt).
2. **Day/night and weekday theme**: today, JavaScript writes styles onto `<body>`. Replace that with a tiny inline script in `<head>` that sets `data-day="tue"` and `data-time="night"` on `<html>` _before the first paint_, so there's no flash. CSS picks the background, border and button sprites from those attributes. Add a `?time=night&day=sat` override so every combination can be tested and screenshotted on demand.
3. **Font**: self-host Comfortaa under its real name, instead of being registered as "Maker".
4. **Components**: `Panel` (heading strip, body, list) replaces `TextBlock` and the duplicated styles in the editor's CSS module. `SiteHeader` shows "sushimus" and the subtitle, with no contact buttons.
5. **Sliding photos**: rebuild them as pure CSS animation from the photo folders. Photos are picked at build time and optimized. Keep the cat column falling on the left and the personal column rising on the right.
6. Remove all inline `style={{}}` blocks.

### Phase 4 â€” Pages

1. **Home**: the About text comes from `about.md` and the cards from `content/projects/*.md`. Each project file has a title, blurb, Steam URL, image and order. The cards look and behave like today.
2. **Brew**: the polaroid pop-up wall becomes a small React island fed by the optimized photos.
3. **Of Moss and Bones**: the game becomes a React island. Encounters and ASCII art become a validated content collection, so a typo in an encounter JSON fails the build instead of breaking the game. Fold the `ErrorCodeTwine` and `Test` encounters into dev-only data if they are test content.
4. **Moss editor**: generated only in dev (`npm run dev`), never in the production build. The `testTree` stub and the "Future Tools Here" placeholder are kept as clearly marked TODOs, not shipped.
5. **Cobblemon exporter**: a React island. Replace the module-level `export var` flags with proper component state, and give the page the site look (panels, header).
6. **404**: a real styled page with a working "go home" link. The current one sends visitors to `/brew`.
7. **Redirects** in `astro.config.mjs`. Proposed list: `/cat` and `/brew.html` â†’ `/brew`; `/quests`, `/quest` and `/ftb` â†’ `/cobblemon`; `/bones` and `/of-moss-and-bones` â†’ `/moss`.

### Phase 5 â€” Automation

1. Add `.github/workflows/deploy.yml`:
   - On a pull request or a push to `overhaul`: run `npm ci`, `npm run check` and `npm run build`. Nothing is deployed.
   - On a push to `master`: run the same steps, then deploy with the official `actions/deploy-pages`. A failing check means nothing goes live.
2. Remove `gh-pages`, `file-saver` (if it can be replaced natively) and the old deploy scripts.

### Phase 6 â€” Visual parity check

1. Run the new site locally. Screenshot the same pages Ã— desktop/mobile Ã— day/night (using the `?time=` override) and compare them against the Phase 0 references.
2. Fix differences until only the intended polish remains. Show you the side-by-sides for sign-off.
3. Delete all screenshot captures once you've seen them.

### Phase 7 â€” Cutover

1. In the repo's GitHub settings, set **Pages â†’ Source** to "GitHub Actions". I can do this with `gh`, with your OK.
2. Merge `overhaul` into `master`. The Action deploys it.
3. Check the live site: all pages, the redirects and the 404.
4. Delete the `gh-pages` branch.

### Phase 8 â€” History rewrite (after the new site is live and stable)

1. Use the mirror backup from Phase 0 as the restore point.
2. Run `git filter-repo` to drop: `axed/`, the old site's media (rex videos and photos, `brew.gif`, `Start.mp3`, â€¦), and `.vs/`. **Never** drop Brew's Instagram footage (`src/assets/photos/brew/instagram/`, formerly `src/assets/brew/todo/`) or any other Brew photo or video, even though they are large and unused by the site. Show you the list before running it.
3. Force-push `master`. Old commit IDs change, and any other clone (for example on another computer) must be re-cloned.
4. Expected result: the repo drops from about 290 MB to a few MB.
5. Check the address on your commits (`git log --format='%ae'`) and tell you what it exposes. Old file contents are not scrubbed, as you decided.

### Phase 9 â€” Documentation

1. **`README.md`**: what the site is, `npm install`, `npm run dev` and how deploy works.
2. **`CLAUDE.md`**: the folder conventions above, plus short recipes for:
   - adding a project card
   - adding photos
   - adding a Moss encounter
   - bringing back email or socials
   - adding Buggcraft or Slimecraft
   - adding a custom domain

   It also records the rule "never publish anything from `src/assets/**/todo`", and the hidden-pages decision so a future session doesn't "helpfully" link them.

---

## Later (explicitly out of scope now)

- Bring the email back. Consider a contact form or an obfuscated address instead of a plain `mailto`, to limit scraping.
- Social links.
- Buggcraft and Slimecraft project cards (the assets are already in the repo).
- A custom domain.
- Finish the Moss editor tools (`testTree`, "Future Tools").

## Risks

- **History rewrite** is the only step that can't be casually undone. It's last, gated on your OK, and backed up by the mirror clone.
- **Visual drift**: Phase 6 screenshot comparison is the guard against it.
- **Old links shared elsewhere**: covered by the redirect list. Tell me any other URLs you've shared.
