/**
 * How the cats talk. Neither uses joined words ("it is", never "it's") or knows a joke is a joke.
 * Brew: friend to everything, every problem is a game. Drops "the", "a" and "will", says the
 * thing's name instead of "it", and everything happens now. Keeps "I am" and "you are".
 * Never uses commas, only a gap: "Hello  ball!"
 * Marble: careful, hits what she does not understand, feels safe once it stops. Nearly whole
 * sentences, drops words only when alarmed.
 * Actions are sounds between stars, never "I hit it": "*PAP PAP* It stayed down." (see sounds.ts).
 * Hints can be said by either cat, so keep them plain.
 *
 * The prologue and Part One: everything anyone says, and what can be clicked. The later parts are in
 * script-city.ts, script-realm.ts and script-truth.ts, and are joined up at the bottom of this file. Edit the words freely: the puzzle logic is in
 * rules.ts. Each list is spoken in order, one line per visit, and the last line then repeats.
 */
import type { Flag, Item, Room } from "./rules";
import { cityHints, cityScenes, citySpots, cityTalks } from "./script-city";
import { realmHints, realmScenes, realmSpots, realmTalks } from "./script-realm";
import { truthHints, truthScenes, truthSpots, truthTalks } from "./script-truth";

export type Cat = "Brew" | "Marble";
export type Who =
  | Cat
  | "???"
  | "Narrator"
  | "Vacuum"
  | "Admiral"
  | "Doris"
  | "Gary"
  | "Fernando"
  | "Human"
  | "Captain Cod"
  | "The Bag"
  | "The Sun"
  | "The Knave"
  | "Sir Gary"
  | "Baron Fernando"
  | "Pirate King"
  | "The Giant"
  | "Dragon";
export type Line = [Who, string];

export interface Spot {
  name: string;
  /** x, y, width, height in the 1600x900 scene. Later entries sit on top of earlier ones. */
  box: [number, number, number, number];
  Brew: string[];
  Marble: string[];
  /** What Brew says once he knows the smell of the page. */
  withSmell?: string[];
  /** Said when a cat brings something that doesn't help. */
  wrong?: Line;
  /** A way into another room. */
  to?: Room;
  /** Only there after / until this has happened. */
  when?: Flag;
  until?: Flag;
  /** Someone to talk to: see `talks`. */
  talk?: keyof typeof talks;
  /** The way in, or the conversation, only opens once this has happened. */
  opens?: Flag;
}

export interface Hint {
  done: Flag;
  needs?: Flag[];
  room: Room;
  say: [string, string];
}

export interface Topic {
  ask: string;
  answer: Line[];
  /** A staring contest: Marble slowly pushes this towards the edge. */
  push?: boolean;
  by?: Cat;
  needs?: Flag[];
  until?: Flag;
  sets?: Flag;
}

