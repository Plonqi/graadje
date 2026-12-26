import { Stage } from './stage.js';
import { t, LANG, LOCALE, translatePage, setLanguage, justSwitched } from './taal.js';
import { PHONES, DEFAULT_ID, phoneById, detectPhone } from './phones.js';
import { how } from './how.js';
import { PARTS, partById, readParts, hottest, rampCss, fmt, loadOf, STATES } from './heat.js';
import { nativeSource, demoSource, SCENES } from './source.js';
import { drawChart, summary, tableRows } from './chart.js';
import { glass, watchGlass } from './glass.js';
import { paintMat } from './mat.js';
import { GROUNDS, groundById } from './grounds.js';
import { settingsMenu, toggle, choice } from './settings.js';
import { phoneScreen } from './onphone.js';
import { TRACKS, say } from './info.js';
import { makeIntro, introSeen, mover } from './intro.js';
import { hasStory, tellStory } from './story.js';
import { makeOpening } from './opening.js';
import { makeSound } from './sound.js';
import { el } from './widget.js';

translatePage();
const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const native = window.GraadjeNative;
const source = native ? nativeSource(native) : demoSource();

/* ---------- Voorkeuren ---------- */
const KEY = 'graadje';
let prefs = { phone: null, color: {}, view: 'inside', range: 24, labels: true, lights: true, sound: true, ground: 'blauw' }; // phone null = zelf herkennen, labels = de graden op de telefoon
let known = false; // had deze gebruiker al keuzes bewaard?
try { const kept = localStorage.getItem(KEY); known = !!kept; prefs = { ...prefs, ...JSON.parse(kept) }; } catch { /* geen opslag */ }
let intro = null, own = null; // own = de keuzes van de gebruiker, zolang de intro met de weergave speelt
const save = () => { if (own) return; try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch { /* geen opslag */ } };

/* ---------- Welke telefoon ---------- */
let device = source.device();
let found = detectPhone(device);
const realName = () => {
  if (found) return found.name;
  if (device.marketName) return device.marketName;
  const maker = device.manufacturer ? device.manufacturer[0].toUpperCase() + device.manufacturer.slice(1) : '';
  const model = device.model || '';
  return model.toLowerCase().startsWith(maker.toLowerCase()) ? model : `${maker} ${model}`.trim();
};
function current() {
  if (prefs.phone) { const ph = phoneById(prefs.phone); return { phone: ph, name: ph.name, note: '' }; }
  if (found) return { phone: found.phone, name: found.name, note: found.exact ? '' : `${t('Getoond als', 'Shown as')} ${found.phone.name}` };
  const name = realName(), ph = phoneById(name || source.live ? DEFAULT_ID : 's25'); // een computer krijgt de S25 te zien
  return { phone: ph, name: name || ph.name, note: name ? t('Getoond als standaardtelefoon', 'Shown as a standard phone') : '' };
}

/* ---------- Achtergrond ---------- */
let stage = null;
const sound = makeSound(() => prefs.sound && !source.silent());
/** Alles wat met de achtergrond meekleurt; de foto zelf legt frame() neer. */
function dress() {
  const g = groundById(prefs.ground), css = document.documentElement.style; if (css.getPropertyValue('--ground') === g.color) return;
  css.setProperty('--ground', g.color); css.setProperty('--shade', g.shade.join(' '));
  document.querySelector('meta[name=theme-color]').content = g.color; stage?.setGround(g); source.ground(g);
}
dress();

/* ---------- Podium ---------- */
let parts = null, selected = null, inst = null; // inst = de instellingen op het scherm van de telefoon
const box = $('stage'), wide = matchMedia('(min-width: 900px) and (min-height: 521px)'), low = matchMedia('(max-height: 520px) and (min-width: 560px)');
try {
  stage = new Stage($('phone'), { reducedMotion: calm, ground: groundById(prefs.ground), glass: !matchMedia('(prefers-reduced-transparency: reduce)').matches, onFrame: () => { placeDrops(); inst?.seat(); }, onPick: (id) => pick(id === selected || !prefs.labels ? null : id) });
  stage.onGlow = () => glow(true); stage.setLights(prefs.lights, false);
  stage.onCue = (name, data) => { if (!hush) sound.play(name, data); }; // bij de opening blijft het stil
  stage.onApart = () => apartLabel();
  stage.onZoom = (z) => { $('unzoom').hidden = z === 1; };
} catch {
  // Geen 3D beschikbaar: toon een foto van hetzelfde model
  $('phone').replaceWith(el('img', { id: 'photo', alt: '' }));
}

/* Glazen druppels met de temperatuur, op het onderdeel zelf */
const drops = {};
for (const p of PARTS) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.classList.add('off');
  g.innerHTML = '<path class="under"/><path/><circle r="4.2"/>';
  $('lines').append(g);
  const value = document.createTextNode('–'), state = el('small');
  const b = el('button', { className: 'drop off', onclick: () => pick(selected === p.id ? null : p.id) }, el('b', {}, el('i'), value), el('span', { textContent: p.name }), state);
  $('drops').append(b);
  glass(b, { bezel: 17, bend: 26, blur: 2.4, milk: 0.46, light: 0.5 });
  for (const n of [b, g]) n.style.setProperty('--n', PARTS.indexOf(p));
  drops[p.id] = { g, lines: g.querySelectorAll('path'), dot: g.lastChild, b, value, state };
}
glass($('views'), { bezel: 27, bend: 46, blur: 1.8 });
glass($('views').querySelector('.lens'), { bezel: 20, bend: 30, blur: 3, milk: 0.62, gleam: 1.25 });
glass($('open-sheet'), { bezel: 27, bend: 46, blur: 1.8 });
glass($('open-picker'), { bezel: 22, bend: 36, blur: 1.8 });
for (const id of ['open-info', 'labels', 'flip', 'open-settings']) glass($(id), { bezel: 21, bend: 36, blur: 1.8 });
for (const id of ['colors', 'fold', 'apart', 'lights', 'unzoom']) glass($(id), { bezel: 22, bend: 36, blur: 1.8 });
glass($('sheet'), { bezel: 34, bend: 64, blur: 9, milk: 0.44, light: 0.62 });
glass($('tabs'), { bezel: 14, bend: 20, blur: 9, milk: 0.12, light: 0.5, gleam: 0.55 });
glass($('tabs'), { glide: '[aria-selected=true]', bezel: 16, bend: 26, blur: 6, milk: 0.62, light: 0.7, gleam: 1.2 });
for (const id of stage ? ['picker', 'info'] : ['picker', 'info', 'settings']) glass($(id), { bezel: 34, bend: 64, blur: 9, milk: 0.4, light: 0.6 });

