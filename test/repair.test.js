import { test } from 'node:test';
import assert from 'node:assert/strict';
import { looks, progress, stepsFor } from '../src/repair.js';

const steps = stepsFor({ id: 's26' });
/** Doe wat er aan de beurt is, één handeling. */
const one = (p) => { const item = p.act.items.find((q) => !p.did.includes(q)); assert.ok(p.do(item), item); return item; };

test('een toestel zonder stappen kan niet uit elkaar', () => {
  assert.deepEqual(stepsFor({ id: 's25' }), []);
  assert.ok(steps.length);
});

test('uit elkaar kan alleen in de goede volgorde, binnen een groepje zelf te kiezen', () => {
  const p = progress(steps);
  assert.ok(!p.do('back@links'), 'eerst de telefoon uit');
  assert.ok(p.do('power')); assert.equal(p.act.do, 'warm');
  assert.ok(p.do('back')); assert.ok(p.do('back')); assert.equal(p.act.do, 'trek');
  assert.ok(p.do('back')); assert.equal(p.act.do, 'snij');
  assert.ok(p.do('back@links')); assert.ok(!p.do('back@links'), 'niet twee keer'); assert.ok(!p.canTurn, 'niet halverwege omdraaien');
  for (const q of ['boven', 'onder', 'rechts']) assert.ok(p.do(`back@${q}`));
  assert.equal(p.act.do, 'til'); assert.ok(p.canTurn);
});

test('alles eruit, en dan alles er zelf weer in', () => {
  const p = progress(steps);
  while (!p.back) one(p);
  const open = looks(p.history);
  assert.ok(open.out.includes('battery') && open.out.includes('screw-18') && open.out.includes('motor'));
  assert.ok(open.off, 'telefoon staat uit'); assert.equal(p.step, steps.length - 1);
  let n = 0; while (p.at) { one(p); n += 1; assert.ok(n < 500); }
  assert.ok(!p.back, 'klaar: weer van voren af aan');
  assert.deepEqual(looks(p.history), looks([]), 'alles zit weer zoals het was');
});

test('halverwege terugzetten en weer verder', () => {
  const p = progress(steps);
  while (p.step < 2) one(p);
  p.turn(); assert.ok(p.back); assert.equal(p.act.do, 'leg'); assert.deepEqual(p.act.items, ['coil']);
  one(p); assert.equal(p.act.do, 'vast'); one(p); assert.ok(!p.canTurn, 'eerst alle schroefjes er weer in');
  while (p.act.do === 'vast') one(p);
  assert.equal(p.act.do, 'klik'); one(p); assert.equal(p.act.do, 'veeg'); p.turn(); assert.equal(p.act.do, 'wip'); p.reset(); assert.deepEqual(p.history, []);
});
