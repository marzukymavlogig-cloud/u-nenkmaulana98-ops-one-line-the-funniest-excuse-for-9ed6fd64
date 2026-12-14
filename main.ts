// One Line: The Funniest Excuse for Being Late
// The joke, in one deadpan line: the speaker was not delayed by a
// stranger's breakdown — he was an unpaid accomplice in his own theft.
// Specific (ten minutes, push-start), absurd, and the status change
// lands in the last four words: "while he was stealing it."

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — I spent ten minutes helping a stranger push-start my own car while he was stealing it.";

// Gate guard: the entry must stay one line inside 1–200 characters.
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line out of gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
