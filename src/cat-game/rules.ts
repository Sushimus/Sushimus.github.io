/**
 * The puzzle logic, as data. Each rule says: when this cat goes to this thing and these conditions
 * hold, play this scene and change this. The words themselves are in the script files.
 */
import type { SceneName } from "./script";
import type { Clue } from "./script-city";

/** Things that have happened. Only ever add to the END of this list: save codes depend on its order. */
// prettier-ignore
export const FLAGS = [
  // Prologue
  "smell", "behindFish", "tooHigh", "box", "piece", "prologue",
  // Part One: the way in
  "hallIntro", "creaked", "light", "bribe", "quiet", "partOne",
  // Light
  "toast", "rolled", "torchDead", "wantsString", "stringGiven", "torchWorks",
  // Quiet
  "wantsNap", "warm", "brewAgrees",
  // Bribe
  "knowsBribe", "leaning", "balcony", "wantsShiny", "wantsSock", "sockGiven", "plugGiven",
  "knowsKeith", "forgiven", "cerealDown",
  // Part Two
  "cityIntro", "clueDust", "clueCarpet", "clueDrool", "clueToast", "clueWool", "clueSoap", "clueFish", "clueCat",
  "hideout", "thirsty", "glassFilled", "watered", "gateOpen", "beam", "cableGiven", "riddle", "password",
  "alibi", "caught", "witness", "zero", "partTwo",
  // Part Three
  "realmIntro", "sunSad", "sunFree", "knowsCake", "sealGary", "shipStill", "bagFilled", "shipReady", "knowsDuck",
  "sealAdmiral", "castleOpen", "knowsPortrait", "sealFernando", "dragonGate", "knowsTail", "partThree",
  // Part Four
  "truthIntro", "knowsTape", "stuck", "booksStuck", "bookDown", "flat", "sunHome", "dry", "bites", "partFour",
] as const;
export type Flag = (typeof FLAGS)[number];

/** Like FLAGS, only ever add to the end. */
export const ROOMS = [
  "living",
  "hall",
  "kitchen",
  "bathroom",
  "bedroom",
  "balcony",
  "square",
  "fishbar",
  "harbour",
  "hallstreet",
  "realm",
  "giant",
  "grotto",
  "pass",
] as const;
export type Room = (typeof ROOMS)[number];

export type World = "real" | "city" | "realm";
export function worldOf(room: Room): World {
  if (["square", "fishbar", "harbour", "hallstreet"].includes(room)) return "city";
  return ["realm", "giant", "grotto", "pass"].includes(room) ? "realm" : "real";
}

/** In Part Four, a blink shows the same place in the next world. */
export const BLINKS: Partial<Record<Room, Room>> = {
  living: "square",
  square: "realm",
  realm: "living",
  hall: "hallstreet",
  hallstreet: "pass",
  pass: "hall",
};

/** Each part ends when its flag is set, and the next one starts in this room. */
export const ENDINGS = {
  partOne: "square",
  partTwo: "realm",
  partThree: "living",
  partFour: "living",
} satisfies Partial<Record<Flag, Room>>;
export type Part = "prologue" | keyof typeof ENDINGS;

/** What Marble can carry, and the flag that means it has been used up. */
export const ITEMS = {
  string: "stringGiven",
  batteries: "torchWorks",
  torch: "light",
  cushion: "quiet",
  sock: "sockGiven",
  plug: "plugGiven",
  cereal: "bribe",
  cable: "cableGiven",
  glass: "glassFilled",
  rain: "watered",
  oil: "gateOpen",
  ruby: "sunFree",
  bag: "bagFilled",
  snore: "shipReady",
  tape: "stuck",
  book: "flat",
} satisfies Record<string, Flag>;
export type Item = keyof typeof ITEMS;
/** What Brew can carry on his fur. */
export type Smell = "page" | "toast" | "green";

