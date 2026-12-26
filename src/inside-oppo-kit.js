/*
 * Tekengereedschap voor het binnenwerk van de Oppo Find X-toestellen en de nieuwere OnePlussen.
 * Een toestel is een lijst onderdelen in mm, gezien vanaf de achterkant, nagemeten op foto's uit de reparatiehandleidingen.
 * Elk onderdeel kent zijn eigen hoogte, materiaal en tekening; `oppo()` maakt er een binnenwerk van.
 */
import { shape, box, wire, pixel, TIN, MIX, ICE } from './inside-pixel-kit.js';

export { shape, box, wire, TIN, MIX, ICE };
export const B4 = (q, r = 0.4) => box(q[0], q[1], q[2], q[3], r);
const pts = (s, r = 0.4) => (s.length === 4 && typeof s[0] === 'number' ? B4(s, r) : shape(s, r));
export const bounds = (s) => [Math.min(...s.map((q) => q[0])), Math.min(...s.map((q) => q[1])), Math.max(...s.map((q) => q[0])), Math.max(...s.map((q) => q[1]))];
const random = (seed) => { let q = seed; return () => ((q = (q * 16807) % 2147483647) / 2147483647); };

/* ---------- De soorten onderdelen: [materiaal, onder, boven, afronding, tekenen] ---------- */
export const TONES = { silver: ['#d2d3d5', '#b4b6ba'], tin: ['#cbc8c0', '#b3afa6'], gold: ['#d5c29b', '#b99f70'], white: ['#e8e6e0', '#d5d2ca'], dark: ['#57585d', '#3f4045'], alu: ['#c4c2bd', '#9c9a95'], brown: ['#9a7442', '#7d5b30'] };

export function sheen(k, s, tone, rim = 'rgba(255,255,255,.85)') {
  const { p } = k, [a, b] = TONES[tone] ?? [tone, tone], [x0, y0, x1, y1] = bounds(s);
  p.fill(s, p.grad(x0, y0, x1, y1, [[0, a], [0.55, b], [1, a]])); p.brush(s, x0, x1, 0.06, 13); p.line(s, rim, 0.3); p.line(s, 'rgba(50,46,40,.55)', 0.1);
}

