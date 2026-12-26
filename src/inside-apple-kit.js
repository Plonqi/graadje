/*
 * Tekengereedschap voor het binnenwerk van de iPhones. Elk toestel is een lijst onderdelen:
 *   [soort, vorm, opties]   vorm = [x0, y0, x1, y1] of een veelhoek [[x, y, r?], …], in mm
 * De maten zijn nagemeten op de foto's "Internal View" uit Apples eigen reparatiehandleidingen.
 * De meeste toestellen kijk je van achteren in; bij de Pro's (front: true) van voren, zoals
 * ze ook echt opengaan.
 */
import { strip } from './inside-kit.js';
import { shape, box } from './inside-s26-kit.js';
import { siApple } from 'simple-icons';

const STEEL = '#d6d4cc', DARK = '#474648', FLEX = '#424144', GOLD = '#d9ab55';
/** Hoogte (voor een toestel van 7,2 mm), materiaal, tekenlaag en afronding per soort. */
const KINDS = {
  bodem: [null, null, null, 'base'], print: [0.35, 'print', 0.05, 'base'], kap: [1.5, 'cap', 0.16, 'top'], folie: [1.1, 'flex', 0.08, 'top'], staal: [1.6, 'satin', 0.12, 'top'],
  stek: [1.45, 'white', 0.14, 'top'], accu: [1.95, 'cell', 0.35, 'base'], cam: [2.4, 'house', 0.18, 'base'], klem: [2.6, 'white', 0.16, 'top'], plastic: [2, 'cap', 0.2, 'top'],
  motor: [1.95, 'cell', 0.2, 'base'], veer: [2.12, 'satin', 0.04, 'top'], poort: [1.7, 'satin', 0.2, 'top'], bout: [1.3, 'metal', 0.05, 'base'], rand: [2.45, 'cap', 0.15, 'top'], blok: [1.8, 'cap', 0.15, 'top'],
};
const mix = (a, b, t) => { const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), q = p(b); return `#${p(a).map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join('')}`; };
const lighter = (c, t) => mix(c, '#ffffff', t), darker = (c, t) => mix(c, '#000000', t);
const bounds = (s) => [Math.min(...s.map((q) => q[0])), Math.min(...s.map((q) => q[1])), Math.max(...s.map((q) => q[0])), Math.max(...s.map((q) => q[1]))];

