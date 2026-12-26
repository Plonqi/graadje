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
import { zfold8, zfold8b } from '../src/inside-z-fold8.js';
import { zfold8ultra, zfold8ultrab } from '../src/inside-z-fold8-ultra.js';
import { zfold7, zfold7b } from '../src/inside-z-fold7.js';
import { zflip8, zflip8b } from '../src/inside-z-flip8.js';
import { zflip7, zflip7b } from '../src/inside-z-flip7.js';
import { zflip7fe, zflip7feb } from '../src/inside-z-flip7-fe.js';
import { s24, s24plus } from '../src/inside-s24.js';
import { s24ultra } from '../src/inside-s24-ultra.js';
import { s23 } from '../src/inside-s23.js';
import { s23ultra } from '../src/inside-s23-ultra.js';
import { a56 } from '../src/inside-a56.js';
import { a55 } from '../src/inside-a55.js';
import { a16 } from '../src/inside-a16.js';
import { pixel9proxl } from '../src/inside-pixel9-proxl.js';
import { pixel9pro } from '../src/inside-pixel9-pro.js';
import { pixel9 } from '../src/inside-pixel9.js';
import { pixel9a } from '../src/inside-pixel9a.js';
import { pixel8pro } from '../src/inside-pixel8-pro.js';
import { pixel8 } from '../src/inside-pixel8.js';
import { oneplus12 } from '../src/inside-oneplus12.js';
import { oneplus13 } from '../src/inside-oneplus13.js';
import { fairphone5 } from '../src/inside-fairphone5.js';
import { fairphone6 } from '../src/inside-fairphone6.js';
import { xiaomi15 } from '../src/inside-xiaomi15.js';
import { nothing3a } from '../src/inside-nothing3a.js';
import { nothing1 } from '../src/inside-nothing1.js';
import { nothing3 } from '../src/inside-nothing3.js';
import { nothing2 } from '../src/inside-nothing2.js';
import { nothing2a, nothing2aplus } from '../src/inside-nothing2a.js';
import { nothing3apro } from '../src/inside-nothing3apro.js';
import { nothing3alite } from '../src/inside-nothing3alite.js';
import { nothing4a } from '../src/inside-nothing4a.js';
import { nothing4apro } from '../src/inside-nothing4apro.js';
import { nothing4b } from '../src/inside-nothing4b.js';
import { xiaomi14 } from '../src/inside-xiaomi14.js';
import { findx10promax } from '../src/inside-find-x10-pro-max.js';
import { findx10 } from '../src/inside-find-x10.js';
import { findx9ultra } from '../src/inside-find-x9-ultra.js';
import { findx9pro } from '../src/inside-find-x9-pro.js';
import { findx9 } from '../src/inside-find-x9.js';
import { oneplus15 } from '../src/inside-oneplus15.js';
import { oneplus15r } from '../src/inside-oneplus15r.js';
import { oneplus13r } from '../src/inside-oneplus13r.js';
import { oneplusnord5 } from '../src/inside-oneplus-nord5.js';
import { oneplusnordce5 } from '../src/inside-oneplus-nord-ce5.js';
import { how } from '../src/how.js';
import { buildFold } from '../src/fold3d.js';
import * as THREE from 'three';
import { iphone17pro, iphone17promax } from '../src/inside-iphone17pro.js';
import { iphone18pro, iphone18promax } from '../src/inside-iphone18pro.js';

