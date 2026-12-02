// Sell Sunscreen to a Vampire — one line that sells sunscreen to a vampire.
// The program writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

function entry(): string {
  return "Tired of bursting into flames before brunch? SPF 5000: dermatologist-tested on the undead, zero garlic, full daylight — and it smells like victory, not sunscreen.";
}

function main(): void {
  const outputDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const text = entry();
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

main();