export interface Rule {
  who?: "Brew" | "Marble";
  spot: string;
  needs?: Flag[];
  not?: Flag[];
  /** Marble must be carrying this; it is used up. */
  item?: Item;
  /** Brew must smell of this; it is used up. */
  smell?: Smell;
  scene: SceneName;
  /** Said instead when the same rule plays again. */
  again?: SceneName;
  sets?: Flag[];
  gives?: Item;
  scents?: Smell;
  /** The scene plays in another room. */
  goes?: Room;
  /** A special animation in game.ts, instead of just playing the scene. */
  run?: "jump" | "drag" | "swat" | "finale";
}

/** The first rule that fits wins. A rule whose flags are all set already is finished. */
// prettier-ignore
export const rules: Rule[] = [
  // ---- Prologue ----
  { who: "Brew", spot: "torn corner", scene: "smellCorner", sets: ["smell"], scents: "page" },
  { who: "Brew", spot: "fish picture", needs: ["smell"], scene: "smellPicture", sets: ["behindFish"] },
  { who: "Marble", spot: "fish picture", needs: ["box"], scene: "pieceFalls", sets: ["piece", "prologue"], run: "swat" },
  { who: "Marble", spot: "fish picture", needs: ["behindFish"], not: ["piece"], scene: "tooHigh", again: "stillTooHigh", sets: ["tooHigh"], run: "jump" },
  { who: "Marble", spot: "cardboard box", needs: ["behindFish"], scene: "moveBox", sets: ["box"], run: "drag" },

  // ---- Part One: the closet ----
  { who: "Marble", spot: "closet", needs: ["light", "bribe", "quiet"], scene: "openCloset", sets: ["partOne"], run: "finale" },
  { who: "Marble", spot: "closet", item: "torch", scene: "placeTorch", sets: ["light"] },
  { who: "Marble", spot: "closet", item: "cereal", scene: "placeCereal", sets: ["bribe"] },
  { who: "Marble", spot: "closet", item: "cushion", scene: "placeCushion", sets: ["quiet"] },
  { who: "Marble", spot: "floorboard", item: "cushion", scene: "placeCushion", sets: ["quiet"] },
  { spot: "floorboard", scene: "creak", sets: ["creaked"] },

  // Light
  { who: "Marble", spot: "toaster", scene: "toastDown", sets: ["toast"] },
  { who: "Brew", spot: "toaster", needs: ["toast"], not: ["rolled"], scene: "smellToast", again: "smellToastAgain", scents: "toast" },
  { who: "Brew", spot: "human", smell: "toast", scene: "rollOver", sets: ["rolled"] },
  { who: "Marble", spot: "nightstand", needs: ["rolled"], scene: "torchFalls", sets: ["torchDead"] },
  { who: "Marble", spot: "nightstand", not: ["rolled"], scene: "armInWay", again: "armInWayAgain" },
  { who: "Marble", spot: "Doris", item: "string", scene: "giveString", sets: ["stringGiven"] },
  { who: "Marble", spot: "toothbrush", needs: ["stringGiven"], scene: "takeBatteries", again: "takeAgain", gives: "batteries" },
  { who: "Marble", spot: "torch", item: "batteries", scene: "fixTorch", sets: ["torchWorks"], gives: "torch" },
  { who: "Marble", spot: "torch", needs: ["torchWorks"], scene: "takeAgain", gives: "torch" },

  // The baskets hold two useful things
  { who: "Marble", spot: "baskets", needs: ["wantsString"], scene: "takeString", again: "takeAgain", gives: "string" },
  { who: "Marble", spot: "baskets", needs: ["wantsSock"], scene: "takeSock", again: "takeAgain", gives: "sock" },

  // Quiet
  { who: "Marble", spot: "cushion", needs: ["brewAgrees"], scene: "takeCushion", again: "takeAgain", gives: "cushion" },
  { who: "Marble", spot: "cushion", needs: ["creaked"], not: ["brewAgrees"], scene: "myCushion", again: "myCushionAgain", sets: ["wantsNap"] },
  { who: "Marble", spot: "radiator", scene: "radiatorOn", sets: ["warm"] },
  { who: "Brew", spot: "towel", needs: ["warm", "wantsNap"], scene: "warmTowel", sets: ["brewAgrees"] },

  // Bribe
  { who: "Brew", spot: "balcony door", not: ["balcony"], scene: "lean", again: "stillLeaning", sets: ["leaning"] },
  { who: "Marble", spot: "balcony door", needs: ["leaning"], scene: "openBalcony", sets: ["balcony"] },
  { who: "Marble", spot: "Admiral", item: "sock", scene: "giveSock", sets: ["sockGiven"], gives: "plug" },
  { who: "Marble", spot: "bath plug", needs: ["sockGiven"], scene: "takeAgain", gives: "plug" },
  { who: "Marble", spot: "Gary", item: "plug", scene: "givePlug", sets: ["plugGiven"] },
  { who: "Brew", spot: "plant", needs: ["forgiven"], not: ["cerealDown"], scene: "smellGreen", again: "smellGreenAgain", scents: "green" },
  { who: "Brew", spot: "Gary", needs: ["plugGiven"], smell: "green", scene: "pigeonRaid", sets: ["cerealDown"], goes: "living" },
  { who: "Marble", spot: "spilled cereal", scene: "takeCereal", again: "takeAgain", gives: "cereal" },

  // ---- Part Two: smells for the notebook ----
  { who: "Brew", spot: "Hall Street gate", scene: "clueDust", sets: ["clueDust"] },
  { who: "Brew", spot: "town square", not: ["truthIntro"], scene: "clueCarpet", sets: ["clueCarpet"] },
  { who: "Brew", spot: "evidence", scene: "clueDrool", sets: ["clueDrool"] },
  { who: "Brew", spot: "counter", scene: "clueToast", sets: ["clueToast"] },
  { who: "Brew", spot: "fish crates", scene: "clueFish", sets: ["clueFish"] },
  { who: "Brew", spot: "soap crates", scene: "clueSoap", sets: ["clueSoap"] },
  { who: "Brew", spot: "coat", scene: "clueWool", sets: ["clueWool"] },
  { who: "Brew", spot: "doormat", scene: "clueCat", sets: ["clueCat"] },
  // Password
  { who: "Marble", spot: "lighthouse", scene: "turnBeam", sets: ["beam"] },
  { who: "Marble", spot: "crane", needs: ["beam"], scene: "takeCable", again: "takeAgain", gives: "cable" },
  { who: "Marble", spot: "telephone exchange", item: "cable", scene: "giveCable", sets: ["cableGiven"] },
  // Hideout
  { who: "Marble", spot: "glasses", needs: ["thirsty"], scene: "takeGlass", again: "takeAgain", gives: "glass" },
  { who: "Marble", spot: "rain barrel", item: "glass", scene: "fillGlass", sets: ["glassFilled"], gives: "rain" },
  { who: "Marble", spot: "rain barrel", needs: ["glassFilled"], scene: "takeAgain", gives: "rain" },
  { who: "Marble", spot: "Fernando", item: "rain", scene: "giveWater", sets: ["watered"] },
  { who: "Marble", spot: "oil can", needs: ["watered"], scene: "takeOil", again: "takeAgain", gives: "oil" },
  { who: "Marble", spot: "Hall Street gate", needs: ["hideout"], item: "oil", scene: "oilGate", sets: ["gateOpen"] },
  { who: "Marble", spot: "club door", needs: ["password", "witness"], scene: "bagMeeting", sets: ["zero"] },

  // ---- Part Three: the three seals ----
  { who: "Marble", spot: "ruby", needs: ["sunSad"], scene: "takeRuby", again: "takeAgain", gives: "ruby" },
  { who: "Marble", spot: "Sun", item: "ruby", scene: "freeSun", sets: ["sunFree"] },
  { who: "Brew", spot: "Sir Gary", needs: ["sunFree"], scene: "smellCake", sets: ["knowsCake"] },
  { who: "Marble", spot: "royal ship", item: "snore", scene: "fillSail", sets: ["shipReady"] },
  { spot: "royal ship", scene: "noWind", sets: ["shipStill"] },
  { who: "Marble", spot: "gift baskets", needs: ["shipStill"], scene: "takeBag", again: "takeAgain", gives: "bag" },
  { who: "Marble", spot: "giant", item: "bag", scene: "catchSnore", sets: ["bagFilled"], gives: "snore" },
  { who: "Marble", spot: "giant", needs: ["bagFilled"], scene: "takeAgain", gives: "snore" },
  { who: "Brew", spot: "treasure", scene: "smellDuck", sets: ["knowsDuck"] },
  { who: "Brew", spot: "Baron Fernando", scene: "smellPortrait", sets: ["knowsPortrait"] },
  { who: "Marble", spot: "dragon's gate", needs: ["sealGary", "sealFernando", "sealAdmiral"], scene: "openDragonGate", sets: ["dragonGate"] },
  { who: "Brew", spot: "tail", scene: "smellTail", sets: ["knowsTail"] },

  // ---- Part Four: mending the page ----
  { who: "Marble", spot: "fish picture", needs: ["truthIntro"], not: ["stuck"], scene: "tapeStuck", again: "tapeStuckAgain", sets: ["knowsTape"] },
  { who: "Marble", spot: "royal banner", needs: ["knowsTape"], scene: "takeTape", again: "takeAgain", gives: "tape" },
  { who: "Marble", spot: "books", needs: ["truthIntro"], not: ["bookDown"], scene: "booksJammed", again: "booksJammedAgain", sets: ["booksStuck"] },
  { who: "Marble", spot: "blue book", scene: "takeBook", again: "takeAgain", gives: "book" },
  { who: "Marble", spot: "lighthouse", needs: ["sunHome"], scene: "drying", sets: ["dry"] },
  { who: "Marble", spot: "the page", item: "tape", scene: "sticking", sets: ["stuck"] },
  { who: "Marble", spot: "the page", item: "book", scene: "flattening", sets: ["flat"] },
  { spot: "the page", needs: ["stuck", "flat", "dry"], scene: "biteMarks", sets: ["bites"] },
];