// Waar een druppel het liefst hangt ten opzichte van zijn onderdeel, in px bij een telefoon van 520 px hoog
const LEAN = { soc: [4, -10], memory: [-6, 30], modem: [30, 26], camera: [-6, 6], port: [0, 4], speaker: [-10, 0] };
let built = false, hush = false, lean = LEAN; // hush = de opening houdt de graden nog even weg

function placeDrops() {
  if (!built || !stage?.phone) return;
  const W = box.clientWidth, H = box.clientHeight, m = { ...stage.margin }, zoomed = stage.zoom > 1;
  if (zoomed) { if (low.matches) m.right = W - $('dock').offsetLeft; else m.bottom = H - $('dock').offsetTop + 10; } // blijf van de knoppen af
  const back = stage.partness > 0.12, front = stage.partness < -0.12 && stage.side > 0, on = prefs.view !== 'outside' && !hush;
  const k = stage.scale() / 520, list = [];
  for (const p of PARTS) {
    const D = drops[p.id], show = on && (prefs.labels || p.id === selected) && (p.id === 'display' ? back || front : back);
    D.b.classList.toggle('off', !show); D.b.tabIndex = show ? 0 : -1;
    if (!show) { D.g.classList.add('off'); continue; }
    const at = stage.where(p.id), [lx, ly] = lean[p.id] || [0, 0], edge = p.id === 'display' && back;
    if (zoomed && (at.x < 0 || at.x > W - m.right || at.y < m.top - 12 || at.y > H - m.bottom)) { D.b.classList.add('off'); D.b.tabIndex = -1; D.g.classList.add('off'); continue; } // ingezoomd valt dit onderdeel buiten beeld
    const w = D.b.offsetWidth, h = D.b.offsetHeight;
    list.push({ D, at, w, h, x: at.x + lx * k + (edge ? w * 0.34 : 0), y: at.y + ly * k, firm: p.id === selected ? 6 : 1 });
  }
  // Duw overlappende druppels uit elkaar; de gekozen druppel blijft het meest op zijn plek
  const info = $('open-info'), nook = info.offsetTop > 60 ? { x: info.offsetLeft + info.offsetWidth + 5, y: info.offsetTop + info.offsetHeight + 5 } : { x: 0, y: 0 };
  const gap = 5, keep = (q) => {
    q.x = Math.min(W - m.right - 8 - q.w / 2, Math.max(m.left + 8 + q.w / 2, q.x));
    q.y = Math.min(H - m.bottom + 4 - q.h / 2, Math.max(m.top + q.h / 2, q.y));
    const dx = nook.x - (q.x - q.w / 2), dy = nook.y - (q.y - q.h / 2); // niet onder de infoknop
    if (dx > 0 && dy > 0) { if (dx < dy) q.x += dx; else q.y += dy; }
  };
  for (let n = 0; n < 40; n++) {
    let calmNow = true;
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j], dx = b.x - a.x, dy = b.y - a.y;
      const ox = (a.w + b.w) / 2 + gap - Math.abs(dx), oy = (a.h + b.h) / 2 + gap - Math.abs(dy);
      if (ox <= 0 || oy <= 0) continue;
      calmNow = false;
      const share = b.firm / (a.firm + b.firm);
      if (oy <= ox * 1.15) { const s = (dy < 0 ? -1 : 1) * oy; a.y -= s * share; b.y += s * (1 - share); }
      else { const s = (dx < 0 ? -1 : 1) * ox; a.x -= s * share; b.x += s * (1 - share); }
    }
    list.forEach(keep);
    if (calmNow) break;
  }
  for (const { D, at, w, h, x, y } of list) {
    const spot = `translate(${(x - w / 2).toFixed(1)}px, ${(y - h / 2).toFixed(1)}px)`; D.b.style.transform = spot; D.b.style.setProperty('--spot', spot); // --spot: zo groeit hij bij het opkomen op zijn eigen plek
    // Hangt de druppel ernaast, dan wijst een lijntje het onderdeel aan
    const nx = Math.min(x + w / 2, Math.max(x - w / 2, at.x)), ny = Math.min(y + h / 2, Math.max(y - h / 2, at.y));
    const far = Math.hypot(at.x - nx, at.y - ny) > 7;
    D.g.classList.toggle('off', !far);
    if (!far) continue;
    for (const l of D.lines) l.setAttribute('d', `M${nx.toFixed(1)} ${ny.toFixed(1)}L${at.x.toFixed(1)} ${at.y.toFixed(1)}`);
    D.dot.setAttribute('cx', at.x); D.dot.setAttribute('cy', at.y);
  }
}

