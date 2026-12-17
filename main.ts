import { mkdirSync, writeFileSync } from "node:fs";

const steps = [
  "1. Kill heat, lid on 5 minutes. Spoon only pale top rice into a warm bowl, stopping above the scorched layer—never scrape.",
  "2. Cover with a damp towel 3 minutes to draw out smoke without wetting grains.",
  "3. Fluff gently with a fork, pinch of salt, serve at once.",
];

const text = steps.join("\n") + "\n";
if (steps.length !== 3) throw new Error("entry must have exactly three steps");
steps.forEach((step, i) => {
  if (!step.startsWith(`${i + 1}. `) || step.trim().length < 10) {
    throw new Error(`step ${i + 1} is malformed`);
  }
});
if ([...text].length < 1 || [...text].length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${[...text].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(text.trimEnd());
