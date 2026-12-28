/** Part Two, Smell City: everything said and everything clickable in Brew's imagination. */
import type { Flag, Room } from "./rules";
import type { Hint, Line, Spot, Topic } from "./script";

export const cityTalks = {
  exchange: [
    {
      ask: "Doris? Is that you up there?",
      answer: [
        [
          "Doris",
          "Smell City Telephone Exchange, dear. Eight lines, eight legs. How may I direct your call?",
        ],
        ["Marble", "The Bag. We want The Bag."],
        ["Doris", "I'd love to, but the wires are down. All I can hear is weather."],
      ],
    },
    {
      ask: "What makes the wires work?",
      needs: ["cityIntro"],
      until: "cableGiven",
      answer: [
        ["Doris", "A nice long bit of cable. They use it on the cranes, down at the harbour."],
        ["Doris", "Bring a light, dears. You can't see your own whiskers down there."],
      ],
    },
    {
      ask: "Can you hear The Bag?",
      needs: ["cableGiven"],
      sets: "riddle",
      answer: [
        ["Doris", "Shh. I've got it on line six. It's telling somebody the password."],
        [
          "Doris",
          "'It's the thing I'm most afraid of,' it says. 'When it happens, there's nothing left for me.'",
        ],
        ["Marble", "It is full of dust. What is it scared of?"],
        ["Brew", "What is not dust? I have smell for that. Is in notebook  maybe."],
      ],
    },
    {
      ask: "Can you send the big blue one down?",
      needs: ["truthIntro", "booksStuck"],
      until: "bookDown",
      sets: "bookDown",
      answer: [
        ["Doris", "The big blue one? That's the lift, dear."],
        ["Doris", "Going down. Mind your tails. In any world."],
        ["???", "*THUMP*"],
        ["Brew", "Thump is at home! In real room!"],
      ],
    },
  ],
  newsstand: [
    {
      ask: "What is new, Gary?",
      answer: [
        ["Gary", "Extra! Extra! Page torn up! City in shock! Local pigeon still engaged!"],
        ["Brew", "Who tear it?"],
        ["Gary", "Everybody says The Bag. Funny, though. Nobody saw it do the tearing. Only the tidying."],
      ],
    },
    {
      ask: "Who was out that night?",
      answer: [
        ["Gary", "The harbour master says he was at sea. All night. Never came ashore. Said it three times."],
        ["Marble", "He said it three times? I do not like that."],
      ],
    },
  ],
  captain: [
    {
      ask: "Hello, Captain.",
      answer: [
        ["Captain Cod", "Thirty years I've hung on a wall. Now I own a bar. It's a funny old city."],
        ["Marble", "*WHAP* That was me. You were on the wall."],
        ["Captain Cod", "I remember. It was the most anybody ever noticed me."],
      ],
    },
    {
      ask: "Do you have oil?",
      needs: ["cityIntro"],
      until: "watered",
      sets: "thirsty",
      answer: [
        ["Captain Cod", "Fish oil? Barrels of it. Nobody touches it till there's music, though. House rule."],
        ["Captain Cod", "And my singer won't sing. Says his throat's dry. Look at him. He's wilting."],
        ["Fernando", "I can't POSSIBLY perform like this. Bring me rain. Fresh rain. In a glass."],
      ],
    },
    {
      ask: "Can we have the oil now?",
      needs: ["watered"],
      until: "gateOpen",
      answer: [
        ["Captain Cod", "Fair's fair. Have the boss with the paws take the can off the end of the bar."],
      ],
    },
  ],
  singer: [
    {
      ask: "You sing?",
      answer: [
        ["Fernando", "I sing about loss. I have ONE song. It's called 'Keith'."],
        ["Brew", "Is song about... somebody I eat?"],
        ["Fernando", "You know EXACTLY who it's about, detective."],
      ],
    },
    {
      ask: "Did you see anything that night?",
      answer: [
        ["Fernando", "I saw the harbour master, right there at the counter, eating breakfast."],
        ["Brew", "But he says he is on boat. All night."],
        ["Fernando", "I'm a plant, darling, not a policeman. You'll need to prove it."],
      ],
    },
  ],
  harbourMaster: [
    {
      ask: "Where were you that night?",
      sets: "alibi",
      answer: [
        ["Admiral", "At sea! All night! Never came ashore!"],
        ["Brew", "You eat breakfast?"],
        ["Admiral", "At sea! ALL NIGHT! I don't even LIKE toast!"],
        ["Marble", "Nobody said toast."],
      ],
    },
    {
      ask: "You had toast. Then rain.",
      needs: ["caught"],
      until: "witness",
      sets: "witness",
      answer: [
        ["Admiral", "...It was only the one slice."],
        ["Admiral", "All right! I came ashore. I walked across the square. And I saw the page."],
        ["Brew", "You see The Bag tear it up!"],
        ["Admiral", "No. That's just it. When The Bag got there, it was ALREADY torn."],
        ["Marble", "Stop. No more questions."],
        ["Admiral", "I'll say so in court. The Bag came AFTER. You have my word, and my nine legs."],
      ],
    },
    {
      ask: "Is that your coat?",
      answer: [["Admiral", "My sea coat. Pure wool. It hasn't been dry since Thursday."]],
    },
  ],
} satisfies Record<string, Topic[]>;