/** Houd de telefoon vrij van de balken en het paneel. */
function frame() {
  const top = $('top').getBoundingClientRect(), dock = $('dock').getBoundingClientRect();
  const small = low.matches; // liggende telefoon: de balken staan ernaast in plaats van erboven
  // Een vouwtoestel is breed: dicht schuift het iets naar links, en open komt het tussen de titel en de knoppen te staan
  const folds = !!stage?.phone?.fold;
  const margin = small ? { top: 6, bottom: 12, left: 0, right: folds ? 64 : 0, open: { top: top.bottom - 2, right: innerWidth - dock.left - 64 } } : { top: top.bottom + 8, bottom: innerHeight - dock.bottom + 64 + (prefs.view !== 'heat' || folds ? 76 : 14), left: 0, right: wide.matches ? $('sheet').offsetWidth + 20 : 0 };
  const safe = $('safe').getBoundingClientRect(), edge = wide.matches ? 16 : 6; // hier mag de telefoon staan als de instellingen erop openen
  normal = margin;
  if (stage) { room(); stage.nearMargin = { top: safe.top + edge, bottom: innerHeight - safe.bottom + edge, left: edge, right: edge, edge }; stage.resize(); }
  // De mat ligt vast; alleen een ander schermformaat of een andere keuze vraagt om een nieuwe
  const w = box.clientWidth, h = box.clientHeight, { left, right } = margin, nav = $('dock').querySelector('nav').getBoundingClientRect();
  const from = small ? 26 : top.bottom + 4, foot = small ? h - 20 : nav.top - 8, key = [w, h, Math.round(from), Math.round(foot), right, prefs.ground].join();
  if (key === laid || !w || !h) return;
  laid = key; cancelAnimationFrame(laying);
  laying = requestAnimationFrame(() => {
    if (stage) { stage.margin = margin; stage.aim(); } // de mat wordt gelegd voor de app zelf, ook als de intro nog speelt
    const size = stage?.scale() ?? h - 220; if (stage) { room(); stage.aim(); }
    const ph = stage?.phone?.size ?? { W: 72, H: 150 };
    paintMat($('mat'), w, h, { ground: groundById(prefs.ground), top: from, foot, phone: { x: (left + w - right) / 2, y: (margin.top + h - margin.bottom) / 2, w: (size * ph.W) / ph.H, h: size } }, () => laid === key)
      .then((done) => { if (!done) return; dress(); stage?.glass?.setMat($('mat')); stage?.wake(60); }).catch(() => {}); // zonder foto blijft staan wat er lag
  });
}
let laid = '', laying = 0, normal = {}, blend = 0, aside = 0, left4 = null; // blend = hoeveel van de ruimte de intro bepaalt, aside = hetzelfde voor het infomenu, left4 = de ruimte die dat overlaat
function room() {
  if (!blend && !aside) { stage.margin = normal; return; }
  if (!blend) { stage.margin = { ...normal }; for (const k in left4) stage.margin[k] = normal[k] + (left4[k] - normal[k]) * aside; return; }
  const c = intro.card.getBoundingClientRect(), y = $('safe').getBoundingClientRect().top;
  const to = low.matches ? { top: 6, bottom: 12, left: 0, right: innerWidth - c.left + 8 } : { top: y + 66, bottom: innerHeight - c.top + 16, left: 0, right: 0 };
  stage.margin = { ...normal }; for (const k in to) stage.margin[k] = normal[k] + (to[k] - normal[k]) * blend;
}

/* ---------- Tonen ---------- */
function showPhone() {
  const { phone, name } = current(); lean = { ...LEAN, ...phone.lean };
  $('model-name').textContent = name; $('open-info').hidden = !hasStory(phone);
  const k = Math.min(prefs.color[phone.id] || 0, phone.colors.length - 1), color = phone.colors[k];
  if (stage) stage.setPhone(phone, color); else $('photo').src = `thumbs/${phone.id}.webp`;
  $('colors').replaceChildren(...phone.colors.map((c, i) => {
    const b = el('button', { title: c.name, onclick: () => { prefs.color[phone.id] = i; save(); showPhone(); $('colors').children[i].focus({ preventScroll: true }); } }, el('i'));
    b.setAttribute('role', 'radio'); b.setAttribute('aria-label', c.name); b.setAttribute('aria-checked', i === k);
    b.firstChild.style.background = c.top ?? c.back;
    return b;
  }));
}

function showView(instant) {
  const lens = $('views').querySelector('.lens');
  [...$('views').querySelectorAll('button')].forEach((b, i) => {
    const on = b.dataset.view === prefs.view; b.setAttribute('aria-checked', on);
    if (on && lens.dataset.at !== String(i)) { lens.style.setProperty('--at', i); if (lens.dataset.at) { lens.classList.remove('go'); void lens.offsetWidth; lens.classList.add('go'); } lens.dataset.at = i; }
  });
  $('colors').hidden = prefs.view !== 'outside' || !stage; $('fold').hidden = !stage?.phone?.fold; $('apart').hidden = prefs.view !== 'inside' || !stage; $('extra').hidden = $('colors').hidden && $('fold').hidden && $('apart').hidden;
  $('lights').hidden = $('colors').hidden || !stage.phone?.lights.any; $('lights').setAttribute('aria-pressed', prefs.lights);
  $('labels').hidden = prefs.view === 'outside' || !stage;
  frame();
  if (stage) stage.setView(prefs.view, instant);
  flipLabel();
}
const apartLabel = () => { const on = stage.isApart; $('apart').setAttribute('aria-pressed', on); $('apart-label').textContent = on ? t('In elkaar', 'Together') : t('Uit elkaar', 'Take apart'); };
const flipLabel = () => {
  $('flip').setAttribute('aria-label', stage?.phone?.fold?.tall && !stage.unfolded ? t('Andere kant tonen', 'Show other side') : !stage || stage.facingBack() ? (stage?.unfolded ? t('Binnenscherm tonen', 'Show inner screen') : t('Voorkant tonen', 'Show front')) : t('Achterkant tonen', 'Show back'));
  $('fold-label').textContent = stage?.unfolded ? t('Dichtklappen', 'Fold') : t('Openklappen', 'Unfold');
};

