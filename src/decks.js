/*
 * Camera's en platen op de achterkant van de OnePlus-, Xiaomi-, Nothing- en Fairphone-toestellen.
 * Nagemeten van productfoto's: mm, van achteren gezien (x vanaf links, y vanaf boven), z vanaf het achterglas.
 * Een profiel is een lijst [inzet, z], van de voet naar binnen toe.
 */
import * as THREE from 'three';
import { outline, sweep, slab, ring, disc, lensDisc, canvasTexture } from './shapes.js';
import { marble } from './backs.js';
import { NOTHING_DECKS } from './decks-nothing.js';
import { lamps, bow } from './lights.js';

const TAU = Math.PI * 2, FONT = '"Geist Variable", sans-serif';
const circ = (r, seg = 40) => outline(r * 2, r * 2, r, 2, seg);

/** Omtrek om drie even grote cirkels: de camera's van de Fairphone 5. */
function hull(centers, r, seg = 24) {
  const n = centers.length, pts = [];
  centers.forEach(([x, y], i) => {
    const [px, py] = centers[(i + n - 1) % n], [qx, qy] = centers[(i + 1) % n];
    const a = Math.atan2(y - py, x - px) - Math.PI / 2; let b = Math.atan2(qy - y, qx - x) - Math.PI / 2; while (b < a) b += TAU;
    for (let k = 0; k <= seg; k++) { const t = a + ((b - a) * k) / seg; pts.push({ x: x + r * Math.cos(t), y: y + r * Math.sin(t), nx: Math.cos(t), ny: Math.sin(t) }); }
  });
  return pts;
}

/* ---------- Lensglas ---------- */

const COAT = { teal: ['#d8fff4', '#4fd0bd', '#1d5f66', '#141c33'], blue: ['#e6ecff', '#7c91dc', '#2d3570', '#14102a'], grey: ['#e8ecf4', '#8f96a8', '#3c4152', '#14151c'] };
/** Tekent één lens met straal r om (x, y): zwart glas, een kom met ringen en klein glas met een weerschijn. */
function drawEye(g, x, y, r, { well = 0.5, iris = 0.26, coat = 'blue', face = '#0b0b0c', wall = '#2a2a2c', sheen = 0.16, box, edge = 0 } = {}) {
  const round = (R, fill, dx = 0, dy = 0) => { g.beginPath(); g.arc(x + dx * r, y + dy * r, R * r, 0, TAU); g.fillStyle = fill; g.fill(); };
  const line = (R, col, w) => { g.beginPath(); g.arc(x, y, R * r, 0, TAU); g.strokeStyle = col; g.lineWidth = w * r; g.stroke(); };
  const pane = (a, b, c, fill, stroke) => { g.beginPath(); g.roundRect(x - a * r, y - b * r, a * 2 * r, b * 2 * r, c * r); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = 0.02 * r; g.stroke(); } };
  if (face) round(1, face);
  if (sheen) { // gedraaid kunststof onder het glas vangt boven en onder licht
    const q = g.createConicGradient(-Math.PI / 2, x, y), a = (v) => `rgba(255,255,255,${v})`;
    [[0, sheen], [0.045, sheen * 0.7], [0.1, 0.01], [0.42, 0.01], [0.47, sheen * 0.5], [0.5, sheen * 0.7], [0.55, 0.01], [0.9, 0.01], [0.955, sheen * 0.7], [1, sheen]].forEach(([o, v]) => q.addColorStop(o, a(v)));
    round(0.985, q); for (let R = 0.96; R > well + 0.03; R -= 0.045) line(R, 'rgba(0,0,0,.24)', 0.012);
  }
  if (edge) line(1 - edge / 2, 'rgba(255,255,255,.16)', edge);
  if (box) { pane(box[0], box[1], 0.16, '#101012', 'rgba(255,255,255,.2)'); pane(box[0] - 0.09, box[1] - 0.09, 0.12, '#050506', 'rgba(255,255,255,.12)'); pane(box[0] * 0.62, box[1] * 0.72, 0.1, '#0a0b12'); }
  else {
    const q = g.createLinearGradient(x - well * r, y - well * r, x + well * r, y + well * r); q.addColorStop(0, '#060607'); q.addColorStop(0.55, wall); q.addColorStop(1, '#4a4b4f');
    round(well, q); round(well * 0.93, '#111113'); for (let R = well * 0.86; R > iris * 1.2; R -= 0.05) line(R, 'rgba(255,255,255,.07)', 0.014);
  }
  round(iris * 1.14, '#020203'); const [c0, c1, c2, c3] = COAT[coat], q = g.createRadialGradient(x - iris * 0.16 * r, y - iris * 0.1 * r, 0, x, y, iris * r);
  q.addColorStop(0, c1); q.addColorStop(0.3, c2); q.addColorStop(0.75, c3); q.addColorStop(1, '#050409'); round(iris, q); round(iris * 0.34, 'rgba(2,2,6,.8)');
  const glint = (dx, dy, a, b, turn, col) => { g.save(); g.translate(x + dx * iris * r, y + dy * iris * r); g.rotate(turn); g.beginPath(); g.ellipse(0, 0, a * iris * r, b * iris * r, 0, 0, TAU); g.fillStyle = col; g.fill(); g.restore(); };
  glint(-0.36, -0.42, 0.3, 0.17, -0.7, c0); glint(0.38, 0.36, 0.3, 0.13, -0.75, c1); glint(0.05, 0.64, 0.2, 0.08, 0.1, 'rgba(200,150,255,.5)');
}
const eyes = {};
const eyeTexture = (o) => (eyes[JSON.stringify(o)] ??= canvasTexture(512, 512, (g, s) => { if (o.draw) { g.scale(s / 2, s / 2); g.translate(1, 1); SPECIAL[o.draw](g); } else drawEye(g, s / 2, s / 2, s / 2, o); }));
const spot = (g, x, y, r, stops) => { const q = g.createRadialGradient(x, y, 0, x, y, r); stops.split(' ').forEach((c, i, a) => q.addColorStop(i / (a.length - 1), `#${c}`)); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = q; g.fill(); };
const SPECIAL = {
  // OnePlus 13: dubbele flits met twee kleine sensoren eronder
  flash13(g) { drawEye(g, 0, 0, 1, { well: 0.01, iris: 0.001 }); spot(g, 0, 0, 0.36, 'f6f0dc e9e3cf cfc9b8 8f8a7c'); g.fillStyle = '#e2b13e'; for (const [x, y] of [[-0.13, -0.06], [-0.05, 0.12]]) { g.beginPath(); g.roundRect(x - 0.07, y - 0.07, 0.14, 0.14, 0.03); g.fill(); } g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 0.02; g.beginPath(); g.moveTo(-0.2, 0.2); g.lineTo(0.2, -0.2); g.moveTo(0, -0.34); g.lineTo(0, 0.34); g.stroke(); spot(g, -0.12, 0.72, 0.1, '2a2c33 08080a'); spot(g, 0.12, 0.72, 0.12, '2a2c33 08080a'); },
  // OnePlus 12: lichtsensor en witte flits in een donkere pil
  flash12(g) { drawEye(g, 0, 0, 1, { well: 0.01, iris: 0.001, sheen: 0.24 }); g.fillStyle = '#020203'; g.beginPath(); g.arc(0, 0, 0.58, 0, TAU); g.fill(); spot(g, -0.33, -0.02, 0.2, '5a5b60 2c2d31 0d0d0f'); g.strokeStyle = 'rgba(200,204,214,.35)'; g.lineWidth = 0.03; g.beginPath(); g.moveTo(-0.45, -0.12); g.lineTo(-0.22, 0.1); g.moveTo(-0.22, -0.12); g.lineTo(-0.45, 0.1); g.stroke(); spot(g, 0.32, -0.02, 0.22, 'ffffff f1f0ee d9d8d6 b9b8b8'); },
  plain(g) { const q = g.createLinearGradient(-0.7, -0.7, 0.7, 0.7); q.addColorStop(0, '#1b1b1d'); q.addColorStop(0.5, '#0b0b0c'); q.addColorStop(1, '#040405'); g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fillStyle = q; g.fill(); },
};

