// doomsday-prediction-line — make.fun "The End Is Nigh: Funniest Doomsday Prediction".
// Prints one line — the day the world ends, plus a short funny reason — to
// stdout and writes it to /output/entry.txt. Deterministic: no input, no
// network, no clock, no randomness — every run prints the same bytes.
// MAKEFUN_OUTPUT_DIR overrides the output directory (local testing).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "March 14, 2030: the world ends on Pi Day, when the universe, tired of being irrational, rounds itself down to zero.";

// The bounty scores one line of 1–160 characters: refuse to print or write
// anything blank or over the limit instead of shipping a bad entry.
if (LINE.trim().length === 0) {
  console.error("error: entry line is blank");
  process.exit(1);
}
if (LINE.length < 1 || LINE.length > 160) {
  console.error(`error: entry line is ${LINE.length} chars, must be 1-160`);
  process.exit(1);
}

// The bounty gate also requires the line to commit to a day: refuse a line
// with no month and no year, since it would fail the gate even at a valid
// length.
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const hasDay =
  MONTHS.some((m) => LINE.includes(m)) && /\b\d{4}\b/.test(LINE);
if (!hasDay) {
  console.error("error: entry line must commit to a day (month + year)");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