const rows = {};
for (const p of PARTS) {
  const how = el('small'), temp = el('em'), bar = el('i');
  const b = el('button', { onclick: () => pick(selected === p.id ? null : p.id) },
    el('span', {}, el('b', { textContent: p.name }), how), temp, el('span', { className: 'track' }, bar),
    el('p', { textContent: `${p.what} ${t(`Warm vanaf ${p.warm}°, te heet vanaf ${p.hot}°.`, `Warm from ${p.warm}°, too hot from ${p.hot}°.`)}` }));
  b.setAttribute('aria-pressed', 'false');
  $('parts').append(el('li', {}, b));
  rows[p.id] = { b, how, temp, bar };
}

const txt = (p) => (p.measured ? `${fmt(p.temp)}°` : `±${fmt(p.temp, false)}°`);

function show() {
  if (!parts) { $('status').textContent = t('Geen batterijtemperatuur beschikbaar', 'No battery temperature available'); return; }
  const top = hottest(parts), many = top.id === 'camera' ? t('zijn', 'are') : t('is', 'is');
  const words = top.level < 0.2 ? t('Alles is koel', 'Everything is cool') : top.level < 0.6 ? t('Niets is te warm', 'Nothing is too warm') : `${top.name} ${many} ${top.state.name.toLowerCase()}`;
  $('status').textContent = source.live ? words : `${t('Voorbeeld', 'Example')}: ${words[0].toLowerCase()}${words.slice(1)}`;
  $('status-dot').style.setProperty('--heat', rampCss(top.level)); $('status-dot').style.background = rampCss(top.level);
  for (const q of parts) {
    const D = drops[q.id], R = rows[q.id];
    if (D.value.data !== txt(q)) D.value.data = txt(q);
    D.state.textContent = `${q.state.name}, ${q.measured ? t('gemeten', 'measured') : t('geschat', 'estimated')}`;
    D.b.dataset.state = q.state.id; D.b.style.setProperty('--heat', rampCss(q.level)); D.dot.setAttribute('fill', rampCss(q.level));
    D.b.setAttribute('aria-label', `${q.name}, ${txt(q)}, ${q.state.name}`); D.b.setAttribute('aria-pressed', q.id === selected);
    D.b.classList.toggle('on', q.id === selected);
    R.how.textContent = q.measured ? t('gemeten', 'measured') : t('geschat', 'estimated');
    R.temp.replaceChildren(el('small', { textContent: q.state.name }), txt(q));
    R.bar.style.width = `${Math.max(3, q.level * 100)}%`; R.bar.style.backgroundColor = rampCss(q.level);
    R.b.setAttribute('aria-pressed', q.id === selected);
  }
}

function pick(id) {
  selected = id;
  if (stage) {
    if (id && prefs.view === 'outside') { prefs.view = 'inside'; save(); showView(); }
    if (id && id !== 'display' && !stage.facingParts()) stage.face('parts');
    stage.select(id); flipLabel();
  }
  show(); placeDrops(); stage?.wake(60);
}

const THERMAL = [t('Geen beperking', 'No limits'), t('Licht afgeremd', 'Slightly slowed'), t('Matig afgeremd', 'Moderately slowed'), t('Sterk afgeremd', 'Heavily slowed'), t('Kritiek', 'Critical'), t('Noodstand', 'Emergency'), t('Schakelt uit', 'Shutting down')];
function showFacts(s) {
  const load = s?.load ?? loadOf(s?.cores), b = s?.battery || {};
  const watt = b.charging && b.current && b.volt ? Math.abs(b.current / 1000) * b.volt : null;
  const facts = [
    [t('Batterij', 'Battery'), b.level >= 0 ? `${b.level}%${b.charging ? t(', laadt op', ', charging') : ''}` : t('Onbekend', 'Unknown')],
    [t('Laadvermogen', 'Charging power'), b.charging ? (watt ? `${Math.round(watt)} watt` : t('Onbekend', 'Unknown')) : t('Niet aan de lader', 'Not charging')],
    [t('Drukte processor', 'Processor load'), load == null ? t('Afgeschermd', 'Not shared') : `${Math.round(load * 100)}%`],
    [t('Ingreep door Android', 'Android throttling'), s?.thermalStatus >= 0 ? THERMAL[s.thermalStatus] : t('Onbekend', 'Unknown')],
  ];
  $('facts').replaceChildren(...facts.map(([k, v]) => el('div', {}, el('dt', { textContent: k }), el('dd', { textContent: v }))));
}

