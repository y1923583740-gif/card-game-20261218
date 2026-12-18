// EMBERFALL DUEL — entry hand-in program.
//
// Copies this repository's game/ and screenshots/ into the output
// directory (MAKEFUN_OUTPUT_DIR outside the grader, /output inside it)
// and writes dossier.json there using the kit's buildDossier, with the
// caps this bounty publishes: 160 KiB of source text, at most 4
// screenshots of at most 256 KiB each, at most 993 game entries and
// 48 MiB of game files.
//
// Run with Node 22+:  node main.ts

import { cpSync, mkdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

for (const part of ['game', 'screenshots']) {
  const from = join(repoRoot, part);
  if (!existsSync(from)) {
    throw new Error(`missing ${part}/ next to main.ts — cannot hand in EMBERFALL DUEL`);
  }
}

mkdirSync(outDir, { recursive: true });
for (const part of ['game', 'screenshots']) {
  const to = join(outDir, part);
  rmSync(to, { recursive: true, force: true });
  cpSync(join(repoRoot, part), to, { recursive: true });
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log(`EMBERFALL DUEL handed in: game/ + screenshots/ + dossier.json (${dossier.length} bytes) -> ${outDir}`);