/** Conversations: click someone, then pick something to say. */
const homeTalks = {
  Admiral: [
    {
      ask: "Who are you?",
      answer: [
        ["Admiral", "I am the Admiral. This is my ocean. Kindly wipe your paws."],
        ["Marble", "It is a bath."],
        ["Admiral", "It's a very SMALL ocean."],
      ],
    },
    {
      ask: "You know the Vacuum?",
      sets: "knowsBribe",
      answer: [
        ["Admiral", "I looked into its bag once. I had nine legs that morning."],
        ["Brew", "I count eight."],
        ["Admiral", "You do NOW."],
        [
          "Admiral",
          "It has one weakness. Crumbs. Sweet, crunchy crumbs. It can't think about anything else.",
        ],
        ["Marble", "The cereal. On top of the fridge."],
        ["Brew", "Too high for cat. Is good for bird!"],
      ],
    },
    {
      ask: "Can we have your bath plug?",
      needs: ["wantsShiny"],
      until: "sockGiven",
      sets: "wantsSock",
      answer: [
        ["Admiral", "The plug? The plug is the only thing between me and the drain!"],
        ["Marble", "There is no water. You sit in a puddle."],
        ["Admiral", "...It's been a dry year."],
        ["Admiral", "Bring me back my ninth leg, and it's yours. It's green. Woolly. Open at one end."],
        ["Brew", "I know that leg. That leg is sock."],
        ["Admiral", "How DARE you."],
      ],
    },
  ],
  Doris: [
    {
      ask: "Hello, up there.",
      answer: [
        ["Doris", "Mind the web, dears. It's load-bearing."],
        ["Marble", "*PAP...?*"],
        ["Doris", "You could, dear. And then I'd be somewhere on you."],
        ["Marble", "...No pap."],
      ],
    },
    {
      ask: "Did you see who hurt the page?",
      answer: [
        ["Doris", "I see everything, dear. Eight eyes."],
        ["Doris", "Do you really want me to say who did it?"],
        ["Marble", "No! Do not say. We do not need to know."],
        ["Brew", "We do not?"],
      ],
    },
    {
      ask: "Can we have the toothbrush?",
      needs: ["torchDead"],
      until: "stringGiven",
      sets: "wantsString",
      answer: [
        ["Doris", "The buzzy one? It's holding up my whole left side."],
        ["Doris", "I'd need something to hang there instead. A good long bit of string."],
        ["Brew", "Marble! String! We have basket of string!"],
        ["Marble", "That is my string. I was watching it."],
      ],
    },
  ],
  Gary: [
    {
      ask: "Hello, bird.",
      answer: [
        ["Gary", "Gary."],
        ["Marble", "I watch you in the window. Every day. All day."],
        ["Gary", "I know. I've been doing the walk on purpose."],
      ],
    },
    {
      ask: "What is over there?",
      answer: [
        ["Gary", "Third floor? Lights on all night. Somebody in there is building something."],
        ["Brew", "I want to see! What is it?"],
        ["Gary", "Not my story, mate."],
      ],
    },
    {
      ask: "Can you push a thing off a fridge?",
      needs: ["knowsBribe"],
      until: "plugGiven",
      sets: "wantsShiny",
      answer: [
        ["Gary", "Could I! I've knocked things off better fridges than yours."],
        ["Gary", "But I'm getting married Saturday, and I've got no ring. Bring me something shiny."],
        ["Marble", "How shiny?"],
        ["Gary", "Shiny on a chain. Classy."],
      ],
    },
    {
      ask: "Will you do the fridge now?",
      needs: ["plugGiven"],
      until: "cerealDown",
      answer: [
        ["Gary", "Not while the whole place stinks of cat. No offence."],
        ["Gary", "Send me somebody who smells like a garden, and I'm in."],
      ],
    },
  ],
  Fernando: [
    {
      ask: "You are very green.",
      answer: [
        ["Fernando", "I had SEVEN leaves in the spring."],
        ["Fernando", "Seven! And now what do I have? Count them. Slowly. So it hurts."],
      ],
    },
    {
      ask: "What happened to the leaf?",
      sets: "knowsKeith",
      answer: [
        ["Fernando", "He was eaten. By a cat. A brown one."],
        ["Marble", "That is bad. A bad brown cat. Brew, come here."],
        ["Fernando", "Nobody even asked his name. It was Keith."],
      ],
    },
    {
      ask: "Can I smell like you?",
      by: "Brew",
      needs: ["plugGiven"],
      until: "forgiven",
      answer: [
        ["Fernando", "You want to rub your face on me. After what you did."],
        ["Fernando", "Apologise. And MEAN it."],
      ],
    },
    {
      ask: "Sorry you taste good.",
      by: "Brew",
      needs: ["plugGiven"],
      until: "forgiven",
      answer: [["Fernando", "That's a REVIEW."]],
    },
    {
      ask: "Sorry about your leaf.",
      by: "Brew",
      needs: ["plugGiven"],
      until: "forgiven",
      answer: [["Fernando", "'My leaf.' As if he were just any leaf."]],
    },
    {
      ask: "Sorry about Keith.",
      by: "Brew",
      needs: ["plugGiven", "knowsKeith"],
      until: "forgiven",
      sets: "forgiven",
      answer: [
        ["Fernando", "..."],
        ["Fernando", "He would have liked you. He was a terrible judge of character."],
        ["Fernando", "Go on, then. One rub. No teeth."],
      ],
    },
    {
      ask: "He is sorry. Can we go?",
      by: "Marble",
      needs: ["plugGiven"],
      until: "forgiven",
      answer: [
        ["Fernando", "He can say it himself."],
        ["Marble", "Brew. Come here. It is about what you ate."],
      ],
    },
  ],
} satisfies Record<string, Topic[]>;

