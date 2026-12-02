import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const line =
  "Vampire, this sunscreen turns your therapist's 'get some sun' from a death threat into advice you can survive.";

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
