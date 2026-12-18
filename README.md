# batik-trick-duel

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/rullzz-kh/batik-trick-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/rullzz-kh/batik-trick-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**Batik Trick Duel** — a 1-vs-1 trick-taking card game against Laras, the batik
master. Three original batik motifs are the suits (Mega Mendung, Kawung,
Parang; values 1–10), one motif is trump each match and rotates every rematch.
Follow suit if you can, steal tricks with trump, take the most of six tricks to
win the cloth. Legal cards glow, locked cards dim, and the score, trump, trick
history, log and whose turn it is are always on screen.

Everything is original and self-contained: `game/index.html` is one static file
with inline CSS, inline SVG motif art and a WebAudio synth — no libraries, no
network requests, plays offline in a desktop browser with mouse or keyboard
(`1`–`6` to play a card, `Enter` to start/rematch, `H` help, `M` mute).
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
