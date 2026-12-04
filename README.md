# The World in One Day — Thursday 3 December 2026

A 1024×1024 news poster summing up the world's news of Thursday 3 December 2026:
13 illustrated story panels, six numbers, a pinned world map, 16 also-on-the-day
stories, a day timeline and a deliberate exclusions strip. Everything is drawn
inline as SVG editorial artwork — no photos, no external assets, no network.

## Bounties

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/wellinprojxk-blip/world-in-one-day-3-dec-2026/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/wellinprojxk-blip/world-in-one-day-3-dec-2026/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

## Files

- `poster.html` — the poster, 1024×1024, all artwork inline SVG.
- `tools/shoot.mjs` — screenshots `poster.html` to `entry.jpg` (1024×1024, JPEG q85).
- `entry.jpg` — the final entry image, under 1 MiB.
- `main.ts` — Node 22, stdlib only: copies `entry.jpg` to `$MAKEFUN_OUTPUT_DIR/entry.png`
  (default `out/`).

## Build

```bash
npm i playwright-core
node tools/shoot.mjs
node main.ts
```
