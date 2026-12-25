import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PHONES } from '../src/phones.js';
import { REPAIR, SOURCES, TOOLS } from '../src/repair-steps.js';
import { s26 } from '../src/inside-s26.js';

/** Per toestel: het binnenwerk. */
const INSIDE = { s26 };

for (const [id, steps] of Object.entries(REPAIR)) {
  test(`stappen van ${id} zijn volledig en passen op het scherm`, () => {
    assert.ok(PHONES.some((p) => p.id === id), 'onbekend toestel');
    assert.equal(new Set(steps.map((s) => s.id)).size, steps.length, 'dubbele stap');
    for (const s of steps) {
      assert.ok(s.title && s.title.length <= 28, `${s.id}: titel`);
      assert.ok(s.text && s.text.length <= 90, `${s.id}: tekst is ${s.text?.length} tekens`);
      assert.ok(!s.tool || TOOLS.includes(s.tool), `${s.id}: gereedschap`);
      assert.ok(s.parts.length, `${s.id}: geen onderdeel`);
      assert.ok(s.source.length && s.source.every((q) => q === 'tekening' || SOURCES[q]), `${s.id}: bron`);
    }
  });

  test(`met de stappen van ${id} komt alles los, in een volgorde die kan`, () => {
    const model = INSIDE[id]; assert.ok(model, 'zet het binnenwerk van dit toestel in INSIDE');
    const { parts } = model.loose, bolts = (q) => (q.screws ?? []).map((n) => `screw-${[n].flat()[0]}`), out = new Set();
    for (const s of steps) {
      const main = s.parts.filter((n) => parts[n]); assert.ok(main.length, `${s.id}: geen onderdeel`);
      for (const n of main) for (const q of parts[n].needs ?? []) assert.ok(out.has(q) || s.parts.includes(q), `${s.id}: ${q} zit er nog op`);
      assert.deepEqual(s.parts.filter((n) => !parts[n]).sort(), main.flatMap((n) => bolts(parts[n])).sort(), `${s.id}: schroefjes`);
      for (const n of s.parts) { assert.ok(!out.has(n), `${n} komt twee keer los`); out.add(n); }
    }
    assert.deepEqual(Object.keys(parts).filter((n) => !out.has(n)), [], 'er blijft iets zitten');
    model.screws.forEach((q, n) => q[3] && assert.ok(out.has(`screw-${n}`), `schroefje ${n} blijft zitten`));
  });
}