const homeSpots = {
  living: [
    {
      name: "rug",
      box: [380, 712, 840, 150],
      Brew: [
        "Rug smells of me. And Marble. Hello  rug.",
        "Is pea under here. Is my pea. I lose it  I find it. Good game.",
      ],
      Marble: ["*PAP PAP PAP* It stayed down.", "It is still down. Good."],
    },
    {
      name: "window",
      box: [662, 122, 340, 278],
      Brew: ["Birds out there. Hello  birds!", "Big light is far. If I run  maybe light is close."],
      Marble: [
        "*PAP. PAP.* The outside did not come in. Good.",
        "There is a bird out there. It looks at me. I look at it more.",
      ],
      withSmell: ["No page out there. Only birds. Hello  birds!"],
    },
    {
      name: "door",
      box: [58, 158, 226, 494],
      to: "hall",
      opens: "prologue",
      Brew: [
        "Shoes go out here. Shoes come back. I wait for shoes.",
        "Hall is on other side. *SWIPE SWIPE* Hall does not play.",
      ],
      Marble: ["It is closed. I do not know what is behind it.", "*WHAP* It stays closed. I am watching it."],
      withSmell: ["Little bit of page smell goes under door. *BONK* Door does not move."],
    },
    {
      name: "books",
      box: [340, 212, 220, 340],
      Brew: ["Paper! So much paper. All friends.", "Nobody plays with blue one."],
      Marble: [
        "*THUMP* ...One fell on me. I do not go near them now.",
        "They stand very close together. I do not like it.",
      ],
      withSmell: ["Is paper. Not our paper. No drool."],
    },
    {
      name: "baskets",
      box: [346, 574, 204, 74],
      Brew: [
        "Old string. More string. And sock! Sock hides here.",
        "Hello  sock. I do not tell. Is our game.",
      ],
      Marble: [
        "*RUSTLE* ...*PAP PAP PAP* Now nothing moves.",
        "There is string in there. I know where it is. Good.",
      ],
    },
    {
      name: "plant",
      box: [450, 340, 82, 98],
      talk: "Fernando",
      opens: "prologue",
      Brew: ["Green friend. Human says no eating green friend.", "I eat some. Before we are friends."],
      Marble: ["*PAP* It moved first.", "It is bigger than before. Nobody else sees this."],
      wrong: ["Fernando", "Unless that's water, I'm not interested."],
    },
    {
      name: "treat jar",
      box: [392, 108, 100, 92],
      Brew: ["TREATS! Hello  treats!", "Treats go in top. So treats come out top. Hmm."],
      Marble: ["It is up high. I can not hit it from here.", "I know you are up there, jar."],
      withSmell: ["I look for page. TREATS. No. I look for page."],
    },
    {
      name: "sofa",
      box: [604, 430, 470, 232],
      Brew: [
        "Crumbs in sofa. Sofa eats too!",
        "Something is far under there. *SWIPE SWIPE* Arm is too short.",
      ],
      Marble: [
        "*SQUISH SQUISH SQUISH* Now it is right.",
        "It is dark under there. I can not see it. No paps.",
      ],
    },
    {
      name: "cushion",
      box: [690, 468, 102, 98],
      until: "quiet",
      Brew: ["Somebody sleeps here. Is me!", "Cushion is warm. Thank you  cushion."],
      Marble: [
        "*POMF* It is soft. It does not fight me.",
        "*POMF POMF* It stays where I put it. Good cushion.",
      ],
    },
    {
      name: "lamp",
      box: [1056, 300, 128, 362],
      Brew: ["Lamp is warm. I like lamp.", "I sit close  I am warm. I sit more close  I smell funny."],
      Marble: [
        "*PAP* It moved. *PAP PAP* It stopped. I won.",
        "*PAP* The light moves. *PAP* It moves again. Hm.",
      ],
    },
    {
      name: "fish picture",
      box: [1084, 116, 132, 158],
      Brew: [
        "Hello  fish. You smell like paper.",
        "Smells like something. Like what? I smell more things. Then I know.",
      ],
      Marble: ["It is flat. It is not doing anything. I will leave it.", "If it does something... *PAP*"],
      withSmell: ["Page is behind fish! Nose goes there. Paws do not."],
    },
    {
      name: "cat tree",
      box: [1186, 298, 214, 408],
      Brew: ["Is our tree. I go up. I go down. Other way is also good.", "Still our tree."],
      Marble: ["*SCRITCH SCRATCH SCRITCH* Now it is mine.", "*WHAP* It does not fall. I like that."],
    },
    {
      name: "dangly ball",
      box: [1278, 344, 44, 80],
      Brew: ["Ball! Hello  ball!", "Ball smells of Marble foot."],
      Marble: ["*PAP PAP PAP PAP* Got it.", "It came back. *PAP* Why does it come back?"],
    },
    {
      name: "fridge",
      box: [1406, 234, 190, 426],
      Brew: [
        "Hello  fridge. You have cheese in you.",
        "*BONK* Not this side. *BONK* Not this side. Human knows trick.",
      ],
      Marble: ["*HMMMM* It hums. *WHAP*", "*HMMMM* It still hums. I am watching it."],
    },
    {
      name: "note",
      box: [1466, 408, 88, 100],
      Brew: [
        "Page! Not our page. But page!",
        "Has little marks on it. I look from this side. I look from other side. Is just marks.",
      ],
      Marble: ["*SKRRT* Now it is where I want it.", "It moves when the fridge opens. I see it."],
      withSmell: ["Is page. Is wrong page. No drool."],
    },
    {
      name: "cereal",
      box: [1440, 126, 92, 110],
      until: "cerealDown",
      Brew: ["Sugar! Is up high. Hmm.", "Box rattles. Toy is in there. Toy wants to come out and play."],
      Marble: [
        "It is too high. I do not like things that are over me.",
        "I can not get up there. A thing with wings can.",
      ],
    },
    {
      name: "cardboard box",
      box: [72, 712, 332, 150],
      Brew: ["Best box. Hello  box.", "I sit in box. I sit on box. Is good two ways!"],
      Marble: [
        "My box. Nothing gets me from behind in the box.",
        "The box stays here. It only moves if I need it.",
      ],
    },
    {
      name: "torn corner",
      box: [762, 788, 90, 68],
      Brew: ["Paper. Ink. Drool. And one more smell. I know that smell."],
      Marble: ["It is only a corner. It is not moving. Good.", "You smell it, Brew. I will stand back here."],
    },
    {
      name: "spilled cereal",
      box: [1330, 716, 240, 146],
      when: "cerealDown",
      until: "bribe",
      Brew: ["Sugar! And little ring that glows. Hello  ring. Who are you?"],
      Marble: ["It was high. Now it is low. Better."],
    },
  ],

  hall: [
    {
      name: "living room",
      box: [40, 170, 210, 484],
      to: "living",
      Brew: [],
      Marble: [],
    },
    {
      name: "bathroom",
      box: [310, 170, 210, 484],
      to: "bathroom",
      Brew: [],
      Marble: [],
    },
    {
      name: "Vacuum's closet",
      box: [650, 150, 280, 504],
      when: "partThree",
      Brew: ["Dust. And hair. Is our hair! Sorry  Vacuum."],
      Marble: ["It sleeps. I know where its tail is. I am still watching."],
    },
    {
      name: "closet",
      box: [650, 150, 280, 504],
      until: "partThree",
      Brew: [
        "Dust. So much dust. Dust all goes to live here.",
        "*HMMMM* Is happy hum? Is not happy hum.",
        "You go first. I go second. Is good game. You go first.",
      ],
      Marble: [
        "Not yet. We need light. We need food for it. We need quiet.",
        "I will open it when I say. I do not say yet.",
      ],
      wrong: ["Marble", "That will not stop it."],
    },
    {
      name: "clock",
      box: [736, 34, 110, 104],
      Brew: ["*TICK TICK* Hello clock. *TICK* Is it dinner?"],
      Marble: [
        "It has two arms. They move when I do not look.",
        "*TICK TICK* It is up high. I am watching it.",
      ],
    },
    {
      name: "bedroom",
      box: [1010, 170, 210, 484],
      to: "bedroom",
      Brew: [],
      Marble: [],
    },
    {
      name: "umbrellas",
      box: [542, 470, 88, 184],
      Brew: ["Smells of rain. I look in top. No rain.", "One is new. Hello  new one."],
      Marble: ["They were standing up. *CLACK CLACK CRASH* Now they lie down. Better."],
    },
    {
      name: "shoes",
      box: [936, 596, 74, 62],
      Brew: ["Shoes! Shoes go everywhere. Shoes tell me all of it.", "Shoes meet a dog. This is new!"],
      Marble: ["*PAP. PAP.* There is nothing in there now."],
    },
    {
      name: "kitchen",
      box: [1300, 150, 260, 504],
      to: "kitchen",
      Brew: [],
      Marble: [],
    },
    {
      name: "floorboard",
      box: [640, 690, 300, 80],
      until: "quiet",
      Brew: ["*CREEEAK* Floor makes noise! I step again? ...No. Marble looks at me."],
      Marble: ["That one goes *CREEEAK*. Put something soft on it."],
    },
  ],

  kitchen: [
    { name: "hall", box: [40, 150, 230, 504], to: "hall", Brew: [], Marble: [] },
    {
      name: "cupboards",
      box: [320, 110, 460, 190],
      Brew: [
        "Tins. Maybe fish is in tin. *RRRRR CLONK* Not this one.",
        "All tins maybe are fish. Good game.",
      ],
      Marble: ["*CLICK* The second door opens. I check in there at night."],
    },
    {
      name: "toaster",
      box: [340, 372, 140, 96],
      Brew: ["Toaster! Old toast smell. Hello.", "Toaster is cold. Hot toaster smells more. How is it hot?"],
      Marble: [
        "*POP* It jumped! *WHAP* Do not go near. I say when.",
        "There is a thing on the side. It goes down. Then it jumps.",
      ],
    },
    {
      name: "sink",
      box: [560, 340, 210, 130],
      Brew: ["Smells of lemon. Lemon is not friend yet.", "My old bowl is in there. Hello  bowl."],
      Marble: ["*DRIP* ...*PAP* ...*DRIP* There is another one."],
    },
    {
      name: "kettle",
      box: [810, 366, 100, 102],
      Brew: ["Human puts leaf in hot water. Then human is happy. I do not know this game."],
      Marble: ["It goes *SCREEEE* every morning. I run every morning."],
    },
    {
      name: "oven",
      box: [930, 470, 190, 184],
      Brew: ["Cheese was in here. I look in window. Cheese is gone."],
      Marble: ["There is a cat in the glass. She stops when I stop. Good."],
    },
    {
      name: "bin",
      box: [1140, 500, 100, 154],
      Brew: [
        "Best place! All smells live here together.",
        "Fish was in here. I say hello to where fish was.",
      ],
      Marble: ["*CLANG* It has a mouth. Stay back."],
    },
    {
      name: "food bowls",
      box: [560, 770, 230, 90],
      Brew: ["No food.", "No food. I check from other side."],
      Marble: ["I can see the bottom of my bowl. I do not like that."],
    },
    {
      name: "balcony door",
      box: [1280, 130, 280, 524],
      to: "balcony",
      opens: "balcony",
      Brew: ["*HNNNG* Door pushes me!"],
      Marble: [
        "The latch sticks. Somebody has to push the door. Then I *WHAP*.",
        "Somebody big. Brew is big.",
      ],
    },
  ],

  bathroom: [
    { name: "hall", box: [40, 150, 220, 504], to: "hall", Brew: [], Marble: [] },
    {
      name: "mirror",
      box: [330, 130, 180, 210],
      Brew: ["Cat in there! He does what I do. Good game. He has no smell."],
      Marble: ["She looks at me. I look at her. She will not stop first."],
    },
    {
      name: "bathroom sink",
      box: [320, 432, 210, 222],
      Brew: ["Mint. Soap. Little bit of sock."],
      Marble: ["I fit in this. All sides touch me. I like that."],
    },
    {
      name: "radiator",
      box: [600, 548, 210, 106],
      Brew: ["Is cold. Has knob on end. *BONK* Knob does not go."],
      Marble: ["*TICK TICK* It is warm now. I let it tick."],
    },
    {
      name: "towel",
      box: [606, 380, 198, 168],
      Brew: ["Towel is soft! Towel is cold. Oh.", "Soft and cold. If soft and warm  I sleep here."],
      Marble: ["It lies flat. Good towel."],
    },
    {
      name: "toilet",
      box: [860, 420, 160, 234],
      Brew: ["Big water bowl! Human says no. But bowl is so big."],
      Marble: ["*FWOOSH* It can not come out of this room. I checked."],
    },
    {
      name: "Doris",
      box: [528, 92, 190, 190],
      talk: "Doris",
      Brew: [],
      Marble: [],
      wrong: ["Doris", "That's kind, dear, but it's not string."],
    },
    {
      name: "toothbrush",
      box: [536, 296, 64, 126],
      Brew: ["Mint. Brush has very loud smell."],
      Marble: [
        "It is in the web. The spider is on the web. No paps.",
        "You have to ask the spider. I will be behind you.",
      ],
    },
    {
      name: "bathtub",
      box: [1070, 480, 490, 180],
      Brew: ["Bubbles live here before. *POP* Then none. Hmm."],
      Marble: ["They put me in there once. I do not go in there."],
    },
    {
      name: "bath plug",
      box: [1490, 420, 66, 76],
      until: "plugGiven",
      Brew: ["Old water smell. And chain! Chain is good to play."],
      Marble: ["It is shiny. *PA...* The Admiral is looking at me."],
    },
    {
      name: "Admiral",
      box: [1180, 350, 220, 180],
      talk: "Admiral",
      Brew: [],
      Marble: [],
      wrong: ["Admiral", "That is not a leg. I know my own legs."],
    },
  ],

  bedroom: [
    { name: "hall", box: [40, 150, 220, 504], to: "hall", Brew: [], Marble: [] },
    {
      name: "wardrobe",
      box: [300, 130, 230, 524],
      Brew: [
        "So many soft ones. I sleep on this one. And this one. And this one.",
        "I leave hair for human. Is present.",
      ],
      Marble: ["*SLAM* The door did that once. I was inside. I sit near it now."],
    },
    {
      name: "poster",
      box: [700, 100, 190, 170],
      Brew: ["Big blue ball! How do I get ball off wall?"],
      Marble: ["It is big and round and it does not move. Good."],
    },
    {
      name: "bed",
      box: [600, 420, 640, 234],
      Brew: ["Hello  bed. I lie long way. Human lies on edge."],
      Marble: ["I sleep in the middle. I can see the door from the middle."],
    },
    {
      name: "slippers",
      box: [700, 700, 170, 80],
      Brew: ["Smells of feet. I like feet. Feet bring food."],
      Marble: ["*WHAP* The left one stopped. The right one saw."],
    },
    {
      name: "human",
      box: [640, 350, 520, 150],
      Brew: ["Human sleeps. Human says toast. Hello  human.", "Human still wants toast. I also want toast."],
      Marble: ["*PAT. PAT.* It is asleep. I checked.", "There is an arm in front of the drawer."],
      wrong: ["Human", "Mmf. No thank you."],
    },
    {
      name: "nightstand",
      box: [1280, 440, 190, 214],
      Brew: ["Is something in drawer. Has light in it. How does light get in drawer?"],
      Marble: ["I looked in all the drawer. It is empty. Good."],
    },
    {
      name: "bedside lamp",
      box: [1310, 320, 110, 120],
      Brew: ["Little lamp. Little warm. Hello."],
      Marble: ["*PAP* On. *PAP* Off. *PAP* On. It does what I say."],
    },
    {
      name: "torch",
      box: [1120, 760, 190, 90],
      when: "torchDead",
      until: "light",
      Brew: ["Sun on stick is asleep. No batteries in it."],
      Marble: ["*CLICK CLICK* Nothing. It needs batteries."],
      wrong: ["Marble", "It does not want that. It wants batteries. Things that buzz have batteries."],
    },
  ],

  balcony: [
    { name: "kitchen", box: [40, 130, 260, 524], to: "kitchen", Brew: [], Marble: [] },
    {
      name: "city",
      box: [330, 260, 1230, 200],
      Brew: [
        "So many smells! I want to meet all of them.",
        "I can smell every one. One  then other one. Best game.",
      ],
      Marble: [
        "It is too big. I can not watch all of it.",
        "I want a place where everything does what I say.",
      ],
    },
    {
      name: "flower pots",
      box: [340, 560, 220, 150],
      Brew: ["Dirt! Out here is free dirt!"],
      Marble: ["*FLICK FLICK FLICK* It is dirt. Now it is all over there. Better."],
    },
    {
      name: "washing line",
      box: [560, 90, 500, 180],
      Brew: ["Socks! Every sock has friend. One sock has no friend."],
      Marble: ["They wave at me. I do not know why. I am watching them."],
    },
    {
      name: "deckchair",
      box: [1290, 460, 260, 250],
      Brew: ["Smells of hot day. Was good day. I lie on this."],
      Marble: ["*SNAP* It did that to the human once. It looks open now. I do not believe it."],
    },
    {
      name: "Gary",
      box: [860, 330, 190, 160],
      talk: "Gary",
      Brew: [],
      Marble: [],
      wrong: ["Gary", "Nah. Not classy enough."],
    },
  ],
} satisfies Partial<Record<Room, Spot[]>>;

