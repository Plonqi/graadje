import test from 'node:test';
import assert from 'node:assert/strict';
import { strips, bow, letters, beat, PLAY, Lights } from '../src/lights.js';
import { PHONES } from '../src/phones.js';

const area = (p) => Math.abs(p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0) / 2);

test('een lichtstrip valt uiteen in even grote vakjes', () => {
  const line = bow(38, 37, 31, 198, 240), one = strips(line, 2.2, 1, false), many = strips(line, 2.2, 20, false);
  assert.equal(many.length, 20);
  const sum = many.reduce((s, p) => s + area(p), 0); assert.ok(Math.abs(sum - area(one[0])) < 0.3, `${sum} tegen ${area(one[0])}`);
  for (const p of many) { assert.ok(Math.abs(area(p) - sum / 20) < 0.15); for (const q of p.flat()) assert.ok(Number.isFinite(q)); }
});

test('graden, batterij en klok passen op de ronde schermpjes', () => {
  for (const n of [13, 25]) for (const rows of [['34°'], ['100%'], ['7%'], ['23', '58']]) {
    const on = letters(rows, n); assert.ok(on.size > 8);
    for (const i of on) assert.ok(Math.hypot((i % n) - (n - 1) / 2, Math.floor(i / n) - (n - 1) / 2) <= n / 2 + 0.05, `${rows} valt buiten de rand bij ${n}`);
  }
});

test('het spel van de lichten begint donker en eindigt met alles aan', () => {
  for (const at of [0, 0.5, 1]) { assert.ok(beat(at, 1.9) < 0.6); assert.equal(beat(at, PLAY), 1); for (let t = 0; t < PLAY; t += 0.05) { const v = beat(at, t); assert.ok(v >= 0 && v <= 1); } }
});

test('bij het laden brandt de strip tot hoe vol de batterij is', () => {
  const l = new Lights(), got = []; for (let i = 0; i < 10; i++) l.lamps.push({ at: 0, meter: i / 10, set: (v) => { got[i] = v; } });
  l.level = 0.45; l.apply(); assert.equal(got.filter((v) => v > 0.5).length, 5);
  l.level = null; l.apply(); assert.ok(got.every((v) => v === 1)); l.on = 0; l.apply(); assert.ok(got.every((v) => v === 0));
});
