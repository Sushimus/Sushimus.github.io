/** Loads Of Moss and Bones data at build time for the game page and the dev-only editor. */
import { getCollection } from "astro:content";
import type { AsciiMap, EncounterMap } from "../islands/moss/types";

const asciiFiles = import.meta.glob<string>("../content/moss/ascii/*.txt", {
  eager: true,
  query: "?raw",
  import: "default",
});

export async function loadMossData(): Promise<{ encounters: EncounterMap; ascii: AsciiMap }> {
  const encounters: EncounterMap = {};
  for (const entry of await getCollection("mossEncounters")) {
    encounters[entry.data.id] = entry.data;
  }

  const ascii: AsciiMap = {};
  for (const [path, text] of Object.entries(asciiFiles)) {
    const name = path
      .split("/")
      .pop()!
      .replace(/\.txt$/, "");
    ascii[name] = text;
  }

  return { encounters, ascii };
}
