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
import { xiaomi14 } from '../src/inside-xiaomi14.js';
import { how } from '../src/how.js';
import { buildFold } from '../src/fold3d.js';
import { Loose } from '../src/loose.js';
import * as THREE from 'three';
import { iphone17pro, iphone17promax } from '../src/inside-iphone17pro.js';
import { iphone18pro, iphone18promax } from '../src/inside-iphone18pro.js';

const S26 = { s26, s26plus, s26ultra, s26fe }, PIXEL = { pixel10, pixel10pro, pixel10proxl, pixel10a, pixel10fold }, MODELS = { s25ultra, ...S26, ...PIXEL };
const IPHONE = { iphone14, iphone14plus, iphone14pro, iphone14promax, iphone15, iphone15plus, iphone15pro, iphone15promax, iphone16, iphone16plus, iphone16pro, iphone16promax, iphone16e, iphone17, iphone17e, iphoneair, iphone17pro, iphone17promax, iphone18pro, iphone18promax, iphoneduo };
const GALAXY = { s24, s24plus, s24ultra, s23, s23ultra, a56, a55, a16 }, PIXEL9 = { pixel9proxl, pixel9pro, pixel9, pixel9a, pixel8pro, pixel8 }, OTHER = { oneplus13, oneplus12, fairphone5, fairphone6, xiaomi15, xiaomi14, nothing3a };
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

/** Bouwt de losse onderdelen zonder beeld: alleen de lijst, de plekken en de volgorde. */
const looseOf = (model, W, H) => {
  const M = { slot: new THREE.MeshBasicMaterial() }, plate = (pts) => { const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys), m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 1), M.slot); m.position.set(Math.min(...xs) + w / 2 - W / 2, H / 2 - Math.min(...ys) - h / 2, 0); return m; };
  M.pit = M.screw = M.slot; const L = new Loose(new THREE.Group(), model.loose, { W, H });
  for (const [s, , , , , name] of model.pieces) if (name) L.part(name).art.add(plate(s));
  for (const p of [...L.parts]) {
    p.only = (p.more ?? []).flatMap((q) => q.pieces.map(([s]) => plate(s))); if (p.only.length) p.art.add(...p.only);
    const under = p.needs; for (const q of p.screws ?? []) { const [n, z = 0] = [q].flat(), [x, y, , solid] = model.screws[n]; L.screw(n, { x: x - W / 2, y: H / 2 - y, z, needs: under, only: !solid, host: L.group, head: [] }, M); p.needs = [...p.needs, `screw-${n}`]; }
  }
  return L.finish();
};
const run = (L, away = true, s = 20) => { for (let i = 0; i < s * 60; i++) if (!L.tick(1 / 60, away)) return true; return false; };

for (const [kind, model] of Object.entries({ ...MODELS, ...IPHONE, ...GALAXYZ, ...GALAXY, ...PIXEL9, ...OTHER }).filter(([, m]) => m.loose)) test(`losse onderdelen van ${kind} gaan eruit en weer terug`, () => {
  const [W, H] = PHONES.find((p) => p.inside === kind).size, L = looseOf(model, W, H), ids = L.parts.map((p) => p.id), { parts, zones } = model.loose;
  for (const [, , , , , name] of model.pieces) assert.ok(!name || parts[name], name);
  for (const name of Object.values(zones)) assert.ok(parts[name], name);
  for (const [id, q] of Object.entries(parts)) { assert.ok(q.name && L.find(id).art.children.length, id); for (const n of q.needs ?? []) assert.ok(parts[n], n); }
  const holes = Object.values(parts).flatMap((q) => q.holes ?? []); assert.equal(new Set(holes).size, holes.length, 'een gaatje zit in twee onderdelen'); for (const n of holes) assert.ok(model.screws[n], `gaatje ${n}`);
  assert.ok(L.home);
  L.want(['battery']); for (const id of ['back', 'coil', 'speaker', 'cables', 'battery']) assert.ok(L.wanted.has(id), id); // wat erop ligt, gaat mee
  assert.ok(L.blockers('speaker').includes('cables')); assert.deepEqual(L.blockers('battery'), []);
  L.want([]); assert.ok(L.blockers('battery').includes('cables')); L.want(['bestaat-niet']); assert.equal(L.wanted.size, 0);
  L.want(ids); assert.ok(L.bare); for (let i = 0; i < 1200 && L.tick(1 / 60, true); i++) for (const p of L.parts) if (p.t) for (const n of p.needs) assert.ok(L.find(n).t > 0.3, `${p.id} voor ${n}`); // op volgorde
  assert.ok(L.parts.every((p) => p.t === 1));
  for (const wide of [false, true]) { // op de werkbank past elk onderdeel in zijn vak, en ligt niets op elkaar, op de telefoon of op het gereedschap
    L.arrange(wide); const b = L.bench, turned = (p) => Math.abs(p.rest.turn - Math.PI / 2) < 0.01 && !p.small;
    const boxes = [['telefoon', 0, 0, W, H], ...Object.entries(b.gereedschap).map(([n, [x, y, l]]) => [n, x - b.phone[0], b.phone[1] - y, n === 'zuignap' ? l : 10, l]), ...L.parts.map((p) => { const [w, h] = turned(p) ? [p.size.y, p.size.x] : [p.size.x, p.size.y]; assert.ok(w <= p.rest.w + 1 && h <= p.rest.h + 1, `${p.id} past niet: ${w} x ${h}`); return [p.id, p.rest.x, p.rest.y, w, h]; })];
    boxes.forEach((a, i) => boxes.slice(i + 1).forEach((c) => assert.ok(Math.abs(a[1] - c[1]) >= (a[3] + c[3]) / 2 || Math.abs(a[2] - c[2]) >= (a[4] + c[4]) / 2, `${a[0]} ligt op ${c[0]}`)));
    const e = L.extent(W, H); for (const [id, x, y, w, h] of boxes) assert.ok(x - w / 2 >= e.x0 - 0.01 && x + w / 2 <= e.x1 + 0.01 && y - h / 2 >= e.y0 - 0.01 && y + h / 2 <= e.y1 + 0.01, `${id} in beeld`);
  }
  assert.ok(run(L, false)); assert.ok(L.home); L.place(-5); // deksel dicht: alles weer precies op zijn plek
  for (const p of L.parts) { assert.deepEqual(p.node.position.toArray(), p.home.toArray(), p.id); assert.ok(p.bed.every((m) => !m.visible)); }
});