/** What two smells in Brew's notebook mean together. */
export const deductions: {
  pair: [Clue, Clue];
  needs?: Flag[];
  early?: SceneName;
  scene: SceneName;
  sets: Flag;
}[] = [
  { pair: ["clueDust", "clueCarpet"], scene: "deduceHideout", sets: "hideout" },
  {
    pair: ["clueDust", "clueSoap"],
    needs: ["riddle"],
    early: "needRiddle",
    scene: "deducePassword",
    sets: "password",
  },
  { pair: ["clueToast", "clueWool"], scene: "deduceToast", sets: "caught" },
  {
    pair: ["clueDrool", "clueCat"],
    needs: ["zero"],
    early: "deduceEarly",
    scene: "deduceTruth",
    sets: "partTwo",
  },
];

export function findDeduction(a: string, b: string) {
  return deductions.find(({ pair }) => pair.includes(a as Clue) && pair.includes(b as Clue) && a !== b);
}

/** What must be true for a rule to apply, given the state of the game. */
export interface State {
  flags: Set<Flag>;
  item?: Item;
  smell?: Smell;
}

export function findRule(state: State, who: "Brew" | "Marble", spot: string) {
  const has = (flag: Flag) => state.flags.has(flag);
  return rules.find(
    (rule) =>
      rule.spot === spot &&
      (!rule.who || rule.who === who) &&
      (rule.needs ?? []).every(has) &&
      !(rule.not ?? []).some(has) &&
      (!rule.item || rule.item === state.item) &&
      (!rule.smell || rule.smell === state.smell) &&
      !(rule.sets?.length && rule.sets.every(has) && !rule.again) &&
      !(rule.gives && (rule.gives === state.item || has(ITEMS[rule.gives]))),
  );
}

/** Applies a rule's changes. Returns the thing Marble had to put back, if any. */
export function applyRule(state: State, rule: Rule) {
  if (rule.item) state.item = undefined;
  if (rule.smell) state.smell = undefined;
  rule.sets?.forEach((flag) => state.flags.add(flag));
  if (rule.scents) state.smell = rule.scents;
  if (state.flags.has("piece") && state.smell === "page") state.smell = undefined;
  if (!rule.gives) return undefined;
  const dropped = state.item;
  state.item = rule.gives;
  return dropped;
}
