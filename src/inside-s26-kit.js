/*
 * Tekengereedschap voor het binnenwerk van de S26-serie.
 * Alle maten in mm, gezien vanaf de achterkant, rechtstreeks nagemeten op foto's
 * uit de reparatiehandleidingen van Samsung.
 */
import * as THREE from 'three';
import { setZones, smooth, ribbon, plateOf, rng, atlases, bench, painter } from './inside-kit.js';
import { canvasTexture } from './shapes.js';
import { Loose } from './loose.js';

const same = (x, y) => [x, y];
const ZONE = { top: same, bot: same, any: same };
const ready = () => setZones(ZONE);
ready(); // de vormen van elk toestel worden bij het laden al gemaakt
export const shape = (pts, r = 0.4) => smooth(pts, r, 'any');
export const box = (x0, y0, x1, y1, r = 0.4) => plateOf(x0, y0, x1, y1, 'any', r);
export const flex = (left, right) => ribbon(left, right);
/** Kabel die zich onderaan splitst: buitenkant links, binnenkant van beide takken, buitenkant rechts. */
export function fork(left, innerLeft, innerRight, right) {
  const a = ribbon(left, right), b = ribbon(innerLeft, innerRight);
  return Object.assign([...a.L, ...[...b.L].reverse(), ...b.R, ...[...a.R].reverse()], { L: a.L, R: a.R });
}

const INK = '#1c1d20', LIGHT = '#f1f0ec';

