/*
 * Tekengereedschap voor het binnenwerk van de Galaxy Z-toestellen, bovenop dat van de iPhones (inside-apple-kit.js).
 * Elk toestel heeft twee helften: die met de camera's en die met het andere scherm. Beide zijn getekend zoals je er
 * opengeklapt in kijkt, nagemeten op de foto's uit Samsungs eigen reparatiehandleidingen. De spoel voor draadloos
 * laden en de afdekplaten zijn eraf, anders zie je de chips en de batterij niet.
 */
import { apple, andereMaat, shape, box } from './inside-apple-kit.js';
import { eightSided } from './inside-s26-kit.js';

export const ZWART = '#1c1d21', LICHT = '#e9e9e6', KOPER = '#a8652a', GOUD = '#c9a35c';

/** Rand rond de binnenruimte van één plaat, in twee helften. vak = de plaat, hoek = [lb, rb, ro, lo], dik = [l, b, r, o]. */
function raam([X0, Y0, X1, Y1], [a, b, c, d], [l, t, r, o], uit = 1.4) {
  const m = (X0 + X1) / 2, in4 = (q) => Math.max(0.6, q - 1), half = (x, q, h0, h1) => {
    const s = shape([[m, Y0 + uit], [x, Y0 + uit, h0], [x, Y1 - uit, h1], [m, Y1 - uit], [m, Y1 - o], [q, Y1 - o, in4(h1)], [q, Y0 + t, in4(h0)], [m, Y0 + t]], 0.2);
    s.binnen = shape([[m, Y1 - o], [q, Y1 - o, in4(h1)], [q, Y0 + t, in4(h0)], [m, Y0 + t]], 0.2).filter(([, y], i, L) => i < L.length); return s;
  };
  return [half(X0 + uit, X0 + l, a, d), half(X1 - uit, X1 - r, b, c)];
}

/**
 * Eén helft. plaat = [x0, y0, x1, y1] in de maten van het dichte toestel, ijk = { x, y } schuift de maten van de foto
 * naar de echte (zie andereMaat).
 */
export function helft({ plaat, hoeken, dik = [2.4, 2.2, 2.4, 2.2], T, ijk, ...d }) {
  const lift = T / 2 - 3.6, vol = { floor: 0.95 - lift, tint: frame, stekkers: [], velden: [], schroef: [], ...d, ledge: { helften: raam(plaat, hoeken, dik), z: d.rand ?? 2.5 } };
  vol.delen = d.delen.flatMap((e) => (typeof e[0] === 'string' ? [e] : e));
  return ijk ? andereMaat(apple(vol), ijk) : apple(vol);
}

/** Binnenin heeft het frame de kleur van de buitenkant, bij donkere toestellen bijna zwart. */
const frame = (tone) => { const v = [1, 3, 5].map((i) => parseInt((tone ?? '#5c5d65').slice(i, i + 2), 16)), l = (v[0] * 0.3 + v[1] * 0.59 + v[2] * 0.11) / 255, f = 0.4 + 0.5 * Math.min(1, l * 1.1); return `#${v.map((q) => Math.round(q * f).toString(16).padStart(2, '0')).join('')}`; };

/** Rond plaatje met een lichte rand (magneetje of steun). */
export const schijf = (x, y, r = 2, o = {}) => ['staal', [x - r, y - r, x + r, y + r, r], { z: 1.5, kleur: '#7c8794', ...o }];
/** Steunen langs het scharnier: aan één kant rond. */
export const lippen = (x0, x1, ys, rond = 'r', h = 2.7) => ys.map((y) => ['staal', shape(rond === 'r' ? [[x0, y - h, 0.3], [x1, y - h, h], [x1, y + h, h], [x0, y + h, 0.3]] : [[x0, y - h, h], [x1, y - h, 0.3], [x1, y + h, 0.3], [x0, y + h, h]], 0.3).map(([a, b]) => [a, b, 0]), { z: 1.3, r: 0, kleur: '#56606d' }]);
/** Metalen steun van het scharnier, met een roze gelakte schroef aan beide kanten. */
export const scharnier = (x0, y0, x1, y1) => { const m = (x0 + x1) / 2, w = (x1 - x0) / 2; return [
  ['staal', [[x0 + 0.4, y0, 1], [x1 - 0.4, y0, 1], [x1, y0 + 5, 0.6], [x1 - w * 0.5, y0 + 6.4, 0.6], [x1 - w * 0.5, y1 - 6.4, 0.6], [x1, y1 - 5, 0.6], [x1 - 0.4, y1, 1], [x0 + 0.4, y1, 1], [x0, y1 - 4, 0.6], [x0, y0 + 4, 0.6]], { z: 1.7, kleur: '#a9a6a4', op: (q) => { q.vlak(m - w * 0.55, y0 + 6.6, m + w * 0.2, y1 - 6.6, 0.4, 'rgba(235,238,242,.6)'); for (let y = y0 + 8; y < y1 - 7; y += 3.1) q.gat(m - w * 0.75, y, 0.24, '#5a5b60'); } }],
  ...[y0 + 1.9, y1 - 1.9].map((y) => ['bout', [m, y, 1.35], { z: 1.95, goud: 0 }])]; };
