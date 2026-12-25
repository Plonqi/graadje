/*
 * De reparatiemodus: het toestel stap voor stap uit elkaar halen.
 * Dit bestand houdt bij waar je bent en vult het scherm; het losmaken zelf doet stage.loosen().
 */
import { REPAIR } from './repair-steps.js';

/** De stappen van een toestel; leeg als het nog niet uit elkaar kan. */
export const stepsFor = (phone) => REPAIR[phone?.id] ?? [];

/**
 * Waar je bent: `at` stappen zijn helemaal gedaan, dus steps[at] is aan de beurt, en `taken` is wat je daarvan al los hebt.
 * `needs` geeft per onderdeel wat er eerst af moet (zie loose.js).
 */
export function progress(steps, needs = () => []) {
  let at = 0, taken = [];
  const go = (n) => { const to = Math.min(steps.length, Math.max(0, n)), moved = to !== at || !!taken.length; at = to; taken = []; return moved; };
  const loose = () => [...new Set([...steps.slice(0, at).flatMap((s) => s.parts), ...taken])];
  return {
    get at() { return at; }, get done() { return at === steps.length; }, get step() { return steps[at]; }, get taken() { return taken.length; },
    /** Alles wat nu los is, in de volgorde waarin het loskwam. */
    get loose() { return loose(); },
    next: () => go(at + 1), reset: () => go(0),
    /**
     * Eén onderdeel zelf losmaken, of weer terugzetten als het al los is. Terugzetten kan binnen de stap waar je mee bezig bent;
     * heb je daar nog niets van los, dan binnen de stap ervoor. Zegt 'los', 'terug', een lijst van wat eerst moet, of null (hoort niet bij deze stap).
     * `look`: alleen vragen wat er zou gebeuren.
     */
    take(part, look) {
      const out = loose();
      if (out.includes(part)) {
        const from = taken.length ? at : at - 1; if (!steps[from]?.parts.includes(part)) return null;
        const first = steps[from].parts.filter((q) => out.includes(q) && needs(q).includes(part)); if (first.length) return first;
        if (look) return 'terug';
        if (!taken.length) { at = from; taken = steps[from].parts.filter((q) => q !== part); } else taken = taken.filter((q) => q !== part);
        return 'terug';
      }
      if (!steps[at]?.parts.includes(part)) return null;
      const first = needs(part).filter((q) => !out.includes(q)); if (first.length) return first;
      if (look) return 'los';
      taken.push(part); if (steps[at].parts.every((q) => taken.includes(q))) go(at + 1);
      return 'los';
    },
  };
}

const bolt = (part) => part.startsWith('screw-');
/** Welk gereedschap je voor dit onderdeel van een stap nodig hebt. Zitten er schroefjes in de stap, dan til je de rest er met je vingers uit. */
export const toolFor = (step, part) => (bolt(part) || !step.parts.some(bolt) ? step.tool ?? null : null);

/**
 * Het scherm uit index.html. Je doet alles zelf: het goede gereedschap pakken en op elk schroefje en onderdeel tikken.
 * onLoose krijgt steeds de hele lijst losse onderdelen, en als er gereedschap bij te zien moet zijn ook { tool, parts }.
 * onToggle: of de modus open is. onWrong: welk gereedschap je nodig hebt en wat eerst moet. held: wat je in je hand hebt.
 */
export function repairScreen({ onLoose, onToggle, onWrong, needs, held }) {
  const $ = (id) => document.getElementById(id), root = $('repair');
  let steps = [], now = null, back = false; // back = je bent aan het terugzetten
  const show = () => {
    const { at, taken, loose } = now, last = steps.length; if (!at && !taken) back = false;
    const done = now.done && !back, cur = back && !taken ? at - 1 : at, step = done ? null : steps[cur];
    $('repair-count').textContent = done ? `Alle ${last} stappen gedaan` : `Stap ${cur + 1} van ${last}${back ? ', terugzetten' : ''}`;
    $('repair-title').textContent = done ? 'Helemaal uit elkaar' : step.title;
    $('repair-text').textContent = done ? 'Zet het zelf weer in elkaar: tik op wat er het laatst uit kwam.' : back ? `Tik op het onderdeel om het terug te zetten${step.parts.some(bolt) ? ', en daarna op de schroefjes' : ''}.` : step.text;
    let tool = '';
    if (step) {
      const left = step.parts.filter((q) => loose.includes(q) === back), rest = left.filter((q) => !bolt(q)), screws = left.length - rest.length;
      const next = (back ? rest[0] ?? left[0] : left.find(bolt) ?? left[0]) ?? step.parts[0], need = toolFor(step, next);
      tool = `${need ? `Gereedschap: ${need}` : 'Met je vingers'}${bolt(next) && screws > 1 ? `, nog ${screws}` : ''}`;
    }
    $('repair-tool').textContent = tool;
    // De knop is er om te sluiten als alles eruit is. Daarvoor is hij alleen te bereiken met het toetsenbord
    $('repair-next').textContent = done ? 'Klaar' : 'Doe deze stap'; $('repair-next').classList.toggle('spare', !done);
    [...$('repair-dots').children].forEach((dot, i) => { dot.className = i < cur || done ? 'done' : i === cur ? 'now' : ''; });
    // Een knop die uitgaat verliest de focus; geef die dan aan het kruisje
    const had = document.activeElement; $('repair-reset').disabled = !at && !taken;
    if (had?.disabled) $('repair-close').focus({ preventScroll: true });
  };
  /** Eén onderdeel los- of vastmaken. `dragged`: het gereedschap dat je er zelf heen sleepte. */
  const take = (part, dragged) => {
    const what = now.take(part, true);
    if (what !== 'los' && what !== 'terug') { const step = now.step; if (step) onWrong({ tool: null, parts: what ?? step.parts.filter((q) => !now.loose.includes(q)) }); return false; }
    const step = what === 'los' || now.taken ? now.step : steps[now.at - 1], need = toolFor(step, part);
    if (need && (dragged ?? held()) !== need) { onWrong({ tool: need, parts: [part] }); $('repair-tool').textContent = `Pak eerst de ${need}`; return false; }
    now.take(part); back = what === 'terug'; show(); onLoose(now.loose, !dragged && need ? { tool: need, parts: [part] } : null); return true;
  };
  const close = () => { if (!now) return; now = null; root.hidden = true; onLoose([]); onToggle(false); };
  $('repair-next').onclick = () => { if (now.done && !back) return close(); const { step } = now; back = false; now.next(); show(); onLoose(now.loose, step?.tool ? step : null); };
  $('repair-reset').onclick = () => { back = false; now.reset(); show(); onLoose([]); };
  $('repair-close').onclick = close;
  return {
    get open() { return !!now; }, close,
    start(name, list) {
      steps = list; if (!steps.length || now) return;
      now = progress(steps, needs); back = false; $('repair-phone').textContent = name;
      $('repair-dots').replaceChildren(...steps.map(() => document.createElement('i')));
      root.hidden = false; show(); onToggle(true); $('repair-close').focus({ preventScroll: true });
    },
    /** Op een onderdeel getikt: dat ene komt los of gaat terug, als je het goede gereedschap hebt. */
    tap(part) { if (now) take(part); },
    /** Gereedschap losgelaten op een onderdeel. Zegt of het raak was. */
    use(tool, part) { return !!now && take(part, tool); },
  };
}