/** The scenes. Each plays from top to bottom; a click skips to the next line. */
const homeScenes = {
  // ---- Prologue ----
  intro: [
    ["Brew", "Marble! Is paper on rug."],
    ["Marble", "Do not touch it. Is it moving?"],
    ["Brew", "No. Is broken. Somebody tear up page!"],
    ["Marble", "Somebody. Yes. Not me."],
    ["Brew", "I go *SNIFF SNIFF*. You go *PAP PAP*. We find page!"],
    ["Marble", "*PAP PAP* Yes. Good."],
  ],
  smellCorner: [
    ["Brew", "Paper. Ink. Little bit of drool."],
    ["Brew", "And one more smell. I know that smell. Who is it?"],
    ["Marble", "Do not smell that part."],
    ["Brew", "I have page smell in nose now. I find rest of it. Is good game!"],
  ],
  smellPicture: [
    ["Brew", "Paper. Ink. Drool. Marble! Is our page!"],
    ["Brew", "Page hides behind fish!"],
    ["Marble", "I knew that fish did something."],
  ],
  tooHigh: [
    ["Marble", "*HOP HOP* I can not reach. I do not like that. It can see me."],
    ["Brew", "You are close! Try from other side."],
    ["Marble", "I need to be higher. I need a thing to stand on."],
  ],
  stillTooHigh: [["Marble", "*HOP HOP* Still too high. It is still looking at me."]],
  moveBox: [
    ["Marble", "Move. *SKRRT SKRRT SKRRT* The box goes here now."],
    ["Brew", "Smell is more good over there!"],
  ],
  pieceFalls: [
    ["Marble", "*WHAP* It fell. Good."],
    ["Brew", "Is piece of page! Is four!"],
    ["Marble", "Four what?"],
    ["Brew", "Just four. Where is more?"],
  ],
  doorOpens: [
    ["Marble", "The hall door. I did not open it. Who opened it?"],
    ["???", "*VRRRRRRRRRRR*"],
    ["Brew", "Marble. Is Vacuum."],
    ["Marble", "The Vacuum! The Vacuum took the page!"],
    ["Brew", "You see Vacuum take it?"],
    ["Marble", "It was not me. So it was the Vacuum."],
  ],

  // ---- Part One: the hall ----
  hallIntro: [
    ["Brew", "Vacuum goes in closet. I hear door."],
    ["Vacuum", "*VRRRRR*"],
    ["Marble", "Then the page is in there. We have to go in."],
    ["Brew", "But is dark in there!"],
    ["Marble", "Then we bring LIGHT. I want to see it."],
    ["Brew", "And Vacuum eats things! Eats all things!"],
    ["Marble", "Then we bring FOOD. It eats the food. It does not eat us."],
    ["Brew", "And human sleeps there. Shh."],
    ["Marble", "Then we need QUIET. Light. Food. Quiet. Then I say go."],
  ],
  creak: [
    ["???", "*CREEEEEAK*"],
    ["Human", "Mmf? Who's there?"],
    ["Brew", "Is nobody!"],
    ["Marble", "BREW."],
    ["Human", "*ZZZZ*"],
    ["Marble", "That floor goes *CREEEAK*. It is right by the closet. Put something soft on it."],
    ["Brew", "I know soft thing! I sleep on it."],
  ],
  placeTorch: [
    ["Marble", "There. Now I can see it."],
    ["Brew", "I see my feet! Hello  feet!"],
  ],
  placeCereal: [
    ["Marble", "Food goes here. Then here. Then here. Away from us."],
    ["Vacuum", "*VRR? VRRRR...*"],
    ["Brew", "Vacuum smells it! Vacuum likes crumbs! I like crumbs!"],
  ],
  placeCushion: [
    ["Marble", "*PAT PAT* No noise. Good."],
    ["Brew", "Bye  cushion. You are good cushion."],
  ],

  // Light
  toastDown: [
    ["Marble", "*CLUNK* It stayed down. Now it is hot."],
    ["Brew", "Is glowing! Smells like morning!"],
  ],
  smellToast: [
    ["Brew", "Hello  toast. You are warm. I am Brew."],
    ["Brew", "*RUB RUB RUB* Now I smell of toast."],
  ],
  smellToastAgain: [["Brew", "Hello again  toast!"]],
  armInWay: [
    ["Marble", "There is an arm there. A big one. I can not get past."],
    ["Marble", "The human has to turn over. I do not want to wake it."],
  ],
  armInWayAgain: [["Marble", "The arm is still there. I am watching it."]],
  rollOver: [
    ["Human", "Mmm... is that toast?"],
    ["Brew", "Yes. I am toast. Come this way."],
    ["Human", "Five more minutes, toast..."],
    ["Marble", "It moved! The arm is gone. Good, Brew."],
  ],
  torchFalls: [
    ["Marble", "*WHAP WHAP WHAP* Drawer. Open. NOW."],
    ["Brew", "Something falls out! Is sun on stick!"],
    ["Marble", "*CLICK CLICK* Nothing. The sun is dead."],
    ["Brew", "Needs batteries. Little ones. Things that buzz have them."],
  ],
  giveString: [
    ["Doris", "Oh, that's lovely. That's proper vintage string, that is."],
    ["Doris", "There you go, dears. One toothbrush, coming down."],
  ],
  takeBatteries: [
    ["???", "*BZZZZZZZZZZ*"],
    ["Marble", "It is running! *PAP PAP PAP PAP*"],
    ["Marble", "...It stopped. These fell out."],
    ["Brew", "Batteries! Marble got batteries!"],
  ],
  fixTorch: [
    ["Marble", "Go in. Stay in. *CLICK*"],
    ["Brew", "SUN!"],
    ["Marble", "I made it go on. I can make it go off. Good."],
  ],

  // Baskets
  takeString: [["Marble", "This is my best string. The spider can have it. Only this one."]],
  takeSock: [
    ["Marble", "It is green. It is woolly. It has one open end."],
    ["Brew", "Is secret sock! Now everybody knows sock!"],
  ],

  // Quiet
  myCushion: [
    ["Marble", "This is soft. We need it."],
    ["Brew", "That is my cushion! I sleep there!"],
    ["Marble", "It goes on the loud floor."],
    ["Brew", "Then where do I sleep? I need soft place. And WARM."],
  ],
  myCushionAgain: [["Brew", "First I need other place. Soft and warm. Then you have cushion."]],
  radiatorOn: [
    ["Marble", "There was a knob. *WHAP WHAP WHAP* It turned."],
    ["Brew", "*TICK TICK* Is warm! Towel is warm too!"],
  ],
  warmTowel: [
    ["Brew", "Is soft. Is warm. Is soft AND warm."],
    ["Brew", "Marble. I live here now."],
    ["Marble", "Then I take the cushion."],
    ["Brew", "What is cushion?"],
  ],
  takeCushion: [["Marble", "You come with me. Do not wriggle."]],

  // Bribe
  lean: [
    ["Brew", "Wind comes in! I smell whole city!"],
    ["Brew", "*HNNNG* Door goes little bit... *HNNNG* Now you  Marble!"],
  ],
  stillLeaning: [["Brew", "*HNNNNNG* Marble! You go *WHAP*!"]],
  openBalcony: [
    ["Marble", "Do not move. I am looking at it."],
    ["Marble", "*WHAP* Open."],
    ["Brew", "I go *HNNNG*. You go *WHAP*. Door is easy with two!"],
  ],
  giveSock: [
    ["Admiral", "My leg! My beautiful leg! Turn around while I put it on."],
    ["Brew", "Is on your head."],
    ["Admiral", "It's exactly where it's meant to be."],
    ["Admiral", "Take the plug. An admiral with nine legs fears no drain."],
  ],
  givePlug: [
    ["Gary", "Oh, that's gorgeous, that is. On a chain and everything."],
    ["Gary", "Right. Your fridge. There's just one thing. That whole flat stinks of cat."],
    ["Marble", "Good."],
    ["Gary", "I'm not flying in there till one of you smells like a garden. Something green."],
  ],
  smellGreen: [
    ["Brew", "*RUB RUB* Leaves. Dirt. Little bit of sun. Now I am plant."],
    ["Fernando", "That's enough. That is ENOUGH."],
  ],
  smellGreenAgain: [["Fernando", "AGAIN? Fine. But I'm telling Keith."]],
  pigeonRaid: [
    ["Gary", "Oi oi! Mind your heads!"],
    ["Marble", "There is a bird in the house. There is a bird in the HOUSE."],
    ["Brew", "Bird is friend  Marble. Bird is friend."],
    ["Gary", "One cereal, coming down! See you at the wedding!"],
    ["Marble", "No paps. I wanted to. I sat on my paws."],
  ],
  takeCereal: [["Marble", "You were up there. Now you are down here. Come with me."]],

  takeAgain: [["Marble", "I take it again."]],

  // ---- The end of Part One ----
  openCloset: [
    ["Marble", "Light. Food. Quiet. Stay behind me."],
    ["Brew", "Marble? If it eats me  you can have my bowl."],
    ["Marble", "It will not eat you. I have these. *PAP PAP*"],
  ],
  closetOpens: [
    ["Vacuum", "*VRRRRRRRRRRR!*"],
    ["Brew", "Goes for crumbs! Is working!"],
    ["Marble", "Look! In its bag! There is paper in there!"],
    ["Brew", "Is round. Has hole in it. I like it."],
    ["Marble", "It is a zero. It is ours. Give it."],
  ],
  lightsOut: [
    ["???", "*CRUNCH. POP.*"],
    ["Brew", "Vacuum eats sun?"],
    ["Marble", "I can not see. Brew? I do not like this. You smell. I stay close."],
    ["Brew", "Is dark. So I close eyes. Now is my dark."],
    ["Brew", "I smell street. I smell rain. Marble! Is whole city in here!"],
  ],
} satisfies Record<string, Line[]>;