/** Alles om een laag te beschilderen. */
export function brushes(p) {
  const { g } = p;
  const T = (s, x, y, size, col = INK, o) => p.text(s, x, y, size, 'any', col, o);
  const B = (x0, y0, x1, y1, col, r = 0) => p.box(x0, y0, x1, y1, 'any', col, r);
  const D = (x, y, r, col) => p.dot(x, y, r, 'any', col);
  const O = (x, y, r, col, w) => p.ring(x, y, r, 'any', col, w);
  const path = (pts, col, w, close) => { g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); if (close) g.closePath(); g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'butt'; g.stroke(); };
  const bounds = (s) => [Math.min(...s.map((q) => q[0])), Math.min(...s.map((q) => q[1])), Math.max(...s.map((q) => q[0])), Math.max(...s.map((q) => q[1]))];

  const k = {
    p, g, T, B, D, O, path,
    /** Printplaat met banen, gaatjes en een lichte rand. */
    board(s, [body, light, dark], seed, n = 260) {
      const r = rng(seed), [x0, y0, x1, y1] = bounds(s); p.fill(s, body);
      p.clip(s, () => {
        g.lineWidth = 0.08; g.lineCap = 'round';
        for (let i = 0; i < n; i++) {
          const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), dir = Math.floor(r() * 4) * (Math.PI / 2), a = 1 + r() * 3.4, b = 0.8 + r() * 3.4, turn = r() > 0.5 ? Math.PI / 4 : -Math.PI / 4, lines = 1 + Math.floor(r() * 4), col = r() > 0.45 ? light : dark;
          for (let l = 0; l < lines; l++) { const o = l * 0.24, ox = Math.abs(Math.sin(dir)) * o, oy = Math.abs(Math.cos(dir)) * o, qx = x + Math.cos(dir) * a + ox, qy = y + Math.sin(dir) * a + oy; g.strokeStyle = col; g.beginPath(); g.moveTo(x + ox, y + oy); g.lineTo(qx, qy); g.lineTo(qx + Math.cos(dir + turn) * b, qy + Math.sin(dir + turn) * b); g.stroke(); }
          if (r() > 0.6) { g.fillStyle = r() > 0.55 ? 'rgba(214,180,110,.8)' : light; g.beginPath(); g.arc(x, y, 0.12, 0, 7); g.fill(); }
        }
      });
      p.line(s, 'rgba(255,255,255,.14)', 0.14);
    },
    /** Afschermkap: geborsteld metaal met een glanzende rand. */
    can(s, col, grain = 0.1) { const [x0, , x1] = bounds(s); p.fill(s, col); p.brush(s, x0, x1, grain, 9); p.line(s, 'rgba(255,253,244,.9)', 0.42); p.line(s, 'rgba(70,58,40,.5)', 0.14); },
    steel(s, col = '#c9c3b9', edge = 'rgba(255,253,248,.75)') { p.fill(s, col); p.line(s, edge, 0.24); p.line(s, 'rgba(40,36,30,.35)', 0.08); },
    /** Camerahuis: metalen raam met een donkere opening. */
    camera(s, hole, tone = '#b9b9b8', well = '#0b0b0d') {
      const [x0, y0, x1, y1] = bounds(s); p.fill(s, p.grad(x0, y0, x1, y1, [[0, '#d2d2d0'], [0.5, tone], [1, '#a3a3a3']])); p.line(s, 'rgba(255,255,255,.85)', 0.34); p.line(s, 'rgba(30,30,32,.5)', 0.1);
      if (hole) { p.fill(hole, well); p.line(hole, 'rgba(70,70,72,.95)', 0.3); }
    },
    dark(s, col = '#232327', edge = 'rgba(255,255,255,.12)') { p.fill(s, col); p.line(s, edge, 0.2); },
    /** Groef in zwart kunststof: donkere lijn met een lichte onderrand. */
    groove(pts, w = 0.16) { path(pts, 'rgba(0,0,0,.62)', w); path(pts.map(([x, y]) => [x + 0.12, y + 0.14]), 'rgba(255,255,255,.12)', w * 0.8); },
    /** Lintkabel met fijne banen in de lengte. */
    ribbon(s, col = '#1f1f22', { edge = 'rgba(255,255,255,.14)', line = 'rgba(255,255,255,.035)', n = 22, from = 0, to = 1, w = 0.06 } = {}) {
      p.fill(s, col); p.line(s, edge, 0.13); if (!s.L) return;
      p.clip(s, () => { for (let i = 1; i < n; i++) k.track(s, from + ((to - from) * i) / n, line, w); });
    },
    track(s, t, col, w, y0 = -1, y1 = 999) {
      const { L, R } = s; g.beginPath(); let on = false;
      for (let i = 0; i <= 90; i++) { const a = L[Math.round((i / 90) * (L.length - 1))], b = R[Math.round((i / 90) * (R.length - 1))], x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; if (y < y0 || y > y1) continue; g[on ? 'lineTo' : 'moveTo'](x, y); on = true; }
      g.strokeStyle = col; g.lineWidth = w; g.stroke();
    },
    arrow(x, y, w, head, stem, len, col = LIGHT) { g.fillStyle = col; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w / 2, y + head); g.lineTo(x + stem / 2, y + head); g.lineTo(x + stem / 2, y + len); g.lineTo(x - stem / 2, y + len); g.lineTo(x - stem / 2, y + head); g.lineTo(x - w / 2, y + head); g.fill(); },
    plus(x, y, s = 0.75, col = LIGHT, w = 0.42) { g.fillStyle = col; g.fillRect(x - s, y - w / 2, s * 2, w); g.fillRect(x - w / 2, y - s, w, s * 2); },
    /** Lettertjes op een kabel. */
    note: (s, x, y, size, o) => T(s, x, y, size, LIGHT, { weight: 600, ...o }),
    code(x, y, s, col, seed, n = 14) { p.matrix(x, y, s, 'any', n, col, seed); },
    /** Printstekker: donkere kern, rijen contacten en vergulde uiteinden. */
    socket(x0, y0, x1, y1) {
      const w = x1 - x0, h = y1 - y0, tall = h > w, long = tall ? h : w, wide = tall ? w : h;
      g.save(); g.translate(x0, y0); if (tall) { g.translate(w, 0); g.rotate(Math.PI / 2); }
      const fill = (a, b, c, d, col) => { g.fillStyle = col; g.fillRect(a, b, c, d); };
      fill(0, 0, long, wide, '#8f8474'); fill(0.12, 0.12, long - 0.24, wide - 0.24, '#c3ad84'); fill(0.8, wide * 0.3, long - 1.6, wide * 0.4, '#2a2520'); fill(1, wide * 0.46, long - 2, wide * 0.1, '#77695a');
      for (let q = 0.95; q < long - 1; q += 0.34) { fill(q, wide * 0.1, 0.17, wide * 0.2, '#efe0bb'); fill(q, wide * 0.7, 0.17, wide * 0.2, '#efe0bb'); fill(q + 0.17, wide * 0.1, 0.1, wide * 0.2, '#5a4c3a'); fill(q + 0.17, wide * 0.7, 0.1, wide * 0.2, '#5a4c3a'); }
      for (const q of [0.1, long - 0.86]) { fill(q, 0.1, 0.76, wide - 0.2, '#d9b468'); fill(q + 0.2, wide * 0.3, 0.36, wide * 0.4, '#6e5326'); }
      g.restore();
    },
    /** Zilveren opbergdop van een stekker. */
    lid(x0, y0, x1, y1, col = '#a29d95', r = 0.35) { const s = box(x0, y0, x1, y1, r); p.fill(s, p.grad(x0, y0, x0, y1, [[0, '#c3beb6'], [0.3, col], [1, '#8f8a82']])); p.line(s, 'rgba(255,255,255,.55)', 0.16); },
    /** Oorspeaker: metalen plaat met bobbels en een venster. */
    plate(s, bumps, [x0, y0, x1, y1], window = '#7f8596') {
      const [a, b, c, d] = bounds(s); p.fill(s, p.grad(a, b, c, d, [[0, '#cfcfce'], [0.45, '#b4b4b4'], [1, '#c6c6c5']])); p.brush(s, a, c, 0.05, 3); p.line(s, 'rgba(255,255,255,.8)', 0.24);
      for (const [q0, r0, q1, r1] of bumps) { const m = box(q0, r0, q1, r1, 0.9); p.fill(m, 'rgba(255,255,255,.28)'); p.line(m, 'rgba(255,255,255,.95)', 0.26); path([[q0 + 0.5, r1 + 0.05], [q1 - 0.5, r1 + 0.05]], 'rgba(40,40,42,.55)', 0.16); }
      const m = box(x0, y0, x1, y1, 0.7); p.fill(m, p.grad(x0, y0, x1, y1, [[0, '#9aa2b4'], [1, window]])); p.line(m, 'rgba(255,255,255,.95)', 0.34); p.line(m, 'rgba(30,30,34,.6)', 0.12); D((x0 + x1) / 2, (y0 + y1) / 2 + 0.1, 0.36, '#dfe9ff');
    },
    /** Flitser: wit blokje met een gele kern. */
    lamp(s, x, y, r = 1.7) { p.fill(s, '#f4f3ee'); p.line(s, 'rgba(160,158,150,.6)', 0.12); const q = g.createRadialGradient(x, y, 0.1, x, y, r); q.addColorStop(0, '#f2c766'); q.addColorStop(0.35, '#f6dfa6'); q.addColorStop(1, 'rgba(246,244,238,0)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); },
    usb(x0, y0, x1, y1, s = 'USB') { const m = box(x0, y0, x1, y1, 0.7); p.fill(m, p.grad(0, y0, 0, y1, [[0, '#8b8985'], [0.18, '#efede8'], [0.7, '#cfcbc3'], [1, '#98948d']])); p.line(m, 'rgba(255,255,255,.85)', 0.2); B(x0 + 0.8, y1 - 0.5, x1 - 0.8, y1 - 0.15, 'rgba(40,40,42,.6)'); T(s, (x0 + x1) / 2, (y0 + y1) / 2, 1.5, 'rgba(48,44,40,.9)', { weight: 600, max: (x1 - x0) * 0.7 }); },
    /** Trilmotor: glanzend raam met zwarte schuimpjes. */
    motor(x0, y0, x1, y1, pads) { const m = box(x0, y0, x1, y1, 0.6); p.fill(m, '#8e8b86'); p.brush(m, x0, x1, 0.08, 4); for (const q of pads) p.fill(box(...q, 0.3), '#1d1d1f'); p.line(m, '#e9e6e0', 0.5); p.line(m, 'rgba(30,30,32,.6)', 0.1); },
    battery(s, d) { battery(k, s, d); },
  };
  return k;
}

