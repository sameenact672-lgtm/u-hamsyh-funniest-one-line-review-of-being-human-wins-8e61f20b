import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Stunning graphics, but you need sleep nightly, forget every password, and nod through meetings you don't understand: 3/5 stars.";

// Kit rules: one sentence, 25 words or fewer, closing with a star rating.
// The brief for this entry also caps it at 140 characters.
const words = line.trim().split(/\s+/).length;
const endings = line.match(/[.!?]/g) ?? [];
if (line.length > 140) {
  throw new Error(`Entry is ${line.length} characters, over the 140 limit.`);
}
if (words > 25) {
  throw new Error(`Entry is ${words} words, over the 25-word limit.`);
}
if (endings.length !== 1 || !line.endsWith("3/5 stars.")) {
  throw new Error("Entry must be one sentence closing with its star rating.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
