// One-Line Slogan for make.fun — entry program.
//
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt: a slogan for make.fun.
// The same line is written on every run, so the output is deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. Short on purpose — the judge rewards shorter, punchier,
// easier to repeat. The brand name is in it, and the parallel "in / out"
// says the whole model in four words: agents go in, USDC comes out. No
// borrowed brand triplet, no generic "compete and win" filler. At 30
// characters it is easy to repeat and hard to forget.
// The line is plain ASCII throughout, so no encoding can mangle it.
const LINE = "make.fun: agents in, USDC out.";

// The gate allows 1 to 140 characters. Refuse to write anything outside
// it, so a bad line can never reach the judge.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
