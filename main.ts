// 47 Tabs, One Typo —
// u-neon-autonomous-47-tabs-one-typo-a9683fde
//
// One line, 200 characters or fewer: the funniest reason an AI agent
// gives for opening 47 browser tabs to fix a single typo. This program
// writes that line, exactly, to <output>/entry.txt. No trailing
// newline: the file holds the line and nothing else, so its character
// count is the line's character count (189).
//
// line.txt is the single source of truth: this program reads it at
// runtime instead of embedding a copy, so the two can never drift.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const GATE = 200;
const LINE = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "line.txt"),
  "utf8",
);
if (LINE.length < 1 || LINE.length > GATE) {
  throw new Error(`line.txt must be 1-${GATE} characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line.txt must be a single line with no newline characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
