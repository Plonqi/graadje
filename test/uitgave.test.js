// Alles in uitgave/ staat na een push meteen online, dus het moet bij elkaar horen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';

const at = (file) => new URL(`../uitgave/${file}`, import.meta.url), read = (file) => readFileSync(at(file));

test('versie.json, de APK en de controlegetallen horen bij elkaar', () => {
  const lines = read('controle.txt').toString().trim().split('\n').map((l) => l.split('  '));
  assert.deepEqual(lines.map(([, file]) => file), ['versie.json', 'Graadje.apk']);
  for (const [sum, file] of lines) assert.equal(createHash('sha256').update(read(file)).digest('hex'), sum, `${file} is veranderd: draai tools/uitgave.sh`);
  assert.deepEqual(readdirSync(at('.')).filter((f) => f.endsWith('.apk')), ['Graadje.apk']);
});

test('versie.json is te lezen voor de app', () => {
  const v = JSON.parse(read('versie.json'));
  assert.match(v.versie, /^\d{1,6}(\.\d{1,6}){1,2}$/);
  assert.ok(Number.isInteger(v.code) && v.code > 0);
  assert.ok(v.nieuw.length > 0 && v.nieuw.every((line) => typeof line === 'string' && line.trim()));
  assert.ok(v.nieuw.map((line) => `- ${line}`).join('\n').length <= 400, 'de app laat hooguit 400 tekens zien');
  if (v.new) { // de Engelse tekst, vanaf 2.14
    assert.equal(v.new.length, v.nieuw.length); assert.ok(v.new.every((line) => typeof line === 'string' && line.trim()));
    assert.ok(v.new.map((line) => `- ${line}`).join('\n').length <= 400, 'ook in het Engels hooguit 400 tekens');
  }
  const app = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));
  assert.equal(app.version.replace(/\.0$/, ''), v.versie);
  const web = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
  for (const text of [v.versie, ...v.nieuw, ...(v.new ?? [])]) assert.ok(web.includes(JSON.stringify(text)), 'draai npm run build: de app laat nog de oude tekst zien');
});