let peak = -Infinity, last = null; // hoogste van vandaag, en de laatste meting
function showHistory() {
  const h = prefs.range, midnight = new Date().setHours(0, 0, 0, 0) / 1000;
  const bat = source.history('battery'), ids = menu.now.track, id = ids.includes(prefs.track) ? prefs.track : ids[0];
  peak = bat.reduce((most, [at, v]) => (at >= midnight && v > most ? v : most), -Infinity);

  // Wat houd je bij? Bij meer dan één kies je welke je ziet
  const page = $('page-history'), many = ids.length > 1, track = TRACKS.find((x) => x.id === id);
  page.classList.toggle('none', !id); $('untracked').hidden = !!id;
  $('track-name').hidden = many; page.querySelector('.what').hidden = !many; page.querySelector('.row').classList.toggle('many', many);
  if (!id) return;
  $('track-name').textContent = track.name;
  if ($('track').dataset.ids !== ids.join()) { $('track').replaceChildren(...ids.map((x) => el('option', { value: x, textContent: TRACKS.find((q) => q.id === x).name }))); $('track').dataset.ids = ids.join(); }
  $('track').value = id;

  const data = id === 'battery' ? bat : source.history(id), part = partById(id), tell = (v) => say(id, v, parts?.find((p) => p.id === id)?.measured ?? id === 'battery');
  for (const b of $('ranges').children) b.setAttribute('aria-checked', +b.dataset.range === h);
  const s = summary(data, Date.now() / 1000 - h * 3600);
  $('stats').replaceChildren(...[[t('Laagst', 'Lowest'), s?.min], [t('Gemiddeld', 'Average'), s?.avg], [t('Hoogst', 'Highest'), s?.max]].map(([k, v]) => el('div', {}, el('dt', { textContent: k }), el('dd', { textContent: v === undefined ? '–' : tell(v) }))));
  drawChart($('chart'), data, h, { name: track.name, unit: id === 'level' ? '%' : id === 'watt' ? ' W' : '°', show: tell, limits: part ? [[part.warm, t('warm', 'warm')], [part.hot, t('te heet', 'too hot')]] : [] });
  const head = el('tr'); for (const word of [t('Periode', 'Period'), t('Laagst', 'Lowest'), t('Gemiddeld', 'Average'), t('Hoogst', 'Highest')]) head.append(el('th', { textContent: word }));
  $('table').replaceChildren(el('thead', {}, head), el('tbody', {}, ...tableRows(data, h).map((r) => el('tr', {}, ...r.map((v, i) => el('td', { textContent: i ? tell(v) : v }))))));
}

const COMMAND = 'adb shell pm grant nl.graadje.app android.permission.DUMP';
let howKey = '';
function showHow(s) {
  const n = parts?.filter((p) => p.measured).length ?? 0, key = `${n}${s?.precise}${current().phone.id}`;
  if (key === howKey) return; howKey = key;
  const { phone, note } = current();
  const kids = [el('h2', { textContent: source.live ? t(`${n} van de ${PARTS.length} onderdelen gemeten`, `${n} of ${PARTS.length} parts measured`) : t('Gemeten of geschat', 'Measured or estimated') })];
  kids.push(el('p', { textContent: t('Android geeft elke app de echte temperatuur van de batterij. De rest houden de meeste fabrikanten afgeschermd. Die onderdelen schat Graadje uit de batterij, de drukte van de processor, het laden en de helderheid. Een schatting herken je aan ±.', 'Android gives every app the real temperature of the battery. Most manufacturers keep the rest hidden. Graadje estimates those parts from the battery, processor load, charging and brightness. You can spot an estimate by the ±.') }));
  if (source.live && !s?.precise) {
    const copy = el('button', { textContent: t('Kopieer', 'Copy'), onclick: () => source.copy(COMMAND).then(() => { copy.textContent = t('Gekopieerd', 'Copied'); setTimeout(() => { copy.textContent = t('Kopieer', 'Copy'); }, 1800); }).catch(() => {}) });
    kids.push(el('p', { textContent: t('Wil je meer echte metingen? Geef Graadje dan eenmalig toegang vanaf een computer. Zet USB-foutopsporing aan, sluit je telefoon aan en voer dit uit:', 'Want more real readings? Give Graadje access once from a computer. Turn on USB debugging, connect your phone and run this:') }),
      el('div', { className: 'code' }, el('code', { textContent: COMMAND }), copy),
      el('p', { textContent: t('Open Graadje daarna opnieuw. Welke onderdelen erbij komen, verschilt per fabrikant.', 'Then open Graadje again. Which parts are added depends on the manufacturer.') }));
  }
  if (source.live && s?.precise) kids.push(el('p', { textContent: t('Uitgebreid meten staat aan. Graadje toont alle sensoren die jouw fabrikant doorgeeft.', 'Extended measuring is on. Graadje shows every sensor your manufacturer shares.') }));
  if (!source.live) kids.push(el('p', { textContent: t('In de browser zie je voorbeeldwaarden, want een website mag de sensoren van je telefoon niet lezen. De Android-app doet dat wel. Een iPhone geeft geen enkele app temperaturen in graden. Je kunt iPhones hier wel bekijken, maar niet meten.', 'In the browser you see example values, because a website can’t read your phone’s sensors. The Android app can. An iPhone doesn’t give any app temperatures in degrees. You can look at iPhones here, but not measure them.') }));
  kids.push(el('p', { textContent: how(phone) }));
  if (note) kids.push(el('p', { textContent: `${note}.` }));
  $('how').replaceChildren(...kids);
}

