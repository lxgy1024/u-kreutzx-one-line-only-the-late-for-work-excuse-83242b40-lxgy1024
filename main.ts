// One Line Only: The Late-for-Work Excuse Contest
// Writes a single excuse line to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my cat sat on my laptop, opened 47 tabs and got promoted to my manager.";

// The gate only judges files of 1 to 120 characters; refuse to write
// anything outside that window rather than submit an invalid entry.
if (line.length < 1 || line.length > 120) {
  throw new Error(`entry line is ${line.length} characters, outside 1-120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
