import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By March 2027, my landlord raises the rent 40% and says, 'Don't worry, the economy is just correcting itself.'";

// The gate only accepts 1–140 characters: fail loudly here instead of
// submitting an entry the scorer would refuse.
const length = [...line].length;
if (length < 1 || length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
