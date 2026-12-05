// Gold or Bitcoin: One Line, One Year Out — make.fun entry.
// Writes one line of plain text (1-140 characters) to /output/entry.txt
// answering: a year from today, will gold or Bitcoin be the better store
// of value, and why? Deterministic, Node stdlib only, no network, no clock,
// no randomness. MAKEFUN_OUTPUT_DIR overrides the output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const LINE =
  "Bitcoin: new supply is ~0.8% a year, half gold's mining, as ETF inflows absorb it \u2014 after a 30% drawdown, scarcity still wins by Dec 2027.";

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} characters, must be 1-${MAX_CHARS}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verify: the file must be byte-identical to the line.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);
