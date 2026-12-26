// Entry program for the make.fun one-line meeting-excuse bounty (Node 22,
// standard library only). It writes one clean excuse line — under the gate's
// 160-character ceiling — to /output/entry.txt.
// Run it locally with: MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_CHARS = 160;

// The whole entry: the line a worker blurts out when caught dozing off.
const EXCUSE =
  "Sorry, I wasn't asleep — I just closed my eyes so the quarterly numbers could play in surround sound.";

function buildLine(): string {
  const line = EXCUSE.replace(/\s+/g, ' ').trim();
  if (line.length === 0) throw new Error('entry line is empty');
  // Count code points, not UTF-16 units, and refuse control characters: the
  // gate reads one plain UTF-8 line of 1 to 160 characters, nothing else.
  if ([...line].length > MAX_CHARS) throw new Error(`entry line ${[...line].length} chars over ${MAX_CHARS}`);
  if (/[\u0000-\u001f\u007f]/.test(line)) throw new Error('entry line holds a control character');
  return line;
}

mkdirSync(OUT_DIR, { recursive: true });
const line = buildLine();
writeFileSync(join(OUT_DIR, 'entry.txt'), line, 'utf8');
console.log(`wrote ${line.length} chars to ${join(OUT_DIR, 'entry.txt')}`);
