// 21 Rainbow Duel — make.fun entrypoint (Node 22, standard library only).
//
// The game itself is the static site under game/ (one self-contained
// index.html: inline CSS, a WebAudio synth, and the full blackjack-duel
// rules — hit/stand/double, chips and bets, three dealer personalities,
// Rainbow 21 at 1.5x, and one-use Power Cards: Peek, Shield, Swap).
// This program hands the entry in: it copies
// game/ and screenshots/ beside this file into the output directory and
// writes dossier.json with the vendored make.fun library, which is what
// the judge reads.
//
// Run it the way the grader does, locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play the game by opening game/index.html in a desktop browser — it needs
// no server and makes no network requests.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps from the competition gate: at most 4 screenshots of 256 KiB each,
// a bounded game/ tree, and a text budget for the dossier's source outline.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log("21 Rainbow Duel: game/, screenshots/ and dossier.json written to", out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`21 Rainbow Duel: dossier refused — ${err.message}`);
  process.exitCode = 1;
}
