import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PHONES } from '../src/phones.js';
import { REPAIR, SOURCES, TOOLS } from '../src/repair-steps.js';
import { s26 } from '../src/inside-s26.js';

/** Per toestel: het binnenwerk en het bestand waarin de onderdelen een naam hebben. */
const INSIDE = { s26: [s26, 'inside-s26.js'] };
/** Namen in `const S = { … }`: elke `naam:` waar een vorm achter staat. */
const names = (file) => {
  const src = readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8'), body = src.slice(src.indexOf('const S = {'), src.indexOf('\n};'));
  return new Set([...body.matchAll(/(\w+): (?:shape|box|flex|fork|eightSided)\(/g)].map((m) => m[1]));
};

for (const [id, steps] of Object.entries(REPAIR)) {
  test(`stappen van ${id} zijn volledig en passen op het scherm`, () => {
    assert.ok(PHONES.some((p) => p.id === id), 'onbekend toestel');
    assert.equal(new Set(steps.map((s) => s.id)).size, steps.length, 'dubbele stap');
    for (const s of steps) {
      assert.ok(s.title && s.title.length <= 28, `${s.id}: titel`);
      assert.ok(s.text && s.text.length <= 90, `${s.id}: tekst is ${s.text?.length} tekens`);
      assert.ok(TOOLS.includes(s.tool), `${s.id}: gereedschap`);
      assert.ok(s.parts.length, `${s.id}: geen onderdeel`);
      assert.ok(s.source.length && s.source.every((q) => q === 'tekening' || SOURCES[q]), `${s.id}: bron`);
    }
  });

  test(`stappen van ${id} kloppen met de tekening`, () => {
    assert.ok(INSIDE[id], 'zet het binnenwerk van dit toestel in INSIDE');
    const [model, file] = INSIDE[id], real = model.screws.flatMap((q, n) => (q[3] ? [`screw-${n}`] : [])), known = new Set([...names(file), ...real, 'cables']);
    const parts = steps.flatMap((s) => s.parts), holes = steps.flatMap((s) => s.holes ?? []);
    for (const s of steps) if (s.drawn !== false) for (const q of s.parts) assert.ok(known.has(q), `${s.id}: ${q} is niet getekend`);
    assert.equal(new Set(parts).size, parts.length, 'een onderdeel komt twee keer los');
    assert.equal(parts.filter((q) => q.startsWith('screw-')).length, real.length, 'er blijft een schroefje zitten');
    assert.equal(new Set(holes).size, holes.length, 'een gaatje hoort bij twee stappen');
    for (const n of holes) assert.equal(model.screws[n]?.[3], 0, `gaatje ${n} bestaat niet of er zit een schroefje in`);
  });
}