/** Schroefkop met een ring eronder. */
export const bout = (x, y, r = 1.35, z = 1.5) => ['bout', [x, y, r], { z, goud: 0 }];
/** Printplaat van Samsung: blauw. */
export const print = (vorm, seed = 3, o = {}) => ['print', vorm, { blauw: 1, seed, ...o }];
/** Zwarte of koperen lintkabel langs een lijn. banen = lichte lijntjes die meelopen. */
export const lint = (pts, w, kleur = '#202125', o = {}) => ['folie', pts, { lint: w, kleur, z: 2.2, ...o }];
/** Gouden sporen op een kabel. */
export const sporen = (pts, ds, kleur = 'rgba(214,160,78,.55)', w = 0.22) => (q) => { for (const d of ds) q.lijn(pts.map(([x, y], i) => { const [a, b] = pts[Math.max(0, i - 1)], [c, e] = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(c - a, e - b) || 1; return [x - ((e - b) / l) * d, y + ((c - a) / l) * d]; }), kleur, w); };
/** Vloeiende lijn door de punten van een kabel. */
export function bocht(P, n = 40) {
  const at = (i) => P[Math.max(0, Math.min(P.length - 1, i))];
  return Array.from({ length: n + 1 }, (_, k) => { const t = (k / n) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(t)), u = t - i, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; return [0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u ** 3)); });
}
/** Lijn die om de kern van de batterij buigt: middelpunt, straal en hoeken in graden (0 = rechts, 90 = onder). */
export const boog = (cx, cy, r, a0, a1, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
/** Camera: metalen huis met een zwarte put. */
export const camera = ([x0, y0, x1, y1], [cx, cy], r, o = {}) => ['cam', [x0, y0, x1, y1, 0.9], { z: 3.2, kleur: '#b4b5b6', ...o, op: (q, k) => { const h = eightSided(cx - r, cy - r, cx + r, cy + r, r * 0.42, 0.6); k.p.fill(h, '#0b0b0d'); k.p.line(h, 'rgba(70,70,74,.95)', 0.3); for (const [a, b] of [[x0 + 1, y0 + 1], [x1 - 1, y0 + 1], [x0 + 1, y1 - 1], [x1 - 1, y1 - 1]]) q.gat(a, b, 0.3, '#5d5e62'); } }];
/** Lens in die put: index van de lens op de achterkant, of een plek in mm. */
export const lens = (i, r, z = 2.6) => [i, r, z, 0.8, r * 0.62];
/** Afschermkap van nikkel met een rand. */
export const kap = (vorm, o = {}) => ['staal', vorm, { z: 1.5, kleur: '#98958d', ...o }];
export const chip = (x0, y0, x1, y1, o = {}) => ['kap', [x0, y0, x1, y1, 0.3], { z: 1.1, kleur: '#17181b', ...o }];
/** Stekker met twee rijen gouden pootjes. */
export const stek = (x0, y0, x1, y1, kleur = '#8d8474') => ['stek', [x0, y0, x1, y1, 0.4], { z: 1.35, kleur, op: (q, k) => { const tall = y1 - y0 > x1 - x0, m = 0.28; k.B(x0 + (tall ? (x1 - x0) * 0.32 : 0.7), y0 + (tall ? 0.7 : (y1 - y0) * 0.32), x1 - (tall ? (x1 - x0) * 0.32 : 0.7), y1 - (tall ? 0.7 : (y1 - y0) * 0.32), '#26221d'); const n = Math.round((tall ? y1 - y0 : x1 - x0) * 1.7); if (tall) for (const x of [x0 + (x1 - x0) * 0.18, x1 - (x1 - x0) * 0.18]) q.stip(x, y0 + 0.9, y1 - 0.9, n, m * 0.6, '#ecd9ad'); else for (const y of [y0 + (y1 - y0) * 0.18, y1 - (y1 - y0) * 0.18]) q.stip(x0 + 0.9, y, y, n, m * 0.6, '#ecd9ad', x1 - 0.9); } }];
/** Geel warmtekussentje op een kap. */
export const geel = (k, x0, y0, x1, y1, bol) => { const m = box(x0, y0, x1, y1, 0.3); k.p.fill(m, bol ? 'rgba(190,168,40,.8)' : 'rgba(146,132,38,.72)'); if (bol) { const g = k.g.createRadialGradient((x0 + x1) / 2, (y0 + y1) / 2, 0.2, (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 0.45); g.addColorStop(0, 'rgba(250,226,90,.95)'); g.addColorStop(1, 'rgba(210,186,50,0)'); k.p.fill(m, g); } };
/** Merkplaatje op de hoofdkap. */
export const merk = (q, k, x0, y0, x1, y1) => { k.p.fill(box(x0, y0, x1, y1, 0.2), '#bdbbb6'); q.tekst('SAMSUNG', (x0 + x1) / 2, (y0 + y1) / 2 + 0.05, (y1 - y0) * 0.72, { kleur: '#22242b', weight: 800, max: (x1 - x0) * 0.9 }); };
/** Blauwe lijmstrook op of naast de batterij. */
export const blauw = (k, pts, o = 1) => { const s = shape(pts, 0.9), g = k.g; k.p.fill(s, `rgba(52,68,184,${o})`); k.p.clip(s, () => { g.fillStyle = 'rgba(120,136,232,.2)'; const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]); for (let x = Math.min(...xs) + 0.7; x < Math.max(...xs); x += 1.5) for (let y = Math.min(...ys) + 0.7; y < Math.max(...ys); y += 1.5) { g.beginPath(); g.arc(x, y, 0.3, 0, 7); g.fill(); } }); k.p.line(s, 'rgba(20,28,96,.5)', 0.14); };
/** Plek om de batterij los te trekken: een lichte haak met pijltjes en 'Pull out'. */
export const trek = (q, x, y, b = 4, h = 9, plat) => { const c = 'rgba(206,214,244,.78)'; if (plat) { q.lijn([[x, y - b], [x, y + b * 0.4], [x + h, y + b * 0.4], [x + h, y - b]], c, 2); q.tekst('Pull out', x + h + 3.4, y - 1.4, 1.9, { kleur: c, rot: -Math.PI / 2 }); return; } q.lijn([[x + b, y], [x, y], [x, y + h], [x + b, y + h]], c, 1.9); q.tekst('Pull out', x + b * 0.7, y + h + 3.2, 1.9, { kleur: c }); };
export const pijl = (q, x, y, dx, dy, s = 1.2, c = 'rgba(214,220,246,.85)') => { q.lijn([[x - dx * s, y - dy * s], [x + dx * s, y + dy * s]], c, 0.42); q.lijn([[x + dx * s - dx * s * 1.1, y + dy * s], [x + dx * s, y + dy * s], [x + dx * s, y + dy * s - dy * s * 1.1]], c, 0.42); };
/** Witte hokjes met een landcode op de kabel. */
export const hokjes = (q, k, list, s = 1.9, size = 1.7) => { for (const [x, y, t] of list) { k.B(x, y, x + s, y + s, '#e6e5df'); if (t) q.tekst(t, x - 0.7, y + s / 2, size, { kleur: LICHT, align: 'right', weight: 600 }); } };
/** Lade voor de simkaart: metalen kooi met veertjes of gaatjes. */
export const simbak = (x0, y0, x1, y1, veer) => ['staal', [x0, y0, x1, y1, 0.5], { z: 1.75, kleur: '#a5a29a', op: (q, k) => { const w = x1 - x0, h = y1 - y0; if (veer) { for (let i = 0; i < 4; i++) for (const s of [0.08, 0.54]) { const x = x0 + w * (0.1 + i * 0.22), y = y0 + h * s; k.B(x, y, x + w * 0.13, y + h * 0.38, '#2b2b2c'); k.B(x + w * 0.04, y + 0.4, x + w * 0.09, y + h * 0.34, '#d6d3ca'); } } else for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) if ((i * 3 + j * 5) % 7 > 2) q.gat(x0 + w * (0.2 + i * 0.1), y0 + h * (0.38 + j * 0.12), 0.32, '#2a2b2d'); } }];
/** Doorzichtige houder van de flitser en de sensoren. */
export const flits = (x0, y0, x1, y1, [a, b, c, d]) => ['plastic', [x0, y0, x1, y1, 2], { z: 2.2, kleur: '#a9b2c8', op: (q, k) => { q.vlak(x0 + 1.2, y0 + 1.2, x1 - 1.2, y1 - 1.2, 1.4, 'rgba(214,220,238,.5)'); k.p.fill(box(a, b, c, d, 1), '#16171a'); q.gat(a + 0.6, d + 1.9, 0.55); q.gat(a + 2.5, d + 1.9, 0.75); } }];
/** Lichtblauwe velden en andere opdruk op een batterij. */
export const veld = (k, list, kleur = '#a3b6d6') => { for (const v of list) k.p.fill(box(...v, 0.6), kleur); };
/** Dof gekleurde lakstip op een schroef. */
export const lak = (x, y, r = 1.35) => ['bout', [x, y, r], { z: 1.2, goud: 0, op: (q, k) => { k.D(x, y, r * 0.95, '#8c3a62'); k.D(x, y, r * 0.5, '#4a1c33'); } }];
/** Stickertje met een code. */
export const sticker = (x0, y0, x1, y1, z = 1.2) => ['staal', [x0, y0, x1, y1, 0.2], { z, kleur: '#e4e4df', op: (q) => q.qr(x0 + 0.35, y0 + 0.35, Math.min(x1 - x0, y1 - y0) - 0.7, 'rgba(24,24,28,.85)') }];
/** Vlakke ronde trilmotor. */
export const trilmotor = (x, y, r = 5) => ['staal', [x - r, y - r, x + r, y + r, r], { z: 2.2, kleur: '#c6c4bd', op: (q, k) => { k.D(x, y, r - 0.55, '#141518'); k.O(x, y, r - 0.6, 'rgba(255,255,255,.25)', 0.12); q.tekst('P3SC', x, y, 2.5, { kleur: '#dcdcd8', weight: 700, rot: 1.35 }); } }];
/** Luidspreker met twee openingen in een lichte rubberen ring. */
export const toeter = (x0, y0, x1, y1) => ['plastic', [x0, y0, x1, y1, 1.2], { z: 2.1, kleur: '#b4bfd6', op: (q, k) => { const m = (x0 + x1) / 2; for (const [a, b] of [[x0 + 1, m - 0.35], [m + 0.35, x1 - 1]]) k.p.fill(box(a, y0 + 1, b, y1 - 1, 0.5), '#121316'); } }];

/** De lange tekst langs de rand van elke Samsung-batterij. */
export const eigen = (q, x, y, rot, w, size) => q.tekst('SAMSUNG PROPRIETARY', x, y, size, { kleur: '#1c1e26', rot, max: w, weight: 600 });
/** Dunne blauwe omlijning. */
export const omlijn = (k, pts, r = 1.4, w = 0.32) => k.p.line(shape(pts, r), '#4348a8', w);

/** Kleine regels zoals op elke Samsung-batterij. */
export const regels = (model, x, y, w, stap = 1.75, z = 1.05) => ['Rechargeable Li-ion Battery', `Model ${model}`, 'Rated / Typical Capacity  mAh', 'Nominal Voltage  Vdc', 'Rated / Typical Energy  Wh', 'Charge Voltage  Vdc', 'Do not disassemble, crush, puncture, heat or burn.', 'Authorized Service Provider only.'].map((t, i) => [t, x, y + i * stap, z, w]);
export { shape, box, eightSided };