/* ---------- Letters ---------- */

/** De H van de camera's van OnePlus: twee schuine poten met een streep die links uitsteekt. Hoogte 1, midden op 0,0. */
function markH() {
  const leg = (x) => { const s = new THREE.Shape(); s.moveTo(x - 0.17, -0.5); s.lineTo(x + 0.07, -0.5); s.lineTo(x + 0.33, 0.5); s.lineTo(x + 0.09, 0.5); return s; };
  const bar = new THREE.Shape(); bar.moveTo(-0.66, -0.07); bar.lineTo(0.42, -0.07); bar.lineTo(0.45, 0.07); bar.lineTo(-0.63, 0.07);
  return new THREE.ShapeGeometry([leg(-0.24), leg(0.26), bar]);
}
/** xiaomi in de eigen letters van het merk, als lijnen. Hoogte 1, breedte 5.9. */
function drawXiaomi(g, s) {
  g.save(); g.scale(s, s); g.lineWidth = 0.19; g.lineCap = 'butt'; g.lineJoin = 'round';
  g.stroke(new Path2D('M0.04 0 L0.86 1 M0.86 0 L0.04 1 M1.18 0 V1 M1.62 0.095 H2.12 C2.34 0.095 2.43 0.2 2.43 0.4 V1 M2.43 0.5 H1.86 C1.64 0.5 1.6 0.6 1.6 0.7 C1.6 0.84 1.68 0.905 1.86 0.905 H2.43 M3.02 0.095 H3.42 C3.62 0.095 3.72 0.2 3.72 0.4 V0.6 C3.72 0.8 3.62 0.905 3.42 0.905 H3.02 C2.82 0.905 2.72 0.8 2.72 0.6 V0.4 C2.72 0.2 2.82 0.095 3.02 0.095 Z M4.1 1 V0.34 C4.1 0.18 4.2 0.095 4.36 0.095 H5.02 C5.18 0.095 5.28 0.18 5.28 0.34 V1 M4.69 0.36 V1 M5.72 0 V1'));
  g.restore();
}

/* ---------- De platen ---------- */

/** Straalsgewijs geborsteld metaal, zoals de cameraschijf van OnePlus. */
const brushed = (dark, lines = true) => canvasTexture(1024, 1024, (g, s) => {
  const c = s / 2, q = g.createConicGradient(-Math.PI / 2, c, c), tone = dark ? ['#212124', '#505055', '#303034'] : ['#c9c9cb', '#ffffff', '#e2e2e3'];
  [[0, 0], [0.03, 2], [0.1, 0], [0.16, 2], [0.25, 0], [0.3, 1], [0.36, 2], [0.45, 0], [0.5, 2], [0.56, 0], [0.64, 2], [0.75, 0], [0.8, 1], [0.86, 2], [0.95, 0], [1, 0]].forEach(([o, t]) => q.addColorStop(o, tone[t])); g.fillStyle = q; g.fillRect(0, 0, s, s);
  if (lines) for (let i = 0; i < 240; i++) { const a = (i / 240) * TAU; g.beginPath(); g.moveTo(c + Math.cos(a) * c * 0.3, c + Math.sin(a) * c * 0.3); g.lineTo(c + Math.cos(a) * c, c + Math.sin(a) * c); g.lineWidth = 1.6; g.strokeStyle = i % 2 ? (dark ? 'rgba(255,255,255,.05)' : 'rgba(255,255,255,.5)') : (dark ? 'rgba(0,0,0,.4)' : 'rgba(90,92,98,.17)'); g.stroke(); }
});

/* ---------- Oppo en de nieuwere OnePlussen ---------- */

/** Verhoogd vlak tussen (x0, y0) en (x1, y1) met ronding r; `face` is een tekening erop. */
function raise(k, [x0, y0, x1, y1], r, up, mat, face, from = 0) {
  const w = x1 - x0, h = y1 - y0, o = outline(w, h, Math.min(r, w / 2 - 0.01, h / 2 - 0.01), r * 2 >= Math.min(w, h) - 0.2 ? 2 : 2.5, 28), e = Math.min(0.55, (up - from) * 0.5);
  k.turn(o, (x0 + x1) / 2, (y0 + y1) / 2, [[[0, from - 0.06], [0, up - e], [0.12, up - e * 0.35], [e, up]]], mat, { cap: [e, up], w, h, face });
}
/** Losse lensring die uitsteekt, met het glas erin. */
function eye(k, x, y, r, z, high, o, mat, rim = 1) {
  k.turn(circ(r, 56), x, y, [[[0, z - 0.05], [0, z + high - 0.2], [0.14, z + high], [rim * 0.7, z + high + 0.02], [rim, z + high - 0.15]]], mat);
  k.glass(x, y, r - rim + 0.05, z + high - 0.2, o, { rim: 0, rise: 0.04 });
}
/** Vlakke tekening in mm, precies zo groot als het vlak waar hij op komt. */
const sheet = ([x0, y0, x1, y1], fill, draw) => canvasTexture(Math.round((x1 - x0) * 22), Math.round((y1 - y0) * 22), (g) => { g.scale(22, 22); g.fillStyle = fill; g.fillRect(0, 0, x1 - x0, y1 - y0); g.translate(-x0, -y0); draw?.(g); });
const hoop = (g, x, y, r, col = 'rgba(255,255,255,.13)', w = 0.16) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
const capsule = (g, [x0, y0, x1, y1], fill, line) => { g.beginPath(); g.roundRect(x0, y0, x1 - x0, y1 - y0, Math.min(x1 - x0, y1 - y0) / 2); if (fill) { g.fillStyle = fill; g.fill(); } if (line) { g.strokeStyle = line; g.lineWidth = 0.16; g.stroke(); } };
const MAIN = { well: 0.66, iris: 0.36, coat: 'blue', sheen: 0.06, wall: '#202126' }, WIDE = { well: 0.6, iris: 0.3, coat: 'teal', sheen: 0.06, wall: '#202126' }, PERI = { box: [0.58, 0.62], iris: 0.4, coat: 'blue' }, DIM = { well: 0.55, iris: 0.26, coat: 'grey', sheen: 0.04 };

