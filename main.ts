// One Line Only: Your Cat's Honest Review of You
// Writes a single original line — the honest review a cat would give its human —
// to /output/entry.txt. No dependencies, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Food: late. Doors: shut. Laptop: mine. 3am zoomies: five stars — the human screams in surround sound.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