export const citySpots = {
  square: [
    {
      name: "town square",
      box: [370, 712, 600, 150],
      Brew: ["City is on rug. Whole city!"],
      Marble: ["*PAT PAT* The ground holds still. Good."],
    },
    {
      name: "moon",
      box: [740, 130, 200, 190],
      Brew: ["Moon smells like cheese. How do I get up to moon?"],
      Marble: ["It is up high. It looks at me. I look at it."],
    },
    {
      name: "Hall Street gate",
      box: [40, 140, 260, 512],
      to: "hallstreet",
      opens: "gateOpen",
      Brew: ["Dust. Rust. Something goes in here with full belly."],
      Marble: [
        "*WHAP CLANG* It is shut. It is all rust. I do not know what is in there.",
        "It sticks. It needs oil.",
      ],
      wrong: ["Marble", "Is The Bag in there? You find out first. Then I open it."],
    },
    {
      name: "telephone exchange",
      box: [330, 204, 236, 450],
      talk: "exchange",
      Brew: [],
      Marble: [],
      wrong: ["Doris", "That won't carry a voice, dear."],
    },
    {
      name: "treats sign",
      box: [364, 104, 156, 74],
      Brew: ["TREATS! Treats are so big here!"],
      Marble: ["I looked behind it. There are no treats."],
    },
    {
      name: "the docks",
      box: [604, 430, 472, 262],
      to: "harbour",
      Brew: [],
      Marble: [],
    },
    {
      name: "news stand",
      box: [908, 432, 112, 160],
      talk: "newsstand",
      Brew: [],
      Marble: [],
      wrong: ["Gary", "I only take crumbs, love."],
    },
    {
      name: "Fish Bar",
      box: [1078, 104, 136, 158],
      to: "fishbar",
      Brew: [],
      Marble: [],
    },
    {
      name: "lighthouse",
      box: [1062, 276, 114, 386],
      Brew: ["Hello  big lamp. You are very warm. I am Brew."],
      Marble: ["*PAP* It turns. *PAP* It goes where I say."],
    },
    {
      name: "water towers",
      box: [1186, 200, 214, 506],
      Brew: ["Is our tree! Tree has water in it now. Hello  tree."],
      Marble: ["I can see all of it from up there. Good."],
    },
    {
      name: "bank",
      box: [1406, 210, 190, 450],
      Brew: ["Hello  fridge. You are big now. You still have cheese?"],
      Marble: ["*HMMMM* It hums here too. I am watching it here too."],
    },
    {
      name: "police station",
      box: [972, 712, 332, 150],
      Brew: ["Is box! Box is house now. Hello  box."],
      Marble: ["This is my box. It has walls. I like it."],
    },
    {
      name: "rain barrel",
      box: [250, 700, 120, 150],
      Brew: ["Rain in barrel. Tastes of roof."],
      Marble: ["There is sky in the water. I do not put my paw in. A glass can go in."],
    },
    {
      name: "evidence",
      box: [762, 788, 90, 68],
      Brew: ["Is still paper. Is still drool. I know."],
      Marble: ["I do not want to look at that."],
    },
  ],
  fishbar: [
    { name: "town square", box: [40, 150, 230, 504], to: "square", Brew: [], Marble: [] },
    {
      name: "Captain Cod",
      box: [660, 250, 220, 220],
      talk: "captain",
      Brew: [],
      Marble: [],
      wrong: ["Captain Cod", "That's no good to me. It's the singer who's thirsty."],
    },
    {
      name: "counter",
      box: [420, 470, 700, 184],
      Brew: ["Toast crumbs. Somebody eats here. I find all crumbs. Is good game."],
      Marble: ["I walked on it. Nobody stopped me."],
    },
    {
      name: "glasses",
      box: [440, 380, 130, 90],
      Brew: ["Glasses are all clean. No smell. Who are you  glasses?"],
      Marble: ["They are right on the edge. No paps. No paps. No paps."],
    },
    {
      name: "oil can",
      box: [980, 370, 100, 100],
      until: "gateOpen",
      Brew: ["Fish oil! Hello  oil! I put nose in. Nose does not fit."],
      Marble: ["The Captain is looking at me. He wants music first."],
    },
    {
      name: "Fernando",
      box: [1190, 230, 230, 330],
      talk: "singer",
      Brew: [],
      Marble: [],
      wrong: ["Fernando", "I asked for RAIN, not props."],
    },
    {
      name: "piano",
      box: [1190, 560, 330, 150],
      Brew: ["*PLINK PLINK* It sings! *PLONK PLONK* Other end sings different!"],
      Marble: ["*PLONK PLONK* It shouted. *PLONK PLONK PLONK* It shouted more."],
    },
    {
      name: "fish crates",
      box: [290, 700, 200, 150],
      Brew: ["Fish! Hello  fish. Hello  fish. Hello  fish."],
      Marble: ["They do not move. *PAP* They still do not move."],
    },
  ],
  harbour: [
    { name: "town square", box: [40, 150, 230, 504], to: "square", Brew: [], Marble: [] },
    {
      name: "harbour master",
      box: [1040, 330, 270, 240],
      talk: "harbourMaster",
      Brew: [],
      Marble: [],
      wrong: ["Admiral", "Bribes? In MY harbour? Not THAT sort, anyway."],
    },
    {
      name: "coat",
      box: [900, 370, 120, 230],
      Brew: ["Wool is wet. Is rain. Not sea."],
      Marble: ["It was hanging there like a person. *WHAP* It is a coat."],
    },
    {
      name: "crane",
      box: [470, 100, 330, 400],
      Brew: ["Goes up and up. How do I come down? Hmm. No."],
      Marble: [
        "It is dark. I can not see it. No paps.",
        "A big light would help. Somebody has to point it here.",
      ],
    },
    {
      name: "soap crates",
      box: [320, 560, 230, 150],
      Brew: ["Soap. Soap wants to wash me. Is not good game."],
      Marble: ["That is a lot of soap. It is for baths. Do not go near."],
    },
    {
      name: "fog",
      box: [1330, 200, 250, 260],
      Brew: ["Hello  fog. You go in my nose."],
      Marble: ["*PAP* It is still there. *PAP PAP PAP* It is still there."],
    },
    {
      name: "rowing boat",
      box: [1330, 560, 240, 130],
      Brew: ["Boat smells of old sandwich. Where is sandwich? I look under."],
      Marble: ["*SPLISH* It moves when I step on it. No."],
    },
  ],
  hallstreet: [
    { name: "town square", box: [40, 150, 230, 504], to: "square", Brew: [], Marble: [] },
    {
      name: "closed club",
      box: [640, 170, 310, 484],
      when: "zero",
      Brew: ["The Bag is quiet. Good night  Bag."],
      Marble: ["We are done with it. I am still watching it."],
    },
    {
      name: "club door",
      box: [640, 170, 310, 484],
      until: "zero",
      Brew: ["Is Vacuum closet! Is club now. Can I be in club?"],
      Marble: [
        "There is a little hole. It wants a secret word. And we need who saw it.",
        "Not yet. I want the word. I want who saw. Then I go in.",
      ],
    },
    {
      name: "doormat",
      box: [650, 690, 290, 70],
      Brew: ["Is that smell again. On mat too. I know you  smell!"],
      Marble: ["It is lying down already. Good mat."],
    },
    {
      name: "street clock",
      box: [350, 170, 130, 480],
      Brew: ["*TICK TICK* Hello clock. Is it dinner here?"],
      Marble: ["This one has two arms too."],
    },
    {
      name: "sleeping hotel",
      box: [1010, 160, 240, 494],
      Brew: ["*ZZZZ* Is human! Human is house now. Snores same."],
      Marble: ["It breathes in and out. I count it. It is fine."],
    },
    {
      name: "alley",
      box: [1300, 150, 260, 504],
      Brew: ["Is toast  far away. Hello  toast!"],
      Marble: ["It is dark and I can not see the end. No."],
    },
  ],
} satisfies Partial<Record<Room, Spot[]>>;

