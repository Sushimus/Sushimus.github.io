# CLAUDE.md — working on sushimus.github.io

The owner is not a web developer and relies on Claude for edits. Keep the setup conventional,
keep changes small and explained in plain language, and run `npm run check` and `npm run build`
before saying something is done. Verify visual changes in the browser preview (`dev` in
`.claude/launch.json`, port 4321).

## Ground rules (decisions the owner made — do not undo without asking)

- **The look is sacred.** Day/night pixel backgrounds, translucent panels, outlined text,
  sliding photo columns. Change colors/sizes only in `src/styles/tokens.css`.
- **Hidden pages stay hidden.** `/brew`, `/moss`, `/cobblemon` are reachable by URL only.
  Do not link them from the home page or header. They carry `noindex` (`hidden` prop on BaseLayout).
- **No email or social links on the site** for now. The owner will ask when they want them back.
- **The Moss editor and the Brew cropper are dev-only.** They are injected by the `dev-only-pages`
  integration in `astro.config.mjs` (pages plus the cropper's local save helper) and must never be
  published.
- **Never publish anything from a `todo/` or `archive/` folder.** `src/assets/archive/` holds
  Buggcraft/Slimecraft art that is intentionally unused for now.
- **Everything of Brew (the owner's cat) is precious.** `src/assets/photos/brew/instagram/`
  (Instagram videos/images) and `src/assets/photos/brew/archive/` (older photos and brew.gif)
  are kept in the repo on purpose. Never delete, move out, compress, or strip any Brew file from
  git history, and never publish these subfolders: the photo globs in `src/lib/photos.ts`
  (top-level files only) skip them. Copies live in
  `C:\Users\sushi\Backups\Sushimus.github.io\brew-instagram\` and `...\brew-archive\`.
  The one big backup is `...\brew-and-marble\`: just two folders, `originals\` (Brew & Marble
  and Instagram) and `crops\` (all crops). Add no more subfolders. Copy new crops there too. Never put
  the Brew & Marble originals in this public repo: most contain GPS locations (the crops don't).
  Crops made with the Brew cropper (`brew/ig-<id>-<n>.jpg` from the Instagram files,
  `brew/bm-<id>-<n>.jpg` from the Brew & Marble folder) are copies and are meant to be published.
- **No other big media in git.** Videos and other files over ~5 MB stay out of the repo (history was
  cleaned once already). Keep backups outside the repo.
- Publishing = pushing to `master` (GitHub Actions deploys). Commit/push only when the owner asks.

## Conventions

- Content (text, data) → `src/content/`. Look → `src/styles/` and component `<style>` blocks.
  Structure → `src/components/`, `src/layouts/`. One page file per URL in `src/pages/`.
- Use plain Astro components and small `<script>` tags by default. Use a React island
  (`src/islands/`, `client:load`) only for genuinely stateful tools.
- The `.panel` and `.button` classes in `global.css` are the shared building blocks; reuse them
  (including inside React islands) instead of writing new panel styles.
- No inline `style=""` except for per-instance values (e.g. random positions).
- File and folder names: lowercase, hyphenated (`buggos-2-cover.jpg`). Import paths must match case
  exactly (the build server is Linux).
- Formatting is Prettier's; run `npm run format` rather than hand-formatting.

## Recipes

### Add or edit a project card (home page)

1. Put the art in `src/assets/projects/`: `<slug>-cover.jpg` (tall, ~600×900) and optionally
   `<slug>-capsule.jpg` (wide, ~616×353, shown on phones; without it the cover is cropped).
2. Create `src/content/projects/<slug>.md` copying an existing one. Frontmatter: `title`, `order`
   (lower = higher on the page), `link`, `cover`, `capsule` (optional), `alt`. The body is Markdown;
   `### Heading` and `- bullets` get the strip styling automatically.

### Edit the About text

`src/content/about.md`.

### Add photos to the sliding columns / Brew page

Drop `.jpg/.png/.webp` files into `src/assets/photos/brew/` (cats) or `src/assets/photos/me/`.
**Never shrink photos for speed.** The build (`src/lib/photos.ts`) makes AVIF + WebP copies at
480px and 960px (never larger than the original) and each browser downloads only what it needs.
To keep the repo small, cap new photos at 2000px on the long edge (JPEG quality ~85) before
committing; that is the only resizing to do.

The Brew photos on the site (`0.jpg`…`221.jpg`, and the Instagram crops `ig-*.jpg`) are
AI-upscaled (Real-ESRGAN x4plus, saved at 1200px, Dec 2026) because the true originals were lost.
The versions they were made from (400px; 480px for the `ig-` crops) are the real photos: they live
in `src/assets/photos/brew/archive/pre-upscale-400px/` under the same names. Never delete them. To
drop a bad upscale, copy its original back over it.

`135.jpg`…`151.jpg` were replaced by sharper `bm-*` crops of the same photos (Dec 2026); the old
upscales are in `archive/replaced-dec-2026/`. New photos can repeat ones already on the site (some were
downloaded from it), so check for duplicates before publishing. A close-up and a wide shot of the same
photo are not duplicates when the owner made both on purpose.

### Crop photos/videos of Brew and Marble into the gallery

1. `npm run dev`, open `http://localhost:4321/brew/cropper`. It shows the photos in the owner's
   `Downloads\Brew & Marble` folder (`SOURCE_DIR` in `src/dev-pages/brew-cropper-server.ts`).
2. Pick a photo (or a video: pause it, click **Use this frame**), rotate if needed, place the square
   box, click **Save crop**. Each crop is saved as `src/assets/photos/brew/bm-<id>-<n>.jpg`, at most
   2000px; **Remove** deletes only those crop files, never the originals.
3. Restart `npm run dev` to see new crops on `/brew` (the dev server ignores them so saving doesn't
   reload the page). They are sharp already, so they need no AI upscaling. Commit and push to publish.

The Instagram folder is finished (owner, Dec 2026): the cropper no longer reads it. Its files and the
`ig-*` crops stay in the repo.

### Add an Of Moss and Bones encounter

1. `npm run dev`, open `http://localhost:4321/moss/editor`, fill it in, click **Download JSON**.
2. Save the file into `src/content/moss/encounters/`. The schema in `src/content.config.ts`
   rejects malformed files at build time.
3. ASCII art goes in `src/content/moss/ascii/<name>.txt`; reference it as `asciiUrl: "<name>"`.

### Add a tab-title slogan

`src/content/slogans.json`.

### Add a redirect for an old link

`redirects` in `astro.config.mjs`.

### Bring back the email / social buttons (only when asked)

The sprite sheet is `src/assets/theme/{day,night}/buttons.png` (3×3 icons: twitch, youtube,
instagram, bluesky, mail). Add buttons to `src/components/SiteHeader.astro`. Prefer a contact
form or an obfuscated address over a plain `mailto:` to limit scraping.

### Add Buggcraft / Slimecraft (only when asked)

Their screenshots and paintings are in `src/assets/archive/`. Move what's needed into
`src/assets/projects/` and add project files as above.

### Custom domain (only when asked)

Add `public/CNAME` containing the domain, update `site` in `astro.config.mjs`, and configure DNS
plus Settings → Pages → Custom domain on GitHub.

## Known loose ends

- Moss editor: "Test Tree" (walk every path from Start, report dead ends) and the right-hand
  "future tools" column are TODOs.
- Cobblemon exporter logs `0488 not in cobblemonLookupTable` (Cresselia missing from
  `master_national_dex.txt`). Pre-existing; output is otherwise fine.