/** De batterij: folie, trekstrips en de opdruk. `bare`: los op de mat, dus zonder de schaduw van de bak. */
function battery(k, s, d) {
  const { p, g, T, B, D, O, path } = k, xs = s.map((q) => q[0]), ys = s.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const L = { align: 'left', weight: 500 }, C = { weight: 600 };
  p.fill(s, d.tone ?? '#dfe1e6');
  p.clip(s, () => {
    d.under?.(k); // gekleurd vel of tape onder de opdruk
    for (const v of d.veil ?? []) p.fill(v, 'rgba(96,100,110,.2)');
    g.fillStyle = 'rgba(255,255,255,.12)'; const r = rng(3); for (let i = 0; i < 40; i++) { const x = x0 + r() * (x1 - x0); g.fillRect(x, y0, 0.08 + r() * 0.2, y1 - y0); }
    g.fillStyle = p.grad(x0, 0, x1, 0, [[0, 'rgba(96,104,122,.65)'], [0.012, 'rgba(255,255,255,.75)'], [0.05, 'rgba(255,255,255,0)'], [0.955, 'rgba(255,255,255,0)'], [0.985, 'rgba(255,255,255,.8)'], [1, 'rgba(96,104,122,.65)']]); g.fillRect(x0, y0, x1 - x0, y1 - y0);
    if (!d.bare) { g.fillStyle = p.grad(0, y0, 0, y0 + 4, [[0, 'rgba(20,21,24,.75)'], [0.25, 'rgba(60,62,68,.3)'], [1, 'rgba(60,62,68,0)']]); g.fillRect(x0, y0, x1 - x0, 4); }
    g.fillStyle = p.grad(0, y1 - 1.6, 0, y1, [[0, 'rgba(30,32,36,0)'], [0.7, 'rgba(255,255,255,.3)'], [1, 'rgba(30,32,36,.7)']]); g.fillRect(x0, y1 - 1.6, x1 - x0, 1.6);
    if (!d.bare) for (const [cx, cy, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) p.fill(shape([[cx, cy], [cx + sx * 4.6, cy], [cx + sx * 2.4, cy + sy * 0.8], [cx + sx * 0.5, cy + sy * 2.4], [cx, cy + sy * 3.4]], 0.5), 'rgba(24,25,28,.92)');
    for (const q of d.bars ?? []) B(...q, '#2f2f33');
    for (const [t, x, y, size, max, o] of d.rows ?? []) T(t, x, y, size, INK, { ...L, ...(max ? { max } : {}), ...o });
    if (d.side) { const [x, y, size, len, rot] = d.side; T('SAMSUNG PROPRIETARY', x, y, size, INK, { weight: 500, rot, max: len }); }
    if (d.name) { const [x, y, size, max] = d.name; T('SAMSUNG', x, y, size, INK, { weight: 800, align: 'left', max }); }
    if (d.code) k.code(...d.code, INK, 91, 20);
    if (d.pse) { const [x, y, q = 1.85] = d.pse; O(x, y, q, INK, 0.2); T('PS', x, y - 0.45, 1.5, INK, C); T('E', x, y + 0.95, 1.3, INK, C); }
    if (d.five) { const [x, y, q = 1.9] = d.five; O(x, y, q, INK, 0.7); T('5', x, y + 0.05, 2.2, INK, { weight: 700 }); }
    if (d.ce) { const [x, y, q = 2] = d.ce; g.strokeStyle = INK; g.lineWidth = q * 0.3; for (const o of [0, q * 2]) { g.beginPath(); g.arc(x + o, y, q, 0.9, 5.38); g.stroke(); } path([[x + q, y], [x + q * 2.6, y]], INK, q * 0.3); }
    if (d.bin) { // doorgestreepte afvalbak
      const [x, y, q = 1] = d.bin, z = (a, b) => [x + a * q, y + b * q]; path([z(-5, -5.6), z(5, -5.6)], INK, 0.5 * q); path([z(-4, -5.4), z(-3, 5.4), z(2, 5.4)], INK, 0.42 * q); path([z(4, -5.4), z(3.2, 4)], INK, 0.42 * q); path([z(-6.6, -6.4), z(6.4, 6.6)], INK, 0.36 * q); path([z(6.4, -6.4), z(-6.6, 6.6)], INK, 0.36 * q); O(...z(2.6, 5), 1.15 * q, INK, 0.5 * q); B(...z(-1.4, -6.6), ...z(1.4, -5.8), INK); }
    if (d.loop) { // kringloop van drie pijlen
      const [x, y, q = 4] = d.loop; for (let i = 0; i < 3; i++) { const a = i * 2.094 - 1.571; const z = (t, r) => [x + Math.cos(a + t) * r, y + Math.sin(a + t) * r]; path([z(0.42, q * 0.72), z(0.1, q), z(-0.35, q * 0.98), z(-0.75, q * 0.8), z(-0.5, q * 0.5), z(0.1, q * 0.52)], INK, 0.3, true); path([z(0.1, q * 1.12), z(0.62, q * 0.86), z(0.05, q * 0.4)], INK, 0.3); } }
    for (const [x, y, q, t] of d.marks ?? []) { p.line(box(x - q, y - q, x + q, y + q, 0.5), INK, 0.2); T(t, x, y, q * 1.3, INK, { weight: 700, max: q * 1.7 }); }
    for (const [x, y, q] of d.ccc ?? []) { g.strokeStyle = INK; g.lineWidth = 0.2; g.beginPath(); g.ellipse(x, y, q, q * 0.82, 0, 0, 7); g.stroke(); T('CCC', x, y, q * 0.9, INK, { weight: 700, max: q * 1.4 }); }
    for (const [x, y, a] of d.arrows ?? []) { D(x, y, 1.2, INK); g.save(); g.translate(x, y); g.rotate(a); path([[-0.62, 0], [0.5, 0]], '#e6e8ee', 0.3); g.beginPath(); g.moveTo(0.75, 0); g.lineTo(0.1, -0.5); g.lineTo(0.1, 0.5); g.fillStyle = '#e6e8ee'; g.fill(); g.restore(); }
  });
}

/** Weerstandjes en condensatoren, een beetje onregelmatig zoals op een echte print. */
function scatter(fields, board, sub) {
  const r = rng(77), out = [];
  for (const [x0, y0, x1, y1, nx, ny, z, len, cols] of fields) for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    if (nx * ny > 6 && r() < 0.22) continue;
    const x = nx > 1 ? x0 + ((x1 - x0) * i) / (nx - 1) : (x0 + x1) / 2, y = ny > 1 ? y0 + ((y1 - y0) * j) / (ny - 1) : (y0 + y1) / 2, big = r() < 0.12 ? 1.35 : 0.72 + r() * 0.32;
    out.push([x + (r() - 0.5) * 0.12, y + (r() - 0.5) * 0.12, len * big, r() < 0.8 === nx > ny ? 1 : 0, r() < 0.16 ? '#2b2c30' : cols[Math.floor(r() * cols.length)], z === 'top' ? board : sub]);
  }
  return out;
}

