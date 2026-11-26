import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole internet in one word: everyone is subscribed to everything
// and hunting for the exit that the page hides in 6pt grey text.
const entry = "Unsubscribe";

// Gate (competition.yaml): UTF-8 text of 1 to 30 characters, not only
// white space. Count code points so "characters" means characters.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 30) {
  throw new Error(`entry must be 1 to 30 characters, got ${charCount}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
// Judge criterion 1: a single word, so any white space anywhere loses.
if (/\s/.test(entry)) {
  throw new Error("entry must be a single word with no white space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
