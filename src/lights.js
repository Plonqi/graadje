/*
 * De lichten op de achterkant van de Nothing Phones: strips, losse lampjes en de ronde Glyph Matrix.
 * Een strip bestaat uit vakjes die elk hun eigen helderheid hebben, net als in het echt. De matrix is een rooster van
 * vierkante lampjes waar getallen op passen. Het podium (stage.js) laat ze lopen; hier staat hoe ze eruitzien en wat ze doen.
 */
import * as THREE from 'three';
import { canvasTexture } from './shapes.js';

const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = (t) => { const q = clamp(t); return q * q * (3 - 2 * q); };

/** Punten op een boog rond (x, y), van hoek a naar hoek b in graden; 0 is rechts en met de klok mee. */
export const bow = (x, y, r, a, b, n = Math.max(8, Math.ceil(Math.abs(b - a) / 3))) => Array.from({ length: n + 1 }, (_, i) => { const t = ((a + ((b - a) * i) / n) * Math.PI) / 180; return [x + Math.cos(t) * r, y + Math.sin(t) * r]; });

/** Knipt een lijn in `zones` even lange stukken en maakt er plaatjes van w breed van, met ronde uiteinden. */
export function strips(line, w, zones = 1, round = true) {
  const far = [0]; for (let i = 1; i < line.length; i++) far.push(far[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const total = far.at(-1), at = (d) => { let i = 1; while (i < line.length - 1 && far[i] < d) i++; const t = (d - far[i - 1]) / (far[i] - far[i - 1] || 1); return [0, 1].map((c) => line[i - 1][c] + (line[i][c] - line[i - 1][c]) * t); };
  const h = w / 2, inner = round ? h : 0, len = total - inner * 2;
  return Array.from({ length: zones }, (_, z) => {
    const from = inner + (len * z) / zones, to = inner + (len * (z + 1)) / zones;
    const mid = [at(from), ...line.filter((_, i) => far[i] > from + 0.05 && far[i] < to - 0.05), at(to)], L = [], R = [];
    mid.forEach((q, i) => { const p = mid[Math.max(0, i - 1)], n = mid[Math.min(mid.length - 1, i + 1)], dx = n[0] - p[0], dy = n[1] - p[1], s = Math.hypot(dx, dy) || 1; L.push([q[0] - (dy / s) * h, q[1] + (dx / s) * h]); R.push([q[0] + (dy / s) * h, q[1] - (dx / s) * h]); });
    const cap = (q, from2, turn) => (round ? Array.from({ length: 11 }, (_, i) => { const t = from2 + (turn * (i + 1)) / 12; return [q[0] + Math.cos(t) * h, q[1] + Math.sin(t) * h]; }) : []);
    const way = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]);
    return [...L, ...(z === zones - 1 ? cap(mid.at(-1), way(mid.at(-2), mid.at(-1)) + Math.PI / 2, -Math.PI) : []), ...R.reverse(), ...(z ? [] : cap(mid[0], way(mid[0], mid[1]) - Math.PI / 2, -Math.PI))];
  });
}

/* ---------- Glyph Matrix ---------- */

const BIG = { 0: '01110 10001 10011 10101 11001 10001 01110', 1: '00100 01100 00100 00100 00100 00100 01110', 2: '01110 10001 00001 00110 01000 10000 11111', 3: '11111 00010 00100 00010 00001 10001 01110', 4: '00010 00110 01010 10010 11111 00010 00010', 5: '11111 10000 11110 00001 00001 10001 01110', 6: '00110 01000 10000 11110 10001 10001 01110', 7: '11111 00001 00010 00100 01000 01000 01000', 8: '01110 10001 10001 01110 10001 10001 01110', 9: '01110 10001 10001 01111 00001 00010 01100', '%': '11001 11010 00010 00100 01000 01011 10011', '°': '010 101 010 000 000 000 000', '-': '000 000 000 111 000 000 000' };
const SMALL = { 0: '111 101 101 101 111', 1: '010 110 010 010 111', 2: '111 001 111 100 111', 3: '111 001 111 001 111', 4: '101 101 111 001 001', 5: '111 100 111 001 111', 6: '111 100 111 101 111', 7: '111 001 001 010 010', 8: '111 101 111 101 111', 9: '111 101 111 001 111', '%': '101 001 010 100 101', '°': '11 11 00 00 00', '-': '000 000 111 000 000' };
/** Lampjes die branden voor een paar regels tekst, op een rooster van n bij n. */
export function letters(rows, n) {
  const set = n < 20 ? SMALL : BIG, high = n < 20 ? 5 : 7, on = new Set(), gap = rows.length > 1 && n < 20 ? 1 : 2; let y = Math.floor((n - rows.length * high - (rows.length - 1) * gap) / 2);
  for (const full of rows) {
    const row = n < 20 && String(full).length > 3 ? String(full).replace('%', '') : full; // 100% past niet op de kleine
    const list = [...String(row)].filter((c) => set[c]).map((c) => set[c].split(' ')), wide = list.reduce((s, l) => s + l[0].length + 1, -1); let x = Math.round((n - wide) / 2);
    for (const l of list) { l.forEach((line, j) => [...line].forEach((v, i) => v === '1' && on.add((y + j) * n + x + i))); x += l[0].length + 1; }
    y += high + gap;
  }
  return on;
}
/** Geluidsgolf, zoals op de productfoto. */
const WAVE = [1, 0, 0, 2, 0, 3, 1, 0, 3, 8, 11, 5, 9, 4, 1, 6, 8, 4, 10, 7, 6, 2, 1, 0, 0];
/** De kleine matrix van de (4a) Pro: per kolom de bovenste en onderste lamp die brandt. */
const WAVE13 = [[6, 6], [6, 6], [6, 7], [3, 9], [5, 8], [6, 11], [6, 8], [2, 7], [5, 6], [3, 7], [4, 9], [5, 6], [6, 6]];
const wave = (n, shift = 0) => { if (n === 13) { const on = new Set(); for (let i = 0; i < 13; i++) { const [p, q] = WAVE13[(((i + Math.round(shift / 2)) % 13) + 13) % 13]; for (let j = p; j <= q; j++) on.add(j * 13 + i); } return on; } const on = new Set(), c = (n - 1) / 2; for (let i = 0; i < n; i++) { const a = WAVE[Math.floor((((i / n) * 25 + shift) % 25 + 25) % 25)] * (n / 34); for (let d = -Math.round(a * 0.6); d <= Math.round(a * 0.5); d++) on.add(Math.round(c + d) * n + i); } return on; };

