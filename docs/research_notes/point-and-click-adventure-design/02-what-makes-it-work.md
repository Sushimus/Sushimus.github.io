# Why point-and-click adventures work: design theory and psychology

Scope: strand 02, "why it works when it works". Written Dec 2026. Every source is marked OPENED (full text or substantial page text read by me this session) or SNIPPET-ONLY (search result/abstract only). Where a fetch tool summarised a page rather than giving me raw text, I say "OPENED (tool-summarised)". Quotes are avoided; everything is paraphrase. Anything labelled "Inference" is mine, not the sources'.

## Source register (read this first)

| #   | Source                                                                                               | Author, year                                                                                                                       | Type                             | Status                                                                                                                     | URL                                                                                                                                    |
| --- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| S1  | "Why Adventure Games Suck"                                                                           | Ron Gilbert, written 1989, reposted 2004                                                                                           | designer essay                   | OPENED (tool-summarised)                                                                                                   | https://grumpygamer.com/why_adventure_games_suck                                                                                       |
| S2  | "Puzzle Dependency Charts"                                                                           | Ron Gilbert, 2014                                                                                                                  | designer essay                   | OPENED (tool-summarised)                                                                                                   | https://grumpygamer.com/puzzle_dependency_charts                                                                                       |
| S3  | "Integrating Curiosity and Uncertainty in Game Design"                                               | To, Ali, Kaufman, Hammer; DiGRA/FDG 2016                                                                                           | ACADEMIC, literature review      | OPENED (full text via pdftotext)                                                                                           | https://dl.digra.org/index.php/dl/article/download/793/793                                                                             |
| S4  | "Incongruous Avatars and Hilarious Sidekicks: Design Patterns for Comical Game Characters"           | Dormann & Boutet; DiGRA 2013                                                                                                       | ACADEMIC, pattern analysis       | OPENED (full text)                                                                                                         | https://dl.digra.org/index.php/dl/article/download/689/689                                                                             |
| S5  | "Comedy in the Ludonarrative" (MA thesis)                                                            | Oskari Kallio, Aalto University, 2018                                                                                              | ACADEMIC thesis                  | OPENED (83 pp. PDF, text-searched; read the timing, reactive-world, insult and Grim Fandango passages, not cover to cover) | https://aaltodoc.aalto.fi/server/api/core/bitstreams/57afc178-1a8b-47ce-98c0-a467c0a2ded2/content                                      |
| S6  | "Game Design as Narrative Architecture"                                                              | Henry Jenkins, 2004 (electronic book review)                                                                                       | ACADEMIC essay                   | OPENED (tool-summarised)                                                                                                   | https://www.electronicbookreview.com/essay/game-design-as-narrative-architecture/                                                      |
| S7  | "Neural activity when people solve verbal problems with insight"                                     | Jung-Beeman et al., PLoS Biology 2004                                                                                              | ACADEMIC, empirical (fMRI + EEG) | OPENED (tool-summarised from PMC)                                                                                          | https://pmc.ncbi.nlm.nih.gov/articles/PMC387276                                                                                        |
| S8  | "The Craft of Adventure" (5 essays, 2nd ed., plain text)                                             | Graham Nelson, 1995 date per search results                                                                                        | designer essay (parser IF)       | OPENED (full text)                                                                                                         | https://ifarchive.org/if-archive/info/Craft.Of.Adventure.txt                                                                           |
| S9  | Quantic Foundry GDC 2019 talk slides                                                                 | Nick Yee / Quantic Foundry, 2019                                                                                                   | industry survey research         | OPENED (slide text)                                                                                                        | https://quanticfoundry.com/wp-content/uploads/2019/03/Quantic-Foundry-GDC-2019-Talk.pdf                                                |
| S10 | "The Illusion of Ease"                                                                               | Abigail Corfman, Game Developer, 2017                                                                                              | trade article                    | OPENED (tool-summarised)                                                                                                   | https://gamedeveloper.com/design/the-illusion-of-ease                                                                                  |
| S11 | "Designing puzzles for adventure games: analyzing Monkey Island 2 puzzle dependencies and balancing" | Marcus Baeumer, Game Developer, 2015                                                                                               | trade article                    | OPENED (tool-summarised)                                                                                                   | https://www.gamedeveloper.com/design/designing-puzzles-for-adventure-games-analyzing-monkey-island-2-puzzle-dependencies-and-balancing |
| S12 | "A puzzled look at the adventure genre"                                                              | Josh Bycer, Game Developer, 2011                                                                                                   | trade article                    | OPENED (tool-summarised)                                                                                                   | https://www.gamedeveloper.com/design/a-puzzled-look-at-the-adventure-genre-                                                            |
| S13 | Bob Bates interview                                                                                  | Adventure Gamers (page credited to Jackal; date not given, updated 2017)                                                           | designer interview               | OPENED (tool-summarised)                                                                                                   | https://adventuregamers.com/article/bob_bates?cp=2                                                                                     |
| S14 | "Emergent Puzzle Solutions"                                                                          | Emily Short, 2008-02-13                                                                                                            | designer blog                    | OPENED (tool-summarised; last 18k chars, i.e. comments, unread)                                                            | https://emshort.blog/2008/02/13/emergent-puzzle-solutions/                                                                             |
| S15 | GDC 2011 report on Gilbert's Maniac Mansion talk                                                     | Game Developer, 2011                                                                                                               | trade report of a talk           | OPENED (tool-summarised)                                                                                                   | https://www.gamedeveloper.com/console/gdc-2011-ron-gilbert-s-odd-collection-of-i-maniac-mansion-i-memories                             |
| S16 | "How Maniac Mansion's verb-object interface revolutionised adventure games"                          | Rick Lane, PC Gamer, 2017                                                                                                          | trade article                    | PARTIALLY OPENED (excerpt only reached the pre-history, not the design rationale)                                          | https://www.pcgamer.com/how-maniac-mansions-verb-object-interface-revolutionised-adventure-games                                       |
| S17 | "The Key to Adventure Game Design: Insight and Sense-making"                                         | Fernandez-Vara & Osterweil, Meaningful Play 2010                                                                                   | ACADEMIC                         | SNIPPET-ONLY (PDF blocked by bot check; abstract via search)                                                               | https://dspace.mit.edu/handle/1721.1/100238                                                                                            |
| S18 | "A Review of Humor for Computer Games: Play, Laugh and More"                                         | Dormann & Biddle, Simulation & Gaming 40(6), 2009                                                                                  | ACADEMIC review                  | SNIPPET-ONLY                                                                                                               | https://ideas.repec.org/a/sae/simgam/v40y2009i6p802-824.html                                                                           |
| S19 | "Humor in Video Games: Play, Comedy, and Mischief" (MA thesis)                                       | Anne-Marie Gronroos, Aalto, 2013                                                                                                   | ACADEMIC thesis                  | SNIPPET-ONLY (core.ac.uk blocked)                                                                                          | https://core.ac.uk/download/80709605.pdf                                                                                               |
| S20 | "The Tribulations of Adventure Games" (PhD)                                                          | Clara Fernandez-Vara, Georgia Tech, 2009/2010                                                                                      | ACADEMIC thesis                  | SNIPPET-ONLY                                                                                                               | https://repository.gatech.edu/entities/publication/88622c9d-6ecc-4ecb-a359-e4487938d1cc                                                |
| S21 | "The Psychology of Curiosity"                                                                        | George Loewenstein, Psychological Bulletin, 1994                                                                                   | ACADEMIC                         | NOT READ (PDF is an image scan; only known through S3's description)                                                       | https://www.cmu.edu/dietrich/sds/docs/loewenstein/PsychofCuriosity.pdf                                                                 |
| S22 | Review of EEG/ERP/neuroimaging of creativity and insight                                             | PubMed 20804237 (search summary attributed it to Kounios & Beeman; I could not verify authorship, it may be Dietrich & Kanso 2010) | ACADEMIC review                  | SNIPPET-ONLY, unverified                                                                                                   | https://pubmed.ncbi.nlm.nih.gov/20804237/                                                                                              |

Opened: 16 (5 clearly academic and opened: S3, S4, S5, S6, S7). Snippet-only: 5 more academic items listed above, used only as pointers.

---

## 1. Puzzle design: what makes a puzzle satisfying and fair?

### Takeaway

Designers converge on a small set of fairness rules (goal visible before solution, solution makes sense in hindsight, no unwinnable states, no death without warning) and on a dependency-graph shape (repeated fan-out and convergence). The only experimental work I found on insight is neuroscience on word puzzles, not adventure games, so the psychology of "aha" in adventures is largely inferred.

### Cited findings

- Gilbert's 1989 rules, reposted in 2004 with a note that he no longer agrees with all of them: make the end goal clear; make sub-goals obvious (a character can hand the player the first step); a careful player should be able to finish without dying; show the problem before the solution ("backwards puzzles", e.g. a chasm before the rope); don't force pick-up of items that can't be returned for; puzzles should advance the story; solutions should make sense in hindsight and not be trial and error; reward the player's intent (synonyms in parsers, proximity in graphical games); unconnected events should have a logical link; avoid "caging" the player in a linear chain of small puzzles. — [S1]
- Gilbert on time pressure: real-time pressure makes poor drama; he recommends slack, so most players narrowly succeed (his rough figures: about 10% finish early, 10% fail, 80% just in time). He also advised removing save games from play, shortening games to roughly 4 to 5 hours, and cutting filler. — [S1]. Note this is a 1989 essay; he flagged disagreement in 2004 without saying which parts.
- Puzzle dependency chart: a graph where each node links to the steps it requires; it shows dependency, not play order; drawn from the goal backward, left to right; finds excess linearity, too many simultaneous options, dead ends and bottlenecks; the target shape is repeated expansion and contraction (one puzzle opens two or three, which converge on one that opens more); he designs in acts that each end at a bottleneck so the player gets closure and can clear the inventory. He attributes it to the period around Last Crusade with David Fox and Noah Falstein, and says Maniac Mansion lacked it, hence dead ends and bottlenecks. — [S2]
- Nelson's "Bill of Player's Rights" (parser-era, but principles transfer): not to be killed without warning; not to get horribly unclear hints (a hint should not need explaining after the event); to win without experience of past lives or knowledge of future events; not to have the game closed off without warning; not to need unlikely actions; to understand a problem once solved (guard that lets you pass only if you carry a spear should show why). He calls irrevocable acts fair only with due warning, and prefers "exile" (inconvenient but returnable) to death. — [S8]
- Nelson on structure: games can be "wide" (many puzzles available, none leading to each other) or "narrow" (strict sequence). He argues a compromise is best: wide is unrewarding because a solved puzzle cannot transform the landscape; narrow is easier because one problem at a time focuses the player. He recommends drawing the puzzle lattice late in design and asking whether big parts hang on one hard puzzle; bottlenecks acceptable only if guessable. — [S8]
- Nelson on reward: solving a puzzle should give both progress and "something new to look at" (new rooms or objects), a real incentive; paranoia about death led players to save before picking up anything. — [S8]
- Insight experiments: Jung-Beeman et al. 2004. Experiment 1 fMRI, 13 participants, 124 compound-remote-associate word puzzles (three cue words, find the one word that links all three); experiment 2 EEG, 19 new participants. Participants self-reported whether each solution came by insight. Only the right anterior superior temporal gyrus differed clearly between insight and non-insight solutions; EEG showed a gamma burst about 0.3 s before insight reports, localised to the same area, and the region was also more active as the puzzle was first read. Authors interpret this as integrating distantly related information. This was about word puzzles, not adventure games. — [S7]
- Insight and adventures (abstract only): Fernandez-Vara & Osterweil (2010) frame adventure games around "domain" (the knowledge needed for puzzles) and "insight" (working out the solution), and argue this is the key to the genre's design, with educational implications. I did not read the argument. — [S17] (SNIPPET-ONLY)
- Illusion of ease: designers underestimate difficulty because they know the answer; King's Quest II's snake-and-bridle puzzle relies on a Greek myth the game never references. Remedies listed: outside playtesters, branching so hard puzzles are optional, multiple hints because players think differently, and building puzzles on earlier ones so logic is taught first. — [S10] (single trade article, prescriptions are the author's)
- Bates (interview): learned from watching non-gamers play that people try many non-obvious actions; the hardest puzzle in Sherlock was near the start and he has not put one that hard early since. — [S13]
- Monkey Island 2 dependency analysis (Baeumer): the player starts in an easy "caged" jail escape on Phatt Island, which unlocks key items, which fan out into four map-piece lines worked mostly in parallel; lines are balanced in item, room and character counts (roughly 9 to 10 items per line, about 40 in total, by the author's estimate) with a few deliberate cross-links. — [S11] (one analyst's reading; counts are approximate and the article is internally inconsistent about character numbers)
- Trial and error is a bad sign: Bycer argues that puzzles solved by guesswork do not test thinking, and that obscure logic pushes players to try every item on every thing; he suggests multiple solutions and "living" puzzles built into the world. — [S12] (opinion)
- Dead ends in practice: Gilbert recalled that Maniac Mansion let the player combine any object with any other without modelling consequences, which allowed unwinnable states; he called it naive, not cruel, and noted LucasFilm had one tester. — [S15] (secondhand report of a talk)

### Inferences

- Inference: Gilbert's "backwards puzzles", Nelson's "understand a problem once solved" and the insight literature fit together: an aha needs a represented problem (the gap) and a solution that retroactively coheres. A puzzle with no pre-seen problem or a solution that stays arbitrary cannot produce the pleasurable restructuring. No source tested this in adventure games.
- Inference: Gilbert's chart shape (expand then converge to a bottleneck) and Nelson's wide/narrow trade-off are the same idea from two angles; the chart is a tool to dial width per act. For a tiny game (404 page), one act with a three-way fan-out and a single convergence is likely the correct shape.
- Inference: the "illusion of ease" plus Bates' observation implies that for a short game, outside playtesting is higher value than any rule.

### Gaps

- No empirical study of satisfaction or difficulty in point-and-click puzzles specifically; insight studies use verbal puzzles.
- Gilbert's 2004 disagreement is not itemised in what I read.

---

## 2. Exploration and curiosity

### Takeaway

Curiosity theory (information gap) says engagement comes from a noticed, closable knowledge gap, intensified by partial knowledge; adventure interfaces create many cheap gaps (hotspots) and reward them. The academic game-curiosity work I opened is theoretical, not an experiment on adventures.

### Cited findings

- To et al. (2016), a literature-based paper (no new participant sample): curiosity is a preference for uncertainty and tolerance of information gaps (Loewenstein 1994): it arises when attention focuses on a gap and the person perceives they can close it, distinct from frustration or helplessness. Curiosity is affected by prior knowledge (it gives a baseline for noticing gaps) and by belief that an action will resolve the gap; trait vs state curiosity; five types after Berlyne/Kreitler: perceptual, manipulatory, about the complex or ambiguous, conceptual, adjustive-reactive. — [S3]
- The same paper notes finding one hidden item raises state curiosity and drives players to search the rest (their Pokemon Blue example), consistent with the idea that partial knowledge deepens the gap; they also say curiosity may be an antecedent of flow when the gap sits at an optimal challenge level, citing others. They propose that designers support different curiosity types by how they stage uncertainty. — [S3]. None of this is tested on adventure games.
- Manipulatory curiosity (the urge to touch and try things) in digital games maps to understanding what an input does; I note mouse use is explicitly listed there. — [S3]
- Jenkins (2004): "embedded narrative" means backstory hidden in the environment and reconstructed through exploration (examples Myst and others); "evoked" narrative draws on stories the player already knows; "enacted" means story unfolds through movement and action. — [S6]
- Reward for exploration: Nelson says solving should open new places or interesting objects as incentive. — [S8]. Bates notes that in Arthur every artist-placed object invited interaction, expanding the writing workload. — [S13]
- Schafer (quoted in S5, secondhand via Kallio citing a 2014 Double Fine video): in Grim Fandango, instead of a highlighted cursor meaning "this is interesting", the character's head turns toward points of interest and a button gives his remark about them, sometimes only a joke, not a clue. — [S5] (not independently verified against the video)
- Short on emergent solutions: free-form simulation lets players outwit authors but costs solvability, story control and testing. — [S14]

### Inferences

- Inference: A hotspot with a unique, funny or informative description is a very cheap "gap closed" event; a dead hotspot (generic reply) teaches the player that poking is not rewarded. Not directly supported by an adventure study; it follows from S3's point that belief in resolvability drives curiosity.
- Inference: for a 404 page, a few visible but unexplained oddities (a gap) combined with a hint that clicking resolves them should create curiosity fast; the Pokemon example suggests revealing one hidden thing early.

### Gaps

- Loewenstein 1994 itself was not readable. No To et al. 2017 (outbreak curiosity) read. No empirical data on examine-text density.

---

## 3. Narrative and puzzles together

### Takeaway

Puzzles work best when solving them is the way story, character and world are revealed; Jenkins gives a vocabulary for spatial storytelling, and Short and Gilbert both argue puzzles must pay off in plot.

### Cited findings

- Jenkins (2004): designers are "narrative architects"; four modes: evoked, enacted, embedded, emergent; he cites classic adventures (Zork's appeal in moving through narratively compelling spaces) and argues environmental traces can do the work of flashbacks. — [S6]
- Gilbert: puzzles should advance the story; players need incremental reward (new areas, characters, plot revelations). — [S1]
- Short (via a search-result summary of her Gamasutra interview, not opened): big puzzles should pay off in both new gameplay and major plot. — SNIPPET-ONLY, https://gamedeveloper.com/game-platforms/feature-inside-interactive-fiction-an-interview-with-emily-short-
- Short 2008: gating story behind puzzles makes unanticipated solutions threaten pacing; she suggests tying simulation to the story's goals. — [S14]
- Fernandez-Vara's PhD abstract: argues adventures are simulations acting as performance spaces linking space, player character, NPCs and time, and that the genre has increasingly curbed player agency to finish the story. — [S20] (SNIPPET-ONLY)
- Monkey Island sets up a "breath for ten minutes" line that pays off hours later underwater; Kallio uses it to illustrate "embedded" comedy rewarding attention. — [S5]

### Inferences

- Inference: the puzzle is the player's performance of a story beat; the 404 theme (lost, missing page) itself is an evoked narrative that supplies a goal without exposition.

### Gaps

- Fernandez-Vara's actual arguments unread; no primary reading of Fernandez-Vara & Osterweil.

---

## 4. Humour

### Takeaway

Comedy fits because the genre is verbal, has no clock, and lets failure be played for laughs; but player-controlled pacing creates a real timing problem, and jokes aimed at the player rather than the character risk annoyance.

### Cited findings

- Three classical theories: superiority, relief, incongruity; they are compatible. Dormann & Boutet say LucasArts adventures mastered incongruity through their puzzles. Method: interviews with players about humorous experiences, a survey of comic characters from reviews and forums, in-game inspection, and "affective walkthroughs" of LucasArts games (an earlier project); number of interviewees not given in the text I read. — [S4]
- Patterns: COMIC AVATAR, COMIC DUO, COMIC SIDEKICK, LOVABLE LOSER (incompetent but achieves some success; Guybrush, Hoagie, Bernard are examples), COMIC BANTER. Pairs help because comic timing needs a partner to react against. — [S4]
- Gilbert (2004, quoted in S4 and again in S5/2012 interview): laughing at bad things happening to a movie hero is fine, but in games the hero is the player, and being blocked is frustrating, not funny. His later remark (2012 interview via S5): players empathise with but do not become the on-screen character, so jokes must target the character, not what the player did. — [S4], [S5]
- Timing problem (Kallio): in non-interactive media the author controls timing; in games a joke may be missed (looking elsewhere) or split between locations so setup and punchline are not both seen; invisible script constraints can make players limit their own actions; the cutscene is the common fix; alternatives are funnelling attention by level design and steady even gag density (Jazzpunk). — [S5] (thesis arguments, relying on cited journalism)
- Reactive world: in games the "reaction shot" has to come from the world, so humour benefits from a world that visibly reacts to player actions; Schafer is quoted on characters recognising what is happening mattering more than AI sophistication. — [S5]
- Repetition kills humour in testing and replay; boss retries sour jokes, randomness helps but harms timing. — [S4], [S5]
- Humor reviews: Dormann & Biddle 2009 review covers theories and social/emotional/cognitive functions, arguing humour can smooth and sustain mechanics. — [S18] (SNIPPET-ONLY)
- Gronroos 2013: analysed 659 magazine reviews (2010-2012); about a quarter of titles contained explicit humour (reported by a secondary source in search results). — [S19] (SNIPPET-ONLY, secondary)
- Nonlethal failure as play: Kallio notes Grim Fandango's protagonist cannot die. — [S5]. Gilbert: removal of death and dead ends was a conscious later trend. — [S1], [S15]
- Gilbert on Maniac Mansion: SCUMM made scripting gags quick (hamster in microwave). — [S15]

### Inferences

- Inference: in a point-and-click, the cheapest reliable joke unit is the examine/use response, because it is self-contained and triggered by the player's own act, which sidesteps the timing problem (the player supplies the set-up). Kallio's jokes-in-chequerboard pacing idea supports this.
- Inference: wrong item combinations are the best place for comic payoff: failure becomes content rather than a penalty, which also respects Nelson's no-death rule. Supported separately by S1/S8 but not tested together.

### Gaps

- No experiment on whether humour improves puzzle persistence in adventures. Dormann & Biddle and Gronroos not read in full.

---

## 5. Interface and feel

### Takeaway

Verb-object point-and-click replaced guess-the-word typing with direct manipulation of visible things; the trend since has been fewer verbs. Evidence here is mostly designer recollection.

### Cited findings

- Pre-Maniac Mansion graphical adventures were "text adventures at heart" with typed commands, and the typed parser promised freedom but broke immersion on "I don't understand". — [S16] (excerpt only)
- Gilbert was frustrated by the King's Quest parser and wanted players to point at what they saw; Maniac Mansion offered on-screen verb choices instead. — [S15]
- Search-result summaries (not opened) of other pages say he originally wanted about 40 verbs, and that he argued puzzles hinging on obscure verb combos are bad design; verb count has shrunk toward one ("use") in modern games. — SNIPPET-ONLY: https://www.pcgamer.com/au/how-maniac-mansions-verb-object-interface-revolutionised-adventure-games/ and the Game Developer GDC 2011 page (S15, which I did open, did not contain the 40-verb detail).
- Gilbert (S1): reward intent; in graphical games proximity to an object can be a hint.
- Grim Fandango's interface: head-turn as attention cursor, per S5 quoting Schafer.
- No time pressure: Gilbert dislikes real-time pressure for puzzle drama (S1).

### Inferences

- Inference: for a browser page used on touch and mouse, a single-click "do the sensible thing" with an optional inventory-combine step follows Gilbert's "reward intent" principle while avoiding verb-hunting.

### Gaps

- Nothing found on sound/music, cursor feedback or animation response from an opened academic source. Player-character relationship covered only via humour.

---

## 6. Player motivation evidence

### Takeaway

No source I found measures who plays point-and-click adventures. Quantic Foundry data exists for adjacent profiles (Myst, Gone Home) but is not about the genre.

### Cited findings

- Quantic Foundry's model has 12 motivations (including Discovery "explore, tinker, experiment", Story "elaborate plots, interesting characters", Mastery "let me think", Strategy, Fantasy). — [S9]
- In the GDC 2019 slides Myst appears as an example among games listed for low-excitement, calm, non-adversarial and "enduring"/idyllic preferences, alongside Gone Home, Professor Layton and others. — [S9] (examples are illustrative, not a genre measurement; slides give panel-based samples, e.g. 2,000 Chinese gamers for one segment; total sample not confirmed in text I read, though search results report 400,000+).
- Search results found no QF adventure-genre profile and the genre motivation breakdown is unknown. — secondary

### Inferences

- Inference: the cluster of Discovery + Story + calm/non-adversarial preferences suggests the genre's audience should enjoy a slow, low-pressure game; this is a weak guess from listed example titles.

### Gaps

- No survey data on adventure players' age, motivations, or rejection reasons.

---

## Gaps and weak evidence

- Academic evidence is thin and indirect. Opened academic sources: To et al. 2016 (review, no sample), Dormann & Boutet 2013 (qualitative pattern analysis, sample unspecified in text read), Kallio 2018 (thesis built on journalism), Jenkins 2004 (essay), Jung-Beeman 2004 (13 + 19 participants, word puzzles, not games). Only the thesis/essay type concerns adventure games.
- Primary academic sources I could only snippet: Fernandez-Vara & Osterweil 2010 (the most relevant for insight in adventures), Fernandez-Vara's PhD, Dormann & Biddle 2009, Gronroos 2013, Loewenstein 1994 (image-only PDF), the neuroimaging review (S22; authorship unverified).
- Several "opened" web items were summarised by the fetch tool rather than read raw (S1, S2, S6, S7, S10 to S15); wording and numbers should be verified before quotation in final report.
- Not found: Bob Bates's own puzzle design essay (only an interview where he does not state general rules); GDC Vault talks (Gilbert, Schafer "Make Em Laugh" 2010) were not opened; Schell's Art of Game Design not consulted; Emily Short pieces other than "Emergent Puzzle Solutions" not opened.
- Disagreements recorded: (a) Gilbert 2004 says he no longer agrees with parts of his 1989 essay, unspecified; (b) Nelson prefers a compromise between wide and narrow, Gilbert warns against "caging" in linear chains but also values bottlenecks at act ends; (c) Short is sceptical that emergent solutions improve story, unlike the common view that more freedom is better; Bycer praises multiple solutions, Short lists the costs; (d) Gilbert argues players should not be insulted, while Dormann & Boutet's LOVABLE LOSER pattern relies on superiority humour aimed at an avatar, the reconciliation being avatar-versus-player target.
- Nothing opened on sound design, music, animation timing, cursor feedback, or the player-character relationship beyond humour.
- Nothing empirical on difficulty pacing, hint-system effectiveness, or the aha experience within adventure games.
- Claims for Schafer's Grim Fandango interface comments and Gilbert's 2012 interview come via Kallio's citations, not the originals.
