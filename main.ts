// make.fun u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c entry
// (Node 22, standard library only).
// The line is line.txt beside this file: one sentence, the funniest excuse
// for arriving late to a meeting — a smart home that locks its owner in
// until he admits the thermostat was right.
// The program copies it to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic, no network: it writes the same bytes on every run.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./line.txt', import.meta.url), join(outDir, 'entry.txt'));