export class Matrix {
  /** @param n lampjes op een rij; r en size in mm: de straal van de schijf en de maat van het rooster */
  constructor(n, r, size, { tone = '#1d1d20', glass = '#0c0c0e' } = {}) {
    this.n = n; this.r = r; this.size = size; this.tone = tone; this.glass = glass; this.rows = null; this.last = '';
    this.map = canvasTexture(768, 768, (g) => { this.g = g; this.paint((i) => (wave(n).has(i) ? 1 : 0)); });
    this.inside = Array.from({ length: n * n }, (_, i) => Math.hypot((i % n) - (n - 1) / 2, Math.floor(i / n) - (n - 1) / 2) <= n / 2 + 0.05);
  }
  /** value(i, x, y) is de helderheid van een lampje; x en y lopen van -1 tot 1. */
  paint(value) {
    const { g, n, r, size } = this, s = 768, u = s / (2 * r), c = (size / n) * u, o = s / 2 - (size / 2) * u; g.globalAlpha = 1; g.fillStyle = this.glass; g.fillRect(0, 0, s, s);
    const lit = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = i - (n - 1) / 2, y = j - (n - 1) / 2; if (Math.hypot(x, y) > n / 2 + 0.05) continue;
      g.fillStyle = this.tone; g.fillRect(o + i * c + c * 0.07, o + j * c + c * 0.07, c * 0.86, c * 0.86); const v = clamp(value(j * n + i, (x * 2) / n, (y * 2) / n)); if (v > 0.02) lit.push([i, j, v]);
    }
    g.save(); g.shadowColor = 'rgba(214,226,255,.75)'; g.shadowBlur = c * 0.9; g.fillStyle = '#fff'; for (const [i, j, v] of lit) { g.globalAlpha = v; g.fillRect(o + i * c + c * 0.07, o + j * c + c * 0.07, c * 0.86, c * 0.86); } g.restore();
  }
  /** t is de tijd in de animatie (0 tot 1), of 1 als alles stilstaat; level is hoe fel hij brandt. */
  show(t, level) {
    const { n } = this, key = `${t.toFixed(3)} ${level.toFixed(2)} ${this.rows}`; if (key === this.last) return; this.last = key;
    const text = this.rows ? letters(this.rows, n) : wave(n), run = t < 0.62 ? wave(n, t * 60) : null;
    this.paint((i, x, y) => { const d = Math.hypot(x, y); let v = 0; if (t < 0.24) v = Math.exp(-(((d - t * 5.4) * 5) ** 2)); else if (run) v = run.has(i) ? smooth((t - 0.2) * 9) * smooth((0.62 - t) * 14) : 0; else v = text.has(i) ? smooth((t - 0.64 - (x + 1) * 0.1) * 12) : 0; return v * level; });
    this.map.needsUpdate = true;
  }
}

/* ---------- Het spel van de lichten ---------- */