/* ---------- Telefoon kiezen ---------- */
const dlg = $('picker');
const thumb = (id) => el('img', { src: `thumbs/${id}.webp`, alt: '', loading: 'lazy', width: 78, height: 120 });
function choose(id) { prefs.phone = id; save(); dlg.close(); stage?.zoomOut(); stage?.setFold(false, true); showPhone(); showView(true); update(); }
function listPhones() {
  const q = $('search').value.trim().toLowerCase(), out = [];
  if (source.live && !q) {
    const b = el('button', { className: 'mine', onclick: () => choose(null) }, thumb(found?.phone.id || DEFAULT_ID),
      el('span', {}, el('b', { textContent: realName() || t('Deze telefoon', 'This phone') }), el('small', { textContent: found ? t('Automatisch herkend', 'Recognised automatically') : t('Staat nog niet in de lijst, dus getoond als standaardtelefoon', 'Not in the list yet, so shown as a standard phone') })));
    b.setAttribute('aria-pressed', !prefs.phone); out.push(b);
  }
  const brands = [...new Set(PHONES.map((p) => p.brand))];
  for (const brand of brands) {
    const hits = PHONES.filter((p) => p.brand === brand && `${p.brand} ${p.name}`.toLowerCase().includes(q));
    if (!hits.length) continue;
    out.push(el('h3', { textContent: brand === 'Standaard' ? t('Staat je telefoon er niet bij?', 'Is your phone missing?') : brand }), el('div', { className: 'grid' }, ...hits.map((p) => {
      const b = el('button', { onclick: () => choose(p.id) }, thumb(p.id), el('span', { textContent: p.name }));
      b.setAttribute('aria-pressed', prefs.phone ? prefs.phone === p.id : !source.live && p.id === DEFAULT_ID);
      return b;
    })));
  }
  if (!out.length) out.push(el('p', { className: 'none' }, t('Niets gevonden. ', 'Nothing found. '), el('button', { textContent: t('Gebruik de standaardtelefoon', 'Use the standard phone'), style: 'text-decoration:underline;min-height:44px', onclick: () => choose(DEFAULT_ID) })));
  $('phones').replaceChildren(...out);
}
const panel = (id) => { // een glazen paneel over de werktafel
  const d = $(id); d.addEventListener('close', () => d.classList.contains('on-phone') || document.body.classList.remove('picking'));
  $(`close-${id}`).onclick = () => d.close(); d.addEventListener('click', (e) => e.target === d && d.close());
  return () => { document.body.classList.add('picking'); d.showModal(); d.scrollTop = 0; };
};
const openPicker = panel('picker'), plainSettings = panel('settings');
/* ---------- Over deze telefoon ---------- */
const openAbout = panel('info'), slide = mover(calm);
/** De telefoon schuift naar de ruimte boven (of naast) het infomenu, en daarna weer terug. */
function makeWay(to) {
  slide.stop(); const from = aside, set = (k) => { aside = from + (to - from) * k; room(); stage.aim(); stage.kick(); };
  slide.move(560, (k) => set(1 - (1 - k) ** 3));
}
$('open-info').onclick = () => {
  const { phone } = current(), d = $('info'); $('info-title').textContent = phone.name; tellStory($('story'), phone);
  if (selected) pick(null);
  openAbout(); if (!stage) return;
  stage.zoomOut(); const y = $('safe').getBoundingClientRect().top;
  left4 = wide.matches ? {} : low.matches ? { top: 6, bottom: 12, left: 0, right: innerWidth - d.offsetLeft + 8 } : { top: y + 14, bottom: innerHeight - d.offsetTop + 16, left: 0, right: 0 };
  makeWay(1);
};
$('info').addEventListener('close', () => { if (stage) makeWay(0); $('open-info').focus({ preventScroll: true }); });
$('open-picker').onclick = () => { $('search').value = ''; listPhones(); openPicker(); };
$('search').oninput = listPhones;
// De terugknop van Android sluit eerst wat openstaat
window.graadjeBack = () => { if (opening.skip() || intro?.back()) return true; const open = document.querySelector('dialog[open]'); if (open) { open.close(); return true; } if (sheetOpen()) { openSheet(false); return true; } if (selected) { pick(null); return true; } if (stage?.zoom > 1) { stage.zoomOut(); return true; } if (stage?.isApart) { stage.setApart(false); return true; } return false; };

/* ---------- Bediening ---------- */
$('views').onclick = (e) => { const v = e.target.closest('button')?.dataset.view; if (v && v !== prefs.view) { prefs.view = v; save(); if (v === 'outside') { pick(null); if (prefs.lights) stage?.setLights(true); } showView(); show(); } };
$('ranges').onclick = (e) => { const r = e.target.dataset?.range; if (r) { prefs.range = +r; save(); showHistory(); } };
$('flip').onclick = () => {
  if (!stage) return;
  const was = stage.facingBack();
  if (stage.facingParts() && prefs.view === 'inside') { prefs.view = 'heat'; save(); showView(); } // binnenin heeft maar één kant
  if (stage.facingBack() === was) stage.flip(); // een Pro draait daarbij vanzelf al om
  flipLabel();
};

/** Graden op de telefoon aan of uit; uit zie je alleen het toestel. */
const eye = toggle(t('Graden op de telefoon', 'Temperatures on the phone'), () => setLabels(!prefs.labels));
function setLabels(on) {
  prefs.labels = on; save(); $('labels').setAttribute('aria-pressed', on); eye.setAttribute('aria-checked', on);
  if (!on && selected) pick(null); else { placeDrops(); stage?.wake(400); }
}
$('labels').onclick = () => setLabels(!prefs.labels);
$('unzoom').onclick = () => stage.zoomOut();
$('apart').onclick = () => stage.setApart(!stage.isApart);
for (const id of ['apart', 'fold', 'views', 'open-settings']) $(id).addEventListener('pointerdown', () => sound.wake());
$('fold').onclick = () => { stage.zoomOut(); stage.setFold(!stage.unfolded); flipLabel(); };

/* De lichten op de rug van een Nothing Phone. Op het ronde schermpje komt om de beurt: graden, batterij, klok. */
let face = 0;
function readout() {
  const b = last?.battery ?? {}, now = new Date(), two = (n) => String(n).padStart(2, '0');
  const rows = [Number.isFinite(b.temp) ? [`${Math.round(b.temp)}°`] : null, b.level >= 0 ? [`${b.level}%`] : null, [two(now.getHours()), two(now.getMinutes())]];
  stage?.setReadout(rows[face] ?? rows[2], b.charging && b.level >= 0 ? b.level / 100 : null);
}
function glow(next) {
  if (!prefs.lights) { prefs.lights = true; save(); $('lights').setAttribute('aria-pressed', true); } else if (next) face = (face + 1) % 3;
  readout(); stage.setLights(true);
}
$('lights').onclick = () => {
  if (prefs.lights) { prefs.lights = false; save(); $('lights').setAttribute('aria-pressed', false); stage.setLights(false); } else glow();
};

