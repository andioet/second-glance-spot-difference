# second-glance-spot-difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/andioet/second-glance-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/andioet/second-glance-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Second Glance** — a spot-the-difference atelier. Seven hand-painted canvas
picture pairs, 70 differences, zero image assets: every scene is vector
drawing code, every sound is synthesized with WebAudio.

## Scenes

| Scene | Differences | |
|---|---|---|
| Amsterdam Canal | 11 | houseboats, bicycles, one very smug duck |
| Coral Reef | 10 | octopus, turtle, treasure chest |
| The Old Library | 10 | firelight, a cat, a globe in a hat |
| Balloon Festival | 10 | dawn balloons over the fairground |
| Desert Depot | 9 | last train west |
| Lighthouse Coast | 10 | snow, sea, one seal |
| Jungle Temple | 10 | vines, old stone, a monkey |

## Features

- Click/tap **either** panel — finds ring on both, with a particle burst
- Big "N LEFT TO FIND" counter, field-notes list that ticks off each find
- Streak scoring with a rising chime ladder; mistakes cost points and time
- Hint ring (H, 3 per scene), mirrored 2× loupe (Z), hold-B blink-compare
- Keyboard reticle (arrows/WASD + Enter) mirrored across both panels
- Modes: Relaxed (no clock), Classic (4:00), Blitz (1:40, double points)
- Scene select with 1–3 stars, best scores and unlocking in `localStorage`
- Win sheet naming every difference; lose sheet listing what stayed hidden
- Pause / restart / mute / help; fully offline, no network, no assets
- Every difference is pixel-audited: `node tools/pixel-audit.cjs` renders
  original vs each single-difference variant in headless Chrome and proves
  pixels change inside the hit circle (70/70 passing)

## Controls

| Input | Action |
|---|---|
| Click / tap | mark a difference |
| H | hint (−150 pts) |
| Z | toggle 2× loupe |
| Hold B | blink-compare |
| Arrows / WASD + Enter | keyboard reticle |
| P / R / M / ? | pause / restart / mute / help |

## Run it

```sh
node serve.ts            # http://localhost:8080/
# or open game/index.html in any modern browser
node shots.cjs           # re-capture the four staged screenshots
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # build the make.fun dossier
```

Staged screenshot states: `?shot=cover|reef|menu|complete`.

## Layout

`game/` is the playable static game (`index.html`, `style.css`, `src/*.js`:
config, art kit, scenes, state, render, input, audio, shots, main).
`main.ts` builds the dossier via the vendored `vendor/makefun-game.ts`;
`serve.ts` is a zero-dependency static server; `shots.json` + `shots.cjs`
reproduce `screenshots/`.

---

Built for the [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400&ref=c3aget92) bounty — join with ref `c3aget92`.
