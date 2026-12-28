/** Saving in the browser, and short codes to carry a game somewhere else. */
import { FLAGS, ROOMS, type Flag, type Item, type Room, type Smell } from "./rules";

export interface Saved {
  flags: Flag[];
  room: Room;
  item?: Item;
  smell?: Smell;
  /** How often each line has been heard. */
  visits: Record<string, number>;
}

const KEY = "cat-game";

export function load(): Saved | undefined {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Saved | null;
    if (!saved || !Array.isArray(saved.flags) || !ROOMS.includes(saved.room)) return undefined;
    return saved;
  } catch {
    return undefined; // storage blocked or damaged: just start fresh
  }
}

export function save(progress: Saved) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Private windows may refuse. The game still works, it just won't be remembered.
  }
}

export function clearSave() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing was saved, so there is nothing to clear.
  }
}

/** One extra letter, so a mistyped code is refused instead of loading a muddled story. */
const check = (text: string) =>
  [...text].reduce((sum, letter) => (sum * 5 + parseInt(letter, 36)) % 36, 7).toString(36);

/**
 * The story so far as a code, such as "CAT-1-3ZK9-B". Anything being carried goes back to its place.
 * The longest ones have about 20 letters, so they are split into groups of four.
 */
export function toCode({ flags, room }: Saved) {
  const bits = FLAGS.reduce((sum, flag, i) => (flags.includes(flag) ? sum | (1n << BigInt(i)) : sum), 0n);
  const body = `${ROOMS.indexOf(room).toString(36)}${bits.toString(36)}`;
  return `CAT-${(body + check(body)).match(/.{1,4}/g)!.join("-")}`.toUpperCase();
}

export function fromCode(code: string): Saved | undefined {
  const text = code.toLowerCase().replace(/[^0-9a-z]/g, "");
  const body = text.slice(3, -1);
  if (!text.startsWith("cat") || body.length < 2 || check(body) !== text.slice(-1)) return undefined;
  const room = ROOMS[parseInt(body[0], 36)];
  const bits = [...body.slice(1)].reduce((sum, digit) => sum * 36n + BigInt(parseInt(digit, 36)), 0n);
  if (!room || bits >> BigInt(FLAGS.length)) return undefined;
  const flags = FLAGS.filter((_, i) => (bits >> BigInt(i)) & 1n);
  // Brew needs the smell of the page back if he is still following it.
  const smell = flags.includes("smell") && !flags.includes("piece") ? "page" : undefined;
  return { flags, room, smell, visits: {} };
}
