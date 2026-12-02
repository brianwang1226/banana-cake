// One Pound, One Perfect Banana Cake — make.fun entry ($2).
// Entry text is exactly 640 characters, one line, no trailing newline.
// One pound each of flour, butter, sugar, eggs and very ripe bananas;
// every amount in grams, steps with times and temperatures,
// two variations and three fail-proof tips.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One-Pound Banana Cake. 454 g plain flour, 454 g soft butter, 454 g caster sugar, 9 large eggs (454 g), 454 g very ripe bananas (about 4, skins nearly black). Cream butter and sugar 4 minutes until pale. Beat in eggs one at a time. Mash bananas with a fork, stir in. Fold flour in two batches; stop when it disappears. Bake in a lined 900 g loaf tin at 180 C for 55-60 minutes, until a skewer is clean. Cool 10 minutes in the tin. Variations: fold in 100 g dark chocolate chips; or swap 100 g flour for cocoa with cinnamon. Tips: black-spotted bananas only; never overmix or the crumb turns tough; if the top browns early, tent it with foil.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