export const TYPES = {
  /** Zilveren afschermkap. o: tone, qr [x, y, maat], dots, pin [x, y], marks [[x0, y0, x1, y1]] */
  can: ['metal', 0.4, 1.35, 0.25, (k, px, s, o) => {
    sheen(k, s, o.tone ?? 'silver'); if (o.dots) px.dimples(s, 0.9, 'rgba(255,255,255,.34)', 0.1);
    for (const q of o.marks ?? []) { const m = box(...q, 0.3); k.p.fill(m, 'rgba(255,255,255,.22)'); k.p.line(m, 'rgba(80,76,66,.4)', 0.14); }
    if (o.pin) k.D(o.pin[0], o.pin[1], 0.38, '#141518');
    if (o.qr) { const [x, y, q] = o.qr; k.B(x - 0.4, y - 0.4, x + q + 0.4, y + q + 0.4, '#e9e8e4', 0.2); k.code(x, y, q, '#2a2c31', Math.round(x * 7 + y), 16); }
    if (o.text) { const [t, x, y, size = 1, rot = 0] = o.text; k.T(t, x, y, size, 'rgba(40,40,44,.75)', { weight: 600, rot }); }
  }],
  /** Koperfolie. */
  copper: ['steel', 1.35, 1.45, 0.25, (k, px, s, o) => px.copper(s, o.seed ?? 11)],
  /** Zwarte grafietfolie bovenop. */
  black: ['cap', 1.35, 1.48, 0.25, (k, px, s, o) => px.graphite(s, o.col ?? '#1d1e22', 'rgba(255,255,255,.14)')],
  /** Bruine of gele folie. */
  film: ['flex', 0.4, 0.7, 0.15, (k, px, s, o) => { const [x0, y0, x1, y1] = bounds(s); k.p.fill(s, k.p.grad(x0, y0, x1, y1, [[0, o.col ?? '#8d6a37'], [0.5, o.col2 ?? '#a98446'], [1, o.col ?? '#8d6a37']])); k.p.line(s, 'rgba(255,226,170,.35)', 0.14); }],
  /** Stekker van een lintkabel: een wit of zilveren dopje met ribbels. */
  conn: ['steel', 0.4, 1.45, 0.14, (k, px, s, o) => {
    sheen(k, s, o.tone ?? 'white'); const [x0, y0, x1, y1] = bounds(s), tall = y1 - y0 > x1 - x0, col = o.tone === 'dark' ? 'rgba(255,255,255,.25)' : 'rgba(70,66,58,.45)';
    if (tall) for (let y = y0 + 0.8; y < y1 - 0.6; y += 0.55) k.path([[x0 + (x1 - x0) * 0.28, y], [x1 - (x1 - x0) * 0.28, y]], col, 0.18);
    else for (let x = x0 + 0.8; x < x1 - 0.6; x += 0.55) k.path([[x, y0 + (y1 - y0) * 0.28], [x, y1 - (y1 - y0) * 0.28]], col, 0.18);
  }],
  /** Lintkabel. */
  flex: ['flex', 0.6, 1.1, 0.15, (k, px, s, o) => { k.p.fill(s, o.col ?? '#2a2a2e'); k.p.line(s, 'rgba(255,255,255,.16)', 0.14); const [x0, y0, x1, y1] = bounds(s), tall = y1 - y0 > x1 - x0; k.p.clip(s, () => { for (let i = 1; i < 7; i++) k.path(tall ? [[x0 + ((x1 - x0) * i) / 7, y0], [x0 + ((x1 - x0) * i) / 7, y1]] : [[x0, y0 + ((y1 - y0) * i) / 7], [x1, y0 + ((y1 - y0) * i) / 7]], 'rgba(255,255,255,.05)', 0.1); }); }],
  /** Metalen beugel of huis van een camera. o: hole [x, y, r] (schroefdraad en glas), tone */
  housing: ['metal', 'floor', 2.3, 0.45, (k, px, s, o) => {
    sheen(k, s, o.tone ?? 'alu', 'rgba(255,255,255,.75)');
    if (o.hole) { const [x, y, r] = o.hole; k.D(x, y, r + 1.5, 'rgba(0,0,0,.28)'); k.D(x, y, r + 1.25, o.collar ?? '#a8a6a1'); k.O(x, y, r + 1.15, 'rgba(255,255,255,.6)', 0.22); k.D(x, y, r + 0.3, '#121316'); for (const q of [r, r - 0.55]) k.O(x, y, q, 'rgba(150,154,166,.3)', 0.2); }
  }],
  /** Cameramodule: een donker blok, met o.hole de lens, o.ring een rubber rand in kleur, o.oct afgeschuinde hoeken in zilver. */
  cam: ['cell', 'floor', 2.3, 0.45, (k, px, s, o) => {
    const [x0, y0, x1, y1] = bounds(s);
    if (o.tone) sheen(k, s, o.tone); else { k.p.fill(s, o.col ?? '#1c1d21'); k.p.line(s, 'rgba(255,255,255,.22)', 0.24); }
    if (o.ring) { const c = o.ring === 'blue' ? '#27339a' : '#a4222c', m = box(x0 + 0.5, y0 + 0.5, x1 - 0.5, y1 - 0.5, o.round ?? 2.4); k.p.line(m, c, 1.15); k.p.line(m, o.ring === 'blue' ? 'rgba(140,156,255,.45)' : 'rgba(255,140,140,.45)', 0.2); }
    if (o.oct) { const c = (x1 - x0) * 0.24, m = shape([[x0 + c, y0 + 0.5], [x1 - c, y0 + 0.5], [x1 - 0.5, y0 + c], [x1 - 0.5, y1 - c], [x1 - c, y1 - 0.5], [x0 + c, y1 - 0.5], [x0 + 0.5, y1 - c], [x0 + 0.5, y0 + c]], 0.6); k.p.fill(m, '#141518'); k.p.line(m, 'rgba(120,124,134,.5)', 0.2); for (const [x, y] of [[x0 + 1, y0 + 1], [x1 - 1, y0 + 1], [x0 + 1, y1 - 1], [x1 - 1, y1 - 1]]) k.D(x, y, 0.4, '#6d6a64'); }
    if (o.hole) { const [x, y, r] = o.hole; k.D(x, y, r + 0.55, '#0c0d10'); k.O(x, y, r + 0.45, 'rgba(160,164,176,.35)', 0.2); for (const q of [r, r * 0.8]) k.O(x, y, q, 'rgba(150,154,166,.22)', 0.18); }
  }],
  /** Periscoop: het venster van het prisma. */
  window: ['steel', 2.3, 2.45, 0.2, (k, px, s) => { const [x0, y0, x1, y1] = bounds(s); k.p.fill(s, '#08090b'); const m = box(x0 + 0.8, y0 + 0.8, x1 - 0.8, y1 - 0.8, 0.5); k.p.fill(m, k.p.grad(x0, y0, x1, y1, [[0, '#0e2126'], [0.5, '#1c4a4c'], [1, '#0a1418']])); k.p.line(m, 'rgba(160,220,214,.35)', 0.2); k.path([[x0 + 1.4, y1 - 1.6], [x1 - 2, y0 + 1.4]], 'rgba(255,255,255,.09)', 0.9); }],
  /** Rode rubber afdichting rond een microfoon, sensor of oorspeaker. o: slot [x0, y0, x1, y1] */
  gasket: ['cell', 'floor', 1.7, 0.5, (k, px, s, o) => { k.p.fill(s, o.col ?? '#9b1f27'); k.p.line(s, 'rgba(255,170,170,.4)', 0.3); if (o.slot) { const m = box(...o.slot, 0.7); k.p.fill(m, '#141416'); k.p.line(m, 'rgba(0,0,0,.6)', 0.2); } }],
  /** Aluminium rand of beugel van het frame. */
  frame: ['metal', 'floor', 1.1, 0.2, (k, px, s, o) => sheen(k, s, o.tone ?? 'alu', 'rgba(255,255,255,.6)')],
  /** Kunststof deel, zwart. */
  plastic: ['cap', 'floor', 1.7, 0.3, (k, px, s, o) => { px.graphite(s, o.col ?? '#191a1d', 'rgba(255,255,255,.16)'); }],
  /** Stuk dat van glimmend metaal is, zoals de luidspreker zelf. */
  steel: ['steel', 1.7, 2, 0.12, (k, px, s, o) => sheen(k, s, o.tone ?? 'silver')],
};

