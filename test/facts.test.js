// Het infomenu: heeft elk toestel zijn feitjes, in twee talen en kort genoeg om te lezen?
import test from 'node:test';
import assert from 'node:assert/strict';
import { FACTS } from '../src/facts.js';
import { PHONES, DEFAULT_ID } from '../src/phones.js';

const DUTCH = /\b(de|het|een|van|niet|zijn|wordt|worden|je|jouw|met|voor|naar|dit|dat|bij|uit|kleur|batterij|scherm)\b/i;

test('elk toestel heeft een verhaal, behalve de standaardtelefoon', () => {
  assert.deepEqual(Object.keys(FACTS).sort(), PHONES.map((p) => p.id).filter((id) => id !== DEFAULT_ID).sort());
});

test('elk verhaal is compleet, kort en in twee talen', () => {
  for (const [id, { since, gram, mah, known, tales }] of Object.entries(FACTS)) {
    assert.match(since, /^20\d\d-(0[1-9]|1[0-2])$/, id);
    assert.ok(gram > 130 && gram < 300, `${id}: gewicht`); assert.ok(mah > 2500 && mah < 10000, `${id}: batterij`);
    assert.equal(tales.length, 3, id);
    for (const both of [known.map((s) => ['', s]), ...tales]) {
      assert.equal(both.length, 2, id); assert.notDeepEqual(both[0], both[1], id);
      for (const [head, text, more] of both) { assert.ok(text && more === undefined && head.length <= 42 && text.length <= 125, `${id}: ${head} ${text}`); assert.match(text, /[.!?]$/, id); }
      assert.doesNotMatch(both[1].join(' '), DUTCH, id);
    }
  }
});
