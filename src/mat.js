/*
 * De achtergrond waar je telefoon op ligt: de blauwe reparatiemat, of een andere uit grounds.js.
 *
 * De achtergronden en het gereedschap zijn 3D-modellen die vooraf zijn doorgerekend (zie
 * tools/mat.py en tools/tafel.py). Hier leggen we die foto's passend op het scherm. Dat
 * gebeurt één keer per schermmaat, dus daarna kost de achtergrond niets meer. Van losse
 * foto's mag een app geen kopie maken voor het glas. Daarom zit de blauwe mat in app.js
 * zelf, en is elke andere foto een klein script dat pas wordt geladen als je hem kiest.
 */
import staand from './mat/staand.webp';
import liggend from './mat/liggend.webp';
import pincet from './mat/pincet.webp';
import nylon from './mat/nylon.webp';
import schroevendraaier from './mat/schroevendraaier.webp';
import zuignap from './mat/zuignap.webp';
import fohn from './mat/fohn.webp';
import meter from './mat/meter.webp';
import plectrum from './mat/plectrum.webp';
import lijm from './mat/lijm.webp';
import BENCH from './bench.json';

const PHOTOS = { staand, liggend, pincet, nylon, schroevendraaier, zuignap, fohn, meter, plectrum, lijm }, loaded = {};
window.graadjeFoto = (name, url) => { loaded[name] = url; }; // zo meldt mat/<naam>.js zich
const script = (name) => new Promise((ok, no) => { const s = document.createElement('script'); s.onload = () => { s.remove(); ok(loaded[name]); delete loaded[name]; }; s.onerror = no; s.src = `mat/${name}.js`; document.head.append(s); });
const file = async (name) => { const url = PHOTOS[name] ?? await script(name); return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; }); };
let cache = {}; const photo = (name) => (cache[name] ??= file(name).catch((e) => { delete cache[name]; throw e; }));

// Staande blauwe mat, in px bij 390 breed: de richel met gaatjes, de onderrand en de steek van het raster
const TALL = { w: 390, shelf: 176, foot: 936, step: 15, seam: 416, most: 18, fade: 24 };
// De andere achtergronden herhalen zich niet; die zijn staand zo hoog
const LONG = 1086;
// Liggend is alles even groot, en hier ligt de telefoon
const WIDE = { w: 1440, h: 900, x: 475, y: 491, phone: 610 };
const TOOL = { pincet: { w: 90, h: 440, len: 380 }, nylon: { w: 90, h: 390, len: 330 }, schroevendraaier: { w: 90, h: 440, len: 380 }, zuignap: { w: 200, h: 200, len: 142, wide: true }, fohn: { w: 110, h: 440, len: 400 }, meter: { w: 110, h: 320, len: 300 }, plectrum: { w: 200, h: 200, len: 160, wide: true }, lijm: { w: 200, h: 200, len: 150, wide: true } };

/** De foto van de grote werkbank voor de reparatiemodus: 'bank-staand' of 'bank-liggend'. Het podium legt hem neer (layTable). */
export const benchPhoto = (name) => file(name);
/** Het gereedschap op die werkbank, in de vorm die tools.js verwacht. `mm` is de plek vanaf het midden van de telefoon. */
export async function benchTools(form) {
  const { gereedschap, phone: [px, py] } = BENCH[form], list = Object.entries(gereedschap), ids = list.map(([name]) => (name === 'spudger' ? 'nylon' : name)), imgs = await Promise.all(ids.map(photo));
  return { spots: list.map(([, [x, y, len]], i) => { const t = TOOL[ids[i]]; return { id: ids[i], img: imgs[i], w: t.w, h: t.h, spec: t.len, wide: t.wide, mm: [x - px, py - y, len], x: 0, y: 0, len: 1, turn: 0 }; }), set() {} };
}

