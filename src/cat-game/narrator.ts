/**
 * The Narrator: a grand voice who tells the cats' story over their heads. He is certain of
 * everything and usually wrong, he announces what happens next, and he minds when it doesn't.
 * The cats never hear him. Unlike them he uses long words, joined words and every comma going.
 * What he says when the player looks at something themselves is in looks.ts.
 * Why he works this way: docs/narrator-research.md. Keep each line under about 160 letters.
 */
import { laterLooks, looks, stares } from "./looks";
import type { Flag, Room } from "./rules";
import type { Cat, Spot } from "./script";

/** How often he speaks when a cat would have. */
export const CHANCE = 0.2;
/** How many of his remarks about things announce what happens next. */
const FORETELLS = 0.25;
// His verdict on the next click is guaranteed, so he starts a little less often to stay at CHANCE.
const CHANCE_AT_THINGS = CHANCE / (1 + FORETELLS);

/** What he says when a cat goes up to something. Each is said once. */
export const things: Record<Cat, Record<string, string>> = {
  Brew: {
    "the page":
      "Brew looked at the three wet pieces. He thought about the drool. I thought about changing the subject.",
    rug: "Brew sniffed the rug with the focus of a scholar. He had sniffed it that morning, too. The findings had not changed.",
    window:
      "Brew gazed out at the wide world and wondered about his place in it. No, he didn't. He was looking at a bird.",
    door: "The door represented the unknown. Brew, who had not been told this, licked it a little.",
    books:
      "Brew admired the great works of literature. If I may say so, some of us are trying to add to them.",
    plant: "Brew regarded the plant as an old friend. The plant regarded Brew as a crime scene.",
    baskets: "Brew looked in the baskets for a clue. He found a sock, and considered the matter closed.",
    "treat jar":
      "Here stood the treat jar, a symbol of longing. It is quite a subtle symbol. Brew was looking straight through it.",
    sofa: "Under the sofa lay the secrets of the household. Brew put his whole arm in and retrieved none of them.",
    cushion:
      "Brew approached the cushion on which, an hour earlier, he had slept through what would have been a wonderful opening scene.",
    lamp: "Brew stood in the lamplight, wrestling with a difficult truth. The difficult truth was that he was warm.",
    "fish picture":
      "Brew studied the picture closely. An art lover, you might think. You might go on thinking it, if you didn't know him.",
    "cat tree":
      "Brew checked that the cat tree was still his. It was the third time today, and I had cleared my throat for something else.",
    "dangly ball":
      "Brew greeted the ball. The ball said nothing. By the standards of tonight's cast, that is professionalism.",
    fridge:
      "Brew pressed his nose to the fridge, a cold and humming monument to everything he could not open.",
    note: "It was a note, written in plain English. Brew admired the corners.",
    cereal:
      "High on the fridge sat the cereal, waiting patiently for its part in the story. Some of us know how to wait, Brew.",
    "cardboard box":
      "I had written four paragraphs about that box. Brew got in it, got out of it, and said it was good two ways.",
    "torn corner":
      "Brew bent over the torn corner, and at last the investigation was under way. I'd like us all to remember this feeling.",
    "spilled cereal":
      "Brew looked upon the ruin of the cereal and saw how brief all things are. Then he ate one. I saw you, Brew.",
    "Vacuum's closet":
      "Brew paused at the closet with something like regret. It is called growth. I put it there on page ninety.",
    closet:
      "Brew stood before the closet and felt afraid. That was correct. Well done, Brew. That's exactly what it's for.",
    clock: "Brew asked the clock whether it was dinner time. I could have told him. Nobody asks me.",
    umbrellas:
      "Brew searched the umbrellas for rain. It was wrong in so many ways that I have decided to let him have it.",
    shoes:
      "Brew read the shoes as you or I might read a novel. It's nice that someone in this flat reads something.",
    floorboard:
      "Brew stepped on the loose floorboard. There were eleven others. There are always eleven others, and he always finds it.",
    cupboards:
      "Behind those doors stood forty tins, each a mystery. Brew resolved to solve them in order, starting with whichever was nearest.",
    toaster: "Brew admired his reflection in the toaster and took it for a different, wider cat.",
    sink: "Brew looked into the sink and found his old bowl. For a moment he remembered being small. I didn't write that. It was just there.",
    kettle: "The kettle was not important to the story. Brew gave it his full attention.",
    oven: "Brew peered into the dark oven, as a hero peers into the abyss. He was hoping it would be cheese.",
    bin: "There are eleven beautifully described objects in this kitchen. Brew's favourite was the bin.",
    "food bowls":
      "The bowls were empty. Brew looked again from another angle, in case hunger was a matter of perspective.",
    "balcony door":
      "Brew leaned on the balcony door with his whole weight, which is the one thing about him nobody has ever doubted.",
    mirror:
      "Brew met his own gaze and asked the oldest question there is: who is that, and does he want to play?",
    "bathroom sink":
      "Brew sniffed the sink and detected mint, soap and sock. In fairness, that is an accurate review.",
    radiator:
      "Brew pushed the radiator knob with his face. It is how he does most things, and I've stopped bringing it up.",
    towel: "The towel hung there, clean and folded. It had perhaps a minute left of either.",
    toilet:
      "Brew looked fondly at the large water bowl. There are some subjects on which a narrator simply turns the page.",
    toothbrush:
      "The toothbrush hung just out of reach, in the web. Brew smelled it from below and pronounced it loud.",
    bathtub:
      "Brew remembered the bubbles. He had caught one, once. It was the happiest afternoon of his life, and it lasted a second.",
    "bath plug":
      "It was a bath plug on a silver chain. Remember it. I'm looking at you, since there's no use looking at Brew.",
    wardrobe:
      "Brew entered the wardrobe, as so many have before him, and found not a magical land but eleven jumpers. He was delighted.",
    poster:
      "It was a picture of the whole wide world. Brew wanted to know how to get it down so that he could roll it.",
    bed: "Brew considered the bed, and the bed considered Brew. They had an understanding. It involved the human having no blankets.",
    slippers:
      "Brew breathed in the slippers. There are no words for it. There are, actually. I've crossed them out.",
    human: "The human slept on, unaware that they were being sniffed by the hero of this story.",
    nightstand:
      "Brew knew there was something in the drawer. He could not open drawers. Tragedy has been built on less.",
    "bedside lamp":
      "It was a smaller lamp. Brew loved it exactly as much as the larger one. I find that rather moving, and I don't want to discuss it.",
    torch:
      "Brew found the torch asleep. That isn't how torches work, but he'd lowered his voice, and I hadn't the heart.",
    city: "Brew looked out over the city, and every smell in it looked back. Hold on to this one. I do something with it later.",
    "flower pots": "Brew discovered dirt. Not a clue in the dirt, you understand. Just the dirt.",
    "washing line":
      "Brew counted the socks and felt sorry for the odd one. It's a small thing. The whole plot hangs on it, but it's a small thing.",
    deckchair: "Brew sniffed the deckchair and remembered the summer. It had been a Wednesday.",
    "town square":
      "The detective knelt upon the wet street and found that it was carpet. A lesser narrator would have hidden that better.",
    moon: "The moon hung over the city like a coin nobody would lend him. Brew wondered whether it was cheese. So much for the mood.",
    "Hall Street gate":
      "The gate was locked, as gates are when something is behind them. Brew told it hello.",
    "treats sign":
      "TREATS, said the sign, in letters nine feet high. I asked for something moody. The detective was consulted instead.",
    lighthouse:
      "The lighthouse swept its lonely beam across the rain. Brew stood in it, because it was warm.",
    "water towers":
      "In a city of a thousand lies, the water towers were one thing the detective could trust. He had scratched them personally.",
    bank: "The bank held the fortunes of the whole city. The detective pressed his nose to the steel and asked after the cheese.",
    "police station": "The police station was a box. I'd like to say it was a figure of speech.",
    "rain barrel":
      "Rain filled the barrel, drop by weary drop. The detective tasted it and said it was roof. Nobody can teach that.",
    evidence:
      "The detective studied the evidence. The evidence, if I may say so, had his teeth marks in it. Did I say that aloud?",
    counter: "A single crumb lay upon the counter, and it told a whole story. The detective ate the story.",
    glasses: "The glasses stood in a row, spotless. The detective introduced himself to each of them.",
    "oil can":
      "The oil gleamed in the dim light of the bar. The detective tried to get his whole nose in, in the name of justice.",
    piano:
      "The detective sat down at the piano. That is, he sat down on the piano. It was very nearly a tune.",
    "fish crates":
      "Three crates of fish. The detective recorded them as evidence, then as more evidence, then as lunch.",
    coat: "The coat hung there, dripping. It knew something. In this town even the coats know something, and only the cat smells of toast.",
    crane:
      "The crane loomed out of the fog. The detective followed it upwards with his eyes until he had to sit down.",
    "soap crates": "Soap. The detective had faced liars, thieves and thunder, but never this.",
    fog: "The fog came in quietly. The detective breathed it, sneezed, and apologised to the harbour.",
    "rowing boat":
      "Somewhere in that boat there had once been a sandwich. It was the coldest case of his career.",
    "closed club":
      "The club was shut, and its secret was out. The detective wished it good night. He's better at this than the job needs.",
    "club door":
      "Behind that door sat the most feared figure in the city. The detective asked whether there was a membership form.",
    doormat:
      "The smell on that mat was very familiar indeed. The detective frowned. I looked at the ceiling and hummed.",
    "street clock":
      "The clock said ten past dinner. It says so in every world. I thought that was rather good, and nobody's mentioned it.",
    "sleeping hotel":
      "The hotel breathed in, and the hotel breathed out. The detective said it reminded him of someone. Give him time.",
    alley: "It was the kind of alley that people don't come back from. The detective smelled toast in it.",
    "inland sea":
      "The royal advisor stood before a glittering sea and declared that it smelled of rug. He's not wrong. He might have been kind.",
    "royal balcony":
      "From here the queen addressed her people. The royal advisor used it to say hello to birds.",
    "dragon's gate":
      "Smoke curled beneath the dreadful gate. The royal advisor asked if the dragon was only playing. It wasn't. It really wasn't.",
    "the open castle":
      "The castle was made entirely of cards. The royal advisor did not push one. I have never been prouder of anybody.",
    "treasure chest":
      "Within lay the riches of the realm. The royal advisor asked whether they were still treats. It's all he's ever asked.",
    "gift baskets":
      "Gifts had arrived from every corner of the kingdom. The royal advisor preferred the ribbon.",
    "royal banner":
      "The noble banner stirred in the breeze. 'Hello, fish,' said the royal advisor, and the mood was gone.",
    "Sir Gary":
      "High on the tower slept a griffin of legend. The royal advisor waved. You mustn't wave at legends. It confuses them.",
    ruby: "The ruby glowed with an ancient and terrible light. The royal advisor called it 'ball'.",
    "ice palace":
      "The royal advisor licked the ice palace. I'd written a line for exactly this. It just said 'don't'.",
    "royal ship":
      "The royal ship stood ready, the finest vessel in the fleet. The royal advisor could see the word 'fragile' on it.",
    giant:
      "The giant slumbered, vast as a mountain range. The royal advisor knew that smell. It was home, and breakfast.",
    "forest of jumpers":
      "The forest was dark and deep and machine washable. The royal advisor lay down in it at once.",
    "little moon":
      "Even here there was a lamp, and even here he loved it. It's nice when a character is consistent.",
    "slipper boats":
      "Two boats lay at anchor, smelling of feet. The royal advisor breathed in deeply. I breathed through my mouth.",
    treasure:
      "Among the gold lay one small duck, loved nearly flat. The royal advisor noticed it before I did. I've made a note.",
    waterfall:
      "The great falls thundered down, hot and cold together. The royal advisor stood in the middle and reported that it was wet.",
    bubbles:
      "Even in a pirate's cave there was soap. The royal advisor began to suspect that it was following him personally.",
    loom: "High above, someone was weaving the fates of all. The royal advisor said, 'Hello, Doris.' You could at least look worried.",
    tail: "The dragon's tail ran into the very rock and crackled with power. I believe they're about nineteen pounds to replace.",
    hoard:
      "Generations of plunder lay heaped upon the stone. The royal advisor asked if anyone was using the hair ties.",
    "knight's boots":
      "The boots were all that remained of a brave knight. The royal advisor learned a good deal about him, mostly from the left one.",
    "blue book":
      "The blue book had waited nine years for a reader. It is about to be sat on. I try not to take these things personally.",
  },
  Marble: {
    "the page":
      "Marble looked at what was left of the page. It needed to be stuck, flat and dry. She needed somebody to say it was all right.",
    rug: "Marble struck the rug, and struck it again, until it lay quite flat. It had been flat to begin with. She felt better.",
    window:
      "Marble struck the window, and the entire outside world stayed exactly where it was. She took this as a victory.",
    door: "Marble hit the door that stood between her and her destiny. Her destiny, I should mention, opens inwards.",
    books:
      "Marble eyed the books. Any one of them might fall on her. Several contain ghosts, but it was the falling that worried her.",
    plant:
      "Marble approached the plant with care. It had grown a quarter of an inch since Tuesday, and nobody would listen to her.",
    baskets:
      "Something rustled in the basket, and Marble dealt with it. It was a basket. That is simply the noise they make.",
    "treat jar":
      "The jar was up high, looking down on her. Marble felt this was deliberate, and has asked me to write it down.",
    sofa: "Marble arranged the sofa with her claws. It had cost six hundred pounds. It now looks as though it cost eighty.",
    cushion: "Marble subdued the cushion. No one had asked her to. No one ever asks, she thought bravely.",
    lamp: "Marble hit the lamp, and the light moved. I could tell you that this comes up again later. I've said too much.",
    "fish picture":
      "Marble looked at the fish. The fish looked at Marble. I've built the whole first act on this, so do please look away.",
    "cat tree":
      "Marble sharpened her claws, as warriors do before a battle. The battle was with the tree. The tree is losing.",
    "dangly ball":
      "Marble struck the ball, and it came straight back. There's a lesson in that about anger. She hit it again.",
    fridge:
      "The fridge hummed. Marble knew that things which hum are planning something. The fridge was planning to keep some milk cold.",
    note: "Marble moved the note one inch to the left. It had said nothing of importance, and now it said it slightly further over.",
    cereal:
      "The cereal sat above her, smug and out of reach. Its day will come. I probably shouldn't tell you which one.",
    "cardboard box":
      "In the box, nothing could get behind her. It was the safest place in the world. I'm not going to make a joke about that.",
    "torn corner":
      "Marble looked at the torn corner and went very still. I'd remember that, if I were you. I'm not, of course. I'm paid by the word.",
    "spilled cereal":
      "The mighty cereal had fallen, and Marble looked down upon it for a change. She had been so good about the pigeon.",
    "Vacuum's closet":
      "Marble watched the closet. The danger had passed, but somebody ought to keep an eye on it. It is tiring, being somebody.",
    closet:
      "Marble stood before the closet door and was not afraid. She asked me to say so. She asked me to say so twice.",
    clock:
      "The clock had two arms and used them when nobody was looking. Marble had been awake for days gathering proof.",
    umbrellas:
      "The umbrellas were standing close together, whispering. In the interests of public safety, Marble ended the meeting.",
    shoes:
      "Marble searched the shoes for intruders. There were none. There are never any, and that is how she knows it's working.",
    floorboard:
      "The floorboard shrieked. Marble had been saying for years that somebody ought to look at that floorboard.",
    cupboards: "Marble opened the second cupboard, alone, in the way that others might open a diary.",
    toaster:
      "The toaster is, statistically, among the calmer appliances. Marble had stopped trusting statistics.",
    sink: "Drip, went the tap. Marble hit it. Drip, went the tap. I've had writing partnerships that went much the same way.",
    kettle:
      "Each morning the kettle screamed, and each morning the human poured it a drink. Marble could make no sense of these people.",
    oven: "Marble found a cat in the oven door, and stared until it backed down. They backed down together. I'm calling it a draw.",
    bin: "The bin opened its mouth, and Marble stepped back. In the story as written, she's the brave one. We'll get there.",
    "food bowls":
      "At the centre of Marble's bowl was a small gap. Around it lay a full day's food. The word 'starving' was used.",
    "balcony door":
      "One latch, one paw, and a door that needed a push from somebody heavier. I'm not sure how much more clearly I can put this.",
    mirror:
      "Marble faced herself in the mirror and refused to blink first. We were there for some time. I had a biscuit.",
    "bathroom sink":
      "Marble fitted the sink perfectly. For a moment every side of the world was touching her at once, and it was quiet.",
    radiator: "The radiator ticked. Marble let it tick. I want you to understand what that cost her.",
    towel:
      "The towel was hanging straight. Marble inspected it, found no fault, and will be back to correct that.",
    toilet:
      "The great white beast roared and could not leave its room. Marble slept better knowing it. She checks most nights.",
    toothbrush: "Marble did not hit the spider's web. It was the hardest thing she'd ever not done.",
    bathtub:
      "Marble would not speak about the bath. I have the full account here, with diagrams. I shall put it away.",
    "bath plug":
      "It was shiny, and it dangled, and it belonged to somebody else. Marble was only human. I'll rephrase that.",
    wardrobe:
      "Marble sat beside the wardrobe, and not in it. Once, for a whole afternoon, somebody had forgotten her. Let's move on.",
    poster: "It was a planet, eight thousand miles across. It kept still, so Marble had no quarrel with it.",
    bed: "Marble slept in the exact middle of the bed, from where she could see the door. She has never told anyone why. Nor will I.",
    slippers:
      "Marble defeated the left slipper. The right slipper had seen everything and would have to live with it.",
    human:
      "Marble laid one paw on the sleeping face, to be sure. It was warm, and it was breathing. She checks every night.",
    nightstand:
      "Marble searched the drawer thoroughly. Later the human would ask who had been in it, and Marble would look at Brew.",
    "bedside lamp":
      "On. Off. On. Off. At last, something that did as it was told. I know precisely how she felt.",
    torch:
      "Marble clicked the torch, and nothing happened, and she clicked it again. We call that perseverance until about the ninth time.",
    city: "The city was enormous, and Marble could not watch all of it at once. She did try. She gave it a good minute.",
    "flower pots":
      "Marble moved the earth from inside the pot to outside the pot. Gardeners call this something. It isn't 'gardening'.",
    "washing line":
      "The washing waved, and Marble did not wave back. You can't be too careful with trousers.",
    deckchair:
      "The deckchair had once closed on somebody without warning. Marble alone had taken it seriously.",
    "town square":
      "The Chief patted the city, and the city held still. You could learn something from the city.",
    moon: "The moon watched the Chief, and the Chief watched the moon. One of them had been doing it for four billion years.",
    "Hall Street gate":
      "The gate was rusted shut. The Chief hit it, in case that was how gates worked. Now and then, annoyingly, it is.",
    "treats sign":
      "The Chief looked behind the sign and found no treats. She'd seen a lot of things in this town. That one hurt.",
    lighthouse:
      "At a tap from the Chief, the great light swung out over the dark water. You see? You see what happens when we all join in?",
    "water towers":
      "From up there the Chief could see the whole city, and it could see her. It was best that everybody knew where they stood.",
    bank: "The bank hummed. The Chief had a theory about humming, and the theory was getting bigger.",
    "police station":
      "The Chief ran the city from a box. It had four walls and one way in. She'd interviewed several boxes for the post.",
    "rain barrel":
      "There was a whole sky in the barrel. The Chief kept her paw out of it. You never know how deep a sky goes.",
    evidence:
      "The Chief would not look at the evidence. 'Curious,' I'd have said, had I been the sort of narrator who gives things away.",
    counter:
      "The Chief walked the length of the counter while the bar fell silent. It was a very good entrance. She'd come in twice.",
    glasses:
      "Eleven glasses, an inch from the edge. The Chief's paw rose. The Chief's paw was lowered. I had to sit down.",
    "oil can":
      "The Chief eyed the oil can under the Captain's gaze. In this town you didn't take the oil before the music. Nobody knew why.",
    piano:
      "The Chief crossed the piano from left to right, then from right to left. The critics would later call it 'both'.",
    "fish crates":
      "The Chief tapped a fish, to be certain. It was certain. She tapped the next one. There are forty in a crate.",
    coat: "It stood in the shadows, tall and dripping and silent. It was a coat. The Chief is entitled to one of those a night.",
    crane:
      "The crane was lost in darkness. The Chief doesn't hit what she can't see. If only there were a large lamp in this city. Hm.",
    "soap crates":
      "Two hundred bars of soap. The Chief walked past them quickly, like someone passing a house they used to live in.",
    fog: "The Chief hit the fog. The fog didn't mind. Of everything in this story, I think that upset her most.",
    "rowing boat": "The boat moved under the Chief's paw. Floors, in her opinion, had one job.",
    "closed club":
      "The case was closed, and the club with it. The Chief would drive past now and then. She has no car. She'd still do it.",
    "club door":
      "The door had a slot for a password, and for a password you need a clue. I'm speaking to the room in general.",
    doormat: "The Chief told the detective that the mat was not important. She said it quite quickly.",
    "street clock":
      "Another clock, another pair of arms. The Chief made a note of the similarities. It's a long note.",
    "sleeping hotel":
      "The Chief counted the hotel's breaths, in and out. She'd never tell you why. It's the same reason she sleeps in the middle.",
    alley:
      "The alley was long and dark, and the Chief didn't go down it. That's not cowardice. That's having read one of these before.",
    "inland sea":
      "The queen told the sea to stay where it was, and it did. This is how a ruler begins to get ideas.",
    "royal balcony":
      "The queen looked out over a land where nothing moved without permission. It was the most peaceful view in the world.",
    "dragon's gate":
      "Three locks, and so three seals. I like a list. People know where they are with a list. Some people.",
    "the open castle":
      "The castle belonged to the queen again, and it had only taken one riddle, to which the answer was herself.",
    "treasure chest":
      "Even in a world she had invented, the treats were too high. I'd like you to think about that. She certainly was.",
    "gift baskets":
      "The queen inspected the bags and found that they contained nothing whatsoever. Perfect. Nothing was hiding in them.",
    "royal banner":
      "The banner hung by a single golden ribbon. I'm only describing it. A narrator's allowed to describe a ribbon.",
    "Sir Gary":
      "The queen called up to the sleeping knight. He would not wake till sunrise, and the sun was in a cage. I'm rather pleased with that.",
    ruby: "Queen and ruby faced each other once more. In the other world it's a toy on a string. We won't tell her.",
    "ice palace":
      "It was her palace and her kingdom, and still the thing hummed. Uneasy lies the head, and so on.",
    "royal ship":
      "The queen ordered the ship to sail, and the ship did not. There was a pause. I wouldn't have liked to be the ship.",
    giant:
      "The giant drew breath, and the whole land leaned towards it. A breath like that might fill a sail. I'm thinking aloud.",
    "forest of jumpers":
      "Every tree in the forest bore the queen's own hair. It's how the nobility used to mark a boundary. Some still do.",
    "little moon": "The queen turned the moon on and off again. There are gods who've been less thorough.",
    "slipper boats":
      "The left boat trembled at the sight of the queen. News travels quickly between slippers.",
    treasure:
      "It looked like gold and it was chocolate, which cats must not have. The queen left it alone. She can be sensible, you know.",
    waterfall:
      "The queen struck the waterfall, and more of it came. She struck that, too. I've cancelled my afternoon.",
    bubbles: "Pop. Pop. Pop. For the first time in the whole story, everything she hit stayed hit.",
    loom: "The Weaver of Fates looked down and gave the queen a nod. One controlling interest recognises another.",
    tail: "The dragon's tail vanished into the wall. The queen wondered what would happen if it came out. Finally, somebody's wondering.",
    hoard:
      "There, in the dragon's hoard, lay every hair tie she had ever hidden. Eleven. She counted them. So had I.",
    "knight's boots":
      "The knight had left at speed and without his boots. The queen thought it the most sensible thing in the whole legend.",
    "blue book":
      "Marble weighed the book in her paw. It was heavy, and it did not move. No finer review has ever been written.",
  },
};

