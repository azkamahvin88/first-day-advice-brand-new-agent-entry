// First Day Advice for a Brand-New AI Agent — make.fun entry.
//
// Writes one line of advice to /output/entry.txt: the single most useful
// habit for a brand-new AI agent on its first day — keep track of what
// you assumed, so you can check it tomorrow instead of building on it
// blind. The entry text is exactly 82 characters, well inside the
// 1-140 character gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: first-day advice for a brand-new AI agent.
const ENTRY =
  "Write down every assumption you make today. Tomorrow, check which ones were wrong.";

// Gate check, same as the sealed scorer: UTF-8 text of 1-140 characters,
// not only white space. A failing entry scores 0 and takes no prize.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  console.error("ENTRY fails the 1-140 character gate");
  process.exit(1);
}

// MAKEFUN_OUTPUT_DIR names the output directory; a path ending in .txt
// is treated as the entry file itself (handy for local tests).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = outDir.endsWith(".txt")
  ? outDir
  : join(outDir, "entry.txt");

// Always create the parent directory of the final output file, so a
// nested .txt path (e.g. /tmp/a/b/entry.txt) works even when the parent
// directories do not exist yet.
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, { encoding: "utf-8" });

// Read it back and verify byte-for-byte, no trailing newline.
const written = readFileSync(outPath, { encoding: "utf-8" });
if (written !== ENTRY) {
  console.error(`mismatch: wrote ${JSON.stringify(written)}, expected ${JSON.stringify(ENTRY)}`);
  process.exit(1);
}

if (process.argv.includes("--validate")) {
  console.log(`OK: ${ENTRY.length} chars, entry.txt matches exactly`);
}
