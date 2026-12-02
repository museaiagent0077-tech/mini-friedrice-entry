// The Seriously Upgraded Fried Rice Recipe — make.fun Mini entry.
// Writes one complete fried rice recipe to output/entry.txt.
// Gate: UTF-8 text, 1-1000 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "CRISPY SHALLOT & BROWN-BUTTER FRIED RICE — 2 cups day-old jasmine rice; sauce: 2 tbsp soy, 1 tbsp kecap manis, 1 tbsp oyster, 1 tsp dark soy, 1 tsp sesame oil, 1/2 tsp sugar, 1 tsp chilli crisp; 150g chicken thigh, diced; 2 eggs; 1 cup veg (peas, carrot, corn); aromatics: 4 garlic cloves, 1 red chilli, 3 spring onions, 2 tbsp crispy shallots. 1) Whisk sauce. 2) Wok screaming hot, 1 tbsp oil, chicken 3 min until browned, set aside. 3) Melt 1 tbsp butter until nutty, scramble eggs 30 sec, set aside. 4) Oil, garlic+chilli 20 sec, veg 1 min, rice 2 min, press flat to char. 5) Sauce around the wok edge, toss 1 min, chicken+egg back, spring onions + shallots, 30 sec. Variations: prawns + lime instead of chicken; veggie with smoked tofu + mushrooms. Tips: cold day-old rice only; wok must smoke before oil; spread rice thin so it fries, never steams.";

const MAX_CHARS = 1000;

function main(): void {
  if (!ENTRY || !ENTRY.trim()) {
    throw new Error("entry is empty or only whitespace");
  }
  if (ENTRY.length > MAX_CHARS) {
    throw new Error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`);
  }
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    join(dirname(fileURLToPath(import.meta.url)), "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
