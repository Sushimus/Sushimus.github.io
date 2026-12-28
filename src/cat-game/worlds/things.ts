/** What each real thing becomes in each world, and where it is (x, y, width, height). */
export const worlds = { real: "The real room", city: "Smell City", realm: "Realm of Marble" };
export type World = keyof typeof worlds;

export const things: ({ box: [number, number, number, number] } & Record<World, string>)[] = [
  { box: [370, 712, 860, 150], real: "Rug", city: "Town square", realm: "Inland sea" },
  { box: [600, 78, 460, 346], real: "Window", city: "Moon over the towers", realm: "Royal balcony" },
  { box: [40, 140, 260, 512], real: "Door", city: "Hall Street, closed", realm: "The dragon's gate" },
  { box: [330, 204, 236, 450], real: "Bookshelf", city: "Office tower", realm: "Castle of cards" },
  { box: [390, 104, 106, 98], real: "Treat jar", city: "The TREATS sign", realm: "Treasure chest" },
  { box: [604, 430, 472, 262], real: "Sofa", city: "The docks", realm: "Tartan mountains, and a cave" },
  { box: [1078, 112, 122, 150], real: "Fish picture", city: "The Fish Bar", realm: "Royal banner" },
  { box: [1056, 276, 124, 386], real: "Lamp", city: "Lighthouse", realm: "The captured sun" },
  { box: [1186, 200, 214, 506], real: "Cat tree", city: "Water towers", realm: "Candy watchtowers" },
  { box: [1278, 346, 44, 82], real: "Dangly ball", city: "Signal light", realm: "The royal ruby" },
  { box: [1406, 130, 190, 530], real: "Fridge", city: "Bank vault", realm: "Ice palace" },
];
/** The box moves, so it is handled on its own. */
export const box = { real: "Cardboard box", city: "Police station", realm: "The royal ship" };

/** One long row of paper wave crests, for the Realm's sea. */
export const crest = (y: number) =>
  `M-120 ${y}${Array.from({ length: 23 }, () => "q20 -26 44 -8q14 12 36 8").join("")}V920H-120Z`;
