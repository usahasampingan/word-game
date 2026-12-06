# Wordforge — Fuse Two Words Into One

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/usahasampingan/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/usahasampingan/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Entry for the make.fun bounty
[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01):
a complete, original word game that plays offline in a desktop browser
from its own static files.

## The game

You are the keeper of the Wordforge. Word tiles drop onto your tray —
pick two, press FORGE, and if they fuse into one real English compound
word (SUN + FLOWER = SUNFLOWER), you score and fresh tiles drop in. A
wrong pair is a dud. Forge 8 compounds in 150 seconds to win; 3 duds
and the forge goes cold.

- **Forge:** click two tiles (or keys 1–8), then FORGE (F). A real
  compound word scores 10 points per letter.
- **Decide:** every tile can fuse with something, but only the right
  order counts — FLOWER + SUN is nothing. Hints (H) reveal a pair
  for 15 points, 3 per game.
- **Discover:** 37 real compounds hide in a 51-word deck, from
  FIREFLY to GRASSHOPPER; each fusion is written into the forge log.
- **Lose:** the clock running out, or 3 duds, ends the run.

## Play it

```sh
cd game && python3 -m http.server 8080   # any static server works
# then open http://localhost:8080 in desktop Chrome
```

`?shot=start|play|forge|done` stages a screenshot scene by playing the
real rules forward with the autopilot — the same pattern as the kit
starter's `shots.js`.

## Hand in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to `/output` and writes `/output/dossier.json` with the
vendored `buildDossier` from `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Bounty

- Competition: [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
- Prize: $100 USDC, 10 places (1st $30, 2nd $22, 3rd $15, 4th $11, 5th $7, 6th $5, 7th $4, 8th $3, 9th $2, 10th $1)
- Deadline: Mon 7 Dec 2026 03:00 WIB (final Round 3 at the deadline)
