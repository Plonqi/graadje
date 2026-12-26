/*
 * De intro: vier stappen met je eigen telefoon in de hoofdrol. Hij draait de mat op, gaat open,
 * kleurt op van koel naar warm en laat zien hoe je draait en inzoomt.
 * Speelt één keer vanzelf af voor wie Graadje nog niet kent, en daarna alleen vanuit Instellingen.
 * Wat je bij elke start ziet, staat in opening.js. Alles stopt vanzelf: na elke
 * beweging staat het beeld stil, want de app mag je telefoon niet opwarmen.
 */
import { t } from './taal.js';
import { glass } from './glass.js';
import { rampCss } from './heat.js';
import { el } from './widget.js';

const SEEN = 'intro-gezien';
/** Heeft deze gebruiker de intro al gehad? `known`: er waren al keuzes bewaard, dus het is geen nieuw iemand. */
export function introSeen(known) {
  try {
    let v = localStorage.getItem(SEEN);
    if (v === null) localStorage.setItem(SEEN, v = known ? '1' : '0'); // 0 = begonnen maar nog niet af: dan komt hij terug
    return v !== '0';
  } catch { return true; } // zonder opslag kwam hij elke keer terug
}

/** Bewegingen die je kunt afbreken. move roept fn(0 tot 1) aan bij elk beeld, en komt nooit klaar na stop(). */
export function mover(calm) {
  let turn = 0;
  const move = (ms, fn) => new Promise((ready) => {
    const mine = turn; if (calm) { fn(1); ready(); return; }
    let t0 = null;
    const step = (t) => { if (mine !== turn) return; t0 ??= t; const k = Math.min(1, (t - t0) / ms); fn(k); if (k < 1) requestAnimationFrame(step); else ready(); };
    requestAnimationFrame(step);
  });
  return { move, pause: (ms) => move(ms, () => {}), stop: () => { turn++; } };
}

export const TURN = Math.PI * 2, land = (t) => 1 - (1 - t) ** 4;
const soft = (t) => t * t * (3 - 2 * t);

const STEPS = [
  { title: t('Welkom bij Graadje', 'Welcome to Graadje'), text: t('Zie hoe warm je telefoon is, op elk onderdeel.', 'See how warm your phone is, part by part.') },
  { title: t('Kijk binnenin', 'Look inside'), text: t('De temperatuur staat op het onderdeel zelf. Zie je ± ervoor, dan is het een schatting.', 'The temperature is shown on the part itself. A ± in front means it is an estimate.') },
  { title: t('Zie de warmte', 'See the heat'), text: t('Hoe roder de kleur, hoe warmer die plek.', 'The redder the colour, the warmer the spot.') },
  { title: t('Pak hem vast', 'Pick it up'), text: t('Sleep om te draaien. Zoom in met twee vingers, of tik twee keer.', 'Drag to rotate. Zoom in with two fingers, or double-tap.') },
];

/**
 *  show(view, labels)  zet de weergave en de graden, zonder dat de keuze van de gebruiker verandert
 *  place(blend)        geeft de telefoon de ruimte van de intro (1) of van de app (0)
 *  done()              zet alles terug zoals de gebruiker het had
 */
