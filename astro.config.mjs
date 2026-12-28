// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import { pathToFileURL } from "node:url";
import { brewCropperMiddleware } from "./src/dev-pages/brew-cropper-server.ts";

/**
 * Pages that exist only while running `npm run dev` and are never published.
 * @type {import("astro").AstroIntegration}
 */
const devOnlyPages = {
  name: "dev-only-pages",
  hooks: {
    "astro:config:setup": ({ command, injectRoute, updateConfig }) => {
      if (command !== "dev") return;
      // Saving a crop must not reload every open page (it would throw you back to the first
      // photo), so the dev server ignores the cropper's own files. Restart dev to see them on /brew.
      updateConfig({ vite: { server: { watch: { ignored: ["**/src/assets/photos/brew/ig-*.jpg"] } } } });
      injectRoute({
        pattern: "/moss/editor",
        entrypoint: "./src/dev-pages/moss-editor.astro",
      });
      injectRoute({
        pattern: "/brew/cropper",
        entrypoint: "./src/dev-pages/brew-cropper.astro",
      });
      injectRoute({
        pattern: "/cat-game",
        entrypoint: "./src/dev-pages/cat-game/index.astro",
      });
      injectRoute({
        pattern: "/cat-game/worlds",
        entrypoint: "./src/dev-pages/cat-game/worlds/index.astro",
      });
      injectRoute({
        pattern: "/cat-game/sounds",
        entrypoint: "./src/dev-pages/cat-game/sound-looks/index.astro",
      });
      injectRoute({
        pattern: "/cat-game/styles",
        entrypoint: "./src/dev-pages/cat-game-styles/index.astro",
      });
    },
    // Runs only under `npm run dev`: the local helper that saves Brew cropper crops.
    "astro:server:setup": ({ server }) => {
      server.middlewares.use(brewCropperMiddleware(pathToFileURL(server.config.root + "/")));
    },
  },
};

export default defineConfig({
  site: "https://sushimus.github.io",
  integrations: [react(), devOnlyPages],
  // Old links that people may have saved. Anything not listed gets the 404 page.
  redirects: {
    "/cat": "/brew",
    "/cats": "/brew",
    "/quest": "/cobblemon",
    "/quests": "/cobblemon",
    "/ftb": "/cobblemon",
    "/bone": "/moss",
    "/bones": "/moss",
    "/of-moss-and-bones": "/moss",
  },
});
