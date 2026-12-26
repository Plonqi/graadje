import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { SOUNDS } from '../src/sound.js';

test('elk seintje van het podium heeft een geluid', async () => {
  const stage = await readFile(new URL('../src/stage.js', import.meta.url), 'utf8'), names = new Set();
  for (const [, inside] of stage.matchAll(/onCue\??\.?\(([^;]*?)\);/g)) for (const [, n] of inside.matchAll(/'(\w+)'/g)) names.add(n);
  assert.ok(names.size >= 10, [...names].join()); for (const n of names) assert.equal(typeof SOUNDS[n], 'function', n);
});