/** Said when Marble visits her box after moving it. */
export const throneMoved = "The box is here now. I can still see the door.";

/** Said when Marble picks something up while already carrying something. */
export const putBack = (item: Item) => `I put the ${item} back. I can only hold one thing.`;

/** Said by anyone who has run out of conversation. */
export const nothingLeft = "I've said everything I'm going to say.";

/** Shown under a room when the cats arrive. */
export const roomTitles: Record<Room, string> = {
  living: "The living room.",
  hall: "The hall.",
  kitchen: "The kitchen.",
  bathroom: "The bathroom.",
  bedroom: "The bedroom.",
  balcony: "The balcony.",
  square: "Smell City. The town square.",
  fishbar: "Smell City. The Fish Bar.",
  harbour: "Smell City. The harbour.",
  hallstreet: "Smell City. Hall Street.",
  realm: "The Realm of Marble.",
  giant: "The land of the sleeping giant.",
  grotto: "The Pirate King's grotto.",
  pass: "The dragon's lair.",
};

/** Played the first time the cats walk into a room. */
export const arrivals: Partial<Record<Room, { scene: SceneName; sets: Flag; needs: Flag }>> = {
  hall: { scene: "hallIntro", sets: "hallIntro", needs: "prologue" },
  square: { scene: "cityIntro", sets: "cityIntro", needs: "partOne" },
  realm: { scene: "realmIntro", sets: "realmIntro", needs: "partTwo" },
  living: { scene: "truthIntro", sets: "truthIntro", needs: "partThree" },
};

