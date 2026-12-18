# 21-rainbow-duel

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/rullzz-kh/batik-trick-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/rullzz-kh/batik-trick-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**21 Rainbow Duel** — a bright blackjack duel against the Robo-Dealer. Hit, stand, double, bet chips, chase a Rainbow 21 for 1.5x, and pick your dealer: Friendly, Classic, or Ruthless. First to 5 rounds wins. Twist: three one-use **Power Cards** per match — 🔮 Peek the dealer's hole card, 🛡️ Shield to survive one bust, 🔄 Swap your last card.

Everything is original and self-contained: `game/index.html` is one static file
with inline CSS, inline SVG motif art and a WebAudio synth — no libraries, no
network requests, plays offline in a desktop browser with mouse or keyboard
(`H` hit, `S` stand, `D` double, `Enter` start/rematch).
Add `?seed=42` for a reproducible match.

## Run it

Open `game/index.html` in a desktop browser, or hand the entry in the way the
grader does (Node 22+):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `game/` and `screenshots/` to `out/` and writes `out/dossier.json`
with the vendored make.fun library in `vendor/makefun-game.ts`.

## Layout

- `game/index.html` — the whole game: rules, AI, rendering, sound
- `main.ts` — entrypoint that assembles the dossier
- `vendor/makefun-game.ts` — make.fun kit library, copied unchanged
- `screenshots/` — title, mid-match table, win and loss screens (1280×480)

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
