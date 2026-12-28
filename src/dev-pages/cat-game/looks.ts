/**
 * What the Narrator says when the player looks at something: a plain click, with no cat in hand.
 * The first line describes the thing and may lean on a clue; the second is for a second look; then
 * they go round again. Same voice as narrator.ts. Keep each line under about 160 letters.
 *
 * Names are the ones in the spot lists. Ways out are "to hall" and so on. A name that means different
 * things in different rooms can have its room in front: "grotto: royal ship".
 */
import type { Flag } from "./rules";

type Look = [string, string];

export const looks: Record<string, Look> = {
  // ---- Living room ----
  rug: [
    "A blue and red rug, oval, somewhat chewed. It ties the room together, and in one corner it is coming apart.",
    "It's still a rug. In time it will be a great deal more than that. Don't tell the rug.",
  ],
  window: [
    "Beyond the glass lay the whole world, with weather in it. Our story takes place on the other side of that glass. This side.",
    "There are smears at two heights. One is nose, and one is paw.",
  ],
  "living: door": [
    "A red door, firmly shut. Something hummed behind it. I'd love to say more, but we have a room to finish first.",
    "Still shut. It opens when the first piece is found. That isn't a clue. That's architecture.",
  ],
  books: [
    "Shelves of books, most of them read once and kept for show. The big blue one has been waiting there for nine years.",
    "You're welcome to browse. No? People do say 'I love books', and then they click on the lamp.",
  ],
  baskets: [
    "Two wicker baskets. String in one and secrets in the other, and somebody's paw prints on both.",
    "Among the string lay a single green sock. I've described it. My conscience is clear.",
  ],
  plant: [
    "A small plant with fewer leaves than it once had. It bore this with dignity, by which I mean loudly.",
    "His name is Fernando. He has a good deal to say, though not to me. Try him with a cat.",
  ],
  "treat jar": [
    "A jar of treats, set on the highest shelf in the room by somebody who believed that would settle it.",
    "It's shut, it's high up, and it has nothing to do with the mystery. I say that now so there are no tears later.",
  ],
  sofa: [
    "A tartan sofa. Six hundred pounds, before cats.",
    "Under it are nine toys, forty crumbs and a dark place I haven't written yet.",
  ],
  cushion: [
    "A yellow cushion, plump and silent. If a person ever needed something to be quiet, well. There it is.",
    "There's a hollow in the middle, exactly the size of a brown tabby.",
  ],
  lamp: [
    "A standing lamp with an orange shade. It gives off a warm light and no information.",
    "It's only a lamp. In another life it might have been a lighthouse. We'll see, shall we?",
  ],
  "fish picture": [
    "A photograph of a fish, held up with tape. It hung a little away from the wall, as though something were behind it.",
    "You've looked at it twice now. I couldn't be more delighted. Shall we get somebody with a nose?",
  ],
  "cat tree": [
    "A cat tree: two posts, three shelves, and a warranty that nobody read.",
    "It's worn smooth on one side and shredded on the other. There are two schools of thought in this household.",
  ],
  "dangly ball": [
    "A red ball on a string. It has been hit four thousand times, and it has never once learned.",
    "It swayed slightly. Nobody had touched it. I do that for atmosphere.",
  ],
  fridge: [
    "A pale fridge, taller than two cats and heavier than all their hopes. A box of cereal sat on top.",
    "Inside it: milk, cheese, half an onion. I'm the only one here who can see in, and I'm afraid it's wasted on me.",
  ],
  note: [
    "A note, pinned to the fridge. It says, 'Buy cat food.' It has said so for three days.",
    "In smaller letters underneath: 'And a new page.' Forget I read that part out.",
  ],
  cereal: [
    "A box of cereal, on top of the fridge, out of reach of anything without wings.",
    "Every hoop is honey-glazed. If something in this flat liked eating things off floors, it would be quite a temptation.",
  ],
  "cardboard box": [
    "A cardboard box. Sturdy enough to stand on, light enough to drag. I mention its qualities at random.",
    "It once held a toaster. Now it holds whichever cat got there first.",
  ],
  "torn corner": [
    "Here lay the corner of a page, torn away and slightly damp. The rest of it was gone. This, at last, was the scene of the crime.",
    "Wet, with little marks along the edge. A good nose might make something of that. You don't seem to have brought one.",
  ],
  "spilled cereal": [
    "Cereal, all over the floor. There's a very particular sort of creature that lives for this. It has a hose.",
    "Somebody ought to pick a bit up. Somebody with paws. I'm a voice.",
  ],
  "blue book": [
    "The blue book at last, off its shelf and on the floor. It is extremely heavy and extremely flat.",
    "'A Short History of Doors', volume one. Nobody's opened it. I think about that more than I should.",
  ],
  "the page": [
    "Three pieces of one page, wet, wrinkled and apart. It wanted sticking, and flattening, and drying. And possibly an apology.",
    "Look closely at the torn edge. On second thoughts, don't. Not just yet.",
  ],

  // ---- Ways out ----
  "to hall": [
    "That way lay the hall. It wouldn't come to you. You'd have to send a cat.",
    "The hall is where I left it. Pick up a cat, choose the door, and we'll all go together.",
  ],
  "to living": [
    "Through there was the living room, where it all began, and where most of the budget went.",
    "The living room again. Send a cat through, if you're feeling sentimental.",
  ],
  "to bathroom": [
    "The bathroom door. Behind it: tiles, echoes, and an ocean, if you ask the right person.",
    "One of the cats has history with that room. I won't say which. She'd find me.",
  ],
  "to bedroom": [
    "The bedroom, from which came the slow, even sound of somebody missing the whole story.",
    "Someone's asleep in there, so I'll keep my voice down. I won't, but I'll describe it as down.",
  ],
  "to kitchen": [
    "Through there was the kitchen, with its toaster, its taps and its terrible promise of food.",
    "The kitchen. No cat has ever needed to be asked twice, and yet here we are, looking at it.",
  ],
  "to square": [
    "That was the way back to the town square, where the rain was wetter.",
    "The square lies that way. A detective would already be walking. I'm only saying.",
  ],
  "to harbour": [
    "The road ran down to the docks, where the fog comes from. They make it there.",
    "The docks. Dark, damp and full of people with something to hide. Mostly fish.",
  ],
  "to fishbar": [
    "The Fish Bar: warm light, cold drinks, and a door that had seen everything twice.",
    "Everyone in the city passes through there in the end. Perhaps send somebody in to sniff the counter.",
  ],
  "to giant": [
    "Tartan mountains rose in the distance. Beyond them something enormous was asleep.",
    "You can hear it from here. In, and out. The whole kingdom leans a little each time.",
  ],
  "to realm": [
    "That way led back to the kingdom, where things were done properly, or were done again.",
    "The kingdom lay that way, waiting for its queen. It isn't allowed to do anything without her.",
  ],

  // ---- Hall ----
  closet: [
    "The closet. Something in there was humming, and it was not a tune. Light, food and quiet, they'd need, before that door was opened.",
    "I shouldn't look at it for too long. You can't see it looking back, but I can.",
  ],
  "Vacuum's closet": [
    "The closet where the Vacuum lives. It's sleeping now. It looks much smaller, knowing what we know.",
    "I wrote it as a monster. It's surprising what you find when you open a door.",
  ],
  clock: [
    "A clock. It says ten past dinner.",
    "It has said ten past dinner for as long as I've worked here. I've learned to eat beforehand.",
  ],
  umbrellas: [
    "Two umbrellas in a basket, one red and one blue, waiting for a rainy scene. It's coming, chaps.",
    "The blue one is new. The red one has opinions about that.",
  ],
  shoes: [
    "Shoes. They had been out in the world and come back, which is more than anyone else here can say.",
    "Blue canvas, size seven, one lace chewed. It's a beautiful sentence, and it leads nowhere at all.",
  ],
  floorboard: [
    "One loose floorboard, right in front of the closet. The sort that shrieks. Something soft on top would be a kindness.",
    "Every hall has one. It's the first thing they put in.",
  ],

  // ---- Kitchen ----
  cupboards: [
    "Green cupboards, full of tins. The tins are full of something else. It goes on like that.",
    "The second door doesn't shut properly. If you've ever wondered who sees to that, she does it at night.",
  ],
  toaster: [
    "A toaster. Cold, for now. There's a lever on the side, if only somebody here liked hitting things.",
    "Warm toast can be smelled from two rooms away, even by people who are asleep. That's a fact, and I leave it with you.",
  ],
  sink: [
    "A kitchen sink with a dripping tap. I had thought of including everything else, but I stopped at this.",
    "Drip. I've asked them to fix it. Drip. It gets into the recording.",
  ],
  kettle: [
    "A kettle. It does nothing for the plot, and it knows it, and it has made its peace.",
    "You came back to the kettle. I'd write it a scene, but it would only let off steam.",
  ],
  oven: [
    "An oven with a glass door. Cheese was melted here on Sunday. The household still speaks of it.",
    "There is nothing in the oven. I checked before you did, because I'm a professional.",
  ],
  bin: [
    "A bin. You had a whole kitchen to choose from.",
    "And a second look at the bin. I'm starting to see where Brew gets it.",
  ],
  "food bowls": [
    "Two bowls. One was empty, and the other had been declared empty.",
    "They were filled at six. The cats have a different version of events, and it's very moving.",
  ],
  "balcony door": [
    "A heavy door with a stiff latch. It would take somebody to lean on it and somebody else to swat the latch.",
    "Two jobs, one door, two cats. I'm not going to say anything. I'm just going to stand here near the number two.",
  ],

  // ---- Bathroom ----
  mirror: [
    "A mirror. You aren't in it, I'm afraid. Nor am I. It's rather a lonely piece of glass.",
    "Just tiles, a towel, and the faint sense of being narrated.",
  ],
  "bathroom sink": [
    "A small white sink, precisely the size and shape of one calico cat. The makers deny it.",
    "Toothpaste, soap, a single hair. I could tell you whose, but there are only so many people here with whiskers.",
  ],
  radiator: [
    "A radiator, cold, with a knob on the end. It heats whatever is nearest, which happens to be the towel.",
    "The knob is stiff. It'll need a good swat rather than a good sniff.",
  ],
  towel: [
    "A towel, soft and clean and stone cold. It's one radiator away from being the best place in the world.",
    "It's orange, with two white stripes, and it has been slept on by everyone in this flat who has a tail.",
  ],
  toilet: ["A toilet. This is a respectable production, and we'll be moving along.", "No."],
  Doris: [
    "A spider, mending her web. Her name is Doris. She sees everything, and unlike some of us she waits to be asked.",
    "Eight eyes, eight legs, no gossip. Well, a little gossip. Send her a cat.",
  ],
  toothbrush: [
    "An electric toothbrush, tangled in a spider's web and holding up most of it. It takes batteries. I believe it still has them.",
    "You couldn't just take it. There'd have to be something else to hang there. Something long.",
  ],
  bathtub: [
    "A bathtub with an inch of old water at the bottom. To its occupant this is the high seas.",
    "Somebody was once washed in there against her will. A small plaque would be nice.",
  ],
  "bath plug": [
    "A bath plug on a silver chain. Shiny and elegant. If you squinted, or were a pigeon, you'd call it jewellery.",
    "It belongs to the Admiral, and he's looking straight at us. Act natural.",
  ],
  Admiral: [
    "The Admiral, master of all he surveys, which is a bathtub. He was missing a leg, and he had eight.",
    "He's been waiting years for a visitor to salute. I can't. No arms. Do send a cat.",
  ],

  // ---- Bedroom ----
  wardrobe: [
    "A wardrobe full of jumpers, each with a fine coat of cat.",
    "One door swings shut by itself. Nobody was hurt. Somebody was offended for a year and a half.",
  ],
  poster: [
    "A poster of the Earth. The human dreams of seeing all of it one day. For now they've got as far as the bed.",
    "If you look very closely, you can see the flat, and in the flat a poster. I'd stop there, if I were you.",
  ],
  bed: [
    "A bed, of which roughly one tenth is set aside for the person who paid for it.",
    "The covers rise and fall. It's the only thing here that keeps good time.",
  ],
  slippers: [
    "A pair of slippers. The left one has been through something.",
    "Two slippers, side by side, like little boats. I'm just leaving that there for later.",
  ],
  human: [
    "The human, asleep, with one arm across the drawer. Now and then they murmured the word 'toast'.",
    "They really would roll over for toast. Not the toast itself, mind. Only the smell of it.",
  ],
  nightstand: [
    "A nightstand. There's a torch in the drawer and an arm in front of it. I did say this was a mystery.",
    "The drawer's handle is just about paw height. The rest is up to the arm.",
  ],
  "bedside lamp": [
    "A bedside lamp. Too heavy to carry and plugged in at the wall, before you ask.",
    "It's on. It was off a moment ago. One of the cats finds this soothing.",
  ],
  torch: [
    "A torch, lying where it fell. It's quite dead. What it wants is batteries, and what the bathroom has is batteries.",
    "You can't put that into a closet and expect results. I've known writers who'd let you try.",
  ],

  // ---- Balcony ----
  city: [
    "The city, all of it: a thousand windows, ten thousand smells. Somebody with an imagination could do a great deal with that.",
    "It looks quite different with a hat on. You'll see. I've said too much. I haven't. I've said it beautifully.",
  ],
  "flower pots": [
    "Flower pots, with three flowers between them: one pink, one yellow, and one that would rather not say.",
    "Somebody has been digging. Somebody has been caught, forgiven, and seen digging again.",
  ],
  "washing line": [
    "A line of socks, all in pairs but one: a green one, on its own. Its partner must be somewhere indoors.",
    "Somewhere there's another green sock. Somewhere there's somebody who'd call it a leg. It's a very rich story, this.",
  ],
  deckchair: [
    "A deckchair, set out for a summer that lasted one afternoon.",
    "It's perfectly safe. It has only ever eaten one person.",
  ],
  Gary: [
    "A pigeon named Gary, engaged to be married, and doing a small walk up and down the rail.",
    "He can fly, he's fond of shiny things, and he's never met a fridge he couldn't rob. Do say hello. Through a cat.",
  ],

  // ---- Smell City ----
  "town square": [
    "The town square, slick with rain. Underfoot it was strangely soft. A person might almost say woven.",
    "In a city this size there are eight million stories. This is the only one I've got an ending for.",
  ],
  moon: [
    "The moon, pale and round and full of holes. It lit the square like a lamp that owed somebody money.",
    "I asked for a crescent. They said, 'It's a cheese joke, it has to be round.' And that's show business.",
  ],
  "Hall Street gate": [
    "An iron gate, rusted solid, with dust drifting under it. Whatever used this gate hadn't been back lately. Or hadn't left.",
    "It needed oil. It also needed a reason. I believe there's a notebook for that.",
  ],
  "telephone exchange": [
    "The telephone exchange, strung with wires like a web. At its centre sat somebody with enough arms for the job.",
    "She hears every call in the city, when the wires are up. Ask her something. I would, but she'd put me on hold.",
  ],
  "treats sign": [
    "A sign reading TREATS, in very large letters. It advertises nothing. It's more of a prayer.",
    "The first T fell off last winter. For a month it said REATS, and people still came.",
  ],
  "news stand": [
    "A news stand, run by a pigeon in a hurry. Late edition. Later all the time.",
    "The headline reads: EXTRA! PAGE TORN UP! Beneath it, much smaller: NARRATOR 'DEVASTATED'. Nobody rang me for a comment.",
  ],
  lighthouse: [
    "A lighthouse in the middle of a town. It turns if you hit it, and it lights up whatever it's pointed at. The harbour, say.",
    "It's warm in the beam. You could dry something there, if you had anything wet and important.",
  ],
  "water towers": [
    "Water towers on tall wooden legs, clawed to ribbons for the first six feet.",
    "You'd get a marvellous view from the top. You'd get a marvellous complaint from the queue behind you.",
  ],
  bank: [
    "The First National Bank, cold and white and humming. All its assets are in cheese.",
    "It closes when the light goes off inside. Nobody has ever managed to watch it happen.",
  ],
  "police station": [
    "The police station, cardboard, est. last Tuesday. The Chief built it by sitting in it.",
    "The word FRAGILE is printed on the back. The Chief says it's the name of the last fellow.",
  ],
  "rain barrel": [
    "A barrel, brimming with fresh rain. All it lacked was a glass, and a customer with a dry throat.",
    "It's still filling. Rain does that. It's the hardest-working thing in this whole part.",
  ],
  evidence: [
    "The evidence: one third of a torn page, lying in the rain. There was drool on it. A detective ought to smell that.",
    "I'd rather not say whose teeth those are. Not 'I don't know'. Notice that I didn't say 'I don't know'.",
  ],

  // ---- Fish Bar ----
  "Captain Cod": [
    "Captain Cod, proprietor, a large fish in a small hat. For thirty years he had hung on a wall, and he'd had time to think.",
    "He pours a decent drink and guards his oil like treasure. He'd part with it, I think, for a song.",
  ],
  counter: [
    "A long bar, wiped clean, except for a few crumbs that nobody had thought to question.",
    "Breadcrumbs. Toasted. In a fish bar. If I had eyebrows, I'd raise one.",
  ],
  glasses: [
    "A row of glasses, clean and empty, each a whisker from the edge. Whoever set them there had never met a cat.",
    "You could carry water in one of those. Or you could do the other thing. We're all waiting to see which.",
  ],
  "oil can": [
    "A can of fish oil, at the end of the bar. It would loosen anything: a hinge, a gate, a tongue.",
    "Not until there's music. It's the house rule. I don't make the rules. I do, but I'm not taking the blame.",
  ],
  Fernando: [
    "On top of the piano sat a potted singer in a spotlight, wilting for all he was worth.",
    "He has one song and no water. Hand him a glass of rain, and we might get through the evening.",
  ],
  piano: [
    "An upright piano, slightly out of tune, and out of tune on purpose, because I asked for character.",
    "Someone has walked on the keys. It's in the style of the period. The period was about four seconds.",
  ],
  "fish crates": [
    "Crates of fish, packed in ice, staring upwards. Nobody has asked them what they saw.",
    "It smells of fish. In this city that isn't a clue. It's more of a climate.",
  ],

  // ---- Harbour ----
  "harbour master": [
    "The harbour master, a sea-going fellow with a peaked cap and a great deal to deny.",
    "He was at sea all night. He'd like you to know that. He'd like everybody to know that. Ask a fish about it.",
  ],
  coat: [
    "A heavy wool coat on a hook, wet through. Now, was that sea, or was that rain? I ask only as a man of letters.",
    "The pockets hold a button, a ticket and half a slice of something. I'd have somebody smell it.",
  ],
  crane: [
    "The crane went up into the dark, trailing something that might have been cable. It was far too dark to be sure.",
    "If only one could point a very large light at it. If only there were a very large light. In the square. By the square.",
  ],
  "soap crates": [
    "Crates of soap, stacked to the height of a grown sailor. The dust doesn't come near them.",
    "Soap. Bitter enemy of dust. I'd write that in a notebook, if I were somebody with a notebook.",
  ],
  fog: [
    "Fog. It came in off the water and hid everything that hadn't been finished being painted.",
    "It's still fog. I've looked at it for hours, and I can say with confidence that there's nothing in it.",
  ],
  "rowing boat": [
    "A rowing boat, tied up and bone dry inside. Nobody had been to sea in that last night.",
    "One oar, one seat, and a strong memory of egg and cress.",
  ],

  // ---- Hall Street ----
  "closed club": [
    "The club was dark now, its sign switched off. The Bag had gone quietly, and nobody had thought to thank it.",
    "It only ever wanted to tidy up. I do sometimes wonder who the villain is in this. I don't. But I do.",
  ],
  "club door": [
    "A heavy door with a slot in it, and eyes in the slot. It wanted a password, and it wasn't going to take 'please'.",
    "You'll need the word, and you'll need the witness. They're both in the city. I hid them myself, and quite fairly.",
  ],
  doormat: [
    "A doormat. It says WELCOME, but not as though it means it. Somebody had been lying on it, for quite some time.",
    "There's a smell on that mat, they tell me. I haven't a nose. I'd get someone who has.",
  ],
  "street clock": [
    "A street clock on an iron post. Ten past dinner, and all's well.",
    "The hands haven't moved since I began this sentence, so I'm going to say it was a short one.",
  ],
  "sleeping hotel": [
    "A hotel, asleep. The blinds went up a little, and the blinds went down. There's one guest, and it's the building.",
    "Rooms from six pounds. No vacancies. No waking the hotel before nine.",
  ],
  alley: [
    "A long, dark alley. There's nothing down there but the ghost of a breakfast, and two yellow eyes, which I'd ask you to ignore.",
    "I haven't built anything past the second dustbin. Please don't tell the others.",
  ],

  // ---- The Realm of Marble ----
  "inland sea": [
    "A shining inland sea, fringed on all sides. The tide goes out when somebody lifts the corner.",
    "Fish leap in it by royal appointment, Tuesdays and Thursdays.",
  ],
  "royal balcony": [
    "The royal balcony, hung with velvet, from where the queen could wave, if she waved. She prefers to look.",
    "Every morning she steps out and surveys the birds. Every morning the birds pretend to be doing something else.",
  ],
  "dragon's gate": [
    "The dragon's gate. Three great locks for three royal seals, held by three subjects with something to lose.",
    "Smoke came from beneath it, along with a low, familiar hum. I didn't get a lot of sleep the week I wrote that.",
  ],
  "Castle of Cards": [
    "A castle built of playing cards, with a nervous guard at the gate and no visible glue.",
    "One must answer a riddle to go in. I won't help. It'd be undignified, and I got it wrong.",
  ],
  "the open castle": [
    "The castle stood open to its queen. Fifty-two cards, and every one of them holding its breath.",
    "It needs only a sneeze. Would you mind facing the other way?",
  ],
  "Baron Fernando": [
    "The Baron, at his window, in a golden pot, gazing at the horizon as if it had written him a letter and then stopped.",
    "He keeps a tiny portrait on the sill. He'll tell you it's nothing. Get someone to sniff it.",
  ],
  "treasure chest": [
    "A chest full of royal treats, on the highest roof in the kingdom. She put it there herself. She's furious.",
    "Even in a daydream it's out of reach. I didn't do that. I want that understood. That was all her.",
  ],
  "gift baskets": [
    "Tribute from a grateful people: ribbons, tissue, and a large number of gift bags with nothing in them.",
    "An empty bag is only a container that hasn't met its purpose. You could catch anything in that. Even a noise.",
  ],
  "royal banner": [
    "The royal banner, a crowned fish on blue, tied with a golden ribbon. The ribbon looked a little tacky. I mean that literally.",
    "The fish has asked not to be compared with the photograph. It's a different fish, with better people.",
  ],
  Sun: [
    "The sun, in a cage, with a keyhole the shape of a jewel. You'd think there would have been more fuss.",
    "Until it's let out, it stays night, and all the birds stay asleep. I'll say it no plainer than that.",
  ],
  "Sir Gary": [
    "On the tower perched Sir Gary, knight and griffin, holder of one royal seal. He won't stir before sunrise.",
    "They say he slew forty chips in a single afternoon. They say he's sentimental about cake. You could check.",
  ],
  ruby: [
    "A ruby the size of a fist, swinging on a golden thread. It would fit a certain keyhole very nicely.",
    "It hangs where the queen can see it. She says that's for its safety.",
  ],
  "ice palace": [
    "The ice palace, white and humming, where the royal cheeses lie in state.",
    "A little light comes on when you open it. The peasants think it's a miracle.",
  ],
  "royal ship": [
    "The royal ship, sails up, going nowhere. There wasn't a breath of wind in the land. Not one spare breath.",
    "What a ship like that needs is somebody very large to breathe out. Now, who do we know that's very large?",
  ],

  // ---- The sleeping giant ----
  giant: [
    "The giant lay where giants lie, across everything. Each snore rolled down the valley like weather.",
    "Such a lot of wind, and all of it going to waste. If only somebody had brought a bag.",
  ],
  "forest of jumpers": [
    "A forest of jumpers, deep and woolly, with a cool wash at thirty degrees.",
    "No two trees the same colour. By ancient law, none of them may ever be tumble-dried.",
  ],
  "little moon": [
    "A small moon on a stand, with a switch. It's the sort of moon you can get your arms around.",
    "On clear nights you can see the plug.",
  ],
  "slipper boats": [
    "Two slipper boats on a quiet shore. One of them flinched. I shan't say which, but it was the left.",
    "They sail best in pairs. Alone, each goes round and round, looking for the other. Oh, that's rather sad. Moving on.",
  ],

  // ---- The Pirate King's grotto ----
  "grotto: royal ship": [
    "The royal ship, moored and creaking and pointed towards home. Send a cat aboard when you're done here.",
    "She sails on snores. I'm told the smell isn't as bad as you'd think.",
  ],
  "Pirate King": [
    "The Pirate King, terror of the tub, nine legs crossed, afraid of nothing. That's what the sign says. He made the sign.",
    "Everyone's afraid of losing something. His is in the treasure, and it's yellow.",
  ],
  treasure: [
    "Heaps of gold coins, softening slightly in the warmth. On top of them all sat something small, with a beak and a hat.",
    "One of these treasures is worth more than the others. It squeaks. I'd have it sniffed.",
  ],
  waterfall: [
    "A great double waterfall, one side hot and one side cold, and no amount of fiddling will get it right.",
    "Legend says there's a cave behind it. Legend hasn't looked. It's a wall.",
  ],
  bubbles: [
    "Bubbles drifted through the cave, each with a tiny upside-down kingdom inside it. Nobody asked me to notice that. I just did.",
    "There goes one. And there it goes.",
  ],
  loom: [
    "High in the rocks a weaver sat at a golden loom, minding the threads of everybody's fate. Eight at a time.",
    "She's got my thread up there, too. I asked her how it ends. She said, 'Mind the web, dear.'",
  ],

  // ---- The dragon's lair ----
  Dragon: [
    "The dragon: round of belly, long of neck, coiled about its hoard. It looked at us with two yellow eyes.",
    "It doesn't blink, and it can't be shamed. But everything has its weak spot, usually near the back.",
  ],
  tail: [
    "The dragon's tail, long and thin and striped, running all the way to the wall. It ended in something very like a plug.",
    "I'd follow that tail with a nose first, and then I'd have a very pointed conversation.",
  ],
  hoard: [
    "The hoard: glitter, fluff, hair ties, a button, eleven years of crumbs. It had kept every single thing they dropped.",
    "It never asked for a word of thanks. I did notice that. I wrote it down, and then I sat for a bit.",
  ],
  "knight's boots": [
    "A pair of boots, standing by themselves, still pointed at the exit.",
    "Nobody was hurt. He's a baker now. He's very happy, and he sweeps with a broom.",
  ],
};