/** Hoeken rechtsaf: gat van een cameralens. */
export const eightSided = (x0, y0, x1, y1, c, r = 0.5) => shape([[x0 + c, y0], [x1 - c, y0], [x1, y0 + c], [x1, y1 - c], [x1 - c, y1], [x0 + c, y1], [x0, y1 - c], [x0, y0 + c]], r);

/**
 * Bouwt een toestel uit een lijst onderdelen: [vorm, onder, boven, materiaal, afronding, los onderdeel].
 * Hoogtes gelden voor een toestel van 7,2 mm dik; dikkere toestellen schuiven mee.
 * Heeft het model `loose`, dan komt er een functie uit die er losse onderdelen van maakt (zie loose.js).
 */
export function assemble({ kind, model, lenses, W, H, T, group, inside, tray, tone, lid }) {
  ready();
  const lift = T / 2 - 3.6, floor = model.floor === undefined ? -T / 2 + 1.5 : model.floor + lift, board = 0.35 + lift, sub = 0.1 + lift;
  // Bij de iPhones heeft het frame binnenin dezelfde kleur als buiten
  const art = atlases(model.tone ? `${kind} ${tone}` : kind, W, H,
    (p) => { const k = brushes(p); k.tone = tone; model.base(k); model.sockets.forEach((q) => k.socket(...q)); model.after?.(k); },
    (p) => { const k = brushes(p); k.tone = tone; model.top(k); }, model.slot);
  const b = bench({ W, H, group, inside, ...art, level: (z) => (z === 'top' ? board : sub) }), { M, piece, tube, chips, parts, screws } = b;
  const z = (v) => (v === 'floor' ? floor : v + lift);
  if (model.glass) M.lens.color.set(model.glass);
  const ground = tray(M.tray, floor);
  const pieces = model.pieces.map(([s, z0, z1, mat, bevel = 0.12]) => piece(s, z(z0), z(z1), M[mat], bevel));
  const sockets = model.sockets.map(([x0, y0, x1, y1, low = 0.35]) => piece(box(x0, y0, x1, y1, 0.12), z(low), z(low + 0.55), M.print, 0.06));
  const tubes = model.tubes.flatMap(([i, r, z0, len, glass, dx = 0, dy = 0]) => tube((lenses[i]?.x ?? i[0]) + dx, (lenses[i]?.y ?? i[1]) + dy, r, z(z0), len, glass));
  for (const [s, h] of model.prisms ?? []) piece(s, z(h), z(h) + 0.08, M.glass, 0.02);
  const blocks = chips(model.chips), spots = scatter(model.fields, board, sub), specks = parts([], spots);
  const bolts = screws(model.screws.map(([x, y, h, solid]) => [x, y, 'any', z(h), solid]));
  if (!model.loose) return null;
  return () => {
    ready(); const L = new Loose(group, model.loose, { W, H }), { zones } = model.loose, outer = lid?.parent, add = (name, ...meshes) => name && L.part(name).art.add(...meshes);
    M.pit = inside({ color: '#08080a', metalness: 0, roughness: 0.9 });
    pieces.forEach((m, i) => add(model.pieces[i][5], m)); add(zones.tubes, ...tubes);
    sockets.forEach((m, i) => add(zones[model.sockets[i][1] < H / 2 ? 'top' : 'bot'], m)); blocks.forEach((m, i) => add(zones[model.chips[i][4]], m));
    for (const m of specks) { m.removeFromParent(); m.geometry.dispose(); m.dispose(); } // de weerstandjes per printplaat
    for (const [name, low] of [['top', board], ['bot', sub]]) add(zones[name], ...parts([], spots.filter((q) => q[5] === low)));
    if (lid && L.spec.back) { lid.position.z = 0; L.part('back').art.add(lid); } // de rug kan net omhoog staan
    for (const p of [...L.parts]) dress(p, { piece, z, inside, W, H });
    for (const p of [...L.parts]) {
      const under = p.needs; // de schroefjes van een onderdeel mogen in elke volgorde
      for (const n of p.holes ?? []) if (!model.screws[n][3]) p.art.add(...bolts[n]);
      for (const q of p.screws ?? []) {
        const [n, top] = [q].flat(), [x, y, h, solid] = model.screws[n], host = L.parts.find((o) => o.holes?.includes(n)), at = z(top ?? h);
        L.screw(n, { x: b.X(x), y: b.Y(y), z: at, needs: under, only: !solid, host: host?.art ?? group, head: solid ? bolts[n] : screws([[x, y, 'any', at, 1]])[0] }, M);
        p.needs = [...p.needs, `screw-${n}`]; // eerst de schroefjes, dan pas het onderdeel
      }
    }
    if (model.loose.frame) { // de lege telefoon, zonder de onderdelen die op de grote tekening staan
      const k = 14, map = canvasTexture(Math.round(W * k), Math.round(H * k), (g) => { g.scale(k, k); model.loose.frame(brushes(painter(g, k))); }); L.ground = { mesh: ground, looks: [ground.material, inside({ map, metalness: 0.25, roughness: 0.6 })] };
    }
    return L.finish(outer);
  };
}

