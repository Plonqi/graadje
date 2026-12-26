/*
 * Wat er op een widget kan staan, wat de app kan bijhouden, en de tip bij een waarschuwing.
 * Info.java doet hetzelfde als de app dicht is; test/gelijk.test.js bewaakt dat ze gelijk blijven.
 */
import { t } from './taal.js';
import { PARTS, partById, hottest, levelOf, rampRgb, fmt, loadOf } from './heat.js';

export const INFO = [
  { id: 'hottest', name: t('Warmste onderdeel', 'Hottest part') },
  ...PARTS.map(({ id, name }) => ({ id, name })),
  { id: 'peak', name: t('Hoogste van vandaag', 'Today’s high') },
  { id: 'level', name: t('Batterijlading', 'Battery level') },
  { id: 'watt', name: t('Laadvermogen', 'Charging power') },
];
/** Wat de app kan bijhouden voor Verloop. */
export const TRACKS = INFO.filter((x) => x.id !== 'hottest' && x.id !== 'peak');
export const DEFAULTS = { false: ['battery'], true: ['battery', 'soc'] }; // klein, breed

const rgb = (level) => rampRgb(level);

/** De waarde als getal, of null als die onbekend is. */
export function numberOf(id, parts, sample) {
  const b = sample?.battery ?? {};
  if (id === 'level') return b.level >= 0 ? b.level : null;
  if (id === 'watt') return b.charging && b.current && b.volt ? Math.abs(b.current / 1000) * b.volt : 0;
  return parts?.find((x) => x.id === id)?.temp ?? null;
}
/** Een bijgehouden waarde als tekst; van een schatting tonen we geen cijfers achter de komma. */
export const say = (id, v, measured = true) => (id === 'level' ? `${Math.round(v)}%` : id === 'watt' ? `${Math.round(v)} W` : measured ? `${fmt(v)}°` : `±${fmt(v, false)}°`);

/** { value, label, color } — color null = geen temperatuur, dus geen bolletje */
export function infoOf(id, parts, sample, peak) {
  if (id === 'level' || id === 'watt') { const v = numberOf(id, parts, sample); return { value: v === null ? '–' : say(id, v), label: id === 'level' ? t('Lading', 'Level') : t('Laden', 'Charging'), color: null }; }
  if (id === 'peak') return Number.isFinite(peak) ? { value: `${fmt(peak)}°`, label: t('Hoogste', 'High'), color: rgb(levelOf(partById('battery'), peak)) } : { value: '–', label: t('Hoogste', 'High'), color: null };
  const p = parts && (id === 'hottest' ? hottest(parts) : parts.find((x) => x.id === id));
  if (!p) return { value: '–', label: partById(id)?.name ?? t('Warmste', 'Hottest'), color: null };
  return { value: say(p.id, p.temp, p.measured), label: p.name, color: rgb(p.level) };
}

/** Wat helpt nu het meest tegen de hitte? */
export function tipOf(sample) {
  const b = sample?.battery ?? {};
  if (b.charging) return b.wireless ? t('Haal hem van de draadloze lader en laat hem even afkoelen.', 'Take it off the wireless charger and let it cool down.') : t('Haal de lader eruit tot hij is afgekoeld.', 'Unplug the charger until it has cooled down.');
  if ((sample?.load ?? loadOf(sample?.cores) ?? 0) > 0.6) return t('Sluit even je spelletje of andere zware apps.', 'Close your game or other demanding apps for a while.');
  if ((sample?.brightness ?? 0) > 0.75) return t('Zet je scherm minder fel en leg hem uit de zon.', 'Lower your screen brightness and keep it out of the sun.');
  return t('Leg hem op een koele plek en haal het hoesje er even af.', 'Put it somewhere cool and take the case off for a while.');
}
