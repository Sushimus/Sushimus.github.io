# Shortcomings of the point-and-click adventure genre: failure modes

Scope: how and why adventure games fail players (taxonomy of failure modes). Remedies, history, theory and individual titles are covered by other researchers. All text below is paraphrased; the few direct quotes are under 15 words.

Evidence-strength key: STRONG = several independent careful sources or designer admissions; MODERATE = one careful source or consistent commentary; WEAK = single anecdote or opinion.

## Source register

| #   | Source                                                                                                                                                                                | Author, year                                                                         | URL                                                                                                                                                                                             | Status                                                                  |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 1   | "Why Adventure Games Suck and What We Can Do About It" (written 1989, reposted 2004)                                                                                                  | Ron Gilbert                                                                          | https://grumpygamer.com/why_adventure_games_suck/                                                                                                                                               | OPENED                                                                  |
| 2   | "The Craft of Adventure: A Bill of Player's Rights" (AGI Wiki transcription; book 1995, essay first posted 1993)                                                                      | Graham Nelson                                                                        | https://www.agiwiki.sierrahelp.com/index.php/The_Craft_of_Adventure_-_A_Bill_of_Player%27s_Rights                                                                                               | OPENED                                                                  |
| 3   | "Ten Great Adventure-Game Puzzles", The Digital Antiquarian, 2 Nov 2018                                                                                                               | Jimmy Maher                                                                          | https://www.filfre.net/?p=3696                                                                                                                                                                  | OPENED                                                                  |
| 4   | "To Be or Not to Be Stuck, or Is It a Continuum?" (13 expert interviews + systematic review of 104 papers), Proc. ACM HCI 5 (CHI PLAY), 2021                                          | Drey, Fischbach, Jansen, Frommel, Rietzler, Rukzio                                   | PDF: https://www.uni-ulm.de/fileadmin/website_uni_ulm/iui.inst.100/1-hci/hci-paper/2021/PACMHCI2021_Stuck_in_Games_Tobias_Drey.pdf                                                              | OPENED (ACADEMIC; full text read via pdftotext)                         |
| 5   | "Hint Systems May Negatively Impact Performance in Educational Games" (50,000 players, game Refraction), ACM Learning at Scale; year not printed in the text I read (inference: 2014) | O'Rourke, Ballweber, Popovic                                                         | PDF fetched through the DiGRA/ACM mirror search results; original at University of Washington Center for Game Science                                                                           | OPENED (ACADEMIC; URL of exact copy not recorded, cite by title)        |
| 6   | "An Adaptive Hint System for Puzzle Games: A Multimodal-based Approach" (survey of 104 puzzle-game players, 18-person user study)                                                     | He, Zhu, Cai (CUHK Shenzhen), year not printed in text read (inference: c. 2022)     | https://faculty.washington.edu/weicaics/paper/papers/HaoHZC2022.pdf                                                                                                                             | OPENED (ACADEMIC, small student sample)                                 |
| 7   | "On the dynamics of affective states during play and the role of confusion" (short paper)                                                                                             | Volden, Jarma Montoya, Burelli, Scirea, 2025 (inferred from arXiv id)                | https://arxiv.org/pdf/2507.03391v1                                                                                                                                                              | OPENED (ACADEMIC; only intro read in detail)                            |
| 8   | "Player Agency in Telltale Games' Transmedia and Cross-Genre Adaptations", Cinephile 11(3)                                                                                            | Sarah Stang, 2016                                                                    | https://dl.digra.org/index.php/dl/article/download/2820/2804/2863 was NOT this paper; the PDF I read was the Cinephile article (found via the Hint-system search batch; exact URL not recorded) | OPENED (ACADEMIC, peripheral; used only for illusion-of-agency framing) |
| 9   | GDC Online 2010 talk report "Making puzzles and writing work together"                                                                                                                | Leigh Alexander reporting Clara Fernandez-Vara, 2010                                 | https://www.gamedeveloper.com/design/gdc-online-making-puzzles-and-writing-work-together                                                                                                        | OPENED (trade report of an academic's talk)                             |
| 10  | "Cat hair mustache puzzle"                                                                                                                                                            | Wikipedia (editors)                                                                  | https://en.wikipedia.org/wiki/Cat_hair_mustache_puzzle                                                                                                                                          | OPENED                                                                  |
| 11  | "The Death of Adventure Games: The Cat Mustache Was Never the Issue Here"                                                                                                             | Dia Lacina, A.V. Club, 31 Oct 2025                                                   | https://www.avclub.com/the-death-of-adventure-games-the-cat-mustache-was-never-the-issue-here                                                                                                   | OPENED                                                                  |
| 12  | "The 10 worst and most WTF adventure game puzzles" (only entry 1 visible)                                                                                                             | Richard Cobbett, PC Gamer, 30 Jan 2015                                               | https://www.pcgamer.com/the-10-worst-and-most-wtf-puzzles-in-adventure-gaming                                                                                                                   | OPENED (truncated)                                                      |
| 13  | "How we survived adventure gaming's most hair-tearing puzzles"                                                                                                                        | Kirk Hamilton, Kotaku, 21 Apr 2012                                                   | https://kotaku.com/how-we-survived-adventure-gamings-most-hair-tearingly-r-5903932                                                                                                              | OPENED                                                                  |
| 14  | "The Goat Puzzle"                                                                                                                                                                     | Wikipedia (editors), citing Cecil/Ince                                               | https://en.wikipedia.org/wiki/The_Goat_Puzzle                                                                                                                                                   | OPENED                                                                  |
| 15  | "The Six Most Infamous Puzzles in Adventure Game History"                                                                                                                             | Ryan Creighton, Game Developer, 2 Mar 2012                                           | https://gamedeveloper.com/design/the-six-most-infamous-puzzles-in-adventure-game-history                                                                                                        | OPENED                                                                  |
| 16  | "Flaws of an Undead Genre: What's Wrong With Point & Click Adventures?"                                                                                                               | Marcus Baumer, Game Developer, 14 Aug 2018                                           | https://www.gamedeveloper.com/design/flaws-of-an-undead-genre---what-s-wrong-with-point-click-adventures-                                                                                       | OPENED                                                                  |
| 17  | "Pointing & Clicking in the Age of Touching"                                                                                                                                          | Marcus Baumer, Game Developer, 20 May 2015                                           | https://gamedeveloper.com/design/pointing-clicking-in-the-age-of-touching-thoughts-on-interface-design-for-modern-adventure-games                                                               | OPENED                                                                  |
| 18  | "How to write a touchscreen adventure game"                                                                                                                                           | Andrew Plotkin (Zarf), 19 Jan 2011                                                   | https://blog.zarfhome.com/2011/01/how-to-write-touchscreen-adventure-game                                                                                                                       | OPENED                                                                  |
| 19  | Game Accessibility Guidelines, full list                                                                                                                                              | Game Accessibility Guidelines contributors (undated, living doc)                     | https://gameaccessibilityguidelines.com/full-list/                                                                                                                                              | OPENED                                                                  |
| 20  | "Great moments in PC gaming: Dying in Sierra adventure games"                                                                                                                         | Richard Cobbett, PC Gamer, 14 Apr 2019                                               | https://www.pcgamer.com/great-moments-in-pc-gaming-dying-in-sierra-adventure-games                                                                                                              | OPENED (truncated)                                                      |
| 21  | "Design Dilemma", Thimbleweed Park blog, 10 Jun 2015                                                                                                                                  | Ron Gilbert                                                                          | https://blog.thimbleweedpark.com/design_dilemma1.html                                                                                                                                           | OPENED                                                                  |
| 22  | "How to solve a problem like Machinarium", 22 Jul 2010                                                                                                                                | Glenn White, Game Developer                                                          | https://gamedeveloper.com/design/how-to-solve-a-problem-like-machinarium                                                                                                                        | OPENED                                                                  |
| 23  | "Why You Get Stuck In Games, And What You Can Do About It", Game Informer, 22 Nov 2017                                                                                                | Suriel Vazquez                                                                       | https://gameinformer.com/b/features/archive/2017/11/22/why-you-get-stuck-in-games-and-what-you-can-do-about-it                                                                                  | OPENED                                                                  |
| 24  | "Player data paints damning picture of Telltale's efforts", Push Square, 28 Sep 2018                                                                                                  | Sammy Barker                                                                         | https://www.pushsquare.com/news/2018/09/player_data_paints_damning_picture_of_telltales_efforts                                                                                                 | OPENED (numbers only in an image I could not see)                       |
| 25  | "How many people finish a game", Gamesbrief, 28 Nov 2011                                                                                                                              | Nicholas Lovell                                                                      | https://www.gamesbrief.com/2011/11/how-many-people-finish-a-game/                                                                                                                               | OPENED (no figures)                                                     |
| 26  | Old Man Murray, "Death of Adventure Games" (Sept 2000), Erik Wolpaw                                                                                                                   | https://www.oldmanmurray.com/features/77.shtml returned 404                          | SNIPPET-ONLY (known via sources 10, 11, 15)                                                                                                                                                     |
| 27  | Fernandez-Vara and Osterweil, "The Key to Adventure Game Design: Insight and Sense-Making", Meaningful Play 2010                                                                      | https://dspace.mit.edu/bitstream/handle/1721.1/100238/The%20key%20to%20adventure.pdf | SNIPPET-ONLY (fetch failed, HTTP 405)                                                                                                                                                           |
| 28  | Giant Bomb "Unwinnable State" wiki; TV Tropes "Unwinnable by Design / Sierra"; Steam global achievement stats (Telltale)                                                              | various                                                                              | https://giantbomb.com/wiki/Concepts/Unwinnable_State ; https://tvtropes.org/pmwiki/pmwiki.php/UnwinnableByDesign/Sierra ; https://steamcommunity.com/stats/675260/achievements                  | SNIPPET-ONLY (Giant Bomb returned 403)                                  |
| 29  | MobyGames / Thimbleweed forum threads on the Monkey Island 2 monkey wrench translation dispute                                                                                        | various                                                                              | https://forums.thimbleweedpark.com/t/lets-talk-about-the-dreaded-monkey-wrench-puzzle/4192                                                                                                      | SNIPPET-ONLY                                                            |

