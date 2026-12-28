# How successful point-and-click adventures overcome the genre's shortcomings (remedies by problem)

Method note: pages were read with a fetch tool that returns a model-written summary of the page, not raw text, except for the three PDFs (O'Rourke 2014, Maniktala 2020, Fendt 2012), which I converted to text and read directly. "OPENED" means the page or PDF was fetched and read this way. Where a fetch returned only an excerpt, that is flagged. "SNIPPET-ONLY" means I saw only search-result summaries. Designer claims are labelled as such. Inferences are labelled "Inference". Quotes are under 15 words.

## Source register

| #   | Source                                                                                                                      | Author, year                                         | Status                                                            | URL                                                                                                                                    |
| --- | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | "Why Adventure Games Suck"                                                                                                  | Ron Gilbert, date uncertain (see Gaps)               | OPENED                                                            | https://grumpygamer.com/why_adventure_games_suck/                                                                                      |
| 2   | "Hints and Dialogs" (Thimbleweed Park dev blog)                                                                             | Ron Gilbert, June 2017 (date from search snippet)    | OPENED                                                            | https://blog.thimbleweedpark.com/hints_and_dialogs.html                                                                                |
| 3   | "How and why to write low spoiler hints for adventure games"                                                                | Meghann O'Neill, Game Developer, 22 Mar 2021         | OPENED                                                            | https://gamedeveloper.com/design/how-and-why-to-write-low-spoiler-hints-for-adventure-games-                                           |
| 4   | "Hint Systems May Negatively Impact Performance in Educational Games" (ACM Learning@Scale 2014) ACADEMIC                    | O'Rourke, Ballweber, Popovic, 2014                   | OPENED (full PDF text)                                            | https://grail.cs.washington.edu/wp-content/uploads/2015/08/orourke2014hsm.pdf                                                          |
| 5   | "Extending the Hint Factory for the assistance dilemma: HelpNeed Predictor" ACADEMIC (arXiv preprint, NC State; NSF-funded) | Maniktala, Cody, Isvik, Lytle, Chi, Barnes, 2020     | OPENED (full PDF text)                                            | https://arxiv.org/pdf/2010.04124                                                                                                       |
| 6   | "Help seeking in Entropy Mastermind" Frontiers in Education ACADEMIC                                                        | Taylor, Hofer, Nelson, 2020                          | OPENED (page summary)                                             | https://www.frontiersin.org/article/10.3389/feduc.2020.533998/full                                                                     |
| 7   | "Achieving the Illusion of Agency" (interactive storytelling conference) ACADEMIC                                           | Fendt, Harrison, Ware, Cardona-Rivera, Roberts, 2012 | OPENED (full PDF text)                                            | https://www.cs.uky.edu/~sgware/reading/papers/fendt2012achieving.pdf                                                                   |
| 8   | "Puzzle Dependency Charts"                                                                                                  | Ron Gilbert, 10 Aug 2014                             | OPENED                                                            | https://grumpygamer.com/puzzle_dependency_charts                                                                                       |
| 9   | "Designing puzzles for adventure games: analyzing Monkey Island 2 puzzle dependencies and balancing"                        | Marcus Baumer, Game Developer, 2 Mar 2015            | OPENED                                                            | https://www.gamedeveloper.com/design/designing-puzzles-for-adventure-games-analyzing-monkey-island-2-puzzle-dependencies-and-balancing |
| 10  | "Flaws of an undead genre: what's wrong with point & click adventures?"                                                     | Marcus Baumer, Game Developer, 14 Aug 2018           | OPENED                                                            | https://www.gamedeveloper.com/design/flaws-of-an-undead-genre---what-s-wrong-with-point-click-adventures-                              |
| 11  | "The technique LucasArts used to design its classic adventure games" (write-up of GDC 2013 talk)                            | Noah Falstein talk, Game Developer write-up          | OPENED                                                            | https://gamedeveloper.com/design/the-technique-lucasarts-used-to-design-its-classic-adventure-games                                    |
| 12  | "The Case of the Golden Idol used frequent testing..." (Road to the IGF)                                                    | Game Developer, 2023 (year from URL)                 | OPENED                                                            | https://www.gamedeveloper.com/road-to-igf-2023/-the-case-of-the-golden-idol-i-used-frequent-testing-to-improve-its-mystery-solving     |
| 13  | Interview with Jakub Dvorsky on Machinarium                                                                                 | Game Developer, c.2009-10                            | OPENED                                                            | https://www.gamedeveloper.com/game-platforms/interview-amanita-design-s-dvorsky-on-i-machinarium-i-s-eerie-adventure                   |
| 14  | "How to solve a problem like Machinarium"                                                                                   | Glenn White, Game Developer, 2010                    | OPENED                                                            | https://gamedeveloper.com/design/how-to-solve-a-problem-like-machinarium                                                               |
| 15  | "The Walking Dead and the art of providing no good choice" (postmortem)                                                     | Kevin Bruner (Telltale), Game Developer, Mar 2013    | OPENED                                                            | https://www.gamedeveloper.com/design/-i-the-walking-dead-i-and-the-art-of-providing-no-good-choice                                     |
| 16  | "Double Fine talks adventure game mechanics and Kickstarter"                                                                | Game Informer, 27 Apr 2013                           | OPENED                                                            | https://gameinformer.com/games/broken_age/b/pc/archive/2013/04/27/double-fine-talks-adventure-game-mechanics-and-kickstarter           |
| 17  | "Broken Age and adventure game difficulty"                                                                                  | Reid McCarter, CGMagazine, c.2015                    | OPENED                                                            | https://www.cgmagonline.com/articles/columns/broken-age-and-adventure-game-difficulty                                                  |
| 18  | "Monkey Island, or how Ron Gilbert made an adventure game that didn't suck"                                                 | Jimmy Maher, The Digital Antiquarian, Mar 2017       | OPENED                                                            | https://www.filfre.net/2017/03/monkey-island-or-how-ron-gilbert-made-an-adventure-game-that-didnt-suck                                 |
| 19  | "Great moments in PC gaming: dying in Sierra adventure games"                                                               | PC Gamer (author not shown)                          | OPENED (excerpt, truncated)                                       | https://www.pcgamer.com/au/great-moments-in-pc-gaming-dying-in-sierra-adventure-games                                                  |
| 20  | "UI in Action" (Thimbleweed Park dev blog)                                                                                  | Ron Gilbert, c.2015                                  | OPENED                                                            | https://blog.thimbleweedpark.com/ui_in_action.html                                                                                     |
| 21  | "Everything changed between Return of the Obra Dinn's demo and launch"                                                      | PC Gamer (Lucas Pope quoted)                         | OPENED (excerpt only)                                             | https://www.pcgamer.com/everything-changed-between-return-of-the-obra-dinns-demo-and-launch                                            |
| 22  | Return to Monkey Island: Gilbert and Grossman on writing/design                                                             | Game Developer, 2022                                 | OPENED (about interface only; nothing on hints)                   | https://gamedeveloper.com/design/return-to-monkey-island-ron-gilbert-dave-grossman-writing-design                                      |
| S1  | Ars Technica interview with Gilbert and Grossman, Apr 2022 (fetch blocked)                                                  | Ars Technica                                         | SNIPPET-ONLY (via search-result summaries citing NME, GamesRadar) | https://www.nme.com/news/return-to-monkey-island-to-include-a-built-in-hint-system-3211952                                             |
| S2  | Reviews of Return to Monkey Island (GamesRadar, GamingTrend, Game Informer, etc.)                                           | various, 2022                                        | SNIPPET-ONLY                                                      | https://www.gamesradar.com/return-to-monkey-island-review                                                                              |
| S3  | VideoGamer / Kotaku interviews on Thimbleweed verbs                                                                         | 2017                                                 | SNIPPET-ONLY (VideoGamer URL 404'd on fetch)                      | https://www.videogamer.com/features/ron-gilbert-on-thimbleweed-park-nostalgia-and-the-charm-of-lucasfilm-games                         |
| S4  | Professor Layton hint coin wiki pages                                                                                       | fan wikis                                            | SNIPPET-ONLY                                                      | https://strategywiki.org/wiki/Professor_Layton_and_the_Unwound_Future/Hint_Coins                                                       |
| S5  | Henry Stickmin Collection Steam/Metacritic pages                                                                            | 2020                                                 | SNIPPET-ONLY                                                      | https://store.steampowered.com/app/1089980                                                                                             |
| S6  | Hotspot highlighting (GiantBomb, TVTropes, forums)                                                                          | various                                              | SNIPPET-ONLY                                                      | https://giantbomb.com/wiki/Concepts/Hotspot_Highlighting                                                                               |
| S7  | Andersen et al., help button in Refraction (CHI 2012) ACADEMIC; Drawn: Dark Flight "advice" anecdote                        | cited secondhand inside source 4                     | NOT OPENED (secondhand via #4)                                    | https://grail.cs.washington.edu/projects/game-abtesting/chi2012/chi2012.pdf                                                            |

Count: 22 opened (4 academic, one of them, source 5, a preprint), 7 snippet-only/secondhand. Source 6's page was read as a summary, so numbers from it come with that caveat.

---

## 1. Hints and help-seeking: what designers did and what research says

### Takeaway

Adventure designers converged on in-world, tiered, location-aware hints (Thimbleweed hint line, Return to Monkey Island hint book, Machinarium's gated walkthrough, Layton hint coins), all aimed at making help feel legitimate and keeping players out of web walkthroughs. The research is thinner and less reassuring than the designer claims: in the one large game study, all four hint designs slightly hurt performance, players resist asking for help, and help is requested late. Adaptive, state-aware hints did best, but that evidence comes from a logic tutor, not an adventure game.

### Cited Findings

- Gilbert (designer claim) tried a Thimbleweed hint object ("HintTron 3000") first and dropped it: players who were stuck clicked at random hoping for a hint, a cooldown felt artificial, and a currency ("specks of dust") frustrated players who could not find enough. He switched to a free phone line because the game already had working phones. Hints use the player's current location to stay relevant and avoid spoilers. Friction was deliberately built in: the player must find a phone and walk a hint tree. An option (`hintsEnabled: 0`) makes the phone ring unanswered for players who fear giving in. — [Gilbert, Hints and Dialogs](https://blog.thimbleweedpark.com/hints_and_dialogs.html)
- Gilbert also says hints were criticised as missing by casual press, and that hardcore players may dislike them. — [same](https://blog.thimbleweedpark.com/hints_and_dialogs.html)
- The Thimbleweed hint content was built, with permission, on incremental hint guides by Meghann O'Neill. She lists authoring principles: separate topic headings per problem so a player does not get an answer to a question they did not ask, repeat key nouns so each hint is self-contained, admit when a puzzle's logic is unclear, warn before the full spoiler, test for accidental spoilers, and branch for non-linear hubs. Costs: about 20 hours for one small game's guide, about 600 passages and months of work for Hero-U, and open interconnected games are harder to guide. — [O'Neill, Game Developer](https://gamedeveloper.com/design/how-and-why-to-write-low-spoiler-hints-for-adventure-games-)
- Machinarium (designer/critic account): the walkthrough is a hand-drawn comic gated behind a small minigame and shows only the current location's page. Critic Glenn White says this adds a small barrier that deterred him from casual use, kept him solving things himself, and let him get help without leaving the game. He concedes a determined player can read the whole guide. — [White, Game Developer](https://gamedeveloper.com/design/how-to-solve-a-problem-like-machinarium); [Dvorsky interview (hint system and gated walkthrough noted by the interviewer, no designer comment on it)](https://www.gamedeveloper.com/game-platforms/interview-amanita-design-s-dvorsky-on-i-machinarium-i-s-eerie-adventure)
- Dvorsky (designer claim) wants puzzles "somewhat hard", limited by few inventory slots and few locations, and says failure should be enjoyable. — [Dvorsky interview](https://www.gamedeveloper.com/game-platforms/interview-amanita-design-s-dvorsky-on-i-machinarium-i-s-eerie-adventure)
- Return to Monkey Island hint book (SNIPPET-ONLY, secondhand): Gilbert said it knows how far the player has got, escalates from a slight nudge to explicit instructions, and was meant partly to discourage online walkthroughs. Reviewers mostly praised it; one said it might be contentious and another said they needed it only two or three times. — [NME](https://www.nme.com/news/return-to-monkey-island-to-include-a-built-in-hint-system-3211952); [GamesRadar review](https://www.gamesradar.com/return-to-monkey-island-review)
- Professor Layton hint coins (SNIPPET-ONLY, fan wiki): ten starting coins, three tiered hints at one coin each, a "super hint" at two coins in later games, coins hidden in scenes (300 in one game, some missable), and a cursor blink in a later game when a coin is present. — [StrategyWiki](https://strategywiki.org/wiki/Professor_Layton_and_the_Unwound_Future/Hint_Coins)
- ACADEMIC: In Refraction (about 50,000 BrainPOP students, factorial design), all four hint designs (earned vs embedded x concrete vs abstract) performed slightly worse than no hints; baseline won introductory levels 89.45% of the time vs 87.84-88.52% with hints. Earned hints (given as rewards) lengthened play slightly (median 192 s vs 178 s for embedded hints) but did not raise performance. Players hoarded earned hints and used them mostly when struggling (about 75% of uses). Concrete hints were used more and helped more than abstract ones (win rate after a hint 86.4% vs 82.0%). Authors say effects were small, they cannot explain the harm, and hints did not adapt to the player's partial solution. — [O'Rourke et al. 2014](https://grail.cs.washington.edu/wp-content/uploads/2015/08/orourke2014hsm.pdf)
- The same paper reports (secondhand from prior work) that adding a help button to Refraction made players finish 12% fewer levels and play 15% less, though only 31% clicked it, and that Drawn: Dark Flight's team reversed hint avoidance by relabelling "hint" as "advice." Both are cited from other studies, not verified here. — [O'Rourke et al. 2014](https://grail.cs.washington.edu/wp-content/uploads/2015/08/orourke2014hsm.pdf)
- ACADEMIC: In a logic tutor with about 90% hint-justification across conditions, a data-driven "Adaptive" policy that offered proactive hints when a model predicted the student was unproductive cut help avoidance and improved post-test outcomes (shorter, more optimal solutions in less time). It also reduced hint-gaming (4% vs 12% of steps with excessive hint requests). The paper frames help avoidance and help abuse as two failure modes of the "assistance dilemma." — [Maniktala et al. 2020](https://arxiv.org/pdf/2010.04124)
- ACADEMIC: In Entropy Mastermind (17 participants), offered help was accepted in about a third of games and was requested late, usually after the code was already determined by the feedback; effect on guesses was only marginal (p = .056). Small sample, unrandomised order, authors' own caveats. — [Taylor, Hofer, Nelson 2020](https://www.frontiersin.org/article/10.3389/feduc.2020.533998/full)
- Machinarium and Thimbleweed both go through the game's own world; Bäumer's 2018 survey of player complaints recommends building hints into the world and story, citing Thimbleweed's phone. — [Baumer 2018](https://www.gamedeveloper.com/design/flaws-of-an-undead-genre---what-s-wrong-with-point-click-adventures-)

### Inferences

- Inference: the adventure-game consensus (hints should be in-world, tiered, optional, location-aware) is mostly supported by designer reasoning and reviewer praise, not by controlled studies; the controlled studies available are from educational games and tutors and partly contradict the optimism.
- Inference: three consistent design levers appear across designers and studies: reduce the stigma of asking (diegetic framing, "advice" wording, earned currency), keep friction just high enough to avoid reflexive use (Machinarium minigame, Thimbleweed phone hunt), and tier from nudge to answer. Tier-to-answer with a spoiler warning was recommended by O'Neill.
- Inference: for a small 404 game with a handful of rooms, a per-room two-or-three-step nudge (look, then where, then what) is cheap to author; a hint tree needs only the current-room state.
- Inference: Gilbert's failed "currency" and "cooldown" experiments suggest scarcity systems can backfire in games with few hint-worthy moments, though Layton's coin economy is a counter-example in a puzzle-first game.

### Gaps

- No controlled study of hints in a point-and-click adventure was found.
- Return to Monkey Island's hint book was read only through secondhand coverage; the Ars Technica interview itself could not be fetched.
- Machinarium minigame's measured effect on walkthrough use: only one critic's anecdote.

---

## 2. Interface reduction: verbs, highlighting, travel, controls

### Takeaway

Designers reduced verbs steadily (Gilbert: verbs mostly reduce to "use"; Double Fine: context-sensitive interaction) and added hotspot highlighting to kill pixel hunting, but nuance exists: Gilbert kept nine verbs in Thimbleweed for nostalgia while adding default-verb highlighting, and critics note highlighting trades discovery for convenience. Evidence on these changes is designer opinion and reviews, not measurement.

### Cited Findings

- Schafer (designer claim): Double Fine cut verbs from Maniac Mansion's list to Psychonauts' single one; nearly every verb amounted to "Use"; a context-sensitive interact command made intent clearer; a colleague's mother got stuck on Full Throttle's verbs but found the newer approach intuitive. Inventory items act as verbs (use knife on X). Fast travel can make backtracking acceptable (The Cave's backtracking complaints worried them). — [Game Informer 2013](https://gameinformer.com/games/broken_age/b/pc/archive/2013/04/27/double-fine-talks-adventure-game-mechanics-and-kickstarter)
- Gilbert's Thimbleweed UI: modelled on Monkey Island rather than Maniac Mansion's clunkier "what is" verb with double-click; relies on the sentence line updating as the cursor moves. — [Gilbert, UI in Action](https://blog.thimbleweedpark.com/ui_in_action.html)
- Return to Monkey Island (Game Developer interview, about interface only): the team dropped the verb coin and used Guybrush's thought lines for basic examining; controller play drives Guybrush directly and objects were spaced further apart than for mouse; walkable areas were tuned because "pointy edges" snag players. — [Game Developer 2022](https://gamedeveloper.com/design/return-to-monkey-island-ron-gilbert-dave-grossman-writing-design)
- SNIPPET-ONLY: Thimbleweed keeps nine verbs but highlights a best-guess verb on hover with right-click to execute (Kotaku, via search summary); Gilbert said he would experiment with interface in future games (VideoGamer, via search summary). Return to Monkey Island uses drag-and-drop inventory, no verbs, and a key to highlight and cycle hotspots (various reviews). — [GamesRadar review](https://www.gamesradar.com/return-to-monkey-island-review); [VideoGamer](https://www.videogamer.com/features/ron-gilbert-on-thimbleweed-park-nostalgia-and-the-charm-of-lucasfilm-games)
- Bäumer's list of complaints: slow walking and indirect controls (remedies: faster characters, direct controls, multiple control options); pixel hunting (remedy: avoid hidden hotspots, add a highlight button). — [Baumer 2018](https://www.gamedeveloper.com/design/flaws-of-an-undead-genre---what-s-wrong-with-point-click-adventures-)
- SNIPPET-ONLY on hotspot highlighting: Monkey Island 2 Special Edition's highlight button is a widely cited example; forum voices argue the real fix is design that makes players want to click the right areas, while some veterans value the hunt. No measurement found. — [GiantBomb wiki](https://giantbomb.com/wiki/Concepts/Hotspot_Highlighting)
- Maher criticises Monkey Island 2 for pixel hunts and arbitrary puzzles, so the problem existed in the best-regarded LucasArts titles. — [Maher 2017](https://www.filfre.net/2017/03/monkey-island-or-how-ron-gilbert-made-an-adventure-game-that-didnt-suck)

### Inferences

- Inference: for a web-page game, one-click interaction with a cursor change plus a hotspot-reveal key or button is the lowest-cost remedy and covers touch; verbs add cost without clear benefit in a small scope.
- Inference: highlighting's cost (turning exploration into a checklist) may be mitigated by making it a toggle or timed assist rather than default; this is my reasoning, not a sourced claim.

### Gaps

- Nothing found on touch-specific design, double-click exits, or Broken Age's drag mechanics beyond the Game Informer interview; search snippet suggested drag was kept but not verified.
- No data on whether highlighting reduces exploration or enjoyment.

---

## 3. Inventory removed or repurposed

### Takeaway

Little solid sourcing was found. Gilbert's rule is that an item players cannot retrieve must not be required later, and Obra Dinn / Golden Idol move the puzzle from item combination to deduction.

### Cited Findings

- Gilbert (designer claim): do not make players pick up an item they can never get again, either give reason to take it or hint that it will be needed. — [Gilbert, Why Adventure Games Suck](https://grumpygamer.com/why_adventure_games_suck/)
- Golden Idol's team maps the deductions needed per scenario as a "thought path" to check for too few or too many clues, and removed an unintended clue when testers skipped steps. They did not describe a formal hint system in that piece. — [Game Developer, Road to the IGF](https://www.gamedeveloper.com/road-to-igf-2023/-the-case-of-the-golden-idol-i-used-frequent-testing-to-improve-its-mystery-solving)
- Obra Dinn (excerpt): Pope found "how people died" too easy to determine to carry the game and shifted to identifying 60 victims through logic. — [PC Gamer](https://www.pcgamer.com/everything-changed-between-return-of-the-obra-dinns-demo-and-launch)
- Schafer notes inventory acts as the verb set, which is why reducing verbs leans on inventory. — [Game Informer 2013](https://gameinformer.com/games/broken_age/b/pc/archive/2013/04/27/double-fine-talks-adventure-game-mechanics-and-kickstarter)

### Inferences

- Inference: deduction replaces "try everything on everything" with a closed evidence set, which also shrinks the stuck state, but it demands careful clue-count tuning (Golden Idol's thought path).

### Gaps

- No sources opened on Loom's draft system, Samorost, Unavowed's party-based puzzles (search snippet only: puzzles change with party), or Kentucky Route Zero's rejection of inventory puzzles. Searches did not surface relevant designer statements.

---

## 4. Failure made fun: death, undo, custom responses

### Takeaway

Two lineages: LucasArts removed death and dead ends; Sierra made death a comic set piece. The Henry Stickmin model (fails are content) is plausible for a small 404 game but I could not source a designer explanation or the instant-retry mechanism.

### Cited Findings

- Gilbert (designer claim): players should be able to finish without dying or reloading if careful; danger is fine if survivable; save games should be for quitting, not for gameplay. — [Gilbert](https://grumpygamer.com/why_adventure_games_suck/)
- Maher: Lucasfilm adventures made lockouts and death impossible; Sierra's Lori Ann Cole opposed capricious death but wanted death possible for stakes. He also criticises Monkey Island 2's arbitrary puzzles. — [Maher 2017](https://www.filfre.net/2017/03/monkey-island-or-how-ron-gilbert-made-an-adventure-game-that-didnt-suck)
- Sierra deaths were authored comedy (animated deaths, narrated death screens in Space Quest); first playthroughs were a pain but deaths became part of the fun; some were arbitrary. Excerpt truncated before any save/undo discussion. — [PC Gamer](https://www.pcgamer.com/au/great-moments-in-pc-gaming-dying-in-sierra-adventure-games)
- Bäumer: unexpected, unfair deaths that erase progress are a flaw; real-time action sequences disrupt pacing, remedy is heavy playtesting with cutscene fallbacks. — [Baumer 2018](https://www.gamedeveloper.com/design/flaws-of-an-undead-genre---what-s-wrong-with-point-click-adventures-)
- SNIPPET-ONLY: Henry Stickmin Collection is rated "Overwhelmingly Positive" on Steam (about 43,800 reviews, 98%); store copy says incorrect choices lead to a fail; reviewers praise absurd fails and replay hunting for all endings. — [Steam](https://store.steampowered.com/app/1089980)
- Dvorsky (designer claim): failure is important and should be enjoyable. — [Dvorsky interview](https://www.gamedeveloper.com/game-platforms/interview-amanita-design-s-dvorsky-on-i-machinarium-i-s-eerie-adventure)

### Inferences

- Inference: "fail is content, retry is instant, no progress lost" combines Gilbert's no-lost-progress rule with Sierra's comic payoff; the difference from Sierra is that the cost of failure is near zero.
- Inference: a custom response for every wrong item-on-hotspot pair is not scalable, but a small set of specific lines on the likely wrong pairs plus rotating generic lines gets most of the effect. I found no source quantifying this.

### Gaps

- Nothing opened on custom-response practice (LucasArts default responses) or on the instant-retry design of Henry Stickmin; no developer commentary was retrieved.

---

## 5. Structure: parallel puzzles, difficulty modes, scoping, choice

### Takeaway

The strongest sourced remedy is structural: plan puzzles on a dependency chart, keep several lines open in parallel, and use bottlenecks at act ends. Difficulty modes and Telltale-style choice have more mixed evidence, and puzzle difficulty cannot be tuned like combat.

### Cited Findings

- Gilbert: dependency charts expose dead ends (Maniac Mansion, drawn without one, was full of them), non-linearity and bottlenecks; solving one puzzle should open several others; "nothing worse" than linear adventures. — [Gilbert, PDC](https://grumpygamer.com/puzzle_dependency_charts)
- Falstein (GDC 2013 write-up): keep it "bushy" so a stuck player has other tasks; work backwards from the climax; lengthen an easy section by splitting an item into parts, ease a hard one by adding alternative solutions or activities. — [Game Developer](https://gamedeveloper.com/design/the-technique-lucasarts-used-to-design-its-classic-adventure-games)
- Baumer on Monkey Island 2: four map-piece lines mostly independent with deliberate small cross-links; lines have 9-10 items each; start easy and ramp; the opening jail section is an easy gate shared by every chain. — [Baumer 2015](https://www.gamedeveloper.com/design/designing-puzzles-for-adventure-games-analyzing-monkey-island-2-puzzle-dependencies-and-balancing)
- Difficulty modes: Return to Monkey Island's casual mode is modelled on MI2 and Thimbleweed and simplifies puzzle steps (SNIPPET-ONLY, secondhand). — [NME](https://www.nme.com/news/return-to-monkey-island-to-include-a-built-in-hint-system-3211952)
- Critic McCarter: Broken Age's Act 1 was too easy for many players, Act 2 added timing and less obvious solutions and, in his opinion, brought back illogical puzzles; he argues adventure games lack a difficulty lever other than puzzle complexity, and no setting pleases both story and puzzle fans. His argument rests on his own experience, no data. — [CGMagazine](https://www.cgmagonline.com/articles/columns/broken-age-and-adventure-game-difficulty)
- Schafer (designer claim) wanted puzzles that make being stuck feel fun, and wondered whether narrative games should have puzzles at all. — [Game Informer 2013](https://gameinformer.com/games/broken_age/b/pc/archive/2013/04/27/double-fine-talks-adventure-game-mechanics-and-kickstarter)
- Gilbert on shorter games: should be tighter, no padding puzzles to justify price. — [Gilbert](https://grumpygamer.com/why_adventure_games_suck/)
- Telltale (designer claim): choices were handcrafted around a story "spine," every branch written fully, branches cut when uninteresting; costs were authoring effort, cross-episode consistency problems and a rewrite of episode two with schedule compression. — [Bruner, Game Developer](https://www.gamedeveloper.com/design/-i-the-walking-dead-i-and-the-art-of-providing-no-good-choice)
- ACADEMIC: in a text story, a linear version with immediate acknowledgment of choices produced no significant difference in reported agency from a truly branching one in four of five comparisons. Small, text-only, one scenario. — [Fendt et al. 2012](https://www.cs.uky.edu/~sgware/reading/papers/fendt2012achieving.pdf)
- SNIPPET-ONLY: Game Informer argues Telltale choices don't have lasting consequences; PC Gamer argues they matter for characterisation. — search summaries only.

### Inferences

- Inference: for a 404 mini-game, "locked-room scoping" (one or two screens, three or four independent mini-goals converging on one exit) is the economical form of parallel structure.
- Inference: Fendt's finding supports cheap "acknowledged but non-branching" choices, but it is a text experiment and may not transfer to a game with spatial interaction.

### Gaps

- No sources opened on timed interactivity, Thimbleweed's casual mode directly, MI2 "mega-monkey" mode, or Obra Dinn / Golden Idol difficulty design beyond one article each.
- Evidence that parallel structure reduces player quitting: none found, designer claim only.

---

## 6. Playtesting practice

### Takeaway

The best-documented practice is early, small-group, observed playtests plus a map of required deductions, but I found little on adventure-specific unfair-puzzle detection beyond that.

### Cited Findings

- Golden Idol team: test as early as spreadsheets and placeholder art, a regular group of four or five friends per scenario, prefer playtest interviews over hard data, prioritise pacing first, then small readability fixes (redrawing an unrecognisable visual). — [Game Developer](https://www.gamedeveloper.com/road-to-igf-2023/-the-case-of-the-golden-idol-i-used-frequent-testing-to-improve-its-mystery-solving)
- O'Neill: test hints for accidental spoilers; testing is demanding. — [O'Neill](https://gamedeveloper.com/design/how-and-why-to-write-low-spoiler-hints-for-adventure-games-)
- Return to Monkey Island team tuned walkable-area shapes after watching players (stated, details thin). — [Game Developer 2022](https://gamedeveloper.com/design/return-to-monkey-island-ron-gilbert-dave-grossman-writing-design)
- Bäumer advises heavy playtesting for any real-time sequences. — [Baumer 2018](https://www.gamedeveloper.com/design/flaws-of-an-undead-genre---what-s-wrong-with-point-click-adventures-)

### Inferences

- Inference: for a solo developer, silent observation of a few people playing, noting where they pause longest, then writing a nudge or adding an alternate path at those spots, matches all of the above. Logging the time spent per room and wrong-combination attempts is cheap on a web page; I did not find a source measuring this.

### Gaps

- No GDC talks on adventure playtesting were retrieved; no academic study of puzzle-fairness testing.

---

## 7. Where remedies failed or drew criticism

### Takeaway

Every remedy has a documented or plausible cost: hints may not help and get avoided, highlighting may flatten exploration, difficulty tuning splits audiences, choice systems get called hollow, and removing death does not remove the frustration of being stuck.

### Cited Findings

- Hints did not improve performance and slightly reduced it in the largest hint study. — [O'Rourke et al. 2014](https://grail.cs.washington.edu/wp-content/uploads/2015/08/orourke2014hsm.pdf)
- Help is avoided or requested late. — [Taylor et al. 2020](https://www.frontiersin.org/article/10.3389/feduc.2020.533998/full); [Maniktala et al. 2020](https://arxiv.org/pdf/2010.04124)
- Hint temptation: Gilbert added a switch that makes the phone go unanswered. — [Gilbert](https://blog.thimbleweedpark.com/hints_and_dialogs.html)
- Machinarium's gate is defeatable by reading the whole guide. — [White](https://gamedeveloper.com/design/how-to-solve-a-problem-like-machinarium)
- Return to Monkey Island: hint book called possibly contentious, and a few puzzles needing leaps of logic (SNIPPET-ONLY reviews). — [GamesRadar review](https://www.gamesradar.com/return-to-monkey-island-review)
- Broken Age: too easy in Act 1, harsher timing and obscure solutions in Act 2 drew criticism. — [CGMagazine](https://www.cgmagonline.com/articles/columns/broken-age-and-adventure-game-difficulty)
- Removing death does not necessarily fix frustration: a commenter argued backtracking and re-checking are equally unpleasant (SNIPPET-ONLY, forum-level). Treat as opinion.
- Highlighting: forum view that it papers over poor design (SNIPPET-ONLY). — [GiantBomb wiki](https://giantbomb.com/wiki/Concepts/Hotspot_Highlighting)
- Telltale: reputation for choices that do not matter, vs defenders. — see section 5.
- Even Monkey Island 2 had pixel hunts and "read-the-author's-mind" puzzles. — [Maher](https://www.filfre.net/2017/03/monkey-island-or-how-ron-gilbert-made-an-adventure-game-that-didnt-suck)

### Inferences

- Inference: the pattern is that fixing one problem by removal (death, verbs, difficulty) can shift the problem to another place (stuck states, exploration, audience mismatch). Best-documented defences are structural (parallel puzzles, fair clues) rather than UI assistance.

### Gaps

- No quantified data on player reactions to any adventure-specific remedy.

---

## Gaps and weak evidence

1. Date of Gilbert's "Why Adventure Games Suck": Maher (source 18) calls it a 1989 manifesto; a search snippet claimed 2004. I could not confirm either from the opened page. Do not cite a year until checked.
2. Only 4 academic sources, none on adventure games specifically (educational puzzle game, logic tutor, Mastermind, text story). Transfer to adventures is inference. One (Maniktala) is a preprint. The Taylor and Fendt studies are small, with the authors' own caveats.
3. Page fetches returned model-written summaries, not verbatim text, except the three PDFs. Details such as numbers in the Taylor paper (the paper has inconsistent counts per the summary) should be rechecked before citing.
4. Return to Monkey Island hint book and casual mode: only secondhand (search-result summaries of NME, GamesRadar and reviews). Ars Technica was blocked. Needs a direct read.
5. Thimbleweed Park casual mode, nine verbs rationale and Kotaku/VideoGamer claims: snippet-only. Professor Layton, Henry Stickmin, hotspot highlighting: snippet-only fan wiki, store page and forum material.
6. Not researched or no usable source found: Loom's draft system, Samorost, Unavowed puzzle design, Kentucky Route Zero (no inventory/puzzles rationale), Golden Idol and Obra Dinn design talks (only one article each, one an excerpt), Telltale hint levels, touch design, double-click exits, timed interactivity, generic failure responses and "custom responses for wrong combos", Henry Stickmin designer commentary, MI2/MI3 mega-monkey mode.
7. No GDC Vault talks were opened (the Telltale "Saving Doug" and Thimbleweed talks, if any, were not retrieved). Falstein's GDC 2013 talk is known only through a short write-up.
8. Most "how well it worked" judgments are designer claims or reviewer opinion; no sales, retention, or player-telemetry data exists in anything I opened.
9. Recommend follow-up: the Ars Technica 2022 interview, GDC Vault Telltale talk, Andersen et al. CHI 2012 (help button), and any Adventure Gamers / Eurogamer / RPS pieces on hint temptation and highlighting (none opened in this pass).
