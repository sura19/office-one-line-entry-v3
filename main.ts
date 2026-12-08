// The Office One-Liner Open — v3 entry.
//
// A single deterministic program: it writes one office joke to
// /output/entry.txt. No input files, no network, no randomness, no clock —
// every run produces the exact same bytes, so the grader's two runs agree.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "My desk neighbour narrates his spreadsheets out loud, and yesterday he gasped at his own pivot table.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Gate from the competition rules: entry.txt must be UTF-8 text of 1-280
// characters and not only whitespace. Fail loudly instead of writing an
// entry the gate would refuse.
function assertGate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  const length = [...text].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry is ${length} characters, outside the 1-280 gate`);
  }
}

function main(): void {
  assertGate(LINE);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, LINE, "utf8");
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error("read-back mismatch: entry.txt differs from the entry text");
  }
  console.log(`wrote ${[...LINE].length} characters to ${OUTPUT_FILE}`);
}

main();
