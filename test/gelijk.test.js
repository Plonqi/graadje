/*
 * De waarschuwing en de widgets rekenen in Java (Heat.java, Info.java), de app in JavaScript.
 * Deze voorbeelden leggen de uitkomst van JavaScript vast; GelijkTest.java controleert Java ermee.
 * Iets aan heat.js of info.js veranderd? Draai dan: BIJWERKEN=1 npm test
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { readParts, rampRgb } from '../src/heat.js';
import { INFO, TRACKS, infoOf, numberOf, tipOf } from '../src/info.js';
import { SCENES } from '../src/source.js';

const file = new URL('../android/app/src/test/resources/gelijk.json', import.meta.url);
const DUMP = `Cached temperatures:
\tTemperature{mValue=41.0, mType=0, mName=AP, mStatus=0}
\tTemperature{mValue=-273.0, mType=5, mName=PA, mStatus=0}
HAL Ready: true
Current temperatures from HAL:
\tTemperature{mValue=52.6, mType=0, mName=AP, mStatus=0}
\tTemperature{mValue=49.1, mType=1, mName=GPU, mStatus=0}
\tTemperature{mValue=37.5, mType=4, mName=USB, mStatus=0}
\tTemperature{mValue=36.2, mType=11, mName=SUBBAT, mStatus=0}`;
const samples = [
  ...SCENES.map(({ id, name, ...s }) => s),
  { battery: { temp: -3.5, level: 9, charging: false }, brightness: 0 },
  { battery: { temp: 48.8, level: 100, charging: true, wireless: true, current: -900, volt: 4.35 }, cores: [{ cur: 900, min: 300, max: 2400 }, { cur: 2400, min: 500, max: 2400 }, { cur: 0, min: 1, max: 2 }], brightness: 0.8, headroom: 1.3, zones: [] },
  { battery: { temp: 30.1, level: 50, charging: true }, thermal: DUMP, cores: [], brightness: 1 },
  { battery: { temp: 33.3 }, zones: [{ type: 'cpu-0-0', temp: '51200' }, { type: 'CPU-1', temp: '612' }, { type: 'usb-therm', temp: '35' }, { type: 'cam-flash', temp: '0' }, { type: 'xo-therm', temp: '40000' }, { type: 'ddr', temp: '44100' }] },
  { battery: {}, zones: [{ type: 'battery', temp: '37250' }], brightness: 0.8 },
  { battery: {}, brightness: 0.2 },
];
// Dezelfde teksten in het Engels: de taal ligt vast zodra taal.js is geladen, dus dat rekent een tweede Node uit
const english = (peaks) => JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', `
  globalThis.graadjeTaal = 'en';
  const { readParts } = await import('${new URL('../src/heat.js', import.meta.url)}'), { INFO, infoOf, tipOf } = await import('${new URL('../src/info.js', import.meta.url)}');
  const { samples, peaks } = JSON.parse((await import('node:fs')).readFileSync(0, 'utf8'));
  console.log(JSON.stringify(samples.map((s, i) => { const parts = readParts(s); return { tip: tipOf(s), info: Object.fromEntries(INFO.map(({ id }) => { const { value, label, color } = infoOf(id, parts, s, peaks[i] ?? undefined); return [id, [value, label, color]]; })) }; })));
`], { input: JSON.stringify({ samples, peaks }) }));
const peaks = [41.25, null, 29.9, 44, 12, 48.8, 30.1, 38, 55, null];
const en = english(peaks);
const cases = samples.map((sample, i) => {
  const parts = readParts(sample), peak = peaks[i] ?? undefined;
  return {
    sample, peak: peaks[i], tip: tipOf(sample),
    parts: parts && Object.fromEntries(parts.map((p) => [p.id, [p.temp, p.measured, p.level, rampRgb(p.level)]])),
    number: Object.fromEntries(TRACKS.map(({ id }) => [id, numberOf(id, parts, sample)])),
    info: Object.fromEntries(INFO.map(({ id }) => { const { value, label, color } = infoOf(id, parts, sample, peak); return [id, [value, label, color]]; })),
    tipEn: en[i].tip, infoEn: en[i].info,
  };
});

test('Java-voorbeelden kloppen nog met heat.js en info.js', () => {
  const text = `${JSON.stringify(cases, null, 1)}\n`;
  if (process.env.BIJWERKEN) writeFileSync(file, text);
  assert.equal(readFileSync(file, 'utf8'), text, 'draai BIJWERKEN=1 npm test');
});
