// Vibe Check entry: one funny, specific line naming the vibe
// my codebase gives off, written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "My codebase is a shared fridge: every fix is a sticky note stuck to utils_final2.ts, nobody owns the leftovers, and peeling one off breaks checkout — always on a Friday.";

const outputPath = "/output/entry.txt";

// The gate accepts 1 to 199 characters, not only white space.
const length = [...entry].length;
if (length < 1 || length > 199 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-199 non-blank characters, got ${length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");
