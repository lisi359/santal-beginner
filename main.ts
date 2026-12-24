// Santal 33 at the kitchen table, beginner batch.
// One 100 g bottle, weighed start to finish: every material, the alcohol,
// the steps, the maturation wait and the patch-test warning, all inside
// the 1000-character entry. Validated here (100 g total, every material
// named with its weight, maturation and patch-test present) before writing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// Gram weights for the full 100 g batch, alcohol included.
const BATCH: Record<string, number> = {
  sandalwood: 5.8,
  ambrox: 3.2,
  cedar: 2.5,
  iris: 1.6,
  cardamom: 1.4,
  violet: 1.2,
  leather: 1.3,
  papyrus: 1.0,
  alcohol: 82.0,
};

const ENTRY = `Beginner Santal 33 inspired perfume, one 100 g batch.
You need a 0.1 g scale, a clean glass bottle and patience.
Weigh in this order: perfumer's alcohol 82.0 g, sandalwood 5.8 g,
ambrox 3.2 g, cedar 2.5 g, iris 1.6 g, cardamom 1.4 g, violet 1.2 g,
leather 1.3 g, papyrus 1.0 g. That is exactly 100.0 g total, about
18% fragrance strength. Add the oils to the alcohol, not the other
way round, swirling after each one so nothing sits in a blob.
Cap, label with today's date, and mature 14-21 days in a dark
cupboard; shake gently every day or two. It smells sharp and thin
at first, then the sandalwood turns creamy and the cardamom sparkle
settles into the leather and papyrus. Spray into a small atomiser
only after maturing, and rest it 48 hours more before judging.
Warning: patch-test before wearing - one dab on the inner elbow,
wait 48 hours, stop if it itches or reddens. Keep away from eyes,
flames and children. A home experiment, not the original perfume.`;

function validate(text: string): void {
  const total = Object.values(BATCH).reduce((sum, g) => sum + g, 0);
  if (Math.abs(total - 100) > 1e-9) throw new Error(`batch sums to ${total} g, not 100 g`);
  if (text.length > 1000) throw new Error(`entry is ${text.length} chars, over the 1000 limit`);
  const lower = text.toLowerCase();
  for (const [name, grams] of Object.entries(BATCH)) {
    if (!lower.includes(name)) throw new Error(`entry never mentions ${name}`);
    if (!text.includes(grams.toFixed(1))) throw new Error(`entry lacks the ${name} weight`);
  }
  for (const phrase of ["100.0 g", "mature 14-21 days", "patch-test", "48 hours"]) {
    if (!text.includes(phrase)) throw new Error(`entry is missing: ${phrase}`);
  }
}

try {
  validate(ENTRY);
} catch (error) {
  console.error(`santal-beginner: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}

let destination = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(destination, ENTRY + "\n");
} catch {
  destination = join(here, "output", "entry.txt");
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, ENTRY + "\n");
}
console.log(`santal-beginner: ${ENTRY.length} chars, batch 100.0 g -> ${destination}`);