/** What he says before a scene. The scene then plays as usual. */
export const beforeScenes: Record<string, string> = {
  intro: "Once upon a time there was a page, and it was perfect. I'd only left it alone for a minute.",
  smellCorner:
    "And so it began, as all great investigations begin, with somebody putting his nose directly on the evidence.",
  smellPicture: "Brew lifted his head. He had it. Quickly, everyone look surprised.",
  tooHigh: "Marble leapt, as heroes leap, and landed, as heroes land when they are nine inches tall.",
  moveBox:
    "Marble would need something to stand on. The answer had been in the room the whole time, wearing the word 'cardboard'.",
  pieceFalls: "It fell slowly. I asked for it to fall slowly. I hope everybody was looking.",
  hallIntro:
    "Beyond the door lay the hall, and in the hall lay danger, and I had prepared a very good silence for this moment.",
  creak: "Nobody was to make a sound. It was vital that nobody made a sound. Brew put his foot down.",
  placeTorch: "Light, then. I've been saying so since the door opened.",
  placeCereal: "The trap was laid. It was a very good trap, made of breakfast.",
  placeCushion:
    "Quiet at last. It took a cushion, a towel and a short negotiation, but what in life doesn't?",
  toastDown:
    "Marble pressed the lever and changed the course of the story. She thought she was only hitting a toaster. They always do.",
  smellToast: "Now, there are several ways to carry a smell from one room to another. Brew chose his face.",
  armInWay: "But an arm lay across the drawer. I put it there myself, and I'm not at all sorry.",
  rollOver: "Brew crept to the bedside, smelling powerfully of toast. This works. I checked it with someone.",
  torchFalls:
    "The arm was gone, and the drawer stood undefended. Marble opened it gently. No. I see. Not gently.",
  giveString:
    "It was the best string she had. I'd like it on record that somebody in this story gave something up.",
  takeBatteries:
    "All Marble had to do was pick up a toothbrush. I said to myself, surely nothing can go wrong with a toothbrush.",
  fixTorch:
    "There was a click, and there was light. Others have done it with more ceremony, but not in a bedroom at midnight.",
  takeString: "Marble parted with a piece of her private collection. We'll keep this brief. She'd prefer it.",
  takeSock: "And here is the sock! Do you know how long I've been carrying that sock?",
  myCushion:
    "Two cats, one cushion. Wars have started over less, and been written about by people with far more help.",
  radiatorOn: "Somewhere behind the wall, the pipes began to stir. I do enjoy a bit with pipes.",
  warmTowel: "Brew had one duty tonight, and it wasn't this. But look at him. Go on, then.",
  takeCushion:
    "The cushion had served in the living room for six years. That night it was called to the front.",
  lean: "Brew put his shoulder to the door and pushed. All he needed was a friend. This part's rather lovely, if somebody would fetch her.",
  openBalcony:
    "One to push and one to strike. I've been waiting an entire kitchen for those two to work that out.",
  giveSock:
    "The Admiral had been without his ninth leg for a year. Nobody had liked to tell him the usual number.",
  givePlug:
    "Marble carried the silver chain out into the night, to a pigeon in love. I promise this all joins up.",
  smellGreen:
    "They stood nose to leaf, the victim and the culprit. If you've a handkerchief, now's the time.",
  pigeonRaid:
    "What followed was meticulously planned, by me, over several weeks. Please don't let any cats near it.",
  takeCereal:
    "It had taken a bird, a wedding, a sock and an apology, but the cereal was hers. I'm exhausted.",
  openCloset:
    "Light. Food. Quiet. Everything was ready, and everyone was brave. One of them was brave behind the other.",
  cityIntro:
    "Now this is more like it. Rain, shadows, a city with a secret. Try to stand somewhere moody, both of you.",
  clueDust:
    "The detective took out his notebook. He couldn't write, of course. We don't mention it. He's so proud of the notebook.",
  clueCarpet:
    "There was something odd about the street, and only a nose like his could find it. I'll admit he has a good nose.",
  clueDrool:
    "Whose drool was it? The question hung in the air. The Chief began to talk about something else.",
  clueToast: "Every criminal makes one mistake. This one had made it with butter.",
  clueFish: "This is not a clue. I'd like to be clear that at no point did I call it a clue.",
  clueSoap:
    "The detective approached the soap. He'd known, when he took this job, that there would be days like this.",
  clueWool: "The coat had an alibi, and the coat was wet. Oh, I do like this bit.",
  clueCat: "He knew that smell. He'd known it all his life. I've been dreading this doormat.",
  deduceHideout: "Slowly, two ideas moved towards each other across a very large empty space.",
  deducePassword:
    "And then he had it. I said he would. Some of you had doubts, and I'll be honest, I had several of them.",
  deduceToast:
    "You can hide the truth from the law and you can hide it from the papers. You can't hide toast from Brew.",
  deduceTruth: "I had hoped he'd be a little worse at this. Well, there's nothing for it now.",
  turnBeam: "The light turned, and for once it turned because somebody did the thing I was hinting at.",
  takeCable: "Up went the paw and down came the cable. It isn't string, Brew. It's vital infrastructure.",
  giveCable:
    "The wires hummed back into life, and all over the city voices began to talk at once. I know how they feel.",
  takeGlass:
    "The Chief picked up a glass and did not drop it. I've checked that sentence. It really does say that.",
  fillGlass:
    "She held the glass beneath the rain, and the city filled it for her. That's all. I just thought it was pretty.",
  giveWater: "They say the great performers need only an audience. This one also needed watering.",
  takeOil:
    "The oil was theirs, and there was a gate to open. Straight there, please. Do not let him carry it.",
  oilGate: "The gate had been shut for years. Nobody had thought to ask it nicely, with fish.",
  bagMeeting: "At last, face to face with the villain. I've written him some marvellous excuses.",
  realmIntro:
    "Meanwhile, in a far better story than the last one, there lived a queen. She chose the curtains herself.",
  takeRuby: "All those years, she'd thought it was only a game. It was training.",
  freeSun: "The key turned, the cage swung wide, and it was morning, because a cat had said so.",
  smellCake:
    "Every heart has its weakness. The royal advisor set out to find this one's with his nose. It was cake.",
  noWind: "The sails were set and the crew was ready. The wind had been cut from the budget.",
  takeBag:
    "The queen chose the emptiest bag in the kingdom. There's an idea coming. I can feel it from here.",
  catchSnore:
    "How does one catch a snore? The great minds have been silent on it. The great minds never had a gift bag.",
  fillSail: "The queen opened the bag, and a night's sleep came out of it all at once.",
  smellDuck: "The Pirate King feared no one. He'd also like it known that he had never owned a duck.",
  smellPortrait:
    "There was a painting on the Baron's windowsill. It was very small. The sad ones usually are.",
  openDragonGate:
    "Three seals for three locks. You see how satisfying it is? This is all I ever wanted for us.",
  smellTail:
    "The royal advisor followed the dragon to its very end, which is a brave thing to do to a dragon.",
  truthIntro:
    "And so they came home, with all three pieces and something on their minds. I'll try not to get in the way of this part.",
  tapeStuck: "The tape held fast. In this world. I'm putting a little weight on 'this', if you noticed.",
  takeTape:
    "She undid the bow, and somewhere else entirely, a piece of tape let go. I'm really very fond of this one.",
  booksJammed:
    "The book would not come out. Nobody had asked it to in nine years, and it had stopped expecting it.",
  takeBook:
    "Marble took the weight of all those unread words. Some of us know what that's like. Never mind. Carry on.",
  sticking: "They mended it badly, and carefully. That's how most things get mended.",
  flattening: "She sat on the book, and the book sat on the page, and nobody hurried them. Not even me.",
  drying:
    "Three worlds, one lamp, and a page growing warm on the rug. I couldn't have written it better. I did write it, but still.",
  biteMarks:
    "The page was whole again. If it were up to me, we'd stop here. But he's going to look at the edge, isn't he?",
};