function pens(k) {
  const { p, g, T, B, D, O, path } = k;
  /** Vlak met zacht verloop, een lichte rand linksboven en een donkere rechtsonder. */
  const slabby = (s, col, { glow = 0.09, edge = 0.16, line = 0.16 } = {}) => {
    const [x0, y0, x1, y1] = bounds(s), a = lighter(col, glow), b = darker(col, glow * 1.4);
    p.fill(s, p.grad(x0, y0, x0 + (x1 - x0) * 0.6, y1, [[0, a], [0.45, col], [1, b]]));
    p.clip(s, () => { g.save(); g.translate(line * 0.9, line); p.line(s, `rgba(255,255,255,${edge})`, line * 2); g.restore(); g.save(); g.translate(-line * 0.8, -line * 0.9); p.line(s, 'rgba(0,0,0,.34)', line * 1.6); g.restore(); });
  };
  const q = {
    slabby,
    bodem(s, o) { if (o.zacht) { g.save(); g.shadowColor = o.kleur ?? '#141517'; g.shadowBlur = o.zacht * 15; p.fill(s, o.kleur ?? '#141517'); g.restore(); } else slabby(s, o.kleur ?? '#1b1c20', { edge: 0.06 }); },
    print(s, o) { k.board(s, o.groen ? ['#1c5046', 'rgba(120,190,160,.24)', 'rgba(4,20,16,.5)'] : o.blauw ? ['#1d4260', 'rgba(116,170,206,.26)', 'rgba(6,16,28,.5)'] : o.bruin ? ['#241c19', 'rgba(150,118,94,.2)', 'rgba(0,0,0,.4)'] : ['#1c1d20', 'rgba(150,140,120,.16)', 'rgba(0,0,0,.5)'], o.seed ?? 7, Math.round((s.w ?? 20) * 6)); if (o.korrel !== 0) { const [x0, y0, x1, y1] = bounds(s); let v = 9; const r = () => ((v = (v * 16807) % 2147483647) / 2147483647); p.clip(s, () => { for (let i = 0; i < Math.min(2600, (x1 - x0) * (y1 - y0) * 3); i++) { g.fillStyle = r() > 0.6 ? 'rgba(235,230,220,.2)' : 'rgba(0,0,0,.3)'; g.fillRect(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 0.1, 0.1); } }); } },
    kap(s, o) {
      slabby(s, o.kleur ?? DARK, { edge: o.rand ? 0 : 0.13 });
      if (o.rand) p.clip(s, () => { const w = o.rand === true ? 0.62 : o.rand, c = o.randkleur ?? (o.goud ? GOLD : '#d8d5cc'); p.line(s, darker(c, 0.35), w * 2); p.line(s, c, w * 1.6); p.line(s, 'rgba(0,0,0,.45)', 0.16); });
    },
    folie(s, o) { slabby(s, o.kleur ?? FLEX, { edge: 0.1, glow: 0.07 }); if (o.banen) { const [x0, y0, x1, y1] = bounds(s), tall = o.banen > 0; p.clip(s, () => { for (let v = (tall ? x0 : y0) + 0.4; v < (tall ? x1 : y1); v += Math.abs(o.banen)) path(tall ? [[v, y0], [v, y1]] : [[x0, v], [x1, v]], 'rgba(150,175,205,.11)', 0.12); }); } },
    staal(s, o) {
      const c = o.kleur ?? STEEL, [x0, y0, x1, y1] = bounds(s);
      p.fill(s, p.grad(x0, y0, x1, y1, [[0, lighter(c, 0.26)], [0.35, c], [0.7, lighter(c, 0.1)], [1, darker(c, 0.1)]]));
      p.brush(s, x0, x1, 0.035, 9);
      p.clip(s, () => { g.save(); g.translate(0.16, 0.16); p.line(s, 'rgba(255,255,255,.8)', 0.3); g.restore(); g.save(); g.translate(-0.14, -0.14); p.line(s, 'rgba(60,56,48,.45)', 0.26); g.restore(); });
      for (const r of o.rib ?? []) q.bult(r);
    },
    /** Opstaand of verdiept vlak in een metalen plaat. */
    bult([x0, y0, x1, y1, r = 0.8, diep]) { const m = box(x0, y0, x1, y1, r); p.fill(m, diep ? 'rgba(70,66,58,.14)' : 'rgba(255,255,255,.14)'); g.save(); g.translate(0.12, 0.14); p.line(m, diep ? 'rgba(255,255,255,.75)' : 'rgba(60,56,48,.42)', 0.2); g.restore(); p.line(m, diep ? 'rgba(60,56,48,.42)' : 'rgba(255,255,255,.85)', 0.2); },
    stek(s, o) { const c = o.kleur ?? '#cfcdc5'; slabby(s, c, { glow: 0.05, edge: 0.5, line: 0.12 }); const [x0, y0, x1, y1] = bounds(s); let v = 5; const r = () => ((v = (v * 16807) % 2147483647) / 2147483647); p.clip(s, () => { for (let i = 0; i < (x1 - x0) * (y1 - y0) * 14; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,.1)' : 'rgba(70,66,56,.12)'; g.fillRect(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 0.13, 0.13); } }); if (o.goud) p.line(s, GOLD, 0.18); if (o.gaten) for (const [x, y] of o.gaten) D(x, y, 0.2, '#6d675c'); },
    plastic(s, o) { slabby(s, o.kleur ?? '#3b3a3c', { edge: 0.12, glow: 0.07 }); },
    blok(s, o) { q.kap(s, o); },
    cam(s, o) { const c = o.kleur ?? '#d5d4cc', [x0, y0, x1, y1] = bounds(s); p.fill(s, p.grad(x0, y0, x1, y1, [[0, lighter(c, 0.2)], [0.5, c], [1, darker(c, 0.05)]])); p.clip(s, () => { g.save(); g.translate(0.2, 0.2); p.line(s, 'rgba(255,255,255,.75)', 0.36); g.restore(); g.save(); g.translate(-0.16, -0.2); p.line(s, 'rgba(70,68,60,.5)', 0.34); g.restore(); }); for (const r of o.rib ?? []) q.bult(r); },
    /** Doorzichtige kunststof klem over de camera. */
    klem(s, o) { const c = o.kleur ?? '#9a9ca1', [x0, y0, x1, y1] = bounds(s); p.fill(s, p.grad(x0, y0, x1, y1, [[0, lighter(c, 0.35)], [0.3, c], [0.65, lighter(c, 0.2)], [1, darker(c, 0.12)]])); p.clip(s, () => { p.line(s, 'rgba(255,255,255,.7)', 0.7); p.line(s, 'rgba(60,62,68,.5)', 0.2); }); for (const r of o.rib ?? []) q.bult(r); for (const [x, y, r] of o.mat2 ?? []) { const h = g.createRadialGradient(x, y, r * 0.7, x, y, r * 1.6); h.addColorStop(0, 'rgba(60,62,74,.85)'); h.addColorStop(0.45, 'rgba(84,86,98,.6)'); h.addColorStop(1, 'rgba(140,142,150,0)'); g.fillStyle = h; g.beginPath(); g.arc(x, y, r * 1.6, 0, 7); g.fill(); } },
    motor(s, o) { const [x0, y0, x1, y1] = bounds(s); p.fill(s, '#e2e0d8'); p.line(s, '#8f8c84', 0.16); const i = box(x0 + 0.55, y0 + 0.55, x1 - 0.55, y1 - 0.55, 0.5); slabby(i, o.kleur ?? '#3a393c', { edge: 0.05 }); p.line(i, 'rgba(70,66,58,.8)', 0.14); if (o.tekst !== 0) { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, z = o.tekst ?? 1.55, c = o.inkt ?? '#8d8a82'; if (o.plat) { T('TAPTIC', cx - 0.4, cy + (o.dy ?? 0), z, c, { weight: 700, align: 'right' }); T('ENGINE', cx + 0.4, cy + (o.dy ?? 0), z, c, { weight: 400, align: 'left' }); } else { T('TAPTIC', cx, cy - z * 0.58, z, c, { weight: 700, max: z * 4.2 }); T('ENGINE', cx, cy + z * 0.58, z * 0.98, c, { weight: 400, max: z * 4.2 }); } } },
    veer(s, o) { const [x0, y0, x1, y1] = bounds(s), tall = y1 - y0 > x1 - x0; p.fill(s, p.grad(x0, y0, tall ? x1 : x0, tall ? y0 : y1, [[0, '#a9a69d'], [0.4, '#f3f1ea'], [1, '#aeaba2']])); const e = o.goud ?? 1; if (e) p.clip(s, () => (tall ? B(x0, e > 0 ? y1 - 1.3 : y0, x1, e > 0 ? y1 : y0 + 1.3, GOLD) : B(e > 0 ? x1 - 1.3 : x0, y0, e > 0 ? x1 : x0 + 1.3, y1, GOLD))); p.line(s, 'rgba(50,46,38,.6)', 0.1); },
    poort(s, o) { q.staal(s, o); },
    bout(s, o) { const [x0, y0, x1, y1] = bounds(s), x = (x0 + x1) / 2, y = (y0 + y1) / 2, r = (x1 - x0) / 2; D(x, y, r, o.goud === 0 ? '#a7a49b' : '#d8b169'); O(x, y, r - 0.1, 'rgba(255,248,226,.75)', 0.16); D(x, y, r * 0.8, '#d3d1ca'); D(x, y, r * 0.45, '#77746c'); D(x, y, r * 0.3, '#15161a'); },
    rand(s, o) { const c = o.kleur; p.fill(s, c); if (o.zwart) p.clip(s, () => { B(0, 0, 99, o.zwart[0], '#232326'); B(0, o.zwart[1], 99, 199, '#232326'); }); g.save(); path(s.binnen, darker(c, 0.42), 0.5); path(s.binnen.map(([x, y]) => [x + 0.2, y + 0.2]), lighter(c, 0.3), 0.14); g.restore(); },
    accu(s, o) { if (o.wit) k.battery(s, o.wit); else accu(k, q, s, o); },

    /* ----- Losse versiering: getekend op het onderdeel eronder ----- */
    appel(x, y, h, col = '#8b8983') { g.save(); g.translate(x - h * 0.41, y - h / 2); g.scale(h / 24 * 1.02, h / 24 * 1.02); g.fillStyle = col; g.fill(new Path2D(siApple.path)); g.restore(); },
    vlak(x0, y0, x1, y1, r = 0.6, col = 'rgba(0,0,0,.16)') { const m = box(x0, y0, x1, y1, r); p.fill(m, col); g.save(); g.translate(0.1, 0.12); p.line(m, 'rgba(0,0,0,.42)', 0.18); g.restore(); p.line(m, 'rgba(255,255,255,.13)', 0.14); },
    qr(x, y, s, col = 'rgba(0,0,0,.35)', seed = 31) { k.code(x, y, s, col, seed, 14); },
    naad(pts) { path(pts, 'rgba(0,0,0,.5)', 0.16); path(pts.map(([x, y]) => [x + 0.1, y + 0.12]), 'rgba(255,255,255,.13)', 0.12); },
    stip(x, y0, y1, n, r = 0.3, col = GOLD, x1 = x) { for (let i = 0; i < n; i++) { const t = n > 1 ? i / (n - 1) : 0; D(x + (x1 - x) * t, y0 + (y1 - y0) * t, r, col); D(x + (x1 - x) * t - r * 0.2, y0 + (y1 - y0) * t - r * 0.2, r * 0.45, 'rgba(255,246,214,.7)'); } },
    gat(x, y, r = 0.35, col = '#0b0c0e') { D(x, y, r, col); O(x, y, r, 'rgba(255,255,255,.18)', 0.08); },
    tekst(s, x, y, size, o = {}) { T(s, x, y, size, o.kleur ?? '#8d8a82', { weight: 500, ...o }); },
    /** Dichtgeschroefd metaal: contactje van goud. */
    goud(x0, y0, x1, y1, r = 0.2) { const m = box(x0, y0, x1, y1, r); p.fill(m, p.grad(x0, y0, x1, y1, [[0, '#f0d48f'], [0.5, GOLD], [1, '#a97e34']])); },
    lijn(pts, col = 'rgba(255,255,255,.35)', w = 0.2) { path(pts, col, w); },
  };
  return q;
}

/** Zwarte of zilveren accu met Apples opdruk. o.tekst = [x, y, model, regels, breedte], o.blok = [x, y, maat]. */
function accu(k, q, s, o) {
  const { p, g, T, B, path } = k, [x0, y0, x1, y1] = bounds(s), zilver = o.zilver, c = zilver ? '#b9bbbe' : '#4e4d52';
  p.fill(s, p.grad(x0, y0, x1, y1, zilver === 2 ? [[0, '#c4c2c1'], [0.15, '#cfcdcb'], [0.5, '#c6c4c2'], [1, '#cbc9c7']] : zilver ? [[0, '#b9b5b7'], [0.4, '#aba7a9'], [0.7, '#b1adaf'], [1, '#a7a3a5']] : o.kleur ? [[0, lighter(o.kleur, 0.05)], [0.5, o.kleur], [1, darker(o.kleur, 0.08)]] : [[0, '#555459'], [0.5, c], [1, '#47464a']]));
  p.clip(s, () => {
    if (zilver === 2) p.brush(s, x0, x1, 0.025, 13); else if (zilver) { let v = 3; const r = () => ((v = (v * 16807) % 2147483647) / 2147483647); const n = Math.min(40000, (x1 - x0) * (y1 - y0) * 7); for (let i = 0; i < n; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,.12)' : 'rgba(62,62,66,.1)'; const w = 0.12 + r() * 0.2; g.fillRect(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), w, 0.34 - w * 0.6); } }
    g.save(); g.translate(0.5, 0.5); p.line(s, zilver ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.12)', 0.9); g.restore(); g.save(); g.translate(-0.4, -0.4); p.line(s, 'rgba(0,0,0,.3)', 0.9); g.restore(); p.line(s, 'rgba(0,0,0,.5)', 0.3);
    for (const y of o.vouw ?? []) { path([[x0, y], [x1, y]], 'rgba(0,0,0,.42)', 0.18); path([[x0, y + 0.16], [x1, y + 0.16]], 'rgba(255,255,255,.1)', 0.14); }
  });
  for (const v of o.tape ?? []) q.slabby(box(...v, 0.2), '#2a2c31', { edge: 0.08 });
  const ink = o.inkt ?? (zilver ? 'rgba(96,98,102,.85)' : '#9a9c9b'), L = { align: 'left', weight: 500, kleur: ink };
  if (o.blok) { const [x, y, z = 3.4] = o.blok; B(x, y, x + z, y + z * 1.12, o.blokkleur ?? (zilver ? '#d4d1ca' : '#8c8e8c')); if (!zilver) k.code(x + 0.25, y + 0.3, z - 0.5, 'rgba(40,42,46,.5)', 61, 12); }
  if (o.appel) q.appel(...o.appel, ink);
  if (o.tekst) {
    const [x, y, model, soort = 'mens', w = 32] = o.tekst, z = o.maat ?? 1.18, rows = soort === 'oud' ? ['WARNING / AVERTISSEMENT  Authorized Service', 'Provider Only. Potential for fire or burning. Do not', 'disassemble, crush, heat, puncture, or burn.'] : soort === 'oudbreed' ? ['WARNING / AVERTISSEMENT  Authorized Service Provider Only.', 'Potential for fire or burning. Do not disassemble, crush, puncture,', 'heat, or burn.'] : soort === 'breed' ? ['WARNING / AVERTISSEMENT  Trained Technician Serviceable Only.', 'Potential for fire or burning. Do not disassemble, crush, puncture,', 'heat or burn.'] : ['WARNING / AVERTISSEMENT  Trained Technician', 'Serviceable Only. Do not disassemble, crush, heat,', 'puncture, or burn. Potential for fire or burning.'];
    q.tekst(`Rechargeable Li-ion Battery${model ? `  Model ${model}` : ''}`, x, y, z, { ...L, max: w * (model ? 0.84 : 0.56) });
    path([[x + 0.1, y + 2.85], [x + 0.85, y + 1.5], [x + 1.6, y + 2.85]], ink, 0.16, true); q.tekst('!', x + 0.85, y + 2.4, 0.9, { kleur: ink, weight: 700 });
    rows.forEach((r, i) => q.tekst(r, x + (i ? 0 : 2), y + 2.3 + i * 1.7, z, { ...L, max: w - (i ? 0 : 2) }));
  }
  if (o.lip) { const [x, y] = o.lip; q.slabby(box(x - 1.6, y - 1, x + 1.6, y + 1.2, 0.4), '#23252a', {}); p.fill(box(x - 0.9, y - 0.45, x + 0.9, y + 0.65, 0.5), '#c9ccd2'); }
}

/** Rand waar het glas op ligt, in twee helften rond de binnenruimte. */
function ledge(W, H, n, { l, r, t, b, straal = 8, uit = 1.75, hoek, vouw }) {
  const half = (side) => {
    const m = W / 2, R = hoek - uit, X = (x) => (side ? W - x : x), a = [], c = [], ln = side ? r : l;
    if (side === vouw) { a.push([X(m), uit], [X(2.6), uit], [X(2.6), H - uit], [X(m), H - uit]); c.push([X(m), H - b], [X(ln), H - b], [X(ln), t], [X(m), t]); return Object.assign([...a, ...c], { binnen: c }); } // aan de kant van het scharnier zijn de hoeken recht
    const bow = (cx, cy, q, from, to, out) => { for (let i = 0; i <= 14; i++) { const u = from + ((to - from) * i) / 14; out.push([X(cx + Math.cos(u) * q), cy + Math.sin(u) * q]); } };
    a.push([X(m), uit]); bow(uit + R, uit + R, R, -Math.PI / 2, -Math.PI, a); bow(uit + R, H - uit - R, R, Math.PI, Math.PI / 2, a); a.push([X(m), H - uit]);
    c.push([X(m), H - b]); bow(ln + straal, H - b - straal, straal, Math.PI / 2, Math.PI, c); bow(ln + straal, t + straal, straal, Math.PI, Math.PI * 1.5, c); c.push([X(m), t]);
    return Object.assign([...a, ...c], { binnen: c });
  };
  return [half(0), half(1)];
}

/**
 * Maakt van een onderdelenlijst een model voor assemble(). d.size en d.hoek zijn de maten van het toestel,
 * d.ledge de binnenruimte, d.schroef [[x, y, hoogte], …], d.zij de veertjes langs de zijkant [zijde, y0, y1, soort].
 */
export function apple(d) {
  const [W, H] = d.size, list = [], screws = [];
  const push = (kind, form, o = {}) => {
    const [top, mat, bevel, atlas] = KINDS[kind], s = kind === 'bout' ? round(form[0], form[1], form[2] ?? 1.5) : o.lint ? strip(form, o.lint) : typeof form[0] === 'number' ? box(...form.slice(0, 4), o.r ?? form[4] ?? 0.7) : shape(form, o.r ?? 0.5);
    list.push({ kind, s, o, z1: o.z ?? top, z0: o.van ?? 'floor', mat: o.mat ?? mat, bevel: o.bol ?? bevel, atlas: o.mat ? ({ print: 'base', metal: 'base', cell: 'base', glass: 'base', house: 'base' }[o.mat] ?? 'top') : atlas, n: list.length });
  };
  if (d.ledge) for (const s of d.ledge.helften ?? ledge(W, H, 2, { hoek: d.hoek ?? 10.5, ...d.ledge })) list.push({ kind: 'rand', s, o: {}, z1: d.ledge.z ?? 2.45, z0: 'floor', mat: 'satin', bevel: 0, atlas: 'top', n: -1 });
  for (const [side, y0, y1, kind = 'veer'] of d.zij ?? []) {
    const x = (a) => (side === 'r' ? W - a : a), b = (a, c, u, v) => [Math.min(x(a), x(c)), u, Math.max(x(a), x(c)), v], q = d.kant ?? 3.2;
    if (kind === 'zwart') push('folie', b(q + 0.1, q + 1.5, y0, y1), { z: 2.1, r: 0.3 });
    if (kind === 'strip') push('staal', b(q + 0.2, q + 0.9, y0, y1), { z: 2, r: 0.2 });
    if (kind === 'veer') { push('blok', b(q - 0.5, q + 1.5, y0, y1), { z: 1.6, r: 0.5, kleur: '#17181b' }); push('staal', b(q - 0.2, q + 0.8, y0 + 0.6, (y0 + y1) / 2 - 0.2), { z: 2.3, r: 0.25 }); push('staal', b(q + 0.1, q + 1.1, (y0 + y1) / 2 + 0.2, y1 - 0.6), { z: 2.2, r: 0.25 }); }
    if (kind === 'knop') { push('blok', b(q - 0.3, q + 1.7, y0, y1), { z: 1.9, r: 0.4, kleur: '#1b1c20' }); push('staal', b(q + 0.1, q + 0.8, y0 + 0.8, y1 - 0.8), { z: 2.3, r: 0.3 }); push('stek', b(q + 0.95, q + 1.45, (y0 + y1) / 2 - 1.2, (y0 + y1) / 2 + 1.2), { z: 2.2, r: 0.15 }); }
  }
  for (const [kind, form, o] of d.delen) push(kind, form, o);
  for (const [x, y, z = 1.75, r] of d.schroef ?? []) screws.push([x, y, z, r === 0 ? 0 : 1]);
  // Lager eerst: dan valt de schaduw van een hoger onderdeel vanzelf over het lagere
  const order = [...list].sort((a, b) => (a.z1 ?? 0) - (b.z1 ?? 0) || a.n - b.n);
  const paint = (atlas) => (k) => {
    const q = pens(k), { g, p } = k, tone = d.tint?.(k.tone) ?? k.tone ?? '#8d8f93';
    if (atlas === 'base') { g.fillStyle = darker(tone, 0.18); g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(16,17,20,.55)'; p.fill(box(4, 4, W - 4, H - 4, 7), 'rgba(14,15,18,.62)'); } else { g.fillStyle = darker(tone, 0.3); g.fillRect(0, 0, W, H); }
    for (const e of order) {
      if (e.z1 !== null) { g.save(); g.shadowColor = 'rgba(0,0,0,.75)'; g.shadowBlur = 9; g.shadowOffsetX = 5; g.shadowOffsetY = 6; p.fill(e.s, '#0b0c0e'); g.restore(); }
      if (e.atlas === atlas) { q[e.kind](e.s, e.kind === 'rand' ? { kleur: tone, zwart: d.ledge.zwart } : e.o.toon ? { ...e.o, kleur: darker(tone, e.o.toon === true ? 0 : e.o.toon) } : e.o); e.o.op?.(q, k); }
    }
    if (atlas === 'base') d.basis?.(q, k); else d.boven?.(q, k);
  };
  return {
    bron: d, slot: d.slot, front: d.front, width: W, floor: d.floor, glass: d.glass, tone: true, places: d.places, sockets: (d.stekkers ?? []), tubes: d.lenzen ?? [], prisms: d.ruit ?? [], chips: d.chips ?? [], fields: d.velden ?? [], screws,
    pieces: list.filter((e) => e.z1 !== null).map((e) => [e.s, e.z0, e.z1, e.mat, e.bevel, e.kind === 'rand']), base: paint('base'), top: paint('top'),
  };
}
/**
 * Hetzelfde ontwerp in een andere maat. x en y zijn lijsten [van, naar]: daartussen schuift alles vloeiend mee.
 * weg = namen van onderdelen die vervallen (optie naam), delen = wat erbij komt; de rest vervangt gewoon.
 */
export function andereMaat(d, { x, y, weg = [], delen = [], schroef, ...rest }) {
  const map = (t) => (v) => { let i = 0; while (i < t.length - 2 && v > t[i + 1][0]) i++; const [[a, b], [c, e]] = [t[i], t[i + 1]]; return b + ((v - a) * (e - b)) / (c - a); }, X = map(x), Y = map(y);
  const rect = ([a, b, c, e, ...o]) => [X(a), Y(b), X(c), Y(e), ...o], round2 = (v) => Math.round(v * 100) / 100;
  const part = ([kind, f, o = {}]) => {
    if (kind === 'bout') return [kind, [X(f[0]), Y(f[1]), f[2]], o];
    const g = typeof f[0] === 'number' ? rect(f) : f.map(([a, b, ...q]) => [round2(X(a)), round2(Y(b)), ...q]);
    if (!o.op && !o.rib) return [kind, g, o];
    const mid = (q) => { const l = typeof q[0] === 'number' ? [[q[0], q[1]], [q[2], q[3]]] : q; return [l.reduce((s, v) => s + v[0], 0) / l.length, l.reduce((s, v) => s + v[1], 0) / l.length]; }, a = mid(f), b = mid(g), dx = b[0] - a[0], dy = b[1] - a[1];
    return [kind, g, { ...o, ...(o.rib ? { rib: o.rib.map(([a0, b0, c0, e0, ...q]) => [a0 + dx, b0 + dy, c0 + dx, e0 + dy, ...q]) } : {}), ...(o.op ? { op: (q, k) => { k.g.save(); k.g.translate(dx, dy); o.op(q, k); k.g.restore(); } } : {}) }];
  };
  const { bron } = d, keep = bron.delen.filter((e) => !weg.includes(e[2]?.naam)), screw = (list) => list.map(([a, b, ...q]) => [X(a), Y(b), ...q]);
  return apple({
    ...bron, zij: bron.zij?.map(([s, a, b, ...q]) => [s, Y(a), Y(b), ...q]), stekkers: bron.stekkers?.map(rect), velden: bron.velden?.map(rect), schroef: schroef ?? screw(bron.schroef),
    places: Object.fromEntries(Object.entries(bron.places).map(([n, [a, b, w, h]]) => { const [x0, y0, x1, y1] = rect([a - w / 2, b - h / 2, a + w / 2, b + h / 2]); return [n, [(x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0]]; })),
    ...rest, delen: [...keep.map(part), ...delen],
  });
}
/** Schuift een groep onderdelen in zijn geheel op. */
export const schuif = (delen, dx, dy) => delen.map(([kind, f, o = {}]) => {
  const g = kind === 'bout' ? [f[0] + dx, f[1] + dy, f[2]] : typeof f[0] === 'number' ? [f[0] + dx, f[1] + dy, f[2] + dx, f[3] + dy, ...f.slice(4)] : f.map(([a, b, ...q]) => [a + dx, b + dy, ...q]);
  return [kind, g, { ...o, ...(o.rib ? { rib: o.rib.map(([a, b, c, e, ...q]) => [a + dx, b + dy, c + dx, e + dy, ...q]) } : {}), ...(o.op ? { op: (q, k) => { k.g.save(); k.g.translate(dx, dy); o.op(q, k); k.g.restore(); } } : {}) }];
});
export const schroeven = (list, dx, dy) => list.map(([x, y, ...q]) => [x + dx, y + dy, ...q]);
const round = (x, y, r) => Array.from({ length: 36 }, (_, i) => [x + Math.cos((i / 18) * Math.PI) * r, y + Math.sin((i / 18) * Math.PI) * r]);
export const rond = round;
export { shape, box };
