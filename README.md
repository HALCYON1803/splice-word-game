# SPLICE! — The Word-Splicing Workshop

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/HALCYON1803/splice-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/HALCYON1803/splice-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A small, complete, original word game. You run a word workshop with
**Pip the Splicer**, a chibi word-smith with big sparkling eyes and a
pair of scissors. Your job: take two compound words apart and splice
their tails back together — but only when both new words are real.

## The twist

Every round gives you two words, already split into head + tail:

```
SUN + SHINE      MOON + LIGHT
```

Hit **SPLICE!** and the tails swap:

```
SUN + LIGHT  =  SUNLIGHT ✓      MOON + SHINE  =  MOONSHINE ✓
```

Both new words must be real English words in the game's dictionary,
or the splice fails — and the game tells you exactly which word is
fake and why. Some rounds are **decoys**: the swap makes nonsense
(`STARSET` is not a word), so the smart move is **KEEP** (+5 Sharp Eye).
Splice on a decoy and you score 0 and lose your streak.

## How a game goes

- **8 rounds, 3 minutes** on the clock for the whole game. When the
  clock hits zero, the game ends wherever you are.
- **Scoring:** a good splice scores the length of both new words, +8
  for each rare word, times a streak multiplier (x1.5 at a streak of 2,
  x2 at 3 or more). A sharp-eyed KEEP scores +5.
- **Hints:** 3 per game. Pip whispers whether the swap is real.
- **End screen:** your total, your best splices, your stats, and a
  play-again button.

## Controls

Mouse or keyboard: **S** splice, **K** keep, **H** hint,
**Enter** start / next round.

## The words

The dictionary (`game/src/words.js`) is hand-written and baked into
the game: the 8 rounds' base words, every real swapped word, and
about 200 more real compound words. The decoys' fake words
(`STARSET`, `BOOKFLY`, `RAINFOOD`, `SEABOW`) are deliberately absent
from it — that absence is the whole game.

## Files

- `game/index.html` — the page, the HUD, and Pip (inline SVG).
- `game/src/style.css` — the bright workshop look.
- `game/src/words.js` — the dictionary, the rare words, the 8 rounds.
- `game/src/game.js` — the rules: moves, scoring, streaks, the clock.
- `game/src/render.js` — DOM rendering from the state.
- `game/src/shots.js` — the four screenshot scenes (`?shot=`).
- `game/src/main.js` — boot, input, the clock, shot mode.
- `serve.ts` — serve `game/` locally: `node serve.ts`, then open
  http://localhost:8080.

## Screenshots

`?shot=start` (how to play), `?shot=play` (round 3 in progress),
`?shot=splice` (a splice landing), `?shot=end` (the end screen).
Each scene is staged by playing the real rules forward, so every
screenshot is a frame a real game actually reaches.
