import { mkdirSync, writeFileSync } from "node:fs";

// A funny name for a band made of robots, plus a few words on its hit
// song: The Low Battery Boys, whose chart-topper died halfway through
// the chorus — exactly what a low-battery band would do.
const ENTRY =
  "The Low Battery Boys, whose hit single 'Please Plug Me In' reached number one, then died halfway through the chorus.";

// Gate: 1 to 200 characters, not only whitespace, and a single line.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-200`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