const DECKS = {
  ...NOTHING_DECKS({ eye: (...q) => eye(...q), raise: (...q) => raise(...q), sheet: (...q) => sheet(...q), circ, outline }),
  findx10(k, color) {
    const body = k.gloss(color.isle), black = k.gloss('#0b0b0d'), steel = k.metal(color.ring ?? '#8b8e94', 0.22);
    raise(k, [1.9, 2.2, 70.4, 51.4], 12, 0.42, k.ink(color.isle, 0.15));
    raise(k, [5.5, 4.8, 45.5, 48.8], 11, 2.3, steel); raise(k, [6.2, 5.5, 44.8, 48.1], 10.4, 2.36, body, null, 2.2);
    eye(k, 16, 16, 8.6, 2.36, 1.1, MAIN, black, 1.5); eye(k, 16, 37.5, 8.6, 2.36, 0.8, PERI, black, 1.2);
    raise(k, [29.6, 9.3, 42, 28.8], 6.2, 3, black, null, 2.3); k.glass(35.8, 21.8, 3.6, 3.02, WIDE, { rim: 0.2, rise: 0.04, mat: steel }); for (const x of [33.3, 37.9]) k.dot(x, 13.3, 1.2, 3.04, '#17181c');
    k.mark(markH(), 35.9, 38.6, 5.6, k.ink(color.hmark, 0.4)).position.z += 2.36;
    raise(k, [51.7, 10.6, 63.5, 43], 5.9, 1.2, k.ink(color.isle, 0.2)); eye(k, 57.6, 16.6, 4.6, 1.2, 0.5, DIM, steel, 0.6); k.lamp(57.6, 37.1, 3.3, 1.28, '#dcdad4');
  },
  findx10pm(k, color) {
    const steel = k.metal(color.ring ?? '#8b8e94', 0.2);
    raise(k, [1.9, 2.2, 72.6, 53.6], 12.5, 0.42, k.ink(color.isle, 0.15));
    raise(k, [5.3, 5.1, 49.5, 52], 10, 2.3, steel);
    const box = [6.2, 6, 48.6, 51.1], face = sheet(box, '#08080a', (g) => { hoop(g, 17.3, 17.1, 9); hoop(g, 17.5, 39.4, 9); capsule(g, [31.6, 8.8, 46, 29.6], null, 'rgba(255,255,255,.13)'); });
    raise(k, box, 9.2, 2.4, k.gloss('#0b0b0d'), k.panel(face), 2.2);
    k.glass(17.3, 17.1, 4.2, 2.42, MAIN, { rim: 0.2, rise: 0.04, mat: k.M.black }); k.glass(38.6, 19, 3.6, 2.42, WIDE, { rim: 0.2, rise: 0.04, mat: k.M.black }); k.glass(17.5, 39.4, 5, 2.42, PERI, { rim: 0, rise: 0.04 });
    k.mark(markH(), 38.6, 40, 6.2, k.ink('#c9ccd2', 0.4)).position.z += 2.4;
    raise(k, [54.4, 9.8, 68.8, 48.6], 7.2, 1.2, k.ink(color.isle, 0.2)); eye(k, 61.6, 16.8, 4.4, 1.2, 0.4, DIM, k.M.black, 0.5); k.lamp(61.6, 41, 3.2, 1.28, '#dcdad4');
  },
  findx9(k, color) {
    const body = k.gloss(color.isle), steel = k.metal(color.ring ?? '#8b8e94', 0.22), black = k.gloss('#0b0b0d');
    raise(k, [5, 5, 46, 49], 11, 2.1, steel); raise(k, [5.8, 5.8, 45.2, 48.2], 10.3, 2.16, body, null, 2);
    eye(k, 16.8, 17.1, 8.7, 2.16, 1.1, MAIN, black, 1.6); eye(k, 16.8, 37.3, 8.7, 2.16, 0.9, PERI, black, 1.4);
    raise(k, [30.6, 10.6, 41.2, 31.2], 5.3, 2.9, black, null, 2.1); k.glass(35.9, 17, 3.6, 2.92, WIDE, { rim: 0.2, rise: 0.04, mat: steel }); for (const [x, y, r] of [[33.4, 25.9, 1.1], [38.1, 24.9, 0.7], [38.1, 26.9, 0.7]]) k.dot(x, y, r, 2.94, '#1b1d22');
    eye(k, 35.8, 39.4, 5.3, 2.16, 0.4, { well: 0.01, iris: 0.001, sheen: 0 }, steel, 0.6); k.disc(35.8, 39.4, 4.7, 2.5, body); k.mark(markH(), 35.8, 39.4, 4, k.ink(color.hmark, 0.4)).position.z += 2.52;
  },
  findx9pro(k, color) {
    const body = k.gloss(color.isle), steel = k.metal(color.ring ?? '#8b8e94', 0.22), black = k.gloss('#0b0b0d');
    raise(k, [5, 5, 48, 52], 12.5, 2.2, steel); raise(k, [5.8, 5.8, 47.2, 51.2], 11.8, 2.26, body, null, 2.1);
    eye(k, 17.4, 17.4, 9.1, 2.26, 1.2, MAIN, black, 1.6); eye(k, 17.4, 40.1, 9.1, 2.26, 0.9, PERI, black, 1.3);
    raise(k, [31.5, 10, 43, 31.4], 5.75, 3, black, null, 2.2); k.glass(37.2, 17.1, 3.9, 3.02, WIDE, { rim: 0.2, rise: 0.04, mat: steel }); for (const [x, y, r] of [[34.8, 25.6, 1.1], [39.7, 24.4, 0.7], [39.7, 26.5, 0.7]]) k.dot(x, y, r, 3.04, '#1b1d22');
    eye(k, 37, 41, 5.6, 2.26, 0.4, { well: 0.01, iris: 0.001, sheen: 0 }, steel, 0.6); k.disc(37, 41, 5, 2.6, body); k.mark(markH(), 37, 41, 4.3, k.ink(color.hmark, 0.4)).position.z += 2.62;
    raise(k, [53.5, 15.5, 57.8, 25], 2.15, 0.35, k.metal('#d9d8d4', 0.3)); for (const y of [18.2, 22.3]) k.lamp(55.65, y, 1.3, 0.38, '#e2e0da');
  },
  findx9u(k, color) {
    const ring = k.metal(color.ring, 0.18), [x, y] = [39, 39];
    k.shade(x, y, 31); k.turn(circ(31, 96), x, y, [[[0, -0.1], [0.1, 1.2], [0.5, 2.2], [1.1, 2.6]], [[1.1, 2.6], [1.7, 2.66], [2, 2.45]]], ring);
    const box = [9.9, 9.9, 68.1, 68.1], face = sheet(box, '#0a0a0c', (g) => { hoop(g, 39, 39, 28.2, 'rgba(255,255,255,.1)', 0.2); for (const [a, b] of [[25.2, 25], [53, 25], [53.3, 53]]) { g.beginPath(); g.arc(a, b, a === 25.2 ? 0.9 : 0.7, 0, TAU); g.fillStyle = '#2b2e36'; g.fill(); } });
    k.turn(circ(29.1, 96), x, y, [], null, { cap: [0, 2.5], w: 58.2, h: 58.2, face: k.panel(face) });
    const black = k.gloss('#101013');
    eye(k, 39, 19.6, 7.6, 2.5, 0.5, { well: 0.62, iris: 0.34, coat: 'teal', sheen: 0.1 }, black, 0.9);
    for (const [cx, o] of [[20, PERI], [58.2, MAIN]]) { raise(k, [cx - 6.6, 30.4, cx + 6.6, 47.2], 5.6, 3.05, black, null, 2.5); k.glass(cx, 38.8, 5.4, 3.08, o, { rim: 0, rise: 0.04 }); }
    eye(k, 39, 58.5, 7.6, 2.5, 0.35, WIDE, black, 0.9);
    k.mark(markH(), 39.2, 39, 6.6, k.ink('#c9ccd2', 0.4)).position.z += 2.55;
    k.shade(10, 9.6, 4.6); eye(k, 10, 9.6, 4.3, 0, 0.6, { draw: 'plain' }, ring, 0.6); k.lamp(10, 9.6, 3, 0.62, '#dcdad4');
  },
  op15(k, color) {
    const body = k.ink(color.isle, 0.3), black = k.gloss('#09090b'), steel = k.metal(color.ring, 0.22);
    k.shade(27.5, 27.5, 21, 1); raise(k, [6, 5.2, 49, 49.8], 12.6, 1.9, body);
    raise(k, [10, 8.8, 27.6, 46.2], 8.8, 2.9, steel, null, 1.8); raise(k, [10.7, 9.5, 26.9, 45.5], 8.1, 2.96, black, null, 2.8);
    for (const [y, o] of [[17.6, MAIN], [37.3, WIDE]]) k.glass(18.8, y, 5.2, 2.98, o, { rim: 0.25, rise: 0.06, mat: k.M.black });
    raise(k, [16.2, 26.3, 21.4, 28.8], 1.25, 3.02, k.gloss('#24262c'), null, 2.9);
    eye(k, 37.8, 16.8, 7.4, 1.9, 1.1, MAIN, black, 1.3); eye(k, 37.8, 38.2, 7.4, 1.9, 0.6, { well: 0.01, iris: 0.001, sheen: 0.12 }, black, 1.3); k.lamp(37.8, 38.2, 3.6, 2.45, '#dcdad4');
  },
  op15r(k, color) {
    const body = k.ink(color.isle, 0.3), black = k.gloss('#09090b');
    k.shade(20.8, 26.4, 19, 1); raise(k, [5.3, 5.2, 36.4, 47.6], 12, 1.7, body);
    raise(k, [8.1, 7.7, 24.4, 44.5], 8.15, 2.6, black, null, 1.6);
    for (const [y, o] of [[15.9, MAIN], [36.4, WIDE]]) k.glass(16.25, y, 4.6, 2.62, o, { rim: 0.25, rise: 0.05, mat: k.M.black });
    k.dot(16.25, 26.1, 1.1, 2.63, '#16181d'); k.lamp(30.3, 16.2, 2.3, 1.75, '#e2e0da');
  },
  op13r(k, color) {
    const [x, y] = [29.6, 31.6], dark = !!color.darkDisc, metal = k.metal(color.disc, 0.2), o = { draw: 'flash13' };
    k.shade(x, y, 24.6); k.turn(circ(24.3, 80), x, y, [[[0, -0.1], [0.1, 0.5], [0.45, 1.2], [1, 1.75]], [[1, 1.75], [1.4, 1.9], [1.7, 1.75]]], metal);
    k.turn(circ(22.7, 80), x, y, [], null, { cap: [0, 1.75], w: 45.4, h: 45.4, face: k.plate(brushed(dark), 0.24, 0.4) });
    for (const [ex, ey, q] of [[21, 22.9, MAIN], [38.1, 22.9, WIDE], [21, 40, { well: 0.46, iris: 0.22, coat: 'teal' }], [38.1, 40, o]]) eye(k, ex, ey, 7.3, 1.75, 0.35, q, k.metal(dark ? '#3a3b40' : '#d8d9dc', 0.2), 1);
  },
  nord5(k, color) {
    const body = k.ink(color.isle, 0.25), black = k.gloss('#0a0a0c');
    k.shade(15.7, 30, 16, 1); raise(k, [5.2, 4, 26.2, 56], 10.5, 1.5, body);
    raise(k, [7.6, 6.4, 23.8, 53.6], 8.1, 2.4, black, null, 1.4);
    for (const [y, o] of [[15, WIDE], [30.1, MAIN]]) eye(k, 15.7, y, 7.4, 2.4, 0.25, o, black, 3);
    eye(k, 15.7, 45.4, 7.4, 2.4, 0.25, { well: 0.01, iris: 0.001, sheen: 0.2 }, black, 1); k.lamp(15.7, 45.4, 3.5, 2.65, '#dcdad4');
  },
  nordce5(k, color) {
    const body = k.ink(color.isle, 0.25), black = k.gloss('#0a0a0c');
    k.shade(16.3, 26.5, 14, 1); raise(k, [6.2, 6, 26.5, 47], 10.1, 1.5, body);
    raise(k, [8.6, 8.4, 24.1, 44.6], 7.75, 2.2, k.ink(color.isle, 0.4), null, 1.4);
    for (const [y, o] of [[16.1, MAIN], [36.9, WIDE]]) eye(k, 16.3, y, 7.3, 2.2, 0.5, o, black, 3);
    k.dot(16.3, 26.5, 1.1, 2.24, '#17181c'); k.lamp(31.6, 16.2, 2.1, 0.1);
  },
  op13(k, color) {
    const [x, y] = [30.1, 34.4], dark = !!color.darkDisc, metal = k.metal(color.disc, 0.2), line = k.outside({ color: color.disc, metalness: 0.4, roughness: 0.3 }, 0.8);
    k.shade(x, y, 26.4); k.turn(circ(26.3, 60), x, y, [[[0, -0.1], [0.12, 0.25], [0.4, 0.7], [0.8, 1.2], [1.1, 1.55]], [[1.1, 1.55], [1.25, 1.7], [1.5, 1.72]], [[1.5, 1.72], [1.62, 1.6]]], metal);
    k.turn(circ(24.68, 60), x, y, [[[0, 1.6], [0.42, 1.5]]], k.metal(dark ? '#0c0c0e' : '#6f7278', 0.3)); // smalle groef
    k.turn(circ(24.26, 60), x, y, [[[0, 1.5], [0.32, 1.72]]], metal, { cap: [0.32, 1.72], w: 48.5, h: 48.5, face: k.plate(brushed(dark), 0.24, 0.4) });
    const eye = [[20.95, 25.3, { well: 0.56, iris: 0.3, coat: 'teal' }], [39.25, 25.3, { well: 0.46, iris: 0.22, coat: 'teal' }], [20.95, 43.5, { well: 0.54, iris: 0.34, coat: 'teal' }], [39.25, 43.5, { draw: 'flash13' }]];
    for (const [ex, ey, o] of eye) k.glass(ex, ey, 7.15, 1.72, o, { rim: 0.24, rise: 0.12, mat: metal });
    k.dot(49, 34.4, 0.42, 1.74, '#101114');
    // Metalen lijn over de rug, links en rechts van de schijf
    for (const [a, b] of [[0.7, 4.3], [56, 75.8]]) { k.bar(a, b, 34.4, 1.5, 0.05, k.M.seam); k.bar(a, b, 34.4, 1.05, 0.12, line); }
    k.mark(markH(), 65.9, 24, 5.4, k.ink(color.mark, 0.1));
  },
  op12(k, color) {
    const [x, y] = [28.9, 36.95], steel = k.metal(color.disc, 0.1), W = 47.2;
    k.slab(1.6, 9.75, 30, 64.15, 0.5, 0.1, k.M.seam); k.slab(1.6, 9.95, 30, 63.95, 0.4, 0.14, k.plate(canvasTexture(256, 8, (g) => { const q = g.createLinearGradient(0, 0, 256, 0), c = new THREE.Color(color.disc); [[0, 1.05], [0.07, 0.5], [0.13, 1.12], [0.19, 0.95], [0.3, 0.72], [0.6, 0.92], [1, 0.7]].forEach(([o, v]) => q.addColorStop(o, `#${c.clone().multiplyScalar(v).getHexString()}`)); g.fillStyle = q; g.fillRect(0, 0, 256, 8); }), 0.35, 0.2, 0.6)); k.edge('left', 9.9, 64, steel);
    k.shade(x, y, 27.6); k.turn(circ(27.45, 64), x, y, [[[0, -0.1], [0.1, 0.4], [0.35, 1], [0.75, 1.6], [1.25, 2.15], [1.6, 2.45]], [[1.6, 2.45], [1.75, 2.58], [2.05, 2.6]], [[2.05, 2.6], [2.3, 2.5]]], steel);
    k.turn(circ(25.15, 64), x, y, [[[0, 2.5], [1.5, 2.2]]], k.spun(color.disc), { w: 50.3, h: 50.3 }); // schuine, gedraaide binnenrand
    const text = color.lite ? 'rgba(80,84,92,.75)' : color.art === 'marble' ? 'rgba(20,52,50,.6)' : 'rgba(255,255,255,.4)';
    const face = canvasTexture(1180, 1180, (g) => {
      const s = 1180 / W; if (color.art === 'marble') { g.scale(s, s); marble(g, W, W, 3); g.setTransform(1, 0, 0, 1, 0, 0); } else { g.drawImage(brushed(!color.lite, false).image, 0, 0, 1180, 1180); if (color.lite) { g.fillStyle = 'rgba(214,215,220,.35)'; g.fillRect(0, 0, 1180, 1180); } }
      g.scale(s, s); g.translate(W / 2, W / 2); g.fillStyle = text; g.font = `500 1.75px ${FONT}`; g.textAlign = 'center';
      for (const [str, mid] of [['F1.6 23mm', -Math.PI / 2 + 0.02], ['F2.2 14mm', 0.02], ['F2.6 70mm', Math.PI / 2]]) [...str].forEach((ch, i) => { const a = mid + (i - (str.length - 1) / 2) * 0.056; g.save(); g.rotate(a + Math.PI / 2); g.fillText(ch, 0, -20.6); g.restore(); });
      g.save(); g.translate(-18.9, 0.1); g.scale(4.6, 4.6); g.fillStyle = color.art === 'marble' ? '#1f3b3c' : color.lite ? '#8a8d94' : '#7b7d83'; for (const lx of [-0.24, 0.26]) { g.beginPath(); g.moveTo(lx - 0.17, 0.5); g.lineTo(lx + 0.07, 0.5); g.lineTo(lx + 0.33, -0.5); g.lineTo(lx + 0.09, -0.5); g.fill(); } g.fillRect(-0.64, -0.07, 1.08, 0.14); g.restore();
    });
    k.turn(circ(23.65, 64), x, y, [], null, { cap: [0, 2.2], w: W, h: W, face: color.art === 'marble' ? k.plate(face, 0.15, 0.24, 1) : k.plate(face, 0.24, 0.4) });
    for (const [ex, ey, o] of [[19.35, 27.25, { well: 0.52, iris: 0.33, coat: 'teal' }], [38.6, 27.25, { well: 0.44, iris: 0.22, coat: 'blue' }], [19.35, 46.7, { box: [0.5, 0.66], iris: 0.3, coat: 'blue' }], [38.6, 46.7, { draw: 'flash12' }]]) k.glass(ex, ey, 7.2, 2.2, o, { rim: 0.34, rise: 0.3, mat: steel });
    k.lamp(9.1, 13.55, 2.5, 0.16);
  },
  xiaomi14(k, color) {
    const [x, y] = [26.55, 26.2], rim = k.M.frame, o = (s, r) => outline(43.6 - s, 45 - s, r, 2.3, 24);
    k.shade(x, y, 22, 1); k.turn(o(0, 10.6), x, y, [[[0, -0.1], [0.1, 0.7], [0.3, 1.1], [0.6, 1.25]], [[0.6, 1.25], [1.1, 1.3]], [[1.1, 1.3], [1.18, 1.75], [1.35, 1.95]], [[1.35, 1.95], [1.6, 2.02], [1.9, 2]]], rim);
    k.turn(o(3.6, 8.9), x, y, [[[0, 1.9], [0.18, 2.06]]], k.M.black, { cap: [0.18, 2.06], w: 40, h: 41.4, face: k.panel(xiaomiGlass(x, y, 40, 41.4, true)) });
  },
  xiaomi15(k, color) {
    const [x, y] = [26.5, 26.4], silver = !!color.silver, o = (s, r) => outline(44.4 - s, 44.6 - s, r, 2.4, 24);
    k.shade(x, y, 23, 1); k.turn(o(-1.6, 11.6), x, y, [[[0, -0.06], [0.5, 0.05], [0.9, 0.3], [1.1, 0.7]]], silver ? k.M.frame : k.M.island);
    k.turn(o(0.6, 10.4), x, y, [[[0, 0.5], [0, 1.2], [0.1, 1.6], [0.36, 1.9], [0.8, 2]]], silver ? k.M.frame : k.metal('#26272b', 0.12));
    k.turn(o(2.2, 9.6), x, y, [], null, { cap: [0, 2], w: 42.2, h: 42.4, face: k.panel(xiaomiGlass(x, y, 42.2, 42.4, false, silver)) });
    k.lozenge(55, 16.8, 2.4, 9.2);
  },
  nothing1(k, color) {
    const steel = k.metal(color.pale ? '#c9cbce' : '#4b4e55', 0.24), body = k.metal(color.pale ? '#a3a5a9' : '#2b2d32', 0.5);
    k.shade(13.5, 20.7, 13, 1); k.turn(outline(13, 27.6, 6.5, 2, 36), 13.5, 20.7, [[[0, -0.05], [0, 0.9], [0.14, 1.05], [0.4, 1.1]]], body, { cap: [0.4, 1.1], w: 13, h: 27.6 });
    for (const [y, o] of [[13.4, { well: 0.5, iris: 0.24, coat: 'grey', sheen: 0.08 }], [28, { well: 0.5, iris: 0.26, coat: 'blue', sheen: 0.08 }]]) eye(k, 13.5, y, 6.45, 1.05, 0.85, o, steel, 0.75);
    k.slab(24.2, 23.5, 27.4, 26.7, 0.6, 0.06, k.M.seam); k.slab(24.55, 23.85, 27.05, 26.35, 0.4, 0.1, k.M.lampWhite ?? k.M.lamp);
    // De lichtstrips liggen precies op die in de tekening van de rug (backs.js)
    const o = { off: color.pale ? '#ebecee' : '#b0b4ba' };
    k.beam([...bow(13.5, 13.4, 8.2, 360, 180), ...bow(13.5, 28, 8.2, 180, 0), [21.7, 23.3]], 2.7, { ...o, round: false, at: [0, 0.15] });
    k.beam([[65, 10.4], [51.2, 26.7]], 2.8, { ...o, at: [0.2, 0.3] });
    k.beam([[70.55, 78.7], ...bow(37.8, 78.37, 40.5, 36.04, 143.96), ...bow(37.8, 78.4, 40.45, 215.8, 321.6)], 2.7, { ...o, zones: 4, at: [0.35, 0.75] });
    k.beam([[37.75, 146.2], [37.75, 127.3]], 2.6, { ...o, zones: 8, at: [0.8, 0.97], meter: true }); k.beam([[37.75, 149.1], [37.75, 152.7]], 2.6, { ...o, at: [0.97, 1] });
  },
  nothing3a(k) {
    const cx = 38.7, cy = 36.8, pill = (w, h) => outline(w, h, h / 2, 2, 30), bump = k.outside({ color: k.color.bump, metalness: 0.05, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.02 }, 1, true);
    k.turn(pill(50.2, 24), cx + 0.1, cy, [[[0, -0.05], [0.12, 0.3], [0.7, 0.75]], [[0.7, 0.75], [3.4, 1.1], [3.9, 1.12]]], bump, { cap: [3.9, 1.12], w: 50.2, h: 24 });
    k.turn(pill(40.5, 14.7), cx, cy - 0.05, [[[0, 1], [0, 2], [0.14, 2.24], [0.5, 2.3]]], k.metal('#5a595a', 0.42), { cap: [0.5, 2.3], w: 40.5, h: 14.7 });
    k.turn(pill(25.6, 12.5), 32.2, cy - 0.05, [], null, { cap: [0, 2.34], w: 25.6, h: 12.5, face: k.panel(canvasTexture(1024, 500, (g) => { g.scale(40, 40); g.fillStyle = '#0b0a0a'; g.fillRect(0, 0, 26, 13); g.translate(-19.4, -30.5); drawEye(g, 25.7, 36.75, 3.3, { well: 0.92, iris: 0.4, coat: 'blue', face: 0, wall: '#1d1d1f', sheen: 0 }); drawEye(g, 38.7, 36.75, 2.3, { well: 0.92, iris: 0.38, coat: 'grey', face: 0, wall: '#1d1d1f', sheen: 0 }); })) });
    k.glass(51.8, 36.75, 5.2, 2.32, { well: 0.6, iris: 0.27, coat: 'blue', sheen: 0 }, { rim: 0.12, rise: 0.02, mat: k.M.black });
    k.lamp(32.3, 17.45, 1.35, 0.14, '#cfc9bf');
    for (const [r, a, b, zones, at, meter] of [[31.45, 196, 241.6, 20, [0, 0.4], true], [31.9, -16, 32.9, 11, [0.45, 0.75]], [31.95, 131.2, 154.8, 5, [0.8, 1]]]) k.beam(bow(38.55, 36.9, r, a, b), 2.24, { off: parseInt(k.color.back.slice(1, 3), 16) > 200 ? '#eceded' : '#b4b8bd', zones, at, meter });
  },
  fair6(k, color) {
    for (const [x, y, o] of [[15.1, 15.35, { well: 0.44, iris: 0.24, coat: 'grey', sheen: 0.05 }], [15.1, 32.4, { well: 0.44, iris: 0.24, coat: 'grey', sheen: 0.05 }], [32.1, 15.35, { draw: 'plain' }]]) {
      k.shade(x, y, 7.1); k.turn(circ(7.05), x, y, [[[0, -0.05], [0, 1.2], [0.12, 1.42], [0.36, 1.5]], [[0.36, 1.5], [0.62, 1.44]]], k.gloss('#101112')); k.glass(x, y, 6.45, 1.36, o, { rim: 0, rise: 0.06 });
    }
    k.lamp(26.8, 26.95, 1.9, 0.1, '#d8dad9', k.M.lampWhite);
    k.bar(-0.05, 73.35, 49.9, 0.22, 0.03, k.M.seam); // naad tussen de twee delen van de achterkant
    for (const x of [6.75, 66.55]) { k.disc(x, 57.1, 1.85, 0.03, k.M.seam); k.disc(x, 57.1, 1.62, 0.05, k.ink(color.screw, 0.15)); k.disc(x, 57.1, 1.05, 0.07, k.M.seam); k.disc(x, 57.1, 0.82, 0.08, k.ink(color.screw, 0.15)); k.disc(x, 57.1, 0.42, 0.1, k.M.black); }
    k.word('fairphone', 36.6, 146.6, 19.6, color.mark, 500);
  },
  fair5(k, color) {
    const at = [[16.05, 16.35], [31.35, 16.35], [16.3, 31.35]].map(([x, y]) => [k.X(x), k.Y(y)]), mid = [k.X(21.6), k.Y(21.6)], list = [at[1], at[0], at[2]].map(([a, b]) => [a - mid[0], b - mid[1]]), body = k.color.clear ? k.outside({ color: color.isle, metalness: 0.25, roughness: 0.5 }) : k.M.island, steel = k.metal(color.lensRing ?? '#5b5e63', 0.24);
    k.turn(hull(list, 9.1), 21.6, 21.6, [[[0, 0.03], [0.24, 0.03]]], k.M.seam); k.turn(hull(list, 8.85), 21.6, 21.6, [[[0, 0], [0, 1.05], [0.1, 1.3], [0.4, 1.4]]], body, { cap: [0.4, 1.4] });
    for (const [x, y, o] of [[16.05, 16.35, { well: 0.72, iris: 0.3, coat: 'blue', wall: '#34363b', sheen: 0.03 }], [16.3, 31.35, { well: 0.62, iris: 0.28, coat: 'teal', wall: '#3a3b3e', sheen: 0.03 }], [31.35, 16.35, { draw: 'plain' }]]) k.glass(x, y, 6.2, 1.4, o, { rim: 0.34, rise: 0.22, mat: steel });
    k.lamp(26.6, 27.1, 2.05, 1.42, '#cfcac0');
    k.logo(37.9, 133.2, 29.2);
  },
};

