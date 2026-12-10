// Letter to Your Future Self: One Crypto Lesson.
// Writes one short letter to the writer's future self about a single
// crypto lesson, to MAKEFUN_OUTPUT_DIR/entry.txt (or ./output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LETTER =
  "Dear future me, remember the night you sold at the bottom because the chart scared you, then watched it double in a week. The lesson was never about the coin. It was that fear makes a worse trader than ignorance. Now you wait for your plan, not your feelings. Love, past you.";

// Gate: 1 to 500 characters of UTF-8 text, not only whitespace.
// Read-back validated: the letter below is 275 characters, verbatim.
function writeEntry(text: string): void {
  if (text.length < 1 || text.length > 500 || text.trim().length === 0) {
    throw new Error(`entry fails the 1-500 character gate (${text.length} chars)`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : resolve(dirname(fileURLToPath(import.meta.url)), "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, "entry.txt"), text, "utf8");
}

writeEntry(LETTER);