/* Paneel met alle gegevens */
const sheetOpen = () => !wide.matches && document.body.classList.contains('sheet-open');
function openSheet(on) {
  document.body.classList.toggle('sheet-open', on); $('open-sheet').setAttribute('aria-expanded', on);
  if (on) { showHistory(); $('tabs').querySelector('[aria-selected=true]').focus({ preventScroll: true }); } else $('open-sheet').focus({ preventScroll: true });
}
$('open-sheet').onclick = () => openSheet(true);
$('close-sheet').onclick = () => openSheet(false);
$('phone')?.addEventListener('pointerdown', () => sheetOpen() && openSheet(false));
{ // omlaag slepen sluit
  let from = null; const grip = $('close-sheet'), sheet = $('sheet').style;
  grip.addEventListener('pointerdown', (e) => { from = e.clientY; grip.setPointerCapture(e.pointerId); sheet.transition = 'none'; });
  grip.addEventListener('pointermove', (e) => { if (from !== null) sheet.transform = `translateY(${Math.max(0, e.clientY - from)}px)`; });
  const end = (e) => { if (from === null) return; const far = e.clientY - from > 70; from = null; sheet.transition = sheet.transform = ''; if (far) openSheet(false); };
  grip.addEventListener('pointerup', end); grip.addEventListener('pointercancel', end);
}
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) { if (sheetOpen()) openSheet(false); else if (selected) pick(null); } });
function tab(name) {
  for (const b of $('tabs').children) { const on = b.id === `tab-${name}`; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $(b.getAttribute('aria-controls')).hidden = !on; }
  document.querySelector('.pages').scrollTop = 0;
  if (name === 'history') showHistory();
}
$('tabs').onclick = (e) => { const b = e.target.closest('[role=tab]'); if (b) tab(b.id.slice(4)); };
tab('parts');

const arrows = (group) => group.addEventListener('keydown', (e) => {
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
  const all = [...group.querySelectorAll('button')], n = all[(all.indexOf(document.activeElement) + d + all.length) % all.length];
  e.preventDefault(); n.focus(); n.click();
});
document.querySelectorAll('[role=radiogroup], [role=tablist]').forEach(arrows);

/* ---------- Instellingen ---------- */
const extra = [];
const grounds = GROUNDS.map((g) => {
  const b = el('button', { onclick: () => setGround(g.id) }, el('img', { src: `mat/${g.id}.webp`, alt: '', width: 96, height: 96 }), el('span', { textContent: g.name }));
  b.setAttribute('role', 'radio'); return b;
});
const markGround = () => GROUNDS.forEach((g, i) => { const on = g === groundById(prefs.ground); grounds[i].setAttribute('aria-checked', on); grounds[i].tabIndex = on ? 0 : -1; });
function setGround(id) { prefs.ground = id; save(); markGround(); frame(); }
const choices = el('div', { id: 'grounds' }, ...grounds); choices.setAttribute('role', 'radiogroup'); choices.setAttribute('aria-label', t('Achtergrond', 'Background')); arrows(choices);
markGround();
const backdrop = el('section', { className: 'card' }, el('div', { className: 'row' }, el('h3', { textContent: t('Achtergrond', 'Background') })), choices);
const sight = stage && el('section', { className: 'card' }, el('div', { className: 'row' }, el('h3', { textContent: t('Graden op de telefoon', 'Temperatures on the phone') }), eye), el('p', { textContent: t('Zet dit uit om alleen de telefoon te bekijken. Dat kan ook met het oog bovenin. Inzoomen doe je met twee vingers, of tik twee keer.', 'Turn this off to see just the phone. The eye at the top does the same. Zoom in with two fingers, or double-tap.') }));
setLabels(prefs.labels);
if (!source.live) {
  source.scene = 'game';
  const list = el('select', { id: 'scene', onchange: () => { source.scene = list.value; update(); } }, ...SCENES.map((s) => el('option', { value: s.id, textContent: s.name, selected: s.id === source.scene })));
  extra.push(el('section', { className: 'card' }, el('label', { className: 'pick' }, el('span', { textContent: t('Voorbeeld', 'Example') }), list, el('i', { className: 'chevron' })), el('p', { textContent: t('In de browser zie je voorbeeldwaarden. Kies hier wat de telefoon aan het doen is.', 'In the browser you see example values. Choose what the phone is doing.') })));
}
const ear = toggle(t('Geluiden', 'Sounds'), () => { prefs.sound = !prefs.sound; save(); ear.setAttribute('aria-checked', prefs.sound); sound.play('on'); }); ear.id = 'sound'; ear.setAttribute('aria-checked', prefs.sound);
if (stage) extra.push(el('section', { className: 'card' }, el('div', { className: 'row' }, el('h3', { textContent: t('Geluiden', 'Sounds') }), ear), el('p', { textContent: source.live ? t('Klikken en klappen als er iets beweegt. Staat je telefoon op stil of trillen, dan hoor je niets.', 'Clicks and snaps when something moves. You hear nothing when your phone is on silent or vibrate.') : t('Klikken en klappen als er iets beweegt.', 'Clicks and snaps when something moves.') })));
if (stage) extra.push(el('section', { className: 'card' }, el('div', { className: 'row' }, el('h3', { textContent: 'Intro' }), el('button', { id: 'replay', className: 'soft', textContent: t('Speel af', 'Play'), onclick: () => replay() }))));
const tongue = choice(t('Taal', 'Language'), [['nl', 'Nederlands'], ['en', 'English']], setLanguage); tongue.set(LANG);
const language = el('section', { className: 'card' }, el('h3', { textContent: t('Taal', 'Language') }), tongue.box);
extra.unshift(language);
const menu = settingsMenu({ root: $('menu'), source, extra, sight: [backdrop, ...(sight ? [sight] : [])], onTrack: () => showHistory(), onUpdate: (ready) => { $('open-settings').classList.toggle('new', ready); $('open-settings').setAttribute('aria-label', ready ? t('Instellingen, er is een update', 'Settings, update available') : t('Instellingen', 'Settings')); }, now: () => ({ parts, sample: last, peak }) });
// De instellingen openen op het scherm van de telefoon zelf. Zonder 3D is het een gewoon paneel
inst = stage && phoneScreen({
  dialog: $('settings'), stage, opener: () => (opener ??= $('open-settings')), hide: (all, labels) => { document.body.classList.toggle('picking', all); document.body.classList.toggle('lifted', labels); },
  status: (bar) => { const level = last?.battery?.level; bar.firstChild.textContent = new Date().toLocaleTimeString(LOCALE, { hour: '2-digit', minute: '2-digit' }); bar.lastChild.textContent = level === undefined || level === null ? '' : `${Math.round(level)}%`; },
});
let opener = null;
const openSettings = (by, to) => { opener = by; menu.reload(); menu.show(); if (inst && stage.phone) inst.open(to); else { plainSettings(); to?.scrollIntoView({ block: 'center' }); } };
$('open-settings').onclick = () => openSettings($('open-settings'));
$('open-tracks').onclick = () => { openSettings($('open-tracks'), $('tracks')); };
$('track').onchange = () => { prefs.track = $('track').value; save(); showHistory(); };
window.graadjeSettings = () => menu.reload(); // Android roept dit aan na een vraag om toestemming

