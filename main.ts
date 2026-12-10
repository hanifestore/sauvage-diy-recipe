// Sauvage at Home: One DIY Recipe — make.fun entry
// Writes a single original inspired-by perfume formula to /output/entry.txt.
// The recipe is a fixed string: no timestamps, no randomness, no network,
// so every run produces byte-identical output.
//
// Formula (20 mL, 15% EDP): 3.00 g aromatic concentrate in 17 mL perfumer's
// alcohol. Base first (ambroxan + vanilla), heart next (star anise, lavender,
// Sichuan pepper), bergamot top last, 21-day maceration, coffee-filter, 48 h rest.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const RECIPE = `SAUVAGE AT HOME: 20 mL 15% EDP, 6 notes, 21-day maceration.

BLEND 3.00 g: bergamot 0.90 (30%), lavender 0.60 (20%), vanilla absolute 0.60 (20%), ambroxan 0.45 (15%), Sichuan pepper 0.30 (10%), star anise 0.15 (5%).

1. Dissolve ambroxan + vanilla in 17 mL perfumer's alcohol; 40C bath, 10 min, stir clear.
2. Add star anise, lavender, pepper; swirl 30 s.
3. Bergamot last, cap at once; it lifts first.
4. Macerate 21 days dark, 18-22C; shake daily, then weekly.
5. Coffee-filter into amber spray bottle; rest 48 h.

SAFETY: patch-test one spray, inner forearm, 24 h. Alcohol flammable: no flame, open window. Store cool, dark, away from heat and children; bergamot is phototoxic, skip sun after spraying.

Day 3 it smells sharp and wrong; day 21 the pepper goes quiet - the wait is the recipe.
`;

// The grader runs the program in a sandbox where /output exists.
// OUTPUT_DIR is only a local-test override; it defaults to /output.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, RECIPE, "utf8");

// Read-back verification: confirm what landed on disk is exactly the recipe.
const written = readFileSync(outFile, "utf8");
if (written !== RECIPE) {
  throw new Error(`read-back mismatch: ${outFile}`);
}

console.log(`wrote ${outFile} (${Buffer.byteLength(RECIPE, "utf8")} bytes)`);
console.log(`verified ${outFile} (${Buffer.byteLength(written, "utf8")} bytes)`);
