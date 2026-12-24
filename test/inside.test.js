import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PHONES } from '../src/phones.js';
import { place } from '../src/inside-s26-kit.js';
import { s26 } from '../src/inside-s26.js';
import { s26plus } from '../src/inside-s26-plus.js';
import { s26ultra } from '../src/inside-s26-ultra.js';
import { s26fe } from '../src/inside-s26-fe.js';
import { s25ultra } from '../src/inside-s25-ultra.js';
import { pixel10 } from '../src/inside-pixel10.js';
import { pixel10pro } from '../src/inside-pixel10-pro.js';
import { pixel10proxl } from '../src/inside-pixel10-proxl.js';
import { pixel10a } from '../src/inside-pixel10a.js';
import { pixel10fold } from '../src/inside-pixel10-fold.js';
import { iphone14, iphone14plus } from '../src/inside-iphone14.js';
import { iphone14pro, iphone14promax } from '../src/inside-iphone14pro.js';
import { iphone15, iphone15plus } from '../src/inside-iphone15.js';
import { iphone15pro, iphone15promax } from '../src/inside-iphone15pro.js';
import { iphone16, iphone16plus, iphone17 } from '../src/inside-iphone16.js';
import { iphone16pro, iphone16promax } from '../src/inside-iphone16pro.js';
import { iphone16e, iphone17e } from '../src/inside-iphone16e.js';
import { iphoneair } from '../src/inside-iphone-air.js';
import { iphoneduo } from '../src/inside-iphone-duo.js';
import { iphoneduo2 } from '../src/inside-iphone-duo2.js';
import { buildFold } from '../src/fold3d.js';
import * as THREE from 'three';
import { iphone17pro, iphone17promax } from '../src/inside-iphone17pro.js';
import { iphone18pro, iphone18promax } from '../src/inside-iphone18pro.js';

const S26 = { s26, s26plus, s26ultra, s26fe }, PIXEL = { pixel10, pixel10pro, pixel10proxl, pixel10a, pixel10fold }, MODELS = { s25ultra, ...S26, ...PIXEL };
const IPHONE = { iphone14, iphone14plus, iphone14pro, iphone14promax, iphone15, iphone15plus, iphone15pro, iphone15promax, iphone16, iphone16plus, iphone16pro, iphone16promax, iphone16e, iphone17, iphone17e, iphoneair, iphone17pro, iphone17promax, iphone18pro, iphone18promax, iphoneduo };

test('de hele S26-serie heeft een nagetekend binnenwerk', () => {
  assert.deepEqual(PHONES.filter((p) => p.name.startsWith('Galaxy S26')).map((p) => p.inside).sort(), Object.keys(S26).sort());
});

test('de S25 Ultra heeft een eigen binnenwerk en alle zeven kleuren, de S24 Ultra niet', () => {
  const get = (id) => PHONES.find((p) => p.id === id);
  assert.equal(get('s25-ultra').inside, 's25ultra'); assert.equal(get('s25-ultra').colors.length, 7); assert.ok(get('s25-ultra').colors.every((c) => c.glow.split(' ').length === 4 && c.mark && c.wall));
  assert.ok(!get('s24-ultra').inside && !get('s24-ultra').wall);
});

test('de hele Pixel 10-serie heeft een nagetekend binnenwerk', () => {
  assert.deepEqual(PHONES.filter((p) => p.name.startsWith('Pixel 10')).map((p) => p.inside).sort(), Object.keys(PIXEL).sort());
});

test('elke iPhone van de 14 tot en met de 18 heeft een nagetekend binnenwerk', () => {
  const all = PHONES.filter((p) => p.brand === 'Apple');
  assert.equal(all.length, 21);
  assert.deepEqual(all.map((p) => p.inside).sort(), Object.keys(IPHONE).sort());
});

test('de Pro’s die van voren opengaan, zijn ook van voren getekend', () => {
  const front = PHONES.filter((p) => p.front).map((p) => p.inside).sort();
  assert.deepEqual(front, ['iphone14pro', 'iphone14promax', 'iphone15pro', 'iphone15promax', 'iphone17pro', 'iphone17promax', 'iphone18pro', 'iphone18promax']);
  for (const [kind, m] of Object.entries(IPHONE)) assert.equal(!!m.front, front.includes(kind), kind);
});

