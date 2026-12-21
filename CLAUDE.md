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
  Crops made from the Instagram files with the Brew cropper (`brew/ig-<id>-<n>.jpg`) are copies and
  are meant to be published.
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

### Crop Instagram photos/videos of Brew into the gallery

1. `npm run dev`, open `http://localhost:4321/brew/cropper`.
2. Pick a photo (or a video: pause it, click **Use this frame**), rotate if needed, place the square
   box, click **Save crop**. Each crop is saved as `src/assets/photos/brew/ig-<id>-<n>.jpg`;
   **Remove** deletes only those crop files, never the Instagram originals.
3. Crops are at the source's resolution (≤480px for photos, ≤720px for video frames). Restart
   `npm run dev` to see new crops on `/brew` (the dev server ignores them so saving doesn't reload
   the page). To match the rest of the gallery, upscale new crops the same way and move the
   un-upscaled crops into `archive/pre-upscale-400px/`. Commit and push to publish.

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
