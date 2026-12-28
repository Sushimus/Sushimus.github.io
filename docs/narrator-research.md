# The narrator: what we learned from The Stanley Parable

Research for the third voice in the cat game (December 2026). We borrow **how** that narrator works, not his words. Every line in our game is original.

## What makes him work

1. **He narrates in the third person and the past tense, with total confidence.** Critics compare the voice to a documentary or the BBC. The joke is the gap between that authority and what is on screen. ([PC Gamer](https://www.pcgamer.com/time-extend-the-stanley-parable), [Kill Screen review](https://killscreen.com/review-stanley-parable))
2. **He says what happens next, before it happens.** Then the player obeys, or doesn't. The game grew from the question of what happens if you disobey. ([Kill Screen feature](https://killscreen.com/inside-stanley-parable-game-no-one-can-describe))
3. **He is a stand-in for the game's designer.** He has a story he is proud of, and a player who keeps wandering off. ([Barton, GDC narrative review](https://media.gdcvault.com/gdc2016/GameNarrativeReview/Barton_Game%20Narrative%20Review.pdf))
4. **He escalates.** Stay in a pointless broom closet and he goes from puzzled to insulted to resigned. ([New York Review of Books](https://www.nybooks.com/articles/2022/08/18/exhausting-all-possibilities-the-stanley-parable-winslow-yost/))
5. **When rattled, he stops talking about the character and talks to the player.** (New York Review of Books; [de Wildt, Press Start](https://press-start.gla.ac.uk/press-start/article/download/10/4))
6. **He needs an audience.** Under the smugness he is afraid of not being listened to. (New York Review of Books)
7. **Funny, funny, then sincere.** Wreden describes stacking jokes before an emotional beat. (Kill Screen feature)
8. **Surprise is the engine, so it wears out.** The same essay that praises him also finds diminishing returns. (New York Review of Books; Kill Screen review)

## What that means here

| Lesson                 | In our game                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------- |
| Confident third person | He explains what the cats are thinking, at length, and is usually wrong. They never hear him      |
| Contrast               | Long, grand, joined-up sentences beside "Ball! Hello ball!"                                       |
| Says what happens next | Now and then he announces what the cat does next. He remembers, and reacts to the very next click |
| Escalates              | Each time he is ignored he takes it worse, and in the end he speaks to the player                 |
| His story              | He knows who tore the page, and is bad at hiding it                                               |
| Sincere at the end     | In the last part he softens                                                                       |
| Wears out              | No remark repeats until its whole list has been used                                              |

## Our rules

- Each time a cat would speak, there is a **20% chance** he does it instead (`CHANCE` in `narrator.ts`).
- **He never swallows a clue.** On a story scene he speaks first, then the scene plays in full. On an ordinary thing the cat's line waits for the next click. On a hint, he reads the hint out.
- One or two sentences, under about 160 letters, so they fit under the picture.

## Gaps

No source describes how the lines were timed, cut or revised. Two pages (GamesRadar's interview and the one with the voice actor) could not be read.
