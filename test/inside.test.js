import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PHONES } from '../src/phones.js';
import { place } from '../src/inside-s26-kit.js';
import { s26 } from '../src/inside-s26.js';
import { s26plus } from '../src/inside-s26-plus.js';
import { s26ultra } from '../src/inside-s26-ultra.js';
import { s26fe } from '../src/inside-s26-fe.js';
import { pixel10 } from '../src/inside-pixel10.js';
import { pixel10pro } from '../src/inside-pixel10-pro.js';
import { pixel10proxl } from '../src/inside-pixel10-proxl.js';
import { pixel10a } from '../src/inside-pixel10a.js';
import { pixel10fold } from '../src/inside-pixel10-fold.js';

const S26 = { s26, s26plus, s26ultra, s26fe }, PIXEL = { pixel10, pixel10pro, pixel10proxl, pixel10a, pixel10fold }, MODELS = { ...S26, ...PIXEL };

test('de hele S26-serie heeft een nagetekend binnenwerk', () => {
  assert.deepEqual(PHONES.filter((p) => p.name.startsWith('Galaxy S26')).map((p) => p.inside).sort(), Object.keys(S26).sort());
});

test('de hele Pixel 10-serie heeft een nagetekend binnenwerk', () => {
  assert.deepEqual(PHONES.filter((p) => p.name.startsWith('Pixel 10')).map((p) => p.inside).sort(), Object.keys(PIXEL).sort());
});

for (const [kind, model] of Object.entries(MODELS)) test(`binnenwerk ${kind} past in de telefoon`, () => {
  const ph = PHONES.find((p) => p.inside === kind), [W, H] = ph.size, wall = 2;
  const fits = (x, y, what) => assert.ok(x >= wall && x <= W - wall && y >= wall && y <= H - wall, `${what} op ${x.toFixed(1)}, ${y.toFixed(1)}`);
  model.pieces.forEach(([s, z0, z1], i) => { s.forEach(([x, y]) => fits(x, y, `onderdeel ${i}`)); assert.ok(z0 === 'floor' || z1 > z0, `hoogte van onderdeel ${i}`); });
  model.chips.forEach(([x0, y0, x1, y1]) => { fits(x0, y0, 'chip'); fits(x1, y1, 'chip'); assert.ok(x1 > x0 && y1 > y0); });
  model.fields.forEach(([x0, y0, x1, y1]) => { fits(x0, y0, 'weerstandje'); fits(x1, y1, 'weerstandje'); assert.ok(x1 >= x0 && y1 >= y0); });
  model.screws.forEach(([x, y]) => fits(x, y, 'schroef'));
  assert.equal(model.tubes.length + (model.prisms?.length ?? 0), ph.lenses.filter((l) => l.eye !== 'laser').length);
  for (const [id, q] of Object.entries(place(model, ph.lenses))) if (id !== 'boards') { fits(q.x - q.w / 2, q.y - q.h / 2, id); fits(q.x + q.w / 2, q.y + q.h / 2, id); }
});
