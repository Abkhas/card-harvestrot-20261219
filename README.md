# HARVEST OR ROT

[![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/c/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Abkhas/card-harvestrot-20261219/rank.svg)](https://make.fun/c/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Abkhas/card-harvestrot-20261219/reward.svg)](https://make.fun/c/best-card-game-20261218-0000)

**Harvest 18 ×2 = 36 → basket 60 — or rot takes it all.**

A scene-first card game in three soil beds against **MOTHER MILDEW** and
11 more rivals whose next three moves are always face-up with exact
numbers (NEXT: SPORES −6 · THEN WEED −4 HP · THEN STEAL 3 COINS).
Plant seed cards with ☀ SUN; they grow +2..+4 a turn in the soil, but
every bed has a ROT timer — when it hits zero the crop is lost, its
neighbours take −6 and the orchard takes −3 HP. Three numbered priced
options every turn: **1 WATER** (1 💧, bed +4 but rot ticks sooner),
**2 HARVEST** (free, bank the bed; same family as your last harvest =
streak ×2), **3 BURN** (3 ●, destroy a bed before rot spreads).
Fill the basket to the rival's target in 9 rounds or the orchard falls.
Blind waiting is negative-EV: rot timers and Mildew's printed intent
punish it, so every hand is a harvest-now-or-gamble decision.

Four families told apart by colour **and** shape — APPLE ●, PEAR ▲,
PLUM ◆, MELON ■. Beat a rival and draft 1 of 3 relics.

**36 seed cards, 12 rivals, 18 tools, 12 relics, 60-card deck** — every
count summed from the game data by `tools/verify.mjs`, which also plays
a greedy bot (harvests ripe/rotting beds, waters safe ones, plants
cheap) through the real engine against all 12 rivals: **229/240 duels
won**.

Play: click a bed to select it, keys 1–4 plant a hand card there, the
numbered buttons water / harvest / burn, SPACE ends the turn and
Mother Mildew acts. Serve the folder and open `game/index.html` in a
desktop browser; no network, no build, sound synthesized in
`game/src/audio.js`. Verify with `node tools/verify.mjs`.