/* ---------- Intro ---------- */
intro = stage && makeIntro({
  stage, calm,
  show: (view, labels) => { own ??= { view: prefs.view, labels: prefs.labels }; Object.assign(prefs, { view, labels }); pickNone(); showView(); placeDrops(); },
  place: (k) => { blend = k; room(); stage.aim(); stage.kick(); },
  done: () => { Object.assign(prefs, own); own = null; showView(); placeDrops(); if (prefs.view === 'outside') stage.setLights(prefs.lights); },
});
const pickNone = () => { if (selected) pick(null); };
function replay() { // eerst gaan de instellingen dicht en ligt de telefoon weer op de mat
  $('settings').close();
  const wait = () => (stage.lifted > 0 || stage.borrowed ? requestAnimationFrame(wait) : setTimeout(() => intro.start(), 60)); wait();
}

if (stage?.glass) {
  // Het glas tekent mee in de 3D-weergave. Valt die weg, dan neemt matglas uit style.css het over.
  const on = (v) => document.body.classList.toggle('liquid', v); on(true); watchGlass((ms) => stage.wake(ms));
  $('phone').addEventListener('webglcontextlost', () => on(false)); $('phone').addEventListener('webglcontextrestored', () => { on(true); stage.kick(); });
}

/* ---------- Openingsanimatie ---------- */
const opening = makeOpening({
  stage, calm: calm || !!window.graadjeStil, // graadjeStil: de controles in tools/ beginnen bij de app zelf
  view: () => prefs.view, hide: (on) => { hush = on; placeDrops(); },
});
const AWAY = 5 * 60e3; let left = 0; // zo lang weg, dan is terugkomen weer openen
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { left = Date.now(); return; }
  const long = left && Date.now() - left > AWAY; left = 0;
  if (!long || opening.on || intro?.on || sheetOpen() || document.querySelector('dialog[open]') || stage?.lifted > 0) return;
  if (selected) pick(null);
  if (stage?.zoom > 1) stage.zoomOut();
  opening.play();
});

/* ---------- Meten ---------- */
let timer = 0, beats = 0;
function update() {
  const s = last = source.sample();
  parts = readParts(s);
  if (parts && stage) stage.setHeat(parts);
  readout();
  show(); showFacts(s); showHow(s); placeDrops(); stage?.wake(60);
  if ($('settings').open) menu.show();
}
function run() {
  clearInterval(timer);
  if (document.hidden) return; // niets doen als niemand kijkt
  menu.reload(); update(); showHistory(); // er kan intussen een widget bij zijn gekomen
  timer = setInterval(() => { update(); if (++beats % 20 === 0) showHistory(); }, 3000);
}
document.addEventListener('visibilitychange', run);
new ResizeObserver(() => showHistory()).observe($('chart'));

// Het lettertype staat ook in de tekeningen op de batterij, dus wacht daar heel even op
const font = Promise.race([Promise.all([document.fonts?.load('500 20px "Geist Variable"'), document.fonts?.load('700 20px "Geist Variable"')]).catch(() => {}), new Promise((r) => setTimeout(r, 700))]);
const fresh = !introSeen(known), switched = justSwitched();
if (stage) stage.rise = 1; // onder beeld tot de opening hem ophaalt
font.then(() => {
  hush = true; showPhone(); built = true; showView(true); run();
  if (stage && fresh) opening.play({ logoOnly: true, then: () => intro.start(true) }); else opening.play();
  if (switched && !fresh) { opening.skip(); openSettings($('open-settings'), language); } // je was hier net bezig
});
addEventListener('resize', frame);
wide.addEventListener('change', () => { document.body.classList.remove('sheet-open'); frame(); });
low.addEventListener('change', frame);
new ResizeObserver(frame).observe($('dock'));
new MutationObserver(frame).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] }); // Android geeft de schermranden door als stijl