const S26 = { s26, s26plus, s26ultra, s26fe }, PIXEL = { pixel10, pixel10pro, pixel10proxl, pixel10a, pixel10fold }, MODELS = { s25ultra, ...S26, ...PIXEL };
const IPHONE = { iphone14, iphone14plus, iphone14pro, iphone14promax, iphone15, iphone15plus, iphone15pro, iphone15promax, iphone16, iphone16plus, iphone16pro, iphone16promax, iphone16e, iphone17, iphone17e, iphoneair, iphone17pro, iphone17promax, iphone18pro, iphone18promax, iphoneduo };
const GALAXY = { s24, s24plus, s24ultra, s23, s23ultra, a56, a55, a16 }, PIXEL9 = { pixel9proxl, pixel9pro, pixel9, pixel9a, pixel8pro, pixel8 }, OTHER = { oneplus13, oneplus12, fairphone5, fairphone6, xiaomi15, xiaomi14, nothing3a, nothing1, nothing2, nothing3, nothing2a, nothing2aplus, nothing3apro, nothing3alite, nothing4a, nothing4apro, nothing4b, findx10promax, findx10, findx9ultra, findx9pro, findx9, oneplus15, oneplus15r, oneplus13r, oneplusnord5, oneplusnordce5 };
const GALAXYZ = { zfold8ultra, zfold8, zflip8, zfold7, zflip7, zflip7fe }, HALVES = { iphoneduo2, zfold8ultrab, zfold8b, zflip8b, zfold7b, zflip7b, zflip7feb };

test('de hele S26-serie heeft een nagetekend binnenwerk', () => {
  assert.deepEqual(PHONES.filter((p) => p.name.startsWith('Galaxy S26')).map((p) => p.inside).sort(), Object.keys(S26).sort());
});

test('de S25 Ultra heeft een eigen binnenwerk en alle zeven kleuren', () => {
  const get = (id) => PHONES.find((p) => p.id === id);
  assert.equal(get('s25-ultra').inside, 's25ultra'); assert.equal(get('s25-ultra').colors.length, 7); assert.ok(get('s25-ultra').colors.every((c) => c.glow.split(' ').length === 4 && c.mark && c.wall));
});

test('de hele Pixel 10-serie heeft een nagetekend binnenwerk', () => {
  assert.deepEqual(PHONES.filter((p) => p.name.startsWith('Pixel 10')).map((p) => p.inside).sort(), Object.keys(PIXEL).sort());
});

test('de oudere Galaxy- en Pixel-toestellen en de andere merken hebben een eigen binnenwerk', () => {
  const kinds = PHONES.map((p) => p.inside);
  for (const kind of Object.keys({ ...GALAXY, ...PIXEL9, ...OTHER })) assert.equal(kinds.filter((k) => k === kind).length, 1, kind);
  assert.deepEqual(PHONES.filter((p) => ['Samsung', 'Google', 'Apple'].includes(p.brand) && !p.inside).map((p) => p.id), []);
});

test('de uitleg vertelt bij elk nagetekend toestel waar het binnenwerk vandaan komt', () => {
  for (const p of PHONES) { const t = how(p); assert.ok(!/undefined|null/.test(t), p.id); assert.equal(t.includes('nagetekend'), !!p.inside, p.id); assert.equal(t.includes('van voren open'), !!p.front, p.id); assert.ok(p.inside?.startsWith('s25') || !t.includes('S25+'), p.id); }
});

test('elke iPhone van de 14 tot en met de 18 heeft een nagetekend binnenwerk', () => {
  const all = PHONES.filter((p) => p.brand === 'Apple');
  assert.equal(all.length, 21);
  assert.deepEqual(all.map((p) => p.inside).sort(), Object.keys(IPHONE).sort());
});

test('de Pro’s die van voren opengaan, zijn ook van voren getekend', () => {
  const front = PHONES.filter((p) => p.front).map((p) => p.inside).sort();
  assert.deepEqual(front, ['iphone14pro', 'iphone14promax', 'iphone15pro', 'iphone15promax', 'iphone17pro', 'iphone17promax', 'iphone18pro', 'iphone18promax', 'pixel8', 'pixel8pro']);
  for (const [kind, m] of Object.entries({ ...IPHONE, ...PIXEL9 })) assert.equal(!!m.front, front.includes(kind), kind);
});