/** Het zwarte glas van Xiaomi: vier dunne cirkels, de lenzen en de letters in het midden. */
const xiaomiGlass = (cx, cy, w, h, flash, silver) => canvasTexture(Math.round(w * 26), Math.round(h * 26), (g) => {
  g.scale(26, 26); const q = g.createLinearGradient(0, 0, w, h);
  if (silver) { q.addColorStop(0, '#f2f3f4'); q.addColorStop(0.5, '#e4e5e7'); q.addColorStop(1, '#d3d4d7'); } else { q.addColorStop(0, '#060607'); q.addColorStop(0.55, '#0a0a0c'); q.addColorStop(1, '#131316'); }
  g.fillStyle = q; g.fillRect(0, 0, w, h); g.translate(w / 2 - cx, h / 2 - cy);
  for (const [x, y, o] of [[17.35, 17.25, { well: 0.52, iris: 0.27, coat: 'blue' }], [17.35, 35.6, { well: 0.44, iris: 0.27, coat: flash ? 'teal' : 'blue' }], [35.3, 35.6, { well: 0.44, iris: 0.24, coat: 'grey' }], [35.3, 17.25, null]]) {
    if (o) drawEye(g, x, y, 7.2, { ...o, face: silver ? '#111214' : 0, sheen: silver ? 0.05 : 0, wall: '#17181c' }); else if (silver) { g.beginPath(); g.arc(x, y, 7.2, 0, TAU); g.fillStyle = '#17181a'; g.fill(); }
    g.beginPath(); g.arc(x, y, 7.2, 0, TAU); g.lineWidth = 0.13; g.strokeStyle = silver ? 'rgba(60,62,68,.8)' : 'rgba(255,255,255,.2)'; g.stroke();
    if (!o && flash) { spot(g, x, y, 1.95, 'ffffff f4f1ea ded9cf c4bfb6'); g.strokeStyle = 'rgba(150,140,120,.5)'; g.lineWidth = 0.14; g.beginPath(); g.moveTo(x - 1.3, y); g.lineTo(x + 1.3, y); g.moveTo(x, y - 1.3); g.lineTo(x, y + 1.3); g.stroke(); }
    if (!o && !flash) { spot(g, x, y, 1.6, '3c3e44 1b1c20 0b0b0d'); g.strokeStyle = 'rgba(210,214,224,.4)'; g.lineWidth = 0.22; g.beginPath(); g.moveTo(x - 0.9, y - 0.9); g.lineTo(x + 0.9, y + 0.9); g.moveTo(x + 0.9, y - 0.9); g.lineTo(x - 0.9, y + 0.9); g.stroke(); spot(g, x - 3.2, y - 2.8, 1.5, '17181b 0c0c0e'); }
  }
  g.save(); g.translate(26.35, 30.3); g.rotate(-Math.PI / 2); g.fillStyle = silver ? '#2a2b2e' : '#e9eaec'; g.font = `600 2.5px ${FONT}`; g.fillText('LEICA', 0, 0, 7.7); g.font = `500 0.86px ${FONT}`; g.fillStyle = silver ? '#4a4b50' : 'rgba(233,234,236,.8)'; g.fillText('VARIO-SUMMILUX', 0, 1.7, 7.7); g.fillText(flash ? '1:1.6-2.2/14-75 ASPH.' : '1:1.62-2.2/14-60 ASPH.', 0, 2.75, 7.7); g.restore();
  g.beginPath(); g.arc(26.9, 42.7, 0.42, 0, TAU); g.fillStyle = silver ? '#26272a' : '#26272b'; g.fill();
});

