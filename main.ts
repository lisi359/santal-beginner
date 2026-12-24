// Santal 33 at the Kitchen Table: a beginner recipe, at most 1000
// characters, grams for a 100 gram batch, judged on buildable
// proportions, beginner-friendly steps and the safety warning.
// Fifteen grams of concentrate in 85 g of alcohol is a forgiving
// strength for a first blend: strong enough to read as dry
// sandalwood and leather, weak enough that a heavy hand with the
// cardamom will not ruin the bottle. The nine weights sum to
// exactly 100 g, alcohol included; text is 815/1000 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const CAP = 1000;
const lines = [
  "Beginner Santal 33-inspired perfume, 100 g batch. Weigh into a clean glass bottle: sandalwood oil 4.5 g, ambrox 2.7 g, cedarwood 1.7 g, iris accord 1.8 g, papyrus accord 1.4 g, violet accord 1.2 g, cardamom oil 0.9 g, leather accord 0.8 g, then perfumer's alcohol 85.0 g.",
  "1) Add the thick sandalwood and ambrox first; stand the bottle in warm water 5 minutes so they pour. Add the rest, cap, and shake 1 minute.",
  "2) Label it with the date. Macerate 14 days in a cool dark cupboard, shaking once a day; cure 2 more days untouched. It smells sharp in week one and like dry wood and soft leather by week three.",
  "Patch-test warning: dab one drop inside the elbow and wait 24 hours before wearing; stop if it itches or reddens, and follow each supplier's usage limits. Flammable — keep away from flames, eyes and children.",
];
const text = lines.join("\n");

function validate(entry: string): void {
  const n = [...entry].length;
  if (n < 1 || n > CAP) throw new Error(`need 1-${CAP} chars, got ${n}`);
  for (const note of ["sandalwood", "cardamom", "iris", "violet", "ambrox", "leather", "papyrus", "cedar"]) {
    if (!entry.toLowerCase().includes(note)) throw new Error(`missing note: ${note}`);
  }
  if (!/patch-test/i.test(entry)) throw new Error("missing patch-test warning");
  if (!/14 days/.test(entry)) throw new Error("missing maceration time");
  const grams = [...entry.matchAll(/(\d+\.\d+) g/g)].map((m) => Number(m[1]));
  const total = grams.reduce((a, b) => a + b, 0);
  if (Math.abs(total - 100) > 0.001) {
    throw new Error(`batch must total 100 g, got ${total}`);
  }
}

validate(text);
let dest = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(dest, text, "utf8");
} catch {
  dest = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, text, "utf8");
}
console.log(`santal beginner recipe (${[...text].length}/${CAP} chars) -> ${dest}`);