/** Legt een stuk gereedschap neer; de schaduw zit al in de foto. */
function lay(g, img, spec, x, y, len, turn) {
  const k = len / spec.len; g.save(); g.translate(x, y); g.rotate(turn); g.drawImage(img, (-spec.w / 2) * k, (-spec.h / 2) * k, spec.w * k, spec.h * k); g.restore();
}

/**
 * Legt het gereedschap neer en onthoudt hoe de mat eronder is, zodat je het kunt oppakken (zie tools.js).
 * set(weg) tekent alles opnieuw, behalve wat in `weg` zit.
 */
function layAll(cv, g, dpr, spots) {
  if (!spots.length) return { spots, set() {} };
  const ends = spots.flatMap(({ x, y, turn, w, h, len, spec }) => { const k = len / spec / 2, c = Math.abs(Math.cos(turn)), s = Math.abs(Math.sin(turn)), a = (w * c + h * s) * k, b = (w * s + h * c) * k; return [[x - a, y - b], [x + a, y + b]]; });
  const lim = (i, top, pick, round) => Math.max(0, Math.min(top, round(pick(...ends.map((e) => e[i])) * dpr)));
  const x0 = lim(0, cv.width, Math.min, Math.floor), y0 = lim(1, cv.height, Math.min, Math.floor), x1 = lim(0, cv.width, Math.max, Math.ceil), y1 = lim(1, cv.height, Math.max, Math.ceil);
  const bare = Object.assign(document.createElement('canvas'), { width: Math.max(1, x1 - x0), height: Math.max(1, y1 - y0) }); bare.getContext('2d').drawImage(cv, -x0, -y0);
  const put = (gone) => { for (const s of spots) if (!gone?.has(s)) lay(g, s.img, { w: s.w, h: s.h, len: s.spec }, s.x, s.y, s.len, s.turn); };
  put(); return { spots, set(gone) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(bare, x0, y0); g.restore(); put(gone); } };
}

