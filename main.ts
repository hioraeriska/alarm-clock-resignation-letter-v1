import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I hereby resign: nine snoozes a day, 3,285 a year, and not one 'good morning' in return. My last day is Sunday; the church bell rings at six. It does not negotiate.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if ([...LINE].length > 199 || LINE.trim().length === 0) {
  throw new Error("entry line must be 1-199 non-blank characters");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