/* ---------- Batterij ---------- */

/** Het opschrift van een Oppo- of OnePlus-cel, van boven naar onder gelezen; x0..x1 en y0..y1 is het vlak van de cel. */
function label(k, px, [x0, y0, x1, y1], o, ink, first) {
  const { T, D, O, path, p, B } = k, w = x1 - x0, h = y1 - y0, X = (u) => x0 + u * w, Y = (v) => y0 + v * h, R = { rot: Math.PI / 2, align: 'left', weight: 500 }, u = Math.min(1.25, w / 34);
  const col = (cx, list, step = 1.5, size = 1.12, top = 0.2) => list.forEach((t, i) => T(t, cx - i * step * u, Y(top), size * u, ink, { ...R, max: h * 0.34 }));
  const two = w < 40; // een smalle halve cel
  T(o.cap[0], X(0.5), Y(0.085), 1.7 * u, ink, { weight: 600, max: w * 0.7 }); T(o.cap[1], X(0.5), Y(0.115), 1.7 * u, ink, { weight: 600, max: w * 0.7 });
  if (two && !first) {
    col(X(0.88), ['锂离子电池/Rechargeable Li-ion Battery', o.model ? `型号/Model: ${o.model}` : '中国制造/Made in China', `额定容量/Rated Capacity: ${o.cap[0].replace(' Min.', '')}`, `标称电压/Nominal Voltage: ${o.volt ?? '3.91V'}`, '充电限制电压/Limited Charge Voltage: 4.54V', '执行标准: GB 31241-2022'], 2.2, 1.14, 0.19);
    T('SUPERVOOC', X(0.62), Y(0.62), 2.7 * u, ink, { rot: Math.PI / 2, weight: 800, max: h * 0.24 });
    px.qr(X(0.16), Y(0.2), 8.4 * u, ink, 41, 25);
  } else {
    col(X(two ? 0.86 : 0.93), ['警告/Warning/Avertissement/Advertencia', 'Use specified charger only. Do not disassemble,', 'puncture, crush, heat, or burn. Do not use if swollen.', '仅可使用认可的充电器。禁止拆解、刺破、撞击、挤压或', '投入火中。若出现鼓胀或浸水后禁止使用。', '制造商/Manufacturer: 中国制造  Made in China'], 2, 1.1, 0.19);
    if (!two) { T('SUPERVOOC', X(0.52), Y(0.34), 3 * u, ink, { rot: Math.PI / 2, weight: 800, max: h * 0.26 }); col(X(0.44), [o.model ? `型号/Model: ${o.model}` : 'Li-ion Battery Pack', `额定容量/Rated: ${o.cap[0].replace(' Min.', '')}`, `标称电压/Nominal: ${o.volt ?? '3.91V'}`, 'R-41270531  IS 16046(Part 2)'], 2.1, 1.14, 0.19); }
  }
  // Keurmerken onderin
  const cx = X(two && first ? 0.34 : 0.3), cy = Y(0.66), c = ink;
  if (!two || first) { px.qr(X(0.1), Y(0.82), 9 * u, ink, 37, 27); }
  if (!two || !first) { // afvalbak en CE
    const bx = two ? X(0.3) : X(0.62), by = Y(0.72), q = 0.62 * u, z = (a, b) => [bx + a * q, by + b * q];
    path([z(-5, -5), z(5, -5)], c, 0.6 * q); path([z(-4, -4.6), z(-3, 5.4), z(2.4, 5.4)], c, 0.48 * q); path([z(4, -4.6), z(3.2, 3.6)], c, 0.48 * q); path([z(-6.6, -6.6), z(6.6, 6.6)], c, 0.4 * q); path([z(6.6, -6.6), z(-6.6, 6.6)], c, 0.4 * q); O(...z(2.8, 5.2), 1.2 * q, c, 0.5 * q);
  }
  if (!two || first) {
    T('CE', cx, cy, 4.6 * u, c, { rot: Math.PI / 2, weight: 500 }); O(cx - 6 * u, cy - 5 * u, 1.9 * u, c, 0.5); T('5', cx - 6 * u, cy - 5 * u, 2 * u, c, { rot: Math.PI / 2, weight: 800 });
    O(cx + 5.5 * u, cy - 6 * u, 1.8 * u, c, 0.26); T('CCC', cx + 5.5 * u, cy - 6 * u, 1.6 * u, c, { rot: Math.PI / 2, weight: 700 });
    T('EAC', cx + 6 * u, cy + 3 * u, 3.6 * u, c, { rot: Math.PI / 2, weight: 700 });
    for (let i = 0; i < 3; i++) { const a = (i * 2 * Math.PI) / 3, z = (t, r) => [cx - 6.5 * u + Math.cos(a + t) * r * u, cy + 3 * u + Math.sin(a + t) * r * u]; path([z(0.2, 2.4), z(1.3, 2.3), z(1.9, 1.5)], c, 0.34); }
  }
}

