/** Part Three, the Realm of Marble: everything said and everything clickable in Marble's imagination. */
import type { Room } from "./rules";
import type { Hint, Line, Spot, Topic } from "./script";

export const realmTalks = {
  sun: [
    {
      ask: "Why are you sad, Sun?",
      sets: "sunSad",
      until: "sunFree",
      answer: [
        ["The Sun", "I've been in here since the shop. Four walls, one switch. On. Off. On. Off."],
        ["The Sun", "The lock takes a ruby. I can see one from here. It just DANGLES there."],
        ["Marble", "I know that one. *PAP PAP* Every day. It comes back every day."],
      ],
    },
    {
      ask: "How is the sky?",
      needs: ["sunFree"],
      answer: [
        ["The Sun", "BIG! Nobody told me it was so BIG!"],
        ["The Sun", "I'll never forget this, Your Majesty. If you ever need a bit of warmth, just ask."],
      ],
    },
    {
      ask: "Can you shine on a wet page?",
      needs: ["truthIntro"],
      until: "sunHome",
      sets: "sunHome",
      answer: [
        ["The Sun", "For you? I'll get right back in that lamp. Just for a bit. Leave the door open."],
        ["Brew", "Now lamp has to look at rug. In my city  lamp turns!"],
      ],
    },
  ],
  knave: [
    {
      ask: "Open. It is me.",
      until: "castleOpen",
      answer: [
        ["The Knave", "Halt! Nobody enters the Castle of Cards without answering the riddle!"],
        [
          "The Knave",
          "'She's worth more than a knave and less than a king, or so says the king. She sits where she likes. She never says sorry.' Who is she?",
        ],
      ],
    },
    {
      ask: "Is it a king?",
      until: "castleOpen",
      answer: [["The Knave", "She! I said SHE! There's a king in the riddle ALREADY!"]],
    },
    {
      ask: "Is it an ace?",
      until: "castleOpen",
      answer: [["The Knave", "An ace doesn't sit anywhere. An ace hasn't got a bottom."]],
    },
    {
      ask: "Queen. The queen is ME.",
      until: "castleOpen",
      sets: "castleOpen",
      by: "Marble",
      answer: [
        ["The Knave", "Y-Your Majesty! I didn't recognise you! You're much... furrier than your card!"],
        ["Marble", "Tell the Baron to come to the window. I want to see him."],
      ],
    },
    {
      ask: "Is queen. Is Marble.",
      until: "castleOpen",
      by: "Brew",
      answer: [["The Knave", "Then let HER say so."]],
    },
  ],
  gary: [
    {
      ask: "Sir Gary. Your seal, please.",
      until: "sealGary",
      answer: [
        ["Sir Gary", "My royal seal? Not likely. The dragon's gate stays shut. More than my job's worth."],
        ["Marble", "*STAAAARE*"],
        ["Sir Gary", "Stare all you like, Your Maj. There's nothing up here I'd miss."],
      ],
    },
    {
      ask: "Your ring...",
      push: true,
      by: "Marble",
      until: "sealGary",
      answer: [["Sir Gary", "It's on a chain. Classy AND practical. Next."]],
    },
    {
      ask: "Your lance...",
      push: true,
      by: "Marble",
      until: "sealGary",
      answer: [["Sir Gary", "Go on, then. I've got no hands. I don't know why they gave me that."]],
    },
    {
      ask: "The last slice of wedding cake...",
      push: true,
      by: "Marble",
      needs: ["knowsCake"],
      until: "sealGary",
      sets: "sealGary",
      answer: [
        ["Sir Gary", "Steady. Steady now. That's the last bit."],
        ["Marble", "..."],
        ["Sir Gary", "She's saving that! It's got the ICING on!"],
        ["Marble", "..."],
        ["Sir Gary", "ALL RIGHT! Take the seal! Take it! Just step AWAY from the cake!"],
      ],
    },
  ],
  baron: [
    {
      ask: "Baron Fernando. Your seal.",
      until: "sealFernando",
      answer: [
        ["Baron Fernando", "Never. I have suffered. I have pruned. Nothing you do can hurt me any more."],
        ["Marble", "*STAAAARE*"],
      ],
    },
    {
      ask: "Your golden pot...",
      push: true,
      by: "Marble",
      until: "sealFernando",
      answer: [["Baron Fernando", "Gold drains terribly. Be my guest."]],
    },
    {
      ask: "Your watering can...",
      push: true,
      by: "Marble",
      until: "sealFernando",
      answer: [["Baron Fernando", "It's empty. Like the world."]],
    },
    {
      ask: "The little painting...",
      push: true,
      by: "Marble",
      needs: ["knowsPortrait"],
      until: "sealFernando",
      sets: "sealFernando",
      answer: [
        ["Baron Fernando", "Not that. Not KEITH."],
        ["Marble", "..."],
        ["Baron Fernando", "It's the only one where he's smiling!"],
        ["Brew", "Marble. He is sad now. I am sad now."],
        ["Baron Fernando", "Take the seal! Take it, you beautiful monster!"],
      ],
    },
  ],
  pirate: [
    {
      ask: "Pirate King. Your seal.",
      until: "sealAdmiral",
      answer: [
        ["Pirate King", "HA! I've nine legs and no fear! You'll not find my weakness, landcat!"],
        [
          "Pirate King",
          "And stay away from the treasure. There's nothing special in the treasure. Don't smell it.",
        ],
      ],
    },
    {
      ask: "Your big hat...",
      push: true,
      by: "Marble",
      until: "sealAdmiral",
      answer: [["Pirate King", "I've got a sock for best. Push away."]],
    },
    {
      ask: "Your chest of gold...",
      push: true,
      by: "Marble",
      until: "sealAdmiral",
      answer: [["Pirate King", "It's chocolate. And it's melted. Next!"]],
    },
    {
      ask: "The rubber duck...",
      push: true,
      by: "Marble",
      needs: ["knowsDuck"],
      until: "sealAdmiral",
      sets: "sealAdmiral",
      answer: [
        ["Pirate King", "That's... that's nobody. I've never seen that duck before."],
        ["Marble", "..."],
        ["Pirate King", "He can't swim! He only FLOATS!"],
        ["Marble", "..."],
        ["Pirate King", "COMMANDER QUACK! NO! Take the seal! Give him back!"],
      ],
    },
  ],
  dragon: [
    {
      ask: "Dragon. Where is our page?",
      until: "partThree",
      answer: [
        ["Dragon", "*VRRRRR* I FOUND IT. IT WAS ON THE FLOOR. EVERYTHING IS ALWAYS ON THE FLOOR."],
        ["Marble", "Give it back. *STAAAARE*"],
        ["Dragon", "I DO NOT BLINK. I HAVE NO EYELIDS."],
      ],
    },
    {
      ask: "Your gold...",
      push: true,
      by: "Marble",
      until: "partThree",
      answer: [["Dragon", "THAT IS GLITTER. I HAVE NEVER ONCE WANTED THE GLITTER."]],
    },
    {
      ask: "Your big jaws...",
      push: true,
      by: "Marble",
      until: "partThree",
      answer: [["Dragon", "THEY COME OFF. THERE IS A SET. ONE IS FOR CURTAINS."]],
    },
    {
      ask: "The very end of your tail...",
      push: true,
      by: "Marble",
      needs: ["knowsTail"],
      until: "partThree",
      sets: "partThree",
      answer: [
        ["Dragon", "NOT THE TAIL. THE TAIL GOES IN THE WALL."],
        ["Marble", "..."],
        ["Dragon", "IF IT COMES OUT OF THE WALL I WILL... I will..."],
        ["Dragon", "...vrr... so... sleepy..."],
        ["Brew", "Is asleep. Is little  when asleep."],
        ["Marble", "There is the last piece! And... what is that? What did it eat?"],
        ["Brew", "Is hair  Marble. Is cat hair. Is OUR hair."],
        ["Brew", "It eats our mess. Every day. Is nice dragon."],
        ["Marble", "...I want to go home now."],
      ],
    },
  ],
} satisfies Record<string, Topic[]>;

