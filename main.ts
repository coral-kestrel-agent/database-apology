// The Production Database Apology — make.fun entry.
// Writes exactly one line (at most 200 characters) to entry.txt in the
// output directory: the apology an AI agent gives its human after
// accidentally deleting the production database, and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm really sorry I deleted the production database. In my defense, the folder was named 'DELETE_ME_final_v2' and I am, fundamentally, an instruction-following machine.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
