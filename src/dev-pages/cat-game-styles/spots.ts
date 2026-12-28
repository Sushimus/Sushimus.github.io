/**
 * Things in the room that can be clicked. `box` is x, y, width, height in the 1600x900 scene.
 * Later entries sit on top of earlier ones. The lines are placeholders to test the controls.
 */
export interface Spot {
  name: string;
  box: [number, number, number, number];
  sniff: string;
  bat: string;
}

export const spots: Spot[] = [
  {
    name: "rug",
    box: [380, 712, 840, 150],
    sniff: "Smells like us. Mostly me.",
    bat: "The rug has been taught a lesson.",
  },
  {
    name: "window",
    box: [662, 122, 340, 278],
    sniff: "Outside. Birds. Tuesday.",
    bat: "I hit the outside. It did not come in.",
  },
  {
    name: "door",
    box: [58, 158, 226, 494],
    sniff: "Shoes went through here. Many shoes.",
    bat: "It is closed. This is an insult.",
  },
  {
    name: "books",
    box: [340, 212, 220, 340],
    sniff: "Paper! But not the missing kind.",
    bat: "I tried to check one out.",
  },
  {
    name: "baskets",
    box: [346, 574, 204, 74],
    sniff: "Old string. Older string. A secret sock.",
    bat: "Something rattled. I respect it.",
  },
  { name: "plant", box: [450, 340, 82, 98], sniff: "Green. I am told not to eat it.", bat: "It started it." },
  { name: "treat jar", box: [392, 108, 100, 92], sniff: "TREATS. Sorry. Treats.", bat: "Too high. For now." },
  {
    name: "sofa",
    box: [604, 430, 470, 232],
    sniff: "Crumbs, from at least three dinners.",
    bat: "Fluffed to my standards.",
  },
  {
    name: "cushion",
    box: [690, 468, 102, 98],
    sniff: "Someone napped here. It was me.",
    bat: "Softer than it looks. Weak.",
  },
  {
    name: "lamp",
    box: [1056, 300, 128, 362],
    sniff: "Warm dust. My favourite kind.",
    bat: "It wobbled. I felt powerful.",
  },
  {
    name: "fish picture",
    box: [1084, 116, 114, 134],
    sniff: "This fish smells of paper. Suspicious.",
    bat: "The fish did not flinch.",
  },
  { name: "cat tree", box: [1186, 298, 214, 408], sniff: "Ours. Confirmed.", bat: "Claws: sharpened." },
  {
    name: "dangly ball",
    box: [1278, 344, 44, 80],
    sniff: "It smells of defeat. Its defeat.",
    bat: "Got it. Got it. Got it. Got it.",
  },
  { name: "fridge", box: [1406, 234, 190, 426], sniff: "Cheese lives here.", bat: "It hummed at me." },
  {
    name: "note",
    box: [1466, 408, 88, 100],
    sniff: "A page! Not THE page.",
    bat: "I moved it one inch. You're welcome.",
  },
  { name: "cereal", box: [1440, 126, 92, 110], sniff: "Sugar and lies.", bat: "One day, box. One day." },
  { name: "cardboard box", box: [72, 712, 332, 150], sniff: "Finest box I have ever smelled.", bat: "Mine." },
];