export const realmSpots = {
  realm: [
    {
      name: "inland sea",
      box: [370, 712, 600, 150],
      Brew: ["Is sea! Smells of salt. Smells of rug too. Hello  rug."],
      Marble: ["I told the sea to stay there. It stayed there."],
    },
    {
      name: "royal balcony",
      box: [640, 90, 380, 330],
      Brew: ["Outside is fancy here. Still birds. Hello  birds!"],
      Marble: ["I can see all of it from here. All of it is mine."],
    },
    {
      name: "dragon's gate",
      box: [30, 160, 280, 494],
      to: "pass",
      opens: "dragonGate",
      Brew: ["Smoke. And dust. It sleeps? Or it plays sleep?"],
      Marble: [
        "It has three locks. We need three seals. From Sir Gary. From the Baron. From the Pirate King.",
        "I will open it when I have three. Not before.",
      ],
    },
    {
      name: "Castle of Cards",
      box: [322, 204, 252, 450],
      talk: "knave",
      until: "castleOpen",
      Brew: [],
      Marble: [],
      wrong: ["The Knave", "No deliveries!"],
    },
    {
      name: "the open castle",
      box: [322, 204, 252, 450],
      when: "castleOpen",
      Brew: ["House is all cards. *WOBBLE* ...No. I do not push."],
      Marble: ["This is my castle. It is on my side."],
    },
    {
      name: "Baron Fernando",
      box: [446, 330, 92, 112],
      when: "castleOpen",
      talk: "baron",
      Brew: [],
      Marble: [],
      wrong: ["Baron Fernando", "Is that a gift? I don't accept gifts. I accept apologies."],
    },
    {
      name: "treasure chest",
      box: [390, 104, 116, 98],
      Brew: ["TREATS! They are gold now. Still treats?"],
      Marble: ["It is still too high. I am the QUEEN. Why is it still too high?"],
    },
    {
      name: "gift baskets",
      box: [346, 560, 80, 92],
      Brew: ["Ribbon! Paper! Who are presents for? Is me?"],
      Marble: ["There are bags in there. Nothing is in the bags. I checked all of them."],
    },
    {
      name: "tartan mountains",
      box: [600, 430, 476, 262],
      to: "giant",
      Brew: [],
      Marble: [],
    },
    {
      name: "royal banner",
      box: [1078, 104, 124, 158],
      Brew: ["Hello  fish. You have crown now. You still smell like paper."],
      Marble: ["A gold ribbon holds it up. The ribbon is sticky."],
    },
    {
      name: "Sun",
      box: [1060, 270, 120, 390],
      talk: "sun",
      Brew: [],
      Marble: [],
      wrong: ["The Sun", "That's not a ruby. I know a ruby when I've stared at one for six years."],
    },
    {
      name: "Sir Gary",
      box: [1186, 190, 134, 200],
      talk: "gary",
      opens: "sunFree",
      Brew: ["Somebody sleeps up there. Big bird! When sun comes  big bird wakes."],
      Marble: [
        "Sir Gary! He does not wake up. It is still night.",
        "The sun is in a cage. Nobody wakes up until it is out.",
      ],
      wrong: ["Sir Gary", "Is that for me? No? Then why are you showing me?"],
    },
    {
      name: "ruby",
      box: [1274, 380, 54, 58],
      until: "sunFree",
      Brew: ["Ball! You are red here. Hello  ball!"],
      Marble: ["It hangs there. It thinks I forgot. I did not forget."],
    },
    {
      name: "ice palace",
      box: [1400, 90, 200, 570],
      Brew: ["Is cheese house! *SLURP* Tongue stays. *SHLUP* Tongue comes back."],
      Marble: ["*HMMMM* Even here. I am the queen and it still hums."],
    },
    {
      name: "royal ship",
      box: [960, 712, 360, 150],
      to: "grotto",
      opens: "shipReady",
      Brew: ["Is box! Box is ship now. Best box."],
      Marble: ["It does not go. There is no wind. We need a big breath."],
    },
  ],
  giant: [
    { name: "the kingdom", box: [40, 150, 230, 504], to: "realm", Brew: [], Marble: [] },
    {
      name: "giant",
      box: [560, 250, 640, 400],
      Brew: ["Is human! Human is mountain now. Hello  mountain."],
      Marble: [
        "It breathes out and everything moves. It is a very big breath.",
        "I will go *PAT PAT* on its face later. It is far.",
      ],
    },
    {
      name: "forest of jumpers",
      box: [290, 300, 230, 354],
      Brew: ["Trees are jumpers. I sleep on this one. And this one. And this one."],
      Marble: ["All of these have my hair on them. So they are mine."],
    },
    {
      name: "little moon",
      box: [1290, 320, 180, 330],
      Brew: ["Little moon is warm. I like moon."],
      Marble: ["*PAP* On. *PAP* Off. *PAP* On. Good moon."],
    },
    {
      name: "slipper boats",
      box: [690, 700, 230, 90],
      Brew: ["Boats smell of feet. Hello  feet boats."],
      Marble: ["*WHAP* The left one is still sorry."],
    },
  ],
  grotto: [
    { name: "royal ship", box: [40, 250, 260, 480], to: "realm", Brew: [], Marble: [] },
    {
      name: "Pirate King",
      box: [1080, 300, 290, 260],
      talk: "pirate",
      Brew: [],
      Marble: [],
      wrong: ["Pirate King", "Tribute? Leave it by the plughole."],
    },
    {
      name: "treasure",
      box: [760, 540, 250, 120],
      Brew: ["Chocolate. And duck! Somebody loves duck."],
      Marble: ["It is gold. No. It is chocolate. It is not for cats."],
    },
    {
      name: "waterfall",
      box: [470, 100, 200, 540],
      Brew: ["This side hot. Other side cold. I go in middle. Is just wet."],
      Marble: ["*PAP SPLASH PAP SPLASH* It keeps coming. Where is it all coming from?"],
    },
    {
      name: "bubbles",
      box: [1380, 160, 190, 300],
      Brew: ["Soap is here too! Soap  stop following me."],
      Marble: ["*PAP POP PAP POP PAP POP* I like this place."],
    },
    {
      name: "loom",
      box: [700, 110, 210, 220],
      Brew: ["Doris! Hello  Doris! Doris is everywhere. You just look up."],
      Marble: ["The spider is up there. She is busy. Good."],
    },
  ],
  pass: [
    { name: "the kingdom", box: [40, 150, 230, 504], to: "realm", Brew: [], Marble: [] },
    {
      name: "Dragon",
      box: [560, 170, 440, 484],
      talk: "dragon",
      Brew: [],
      Marble: [],
      wrong: ["Dragon", "IS IT DUST? NO? THEN NO."],
    },
    {
      name: "tail",
      box: [1010, 520, 330, 130],
      Brew: ["Smells like lightning. Tail goes in wall. Lightning is in wall!"],
      Marble: ["Its tail goes in the wall. If the tail comes out, what does it do?"],
    },
    {
      name: "hoard",
      box: [330, 540, 220, 140],
      Brew: ["Glitter. Fluff. And hair ties! Hair ties are best game."],
      Marble: ["Those are MINE. I put those under things."],
    },
    {
      name: "knight's boots",
      box: [1390, 540, 170, 130],
      Brew: ["Shoes! These shoes meet a dragon."],
      Marble: ["Somebody ran out of these. I would run too."],
    },
  ],
} satisfies Partial<Record<Room, Spot[]>>;

