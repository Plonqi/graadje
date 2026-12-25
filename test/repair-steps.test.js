import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PHONES } from '../src/phones.js';
import { DOES, REPAIR, SOURCES, TOOLS } from '../src/repair-steps.js';
import { s26 } from '../src/inside-s26.js';

/** Per toestel: het binnenwerk. */
const INSIDE = { s26 };

/** Alle groepjes handelingen, met die om het terug te doen. */
const acts = (step) => step.acts.flatMap((a) => [a, ...(a.back ?? [])]);

for (const [id, steps] of Object.entries(REPAIR)) {
  test(`stappen van ${id} zijn volledig en passen op het scherm`, () => {
    assert.ok(PHONES.some((p) => p.id === id), 'onbekend toestel');
    assert.equal(new Set(steps.map((s) => s.id)).size, steps.length, 'dubbele stap');
    for (const s of steps) {
      assert.ok(s.title && s.title.length <= 28, `${s.id}: titel`);
      assert.ok(s.acts.length, `${s.id}: niets te doen`);
      assert.ok(s.source.length && s.source.every((q) => q === 'tekening' || SOURCES[q]), `${s.id}: bron`);
      for (const a of acts(s)) {
        assert.ok(DOES.includes(a.do), `${s.id}: ${a.do}`);
        assert.ok(a.text && a.text.length <= 90, `${s.id}: tekst is ${a.text?.length} tekens`);
        assert.ok(!a.tool || TOOLS.includes(a.tool), `${s.id}: gereedschap`);
        assert.ok(a.items.length && new Set(a.items).size === a.items.length, `${s.id}: ${a.do} zonder of met dubbele dingen`);
      }
    }
  });

  test(`met de stappen van ${id} komt alles los, in een volgorde die kan, en gaat alles terug`, () => {
    const model = INSIDE[id]; assert.ok(model, 'zet het binnenwerk van dit toestel in INSIDE');
    const { parts } = model.loose, bolts = (q) => (q.screws ?? []).map((n) => `screw-${[n].flat()[0]}`), off = new Set(), out = new Set();
    const main = (q) => q.split('@')[0];
    for (const s of steps) {
      for (const a of s.acts) {
        if (a.do === 'til') for (const n of a.items) {
          assert.ok(parts[n], n); for (const q of parts[n].needs ?? []) assert.ok(off.has(q), `${s.id}: ${q} zit er nog op`);
          for (const q of bolts(parts[n])) assert.ok(out.has(q), `${s.id}: ${q} zit er nog in`);
          assert.ok(!out.has(n), `${n} komt twee keer los`); out.add(n); off.add(n);
        }
        if (a.do === 'draai') for (const n of a.items) { assert.ok(!out.has(n), `${n} komt twee keer los`); out.add(n); }
        // Een stekker die los is, houdt niets meer vast; hij blijft wel zitten
        if (a.do === 'wip') for (const n of a.items) if (parts[n]) off.add(n);
      }
      const back = s.acts.flatMap((a) => a.back ?? []);
      for (const [there, again] of [['til', 'leg'], ['draai', 'vast'], ['wip', 'klik']]) {
        const items = (list, does) => list.filter((a) => a.do === does).flatMap((a) => a.items).sort();
        assert.deepEqual(items(back, again), items(s.acts, there), `${s.id}: niet alles gaat terug (${again})`);
      }
      for (const a of acts(s)) for (const n of a.items) assert.ok(n === 'power' || parts[main(n)] || /^screw-\d+$/.test(n), `${s.id}: onbekend ${n}`);
    }
    assert.deepEqual(Object.keys(parts).filter((n) => !off.has(n)), [], 'er blijft iets zitten');
    assert.deepEqual([...out].filter((n) => n.startsWith('screw-')).sort(), Object.values(parts).flatMap(bolts).sort(), 'niet alle schroefjes');
    model.screws.forEach((q, n) => q[3] && assert.ok(out.has(`screw-${n}`), `schroefje ${n} blijft zitten`));
  });
}
