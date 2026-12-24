/*
 * Wat er op een widget kan staan, en de tip bij een waarschuwing.
 * Info.java doet hetzelfde als de app dicht is; test/gelijk.test.js bewaakt dat ze gelijk blijven.
 */
import { PARTS, partById, hottest, levelOf, rampRgb, fmt, loadOf } from './heat.js';

export const INFO = [
  { id: 'hottest', name: 'Warmste onderdeel' },
  ...PARTS.map(({ id, name }) => ({ id, name })),
  { id: 'peak', name: 'Hoogste van vandaag' },
  { id: 'level', name: 'Batterijlading' },
  { id: 'watt', name: 'Laadvermogen' },
];
export const DEFAULTS = { false: ['battery'], true: ['battery', 'soc'] }; // klein, breed

const rgb = (level) => rampRgb(level);

/** { value, label, color } — color null = geen temperatuur, dus geen bolletje */
export function infoOf(id, parts, sample, peak) {
  const b = sample?.battery ?? {};
  if (id === 'level') return { value: b.level >= 0 ? `${b.level}%` : '–', label: 'Lading', color: null };
  if (id === 'watt') return { value: b.charging && b.current && b.volt ? `${Math.round(Math.abs(b.current / 1000) * b.volt)} W` : '0 W', label: 'Laden', color: null };
  if (id === 'peak') return Number.isFinite(peak) ? { value: `${fmt(peak)}°`, label: 'Hoogste', color: rgb(levelOf(partById('battery'), peak)) } : { value: '–', label: 'Hoogste', color: null };
  const p = parts && (id === 'hottest' ? hottest(parts) : parts.find((x) => x.id === id));
  if (!p) return { value: '–', label: partById(id)?.name ?? 'Warmste', color: null };
  return { value: p.measured ? `${fmt(p.temp)}°` : `±${fmt(p.temp, false)}°`, label: p.name, color: rgb(p.level) };
}

/** Wat helpt nu het meest tegen de hitte? */
export function tipOf(sample) {
  const b = sample?.battery ?? {};
  if (b.charging) return b.wireless ? 'Haal hem van de draadloze lader en laat hem even afkoelen.' : 'Haal de lader eruit tot hij is afgekoeld.';
  if ((sample?.load ?? loadOf(sample?.cores) ?? 0) > 0.6) return 'Sluit even je spelletje of andere zware apps.';
  if ((sample?.brightness ?? 0) > 0.75) return 'Zet je scherm minder fel en leg hem uit de zon.';
  return 'Leg hem op een koele plek en haal het hoesje er even af.';
}
