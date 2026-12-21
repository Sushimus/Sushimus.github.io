import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** One Markdown file per project card on the home page. */
const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Lower numbers show first. */
      order: z.number(),
      /** Where clicking the card image goes (e.g. the Steam page). */
      link: z.url().optional(),
      /** Tall cover art shown beside the text on wide screens. */
      cover: image(),
      /** Wide capsule art shown above the text on narrow screens. */
      capsule: image().optional(),
      /** Alt text describing the cover art. */
      alt: z.string(),
    }),
});

/** Of Moss and Bones: one JSON file per encounter. A typo here fails the build. */
const mossEncounters = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/moss/encounters" }),
  schema: z.object({
    id: z.string(),
    header: z.string(),
    /** Name of a file in src/content/moss/ascii (without .txt), or "" for none. */
    asciiUrl: z.string(),
    content: z.string(),
    dialoguePreview: z.string(),
    requirements: z.array(z.string()),
    options: z.array(z.object({ id: z.string() })),
  }),
});

export const collections = { projects, mossEncounters };
