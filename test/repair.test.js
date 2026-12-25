import { test } from 'node:test';
import assert from 'node:assert/strict';
import { REPAIR } from '../src/repair-steps.js';
import { progress, stepsFor, toolFor } from '../src/repair.js';

test('een toestel zonder stappen heeft een lege lijst', () => { assert.equal(stepsFor({ id: 's26' }), REPAIR.s26); assert.deepEqual(stepsFor({ id: 'bestaat-niet' }), []); assert.deepEqual(stepsFor(), []); });

test('verder en opnieuw houden bij wat er los is', () => {
  const p = progress([{ parts: ['a', 'b'] }, { parts: [] }, { parts: ['b', 'c'] }]);
  assert.deepEqual(p.loose, []); p.next(); assert.deepEqual(p.loose, ['a', 'b']);
  p.next(); p.next(); assert.deepEqual(p.loose, ['a', 'b', 'c']); assert.ok(p.done); assert.equal(p.step, undefined);
  assert.equal(p.next(), false); assert.equal(p.at, 3);
  assert.equal(p.reset(), true); assert.equal(p.at, 0); assert.deepEqual(p.loose, []);
});

test('met schroefjes in een stap til je de rest er met je vingers uit', () => {
  const step = { tool: 'schroevendraaier', parts: ['kap', 'screw-0'] };
  assert.equal(toolFor(step, 'screw-0'), 'schroevendraaier'); assert.equal(toolFor(step, 'kap'), null);
  assert.equal(toolFor({ tool: 'spudger', parts: ['plug'] }, 'plug'), 'spudger'); assert.equal(toolFor({ parts: ['accu'] }, 'accu'), null);
});

test('zelf losmaken gaat per onderdeel, en terugzetten in omgekeerde volgorde', () => {
  const needs = (id) => (id === 'kap' ? ['schroef'] : []), p = progress([{ parts: ['rug'] }, { parts: ['kap', 'schroef'] }], needs);
  assert.equal(p.take('kap'), null); assert.equal(p.take('rug', true), 'los'); assert.equal(p.at, 0); assert.equal(p.take('rug'), 'los'); assert.equal(p.at, 1);
  assert.deepEqual(p.take('kap'), ['schroef']); assert.equal(p.take('schroef'), 'los'); assert.deepEqual([p.at, p.taken], [1, 1]);
  assert.equal(p.take('rug'), null); assert.equal(p.take('kap'), 'los'); assert.ok(p.done);
  assert.deepEqual(p.take('schroef'), ['kap']); assert.equal(p.take('kap'), 'terug'); assert.deepEqual(p.loose, ['rug', 'schroef']);
  assert.equal(p.take('schroef'), 'terug'); assert.equal(p.take('rug'), 'terug'); assert.deepEqual([p.at, p.loose], [0, []]);
});