export const cityScenes = {
  cityIntro: [
    ["Brew", "I am Brew. I smell things. I have hat!"],
    ["Marble", "Why is there a hat on you?"],
    ["Brew", "You have hat too!"],
    ["Marble", "It is on ME? ...It is not moving. It can stay."],
    ["Brew", "Somebody here tear up page. Everybody says The Bag."],
    ["Marble", "Good. *WHAP WHAP* Then we go home."],
    ["Brew", "First we find its HOUSE. Then SECRET WORD. Then WHO SAW it. All smells go in notebook!"],
    ["Brew", "I put two smells together. Two right smells tell me thing. Is good game!"],
  ],
  clueDust: [
    ["Brew", "Dust. Old dust. Lots. Goes in notebook."],
    ["Marble", "It is a gate. It is shut. I do not like it."],
  ],
  clueCarpet: [
    ["Brew", "Carpet. But one long bit is clean. Somebody licks it?"],
    ["Brew", "Something big comes here. Eats all along. Goes in notebook."],
  ],
  clueDrool: [
    ["Brew", "Paper. Ink. And drool! Drool goes in notebook."],
    ["Marble", "Everybody has drool. It is nobody."],
  ],
  clueToast: [["Brew", "Toast crumbs! And butter. Somebody eats fast and goes. Goes in notebook."]],
  clueFish: [["Brew", "Fish! Is fish a clue? I like fish. Fish is clue."]],
  clueSoap: [
    ["Brew", "Soap. Smells of nothing. Nothing is very loud."],
    ["Brew", "Goes in notebook. Sorry  notebook."],
  ],
  clueWool: [
    ["Brew", "Wool. Coat is wet. Coat goes out in rain."],
    ["Admiral", "Sea spray! That's sea spray!"],
    ["Brew", "No. Is rain. Tastes of roof. Goes in notebook."],
  ],
  clueCat: [
    ["Brew", "Is that smell! Smell from page! Is all over mat."],
    ["Brew", "Smells warm. Like biscuit. Who are you? Goes in notebook."],
    ["Marble", "That one does not have to go in."],
  ],

  // What two smells mean together
  deduceHideout: [
    ["Brew", "Dust. And long clean bit on carpet..."],
    ["Brew", "Something comes at night. It eats dust. It eats more dust. It takes all dust home. In gate!"],
    ["Brew", "The Bag lives in HALL STREET!"],
    ["Marble", "Then I will open the gate. It sticks. Find me oil."],
  ],
  deducePassword: [
    ["Brew", "Dust and soap. I wash dust. What is there now?"],
    ["Brew", "No dust! Is all clean. The Bag has no food. The Bag is sad."],
    ["Brew", "Secret word is CLEAN!"],
    ["Marble", "I do not like that word."],
  ],
  deduceToast: [
    ["Brew", "Toast and wet wool. Somebody eats toast. Then goes in rain."],
    ["Brew", "Only one coat is wool. Is harbour master! He is not on boat!"],
    ["Marble", "He said a wrong thing. I will go and look at him."],
  ],
  deduceTruth: [
    ["Brew", "Drool. And that smell. Warm. Like biscuit."],
    ["Brew", "Has paws. Is small. Sleeps on... my cushion?"],
    ["Brew", "Marble. Smell goes to OUR HOUSE."],
    ["Marble", "No. It is a trick. Somebody put it there."],
    ["Brew", "Smells like us  Marble."],
    [
      "Marble",
      "I do not like this city. I do not know what anything is. We go to MY place. There is a dragon. The DRAGON did it.",
    ],
    ["Brew", "Is dragon friend?"],
  ],
  deduceEarly: [["Brew", "Drool and that smell... I almost know. First we talk to The Bag."]],
  needRiddle: [["Brew", "Dust and soap. They go together. But why? Somebody has to tell me more."]],

  // Getting things done
  turnBeam: [
    ["Marble", "*BONK* It turned. *WHAP WHAP* It turned more."],
    ["Brew", "Light goes to harbour! I see big hook now!"],
  ],
  takeCable: [
    ["Marble", "I can see it now. There is a long thing. *YOINK* Got it."],
    ["Brew", "Is so LONG. Is best string."],
    ["Marble", "No. Do not play with it. ...One time. Now stop."],
  ],
  giveCable: [
    ["Doris", "Oh, that's a good strong line. Hold on. Knit one, purl one..."],
    ["Doris", "There! The whole city's talking, and I can hear every word."],
  ],
  takeGlass: [["Marble", "I am taking a glass. No paps. NO paps. This is hard."]],
  fillGlass: [
    ["Marble", "*GLUG GLUG* The glass went in. My paw did not. Good."],
    ["Brew", "Tastes of roof!"],
  ],
  giveWater: [
    ["Fernando", "Mmm. Roof. With a cloudy finish."],
    ["Fernando", "Maestro. From the top. 'Oh, KEITH... you were the greenest of us all...'"],
    ["Captain Cod", "There's not a dry eye in the house. We're fish, but still."],
    ["Captain Cod", "Help yourself to the oil, Chief."],
  ],
  takeOil: [["Marble", "I will carry it. Brew will drink it."]],
  oilGate: [
    ["Marble", "Oil here. Oil there. *WHAP*"],
    ["???", "*SCREEEEE... CLICK*"],
    ["Brew", "Is Hall Street. Is where dust lives. Hello  dust."],
  ],
  bagMeeting: [
    ["???", "Password."],
    ["Brew", "Clean!"],
    ["???", "...Don't say it so LOUD. Come in, come in."],
    ["The Bag", "So. The detective, and the Chief. I wondered when you'd come."],
    ["Brew", "You tear up page! We find piece in you!"],
    ["The Bag", "I found it on the floor. I find EVERYTHING on the floor. That's all I do."],
    ["The Bag", "Your own witness says so. It was torn before I got there. I only tidy up."],
    ["Marble", "I do not believe it. It is a bag."],
    ["The Bag", "Take your zero. It gave me a stomach ache. But ask yourself one thing, detective."],
    ["The Bag", "Whose DROOL is it?"],
    ["Brew", "We have zero! ...But I think about drool."],
  ],
} satisfies Record<string, Line[]>;

