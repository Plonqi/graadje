import { test } from 'node:test';
import assert from 'node:assert/strict';
import { REPAIR } from '../src/repair-steps.js';
import { progress, stepsFor } from '../src/repair.js';

test('een toestel zonder stappen heeft een lege lijst', () => { assert.equal(stepsFor({ id: 's26' }), REPAIR.s26); assert.deepEqual(stepsFor({ id: 'bestaat-niet' }), []); assert.deepEqual(stepsFor(), []); });

test('verder, terug en opnieuw houden bij wat er los is', () => {
  const p = progress([{ parts: ['a', 'b'] }, { parts: [] }, { parts: ['b', 'c'] }]);
  assert.equal(p.back(), false); assert.deepEqual(p.loose, []);
  p.next(); assert.deepEqual(p.loose, ['a', 'b']);
  p.next(); p.next(); assert.deepEqual(p.loose, ['a', 'b', 'c']); assert.ok(p.done); assert.equal(p.step, undefined);
  assert.equal(p.next(), false); assert.equal(p.at, 3);
  p.back(); assert.deepEqual(p.loose, ['a', 'b']);
  assert.equal(p.reset(), true); assert.equal(p.at, 0); assert.deepEqual(p.loose, []);
});