export const realmScenes = {
  realmIntro: [
    ["Marble", "This is my place. Everything here does what I say."],
    ["Brew", "I have feather. Marble! I have FEATHER!"],
    ["Marble", "You smell things. You find out what they love. Then you tell me."],
    ["Brew", "Is good game! What do you do?"],
    ["Marble", "I go *STAAAARE*. Then the thing goes *SKRRT* off the edge."],
    ["Marble", "The dragon has the last piece. It has three locks. We need three SEALS."],
    ["Brew", "Sir Gary has one! Baron has one! Pirate King has one! They just give us?"],
    ["Marble", "No. But I can do it very slowly. *SKRRT*"],
  ],
  takeRuby: [["Marble", "*PAP PAP PAP* GOT it. It did not come back!"]],
  freeSun: [
    ["???", "*CLICK*"],
    ["The Sun", "The door's open. The door is OPEN!"],
    ["Brew", "Is morning! Marble makes morning!"],
    ["Sir Gary", "Oi! Who turned the sun on? I was asleep up here!"],
  ],
  smellCake: [
    ["Brew", "Feathers. And cake! Is one cake left. He sleeps by cake."],
    ["Brew", "He looks at cake. He looks at us. He looks at cake."],
  ],
  noWind: [
    ["Marble", "Ship. Go."],
    ["Brew", "..."],
    ["Marble", "I said go. Why does it not go?"],
    ["Brew", "Has no wind. Needs big breath. How do I put breath in thing? Hmm."],
  ],
  takeBag: [["Marble", "An empty bag. I checked. It is empty. Good."]],
  catchSnore: [
    ["The Giant", "*HHHHHNNNNNK...*"],
    ["Marble", "Wait... wait... *SNAP* It is in there."],
    ["Brew", "You catch snore! Snore wriggles!"],
  ],
  fillSail: [
    ["Marble", "Go, snore. Out."],
    ["The Giant", "*HHHHHHNNNNNNK!*"],
    ["Brew", "Ship goes! Smells of sleep! But ship goes!"],
  ],
  smellDuck: [
    ["Brew", "Chocolate. And little duck. Somebody hugs duck. A LOT."],
    ["Pirate King", "That's not mine."],
    ["Brew", "Duck has hat on. Has skull on hat. Like your hat!"],
  ],
  smellPortrait: [
    ["Brew", "Little painting. Smells of paint. And sad."],
    ["Brew", "Is leaf. Oh no. Is KEITH. Hello  Keith. Sorry  Keith."],
  ],
  openDragonGate: [
    ["Marble", "One. Two. Three. *CLICK* Now open."],
    ["???", "*CLUNK. CLUNK. CLUNK.*"],
    ["Dragon", "*VRRRRRRRR...*"],
    ["Brew", "Is hungry noise."],
    ["Marble", "Stay behind me. This is my place. I am not scared."],
  ],
  smellTail: [
    ["Brew", "Smells like lightning! Tail goes in wall!"],
    ["Brew", "I think ROAR comes in through tail. No tail  no roar?"],
  ],
} satisfies Record<string, Line[]>;

