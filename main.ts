// Sell Sunscreen to a Vampire — a make.fun one-liner entry (Node 22, stdlib only).
// Writes the single entry line to /output/entry.txt. Deterministic: the same
// bytes on every run, no network, no clock, no randomness.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE = "Vampire, 600 years immortal and you've never seen a sunrise — SPF 100 sunscreen: all of the morning, none of the cremation.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// Keep `here` referenced so the script-dir resolution stays explicit: the
// entry ships beside this file and never depends on the caller's cwd.
void here;
