// the-friday-afternoon-alibi entry (Node 22, standard library only).
// Writes one fixed, original one-line excuse to /output/entry.txt.
// Deterministic: the same bytes on every run. No network, no model call,
// no randomness, no clock, no environment input beyond MAKEFUN_OUTPUT_DIR.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "I deleted Friday's backup, but the error log is timestamped 4:59 PM, so this is officially Monday's problem now.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
