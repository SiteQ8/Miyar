import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const read = (p) => JSON.parse(readFileSync(join(root, p), 'utf8'));
export const ARABIC = /[\u0600-\u06FF]/;
// Decimal references such as 4.0.1 or 5.7.1.3 are numbers, not sentence punctuation.
const stripVersions = (s) => s.replace(/\d+(?:\.\d+)+/g, '');
export const sentencePeriods = (s) => (stripVersions(s).match(/\./g) || []).length;
// Arabic says two minutes in one word
export const digits = (s) => (s.replace(/دقيقتين|دقيقتان/g, '2').match(/\d+/g) || []).sort();
const latinTokens = (s) => stripVersions(s).match(/[A-Za-z][A-Za-z0-9/&+-]*/g) || [];

// Marks that are wrong anywhere in the Arabic: a semicolon, Latin punctuation, a comma that is not against its word, a vowel sign.
function arabicMarks(ar, where) {
  assert.ok(!/\u061b/.test(ar), `${where}: no semicolon`);
  assert.ok(!/[,;:]/.test(ar), `${where}: no Latin punctuation`);
  assert.ok(!/\s\u060c|\u060c(?!\s)|\u060c\s\s/.test(ar), `${where}: a comma sits against its word with one space after it`);
  assert.ok(!/[\u064b-\u0652\u0670]/.test(ar), `${where}: no vowel signs`);
  for (const tok of latinTokens(ar)) assert.match(tok, /^[A-Z0-9]/, `${where}: stray lowercase Latin word "${tok}"`);
}
// An Arabic sentence has one period, at its end.
export function arabicSentence(ar, where) {
  assert.ok(ARABIC.test(ar), `${where}: Arabic text expected`);
  assert.ok(ar.trim().endsWith('.'), `${where}: must end with a period`);
  assert.equal(sentencePeriods(ar), 1, `${where}: a period may only close the sentence`);
  arabicMarks(ar, where);
}
// An Arabic label carries no period. Acronyms that are the same in both languages pass through.
export function arabicLabel(ar, where, en) {
  if (en !== undefined && ar === en && !ARABIC.test(ar)) return;
  assert.ok(ARABIC.test(ar), `${where}: Arabic text expected`);
  assert.equal(sentencePeriods(ar), 0, `${where}: a label carries no period`);
  arabicMarks(ar, where);
}
export function pair(en, ar, where) {
  assert.ok(en && ar, `${where}: both languages required`);
  assert.ok(!ARABIC.test(en), `${where}: English text contains Arabic`);
  assert.deepEqual(digits(ar), digits(en), `${where}: every number must survive translation`);
}
export const DASHES = /[\u2012\u2013\u2014\u2015]/;
export const VOWELS = /[\u0621-\u064a][\u064b-\u0652\u0670]/;
// Wordings that read as translated or do not belong in these texts.
export const RETIRED = [
  'مفتوح المصدر', 'مفتوحة المصدر', ' بشكل ', ' يتم ', ' تتم ', ' كافة ', 'بيانات الاعتماد', 'الجدار الناري',
  'الأطراف الثالثة', 'لوحة القيادة', 'الوقت الفعلي', 'الأنماط', 'النافي للجهالة', 'أصحاب المصلحة',
];

const TEXT = new Set(['.js', '.mjs', '.json', '.md', '.html', '.css', '.txt', '.xml', '.svg', '.yml', '']);
export function textFiles(dir = root) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (['node_modules', 'source', 'media'].includes(name) || (name.endsWith('-lock.json') && name !== 'package-lock.json')) continue;
    if (name.startsWith('.') && statSync(join(dir, name)).isDirectory()) continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...textFiles(p));
    else if (TEXT.has(extname(name)) || ['LICENSE', 'CNAME', '.gitignore', '.nojekyll'].includes(name)) out.push(relative(root, p));
  }
  return out;
}