/** Everything else, used in order. A list only starts again when it has all been heard. */
export const remarks = {
  /** Said for a scene or a thing he has already covered. */
  home: [
    "It was, in every way, an ordinary evening, except for the crime, the cats, and the voice describing it.",
    "Somewhere in this flat was the missing page. I know exactly where. I'm only telling you so that you know that I know.",
    "I'd planned for something to happen here. I'm sure it's just running late.",
    "Neither cat had noticed the narrator. They never do. One does it for the love of the work.",
    "Many visitors arrive at a missing page and simply leave. You stayed. I'm choosing not to ask what you were meant to be doing.",
    "It was at about this point that the mystery deepened. You'll have to take my word for it.",
    "The case advanced by one very small step, sideways.",
    "I had a speech about loss for this moment. I'll save it. You look busy.",
  ],
  city: [
    "The rain fell on the just and the unjust, and on one hat that was slightly too big.",
    "In this city everybody had a secret. Most of them were about fish.",
    "The night was as black as a cat. The other sort of cat. Look, neither of them is black, and it's limited me terribly.",
    "Somewhere a saxophone was playing. I couldn't get the saxophone. Imagine a saxophone.",
    "He'd been on the case for hours. His paws hurt, his hat was wet, and he was having a wonderful time.",
    "The truth was out there, in the dark, and it smelled of biscuits. Pretend you didn't hear that.",
  ],
  realm: [
    "The kingdom prospered, in the sense that nothing in it had moved for several minutes.",
    "All was well in the realm. The queen had checked it. She was about to check it again.",
    "Minstrels would sing of this day, if they could find a rhyme for 'vacuum'.",
    "In the realm the queen was never startled, never lifted without warning, and never, ever bathed.",
    "It's a fine thing to have a kingdom. I had an office once. Well, I had a chair.",
    "Here everything did as it was told. I asked if I might stay on afterwards. I'm waiting to hear.",
  ],
  truth: [
    "It was very nearly morning. I'd forgotten that stories do that.",
    "They could have left it on the floor and blamed somebody else. I'd written that version. This one's better.",
    "I should tell you that I knew all along. I didn't like to say. They looked so happy, looking for it.",
    "There isn't much left for me to describe. I find I'm describing it slowly.",
    "Three worlds, two cats and one page. It sounded so much bigger when I pitched it.",
    "When it's finished, you'll go, I expect. That's quite all right. That is what pages are for.",
  ],
  /** The same cat at the same thing, over and over. */
  repeat: [
    "{cat} examined {here} once more, in case something had changed. Nothing had.",
    "{cat} returned to {here}. I'd already turned that page. Now I have to find it again.",
    "{here}, again. I do have other furniture. I described it in some detail.",
    "I see. It's {here} we're interested in. Not the mystery. {here}.",
    "I've run out of things to say about {here}. I had two. I thought two was generous.",
    "You there, doing the clicking. Is this for my benefit? Are you waiting to see if I'll run dry?",
    "Very well. {cat} spent the rest of his or her life at {here}. The end. No? Then shall we move on?",
    "Do you know, I've grown rather fond of {here}. Don't tell the others.",
  ],
  /** He announces what happens next. */
  foretell: [
    "{cat} had seen enough of {here}. The next thing to investigate, quite obviously, was {there}.",
    "Finished with {here}, {cat} went directly to {there}. I say 'went'. I'm slightly ahead. Do catch up.",
    "And then, without a moment's hesitation, {cat} turned to {there}.",
    "{here} held no answers. But {there}! {cat} would go there next. I've already written it down.",
    "What {cat} did next surprised nobody, for it was in the script. It involved {there}.",
    "I'd like to try something. I'm going to say '{there}', and we'll see what sort of evening this is.",
    "{cat} looked at {here} and thought only of {there}. Please don't make me look foolish. I've had a hard week.",
  ],
  obeyed: [
    "Which is precisely what happened. I don't know why people say this job is difficult.",
    "You did it! You did the thing I said! I've gone quite warm.",
    "There. {here}, exactly as foretold. Now the mystery will practically solve itself. Any moment.",
    "Obedient. Prompt. I'm beginning to wonder what you want.",
    "Yes. {here}. I hadn't really planned beyond this point. You've called my bluff.",
    "And there we are again, the two of us, telling the same story. It's nice. I won't make a thing of it.",
  ],
  defied: [
    "No, not {here}. {there}. It's an easy mistake. They're spelled quite differently, but it's an easy mistake.",
    "{here}. I see. I distinctly said {there}, but perhaps I mumbled.",
    "In the version I wrote, which is the good version, that was {there}. I'll just cross it out. It's only ink.",
    "Was it something about my delivery? I can do it warmer. '{there}.' There. That was warmer.",
    "Fine. {here}. Nobody was attached to {there}. I had only written a poem about it.",
    "I'm not speaking to the cat now. I'm speaking to you. You heard me say {there}, and you chose {here}, and you enjoyed it.",
    "New plan. Under no circumstances is anyone to go to {here}. Oh, well done. You're already there. That was my idea.",
    "I've stopped minding. Go where you like. Enjoy {here}. I'd only ask that you don't leave altogether.",
  ],
  /** They walked out of the room instead. */
  walkedOut: [
    "And they left. I was in the middle of {there}, and they simply left the room.",
    "A different room. Of course. I'll bring my things.",
    "I'll just stay in here with {there}, shall I? No. No, I'm coming.",
    "You do know that I have to describe all of this again from the beginning? Walls. A floor. There. Happy?",
  ],
  pickBrew: [
    "Our hero stepped forward. The other one wasn't available. She was. I'm being polite.",
    "It was a job for Brew. I've looked through the script, and I can't find why, but you seem confident.",
    "Brew was chosen, and Brew was thrilled. He'd have been thrilled by a spoon.",
    "And so to Brew, the finest nose of his generation, attached to the rest of him.",
  ],
  pickMarble: [
    "Marble took charge. She'd been in charge already. This was merely the paperwork.",
    "It was time for Marble. Stand back a little. A little more.",
    "Marble stepped up, alert to every danger, including several she had brought with her.",
    "The case called for a delicate touch. It got Marble.",
  ],
  greet: [
    "{cat} approached {there}, and there followed one of the great conversations. I'll let them get on with it.",
    "{cat} and {there} regarded one another. Somebody was going to have to speak. It's usually me.",
    "At this point {cat} spoke to {there}. The question had been carefully prepared. By you, just now, apparently.",
    "{there} looked up. {cat} had a way of arriving that made people check their pockets.",
    "Here was {there}, a minor character. Do not tell {there} I said that.",
  ],
  talk: [
    "Now, I'd have asked something else. But by all means.",
    "The question was a bold one, delivered with crumbs.",
    "I had cleared a space here for a dramatic pause. That was it. Did you like it?",
    "And so the interview continued, in the sense that nobody had left.",
    "It was the sort of question that only a cat, or somebody clicking at random, would ask.",
    "Listen closely to this next bit. Or don't. I can't see your face.",
    "They chose their words with care. I should know. I had to carry them here.",
    "Everyone gets a turn to speak but the narrator. I'm not upset. I'm describing not being upset.",
  ],
  contest: [
    "The queen fixed her gaze, extended one paw, and began to push. History has turned on smaller things. Not many.",
    "It began to slide. Oh, I can't look. I have to look. It's the only thing I'm here for.",
    "Slowly now. Slowly. You might at least pretend not to enjoy this.",
    "She pushed it exactly one inch. Diplomacy, in her view, is measured in inches.",
  ],
  wrong: [
    "It was the wrong thing, in the wrong place, held with tremendous conviction.",
    "Marble offered it. It wasn't wanted. We've all been to that party.",
    "I'll be honest, I'd never considered that anybody would try that. There's nothing written here at all.",
    "No. But I admire the principle of simply trying everything with everything. It's how we got cheese.",
  ],
  pair: [
    "The detective placed the two smells side by side. They sat there like strangers on a train.",
    "It was a theory. It had a beginning and a middle.",
    "No. Although I'd read that book.",
    "Wrong, but quietly wrong, and in a hat. You'd be surprised how far that gets people.",
  ],
  again: [
    "It happened again, much as before. I'll just read out the same bit.",
    "We've done this scene. I'm not complaining. I thought it was good the first time, too.",
    "Once more, then, with feeling. Somebody else's feeling. I've used mine.",
  ],
  /** He reads the hint out, so it is never lost. */
  hint: [
    "Stuck? Nobody's stuck. It's simply that the story, which I have here, now reads: '{hint}'",
    "I'm not supposed to do this. '{hint}' You didn't hear it from me. You did, but you didn't.",
    "The next line of the script is '{hint}' I've underlined it. I don't know what else I can do.",
    "'{hint}' There. I had eleven pages of beautiful suspense, and I've just thrown them out of the window.",
    "A small bird tells me: '{hint}' It wasn't a bird. It was me. I've been here the whole time.",
    "You could work it out yourself, and feel wonderful. Or: '{hint}' Yes, I thought so.",
  ],
  back: [
    "You came back! I mean, the story resumed. As it was always going to. '{hint}'",
    "Now, where were we? I've kept everything exactly as you left it. I didn't touch a thing. '{hint}'",
    "And after a pause, during which the narrator was perfectly all right, the story went on. '{hint}'",
  ],
} satisfies Record<string, string[]>;
export type Remark = keyof typeof remarks;