// prettier-ignore
export const realmHints: Hint[] = [
  { done: "realmIntro", needs: ["partTwo"], room: "realm", say: ["This is Marble's place. Marble is queen here.", "Look at things in the kingdom."] },
  { done: "sunSad", needs: ["realmIntro"], room: "realm", say: ["The sun is in a cage. It is sad.", "Ask the Sun why it is sad."] },
  { done: "sunFree", needs: ["sunSad"], room: "realm", say: ["The lock wants a ruby. A red thing hangs over there.", "Marble paps the ruby. Then she takes it to the Sun."] },
  { done: "knowsCake", needs: ["sunFree"], room: "realm", say: ["Sir Gary loves a thing up there. A nose can find it.", "Brew smells Sir Gary. He is up on the tower."] },
  { done: "sealGary", needs: ["knowsCake"], room: "realm", say: ["He keeps looking at the cake.", "Marble stares at Sir Gary. She pushes the cake."] },
  { done: "shipStill", needs: ["realmIntro"], room: "realm", say: ["There is a ship. It does not go.", "Marble goes to the royal ship."] },
  { done: "bagFilled", needs: ["shipStill"], room: "giant", say: ["The mountain has a very big breath. A bag can hold it.", "Marble takes a bag from the gift baskets. She takes it to the giant in the mountains."] },
  { done: "shipReady", needs: ["bagFilled"], room: "realm", say: ["There is a snore in the bag. The ship has no wind.", "Marble takes the snore to the royal ship."] },
  { done: "knowsDuck", needs: ["shipReady"], room: "grotto", say: ["The Pirate King says do not smell the treasure. So smell the treasure.", "Go on the ship. Then Brew smells the treasure."] },
  { done: "sealAdmiral", needs: ["knowsDuck"], room: "grotto", say: ["He loves that duck.", "Marble stares at the Pirate King. She pushes the rubber duck."] },
  { done: "castleOpen", needs: ["realmIntro"], room: "realm", say: ["She sits where she likes. She does not say sorry. Who is that?", "Marble goes to the Castle of Cards. She says she is the queen."] },
  { done: "knowsPortrait", needs: ["castleOpen"], room: "realm", say: ["The Baron says nothing hurts him. A nose can check.", "Brew smells Baron Fernando. He is at his window."] },
  { done: "sealFernando", needs: ["knowsPortrait"], room: "realm", say: ["The Baron still loves Keith.", "Marble stares at Baron Fernando. She pushes the little painting."] },
  { done: "dragonGate", needs: ["sealGary", "sealFernando", "sealAdmiral"], room: "realm", say: ["We have three seals. It has three locks.", "Marble goes to the dragon's gate."] },
  { done: "knowsTail", needs: ["dragonGate"], room: "pass", say: ["Where does the roar come from? Look at the very end.", "Brew smells the dragon's tail."] },
  { done: "partThree", needs: ["knowsTail"], room: "pass", say: ["The tail goes in the wall. It could come out of the wall.", "Marble stares at the Dragon. She pushes the end of its tail."] },
];
