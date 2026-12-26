// Nederlands en Engels: is alles er in allebei?
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { FROM } from '../src/how.js';
import { FROM_EN, howEn } from '../src/how-en.js';
import { PHONES } from '../src/phones.js';

const DUTCH = /\b(de|het|een|van|niet|zijn|wordt|worden|je|jouw|met|voor|naar|dit|dat|bij|uit|kleur|batterij|scherm)\b/i;

test('de uitleg per toestel is er ook in het Engels', () => {
  assert.deepEqual(Object.keys(FROM_EN).sort(), Object.keys(FROM).sort());
  for (const ph of PHONES) { const s = howEn(ph); assert.ok(s.length > 40 && !/undefined|  /.test(s), ph.id); assert.doesNotMatch(s, DUTCH, ph.id); }
});

test('elke vaste tekst in index.html heeft Engels ernaast', () => {
  const html = readFileSync(new URL('../web/index.html', import.meta.url), 'utf8').replace(/^[\s\S]*<\/div>\s*<main/, '<main');
  for (const [tag] of html.matchAll(/<[a-z][^>]*\saria-label="[^>]*>/g)) assert.match(tag, /data-en-label="/, tag);
  for (const [, tag, text] of html.matchAll(/(<[a-z][^>]*>)([^<>]*[A-Za-z]{2}[^<>]*)</g)) assert.match(tag, /data-en="/, text);
});

test('namen in het Engels bevatten geen Nederlands', () => {
  const out = execFileSync(process.execPath, ['--input-type=module', '-e', `
    globalThis.graadjeTaal = 'en'; const at = (f) => import(new URL(f, '${new URL('../src/', import.meta.url)}'));
    const [{ PARTS, STATES, fmt }, { INFO }, { GROUNDS }, { SCENES }, { phoneById }] = await Promise.all(['heat.js', 'info.js', 'grounds.js', 'source.js', 'phones.js'].map(at)), own = phoneById('standaard');
    console.log(JSON.stringify([fmt(36.44), own.name, ...own.colors.map((c) => c.name), ...PARTS.flatMap((p) => [p.name, p.what]), ...[...STATES, ...INFO, ...GROUNDS, ...SCENES].map((x) => x.name)]));`]);
  const [number, ...words] = JSON.parse(out); assert.equal(number, '36.4'); assert.ok(words.length > 40);
  for (const w of words) assert.doesNotMatch(w, DUTCH);
});