// prettier-ignore
export const cityHints: Hint[] = [
  { done: "cityIntro", needs: ["partOne"], room: "square", say: ["This is a new place. It has a lot of smells.", "Look at things in the square."] },
  { done: "clueDust", needs: ["cityIntro"], room: "square", say: ["That gate is big. Something goes in there.", "Brew smells the Hall Street gate."] },
  { done: "clueCarpet", needs: ["cityIntro"], room: "square", say: ["Something walked on this carpet at night.", "Brew smells the town square."] },
  { done: "hideout", needs: ["clueDust", "clueCarpet"], room: "square", say: ["Two smells go together. Where does The Bag go at night?", "Open the notebook. Put dust with carpet."] },
  { done: "thirsty", needs: ["hideout"], room: "fishbar", say: ["The gate sticks. It needs oil. Fish have oil.", "Ask Captain Cod about oil. He is in the Fish Bar."] },
  { done: "glassFilled", needs: ["thirsty"], room: "fishbar", say: ["The singer wants rain in a glass.", "Marble takes a glass from the bar. She takes it to the rain barrel in the square."] },
  { done: "watered", needs: ["glassFilled"], room: "fishbar", say: ["Fernando is still dry.", "Marble takes the rain to Fernando in the Fish Bar."] },
  { done: "gateOpen", needs: ["watered", "hideout"], room: "square", say: ["We can have the oil now. The gate still sticks.", "Marble takes the oil can from the bar to the Hall Street gate."] },
  { done: "beam", needs: ["cityIntro"], room: "square", say: ["The harbour is dark. There is a big lamp in the square.", "Marble paps the lighthouse."] },
  { done: "cableGiven", needs: ["beam"], room: "harbour", say: ["Doris can not hear. She needs a long wire.", "Marble takes the cable from the harbour crane to the telephone exchange."] },
  { done: "riddle", needs: ["cableGiven"], room: "square", say: ["The wires work now. Doris can hear things.", "Ask Doris about The Bag. She is at the telephone exchange."] },
  { done: "clueSoap", needs: ["riddle"], room: "harbour", say: ["What is dust scared of? There is a lot of it at the harbour.", "Brew smells the soap crates."] },
  { done: "password", needs: ["riddle", "clueSoap", "clueDust"], room: "square", say: ["The Bag is scared of a thing. It makes dust go away.", "Open the notebook. Put dust with soap."] },
  { done: "clueToast", needs: ["cityIntro"], room: "fishbar", say: ["Somebody ate breakfast in the Fish Bar.", "Brew smells the counter in the Fish Bar."] },
  { done: "clueWool", needs: ["cityIntro"], room: "harbour", say: ["The harbour master has a wet coat.", "Brew smells the coat at the harbour."] },
  { done: "caught", needs: ["clueToast", "clueWool"], room: "harbour", say: ["Somebody ate breakfast. Then somebody got wet.", "Open the notebook. Put toast with wet wool."] },
  { done: "witness", needs: ["caught"], room: "harbour", say: ["The harbour master said a wrong thing.", "Ask the harbour master about the toast."] },
  { done: "zero", needs: ["gateOpen", "password", "witness"], room: "hallstreet", say: ["We have the house. We have the word. We have who saw. We can go in.", "Marble goes to the club door on Hall Street."] },
  { done: "clueDrool", needs: ["zero"], room: "square", say: ["Who has drool? There is still some on the paper.", "Brew smells the evidence in the square."] },
  { done: "clueCat", needs: ["zero"], room: "hallstreet", say: ["That doormat smells of somebody.", "Brew smells the doormat on Hall Street."] },
  { done: "partTwo", needs: ["zero", "clueDrool", "clueCat"], room: "hallstreet", say: ["There are two more smells for the notebook. One of them is the smell we know.", "Open the notebook. Put drool with the smell I know."] },
];

/** Brew's notebook: what each smell is called. */
export const clues = {
  clueDust: "Dust",
  clueCarpet: "Carpet, one clean bit",
  clueDrool: "Drool",
  clueToast: "Toast",
  clueWool: "Wet wool",
  clueSoap: "Soap",
  clueFish: "Fish",
  clueCat: "A smell I know",
} satisfies Partial<Record<Flag, string>>;
export type Clue = keyof typeof clues;

/** Said, in turn, when two smells have nothing to do with each other. */
export const wrongPairs = [
  "No. They do not like each other.",
  "Hmm. I try from other side. No.",
  "Nose says no.",
  "They are both good smells. But no.",
  "No. But I would eat it.",
];
