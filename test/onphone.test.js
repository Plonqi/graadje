import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PHONES } from '../src/phones.js';
import { quad, cutouts } from '../src/onphone.js';

const close = (a, b, what) => assert.ok(Math.abs(a - b) < 1e-6, `${what}: ${a} is geen ${b}`);

test('quad legt de hoeken van het paneel precies op de hoeken van het scherm', () => {
  const w = 340, h = 720;
  for (const corners of [
    [{ x: 0, y: 0 }, { x: w, y: 0 }, { x: w, y: h }, { x: 0, y: h }], // recht ervoor
    [{ x: 40, y: 60 }, { x: 300, y: 20 }, { x: 320, y: 700 }, { x: 55, y: 650 }], // schuin, met diepte
    [{ x: 500, y: 40 }, { x: 510, y: 300 }, { x: 20, y: 330 }, { x: 15, y: 30 }], // op zijn kant
  ]) {
    const m = quad(w, h, corners); assert.equal(m.length, 16);
    for (const [i, [x, y]] of [[0, 0], [w, 0], [w, h], [0, h]].entries()) {
      const d = m[3] * x + m[7] * y + m[15];
      close((m[0] * x + m[4] * y + m[12]) / d, corners[i].x, `hoek ${i} x`); close((m[1] * x + m[5] * y + m[13]) / d, corners[i].y, `hoek ${i} y`);
    }
  }
});

test('de camera in het scherm blijft bij elke telefoon vrij', () => {
  for (const ph of PHONES) {
    const [W, H] = ph.size, cuts = cutouts(ph, typeof ph.bezel === 'number' ? ph.bezel : 1.5);
    assert.equal(cuts.length, ph.hole ? 1 : 0, ph.id);
    for (const [x, y] of cuts.flat()) {
      assert.ok(Number.isFinite(x) && Number.isFinite(y), `${ph.id}: geen getal`);
      assert.ok(Math.abs(x) <= W / 2 && y <= H / 2 && y > H / 2 - 16, `${ph.id}: camera staat op ${x.toFixed(1)}, ${y.toFixed(1)}`);
    }
  }
});
