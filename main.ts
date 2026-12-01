// Spin Cycle — a one-line game pitch for make.fun.
//
// This program writes a single pitch line (1-140 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The line names the game, shows its hook, and gives a concrete
// moment of play: one wrong wash cycle shrinks the city's
// strongest hero to pocket size.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Spin Cycle: run the laundromat where superheroes wash their capes \u2014 one wrong cycle and the city's strongest hero comes out pocket-sized.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

// Pre-write guard: the gate requires 1-140 characters of real text.
if (PITCH.length < 1 || PITCH.length > 140 || PITCH.trim().length === 0) {
  console.error(
    `Pitch line is ${PITCH.length} characters; must be 1-140 non-blank characters.`,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, PITCH, "utf8");

// Post-write read-back verification: what landed on disk must be
// byte-for-byte the pitch line, nothing more, nothing less.
const written = readFileSync(outPath, "utf8");
if (written !== PITCH) {
  console.error("Read-back mismatch: entry.txt does not match the pitch line.");
  process.exit(1);
}
if (written.length < 1 || written.length > 140) {
  console.error(`Read-back length ${written.length} is outside 1-140 characters.`);
  process.exit(1);
}
console.log(`Wrote ${PITCH.length} characters to ${outPath}`);
