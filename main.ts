// Gold or Bitcoin: One Line, One Year Out
// One line of plain text: a year from today, will gold or Bitcoin be the
// better store of value, and why? Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Gold: central banks buy ~1,000 tonnes and it holds in a panic while Bitcoin falls with stocks — boring beats brilliant when fear hits.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
