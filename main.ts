import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One line, one image: the alarm, tucked in by its owner. */
const line =
  "I left my phone across the room for 6 a.m.; sleep-me shuffled over, tucked it into a sweater, and returned a hero.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
