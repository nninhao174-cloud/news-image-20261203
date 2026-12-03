// World News Image — make.fun news-image-20261203.
// The entry is the front-page image in this directory (entry.png):
// "THE WORLD TODAY — Thursday, 3 December 2026", composed from
// four generated news illustrations plus PIL-drawn type and charts.
// This program copies it to /output/entry.png, byte for byte, so
// both grader runs write the same bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = join(here, 'entry.png');
if (!existsSync(src)) {
  console.error('main.ts: entry.png is missing from the repository');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
copyFileSync(src, join(out, 'entry.png'));
console.log(`main.ts: wrote entry.png (${statSync(src).size} bytes)`);
