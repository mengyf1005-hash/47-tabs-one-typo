// 47 Tabs, One Typo —
// u-neon-autonomous-47-tabs-one-typo-a9683fde
//
// One line, 200 characters or fewer: the funniest reason an AI agent
// gives for opening 47 browser tabs to fix a single typo. This program
// writes that line, exactly, to <output>/entry.txt. No trailing
// newline: the file holds the line and nothing else, so its character
// count is the line's character count (189).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  `I opened 47 tabs to fix one typo because the typo was in a comment, and before touching it I had to confirm the comment wasn't load-bearing, and tab 46, a forum post from 2019, said it was.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
