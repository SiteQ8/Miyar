// Run before publishing: the built files are current and the texts keep the writing rules. --links also visits every link.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from './build.mjs';
import { root, textFiles, DASHES, VOWELS, RETIRED } from '../test/helpers.mjs';

const { files } = build({ write: false });
let bad = 0;
for (const [p, content] of Object.entries(files)) {
  let disk = '';
  try { disk = readFileSync(join(root, p), 'utf8'); } catch (e) {}
  if (disk !== content) { console.error(`stale: ${p}`); bad++; }
}
for (const f of textFiles().filter((x) => x !== join('test', 'helpers.mjs'))) {
  const s = readFileSync(join(root, f), 'utf8');
  if (DASHES.test(s)) { console.error(`long dash in ${f}`); bad++; }
  if (VOWELS.test(s)) { console.error(`vowel sign in ${f}`); bad++; }
  for (const w of RETIRED) if (s.includes(w)) { console.error(`"${w.trim()}" in ${f}`); bad++; }
}
if (process.argv.includes('--links')) {
  const urls = new Set();
  for (const f of textFiles()) for (const m of readFileSync(join(root, f), 'utf8').matchAll(/https?:\/\/[^\s"')<>\]]+/g)) urls.add(m[0].replace(/[.,]$/, ''));
  for (const u of urls) {
    try { const r = await fetch(u, { method: 'HEAD', redirect: 'follow' }); if (r.status >= 400) { console.error(`link ${r.status}: ${u}`); bad++; } }
    catch (e) { console.error(`link unreachable: ${u}`); bad++; }
  }
}
if (bad) { console.error(`preflight failed with ${bad} problem(s)`); process.exit(1); }
console.log('preflight clean');