Count: 25 OPENED (of which 5 academic: sources 4, 5, 6, 7, 8; source 9 is a trade report of an academic talk), 4 SNIPPET-ONLY groups. Note on source 8: I read it as a full text but did not record its exact URL; cite by journal, author, year if used. Note on sources 5-6: both are about educational/puzzle games, not adventure games (see gaps).

---

## 1. Puzzle failures (moon logic, mind reading, unclued solutions, single answer, arbitrary combining, key-lock)

### Takeaway

The most consistently documented puzzle failure is the unguessable solution: the goal is clear but the answer is not derivable from anything the player has seen. Designers themselves (Gilbert, Cecil, Jensen) admit specific cases. The popular story that one puzzle (the cat hair mustache) "killed" the genre is a myth.

### Cited Findings

- Gilbert's 1989 essay names arbitrary puzzles (trial-and-error combining; he describes a trap door opened by dropping a gum wrapper with no explanation), backwards puzzles (solution met before the problem), unconnected events (a door that opens after six unrelated items are collected), and "caged" linear chains of locks; he asks for solutions that are logical even if not obvious, and several puzzles open at once. He added in 2004 that he no longer agrees with everything in it. — [Gilbert, Why Adventure Games Suck](https://grumpygamer.com/why_adventure_games_suck/)
- Nelson's Bill of Player's Rights covers: unclear hints (the lions-over-a-pit hint is called poor), tedious chores, red herrings that are not clued, solutions that cannot be understood even after the fact (a guard who lets you pass only with a spear, unexplained), and artificial reasons why something is impossible. — [Nelson, via AGI Wiki](https://www.agiwiki.sierrahelp.com/index.php/The_Craft_of_Adventure_-_A_Bill_of_Player%27s_Rights)
- Baumer lists "moon logic" (cartoon item combining in a realistic setting), one intended solution that the player must guess, missing hints, puzzle fatigue from long chains, and static pacing ("dead air") while stuck. — [Baumer 2018](https://www.gamedeveloper.com/design/flaws-of-an-undead-genre---what-s-wrong-with-point-click-adventures-)
- Fernandez-Vara (2010 GDC talk) gives causes of unfair puzzles: wrong difficulty, reliance on outside knowledge, culture-bound wordplay, weak payoff, badly placed clues (too specific, too far apart, not revisitable), and unguessable solutions; hiding information too well makes players stuck. — [Alexander, GDC report](https://www.gamedeveloper.com/design/gdc-online-making-puzzles-and-writing-work-together)
- Gabriel Knight 3 cat hair mustache (1999): to rent a motorbike Gabriel must pose as a mustache-less man by making a mustache from cat fur, tape and maple syrup, then draw a mustache on the ID photo. Producer Steven Hill created it after a puzzle by designer Jane Jensen was cut for budget; the lead technical designer and other staff disliked it but time pressure kept it; Jensen later blamed its length and lack of hints. — [Wikipedia](https://en.wikipedia.org/wiki/Cat_hair_mustache_puzzle); [PC Gamer 2015](https://www.pcgamer.com/the-10-worst-and-most-wtf-puzzles-in-adventure-gaming) (adds that it interrupts an urgent rescue, so character behaviour clashes with story stakes)
- Myth check: Old Man Murray's 2000 piece blamed Jensen and claimed adventure games killed themselves. The A.V. Club (2025) calls it factually inaccurate, says Jensen had no hand in the puzzle, and points to corporate sale/crunch at Sierra and the genre's continuation (e.g. Syberia). Wikipedia notes Bollmer likewise blamed corporate restructuring and market scale. The puzzle's logic is silly but the A.V. Club argues it is easy to follow; so it is a bad puzzle in a stressed production, not proof of a genre-wide suicide. — [A.V. Club](https://www.avclub.com/the-death-of-adventure-games-the-cat-mustache-was-never-the-issue-here); [Wikipedia](https://en.wikipedia.org/wiki/Cat_hair_mustache_puzzle); Old Man Murray original not opened.
- Broken Sword goat (1996): the solution needs the player to click farm machinery at the moment the goat pulls back so its rope tangles. Designers Cecil and Ince attribute the difficulty to it being the only time-critical puzzle in the game, so players had no reason to connect machinery with goat movement; Cecil called it "very unfair" at EGDC 2014; the 2009 Director's Cut simplified it and the GBA port had already done so after feedback. — [Wikipedia: The Goat Puzzle](https://en.wikipedia.org/wiki/The_Goat_Puzzle). Note: this is a mechanic-register break (timing in an untimed game), not only a logic break.
- The Longest Journey rubber duck: Kotaku (2012) summarises it as a long chain of interlocking items (inflating a duck for a seagull, a makeshift fishing pole to get an iron key) and calls it convoluted. Search-snippet commentary says nothing early hints at it. The Kotaku wording of the chain differs from other snippet descriptions, so details of the exact chain are uncertain. — [Kotaku](https://kotaku.com/how-we-survived-adventure-gamings-most-hair-tearingly-r-5903932)
- King's Quest V pie/yeti: Kotaku lists it as a long multi-step requirement with obscure logic. I did not open a source explaining the cheese/mouse side or the exact step chain; treat details as unverified. — [Kotaku](https://kotaku.com/how-we-survived-adventure-gamings-most-hair-tearingly-r-5903932)
- King's Quest I (1984) gnome name: answer requires mapping the alphabet backwards and forwards; guessing the name reversed was rejected; said to be the most-asked question to Sierra's hint line; later releases accepted the reversed spelling. — [Creighton 2012](https://gamedeveloper.com/design/the-six-most-infamous-puzzles-in-adventure-game-history) (single secondary source)
- Grim Fandango ticket puzzle: depends on an easily missed passing remark about hat distribution on Tuesdays; Kotaku says the answer looks obvious only in hindsight. — [Kotaku](https://kotaku.com/how-we-survived-adventure-gamings-most-hair-tearingly-r-5903932)
- Monkey Island 2 monkey wrench: Gilbert (2015) says every adventure he worked on had one "frustrating puzzle" where the goal is clear but the solution is not; commenters on his post say the wrench puzzle works in English but not in translation, and cite the MI2 library as tedious with no clear start. Gilbert's reply was good-humoured (he was young and experimenting). Snippet-level claim that the German translator asked Gilbert to change it and he refused is from MobyGames/forums and unverified. — [Gilbert, Design Dilemma](https://blog.thimbleweedpark.com/design_dilemma1.html) (OPENED, but the wrench detail comes from reader comments); MobyGames and forum thread SNIPPET-ONLY.
- Maher argues that comedy is often treated as a free pass for moon logic, and that a fair puzzle can be solved by a careful player without brute force or a walkthrough; his positive counter-example is the Babel fish puzzle, which is funny and still fair. — [Maher 2018](https://www.filfre.net/?p=3696)
- Brute-force combining is a documented cost, not just a style complaint: Gilbert describes trying one item against everything; Thimbleweed commenters say "try everything with everything" is unsatisfying when logic is hidden. — [Gilbert 1989](https://grumpygamer.com/why_adventure_games_suck/); [Gilbert 2015](https://blog.thimbleweedpark.com/design_dilemma1.html)
- Key-lock monotony: Gilbert's "caged players" complaint (linear chains of small locks) is the closest source. I found no source that uses the term "key-lock monotony" or measures it. — [Gilbert 1989](https://grumpygamer.com/why_adventure_games_suck/)

### Inferences

- Mechanism (inference, consistent with sources 1, 2, 9): in an unguessable puzzle, the designer holds information (the goal-solution link) that the player cannot reconstruct; with unbounded combinatorics (items x hotspots x verbs) the player's only strategy is brute force.
- Developer blind spots are a likely cause of survival of bad puzzles (Game Informer source describes designers knowing systems too well; Wikipedia says the mustache puzzle stayed because of time). Playtesting depth is the implied remedy, but that is another researcher's strand.
- Humour is a double-edged justification: it makes odd solutions feel acceptable to designers (Maher, Gilbert's rubber chicken anecdote) but not necessarily derivable by players.

### Who it hurts

All players; especially players new to the genre's conventions, non-native speakers (puns), and anyone without a walkthrough habit.

### Evidence strength

STRONG for existence (designer admissions for goat, mustache, wrench) and moderate for mechanisms. Specific puzzle step details for King's Quest V, Longest Journey: WEAK (single secondary source each).

### Gaps

- No source opened gives the full step lists for King's Quest V yeti or cheese/mouse.
- Old Man Murray original and the Fernandez-Vara/Osterweil academic paper were not readable.

---

## 2. State failures (dead ends, sudden death, missable items)

### Takeaway

Dead ends and sudden death were named as design faults by Gilbert (1989) and Nelson (1993) and are still listed as failures by Baumer (2018). The best defence of Sierra-style death is that players enjoy it in retrospect, which does not remove the first-run frustration.

### Cited Findings

- Gilbert: forgotten items (needing an object picked up much earlier with no return), forced deaths (the player should be able to finish without dying if careful), and "backwards" plot knowledge; his rule list: no unwinnable states, no deaths for a careful player, never let players miss needed items. — [Gilbert 1989](https://grumpygamer.com/why_adventure_games_suck/)
- Nelson: right not to be killed without warning (three exits, two deadly), not to need knowledge of future events (spending your only coin early dooms you later), not to have the game closed off without warning (irrevocable actions should be signalled because saves become useless), and not to need "past lives". — [Nelson](https://www.agiwiki.sierrahelp.com/index.php/The_Craft_of_Adventure_-_A_Bill_of_Player%27s_Rights)
- Sierra examples: roads in Leisure Suit Larry and Laura Bow kill the player; in Leisure Suit Larry 2 skipping a purchase at the airport leaves you without a bobby pin and you are arrested on the plane. Cobbett says deaths were frustrating on a first run but players later hunted for them as entertainment. — [Cobbett 2019](https://www.pcgamer.com/great-moments-in-pc-gaming-dying-in-sierra-adventure-games)
- Baumer lists unfair deaths that erase progress as a flaw, singling out old Sierra games. — [Baumer 2018](https://www.gamedeveloper.com/design/flaws-of-an-undead-genre---what-s-wrong-with-point-click-adventures-)
- Maniac Mansion: microwaving the hamster turns your character into a tombstone for the rest of the game per Creighton, i.e. a consequence that is irreversible by design. — [Creighton 2012](https://gamedeveloper.com/design/the-six-most-infamous-puzzles-in-adventure-game-history)
- Maher on the Babel fish puzzle: a player can reach it before collecting everything needed and attempts are limited, which Maher accepts as manageable if the player saves wisely and the puzzle is staged. — [Maher 2018](https://www.filfre.net/?p=3696)
- Real-time clocks: Gilbert argues for "Hollywood time" over real-time timers; Baumer lists poorly integrated action sequences as a flaw. — [Gilbert](https://grumpygamer.com/why_adventure_games_suck/); [Baumer](https://www.gamedeveloper.com/design/flaws-of-an-undead-genre---what-s-wrong-with-point-click-adventures-)
- Sierra vs LucasArts framing (LucasArts advertised that its games could not dead-end; Sierra often did) and claims that dead ends sold hint books: SNIPPET-ONLY from Giant Bomb and forum snippets; the hint-book motive is an anecdote. — Giant Bomb, TV Tropes (not opened)

### Inferences

- Missable items plus save-slot reliance produce a hidden failure: the player does not learn the game is lost until hours later (follows from Nelson's right 5).
- Because Gilbert's rules (1989) were written inside LucasArts, "no dead ends" is a documented design policy of one studio, not an industry-wide fact.

### Who it hurts

Completionists and first-time players with few saves; players with limited time (dead ends waste sessions); players who cannot use multiple save slots.

### Evidence strength

STRONG as a recognised design fault (Gilbert, Nelson, Baumer agree); MODERATE for concrete examples (one trade piece).

### Gaps

- No quantitative data on how often players hit dead ends or how often players never discovered them.

---

## 3. Interface failures

### Takeaway

Pixel hunting, slow movement, generic refusals and verb/parser mismatch are consistently named; the touch-screen era removes some (hover search) and adds others (no examine, no hover feedback).

### Cited Findings

- Pixel hunting is listed as a flaw: tiny hotspots in background art, or items picked up on first click. Fernandez-Vara says pixel hunting produces relief, not satisfaction. — [Baumer 2018](https://www.gamedeveloper.com/design/flaws-of-an-undead-genre---what-s-wrong-with-point-click-adventures-); [Alexander 2010](https://www.gamedeveloper.com/design/gdc-online-making-puzzles-and-writing-work-together)
- Slow, indirect controls (waiting for the avatar to walk) are listed as a flaw. — [Baumer 2018](https://www.gamedeveloper.com/design/flaws-of-an-undead-genre---what-s-wrong-with-point-click-adventures-)
- Parser failures: Gilbert recounts guessing exact wording; Nelson's rights 8-10 require reasonable verbs, synonyms and a decent parser, with examples (a game accepting "open" but not "unlock"). — [Gilbert](https://grumpygamer.com/why_adventure_games_suck/); [Nelson](https://www.agiwiki.sierrahelp.com/index.php/The_Craft_of_Adventure_-_A_Bill_of_Player%27s_Rights)
- Verb loss on small screens: touchscreens lack a second button, so examine disappears; one-click interfaces remove "choosing the right action" as a puzzle and make joke or hint responses harder. — [Baumer 2015](https://gamedeveloper.com/design/pointing-clicking-in-the-age-of-touching-thoughts-on-interface-design-for-modern-adventure-games)
- Hover loss: Plotkin (2011) says a mouse cursor changing over objects tells you something is interactive; touch has no equivalent, leading to indiscriminate tapping ("rampage"); he says only good scene design can avoid it. — [Plotkin 2011](https://blog.zarfhome.com/2011/01/how-to-write-touchscreen-adventure-game)
- Unskippable text and generic failure responses: no opened source documents these directly as failures except the GAG items that players should move through text at their own pace; Gilbert and Nelson point to generous interpretation of intent and a good reason why something is impossible (Nelson right 15). — [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/full-list/); [Nelson](https://www.agiwiki.sierrahelp.com/index.php/The_Craft_of_Adventure_-_A_Bill_of_Player%27s_Rights)
- Mazes without navigation help are listed (mostly old games). — [Baumer 2018](https://www.gamedeveloper.com/design/flaws-of-an-undead-genre---what-s-wrong-with-point-click-adventures-)

### Inferences

- The "that doesn't work" problem is the interface twin of the unguessable puzzle: a generic reply gives no information for the next guess (inference from Nelson 13/15 and Gilbert's complaint on unconnected events).
- Backtracking cost grows with slow walking and many screens (inference; Baumer lists slow walking, Gilbert lists nothing on backtracking directly).

### Who it hurts

Motor-impaired players (precision clicking), touch/mobile players, impatient players, and returning players replaying scenes.

### Evidence strength

MODERATE: all by designer commentary; no measurements found.

### Gaps

- Nothing opened measures how much time pixel hunting or walking consumes.
- Unskippable dialogue is documented only through accessibility guidance, not as a documented adventure failure.

---

## 4. Getting stuck: psychology, behaviour, data

### Takeaway

Being stuck is well defined in HCI literature and its causes (unclear goals, missing feedback, usability, disorientation) match adventure failures, but there is almost no adventure-specific empirical data on abandonment or walkthrough use.

### Cited Findings

- Drey et al. (CHI PLAY 2021): 13 expert interviews and a review of 104 papers (from 4,022 candidates) define being stuck as a continuum; experts say it is a feeling arising when goals are not reached or input results do not match expectation; causes include unclear goals or instructions, poor usability, disorientation and poor level design; stuck players may stop playing ("churn"); one expert admitted impatient players try a few times then ask others or search the internet. 85.7% of reviewed papers that evaluated problem-solving support (hints, performance feedback) reported positive effects on performance or enjoyment, with one outlier (O'Rourke). — [Drey et al. 2021](https://www.uni-ulm.de/fileadmin/website_uni_ulm/iui.inst.100/1-hci/hci-paper/2021/PACMHCI2021_Stuck_in_Games_Tobias_Drey.pdf)
- O'Rourke et al.: in an experiment with 50,000 players of the educational puzzle game Refraction, four hint systems all worsened performance compared with no hints, though "earned" hints increased play time. Authors note hints did not adapt to the player's actual confusion. — O'Rourke, Ballweber, Popovic (see register #5)
- He et al.: in a survey of 104 university puzzle-game players, 68.3% had used an in-game hint when stuck; 52.8% said hints made games more playable; the authors argue that constant hints can reduce accomplishment and that being stuck is not always harmful. — [He et al.](https://faculty.washington.edu/weicaics/paper/papers/HaoHZC2022.pdf)
- Volden et al. (2025): confusion can be a positive learning experience, and in affect-dynamics models can slide into frustration if not resolved; the paper tests this with a deliberately confusing prototype. — [Volden et al. 2025](https://arxiv.org/pdf/2507.03391v1)
- Popular psychology (interviews, no specific studies named): functional fixedness, rigid mental schemas, frustration impairing problem solving, cognitive ruts and mental fatigue contribute to stuckness; creators have blind spots about what is unclear; rest and sleep can help. — [Vazquez, Game Informer 2017](https://gameinformer.com/b/features/archive/2017/11/22/why-you-get-stuck-in-games-and-what-you-can-do-about-it)
- Walkthrough habit: White (2010) argues players who give in to a guide tend to do so repeatedly and online guides act as a "win" button; his only evidence is personal experience. — [White 2010](https://gamedeveloper.com/design/how-to-solve-a-problem-like-machinarium)
- Completion data: Steam achievement percentages for Telltale chapter-completion achievements fall episode by episode (for example first chapters around 84-88%, later chapters around 60-64% in one snippet), and a True Achievements dataset of 500,000+ players showed a downward slope in first-chapter completion across successive Telltale games. These are SNIPPET-ONLY or image-only and mix many causes (not puzzles; Telltale-style games are not puzzle-heavy), so they are not evidence about puzzle stuckness. — Steam global stats (not opened); [Push Square 2018](https://www.pushsquare.com/news/2018/09/player_data_paints_damning_picture_of_telltales_efforts) (caveats: duplicate purchases, discounting, achievement-hunter bias)
- Gamesbrief's piece on completion has no numbers. — [Lovell 2011](https://www.gamesbrief.com/2011/11/how-many-people-finish-a-game/)

### Inferences

- Reasonable inference: adventure games cluster the stuck conditions named by Drey's experts (unclear goal, unclear affordances, mismatch between input and expected result), so the generic stuck research applies, but this has not been tested on adventures in any source I opened.
- Adventure games have an especially high cost of being stuck because the story is gated behind puzzles (Fernandez-Vara says players who give up also miss the story), so the stuck-to-abandon path is plausibly shorter than in sandbox games. This is inference.
- Telltale-style completion drop-off is not a good proxy for puzzle failure; I include it only so the report writer does not use it that way.

### Who it hurts

New players, impatient or time-poor players, and players without social or web hint access.

### Evidence strength

MODERATE for general stuck concepts (peer-reviewed review); WEAK for adventure-specific behaviour (opinion and snippet).

### Gaps

- No empirical study of walkthrough use or abandonment in adventure games found (searches returned puzzle/educational games only).
- O'Rourke and He studies are on educational/puzzle games with children or students and may not transfer.

---

## 5. Structural failures

### Takeaway

Documented structural complaints: padding with puzzles, linear bottlenecks, mismatch between story urgency and puzzle detours, and culture-dependent wordplay. Replay value and content cost are discussed in the literature I opened only by implication.

### Cited Findings

- Padding: Gilbert says developers add puzzles to make short games feel longer, and that puzzles which do not advance the story are pointless. — [Gilbert 1989](https://grumpygamer.com/why_adventure_games_suck/)
- Puzzle fatigue and static pacing: long puzzle chains lose focus and stuck players cycle through known rooms. — [Baumer 2018](https://www.gamedeveloper.com/design/flaws-of-an-undead-genre---what-s-wrong-with-point-click-adventures-)
- Puzzles that stall narrative: Fernandez-Vara contrasts puzzles integrated with story (Ico, Myst) against unrelated ones that become interruptions (Professor Layton). PC Gamer notes that the mustache chain delays an urgent rescue. — [Alexander 2010](https://www.gamedeveloper.com/design/gdc-online-making-puzzles-and-writing-work-together); [Cobbett 2015](https://www.pcgamer.com/the-10-worst-and-most-wtf-puzzles-in-adventure-gaming)
- Linear bottlenecks: Gilbert's "caged players" and Nelson's right to reasonable freedom of action; Baumer lists one-intended-solution design. — [Gilbert](https://grumpygamer.com/why_adventure_games_suck/); [Nelson](https://www.agiwiki.sierrahelp.com/index.php/The_Craft_of_Adventure_-_A_Bill_of_Player%27s_Rights)
- Character motivation vs player action: Gilbert says characters should not know facts they could not have learned; PC Gamer says the mustache behaviour is out of step with the story. — [Gilbert](https://grumpygamer.com/why_adventure_games_suck/); [Cobbett 2015](https://www.pcgamer.com/the-10-worst-and-most-wtf-puzzles-in-adventure-gaming)
- Language and culture: Fernandez-Vara cites a Monkey Island fish/"red herring" pun that did not translate for a Spanish-speaking player; Nelson's right 16 says players should not need to be American (Zork II diamond maze as example); the MI2 wrench puzzle is described by commenters as failing in translation. — [Alexander 2010](https://www.gamedeveloper.com/design/gdc-online-making-puzzles-and-writing-work-together); [Nelson](https://www.agiwiki.sierrahelp.com/index.php/The_Craft_of_Adventure_-_A_Bill_of_Player%27s_Rights); [Gilbert 2015](https://blog.thimbleweedpark.com/design_dilemma1.html)
- Illusion of agency (branching narrative): Stang argues Telltale's choices foster an illusion of agency, because player input triggers pre-coded reactions; relevant to "choice games" rather than puzzle failures. — Stang 2016 (register #8)
- Replay value and content cost per minute: no opened source. (The only adjacent finding: Stang says multiple endings are a marketing tactic to encourage replays.)

### Inferences

- Because puzzles are gated content and solution is typically one-shot, each puzzle's content is consumed once (inference; no source quantifies cost). For a 404-page game this suggests small scope; that is design implication, not research.

### Who it hurts

Non-native English speakers; replayers; players who want story over puzzles.

### Evidence strength

MODERATE for padding, pacing, language; none for cost/replay.

### Gaps

- Content cost and replay value are not sourced.

---

## 6. Accessibility failures

### Takeaway

The Game Accessibility Guidelines already name most relevant failures; I found no adventure-specific accessibility study. Touch/mobile loss of hover is documented as a design issue.

### Cited Findings

- Motor: remappable controls (Basic); simple control schemes usable with a switch or eye tracking (Advanced); all key actions on digital inputs (Intermediate); no precise timing as the only route (Advanced); adjustable game speed (Basic); large, well spaced interactive elements (Basic); stationary targets where accuracy matters (Intermediate). — [GAG](https://gameaccessibilityguidelines.com/full-list/)
- Vision: do not use fixed colour alone for essential information (Basic); make interactive elements obvious (Intermediate); readable default text size (Basic); adjustable text size (Advanced). — [GAG](https://gameaccessibilityguidelines.com/full-list/)
- Hearing: subtitles for important speech (Basic), clear, customisable subtitles (Basic/Intermediate), subtitles for supplementary speech (Intermediate). — [GAG](https://gameaccessibilityguidelines.com/full-list/)
- Cognitive: contextual help, a visible current objective, control reminders (Intermediate), self-paced text (Basic), replayable narrative (Advanced), and a way to bypass non-core gameplay (Intermediate). — [GAG](https://gameaccessibilityguidelines.com/full-list/)
- Hotspot highlighting as a pixel-hunt remedy is shipped in some adventures (Return to Monkey Island has a button that shows interactables) per a snippet of the Family Gaming Database and MobyGames; not opened. — SNIPPET-ONLY
- Touch: loss of hover and second button; see section 3. — [Plotkin 2011](https://blog.zarfhome.com/2011/01/how-to-write-touchscreen-adventure-game); [Baumer 2015](https://gamedeveloper.com/design/pointing-clicking-in-the-age-of-touching-thoughts-on-interface-design-for-modern-adventure-games)
- Colour-blind or low-vision players and puzzle clues: GAG is generic; I opened no adventure-specific example.

### Inferences

- Mapping GAG rules onto the genre (inference): pixel hunting maps to motor/vision/cognitive barriers at once; unskippable text maps to cognitive and motor ones; puns map to language/cognitive ones.

### Who it hurts

Motor-, vision-, hearing- and cognitively-impaired players, touch users, non-native speakers.

### Evidence strength

STRONG as guidelines (community-maintained, widely used), WEAK for adventure-specific prevalence.

### Gaps

- No adventure-specific accessibility audits or user studies found.

---

## 7. Counter-evidence: difficulty, being stuck, death as features

### Takeaway

Defenders argue that struggle makes the aha moment, that death scenes are beloved, and that modest friction can be healthy; none supplies measured evidence.

### Cited Findings

- Death as entertainment: Cobbett says players treated Sierra deaths as part of the fun after finishing and hunted for them. — [Cobbett 2019](https://www.pcgamer.com/great-moments-in-pc-gaming-dying-in-sierra-adventure-games)
- Payoff after struggle: White says solving a puzzle after long frustration yields strong accomplishment. — [White 2010](https://gamedeveloper.com/design/how-to-solve-a-problem-like-machinarium)
- Overcoming challenge satisfies competence and mastery needs; some games are deliberately obtuse. — [Vazquez 2017](https://gameinformer.com/b/features/archive/2017/11/22/why-you-get-stuck-in-games-and-what-you-can-do-about-it)
- Confusion can be a positive, learning-linked state. — [Volden et al. 2025](https://arxiv.org/pdf/2507.03391v1); being stuck "is not always harmful" per [He et al.](https://faculty.washington.edu/weicaics/paper/papers/HaoHZC2022.pdf)
- Humour can be a design resource (Gilbert's rubber chicken anecdote) and Maher praises puzzles with many funny wrong-answer responses. — [Gilbert 2015](https://blog.thimbleweedpark.com/design_dilemma1.html); [Maher 2018](https://www.filfre.net/?p=3696)
- Snippet-only: pieces on Nintendo Life, GamesRadar and Destructoid argue stuckness and hard puzzles have value; not opened.
- Counter to the counter: O'Rourke found hints can hurt performance, and Drey reports most (85.7%) support studies found help beneficial; so even "stuck is good" must be qualified by the player's tolerance. Gilbert himself said in 2004 that he disagreed with parts of his 1989 rules, so the rules are not a gospel.

### Inferences

- The defensible synthesis (inference): stuck is a feature only when the player knows what they are trying to do, has a path to try next, and the cost of failing is small. Sources agree failure is worst when feedback is absent.

### Evidence strength

WEAK to MODERATE (opinion plus cross-domain studies).

### Gaps

- No empirical test of whether adventure players value hard puzzles; Sierra's retrospective fondness is anecdote from a trade writer.

---

## Taxonomy summary table

| Failure mode                       | Mechanism                                             | Documented example                      | Hurts                            | Evidence                                     |
| ---------------------------------- | ----------------------------------------------------- | --------------------------------------- | -------------------------------- | -------------------------------------------- |
| Moon logic / unguessable solution  | Solution not derivable; brute force the only strategy | GK3 mustache; KQ1 gnome name            | all                              | strong                                       |
| Mechanic-register break            | Puzzle needs a skill/timing unlike the rest           | Broken Sword goat                       | all                              | strong (designer admission)                  |
| Language-dependent puzzle          | Solution relies on pun/idiom                          | MI2 wrench (reported), MI fish pun      | non-native players               | moderate                                     |
| Unclued / missable clue            | Information given once, not revisitable               | Grim Fandango ticket                    | all                              | moderate                                     |
| Dead ends, missable items          | Irreversible state, no warning                        | Sierra examples, Maniac Mansion hamster | completionists, low-save players | strong as concept, moderate as examples      |
| Sudden death                       | Death without signal                                  | Sierra roads                            | first-timers                     | strong as concept                            |
| Pixel hunting                      | Tiny/hidden hotspots                                  | Baumer; Fernandez-Vara                  | motor, vision                    | moderate                                     |
| Slow walking / backtracking        | Indirect control                                      | Baumer                                  | all                              | moderate                                     |
| Parser mismatch / generic refusals | No synonyms, no reason given                          | Nelson 8-10, 15                         | all                              | strong for parser; weak for generic refusals |
| Touch loss of hover/examine        | Input model lacks channel                             | Plotkin; Baumer                         | touch users                      | moderate                                     |
| Padding / stalled narrative        | Puzzles not tied to story                             | Gilbert; PC Gamer                       | story-focused players            | moderate                                     |
| Linear lock chains                 | One path                                              | Gilbert "caged"                         | all                              | moderate                                     |
| Accessibility barriers             | See GAG                                               | n/a                                     | disabled players                 | strong (guidelines), weak (adventure data)   |

---

## Gaps and weak evidence

- No adventure-specific empirical data on abandonment, completion or walkthrough use. Stuck research (Drey et al., He et al., O'Rourke et al., Volden et al.) concerns educational/puzzle games or is a literature review; transfer to adventures is inference. The O'Rourke and He papers' publication years and the Cinephile (Stang) paper's exact URL were not captured in the text I read.
- Telltale chapter completion percentages are Steam snippets or images and do not measure puzzle failure.
- Old Man Murray's original essay (404) and the Fernandez-Vara/Osterweil academic paper (fetch error) were not read; both are known only via secondary sources.
- Giant Bomb "unwinnable state", TV Tropes, MobyGames and forum claims (Sierra vs LucasArts dead-end policy, dead ends selling hint books, German translator dispute over the monkey wrench, Return to Monkey Island highlight button) are snippet-only.
- King's Quest V yeti pie, the cheese/mouse puzzle and Longest Journey rubber duck chains rest on a single trade article; step lists not verified. Monkey Island 2 wrench puzzle detail comes from Gilbert's blog comments, not from Gilbert's post text itself.
- Replay value, content cost per minute of play: no source found. Unskippable text and generic failure responses: no adventure-specific source beyond Nelson's general rights and GAG.
- Counter-evidence is opinion-level; no test of whether difficulty improves adventure-game satisfaction.
- Accessibility: no adventure-specific user studies; GAG is a community guideline, not research.
- Several popular pieces (PC Gamer, Kotaku, Game Informer) are journalistic and may repeat anecdote; the Wikipedia pages are tertiary (although they cite designers).
