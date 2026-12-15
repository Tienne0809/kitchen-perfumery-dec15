// Kitchen Perfumery: inspired-by La Vie Est Belle DIY recipe (<=1000 chars).
// Deterministic, no dependencies: writes the entry to /output/entry.txt.
// Revised after squeeze audit (see AUDIT.md): named the sweet fruity-floral
// character up front for subject fit, and added label-and-date to the
// maceration step so a first-timer can track the 14 days. Safety stays last.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Kitchen Perfumery: Inspired-by La Vie Est Belle (original DIY, not the proprietary formula)",
  "A sweet fruity-floral blend. Makes 30.00g; weigh on a kitchen scale (tenth-gram steps).",
  "Top: blackcurrant fragrance oil 0.40g, pear fragrance oil 0.60g",
  "Heart: iris fragrance oil 0.80g, jasmine fragrance oil 0.60g, orange blossom fragrance oil 0.40g",
  "Base: praline fragrance oil 1.00g, vanilla fragrance oil 0.80g, patchouli essential oil 0.40g, tonka bean fragrance oil 0.60g",
  "Carrier: perfumer's alcohol 24.40g. Total: 30.00g",
  "1. Tare a clean glass bottle on the scale; weigh in base oils, then heart, then top, taring between each.",
  "2. Swirl 30 seconds. Add alcohol slowly, cap, shake gently 1 minute.",
  "3. Label and date the bottle. Macerate 14 days in a dark cupboard, shaking briefly daily; rest 2 days, decant to a spray bottle.",
  "Safety: Patch-test a drop on your inner elbow and wait 24 hours before wearing; do not use if irritation occurs.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);