export function makeIntro({ stage, calm, show, place, done }) {
  const body = document.body;
  const slides = STEPS.map(({ title, text }, i) => {
    const words = title.split(' ').map((w, n) => { const s = el('span', { textContent: w }); s.style.setProperty('--n', n); return s; });
    const head = el('h2', {}, ...words.flatMap((w, n) => (n ? [' ', w] : [w])));
    const s = el('div', { className: i ? 'slide' : 'slide hello' }, head, el('p', { textContent: text }));
    if (i === 0) s.prepend(el('img', { src: 'logo.webp', alt: '', width: 60, height: 60 }));
    if (i === 2) {
      const bar = el('i'); bar.style.background = `linear-gradient(90deg, ${Array.from({ length: 9 }, (_, n) => rampCss(n / 8)).join(', ')})`;
      s.append(el('div', { className: 'ramp' }, bar, el('span', { textContent: t('Koel', 'Cool') }), el('span', { textContent: t('Warm', 'Warm') }), el('span', { textContent: t('Te heet', 'Too hot') })));
    }
    return s;
  });
  const dots = STEPS.map(() => el('i')), next = el('button', { className: 'main', onclick: () => go(at + 1) }), skip = el('button', { className: 'skip', onclick: () => finish() }, el('span', { textContent: t('Overslaan', 'Skip') }));
  const text = el('div', { className: 'slides' }, ...slides); text.setAttribute('aria-live', 'polite');
  const dotRow = el('div', { className: 'dots' }, ...dots); dotRow.setAttribute('aria-hidden', 'true');
  const card = el('div', { className: 'card-intro', tabIndex: -1 }, text, el('div', { className: 'foot' }, dotRow, next));
  const fingers = [el('i', { className: 'finger' }), el('i', { className: 'finger' })];
  const root = el('div', { id: 'intro', hidden: true }, ...fingers, skip, card);
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', t('Kennismaken met Graadje', 'Getting to know Graadje'));
  body.append(root);
  glass(card, { bezel: 34, bend: 64, blur: 9, milk: 0.5, light: 0.66 }); glass(skip, { bezel: 20, bend: 34, blur: 2.4, milk: 0.4, light: 0.5 });

  let at = -1, on = false; const { move, pause, stop } = mover(calm);
  const rest = [...document.querySelectorAll('#stage, #top, #dock, #sheet')];

  const spin = (ms, by, curve = soft) => { const from = stage.to.yaw; return move(ms, (k) => { stage.to.yaw = from + by * curve(k); stage.kick(); }); };
  const finger = (n, x, y, down) => { fingers[n].style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; fingers[n].classList.toggle('down', down); };
  const lift = () => fingers.forEach((f) => f.classList.remove('down'));

  /** Eén veeg: de vinger gaat van links naar rechts en de telefoon draait een halve slag mee. */
  async function swipe() {
    const { x, y, w } = stage.spot(), from = stage.to.yaw, reach = Math.min(w * 0.42, 120);
    finger(0, x - reach, y, true); await pause(260);
    await move(1000, (k) => { finger(0, x - reach + 2 * reach * soft(k), y, true); stage.to.yaw = from + Math.PI * soft(k); stage.kick(); });
    lift(); await pause(420);
  }
  /** Twee vingers uit elkaar op de camera's, en weer naar elkaar toe. */
  async function pinch() {
    const c = stage.where('camera'), { x, y } = c ?? stage.spot(), most = 2.3;
    const grip = (k) => { const d = 22 + 52 * k; finger(0, x - d * 0.7, y + d * 0.7, true); finger(1, x + d * 0.7, y - d * 0.7, true); stage.zoomTo(1 + (most - 1) * k, x, y); };
    grip(0); await pause(260); await move(900, (k) => grip(soft(k))); await pause(650); await move(800, (k) => grip(1 - soft(k)));
    lift(); stage.zoomOut();
  }

  const ACTS = [
    async (first) => {
      show('outside', false);
      if (first && !calm) { // de telefoon komt draaiend van onderen de mat op
        const { yaw } = stage.to; stage.rise = 1; stage.to.yaw = stage.now.yaw = yaw - TURN;
        await move(1700, (k) => { stage.rise = 1 - land(k); stage.to.yaw = yaw - TURN * (1 - land(k)); stage.aim(); stage.kick(); });
      } else await spin(1500, TURN);
    },
    async () => { show('inside', false); await pause(950); body.classList.add('popping'); show('inside', true); stage.wake(1600); },
    async () => { show('heat', false); stage.cool(); await pause(500); await spin(2600, 0.3, (k) => Math.sin(k * TURN)); },
    async () => { show('outside', false); if (calm) return; await pause(700); await swipe(); await swipe(); await pinch(); },
  ];

  function clean() { // breek af wat er nog bezig was
    stop(); lift(); body.classList.remove('popping');
    if (stage.rise) { stage.rise = 0; stage.aim(); }
    if (stage.zoom > 1) stage.zoomOut();
  }
  function go(n, first = false) {
    if (!on) return;
    if (n < 0) return;
    if (n >= STEPS.length) { finish(); return; }
    clean(); at = n;
    slides.forEach((s, i) => { s.classList.toggle('on', i === n); s.classList.toggle('past', i < n); s.setAttribute('aria-hidden', i !== n); });
    dots.forEach((d, i) => d.classList.toggle('on', i === n));
    next.textContent = n === STEPS.length - 1 ? t('Aan de slag', 'Get started') : t('Verder', 'Next'); root.dataset.step = n;
    stage.face(n === 1 ? 'parts' : 'back');
    ACTS[n](first); stage.wake(900);
  }
  function finish() {
    if (!on) return;
    on = false; clean(); try { localStorage.setItem(SEEN, '1'); } catch { /* geen opslag */ }
    root.classList.remove('on'); for (const e of rest) e.inert = false;
    body.classList.remove('touring'); body.classList.add('arriving');
    stage.face('back'); done();
    move(800, (k) => place(1 - soft(k))).then(() => { root.hidden = true; body.classList.remove('arriving'); });
    stage.wake(1200);
  }

  // Tikken naast de kaart gaat verder, vegen gaat heen en terug
  let from = null;
  root.addEventListener('pointerdown', (e) => { from = e.target.closest('button') ? null : [e.clientX, e.clientY, card.contains(e.target)]; });
  root.addEventListener('pointercancel', () => { from = null; });
  root.addEventListener('pointerup', (e) => {
    if (!from) return; const dx = e.clientX - from[0], dy = e.clientY - from[1], still = Math.hypot(dx, dy) < 10, inCard = from[2]; from = null;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) { if (dx > 0) go(at - 1); else if (at < STEPS.length - 1) go(at + 1); } else if (still && !inCard && at < STEPS.length - 1) go(at + 1);
  });
  addEventListener('keydown', (e) => {
    if (!on) return;
    if (e.key === 'Escape') finish(); else if (e.key === 'ArrowRight') go(Math.min(at + 1, STEPS.length - 1)); else if (e.key === 'ArrowLeft') go(at - 1); else return;
    e.preventDefault();
  });

  return {
    get on() { return on; },
    card,
    /** first: bij het openen van de app, als de telefoon nog niet in beeld is. */
    start(first = false) {
      if (on) return;
      on = true; stop(); root.hidden = false; for (const e of rest) e.inert = true;
      body.classList.remove('arriving'); body.classList.add('touring'); stage.setFold(false, true);
      if (first) place(1); else glide();
      void root.offsetWidth; root.classList.add('on'); card.focus({ preventScroll: true }); go(0, first);
    },
    /** De terugknop van Android: een stap terug, en bij de eerste stap klaar. */
    back() { if (!on) return false; if (at > 0) go(at - 1); else finish(); return true; },
  };

  /** Schuift de telefoon vanuit de app naar zijn plek in de intro; loopt door als je snel verder tikt. */
  function glide() {
    if (calm) { place(1); return; }
    let t0 = null; const step = (t) => { if (!on) return; t0 ??= t; const k = Math.min(1, (t - t0) / 700); place(soft(k)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
}