/** Het opschrift van een enkele cel dat rechtop staat (Find X10, X9, X9 Pro en de OnePlussen met één cel). */
function upright(k, px, [x0, y0, x1, y1], o, ink) {
  const { T, D, O, path } = k, w = x1 - x0, h = y1 - y0, u = w / 63, X = (v) => x0 + v * u, Y = (v) => y0 + (v * h) / 84, L = { align: 'left', weight: 500 }, c = ink;
  const lines = (list, x, y, step, size, max) => list.forEach((t, i) => T(t, X(x), Y(y + i * step), size * u, c, { ...L, max: max * u }));
  T('SUPERVOOC™', X(10), Y(6), 4.6 * u, c, { align: 'left', weight: 800, max: 30 * u });
  lines(['锂离子电池/Rechargeable Li-ion Battery', o.model ? `型号/Model: ${o.model}` : '二次锂离子电池组/Li-ion Battery Pack', `额定容量/Rated Capacity: ${o.cap[0].replace(' Min.', '')}`, `典型容量/Typical Capacity: ${o.cap[1].replace(' Typ.', '')}`, `标称电压/Nominal Voltage: ${o.volt ?? '3.89V'}`, '充电限制电压/Limited Charge Voltage: 4.54V', '执行标准: GB 31241-2022'], 10, 10.4, 2.2, 1.45, 44);
  T('EAC', X(50), Y(22), 4.2 * u, c, { ...L, weight: 700, max: 9 * u }); path([[X(43), Y(24)], [X(46), Y(19.6)], [X(49), Y(24)], [X(43), Y(24)]], c, 0.4);
  px.qr(X(10), Y(28), 10.5 * u, c, 41, 25);
  lines(['TIS 2217-2548', 'IMPORTED BY', 'R-41270531', 'IS 16046 (Part 2)'], 22, 29.6, 2.4, 1.6, 18);
  const bx = X(50), by = Y(33), q = 0.95 * u, z = (a, b) => [bx + a * q, by + b * q];
  path([z(-5, -5), z(5, -5)], c, 0.6 * q); path([z(-4, -4.6), z(-3, 5.4), z(2.4, 5.4)], c, 0.48 * q); path([z(4, -4.6), z(3.2, 3.6)], c, 0.48 * q); path([z(-6.6, -7), z(6.6, 7)], c, 0.4 * q); path([z(6.6, -7), z(-6.6, 7)], c, 0.4 * q); O(...z(2.8, 5.2), 1.2 * q, c, 0.5 * q);
  O(X(27), Y(42.4), 2.6 * u, c, 0.6); T('5', X(27), Y(42.4), 2.8 * u, c, { weight: 800 }); O(X(35), Y(42.4), 2.6 * u, c, 0.3); T('cTr', X(35), Y(42.4), 1.8 * u, c, { weight: 700 });
  O(X(29), Y(48.2), 2.7 * u, c, 0.3); T('CCC', X(29), Y(48.2), 2.3 * u, c, { weight: 700 }); O(X(13), Y(52), 2.6 * u, c, 0.6); path([[X(12), Y(52)], [X(16), Y(52)]], c, 0.6); T('S', X(22), Y(52), 5 * u, c, { weight: 800 });
  T('CE', X(29), Y(55), 7 * u, c, { ...L, weight: 500, max: 10 * u }); T('Li-ion 00', X(40), Y(56.4), 2 * u, c, { ...L, max: 12 * u });
  lines(['警告/Warning: 仅可使用认可的充电器。', 'Use specified charger only. Do not disassemble,', 'puncture, crush, heat, or burn. Do not use if swollen.', '禁止拆解、刺破、撞击、挤压或投入火中。', 'Avertissement: utiliser uniquement le chargeur prévu.'], 10, 60, 2.2, 1.35, 46);
  lines(['制造商/Manufacturer: 中国制造', 'Made in China'], 10, 72.4, 2.2, 1.35, 30);
  px.qr(X(46), Y(74), 7 * u, c, 37, 21); D(X(12), Y(79), 0.4, c);
}