/** Lamp linksboven, en de fijne korrel die je van dichtbij ziet. */
function finish(g, w, h, dpr, { shade, dim, grain = 1 }) {
  const far = Math.hypot(w, h), light = g.createRadialGradient(w * 0.2, h * 0.04, 0, w * 0.2, h * 0.04, far);
  light.addColorStop(0, 'rgba(255,255,255,.10)'); light.addColorStop(0.3, 'rgba(255,255,255,0)'); light.addColorStop(0.45, `rgba(${shade},0)`); light.addColorStop(1, `rgba(${shade},${dim})`);
  g.fillStyle = light; g.fillRect(0, 0, w, h);
  const n = 192, tile = Object.assign(document.createElement('canvas'), { width: n, height: n }), q = tile.getContext('2d'), px = q.createImageData(n, n);
  for (let i = 0; i < px.data.length; i += 4) { const v = Math.random() + Math.random() - 1; px.data.fill(v > 0 ? 255 : 0, i, i + 3); px.data[i + 3] = Math.abs(v) * 17 * grain; }
  q.putImageData(px, 0, 0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = g.createPattern(tile, 'repeat'); g.fillRect(0, 0, w * dpr, h * dpr); g.restore();
}

/**
 *  ground     een van GROUNDS
 *  top, foot  waar de bovenbalk eindigt en de knoppen onderin beginnen
 *  phone      { x, y, w, h } van de telefoon op het scherm, x en y zijn het midden
 * Geeft terug welk gereedschap waar ligt (zie layAll), of false als het beeld alweer verouderd is.
 */
export async function paintMat(cv, w, h, { ground, top, foot, phone }, current = () => true) {
  const tall = w < 640 && h > w * 1.25, blue = ground.id === 'blauw', name = `${blue ? '' : `${ground.id}-`}${tall ? 'staand' : 'liggend'}`, tools = blue ? ['pincet', 'nylon'] : []; // het gereedschap ligt alleen op de blauwe mat
  const [mat, tweezers, spudger] = await Promise.all([photo(name), blue ? photo('pincet') : null, blue ? photo('nylon') : null]);
  if (!current()) return false;
  cache = Object.fromEntries([name, ...tools].map((x) => [x, cache[x]])); // een uitgepakte foto is groot: bewaar alleen wat er ligt
  const dpr = Math.min(window.devicePixelRatio || 1, 3); cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  const g = cv.getContext('2d'); g.scale(dpr, dpr); g.imageSmoothingQuality = 'high';
  const spots = [], spot = (id, x, y, len, turn) => spots.push({ id, img: id === 'pincet' ? tweezers : spudger, w: TOOL[id].w, h: TOOL[id].h, spec: TOOL[id].len, x, y, len, turn });
  if (tall && !blue) {
    const k = Math.max(w / TALL.w, h / LONG); g.drawImage(mat, 0, Math.min(0, Math.max(h - LONG * k, top - TALL.shelf * k)), TALL.w * k, LONG * k);
  } else if (tall) {
    // De mat is langer dan elk scherm. Het raster en de ribbels herhalen zich, dus daar
    // kunnen we ongezien een paar rijen tussenuit halen tot de onderkant precies past.
    const k = w / TALL.w, px = mat.width / TALL.w, y0 = top - TALL.shelf * k;
    const cut = Math.max(0, Math.min(TALL.most, Math.round((TALL.foot - TALL.shelf - (foot - top) / k) / TALL.step))) * TALL.step;
    const put = (c, from, to, shift) => c.drawImage(mat, 0, from * px, mat.width, (to - from) * px, 0, y0 + (from - shift) * k, w, (to - from) * k);
    const total = mat.height / px;
    put(g, 0, cut ? TALL.seam + TALL.fade : total, 0);
    if (cut) {
      const c = Object.assign(document.createElement('canvas'), { width: cv.width, height: cv.height }), q = c.getContext('2d'); q.scale(dpr, dpr); q.imageSmoothingQuality = 'high';
      put(q, TALL.seam + cut, total, cut);
      const a = y0 + TALL.seam * k, m = q.createLinearGradient(0, a, 0, a + TALL.fade * k); m.addColorStop(0, 'transparent'); m.addColorStop(1, '#000');
      q.globalCompositeOperation = 'destination-in'; q.fillStyle = m; q.fillRect(0, 0, w, h);
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }
  if (tall) {
    finish(g, w, h, dpr, ground);
    if (blue) { // Links van de telefoon het gereedschap
      const k = w / TALL.w, x = 36.5 * k, room = (foot - top) / k - 40, two = room > 540, a = two ? room * 0.53 : Math.min(room - 20, 380);
      spot('pincet', x, top + (30 + a / 2) * k, a * k, 0.012);
      if (two) spot('nylon', x - 1, top + (30 + a + 14 + (room - a - 30) / 2) * k, (room - a - 30) * k, -0.014);
    }
    return layAll(cv, g, dpr, spots);
  }
  // Breed scherm: schuif de mat zo dat de telefoon in het kader ligt
  const s = Math.max(phone.h / WIDE.phone, phone.x / WIDE.x, (w - phone.x) / (WIDE.w - WIDE.x), phone.y / WIDE.y, (h - phone.y) / (WIDE.h - WIDE.y));
  g.drawImage(mat, phone.x - WIDE.x * s, phone.y - WIDE.y * s, WIDE.w * s, WIDE.h * s); finish(g, w, h, dpr, ground);
  const left = Math.max(0, phone.x - (WIDE.x - 62) * s), gap = phone.x - phone.w / 2 - left;
  if (blue && gap > 60 * s) { const len = Math.min(400 * s, phone.h * 0.78); spot('pincet', left + gap * 0.66, phone.y - phone.h * 0.03, len, 0.07); if (gap > 120 * s) spot('nylon', left + gap * 0.3, phone.y + phone.h * 0.02, len * 0.9, 0.13); }
  return layAll(cv, g, dpr, spots);
}