/** Later in the story some things look different. The last one that fits wins. */
export const laterLooks: [Flag, string, Look][] = [
  [
    "behindFish",
    "fish picture",
    [
      "The fish picture, with a piece of the page tucked behind it. We know that now. What we need is to get up there.",
      "It's as high as ever. Somebody with paws would need something to stand on. Something, perhaps, that says 'cardboard'.",
    ],
  ],
  [
    "piece",
    "fish picture",
    [
      "The fish picture, with nothing behind it but wall. It had been in the thick of things, and now it was only a fish.",
      "Fame is like that. One moment they're climbing on boxes to reach you.",
    ],
  ],
  [
    "truthIntro",
    "fish picture",
    [
      "The fish picture. I'd draw your eye to the tape. It's very good tape. In this world it's too good.",
      "There's another fish, in another place, with another sort of ribbon. Blink, and you might not miss it.",
    ],
  ],
  [
    "box",
    "cardboard box",
    [
      "The box, now standing under the fish picture, exactly as I'd hoped, and only slightly after I'd hoped it.",
      "From up there a small cat could reach quite a high thing. I'll be over here, holding my breath.",
    ],
  ],
  [
    "piece",
    "cardboard box",
    [
      "The box that Marble stood upon. In years to come there'll be tours.",
      "It once held a toaster. It has come such a long way, and all of it about nine feet.",
    ],
  ],
  [
    "piece",
    "torn corner",
    [
      "The torn corner. It started all this. It looks smaller now.",
      "Still damp. You'd think it would've dried. I'd rather you didn't think about why.",
    ],
  ],
  [
    "prologue",
    "living: door",
    [
      "The red door stood open, and beyond it was the hall. Pick up a cat and send it through.",
      "It's open. It's a door. Between us, we could do this.",
    ],
  ],
  [
    "bookDown",
    "books",
    [
      "The shelves, with a gap where the blue book used to be. It got out. Good for it.",
      "The other books have closed ranks. I think they're jealous.",
    ],
  ],
  [
    "warm",
    "radiator",
    [
      "The radiator, warm at last and ticking to itself. The towel beside it had begun to look very inviting.",
      "Tick, tick. It's nice when something I described does what I said it would.",
    ],
  ],
  [
    "warm",
    "towel",
    [
      "A towel, soft and now deliciously warm. I know a brown cat who'd give up a cushion for that.",
      "If I had a body, I'd be in that towel.",
    ],
  ],
  [
    "rolled",
    "human",
    [
      "The human had rolled over, smiling, towards a slice of toast that wasn't there. The drawer was free.",
      "They'll be asleep for hours. It makes my job a good deal easier.",
    ],
  ],
  [
    "rolled",
    "nightstand",
    [
      "The nightstand, unguarded. The arm had gone wherever arms go. Now it wanted only a paw.",
      "It's an empty threat of a drawer. One tap would do it.",
    ],
  ],
  [
    "torchDead",
    "nightstand",
    [
      "The nightstand, its drawer hanging open. Whatever was in it has left in search of a bigger part.",
      "An empty drawer. She'll have searched it already. She's very thorough.",
    ],
  ],
  [
    "stringGiven",
    "toothbrush",
    [
      "The toothbrush, no longer holding anything up. Its batteries were there for the taking.",
      "It hums if you press the button. Everything in this flat hums. I'm beginning to take it personally.",
    ],
  ],
  [
    "torchWorks",
    "torch",
    [
      "The torch, awake and shining. It wanted to be somewhere dark. A closet, for instance.",
      "Pick it up, take it to the hall. I'd carry it for you, but we've been over the matter of my arms.",
    ],
  ],
  [
    "balcony",
    "balcony door",
    [
      "The balcony door, open to the evening and the sound of one pigeon rehearsing his vows.",
      "They did that together, you know, the two of them. I only described it.",
    ],
  ],
  [
    "cerealDown",
    "fridge",
    [
      "The fridge, with nothing on top but a ring of dust in the shape of a cereal box.",
      "Milk, cheese, half an onion. It hasn't changed. I like that about a fridge.",
    ],
  ],
  [
    "sockGiven",
    "baskets",
    [
      "Two wicker baskets, one green sock lighter than they were.",
      "Only string now. So much string. She counts it, you know.",
    ],
  ],
  [
    "sockGiven",
    "Admiral",
    [
      "The Admiral, restored to his full nine legs, one of them wool. He has never stood prouder in an inch of water.",
      "He's stopped saying 'when I had nine legs'. The whole bathroom is grateful.",
    ],
  ],
  [
    "beam",
    "crane",
    [
      "The crane, lit up from top to bottom, with a long loop of cable hanging down where a paw could reach.",
      "The lighthouse did that. Well, Marble did that. Well, you did. Don't let it go to your head.",
    ],
  ],
  [
    "gateOpen",
    "Hall Street gate",
    [
      "The gate to Hall Street stood open, its hinges gleaming with oil and smelling of Friday.",
      "Beyond it, a street, a club and a great deal of dust. Send somebody through.",
    ],
  ],
  [
    "watered",
    "Fernando",
    [
      "The singer, fresh and green, giving 'Keith' everything he had. There are eleven verses.",
      "He's on the ninth verse. The leaf has only just fallen.",
    ],
  ],
  [
    "sunFree",
    "Sir Gary",
    [
      "Sir Gary, awake, with a royal seal and a slice of wedding cake he thinks nobody has noticed.",
      "He's guarding that cake with his life. I'd learn what I could about it, and then I'd stare.",
    ],
  ],
  [
    "sunFree",
    "Sun",
    [
      "The sun, out of its cage and enormously pleased with the sky.",
      "It's a kind sort of sun. If you ever had something that needed drying, I think it would listen.",
    ],
  ],
  [
    "shipReady",
    "royal ship",
    [
      "The royal ship, her sails full of somebody's good night's sleep, straining to be off.",
      "All aboard who are going aboard. That'll be the cats. I'll take the narrow chair at the back.",
    ],
  ],
  [
    "dragonGate",
    "dragon's gate",
    [
      "The dragon's gate, open, with three seals in three locks. Such symmetry. I had to have a moment.",
      "In there is the last piece, and something wrapped around it. Mind the tail. No, really, do mind the tail.",
    ],
  ],
  [
    "partThree",
    "human",
    [
      "The human, still asleep. In a few minutes they'd wake, and pick up a page, and wonder about the tape.",
      "They'll never know the half of it. That's all right. You do.",
    ],
  ],
];

/** The same thing, looked at over and over. */
export const stares = [
  "Still {here}. I've described it twice, and I stand by both.",
  "You could send a cat, you know. That's what they're for. They're standing right there.",
  "I've begun to worry about you and {here}.",
  "I'll go round again, if you like. I'm a professional. But you'll have to imagine the enthusiasm.",
  "Look all you want. I'm not going anywhere. I've checked, and I can't.",
];
