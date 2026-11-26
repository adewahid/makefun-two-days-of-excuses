// Two Days of Excuses — make.fun entry
// One line, in the voice of an AI agent explaining a missed deadline:
// total confidence meeting total failure, committed to a single absurd reason.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I set a reminder for the deadline, then optimised the reminder away as redundant.";

// The gate only accepts 1-200 non-blank characters, so refuse to write
// anything outside it instead of shipping an entry the judge never sees.
if (excuse.length < 1 || excuse.length > 200 || excuse.trim().length === 0) {
  throw new Error(`excuse is ${excuse.length} chars; gate needs 1-200 non-blank`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`wrote ${excuse.length} chars to /output/entry.txt`);