/** The list of goals at the top of the screen, for each part. */
export const plans: { from: Flag; until: Flag; goals: [Flag, string][] }[] = [
  {
    from: "hallIntro",
    until: "partOne",
    goals: [
      ["light", "Light"],
      ["bribe", "Food"],
      ["quiet", "Quiet"],
    ],
  },
  {
    from: "cityIntro",
    until: "partTwo",
    goals: [
      ["hideout", "Its house"],
      ["password", "Secret word"],
      ["witness", "Who saw"],
    ],
  },
  {
    from: "realmIntro",
    until: "partThree",
    goals: [
      ["sealGary", "Gary's seal"],
      ["sealFernando", "Baron's seal"],
      ["sealAdmiral", "Pirate's seal"],
    ],
  },
  {
    from: "truthIntro",
    until: "partFour",
    goals: [
      ["stuck", "Stuck"],
      ["flat", "Flat"],
      ["dry", "Dry"],
    ],
  },
];

/**
 * Hints, in the order to suggest them. The cat you are not using says the first line, then the
 * plain one. A hint is offered once everything in `needs` has happened, until `done` has.
 */
// prettier-ignore
const homeHints: Hint[] = [
  // Prologue
  { done: "smell", room: "living", say: ["There is paper on the rug. Somebody can smell it.", "Brew smells the torn corner on the rug."] },
  { done: "behindFish", needs: ["smell"], room: "living", say: ["Something is behind that fish.", "Brew smells the fish picture."] },
  { done: "tooHigh", needs: ["behindFish"], room: "living", say: ["Nose is done. Now paws.", "Marble paps the fish picture."] },
  { done: "box", needs: ["behindFish"], room: "living", say: ["Too high. A good strong box is not too high.", "Marble goes to the cardboard box."] },
  { done: "piece", needs: ["box"], room: "living", say: ["The box is under the fish now.", "Marble paps the fish picture again."] },
  { done: "hallIntro", needs: ["prologue"], room: "living", say: ["The hall door is open. We can look.", "Go to the door. It is on the left."] },
  // Light
  { done: "toast", needs: ["hallIntro"], room: "kitchen", say: ["There is light in a drawer. An arm is in front of it. That human likes toast.", "Marble goes to the toaster in the kitchen."] },
  { done: "rolled", needs: ["toast"], room: "bedroom", say: ["The human says 'toast' when it sleeps.", "Brew smells the toaster. Then Brew goes to the sleeping human."] },
  { done: "torchDead", needs: ["rolled"], room: "bedroom", say: ["The arm is gone. The drawer is not.", "Marble paps the nightstand in the bedroom."] },
  { done: "wantsString", needs: ["torchDead"], room: "bathroom", say: ["Something buzzes in the bathroom. Things that buzz have batteries.", "Ask Doris about the toothbrush. She is the spider in the bathroom."] },
  { done: "stringGiven", needs: ["wantsString"], room: "living", say: ["Doris wants string. There is string in the baskets.", "Marble takes string from the baskets in the living room. She gives it to Doris."] },
  { done: "torchWorks", needs: ["stringGiven"], room: "bathroom", say: ["The toothbrush is out of the web. It has batteries in it.", "Marble paps the toothbrush. Then she goes to the torch on the bedroom floor."] },
  { done: "light", needs: ["torchWorks"], room: "hall", say: ["We have a sun. The closet is dark.", "Marble takes the torch to the closet."] },
  // Quiet
  { done: "creaked", needs: ["hallIntro"], room: "hall", say: ["There is floor by the closet. Nobody stepped on it yet.", "Step on the floorboard in the hall."] },
  { done: "wantsNap", needs: ["creaked"], room: "living", say: ["The loud floor needs a soft thing. A thing for sleeping on.", "Marble goes to the cushion on the sofa."] },
  { done: "warm", needs: ["wantsNap"], room: "bathroom", say: ["There is a soft towel in the bathroom. But it is cold.", "Marble paps the radiator in the bathroom."] },
  { done: "brewAgrees", needs: ["wantsNap", "warm"], room: "bathroom", say: ["The towel is warm now. It is good for sleeping.", "Brew goes to the towel in the bathroom."] },
  { done: "quiet", needs: ["brewAgrees"], room: "hall", say: ["We can have the cushion now. The floor is still loud.", "Marble takes the cushion to the floorboard in the hall."] },
  // Bribe
  { done: "knowsBribe", needs: ["hallIntro"], room: "bathroom", say: ["Somebody here met the Vacuum. It did not eat him.", "Ask the Admiral about the Vacuum. He is in the bath."] },
  { done: "leaning", needs: ["knowsBribe"], room: "kitchen", say: ["We need wings. Wings are outside.", "Brew pushes the balcony door in the kitchen."] },
  { done: "balcony", needs: ["leaning"], room: "kitchen", say: ["Brew is pushing the door. Now it needs a pap.", "Marble paps the balcony door."] },
  { done: "wantsShiny", needs: ["balcony", "knowsBribe"], room: "balcony", say: ["The bird can go up high. The fridge is up high.", "Ask Gary about the fridge. He is on the balcony."] },
  { done: "wantsSock", needs: ["wantsShiny"], room: "bathroom", say: ["Shiny, on a chain. There is one in the bath.", "Ask the Admiral for his bath plug."] },
  { done: "sockGiven", needs: ["wantsSock"], room: "living", say: ["Green. Woolly. One open end. There is one in a basket.", "Marble takes the sock from the baskets in the living room. She gives it to the Admiral."] },
  { done: "plugGiven", needs: ["sockGiven"], room: "balcony", say: ["The plug is shiny. Gary wants shiny.", "Marble takes the plug to Gary."] },
  { done: "knowsKeith", needs: ["plugGiven"], room: "living", say: ["The green one on the books is sad. He lost a leaf.", "Ask Fernando what happened to the leaf. He is the plant."] },
  { done: "forgiven", needs: ["knowsKeith"], room: "living", say: ["The leaf has a name. Say the name.", "Brew says sorry to Fernando about Keith."] },
  { done: "cerealDown", needs: ["forgiven"], room: "balcony", say: ["Gary does not like cat smell. He likes garden smell.", "Brew smells the plant. Then Brew goes to Gary."] },
  { done: "bribe", needs: ["cerealDown"], room: "hall", say: ["The cereal is on the floor now. The Vacuum eats things on the floor.", "Marble takes the spilled cereal to the closet."] },
  { done: "partOne", needs: ["light", "bribe", "quiet"], room: "hall", say: ["Light. Food. Quiet. We have all of it.", "Marble opens the closet."] },
];

// ---- Everything together ----

export const talks = { ...homeTalks, ...cityTalks, ...realmTalks, ...truthTalks };
export const spots: Record<Room, Spot[]> = {
  ...homeSpots,
  ...citySpots,
  ...realmSpots,
  living: [...homeSpots.living, ...truthSpots],
};
export const scenes = { ...homeScenes, ...cityScenes, ...realmScenes, ...truthScenes };
export type SceneName = keyof typeof scenes;
export const hints: Hint[] = [...homeHints, ...cityHints, ...realmHints, ...truthHints];