for (const [kind, model] of Object.entries({ ...MODELS, ...IPHONE })) test(`binnenwerk ${kind} past in de telefoon`, () => {
  const ph = PHONES.find((p) => p.inside === kind), [W, H] = ph.size, wall = 2;
  const fits = (x, y, what, w = wall) => assert.ok(x >= w && x <= W - w && y >= w && y <= H - w, `${what} op ${x.toFixed(1)}, ${y.toFixed(1)}`);
  // Bij een iPhone en de S25 Ultra zijn de eerste twee stukken de rand van het frame zelf; die sluit aan op de wand van 1,4 mm
  model.pieces.forEach(([s, z0, z1], i) => { s.forEach(([x, y]) => fits(x, y, `onderdeel ${i}`, i < 2 && /^iphone|s25ultra/.test(kind) ? 1.5 : wall)); assert.ok(z0 === 'floor' || z1 > z0, `hoogte van onderdeel ${i}`); });
  model.chips.forEach(([x0, y0, x1, y1]) => { fits(x0, y0, 'chip'); fits(x1, y1, 'chip'); assert.ok(x1 > x0 && y1 > y0); });
  model.fields.forEach(([x0, y0, x1, y1]) => { fits(x0, y0, 'weerstandje'); fits(x1, y1, 'weerstandje'); assert.ok(x1 >= x0 && y1 >= y0); });
  model.screws.forEach(([x, y]) => fits(x, y, 'schroef'));
  if (!ph.front) assert.equal(model.tubes.length + (model.prisms?.length ?? 0), ph.lenses.filter((l) => l.eye !== 'laser').length);
  for (const [id, q] of Object.entries(place(model, ph.lenses))) if (id !== 'boards') { fits(q.x - q.w / 2, q.y - q.h / 2, id); fits(q.x + q.w / 2, q.y + q.h / 2, id); }
});

test('de tweede helft van de iPhone Duo past in de plaat met het buitenscherm', () => {
  const ph = PHONES.find((p) => p.id === 'iphone-duo'), [W, H] = ph.size;
  assert.equal(ph.fold.open.inside, 'iphoneduo2'); assert.ok(iphoneduo2.front && iphoneduo2.slot === 1);
  assert.deepEqual(PHONES.filter((p) => p.fold?.open).map((p) => p.id), ['iphone-duo']); // alleen de Duo klapt open
  const fits = (x, y, what) => assert.ok(x >= 1.6 && x <= W && y >= 1.4 && y <= H - 1.4 && Number.isFinite(x + y), `${what} op ${x}, ${y}`);
  iphoneduo2.pieces.forEach(([s, z0, z1], i) => { s.forEach(([x, y]) => fits(x, y, `onderdeel ${i}`)); assert.ok(z0 === 'floor' || z1 > z0, `hoogte van onderdeel ${i}`); });
  iphoneduo2.screws.forEach(([x, y]) => fits(x, y, 'schroef'));
  iphoneduo2.fields.forEach(([x0, y0, x1, y1]) => { fits(x0, y0, 'weerstandje'); fits(x1, y1, 'weerstandje'); });
  const q = place(iphoneduo2, [{ x: 0, y: 0, r: 1 }]);
  for (const id of ['battery', 'port', 'speaker']) { fits(q[id].x - q[id].w / 2, q[id].y - q[id].h / 2, id); fits(q[id].x + q[id].w / 2, q[id].y + q[id].h / 2, id); }
});

test('het binnenscherm buigt mee bij het openklappen en ligt open helemaal vlak', () => {
  const ph = PHONES.find((p) => p.id === 'iphone-duo'), [W, H, T] = ph.size, O = ph.fold.open, mesh = () => new THREE.Mesh(), root = new THREE.Group();
  const fold = buildFold({ root, half: new THREE.Group(), spine: [mesh()], seam: mesh(), W, H, T, cut: ph.fold.gap / 2, spec: { ...O, r: ph.fold.r[1] }, skin: [0, 1].map(() => new THREE.MeshBasicMaterial()), picture: [0, 1].map(() => new THREE.MeshBasicMaterial()) });
  /** Lengte van het vel, dwars over de vouw gemeten. */
  const length = () => fold.sheet.children.slice(0, 2).reduce((sum, m) => { const P = m.geometry.attributes.position; let l = 0; for (let i = 2; i < P.count; i += 2) l += Math.hypot(P.getX(i) - P.getX(i - 2), P.getZ(i) - P.getZ(i - 2)); return sum + l; }, 0);
  fold.set(0); assert.equal(fold.sheet.visible, false); assert.deepEqual([fold.size(0).W, fold.size(0).H, fold.size(0).T].map((v) => +v.toFixed(3)), [W, H, T]);
  for (const f of [0.3, 0.45, 0.6, 0.8, 1]) { fold.set(f); assert.ok(fold.sheet.visible); assert.ok(Math.abs(length() / (fold.wide - 0.7) - 1) < 0.05, `lengte bij ${f}: ${length()}`); }
  for (const m of fold.sheet.children) { const P = m.geometry.attributes.position; for (let i = 1; i < P.count; i++) assert.ok(Math.abs(P.getZ(i) - P.getZ(0)) < 0.02, 'open is het scherm vlak'); }
  assert.equal(+fold.size(1).W.toFixed(1), O.hinge * 2); assert.ok(fold.size(1).T < T / 2);
});
