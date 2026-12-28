/** Part Four, The Truth: back in the living room, with all three worlds at once. */
import type { Hint, Line, Spot, Topic } from "./script";

export const truthTalks = {
  page: [
    {
      ask: "The Vacuum did it.",
      answer: [
        ["Brew", "No. Page is broken before Vacuum comes. Admiral sees it."],
        ["Marble", "I do not like the Admiral."],
      ],
    },
    {
      ask: "The human did it.",
      answer: [
        ["Brew", "Human has flat teeth. I look in there when human sleeps."],
        ["Marble", "Hm. I wanted it to be the human."],
      ],
    },
    {
      ask: "The bird did it.",
      answer: [
        ["Brew", "No. Gary is friend. Gary sends us wedding cake."],
        ["Marble", "There is cake? Where is the cake?"],
        ["Brew", "Was cake."],
      ],
    },
    {
      ask: "We did it.",
      sets: "partFour",
      answer: [
        ["Brew", "..."],
        ["Marble", "..."],
        ["Brew", "*SLURP* Page moves! *SLURP SLURP* Was good game."],
        ["Marble", "It was moving. I did not know what it was. *PAP PAP PAP PAP* Then it stopped."],
        ["Brew", "Then I go *CHOMP*."],
        ["Marble", "*CHOMP RRRRIP* Then it was three pieces. Then we slept."],
        ["Brew", "I forget! I sleep and I forget!"],
        ["Marble", "I did not forget. I did not like it. So I did not say."],
        ["Brew", "We say sorry to Vacuum."],
        ["Marble", "...No more paps. I will only watch it."],
        ["Human", "Mmf. Morning, you two. What have you got th— oh. Did you FIX it?"],
        ["Marble", "Look like you did nothing."],
        ["Brew", "How?"],
        ["Marble", "Look hungry."],
        ["Brew", "I am hungry!"],
      ],
    },
  ],
} satisfies Record<string, Topic[]>;

/** Extra things in the living room for the last part. */
export const truthSpots: Spot[] = [
  {
    name: "blue book",
    box: [250, 742, 170, 100],
    when: "bookDown",
    until: "flat",
    Brew: ["Hello  blue book. You come out to play!"],
    Marble: ["It is heavy. It does not move. I like it."],
  },
  {
    name: "the page",
    box: [690, 740, 270, 112],
    when: "truthIntro",
    talk: "page",
    opens: "bites",
    Brew: [
      "Three pieces. Is wet. Is bumpy. Pieces do not stay together.",
      "I think about drool. I think about drool a lot.",
    ],
    Marble: [
      "It needs a sticky thing. It needs a heavy thing. It needs a warm thing.",
      "I could sit on it. I am warm. I am not heavy.",
    ],
    wrong: ["Marble", "That will not fix the page."],
  },
];

export const truthScenes = {
  truthIntro: [
    ["Brew", "Four! Zero! Four! We have whole page!"],
    ["Marble", "It is wet. It is bumpy. It is in three pieces."],
    ["Brew", "Soon is morning. Human wakes up. Human sees page."],
    ["Marble", "Then we fix it. It has to be STUCK. It has to be FLAT. It has to be DRY."],
    ["Brew", "Marble? I blink and I see city. I blink and is gone."],
    ["Marble", "I blinked. I saw my castle. It is still there."],
    ["Brew", "Thing sticks here. Maybe there it does not stick! Is other side. We BLINK!"],
  ],
  tapeStuck: [
    ["Marble", "There is tape on this. Tape is sticky."],
    ["Marble", "*SCRITCH SCRITCH* It will not come off."],
    ["Brew", "What is tape in YOUR place?"],
  ],
  tapeStuckAgain: [["Marble", "It still sticks. Here it sticks."]],
  takeTape: [
    ["Marble", "It is a ribbon here. *FWIP* It comes off. Good."],
    ["Brew", "Blink! Is tape again! You bring it home!"],
  ],
  booksJammed: [
    ["Marble", "The big blue one is heavy. *HNNNG* It will not come out."],
    ["Brew", "Blue one goes up and down in my city! Doris makes it go!"],
  ],
  booksJammedAgain: [["Marble", "It still sticks. Somebody has to push it from the inside."]],
  takeBook: [["Marble", "*HNNNG* It is very heavy. Good."]],
  sticking: [
    ["Marble", "Do not move, page. *RRRIP* Tape here. *RRRIP* Tape here."],
    ["Brew", "Is tape on your tail."],
    ["Marble", "I know. Leave it."],
  ],
  flattening: [
    ["Marble", "*THUD* The book goes on the page. *POMF* I go on the book. Now it can not move."],
    ["Brew", "How long do you sit?"],
    ["Marble", "Until it stops."],
  ],
  drying: [
    ["Marble", "*SQUEAK SQUEAK* Turn. Look at the rug. Stop."],
    ["Brew", "Blink! Lamp at home turns too! Page is all warm!"],
    ["Marble", "It smells of drool."],
    ["Brew", "Yes. Smells of... Hmm."],
  ],
  biteMarks: [
    ["Brew", "Is done. Is whole page!"],
    ["Marble", "Good. We are done. Do not look at it."],
    ["Brew", "Marble. Page has little holes. On edge. Like teeth."],
    ["Marble", "A lot of things have teeth."],
    ["Brew", "These holes are my teeth. I try it. They fit."],
    ["Marble", "..."],
    ["Brew", "Other holes are little. Like your teeth."],
    ["Marble", "..."],
    ["Brew", "Marble. Who tear up page?"],
  ],
} satisfies Record<string, Line[]>;

// prettier-ignore
export const truthHints: Hint[] = [
  { done: "truthIntro", needs: ["partThree"], room: "living", say: ["We are home.", "Go to the page on the rug."] },
  { done: "knowsTape", needs: ["truthIntro"], room: "living", say: ["A sticky thing holds the fish up.", "Marble paps the fish picture."] },
  { done: "stuck", needs: ["knowsTape"], room: "realm", say: ["The tape sticks here. In the Realm it is a ribbon.", "Blink to the Realm. Marble takes the ribbon from the royal banner. She brings it to the page."] },
  { done: "booksStuck", needs: ["truthIntro"], room: "living", say: ["The page is bumpy. The blue book is heavy.", "Marble goes to the books."] },
  { done: "bookDown", needs: ["booksStuck"], room: "square", say: ["The blue book sticks here. In Smell City it goes up and down.", "Blink to Smell City. Ask Doris to send the blue one down."] },
  { done: "flat", needs: ["bookDown"], room: "living", say: ["Something went thump at home.", "Blink home. Marble takes the blue book to the page."] },
  { done: "sunHome", needs: ["truthIntro"], room: "realm", say: ["The page is wet. The Sun is warm. The Sun likes us.", "Blink to the Realm. Ask the Sun to shine on the page."] },
  { done: "dry", needs: ["sunHome"], room: "square", say: ["The lamp is warm now. It looks the wrong way. In Smell City it turns.", "Blink to Smell City. Marble paps the lighthouse."] },
  { done: "bites", needs: ["stuck", "flat", "dry"], room: "living", say: ["The page is fixed. Somebody can look at it. Close.", "Blink home. Go to the page."] },
  { done: "partFour", needs: ["bites"], room: "living", say: ["We know who did it.", "Talk to the page. Say who did it."] },
];
