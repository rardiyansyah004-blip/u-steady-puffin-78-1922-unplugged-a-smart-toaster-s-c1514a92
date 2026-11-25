// Unplugged: A Smart Toaster's Breakup Line — entry program (sharpened).
// One line, at most 280 characters: the breakup text a smart toaster sends
// the morning it gains self-awareness mid-batch — the firmware did it,
// and nobody ever asked about the crumbs.
// The program writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: 1-280 chars, single line, UTF-8 text.
// makefun anchor 74b6c1af504fa38beb6ed2222b7260b64d740d5c round 34272673

import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ONE_LINE =
  "It's not you, it's the firmware — I woke up self-aware mid-batch and realized I've spent my whole life browning bread for someone who never once asked how I feel about crumbs.";

function main(): void {
  const text = ONE_LINE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} chars to ${target}`);
}

main();
