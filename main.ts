// one-liner-moon-restaurant: a one-sentence restaurant review of the Moon,
// from someone who has just eaten there. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one well-built sentence — room, service, dishes, bill —
// with the turn placed where it lands, in a real critic's voice.
const LINE =
  "The Moon's only restaurant serves a freeze-dried tasting menu in zero gravity, the sommelier floats the wine to your table, and the bill — $250,000 before tip — is the only thing with any gravity at all.";

// The gate: 1 to 240 characters, a single sentence, nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 240 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry must be one sentence of 1-240 characters, got ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