/**
 * Eigen tekeningen van een los onderdeel. `more`: lagen { pieces: [[vorm, onder, boven]], paint, metal } die je alleen in de
 * reparatiemodus ziet. `face`: hoe het er los uitziet, zonder de schaduwen van de telefoon.
 */
function dress(part, { piece, z, inside, W, H }) {
  const { more = [], face, art } = part, k = 14;
  /** Tekent het stuk rond deze punten en geeft een functie die een vorm daarmee bekleedt. */
  const sheet = (pts, paint, metal = 0.08, roughness = 0.36) => {
    const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
    const map = canvasTexture(Math.round(w * k), Math.round(h * k), (g) => { g.scale(k, k); g.translate(-x0, -y0); paint(brushes(painter(g, k))); }), mat = inside({ map, metalness: metal, roughness });
    return (m) => {
      const p = m.geometry.attributes.position, t = m.geometry.attributes.uv; m.material = mat;
      for (let i = 0; i < p.count; i++) t.setXY(i, (p.getX(i) + W / 2 - x0) / w, 1 - (H / 2 - p.getY(i) - y0) / h);
      return m;
    };
  };
  part.only = part.more ? more.flatMap(({ pieces, paint, metal, rough }) => {
    const skin = sheet(pieces.flatMap(([s]) => s), paint, metal, rough); return pieces.map(([s, a, c, bevel = 0.04]) => { const m = skin(piece(s, z(a), z(c), null, bevel)); art.add(m); return m; });
  }) : [];
  if (face) { // een tweede exemplaar, dat het eerste vervangt zodra het loskomt
    const [m] = art.children, p = m.geometry.attributes.position, pts = Array.from({ length: p.count }, (_, i) => [p.getX(i) + W / 2, H / 2 - p.getY(i)]);
    const bare = new THREE.Mesh(m.geometry.clone(), m.material); sheet(pts, face)(bare); bare.visible = false; art.add(bare); part.swap = [m, bare];
  }
}

