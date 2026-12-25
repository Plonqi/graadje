/*
 * De reparatiemodus: het toestel stap voor stap uit elkaar halen.
 * Dit bestand houdt bij waar je bent en vult het scherm; het losmaken zelf doet stage.loosen().
 */
import { REPAIR } from './repair-steps.js';

/** De stappen van een toestel; leeg als het nog niet uit elkaar kan. */
export const stepsFor = (phone) => REPAIR[phone?.id] ?? [];

/** Waar je bent: `at` stappen zijn gedaan, dus steps[at] is aan de beurt. */
export function progress(steps) {
  let at = 0;
  const go = (n) => { const to = Math.min(steps.length, Math.max(0, n)), moved = to !== at; at = to; return moved; };
  return {
    get at() { return at; }, get done() { return at === steps.length; }, get step() { return steps[at]; },
    /** Alles wat nu los is, in de volgorde waarin het loskwam. */
    get loose() { return [...new Set(steps.slice(0, at).flatMap((s) => s.parts))]; },
    next: () => go(at + 1), back: () => go(at - 1), reset: () => go(0),
  };
}

/**
 * Het scherm uit index.html. onLoose krijgt steeds de hele lijst losse onderdelen, en bij verdergaan ook de stap die nu gebeurt.
 * onToggle: of de modus open is. onWrong: de stap die aan de beurt is.
 */
export function repairScreen({ onLoose, onToggle, onWrong }) {
  const $ = (id) => document.getElementById(id), root = $('repair');
  let steps = [], now = null;
  const show = () => {
    const { at, done, step } = now, last = steps.length;
    $('repair-count').textContent = done ? `Alle ${last} stappen gedaan` : `Stap ${at + 1} van ${last}`;
    $('repair-title').textContent = done ? 'Helemaal uit elkaar' : step.title;
    $('repair-text').textContent = done ? 'Met Terug zet je het laatste onderdeel terug, met Opnieuw alles.' : step.text;
    $('repair-tool').textContent = !step ? '' : step.tool ? `Gereedschap: ${step.tool}` : 'Met je vingers';
    $('repair-next').textContent = done ? 'Klaar' : 'Losmaken';
    [...$('repair-dots').children].forEach((dot, i) => { dot.className = i < at ? 'done' : i === at ? 'now' : ''; });
    // Een knop die uitgaat verliest de focus; geef die dan aan de hoofdknop
    const had = document.activeElement; for (const id of ['repair-back', 'repair-reset']) $(id).disabled = !at;
    if (had?.disabled) $('repair-next').focus({ preventScroll: true });
  };
  const move = (how, shown) => { const step = how === 'next' && !shown ? now?.step : null; if (now?.[how]()) { show(); onLoose(now.loose, step); } };
  const close = () => { if (!now) return; now = null; root.hidden = true; onLoose([]); onToggle(false); };
  $('repair-next').onclick = () => (now.done ? close() : move('next'));
  $('repair-back').onclick = () => move('back');
  $('repair-reset').onclick = () => move('reset');
  $('repair-close').onclick = close;
  return {
    get open() { return !!now; }, close,
    start(name, list) {
      steps = list; if (!steps.length || now) return;
      now = progress(steps); $('repair-phone').textContent = name;
      $('repair-dots').replaceChildren(...steps.map(() => document.createElement('i')));
      root.hidden = false; show(); onToggle(true); $('repair-next').focus({ preventScroll: true });
    },
    /** Op een onderdeel getikt: hoort het bij deze stap, dan komt het los. Anders wijst het podium aan wat eerst moet. */
    tap(part) { if (!now?.step) return; if (now.step.parts.includes(part)) move('next'); else onWrong(now.step); },
    /** Gereedschap losgelaten op een onderdeel. Zegt of het raak was. */
    use(tool, part) { if (!now?.step) return false; const fits = now.step.tool === tool && now.step.parts.includes(part); if (fits) move('next', true); else onWrong(now.step); return fits; },
  };
}