for (const [kind, model] of Object.entries({ ...MODELS, ...IPHONE, ...GALAXYZ, ...GALAXY, ...PIXEL9, ...OTHER })) test(`binnenwerk ${kind} past in de telefoon`, () => {
  const ph = PHONES.find((p) => p.inside === kind), [W, H] = ph.size, wall = 2;
  const fits = (x, y, what, w = wall) => assert.ok(x >= w && x <= W - w && y >= w && y <= H - w, `${what} op ${x.toFixed(1)}, ${y.toFixed(1)}`);
  // Bij een iPhone en de S25 Ultra zijn de eerste twee stukken de rand van het frame zelf; die sluit aan op de wand van 1,4 mm
  model.pieces.forEach(([s, z0, z1], i) => { s.forEach(([x, y]) => fits(x, y, `onderdeel ${i}`, i < 2 && /^iphone|^z|s25ultra/.test(kind) ? 1.4 : wall)); assert.ok(z0 === 'floor' || z1 > z0, `hoogte van onderdeel ${i}`); });
  model.chips.forEach(([x0, y0, x1, y1]) => { fits(x0, y0, 'chip'); fits(x1, y1, 'chip'); assert.ok(x1 > x0 && y1 > y0); });
  model.fields.forEach(([x0, y0, x1, y1]) => { fits(x0, y0, 'weerstandje'); fits(x1, y1, 'weerstandje'); assert.ok(x1 >= x0 && y1 >= y0); });
  model.screws.forEach(([x, y]) => fits(x, y, 'schroef'));
  if (!ph.front) assert.equal(model.tubes.filter(([at]) => !Array.isArray(at)).length + (model.prisms?.length ?? 0), ph.lenses.filter((l) => l.eye !== 'laser').length - (kind === 'fairphone5')); // een los buisje is een rond onderdeel zonder lens, zoals de trilmotor; het derde oog van de Fairphone 5 is een dieptesensor
  for (const [id, q] of Object.entries(place(model, ph.lenses))) if (id !== 'boards') { fits(q.x - q.w / 2, q.y - q.h / 2, id); fits(q.x + q.w / 2, q.y + q.h / 2, id); }
});

test('elke Galaxy Z klapt open en heeft een nagetekend binnenwerk in beide helften', () => {
  const all = PHONES.filter((p) => p.name.startsWith('Galaxy Z'));
  assert.deepEqual(all.map((p) => p.inside).sort(), Object.keys(GALAXYZ).sort());
  for (const p of all) { assert.equal(p.fold.open.inside, `${p.inside}b`); assert.equal(!!p.fold.tall, p.name.includes('Flip')); assert.equal(!!HALVES[`${p.inside}b`].front, !p.fold.tall); }
  assert.deepEqual(PHONES.filter((p) => p.fold?.open).map((p) => p.fold.open.inside).sort(), Object.keys(HALVES).sort());
});

for (const [kind, model] of Object.entries(HALVES)) test(`tweede helft ${kind} past in zijn plaat`, () => {
  const ph = PHONES.find((p) => p.fold?.open?.inside === kind), [W, H] = ph.size, x0 = ph.fold.tall ? 0 : W - ph.fold.x1, y0 = ph.fold.tall ? H - ph.fold.y1 : 0;
  assert.equal(model.slot, 1);
  const fits = (x, y, what) => assert.ok(x >= (x0 || 1.4) && x <= W && y >= y0 + (ph.fold.tall ? 0 : 1.4) && y <= H - 1.4 && Number.isFinite(x + y), `${what} op ${x}, ${y}`);
  model.pieces.forEach(([s, z0, z1], i) => { s.forEach(([x, y]) => fits(x, y, `onderdeel ${i}`)); assert.ok(z0 === 'floor' || z1 > z0, `hoogte van onderdeel ${i}`); });
  model.screws.forEach(([x, y]) => fits(x, y, 'schroef'));
  model.fields.forEach(([a, b, c, d]) => { fits(a, b, 'weerstandje'); fits(c, d, 'weerstandje'); });
  const q = place(model, [{ x: 0, y: 0, r: 1 }]);
  for (const id of ['battery', 'speaker', ...(ph.fold.open.holds ?? ['port'])]) { fits(q[id].x - q[id].w / 2, q[id].y - q[id].h / 2, id); fits(q[id].x + q[id].w / 2, q[id].y + q[id].h / 2, id); }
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