export const PLAY = 3.6; // seconden
/** Helderheid van een vakje op plek `at` (0 tot 1) op tijd t in seconden. */
export function beat(at, t) {
  if (t >= PLAY) return 1;
  const run = (from, long, back) => { const p = (t - from) / long; if (p < 0 || p > 1) return 0; const d = (back ? 1 - p : p) * 1.5 - 0.25 - at; return Math.exp(-((d * (d < 0 !== !!back ? 9 : 4.5)) ** 2)); };
  const flash = (from) => clamp(1 - Math.abs(t - from) / 0.13) ** 0.6;
  return clamp(Math.max(run(0, 0.95), run(0.85, 0.95, true), flash(1.98), flash(2.3), smooth((t - 2.55 - at * 0.55) / 0.5)));
}
/** Alle lichten van een toestel: vakjes { at, meter, set } en matrices. */
export class Lights {
  constructor() { this.lamps = []; this.boards = []; this.level = null; this.t = PLAY; this.on = 1; this.dim = 1; }
  get any() { return this.lamps.length > 0 || this.boards.length > 0; }
  /** Tekent de stand op tijd t; `on` is 0 (uit) tot 1, `dim` maakt plaats voor de warmtekleuren. */
  apply() {
    const { t, level } = this, on = this.on * this.dim;
    for (const l of this.lamps) { const still = level !== null && l.meter !== undefined ? smooth((level - l.meter) * 40 + 0.5) : 1; l.set(on * (l.still ? 1 : t >= PLAY ? still : Math.min(1, beat(l.at, t) * (t > 2.55 ? still : 1)))); }
    for (const b of this.boards) b.show(clamp(t / PLAY), on);
  }
}

/** Gereedschap voor decks.js: `light` maakt een lamp van een omtrek, `halo` het schijnsel eromheen. */
export function lamps(lights, { put, X, Y, outside }) {
  const white = new THREE.Color('#ffffff');
  const make = (pts, z, { at = 0, meter, off = '#dcdde0', color = white, power = 0.95, still } = {}) => {
    const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(X(x), Y(y)))), mat = outside({ color: off, emissive: color, emissiveIntensity: 0, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
    put(new THREE.ShapeGeometry(s, 24), mat, 0, 0, z); return { at, meter, still, set: (v) => { mat.emissiveIntensity = v * power; } };
  };
  const halo = (list, draw, box, color = '#ffffff', power = 0.42, lift = 0.045) => {
    const [x0, y0, x1, y1] = box, k = 7, t = canvasTexture(Math.ceil((x1 - x0) * k), Math.ceil((y1 - y0) * k), (g) => { g.scale(k, k); g.translate(-x0, -y0); g.strokeStyle = g.fillStyle = '#fff'; g.lineCap = g.lineJoin = 'round'; for (const [b, a] of [[1.6 * k, 0.75], [0.5 * k, 0.5]]) { g.save(); g.filter = `blur(${b}px)`; g.globalAlpha = a; draw(g); g.restore(); } });
    const mat = new THREE.MeshBasicMaterial({ map: t, color, transparent: true, depthWrite: false, opacity: 0, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); mat.userData.seeThrough = true;
    const m = put(new THREE.PlaneGeometry(x1 - x0, y1 - y0), mat, X((x0 + x1) / 2), Y((y0 + y1) / 2), lift); m.renderOrder = 1; const now = new Map(); mat.color.multiplyScalar(1);
    // Het schijnsel volgt het gemiddelde van de vakjes
    return list.map((l) => ({ ...l, set: (v) => { l.set(v); now.set(l, v); let sum = 0; for (const q of now.values()) sum += q; m.userData.glow = (sum / list.length) * power; mat.userData.glow = m.userData.glow; } }));
  };
  const bounds = (pts, m) => [Math.min(...pts.map((q) => q[0])) - m, Math.min(...pts.map((q) => q[1])) - m, Math.max(...pts.map((q) => q[0])) + m, Math.max(...pts.map((q) => q[1])) + m];
  return {
    /** Strip langs een lijn, w breed. at [van, tot]: wanneer hij aan de beurt is; meter: loopt mee met de lading. */
    beam(line, w, { zones = 1, at = [0, 1], meter = false, z = 0.06, round = true, glow, ...o } = {}) {
      const list = strips(line, w, zones, round).map((p, i) => make(p, z, { ...o, at: at[0] + ((at[1] - at[0]) * (i + 0.5)) / zones, meter: meter ? i / zones : undefined }));
      lights.lamps.push(...halo(list, (g) => { g.lineWidth = w; if (!round) g.lineCap = 'butt'; g.beginPath(); line.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.stroke(); }, bounds(line, w / 2 + 6), o.color, glow));
    },
    /** Los lampje met een eigen omtrek, zoals een rondje of een vierkant. */
    led(pts, { z = 0.06, glow, lift, ...o } = {}) { lights.lamps.push(...halo([make(pts, z, o)], (g) => { g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.fill(); }, bounds(pts, 6), o.color, glow, lift)); },
    matrix(x, y, r, z, n, size, o) { const b = new Matrix(n, r, size, o); lights.boards.push(b); const mat = outside({ color: '#ffffff', map: b.map, emissive: '#ffffff', emissiveMap: b.map, emissiveIntensity: 0.55, roughness: 0.2, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.03 }, 0.8, true); return put(new THREE.CircleGeometry(r, 72), mat, X(x), Y(y), z); },
  };
}
export const round = (x, y, r, n = 40) => Array.from({ length: n }, (_, i) => [x + Math.cos((i * TAU) / n) * r, y + Math.sin((i * TAU) / n) * r]);
export const square = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