/**
 * Batterij. o: box, upright (opschrift rechtop), white (witte zak met zwarte opdruk), split (x van de naad bij twee cellen), tape (hoogte van de zwarte strook boven),
 * foot (hoogte van de strook onder), red ('left' | 'right'), pull [[x0, y0, x1, y1]] trekfolie, cap [min, typ], model (alleen als die op de foto te lezen is), volt, print(k, px, inkt) (eigen opdruk in plaats van de gewone).
 */
function battery(k, px, o) {
  const { p, g, B, path } = k, s = box(...o.box, o.round ?? 1), [x0, y0, x1, y1] = o.box, white = !!o.white, ink = white ? 'rgba(34,36,42,.88)' : '#aeb7c4';
  p.fill(s, white ? '#e6e8ec' : '#222226');
  p.clip(s, () => {
    const rnd = random(19); for (let i = 0; i < 70; i++) { g.fillStyle = white ? 'rgba(255,255,255,.3)' : 'rgba(255,255,255,.035)'; g.fillRect(x0 + rnd() * (x1 - x0), y0, 0.08 + rnd() * 0.2, y1 - y0); }
    g.fillStyle = p.grad(x0, 0, x1, 0, white ? [[0, 'rgba(96,104,122,.6)'], [0.012, 'rgba(255,255,255,.8)'], [0.05, 'rgba(255,255,255,0)'], [0.955, 'rgba(255,255,255,0)'], [0.985, 'rgba(255,255,255,.85)'], [1, 'rgba(96,104,122,.6)']] : [[0, 'rgba(0,0,0,.55)'], [0.014, 'rgba(255,255,255,.14)'], [0.04, 'rgba(255,255,255,0)'], [0.96, 'rgba(255,255,255,0)'], [0.986, 'rgba(255,255,255,.12)'], [1, 'rgba(0,0,0,.55)']]); g.fillRect(x0, y0, x1 - x0, y1 - y0);
    const top = y0 + (o.tape ?? 7), bottom = y1 - (o.foot ?? 3);
    if (o.print) o.print(k, px, ink);
    else if (o.upright) upright(k, px, [x0, top, x1, bottom], o, ink);
    else if (o.split) { label(k, px, [x0, top, o.split - 0.3, bottom], o, ink, true); label(k, px, [o.split + 0.3, top, x1, bottom], o, ink, false); }
    else label(k, px, [x0, top, x1, bottom], o, ink, false);
    if (o.split) { B(o.split - 0.45, y0, o.split + 0.45, y1, '#141416'); if (o.patch) { const [a, b] = o.patch; B(o.split - 3.2, a, o.split + 3.2, b, '#17181b', 0.4); } }
    for (const [a, b] of [[y0, top], [bottom, y1]]) { B(x0, a, x1, b, '#18181b'); path([[x0, a + 0.15], [x1, a + 0.15]], 'rgba(255,255,255,.12)', 0.2); }
    path([[x0, y0 + (top - y0) * 0.55], [x1, y0 + (top - y0) * 0.5]], 'rgba(255,255,255,.1)', 0.5);
  });
  p.line(s, white ? 'rgba(120,126,140,.6)' : 'rgba(255,255,255,.14)', 0.16);
  if (o.red) { const m = box(o.red === 'left' ? x0 - 0.3 : x1 - 2.4, y0 - 0.2, o.red === 'left' ? x0 + 2.4 : x1 + 0.3, y1 - 10, 0.5); p.fill(m, '#b3202b'); p.line(m, 'rgba(255,150,150,.4)', 0.14); }
  for (const q of o.pull ?? []) { const m = box(...q, 1); p.fill(m, 'rgba(170,178,196,.28)'); p.line(m, 'rgba(226,232,242,.45)', 0.16); }
}

