/** One Of Moss and Bones encounter. The schema lives in src/content.config.ts. */
export type Encounter = {
  id: string;
  header: string;
  /** Name of an ASCII art file (without .txt), or "" for none. */
  asciiUrl: string;
  /** Markdown. */
  content: string;
  /** Text shown on the button that leads to this encounter. */
  dialoguePreview: string;
  /** Items the player must hold to pick this encounter. */
  requirements: string[];
  options: { id: string }[];
};

export type EncounterMap = Record<string, Encounter>;
/** ASCII art text, keyed by file name without .txt. */
export type AsciiMap = Record<string, string>;

/** Encounter the game starts on. */
export const START_ID = "Start";
/** Encounter shown when an id cannot be found. */
export const FALLBACK_ID = "ErrorCodeTwine";