export function buildDeck(ph, color, { add, X, Y, base, M, outside, tex, group, logo, wrap, lights }) {
  const put = (geo, mat, x, y, z) => add(group, geo, mat, x, y, base + z);
  const k = {
    ...lamps(lights, { put, X, Y, outside }),
    M, X, Y, outside, color,
    metal: (c, rough) => outside({ color: c, metalness: 0.95, roughness: rough }, 0.8),
    gloss: (c) => outside({ color: c, metalness: 0.2, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.03 }, 0.7, true),
    ink: (c, metalness) => outside({ color: c, metalness, roughness: 0.34 }, 0.8),
    plate: (map, metalness, roughness, clearcoat = 0) => outside({ map, metalness, roughness, clearcoat, clearcoatRoughness: 0.03 }, 0.8, true),
    panel: (map) => outside({ map, metalness: 0.05, roughness: 0.16, clearcoat: 0.7, clearcoatRoughness: 0.02 }, 0.7, true),
    spun: (c) => outside({ color: c, map: tex.lathe, metalness: 0.8, roughness: 0.28 }, 0.6),
    /** Trekt een profiel langs een omtrek; cap sluit het af, met een eigen materiaal als `face` er is. */
    turn(o, x, y, strips, mat, { cap, w = 1, h = 1, face } = {}) { const at = [X(x), Y(y)]; if (strips.length) put(sweep(o, strips, { cap: face ? undefined : cap, w, h }), mat, ...at, 0); if (cap && face) put(sweep(o, [], { cap, w, h }), face, ...at, 0); },
    /** Rond lensglas met een dun metalen randje. */
    glass(x, y, r, z, o, { rim = 0.2, rise = 0.1, mat } = {}) { if (rim) put(ring(r + rim, r - 0.12, rise, 0.08), mat, X(x), Y(y), z); put(lensDisc(r), M.optic(eyeTexture(o)), X(x), Y(y), z + rise * 0.6 + 0.02); },
    disc: (x, y, r, z, mat) => put(disc(r), mat, X(x), Y(y), z),
    dot: (x, y, r, z, c) => put(disc(r), outside({ color: c, roughness: 0.5 }, 0.5), X(x), Y(y), z),
    bar: (a, b, y, w, t, mat) => put(slab(b - a, w, 0.05, t, { soft: 0.04 }), mat, X((a + b) / 2), Y(y), 0),
    slab: (x0, y0, x1, y1, r, t, mat) => put(slab(x1 - x0, y1 - y0, r, t, { soft: 0.05 }), mat, X((x0 + x1) / 2), Y((y0 + y1) / 2), 0),
    edge: (side, y0, y1, mat) => wrap(side, y0, y1, mat),
    lamp(x, y, r, z, c = '#d9d6d0', mat = M.lamp) { put(ring(r + 0.24, r - 0.05, 0.1, 0.04), outside({ color: c, metalness: 0.7, roughness: 0.25 }, 0.5), X(x), Y(y), z - 0.02); put(lensDisc(r), mat, X(x), Y(y), z + 0.05); },
    lozenge(x, y, w, h) { put(slab(w + 0.3, h + 0.3, w / 2 + 0.15, 0.04), M.seam, X(x), Y(y), 0); put(slab(w, h, w / 2, 0.08), outside({ map: canvasTexture(96, 368, (g) => { g.scale(40, 40); const q = g.createLinearGradient(0, 0, 0, 9.2); q.addColorStop(0, '#e9e8e4'); q.addColorStop(0.5, '#cfcdc8'); q.addColorStop(1, '#e4e2dd'); g.fillStyle = q; g.fillRect(0, 0, 3, 10); g.fillStyle = '#d2a63f'; for (const a of [1.7, 6.1]) { g.beginPath(); g.roundRect(0.55, a, 1.3, 1.5, 0.2); g.fill(); } g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(0.4, 4.1, 1.6, 0.9); g.strokeStyle = 'rgba(90,88,82,.4)'; g.lineWidth = 0.1; g.strokeRect(0.35, 0.8, 1.7, 7.6); }), roughness: 0.25, metalness: 0.1 }, 0.6), X(x), Y(y), 0); },
    arcStrip(x, y, r, half, a, b, mat) { const [p, q] = [-b, -a].map((d) => (d * Math.PI) / 180), s = new THREE.Shape(), at = (R, t) => [Math.cos(t) * R, Math.sin(t) * R]; s.absarc(0, 0, r + half, p, q, false); s.absarc(...at(r, q), half, q, q + Math.PI, false); s.absarc(0, 0, r - half, q, p, true); s.absarc(...at(r, p), half, p + Math.PI, p + TAU, false); put(new THREE.ShapeGeometry(s, 40), mat, X(x), Y(y), 0.05); },
    mark(geo, x, y, h, mat) { const m = put(geo, mat, X(x), Y(y), 0.03); m.scale.set(h, h, 1); return m; },
    /** Zachte schaduw rond een verhoogd deel. */
    shade(x, y, r, square) { const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2.55, r * 2.55), new THREE.MeshBasicMaterial({ map: tex.soft, transparent: true, depthWrite: false, opacity: square ? 0.7 : 0.8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 })); m.material.userData.seeThrough = true; m.position.set(X(x) + r * 0.03, Y(y) - r * 0.05, base + 0.02); m.renderOrder = 1; group.add(m); },
    word(text, x, y, w, c, weight) { const t = canvasTexture(1024, 256, (g) => { g.fillStyle = '#fff'; g.font = `${weight} 190px ${FONT}`; g.font = `${weight} ${(190 * 1000) / g.measureText(text).width}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 512, 118); }), m = outside({ color: c, map: t, transparent: true, metalness: 0.2, roughness: 0.4 }, 0.8); m.userData.seeThrough = true; put(new THREE.PlaneGeometry(w, w / 4), m, X(x), Y(y), 0.03); },
    logo: (x, y, w) => { const l = logo(w); l.position.set(X(x), Y(y), base + 0.03); group.add(l); },
  };
  DECKS[ph.deck](k, color);
  if (ph.letters) { // xiaomi, van onder naar boven te lezen
    const { x, y, w } = ph.letters, t = canvasTexture(1180, 220, (g) => { g.strokeStyle = '#fff'; g.translate(10, 10); drawXiaomi(g, 196); }), m = outside({ color: color.mark, map: t, transparent: true, metalness: 0.5, roughness: 0.32 }, 0.8);
    m.userData.seeThrough = true; const q = put(new THREE.PlaneGeometry((w * 1180) / 1141, (w * 220) / 1141), m, X(x), Y(y), 0.03); q.rotation.z = Math.PI / 2;
  }
}