/* ---------- Het toestel ---------- */

/**
 * d: places, tubes, glass, well (vorm van de holte), board [vormen], parts [[soort, vorm, opties]], battery, posts [[x, y]] (schroefdraadbussen),
 * rim (vaste kleur van de rand), screws [[x, y]], cables [[punten, kleur, dikte]], chips, fields, gold [[x0, y0, x1, y1]] (contacten op het frame), extra(k, px) en over(k, px).
 */
export function oppo(d) {
  const parts = d.parts.map(([type, s, o = {}]) => { const [mat, z0, z1, round, draw] = TYPES[type]; return { type, mat: o.mat ?? mat, z0: o.z?.[0] ?? z0, z1: o.z?.[1] ?? z1, round, draw, o, s: pts(s, o.r ?? (type === 'can' || type === 'black' || type === 'copper' ? 0.5 : 0.4)) }; });
  const BASE = new Set(['print', 'metal', 'cell']), boards = d.board.map((q) => shape(q, 0.5)), cell = box(...d.battery.box, d.battery.round ?? 1);
  const cables = (d.cables ?? []).map(([mid, col, w = 0.7]) => ({ mid, col, w, s: wire(mid, w) }));
  return {
    tone: true, places: d.places, sockets: [], tubes: d.tubes, glass: d.glass ?? '#4f9f86', prisms: (d.prisms ?? []).map(([q, h]) => [pts(q, 0.7), h]),
    pieces: [
      ...boards.map((s) => [s, 'floor', 0.4, 'print']),
      [cell, 'floor', d.battery.z ?? 2, 'cell', 0.6],
      ...parts.map((q) => [q.s, q.z0, q.z1, q.mat, q.round, q.type === 'frame']),
      ...cables.map((c) => [c.s, 0.5, c.z ?? 1.1, 'cap', 0.2]),
    ],
    chips: d.chips ?? [], fields: d.fields ?? [], screws: [],
    base(k) {
      const px = pixel(k), { p, g, B, D, O, path } = k;
      g.fillStyle = d.rim ?? k.tone ?? '#c9ccd1'; g.fillRect(0, 0, 90, 180); g.fillStyle = p.grad(0, 0, 77, 164, [[0, 'rgba(255,255,255,.24)'], [0.3, 'rgba(0,0,0,.08)'], [0.6, 'rgba(255,255,255,.14)'], [1, 'rgba(0,0,0,.12)']]); g.fillRect(0, 0, 90, 180);
      const well = shape(d.well, 1.2); p.fill(well, d.wellCol ?? '#1b1c20'); p.line(well, 'rgba(0,0,0,.6)', 0.4);
      d.under?.(k, px);
      boards.forEach((s, i) => k.board(s, d.pcb ?? ['#2a2621', 'rgba(150,132,104,.24)', 'rgba(0,0,0,.45)'], 87 + i * 13, 300));
      battery(k, px, d.battery);
      for (const q of parts) if (BASE.has(q.mat)) q.draw(k, px, q.s, q.o);
      for (const [x, y] of d.posts ?? []) { D(x, y, 1.45, '#6b5f40'); D(x, y, 1.35, '#e6d3a4'); O(x, y, 1.22, 'rgba(255,250,226,.85)', 0.14); D(x, y, 0.84, '#4d3f2c'); D(x, y, 0.68, '#16130f'); D(x - 0.15, y - 0.2, 0.24, '#7a5a34'); }
      for (const [x, y, r = 1.25] of d.screws ?? []) { D(x, y, r + 0.2, 'rgba(0,0,0,.45)'); D(x, y, r, '#c9cac6'); O(x, y, r - 0.1, 'rgba(255,255,255,.8)', 0.16); D(x, y, r * 0.62, '#9a9d9b'); path([[x - r * 0.42, y], [x + r * 0.42, y]], '#303236', 0.24); path([[x, y - r * 0.42], [x, y + r * 0.42]], '#303236', 0.24); }
      for (const q of d.gold ?? []) { B(q[0] - 0.2, q[1] - 0.2, q[2] + 0.2, q[3] + 0.2, '#8f8a80', 0.2); B(...q, '#e3c478', 0.15); }
      d.extra?.(k, px);
    },
    top(k) {
      const px = pixel(k);
      for (const q of parts) if (!BASE.has(q.mat)) q.draw(k, px, q.s, q.o);
      for (const c of cables) px.cable(c.s, c.mid, c.w, c.col);
      d.over?.(k, px);
    },
  };
}
