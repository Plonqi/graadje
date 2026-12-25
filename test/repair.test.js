import { test } from 'node:test';
import assert from 'node:assert/strict';
import { REPAIR } from '../src/repair-steps.js';
import { progress, stepsFor } from '../src/repair.js';

test('alleen stappen waarbij iets los kan blijven over', () => {
  const all = stepsFor({ id: 's26' }); assert.equal(all.length, REPAIR.s26.length);
  const some = stepsFor({ id: 's26' }, [{ id: 'battery' }, { id: 'screw-17' }]);
  assert.deepEqual(some.map((s) => s.parts), [['battery'], ['screw-17']]);
  assert.equal(some[0].title, 'Batterij eruit'); assert.match(some[1].title, /schroefjes/); assert.ok(some[1].text.length <= 90);
  assert.deepEqual(stepsFor({ id: 'bestaat-niet' }), []);
});

test('verder, terug en opnieuw houden bij wat er los is', () => {
  const p = progress([{ parts: ['a', 'b'] }, { parts: [] }, { parts: ['b', 'c'] }]);
  assert.equal(p.back(), false); assert.deepEqual(p.loose, []);
  p.next(); assert.deepEqual(p.loose, ['a', 'b']);
  p.next(); p.next(); assert.deepEqual(p.loose, ['a', 'b', 'c']); assert.ok(p.done); assert.equal(p.step, undefined);
  assert.equal(p.next(), false); assert.equal(p.at, 3);
  p.back(); assert.deepEqual(p.loose, ['a', 'b']);
  assert.equal(p.reset(), true); assert.equal(p.at, 0); assert.deepEqual(p.loose, []);
});