const NAMES = /^(Vacuum's closet|Doris|Gary|Fernando|Sir Gary|Baron Fernando|Captain Cod)$/;
/** "the rug", "Doris", "the page". */
export const called = (name: string) => (NAMES.test(name) || name.startsWith("the ") ? name : `the ${name}`);

/** Fills in {cat}, {here} and so on, with a capital wherever a sentence starts. */
export function fill(line: string, words: Record<string, string>) {
  return line
    .replace(/\{(\w+)\}/g, (_, key: string) => words[key] ?? "")
    .replace("his or her", words.cat === "Brew" ? "his" : "her")
    .replace(/(^|[.!?] '?)([a-z])/g, (_, before: string, letter: string) => before + letter.toUpperCase());
}

/** His description of a thing, as it is at this point in the story. */
export function lookAt(room: Room, { name, to }: Spot, has: (flag: Flag) => boolean) {
  const keys = [`${room}: ${name}`, ...(to ? [`to ${to}`] : []), name];
  const key = keys.find((k) => k in looks)!;
  const later = laterLooks.filter(([flag, thing]) => thing === key && has(flag)).pop();
  return later ? { key: `${key} ${later[0]}`, lines: later[2] } : { key, lines: looks[key] };
}

/** `visits` is the game's own record of what has been heard, so he remembers between sittings. */
export function makeNarrator(visits: Record<string, number>, random = () => Math.random()) {
  /** What he said would happen next. */
  let foretold: string | undefined;
  let last = "";
  let streak = 0;
  let stared = "";
  let staring = 0;

  function remark(list: Remark, words: Record<string, string> = {}) {
    const key = `narrator ${list}`;
    const n = visits[key] ?? 0;
    visits[key] = n + 1;
    return fill(remarks[list][n % remarks[list].length], words);
  }

  function once(key: string, line?: string) {
    if (!line || visits[`narrator ${key}`]) return undefined;
    visits[`narrator ${key}`] = 1;
    return line;
  }

  const speaks = () => random() < CHANCE;

  return {
    speaks,
    remark,

    /** The player looks at something without a cat. Unlike his other remarks, this always gets an answer. */
    look(room: Room, spot: Spot, has: (flag: Flag) => boolean) {
      const { key, lines } = lookAt(room, spot, has);
      staring = key === stared ? staring + 1 : 1;
      stared = key;
      // Both descriptions first, then he starts to wonder about you, then round again.
      const turn = (staring - 1) % 3;
      if (turn === 2) {
        const n = visits["narrator stare"] ?? 0;
        visits["narrator stare"] = n + 1;
        return fill(stares[n % stares.length], { here: called(spot.name) });
      }
      const n = visits[`look ${key}`] ?? 0;
      visits[`look ${key}`] = n + 1;
      return lines[n % lines.length];
    },

    /** A cat has reached something. His verdict, if he had said where it would go. */
    verdict(cat: Cat, here: string) {
      const same = `${cat} ${here}`;
      streak = same === last ? streak + 1 : 1;
      last = same;
      const there = foretold;
      foretold = undefined;
      if (!there) return undefined;
      return remark(there === here ? "obeyed" : "defied", { cat, here: called(here), there: called(there) });
    },

    /** The cats have left the room. */
    walkedOut() {
      const there = foretold;
      foretold = undefined;
      return there && remark("walkedOut", { there: called(there) });
    },

    /** Instead of what a cat says about a thing. `others` are the other things in the room. */
    atThing(cat: Cat, here: string, others: string[], mood: "home" | "city" | "realm" | "truth") {
      if (random() >= CHANCE_AT_THINGS) return undefined;
      if (streak >= 3) return remark("repeat", { cat, here: called(here) });
      if (others.length && random() < FORETELLS) {
        foretold = others[Math.floor(random() * others.length)];
        return remark("foretell", { cat, here: called(here), there: called(foretold) });
      }
      return once(`${cat} ${here}`, things[cat][here]) ?? remark(mood);
    },

    /** Before a scene, which then plays in full. */
    beforeScene(scene: string) {
      return speaks() ? (once(`scene ${scene}`, beforeScenes[scene]) ?? remark("again")) : undefined;
    },
  };
}