/**
 * Pasvorm: hetzelfde binnenwerk in een groter of kleiner toestel. xs en ys zijn ijkpunten [maat in de tekening, maat in dit toestel];
 * daartussen rekt alles gelijkmatig mee. `cell` tekent de batterij, die een eigen opdruk heeft, in de maten van dit toestel.
 */
export function fit(model, xs, ys, { cell, ...over } = {}) {
  const map = (q) => (v) => { let i = 1; while (i < q.length - 1 && v > q[i][0]) i += 1; const [a, c] = q[i - 1], [b, d] = q[i]; return c + ((v - a) * (d - c)) / (b - a); };
  const X = map(xs), Y = map(ys), pt = ([x, y, ...more]) => [X(x), Y(y), ...more], four = ([a, b, c, d, ...more]) => [X(a), Y(b), X(c), Y(d), ...more];
  const move = (s) => { const o = s.map(pt); return s.L ? Object.assign(o, { L: s.L.map(pt), R: s.R.map(pt) }) : o; };
  // Per vak een eigen schaal; de vakken overlappen een haartje, zodat er geen naad te zien is
  const paint = (draw) => (k) => {
    const { g } = k;
    for (let i = 1; i < xs.length; i++) for (let j = 1; j < ys.length; j++) {
      const [[a, A], [b, B]] = [xs[i - 1], xs[i]], [[c, C], [d, D]] = [ys[j - 1], ys[j]], x0 = i === 1 ? -20 : A, x1 = i === xs.length - 1 ? 200 : B + 0.05, y0 = j === 1 ? -20 : C, y1 = j === ys.length - 1 ? 300 : D + 0.05, sx = (B - A) / (b - a), sy = (D - C) / (d - c);
      g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); g.transform(sx, 0, 0, sy, A - a * sx, C - c * sy); draw(k); g.restore();
    }
  };
  const at = ([x, y, w, h]) => { const [a, b, c, d] = four([x - w / 2, y - h / 2, x + w / 2, y + h / 2]); return [(a + c) / 2, (b + d) / 2, c - a, d - b]; };
  return {
    ...model, places: Object.fromEntries(Object.entries(model.places).map(([n, q]) => [n, at(q)])), sockets: model.sockets.map(four), chips: model.chips.map(four), fields: model.fields.map(four), screws: model.screws.map(pt), pieces: model.pieces.map(([s, ...more]) => [move(s), ...more]),
    base(k) { paint(model.base)(k); cell?.(k); }, top: paint(model.top), ...over,
  };
}

/** Plaats van de onderdelen voor de warmte en de labels: [midden x, midden y, breedte, hoogte]. */
export function place(model, lenses) {
  const at = ([x, y, w, h]) => ({ x: model.front ? model.width - x : x, y, w, h }), // van voren getekend: spiegelen
     l = lenses[1] ?? lenses[0], r = l.r * 2, q = model.places;
  return { camera: q.camera ? at(q.camera) : { x: l.x, y: l.y, w: r, h: lenses[2].y - lenses[0].y + r }, soc: at(q.soc), memory: at(q.memory), modem: at(q.modem), battery: at(q.battery), port: at(q.port), speaker: at(q.speaker), subboard: at(q.subboard), boards: [] };
}
export { INK, LIGHT };
