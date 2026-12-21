// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

/**
 * Pages that exist only while running `npm run dev` and are never published.
 * @type {import("astro").AstroIntegration}
 */
const devOnlyPages = {
  name: "dev-only-pages",
  hooks: {
    "astro:config:setup": ({ command, injectRoute }) => {
      if (command !== "dev") return;
      injectRoute({
        pattern: "/moss/editor",
        entrypoint: "./src/dev-pages/moss-editor.astro",
      });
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
