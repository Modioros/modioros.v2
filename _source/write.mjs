// Writes the site's files to the folder given as the first argument (default: ./out).
// The second argument is the address the site will live at (default: https://modioros.com/).
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { build } from './site.mjs';

const out = process.argv[2] || 'out';
const files = build(process.argv[3]);
let total = 0;
for (const [path, text] of Object.entries(files)) {
  const to = join(out, path);
  mkdirSync(dirname(to), { recursive: true });
  writeFileSync(to, text);
  total += Buffer.byteLength(text);
  console.log(createHash('sha256').update(text).digest('hex').slice(0, 32), String(Buffer.byteLength(text)).padStart(6), path);
}
console.log(Object.keys(files).length, 'files,', Math.round(total / 1024), 'KB');
