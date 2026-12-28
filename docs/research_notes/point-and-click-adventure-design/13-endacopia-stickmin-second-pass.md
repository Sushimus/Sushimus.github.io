# Endacopia and Henry Stickmin: second pass (raw text)

Research date: 28 Dec 2026. Everything paraphrased; quotes are under 15 words and rare. Evidence types are labelled: MEASURED (counts, platform data), DEVELOPER (creator's own words), CRITIC, PLAYER, INFERENCE (mine).

Method note: the Steam `appreviews` JSON endpoint named in the brief answered every request with a 302 redirect to the Steam home page from this machine (also for an unrelated app), so it was not usable. The same review text is public in Steam's community hub (`steamcommunity.com/app/<id>/negativereviews/` and its `homecontent` paging), which I read with a small script (English, sorted by "most helpful", not-recommended only). Steam's news API worked for Endacopia; for Henry Stickmin it returned zero items. Attempts to read Newgrounds, Fandom, TV Tropes, TCRF and KnowYourMeme pages were refused or hostile in round 1 and I did not retry them or route around them (one Wayback attempt for those pages was blocked by the permission system, so I stopped).

## 1. Source register

All RAW means the full page text (or full API payload) was downloaded and read or keyword-searched by me, not summarised by a tool. "Read" counts below say how much was actually eyeballed.

### Endacopia

| #   | Source                                                                                                                                                                                                       | Type               | Status                                                                                          |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ | ----------------------------------------------------------------------------------------------- |
| E1  | Steam news posts for appid 2684630, patch notes 1.01 to 1.08 (28 Jul to 7 Aug 2026) and merchandise post (16 Oct 2026), by Andyland. https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=2684630 | DEVELOPER          | RAW, all 9 posts in full                                                                        |
| E2  | Steam store appdetails API, Endacopia (price, recommendations 10,155, achievements, demo appid 4582420)                                                                                                      | MEASURED           | RAW                                                                                             |
| E3  | Steam achievements page for Endacopia (16 achievements, 4 hidden) https://steamcommunity.com/stats/2684630/achievements                                                                                      | MEASURED/DEVELOPER | RAW                                                                                             |
| E4  | Steam negative reviews, English, 94 reviews (probably all English negatives; paging ended at page 11)                                                                                                        | PLAYER             | RAW; all 94 read at about 400 characters each, about 15 read near-fully                         |
| E5  | Steam positive reviews, English, top 80 by helpfulness                                                                                                                                                       | PLAYER             | RAW; 27 read, rest skimmed                                                                      |
| E6  | itch.io demo page by Andyland, with comments p.1 (40 of 551) https://andyl4nd.itch.io/endacopiademo                                                                                                          | DEVELOPER + PLAYER | RAW                                                                                             |
| E7  | itch.io comment by NolanAlighieri reviewing the demo (c. 2023) https://itch.io/post/8650597                                                                                                                  | PLAYER (streamer)  | RAW                                                                                             |
| E8  | Adventure Game Hotspot review, Sam Amiotte-Beaulieu, 10 Aug 2026                                                                                                                                             | CRITIC             | RAW (about 60 percent read closely, rest keyword-searched)                                      |
| E9  | Adventure Game Hotspot Kickstarter announcement, Jack Allin, Oct 2022                                                                                                                                        | CRITIC/news        | RAW, page text is thin                                                                          |
| E10 | PC Gamer, Elie Gould, 6 Oct 2025 (round 1 had only the headline)                                                                                                                                             | CRITIC             | RAW in full                                                                                     |
| E11 | PC Gamer, Jonathan Bolding, 30 Oct 2022 demo article                                                                                                                                                         | CRITIC             | RAW in full                                                                                     |
| E12 | Kotaku, Zack Kotzer, 1 Aug 2026                                                                                                                                                                              | CRITIC             | RAW in full                                                                                     |
| E13 | Automaton (Japanese), 28 Jul 2026, via curl (round 1 read it through a summary)                                                                                                                              | news               | RAW, key paragraphs read                                                                        |
| E14 | Wikipedia "Endacopia", raw wikitext through the MediaWiki API (18 months of edits not checked; reception section empty)                                                                                      | encyclopedia       | RAW                                                                                             |
| E15 | Treyex Gaming walkthrough                                                                                                                                                                                    | fan guide          | RAW, keyword-checked                                                                            |
| E16 | Endacopia fan wiki endacopia.org                                                                                                                                                                             | fan wiki           | RAW, but it reads as auto-generated and says it has not reproduced endings. Not used for facts. |

### Henry Stickmin

| #   | Source                                                                                                                                                  | Type                          | Status                                                                                                                     |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| H1  | Steam appdetails (1089980): 57,160 recommendations total, price, tags                                                                                   | MEASURED                      | RAW                                                                                                                        |
| H2  | Steam achievements data for the Collection (82 achievements, names and descriptions, hidden flag) https://steamcommunity.com/stats/1089980/achievements | MEASURED/DEVELOPER            | RAW, all 82                                                                                                                |
| H3  | Steam negative reviews, English, 576 reviews (paging ended at page 59, so this should be nearly all English negatives)                                  | PLAYER                        | RAW; all 576 processed by script; about 190 of the longer ones read at 330 characters each; counts below are keyword-based |
| H4  | Steam guide "100% All Endings, Achievements, and Bios", Hashful, Sep 2025 (route-by-route option lists with QTE flags)                                  | PLAYER guide                  | RAW, about 70 percent read                                                                                                 |
| H5  | Steam guide "100% Guide for Henry Stickmin", Banafrit, Aug 2020 (updated 2025)                                                                          | PLAYER guide                  | RAW, change log and intro read                                                                                             |
| H6  | Adventure Gamers "Following Freeware" columns: Stealing the Diamond (Jul 2011), Infiltrating the Airship (May 2013), Fleeing the Complex (Nov 2015)     | CRITIC, contemporaneous       | RAW, the Stickmin paragraphs in full                                                                                       |
| H7  | The Koalition, Gary A. Swaby, 25 Nov 2015, Fleeing the Complex                                                                                          | CRITIC                        | RAW in full (short)                                                                                                        |
| H8  | PC Gamer, Shaun Prescott, "Five new Steam games you probably missed", 10 Aug 2020                                                                       | CRITIC                        | RAW (blurb only)                                                                                                           |
| H9  | Gameramble review, 2020s (score 8.7 "Outstanding")                                                                                                      | CRITIC                        | RAW in full for the Stickmin section (round 1 used a fetch summary)                                                        |
| H10 | iTechPost, 17 Nov 2022                                                                                                                                  | CRITIC                        | RAW, about half read                                                                                                       |
| H11 | Innersloth product page; Innersloth blog 2 Aug 2019 ("New Map + Henry Update!")                                                                         | DEVELOPER (publisher)         | RAW                                                                                                                        |
| H12 | Wikipedia "Draft:Henry Stickmin" (merged from the Collection draft; declined 24 May 2026), raw wikitext via API                                         | encyclopedia, low reliability | RAW                                                                                                                        |
| H13 | Zanzlanz blog, "I Made Music for The Henry Stickmin Collection!" (2020)                                                                                 | contributor testimony         | RAW                                                                                                                        |
| H14 | superbuting blog, Sep 2024; tofutush blog, Aug 2025                                                                                                     | PLAYER essays                 | RAW                                                                                                                        |

SNIPPET only (search-result text, not opened): Fandom developer-commentary and Fails pages, TV Tropes, a Newgrounds 2011 interview (TheInterviewer, No. 55), Patreon interview post (paywalled), Metacritic. They are quoted below only where marked SNIPPET.

Injection note: nothing in the pages I downloaded addressed AI agents. (The TCRF page flagged in round 1 was not touched again.)

## 2. Findings: Endacopia

### 2.1 Creator's own words (what exists)

No interview with Andyland (Andres Guerrero) exists in anything I could reach, and two web searches for interviews, devlogs and Kickstarter updates found none. His own words are in three places.

- **Steam patch notes (E1, DEVELOPER).** Nine posts, all signed "Andy", in a warm first-person voice. 1.01 (28 Jul) thanks players and lists five bugs, plus a known rare crash in the dice minigame room. The notes say a bug where spam-clicking the bathroom door in the demo crashed the game is fixed, which is direct evidence players mash clicks. 1.02 (29 Jul) lists a dozen softlocks: opening the inventory while rooms transition, skating near the bridge, the roulette lever, the toy/marble grid, the camera item on certain characters. 1.04 (31 Jul) turns on Steam Cloud saves and fixes "Null pointer referenced" crashes. The dice-room recode was tried twice and rolled back because it crashed saves that had already entered the room. 1.05 adds + / - volume keys because a zero volume setting persisted into new games; 1.07 makes volume keys require holding Left Shift, adds F9 for 100 percent volume, and re-fires Steam achievements from the title screen for people who had finished but not received them. 1.05 also fixes "Mirianne" turning into "Miriam" halfway through the game, plus typos. 1.08 (7 Aug) says remaining bugs are minor visuals, pirated or old builds, and frame-perfect attempts to break the game, and says he is taking time off with family. Merchandise post (16 Oct): plush toys through Youtooz, other merchandise through Fangamer, and "dream project" wording.
  Design lessons from the notes: the bugs that hurt were inventory-open-during-transition softlocks, rendering-layer order, and save-state edge cases. A small browser game should block UI during transitions and keep state in a single serialisable object.
- **itch.io demo page (E6, DEVELOPER).** He describes himself as creator, artist, programmer, sound designer and writer; Packtion is composer. He urges players to try the demo blind. The page markets it as a "nontraditional" point and click, and quotes a playtester comparing it to Pajama Sam crossed with Petscop. Players ask for a Mac build of the full game; others ask for a music slider. The demo shipped with a separate config launcher (E7).
- **Kickstarter.** The campaign page itself was not read (the site refuses automated readers, and my one archive attempt was blocked). Figures come from Automaton (E13): goal 20,000 dollars, raised 52,313 dollars. AGH (E9) confirms a 20,000 dollar goal and a 25 Nov 2022 deadline.

### 2.2 Tools and technique

- Wikipedia's infobox (E14) lists the engine as Adventure Game Studio, with no citation; its categories also include "Adventure Game Studio games". A forum commenter said the same in round 1.
- Supporting but indirect: the patch notes use the exact runtime message "Null pointer referenced", which I recognise as an Adventure Game Studio runtime error (INFERENCE from my own knowledge; I did not find a source that says so). The demo's separate config program (E7) is also typical of AGS builds (INFERENCE).
- Not established: whether animation is hand-drawn frame animation, sprite puppetry or 3D models. AGH (E8) calls the presentation "2D, except when it's 3D" and tags it 2D/2.5D; Kotaku says the main character is "rendered in nascent computer orbs" (E12). The 3D bits are the first-person boxing screens (E8).
- Solo scope: Andyland did art, code, sound design, writing (E6). Reported development span 2022 to 2026, roughly four years from demo to full release (E10, E13).
- Other mechanical details visible in patch notes: a day/night cycle with a chasing figure; a telescope, camera, metal detector and skateboard as equippable items; a "text parser dialogue sequence" with a character called Blue Boon (E1, 1.01); a quiz-style typed question section in ending C (E4 review, E14).

### 2.3 Cursor, verbs, and the response to clicking

From AGH (E8) and Wikipedia (E14), consistent with each other:

- WASD moves Mellow; the mouse is the cursor. Left click performs the current verb; right click cycles verbs: Observe, Speak, Interact (E8). No hotspot highlighting. Nearly everything in the background that is not floor or wall reacts, even when the only result is a joke, such as Mellow reaching for a light he cannot reach or talking to an inanimate object (E8, E7).
- Interact on Mellow himself opens the inventory. Items cannot be examined, but they are drawn clearly enough not to need it (E8).
- At the start Mellow has no eyes, hands or mouth, so verbs are unavailable until he regains them; early on he can only walk onto buttons and push switches (E8). This is a neat tutorial technique: the verb set is introduced by taking it away.
- Reaction to random clicking: the reviewer on itch (E7) says the invitation to click on anything is "where the magic lies" and compares it to old point and click games where everything answers; Kotaku says solutions hide inside looping animations that start on click, and that most doors lead to a smiley face, minigame or silly noise, with a few opening onto something eldritch (E12). The patch note about spam-clicking a door crashing the demo (E1) is the developer-side evidence of mashing.
- The same mechanic draws complaints: the demo reviewer found right-click verb cycling awkward and WASD at odds with a mouse-driven game (E7); two Steam reviewers refunded over WASD in a point and click (E4); several said inventory cycling is clunky (E4). One reviewer who played on a trackpad could not manage the boxing (E4).

### 2.4 Opening minutes, step by step (E10, E11, E15, E8, E12)

1. Warning screen first: some parts may be disturbing (E8). Content warning also on the Steam page (round 1).
2. Mellow starts in his bedroom, a safe room with a talking computer (the "compooter", E10) and a framed drawing with a block of flesh behind it that knows a password (E10). A program called doors.exe on the computer is used repeatedly and is later re-run in newer versions, according to a fan walkthrough (E15, FAN).
3. A hint-giving sign called Tip appears early (E8, E10); the PC Gamer writer calls him a sign with a mouth.
4. Vibes-logic puzzles: spinning on the chair opens a vent (E10). The reviewer says the puzzles make sense despite chaos.
5. First boss: a wall clock with arms and legs (Clocky) interrupts the exit; it teaches the guard-in-the-direction-of-the-attack combat and dies in a comic gory way, with the game character quoting a catchphrase (E10, E15).
6. After the bedroom, a toilet creature (a large red tongue-like thing, E8) takes Mellow down the drain; he hits a pipe and loses his eyes, hands and mouth (E8, E14).
7. He lands in a grassland with three doors: an arch with a day/night clock, a Ferris wheel, and a tall concrete building (E8). Each leads to one of three worlds (Timesville, Misery Town, the Office) done in any order.
8. After all senses are back, he returns to the house for further sub-quests; a toilet creature wants a map, then a handsaw, and the real vs toy handsaw choice splits endings A and B (E14).

The player's first negative-review complaint about the stretch right after the demo ends: tools just taught become unusable and the hint system is off in some branches (E4 #93). That is useful to a designer: never remove the player's verbs after teaching them, unless it is the point.

### 2.5 Tone shift: friendly to horror

- Surface: edutainment look (Putt-Putt, Pajama Sam, E12). Underneath: Kotaku says it takes few clicks to peel back the whimsical facade (E12). PC Gamer (2022) says the humour "threatens to verge into" traumatic horror (E11). AGH says the player can laugh out loud and then scream (E8).
- Structure of the shift (E8, E12): jokes and animations on most clicks, a death cutscene for each death that parodies Sierra deaths, while a few rooms are truly disturbing. Mellow's death comment about "what a dream" resets him (E8).
- Warning and ending C: a Steam reviewer offers a test (examine the demo boss corpse; if you laugh at the contrast, you will enjoy the game; if you say "ew", stay away) and calls the full game much darker (E4 #56). Six of 94 negatives (about 6 percent) mention darkness or discomfort.
- Scare design: reviewers on Steam praise subtle scares over jump scares, but a negative reviewer says there are so many scare moments back to back that none surprise, and complains about sound mixing (E4 #9). Another says the horror is thin (E4).

### 2.6 Meta elements

- doors.exe: an in-fiction program on the bedroom computer (E15, FAN). The fan source is the only one that describes it.
- "Achievement Unlocked: Clicked the poster" is a joke achievement (E3). "The Yeti: Find Andy" is a hidden achievement for finding the developer in the game (E3). The fan lore piece and Wikipedia say a secret ending after the three endings has Andyland performing a musical number with a Dance Dance Revolution-style minigame (E14).
- Backer cameo: a positive reviewer says kickstarter backers appear as small characters in the game (E5).
- The cast was named after the fact in patch notes: "Mirianne" becomes "Miriam" in-game before the fix (E1), "Nibble", "Beartha" (E1), "Boone" and "Blue Boon" (E1, spelling not consistent), "Thomas's grave" (E1).

### 2.7 Cast verification

Confirmed in at least one primary or critic source: Mellow (the child); Henry (the huge lizard, yellow with glasses per E8; "hulking sallow beast" per E12; burlap-covered per E10; these descriptions conflict, which probably reflects different scenes); Tip (the hint sign, E8, E10, E14); Clocky (E10, E15); the toilet creature (E8, E14); the Surgeon (E4, E8, E14); Scribbly the mannequin (E1, E14); Genesis-01 (E1, E14); Packtion (composer, E6, E14); the Trapezist (E1, E14); Ticketo and Ticketa (E14). Not confirmed anywhere in nine full-text sources: "Mr. Tembtom" (round 1's name). Treat it as an error unless a source appears.

### 2.8 Professional reviews and release context

- AGH (E8): rapturous, calls it an "absurdist masterpiece"; praises free world order, mini-games that last "less than a minute or two" each, death cutscenes, Tip. Criticism: bosses can be hard, one save file with a floppy-disk save point (wants multiple files), and some players will hate the action sequences. Roughly ten hours. I did not find the numeric score on the page (round 1 said 97 percent; UNVERIFIED).
- PC Gamer 2022 (E11): short demo preview, mixed ("may or may not be worth going on"). PC Gamer 2025 (E10): a feature framing the game as a Petscop-like spiritual successor; the writer admits to not understanding most of what is going on but says puzzles follow vibes. Notes the Steam page then said "coming soon".
- Kotaku (E12): stylistic essay on the school-computer-lab horror subgenre, comparing to Baldi's Basics, Amanda the Adventurer.
- itch reviewer (E7): positive but critical of controls.
- No negative professional review found.
- Steam numbers: recommendations total now 10,155 (E2). The 98 percent positive and 8,587 count from round 1 were from earlier in the same period; I could not re-read the percentage because the Steam page's rating text is not in the API. Demo page: 95 percent positive of 206 (page text, partial).

### 2.9 Steam reviews: themes

Counts are keyword-based, overlapping, approximate. Sample: 94 not-recommended English reviews (15 were refunds, 1 was received free, median playtime 7.5 hours; 10 were joke or one-liners); plus 80 positive reviews sampled.

| Theme (negative)                                              | About | Typical content                                                                                                      |
| ------------------------------------------------------------- | ----- | -------------------------------------------------------------------------------------------------------------------- |
| Combat, bosses, boxing controls, difficulty                   | 27    | Clocky rematch, final boss speed, trackpad and Steam Deck play, no difficulty setting, frame-perfect soccer minigame |
| Story, pacing, focus, "stuff just happens"                    | 23    | Charming set pieces without arc; tone wobbles between edutainment, creepypasta and Undertale                         |
| Humour or tone taste ("theatre kid", Tumblr-ish, creepypasta) | 19    | Taste reviews, not mechanics                                                                                         |
| Puzzles obscure, needs guide, hint character not enough       | 18    | Constellations, big TV, clown sections, optional vs required unclear                                                 |
| Mini-games frustration (soccer ball, train, fishing, dice)    | 18    | Soccer ball by far the most named; also a crash on the train segment                                                 |
| Price or value                                                | 14    | Mostly "too pricey for what it is"                                                                                   |
| Controls: WASD, verb cycling, inventory, Steam Deck           | 11    | See 2.3                                                                                                              |
| Softlock, bug, crash                                          | 10    | Many fixed by 1.01 to 1.08                                                                                           |
| Horror weaker than advertised                                 | 8     |                                                                                                                      |
| Single save slot, lost progress, crash overwrites             | 7     | Also about 6 near-misses where the review text says more but the regex missed it                                     |
| Audio levels or mixing                                        | 6     |                                                                                                                      |
| Too dark or disturbing                                        | 6     |                                                                                                                      |

Positive reviews (80 sampled): atmosphere and passion, music and sound design, humour, characters, "ask Tip for a hint" removing frustration, secrets and endings, the dyslexia accessibility request (dialogue skipping before it can be read; top-voted overall at 956 helpful). A positive reviewer notes that puzzles are mostly logical but the ending-C secrets can be cryptic.

Cross-check against AGH: critic found puzzle logic fair; Steam negatives say the opposite for specific sections, suggesting the hint system helps most but not all.

Design takeaways (INFERENCE grounded in the above): (1) save slots matter when endings branch late; (2) action minigames are the most polarising element; keep any timed action optional and forgiving; (3) make the optional/required distinction legible; (4) dialogue should be re-readable and not auto-advance; (5) say up front what the tone is.

## 3. Findings: Henry Stickmin

### 3.1 Creator and developer material

No creator interview was readable. What exists and what I could reach:

- Innersloth blog (H11, 2 Aug 2019): the Collection is described as five games with remastered backgrounds and sound plus a new finale "over 3 times the size" of the previous game; artist PuffballsUnited had been on the series for more than ten years; release then expected in 2020. The product page (H11) repeats "3x bigger than Fleeing the Complex" with 16 endings and 164 fails.
- Zanzlanz (H13, composer): wrote four tracks for the Collection, including a loop for a chase scene in Escaping the Prison, a drop that has to survive heavy distortion in Fleeing the Complex ("360 No Hope", a play on "360 no scope"), a track fitted around an animation in Completing the Mission, and an older car-alarm track in Stealing the Diamond. Shows that the team fit music to finished animation.
- SNIPPET only: a Newgrounds 2011 interview says the sequel push came after Breaking the Bank was front-paged and reviewers pointed out flaws; the livestream "developer commentary" (Dec 2020 and Jan 2021) reportedly covered cut content (an Ellie-as-Toppat idea dropped for time), regret about killing a team in one route, and an original "walkthrough" fail that parodied YouTube tutorials (with a stock Movie Maker opening and Notepad capture) that was replaced for licensing and preference. These are search-result snippets of Fandom pages, not read.
- Wikipedia draft (H12): says ForteBass wrote the code in Adobe AIR (the Flash games used Flash), some Flash-era sound effects came from other games and were replaced, and development paused in late 2018 for Among Us. Every one of these claims carries "citation needed". The draft was declined in May 2026 and its reviewer comment notes that IGN's entry is an empty database stub and PC Gamer and TheGamer coverage is brief.

### 3.2 Exact structure

Evidence is mainly the Steam achievements data (H2), the two Steam guides (H4, H5) and the Adventure Gamers reviews (H6).

- Episodes and counts (H2, "all N unique fails" achievements): Breaking the Bank 5 fails, 1 ending; Escaping the Prison 18 fails, 3 endings (ranks LU, BBO, SE); Stealing the Diamond 40 fails, 3 endings (ranks IoaS, UB, JPE); Infiltrating the Airship 60 fails, 4 ranked endings (GSPI, RPE, RBH, PBT) plus a fake "You Win!" ending; Fleeing the Complex 60 fails, 5 ranked endings (GI, CA, PD, IRO, TB); Completing the Mission 164 fails, 16 endings. Fail total 5+18+40+60+60+164 = 347, which matches the fan wiki figure round 1 had as a snippet.
- Ranks: each ending gets a letter rank code shown as an achievement, so ranks are ending labels, not graded scores in the Collection. In the 2015 Flash version, the game "tallies up your fails and assigns a grade" at the end (H7, CRITIC).
- Options per screen: Breaking the Bank offers six items at the single choice screen (shovel, explosives, teleporter, laser, wrecking ball, disguise; only disguise works) (H12, H4, H5). Later routes mix 2 to 8 options per screen; the Fleeing the Complex opening offers four named choices (Boost Up, Charge Tackle, Wait for Transfer, play dead) (H12, H4). Route length: from the Hashful guide's lists I count 8 screens in each Infiltrating the Airship ranked route, 5 to 8 in Fleeing the Complex, and 3 to 6 (mean about 4) per Completing the Mission ending (INFERENCE from the guide listing; the guide might omit minor screens).
- Retry behaviour: Adventure Gamers (2013, H6): after a failure you can retake the last decision, step back to the previous decision, or restart. The 2015 FtC review says the same and adds a map to jump to any scene reached, with each map location showing how many of its unique fails you have found (H6). In the Collection the map is how guides tell you to reach scenes ("if X is selected from the Map") (H4); Gameramble (H9) says the map tracks progress and lets you jump to any unlocked choice.
- Timed choices and QTEs: Adventure Gamers 2013: some segments need moderately quick action and being too slow generates its own fail (H6). 2015: some choices have an on-screen timer (H6). The Hashful guide marks QTE-timed options in route lists, for example Spook in the Records Library, Eject in the Warehouse, Beans in the Quarters Hallway, Block in Collapse!, Free Transform on the Top of the Train, and a whole route (SSR) described as one timed section. "Doing nothing" is sometimes a valid choice (H9; H4: "Select No Option" at the Cliffside Wreck, "Wait" at the Viewing Platform).
- Click input: the game is controlled with the left mouse button (H6). Bios are collected with a right click on a character in any scene (H4).
- Bios: characters can be added to a bio list by right-clicking them in cutscenes; each episode has a "find all bios" achievement (H2, H4). Hashful says the sensible method is to click everything while doing fails and clean up afterwards, and that bios in Completing the Mission take the most effort. The Banafrit guide's author repeatedly complains in the guide that readers ask where bios are (H5), and negative reviews call bios tedious padding (see 3.5).
- Medals: Steam achievements double as medals (H12). Many achievements are hidden-interaction jokes (3.4).
- Completing the Mission structure: it begins with a screen asking you to pick one ending each from the two previous episodes, and the route is determined by the pair (H12, H9). From the Hashful list I count 15 distinct pairs listed for 16 endings: Pure-Blooded Thief plus Convict Allies splits into two endings (PP and TR) by a final choice (Government or the Toppat Clan) (H4). 4 x 5 = 20 possible pairs, so the guide lists fewer pairs than that; I could not confirm how the others map (UNVERIFIED).
- Episode select: Gameramble says the map and unlocked choices let you jump (H9). I did not find a description of the top-level episode-select screen.

### 3.3 Evolution from Breaking the Bank to Completing the Mission

All of this is from H2, H4, H6, H12; the conclusions are INFERENCE.

1. Breaking the Bank (2008): one choice screen, six options, one success (disguise) and five fails; a closing sting (laser trap) means even success ends on a joke. Fail count 5.
2. Escaping the Prison (2010): same device, now with several valid solutions (file, drill, phone; three ranked endings) and 18 unique fails. Introduces QTEs (cell door, chase turns) and an achievement for clicking every donut.
3. Stealing the Diamond (2011): 40 fails; three ranks of increasing absurdity; the painting collectible (30 framed paintings) and a bios list; meta-jokes such as the error-message sequence.
4. Infiltrating the Airship (2013): 60 fails; "options by location" (map of airship areas) and multiple intermixed routes; real pop-culture quotation (Adventure Gamers lists Mass Effect, Final Fantasy, Wallace and Gromit style gadget references); timed segments.
5. Fleeing the Complex (2015): a companion (Ellie) as a binary branch; a map with a per-scene fail count (H6); a final grade; fully voiced hammy performances (H6).
6. Completing the Mission (2020): composes endings from two earlier episodes, 16 endings, 164 fails; per-route length shorter than earlier episodes. Steam negatives (H3) and the tofutush essay (H14) both say some routes feel rushed. Drawn out: more breadth (many short routes) bought at the cost of depth per route (INFERENCE).

### 3.4 Comedy mechanics: specific fails and successes

The sources give names and interaction rules, not frame-by-frame timing, so "length" is unknown for all of these and "text" is only given where a guide quotes it. Each entry: setup, choice, subversion, and what the designer can steal.

1. **Distraction dance, Fleeing the Complex** (H14, PLAYER essay). Setup: guards block Henry and Ellie. Choice: use a distraction. Subversion: Henry breaks into dance and the guards dance too, which baffles even the narrator who narrates failures. Mechanic: the plan works for the wrong reason, so success and fail merge into one gag. It was later turned into a Fortnite emote (H12).
2. **"Nailed it!", Fleeing the Complex, Ghost Inmate route** (H2, H4). Setup: Henry launches himself (Power Jump, Helium, Leaf) and falls flat. Choice: no extra choice; the player may spam-click where he would land. Subversion: spam clicking makes him stick the landing in each of three cutscenes. Mechanic: the player's impatience becomes the input; the fail is reversible by interacting with the animation.
3. **Ninja Star fail, Infiltrating the Airship (Records Library)** (H4). The fail text itself is interactive: clicking the letters spells a word, and the achievement is named "Famous Movie Line" with description "Okay, it's not THAT famous". Mechanic: the fail caption is a small toy, rewarding players who read it.
4. **Banana Bomb, Infiltrating the Airship (Cargo Bay, Evidence)** (H4, H2). Click a line of fail text and wait about three seconds; the achievement is called "Gold" with description "Is it edible?". Mechanic: delayed payoff for waiting after a fail.
5. **Slingshot, Fleeing the Complex (Airship)** (H4). The fail text offers a "click here for a medal" link, then says not to press a button; waiting and exhausting the dialogue awards "Easy Achievement" with description "It's easy." Mechanic: a joke about achievement-hunting that pays out as an achievement.
6. **Plunger Boots, Fleeing the Complex (Bowels of the Complex)** (H4). Keep clicking the fail text "aeiou"; achievement "aeiou". Mechanic: repeat-click joke with an absurd text rather than an animation.
7. **Retro Exhibit GoodBall, Stealing the Diamond** (H4, H2). Select GoodBall and remove three error messages before the fail screen appears; achievement "100111010" with a hex description that decodes to the word "missingno" plus a line break (my decoding of the bytes 6d 69 73 73 69 6e 67 6e 6f 0d 0a). Mechanic: fail screen is interrupted by a mini-task, a computer-glitch parody.
8. **Pay Respects, Completing the Mission (Mannequin option, Passenger Car)** (H4). When the fail text appears, press F; achievement "Respects" (hidden). Mechanic: the fail screen accepts a keyboard meme input.
9. **Freddy Fazbear, Fleeing the Complex (Yard, Tactical, leftmost option)** (H4, H2). After the fail, wait for a horror-game character to show up; the hidden achievement "Spooked" says it was "over 100" ("Haunted"). Mechanic: a long idle wait produces a jump-scare parody.
10. **Wormhole Rifle, Stealing the Diamond (Catwalk)** (H4). Clicking "here" in the fail text gives achievement "tl; dr" (hidden), description "Ain't got no time for that." Mechanic: the fail text is long on purpose and the shortcut is the joke.
11. **Walkthrough fail, Completing the Mission, Secret Weapon** (H4, H2). Spam-click after about 15 seconds during the Walkthrough cutscene for "Speedrun Strats" ("Glitchless."). A developer-commentary SNIPPET says the original version parodied early YouTube walkthroughs. The Banafrit guide notes it must be reached from the Toppat 4 Life path (H5).

Observations (INFERENCE from 1 to 11): about half of these gags live in the fail screen's text or the idle time after it, not in the animation. They reward the same behaviour (clicking, waiting, reading) that a point and click player does anyway. The fail rarely blocks: you can always retake the last decision (H6). Quick-time and timed fails are the exception, and the Steam negatives name them as the least liked (3.5).

What the sources do not give: fail length in seconds, exact wording of most fail text, and any creator explanation of timing.

### 3.5 Shortcomings: Steam negatives and critics

Sample: 576 English not-recommended reviews (H3): 187 are under 40 characters, 69 start with "Product refunded", 18 were received free, median playtime 3.9 hours, about 205 under 2 hours. Counts are keyword-based and overlap; read manually about 190 of them.

| Theme                                                        | About                                                              | Notes                                                                                                                          |
| ------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| Price or value ("not worth 15 dollars", on sale only)        | 118                                                                | Largest single reason; dominant words are overpriced, sale, refund                                                             |
| Crashes and fullscreen instability                           | 89 (37 name fullscreen)                                            | The game warns that fullscreen is unstable; many report crashes mid-Completing the Mission; some lose achievements or progress |
| Short, easy to finish, little replay                         | 94                                                                 | "2 to 5 hours to see everything"; one says 30 minutes                                                                          |
| Humour did not land, dated or reference-heavy                | 72                                                                 | Memes and references age; some "not funny over age 12"                                                                         |
| Already played free on Newgrounds or nostalgia-driven praise | 85 mention nostalgia, flash, or free versions (24 say "nostalgia") | "The 99 percent is nostalgia" is a recurring complaint                                                                         |
| Click-only, not much of a game, interactive cartoon          | about 24                                                           | Also "just watch it on YouTube" about 32                                                                                       |
| Achievements and bios grind, click-everything                | 44                                                                 | Bios called tedious padding                                                                                                    |
| Missing settings: volume, resolution, resizing               | 37                                                                 |                                                                                                                                |
| Reaction or QTE fails frustrating                            | about 4 explicit                                                   | Small but specific                                                                                                             |
| Remake changes disliked (art, sound, music)                  | 15                                                                 | "lost the charm"                                                                                                               |
| Joke reviews (Charles, Ellie, Toppat leader, 99 percent)     | 26                                                                 | Not signal                                                                                                                     |
| Innersloth policy on Among Us 3D                             | 1                                                                  | Off-topic                                                                                                                      |

Critic shortcomings:

- Gameramble (H9, 8.7): no puzzles or exploration, humour subverts logic so players seeking answers may be frustrated, short episodes, some dated references.
- PC Gamer 2020 (H8): says it is hard to say how much mileage anyone gets unless they already like the games.
- iTechPost (H10): gameplay is mostly choosing options; the article's grade (round 1 said 8/10) was not in the extracted text.
- Essay writers (H14): randomness can feel unfair (superbuting cites Masahiro Sakurai's video on randomness, SECOND-HAND); the tofutush essay notes Completing the Mission feels rushed in places.

Positives for balance: Koalition (H7) says the player will never mind the game-over screen because each outcome is a cheerful moment; PC Gamer calls them widely beloved; Gameramble praises replay and reanimation.

### 3.6 What YouTube and streaming contributed

Documented in the sources I could read: little.

- 32 Steam negatives say you can watch it on YouTube instead, and one says they had seen all fails from YouTubers (Markiplier named) years earlier (H3). That is PLAYER evidence that let's plays existed and reduced the purchase case, not a measure of benefit.
- Steam guide pages show unique visitors of 54,719 (Banafrit) and 15,439 (Hashful) and 3,680 and 1,251 favourites (H4, H5): measured, but for guides only.
- The Wikipedia draft claims the Among Us Toppat Airship map (Mar 2021) and a Fortnite emote (Jun 2022) (H12). I did not read those sources.
- A search result said the series gathered millions of views on Twitch and YouTube, from a low-reliability page (SNIPPET, not used).
  Conclusion: I can document that let's plays existed and that fans share the same 100 percent guides, but there is no readable data on how much YouTube drove the Steam release. UNVERIFIED.

## 4. Corrections to round 1 (file 06)

| #   | Round 1 claim                                                                                                          | Verdict                                                                                                                                                                    | Check                                  |
| --- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| 1   | Endacopia release on Steam 27 Jul 2026, publisher Andyland                                                             | CONFIRMED                                                                                                                                                                  | Steam appdetails (E2); Wikipedia (E14) |
| 2   | Kickstarter goal 20,000 dollars, raised about 52,300 (Automaton only)                                                  | CONFIRMED against Automaton raw text: 52,313. Goal confirmed by AGH too. Still not checked on Kickstarter.                                                                 | E13, E9                                |
| 3   | More than 2,500 concurrent players within 24 hours                                                                     | CONFIRMED as Automaton's wording citing SteamDB                                                                                                                            | E13                                    |
| 4   | Engine and toolchain unknown                                                                                           | PARTLY RESOLVED: Wikipedia lists Adventure Game Studio (uncited); patch-note wording is consistent. Not developer-confirmed.                                               | E14, E1                                |
| 5   | "Mr. Tembtom" cannot be confirmed                                                                                      | STILL UNVERIFIABLE: absent from nine full texts (AGH, PC Gamer x2, Kotaku, Steam news, Treyex, Wikipedia, itch, Steam reviews). Treat as wrong.                            |                                        |
| 6   | Right-click cycles Observe, Speak, Interact; clicking Mellow in Interact opens the inventory; items cannot be examined | CONFIRMED                                                                                                                                                                  | E8                                     |
| 7   | One save slot                                                                                                          | CONFIRMED, with the extra detail that saving happens at a sentient floppy disk                                                                                             | E8, E4                                 |
| 8   | About ten hours                                                                                                        | CONFIRMED (AGH reviewer's own playthrough; Steam median among negatives was 7.5 hours)                                                                                     | E8, E4                                 |
| 9   | Final boss Henry beaten by steering his swing into a hanging uvula                                                     | CONFIRMED by two sources (fan guide and Wikipedia plot)                                                                                                                    | E15, E14                               |
| 10  | AGH score 97 percent                                                                                                   | UNVERIFIABLE in extracted text; the page text I read had no number                                                                                                         | E8                                     |
| 11  | "No PC Gamer review found" for Stickmin                                                                                | WRONG: PC Gamer ran a short blurb (Shaun Prescott, 10 Aug 2020) and The Koalition reviewed Fleeing the Complex in 2015; Adventure Gamers covered three episodes at release | H6, H7, H8                             |
| 12  | 347 fails across all games; BtB 5, Prison 18                                                                           | CONFIRMED: the Steam "all unique fails" achievements add up to 347 with 5, 18, 40, 60, 60, 164                                                                             | H2                                     |
| 13  | Escaping the Prison has three endings (Badass Bust Out, Lawyered Up, Sneaky Escapist)                                  | CONFIRMED: ranks BBO, LU, SE                                                                                                                                               | H2, H4                                 |
| 14  | Completing the Mission has 16 endings and 164 fails                                                                    | CONFIRMED by Innersloth and by 16 ending achievements and a 164-fail achievement                                                                                           | H2, H11                                |
| 15  | Gameramble claims: strict timers, doing nothing can be valid, map helps, bios by clicking, Dragon's Lair comparison    | CONFIRMED (also score 8.7). Refinement: bios are right-click, not left                                                                                                     | H9, H4                                 |
| 16  | "Retries immediate, fail scenes short" (blog)                                                                          | CONFIRMED and sharpened: three retry options existed by 2013 (retake last decision, previous decision, restart)                                                            | H6                                     |
| 17  | Collection price 14.99 dollars, 98 percent of 41,542 reviews                                                           | OUTDATED, not wrong: total recommendations now 57,160 and the price shown was 5.99 dollars on the day I queried (a sale)                                                   | H1, H8                                 |
| 18  | ForteBass coded in Adobe AIR; paused late 2018                                                                         | UNVERIFIED: the draft states it but each claim is tagged "citation needed"                                                                                                 | H12                                    |
| 19  | Draft Wikipedia calls it point and click                                                                               | CONFIRMED text, but the infobox genre lists "Interactive film" and the page calls it a point and click series                                                              | H12                                    |
| 20  | Tip and Mellow confirmed                                                                                               | CONFIRMED                                                                                                                                                                  | E8, E10, E14                           |
| 21  | tposegaming fan lore (three endings)                                                                                   | CONFIRMED by Wikipedia plot and Steam achievements (Ending A, B, C, with a fourth secret ending reported); the fan site returned 403 this time so I did not re-read it     | E3, E14                                |
| 22  | Henry "hulking beast roaming"                                                                                          | CONFIRMED but descriptions conflict between Kotaku, AGH and PC Gamer                                                                                                       | E8, E10, E12                           |

## 5. Still open

- Creator interviews: none read for either creator. The 2011 Newgrounds interview, the Dec 2020 and Jan 2021 developer-commentary streams (transcripts), a Patreon interview post and any Kickstarter updates for Endacopia remain unread. The Newgrounds, Fandom, TV Tropes and Patreon pages are closed to automated readers; a Wayback attempt was refused by the permission layer. A human could read them and paste text.
- Endacopia engine confirmation, animation method, Kickstarter backer count and reward tiers.
- Endacopia AGH numeric score and any critic below 90 percent.
- Henry Stickmin: fail length, fail text and per-screen option counts for most screens; the exact mapping of all 20 earlier-ending pairs to 16 endings; whether the in-game map first appeared in Fleeing the Complex (the 2015 review says "this instalment also includes a map") or earlier; the structure of the top-level episode select; Metacritic user score (SNIPPET only); the amount of streamer and YouTube lift.
- Positive Steam review themes were sampled (80 of thousands) and counted only informally.
