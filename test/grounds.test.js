// De achtergronden: bij elke keuze horen twee foto's in de juiste maat, een plaatje en een loslopend script in web/.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { GROUNDS, groundById } from '../src/grounds.js';

const at = (file) => new URL(`../${file}`, import.meta.url);
/** Breedte en hoogte uit de kop van een webp zonder doorzichtigheid. */
const size = (file) => { const b = readFileSync(at(file)); assert.equal(b.toString('latin1', 12, 16), 'VP8 ', file); return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; };

test('elke achtergrond is compleet', () => {
  assert.equal(GROUNDS[0].id, 'blauw', 'zonder keuze ligt de blauwe mat er');
  assert.equal(groundById('bestaat niet').id, 'blauw'); assert.equal(groundById(undefined).id, 'blauw');
  assert.equal(new Set(GROUNDS.map((g) => g.id)).size, GROUNDS.length);
  for (const g of GROUNDS) {
    for (const k of ['color', 'glow', 'drop']) assert.match(g[k], /^#[0-9a-f]{6}$/, `${g.id} ${k}`);
    assert.ok(g.shade.length === 3 && g.dim > 0 && g.dim < 0.5 && g.name, g.id);
    assert.deepEqual(size(`src/mat/menu-${g.id}.webp`), [240, 240]); assert.ok(existsSync(at(`web/mat/${g.id}.webp`)));
    if (g.id === 'blauw') continue;
    for (const [form, ratio] of [['staand', 1086 / 390], ['liggend', 900 / 1440]]) { // de maten waar src/mat.js op rekent
      const [w, h] = size(`src/mat/${g.id}-${form}.webp`); assert.ok(Math.abs(h / w - ratio) < 0.002, `${g.id} ${form}`);
      const js = readFileSync(at(`web/mat/${g.id}-${form}.js`), 'utf8');
      assert.ok(js.startsWith(`graadjeFoto('${g.id}-${form}','data:image/webp;base64,`)); assert.ok(js.includes(readFileSync(at(`src/mat/${g.id}-${form}.webp`), 'base64')), 'draai npm run build');
    }
  }
  for (const form of ['staand', 'liggend']) { // de werkbank van de reparatiemodus
    const [x0, y0, x1, y1] = JSON.parse(readFileSync(at('src/bench.json'), 'utf8'))[form].foto, [w, h] = size(`src/mat/bank-${form}.webp`); assert.ok(Math.abs(h / w - (y1 - y0) / (x1 - x0)) < 0.002, `werkbank ${form}`);
    assert.ok(readFileSync(at(`web/mat/bank-${form}.js`), 'utf8').includes(readFileSync(at(`src/mat/bank-${form}.webp`), 'base64')), 'draai npm run build');
  }
  assert.equal(readdirSync(at('web/mat')).length, GROUNDS.length * 3, 'de blauwe mat is een plaatje en twee werkbanken, elke andere achtergrond een plaatje en twee scripts; het gereedschap zit alleen op de blauwe mat');
});
