/*
 * De reparatiemodus: het toestel handeling voor handeling uit elkaar halen en weer in elkaar zetten.
 * Dit bestand houdt bij waar je bent en vult de kaart; wat je met je vinger en het gereedschap doet, staat in work.js.
 */
import { REPAIR } from './repair-steps.js';

/** De stappen van een toestel; leeg als het nog niet uit elkaar kan. */
export const stepsFor = (phone) => REPAIR[phone?.id] ?? [];

/**
 * Waar je bent. De groepjes van alle stappen staan achter elkaar; `at` daarvan zijn klaar. `back` = je bent aan het terugzetten:
 * dan is het laatste groepje aan de beurt, en doe je zijn `back`-groepjes een voor een. `did` is wat er van het huidige groepje al is.
 */
export function progress(steps) {
  const all = steps.flatMap((s, step) => s.acts.map((a) => ({ ...a, step })));
  let at = 0, back = false, sub = 0, did = [];
  // Wat je niet terug hoeft te doen, slaat terugzetten over
  const skip = () => { while (at && !all[at - 1].back) at -= 1; if (!at) back = false; };
  const turn = (to) => { back = to; sub = 0; did = []; if (back) skip(); };
  return {
    all, get at() { return at; }, get back() { return back; }, get did() { return did; },
    get done() { return at === all.length; },
    /** Wat er nu aan de beurt is. */
    get act() { return back ? all[at - 1]?.back[sub] : all[at]; },
    get step() { return all[back ? at - 1 : at]?.step ?? steps.length; },
    /** Omdraaien kan niet halverwege een groepje. */
    get canTurn() { return !did.length && !sub && at > 0 && at < all.length; },
    turn() { if (this.canTurn) turn(!back); },
    reset() { at = 0; turn(false); },
    /** Eén handeling gedaan. Nee als hij niet aan de beurt is. */
    do(item) {
      const a = this.act; if (!a?.items.includes(item) || did.includes(item)) return false;
      did.push(item); if (did.length < a.items.length) return true;
      did = [];
      if (back) { if (++sub === all[at - 1].back.length) { sub = 0; at -= 1; skip(); } } else if (++at === all.length) turn(true);
      return true;
    },
    /** Wat er allemaal gedaan is: elk paar [do, item], in volgorde. */
    get history() {
      const out = []; const add = (a, items = a.items) => { for (const q of items) out.push([a.do, q]); };
      for (let i = 0; i < at - (back ? 1 : 0); i++) add(all[i]);
      if (back && at) { const g = all[at - 1]; add(g); for (let i = 0; i < sub; i++) add(g.back[i]); add(g.back[sub], did); } else if (at < all.length) add(all[at], did);
      return out;
    },
  };
}

/** Uit de geschiedenis: hoe het toestel er nu bij ligt. */
export function looks(history) {
  const out = new Set(), popped = new Set(), tabs = new Set(), cut = new Set(), glue = new Set(); let cup = false, peel = false, off = false, clean = new Set();
  for (const [does, item] of history) {
    const [part, where] = item.split('@');
    if (does === 'knop') off = !off;
    else if (does === 'zuig') cup = true;
    else if (does === 'trek') peel = true;
    else if (does === 'snij') cut.add(where);
    else if (does === 'veeg') clean.add(where);
    else if (does === 'plak') glue.add(where);
    else if (does === 'til' || does === 'draai') { out.add(part); if (part === 'back') { cup = peel = false; } }
    else if (does === 'leg' || does === 'vast') { out.delete(part); if (part === 'back') { cut.clear(); } if (part === 'battery') tabs.clear(); }
    else if (does === 'wip') popped.add(item);
    else if (does === 'klik') popped.delete(item);
    else if (does === 'lipje') tabs.add(where);
    else if (does === 'druk' && part === 'back') { glue.clear(); clean = new Set(); }
  }
  return { out: [...out], popped: [...popped], tabs: [...tabs], cut: [...cut], glue: [...glue], clean: [...clean], cup, peel, off };
}

/**
 * Het scherm uit index.html: de kaart met wat je nu moet doen. Het doen zelf gebeurt in work.js.
 * onState krijgt na elke verandering de stand (progress) en hoe het toestel erbij ligt; onToggle of de modus open is.
 */
export function repairScreen({ onState, onToggle, how }) {
  const $ = (id) => document.getElementById(id), root = $('repair');
  let steps = [], now = null, said = '';
  const bolts = (a) => a.items[0].startsWith('screw-');
  const toolLine = () => {
    const a = now.act; if (!a) return '';
    const left = a.items.length - now.did.length;
    return `${how?.() ?? (a.tool ? `Gereedschap: ${a.tool}` : 'Met je vingers')}${a.items.length > 1 ? ` (nog ${left})` : ''}`;
  };
  const show = () => {
    const a = now.act, cur = now.step, done = now.done, last = steps.length;
    said = '';
    $('repair-count').textContent = done ? 'Helemaal uit elkaar, nu zelf weer in elkaar' : `Stap ${cur + 1} van ${last}${now.back ? ', terugzetten' : ''}`;
    $('repair-title').textContent = steps[cur].title;
    $('repair-text').textContent = a.text;
    $('repair-tool').textContent = toolLine();
    // Voor het toetsenbord: een knop die het groepje voor je doet; verder ben je het zelf
    $('repair-next').textContent = 'Doe dit';
    [...$('repair-dots').children].forEach((dot, i) => { dot.className = i < cur || done ? 'done' : i === cur ? 'now' : ''; });
    $('repair-turn').textContent = now.back ? 'Weer uit elkaar' : 'Terugzetten'; $('repair-turn').hidden = done || !now.canTurn;
    const had = document.activeElement; $('repair-reset').disabled = !now.at && !now.did.length;
    if (had?.disabled || had?.hidden) $('repair-close').focus({ preventScroll: true });
  };
  const changed = () => { show(); onState(now, looks(now.history)); };
  const close = () => { if (!now) return; now = null; root.hidden = true; onState(null, looks([])); onToggle(false); };
  $('repair-next').onclick = () => { const a = now.act; for (const q of a.items) if (now.act === a) now.do(q); changed(); };
  $('repair-turn').onclick = () => { now.turn(); changed(); };
  $('repair-reset').onclick = () => { now.reset(); changed(); };
  $('repair-close').onclick = close;
  return {
    get open() { return !!now; }, get now() { return now; }, close,
    start(name, list) {
      steps = list; if (!steps.length || now) return;
      now = progress(steps); $('repair-phone').textContent = name;
      $('repair-dots').replaceChildren(...steps.map(() => document.createElement('i')));
      root.hidden = false; onToggle(true); changed(); $('repair-close').focus({ preventScroll: true });
    },
    /** Eén handeling is gelukt. */
    did(item) { if (!now?.do(item)) return false; changed(); return true; },
    /** Even iets zeggen op de regel van het gereedschap; leeg zet hem terug. */
    say(text = '') { if (now && text !== said) { said = text; $('repair-tool').textContent = text || toolLine(); } },
    /** Houd de uitleg bij met wat je in je hand hebt, zolang er geen bericht staat. */
    refresh() { if (!now || said) return; const line = toolLine(), el = $('repair-tool'); if (el.textContent !== line) el.textContent = line; },
  };
}
