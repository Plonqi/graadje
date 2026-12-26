import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { explode, HEIGHT } from '../src/explode.js';

const W = 70, H = 150, box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Klein nagemaakt binnenwerk: batterij, print met een chip, camera met lens, kabel, plaat onder de batterij en een schroef. */
function make() {
  const inner = new THREE.Group();
  const put = (name, s, z0, z1) => { const [[x0, y0], , [x1, y1]] = s, m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), Object.assign(new THREE.MeshBasicMaterial(), { name })); m.geometry.translate((x0 + x1) / 2 - W / 2, H / 2 - (y0 + y1) / 2, (z0 + z1) / 2); m.userData.shape = s; inner.add(m); return m; };
  const parts = { cell: put('cell', box(10, 55, 60, 120), -2, 2), plate: put('print', box(8, 52, 62, 122), -2, 0.2), board: put('print', box(25, 8, 62, 50), -2, 0.4), chip: put('metal', box(30, 15, 42, 27), 0.4, 1.3), cam: put('metal', box(6, 8, 20, 22), -2, 2.3), cable: put('flex', box(20, 48, 28, 130), 2, 2.2), rim: put('cap', [[2, 2], [68, 2], [68, 148], [2, 148], [2, 144], [64, 144], [64, 6], [2, 6]], -2, 2.4) };
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 2), Object.assign(new THREE.MeshBasicMaterial(), { name: 'barrel' })); lens.position.set(13 - W / 2, H / 2 - 15, 2); inner.add(lens); parts.lens = lens;
  for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.2), new THREE.MeshBasicMaterial()); m.position.set(20, 20, 1); m.userData.screw = 0; inner.add(m); parts.screw = m; }
  return { inner, parts };
}
const at = (m) => { m.updateWorldMatrix(true, false); return new THREE.Vector3().setFromMatrixPosition(m.matrixWorld); };

test('alles zweeft los, op de juiste hoogte, en komt precies terug', () => {
  const { inner, parts } = make(), before = Object.fromEntries(Object.entries(parts).map(([k, m]) => [k, at(m)]));
  const x = explode(inner, { W, H, lenses: [{ x: 13, y: 15, r: 4 }] }); x.set(1);
  const up = (k) => at(parts[k]).z - before[k].z;
  assert.ok(up('cell') > 10 && up('board') > up('cell') && up('cam') > up('board') && up('cable') > up('cam') && up('screw') > up('cable'));
  assert.ok(up('screw') <= HEIGHT + 12.01);
  assert.equal(up('chip'), up('board')); assert.equal(up('lens'), up('cam')); // samen op weg
  assert.equal(up('plate'), 0); assert.equal(up('rim'), 0); // hoort bij het frame
  for (const k of [0.6, 0.3, 0.1, 0]) x.set(k);
  for (const k in parts) assert.ok(at(parts[k]).distanceTo(before[k]) < 1e-9, k);
});

test('offset volgt het onderdeel, ook in een gespiegelde helft', () => {
  const straight = explode(make().inner, { W, H, lenses: [] }), mirror = explode(make().inner, { W, H, lenses: [], turn: 'y' }); straight.set(1); mirror.set(1);
  const a = straight.offset(36, 20).clone(), b = mirror.offset(W - 36, 20).clone();
  assert.ok(a.z > 10); assert.equal(b.z, -a.z); assert.equal(b.x, -a.x); assert.equal(b.y, a.y);
});
