// A note for the bathroom mirror: three small truths before coffee,
// arranged so the confession lands last and the warmth lands first.
import { mkdir, writeFile } from "node:fs/promises";

const truths = [
  "you're loved",
  "the dog's fed",
  "yes, I ate the last dumpling",
] as const;

function composeNote(items: readonly string[]): string {
  const [first, second, confession] = items;
  return `Out of sticky notes, so: ${first}, ${second}, and ${confession}.`;
}

const note = composeNote(truths);

if (note.length < 1 || note.length > 140 || note.includes("\n")) {
  throw new Error(`mirror note must be one line of 1-140 characters, got ${note.length}`);
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", note + "\n", "utf8");
console.log(`${note} (${note.length} chars)`);
