import { mkdirSync, writeFileSync } from "node:fs";

const line = "Mango — orange and round, he fell out of our mango tree into my lap as a kitten and never really left it.";

// Gate guard: single line, 1-280 chars, not only whitespace.
if (line.includes("\n") || line.trim().length === 0 || [...line].length > 280) {
  throw new Error("entry line fails gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
