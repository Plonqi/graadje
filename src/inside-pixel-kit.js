/*
 * Tekengereedschap voor het binnenwerk van de Pixel 10-serie, boven op dat van de S26.
 * Alle maten in mm, gezien vanaf de achterkant, nagemeten op foto's uit Googles
 * reparatiehandleidingen en (voor de 10 Pro) die van iFixit.
 */
import { strip } from './inside-kit.js';
import { shape, box, flex, LIGHT } from './inside-s26-kit.js';

export const BLACK = ['#17181b', 'rgba(104,110,118,.2)', 'rgba(0,0,0,.5)'], BROWN = ['#231613', 'rgba(150,108,84,.24)', 'rgba(0,0,0,.42)'];
export const TIN = ['#d9d6cf', '#c2beb6', '#8f8a82'], MIX = ['#d9d6cf', '#7d828a', '#2b2c30', '#b59f84'], ICE = ['#b9cde0', '#7f93ab', '#e2e0da'];
export const INK = '#7e8893', ZH = '注意：電池有起火和燃燒風險，切勿拆解、碾壓、焚燒或加熱至超過攝氏 45 度，請詳閱說明書並按照指示使用。';

/** Ronde kabel (coax) langs een middellijn. */
export const wire = (mid, w = 1) => strip(mid, w);
/** Groene lip om de batterij los te trekken: vlak links, halfrond rechts. */
export const tab = (x0, y0, x1, y1) => { const r = (y1 - y0) / 2, cx = x1 - r, out = [[x0, y0], [cx, y0]]; for (let a = -84; a <= 84; a += 6) out.push([cx + Math.cos((a * Math.PI) / 180) * r, y0 + r + Math.sin((a * Math.PI) / 180) * r]); out.push([cx, y1], [x0, y1]); return shape(out, 0.25); };

export function pixel(k) {
  const { p, g, T, B, D, O, path } = k;
  const bounds = (s) => [Math.min(...s.map((q) => q[0])), Math.min(...s.map((q) => q[1])), Math.max(...s.map((q) => q[0])), Math.max(...s.map((q) => q[1]))];
  const px = {
    /** Rooster van putjes, zoals op Googles afschermkappen. */
    dimples(s, step = 0.72, col = 'rgba(255,255,255,.42)', r = 0.085) { const [x0, y0, x1, y1] = bounds(s); p.clip(s, () => { g.fillStyle = col; for (let y = y0 + 0.9; y < y1 - 0.7; y += step) for (let x = x0 + 0.9; x < x1 - 0.7; x += step) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }); },
    /** Afschermkap met een brede blinkende rand. */
    can(s, col = '#b9b3a6', dots = true) { const [x0, y0, x1, y1] = bounds(s); p.fill(s, p.grad(x0, y0, x1, y1, [[0, col], [0.55, col], [1, 'rgba(255,255,255,.12)']])); p.fill(s, col); p.brush(s, x0, x1, 0.07, 9); if (dots) px.dimples(s); p.line(s, 'rgba(255,252,244,.95)', 0.62); p.line(s, 'rgba(52,46,38,.6)', 0.16); },
    /** Koperfolie met deuken en vegen. */
    copper(s, seed = 5, bumps = []) {
      const [x0, y0, x1, y1] = bounds(s); let q = seed; const r = () => ((q = (q * 16807) % 2147483647) / 2147483647);
      p.fill(s, p.grad(x0, y0, x1, y1, [[0, '#f8c19a'], [0.45, '#e8aa80'], [0.7, '#f2ba93'], [1, '#e1a178']]));
      p.clip(s, () => {
        for (let i = 0; i < (x1 - x0) * (y1 - y0) * 0.12; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), a = 0.6 + r() * 2.6, q = g.createRadialGradient(x, y, 0, x, y, a), c = r() > 0.5 ? '255,232,212' : '150,78,44'; q.addColorStop(0, `rgba(${c},.13)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - a, y - a, a * 2, a * 2); }
        for (let i = 0; i < (x1 - x0) * (y1 - y0) * 0.8; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,236,218,.2)' : 'rgba(120,58,28,.16)'; g.fillRect(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 0.08 + r() * 0.12, 0.08 + r() * 0.12); }
        for (const [a, b, c, d] of bumps) { const m = box(a, b, c, d, 0.5); p.fill(m, 'rgba(255,214,184,.2)'); path([[a + 0.2, d], [a, d - 0.2], [a, b + 0.3], [a + 0.3, b], [c - 0.2, b]], 'rgba(255,232,212,.75)', 0.2); path([[a + 0.2, d + 0.06], [c - 0.1, d + 0.06], [c + 0.06, d - 0.2], [c + 0.06, b + 0.2]], 'rgba(112,58,32,.5)', 0.18); }
      });
      p.line(s, 'rgba(255,238,220,.8)', 0.3); p.line(s, 'rgba(92,48,26,.45)', 0.1);
    },
    /** Grafietfolie: diepgrijs, een beetje ruw. */
    graphite(s, col = '#1b1e23', edge = 'rgba(255,255,255,.1)') { const [x0, y0, x1, y1] = bounds(s); let q = 7; const r = () => ((q = (q * 16807) % 2147483647) / 2147483647); p.fill(s, col); p.clip(s, () => { for (let i = 0; i < (x1 - x0) * (y1 - y0) * 2.4; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,.03)' : 'rgba(0,0,0,.1)'; g.fillRect(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 0.3 + r() * 1.2, 0.1); } }); p.line(s, edge, 0.16); },
    /** Geweven afdichting: fijn ruitjespatroon. */
    weave(x0, y0, x1, y1, col = '#a9a59b') { const s = box(x0, y0, x1, y1, 0.25); p.fill(s, col); p.clip(s, () => { for (let y = y0; y < y1; y += 0.3) for (let x = x0 + (Math.round(y / 0.3) % 2) * 0.17; x < x1; x += 0.34) { g.fillStyle = 'rgba(255,255,255,.34)'; g.fillRect(x, y, 0.16, 0.13); g.fillStyle = 'rgba(40,36,30,.3)'; g.fillRect(x, y + 0.14, 0.16, 0.12); } }); p.line(s, 'rgba(255,255,255,.35)', 0.12); },
    /** Draadgat met een gouden of zilveren kraag. */
    eye(x, y, r = 1.4, col = '#c8a15a', hole = 0.62) { D(x, y, r, col); O(x, y, r - 0.08, 'rgba(255,244,214,.7)', 0.16); D(x, y, hole + 0.16, '#6e6a62'); D(x, y, hole, '#0c0d0f'); },
    /** Klein rond antennestekkertje. */
    jack(x, y, r = 0.62) { B(x - r * 1.25, y - r * 1.25, x + r * 1.25, y + r * 1.25, '#bdb8ae', 0.2); D(x, y, r, '#efe4c4'); D(x, y, r * 0.72, '#1b1b1d'); D(x, y, r * 0.26, '#d9b468'); },
    /** Verend goudkleurig contact. */
    spring(x, y, w = 1.2, h = 2, col = '#d3a94e') { B(x - w / 2 - 0.25, y - h / 2 - 0.15, x + w / 2 + 0.25, y + h / 2 + 0.15, '#c9c6be', 0.2); B(x - w / 2, y - h / 2, x + w / 2, y + h / 2, p.grad(x - w / 2, y, x + w / 2, y, [[0, '#8c6a26'], [0.35, '#fbe6a4'], [0.6, col], [1, '#8c6a26']]), 0.2); },
    /** Witte of blauwe antennekabel met glans in de lengte. */
    cable(s, mid, w, col = '#dfe3e4') { p.fill(s, 'rgba(70,74,78,1)'); const ln = (c, q, dx = 0) => { g.beginPath(); const n = s.length / 2; for (let i = 0; i < n; i++) { const a = s[i], b = s[s.length - 1 - i], x = (a[0] + b[0]) / 2 + dx, y = (a[1] + b[1]) / 2 + dx * 0.6; g[i ? 'lineTo' : 'moveTo'](x, y); } g.strokeStyle = c; g.lineWidth = q; g.lineCap = 'butt'; g.lineJoin = 'round'; g.stroke(); }; ln('#7f8588', w); ln(col, w * 0.8); ln('rgba(255,255,255,.75)', w * 0.26, -w * 0.12); },
    /** Lens in beeld vanaf de achterkant: donkere kraag met ringen. */
    bezel(x, y, r, col = '#15181d', ringCol = 'rgba(150,168,196,.35)') { D(x, y, r + 0.18, 'rgba(0,0,0,.55)'); D(x, y, r, col); O(x, y, r - 0.12, ringCol, 0.16); O(x, y, r * 0.84, 'rgba(255,255,255,.07)', 0.2); },
    /** Dicht vlak metaal met een lichte bovenrand. */
    tin(x0, y0, x1, y1, col = '#a9a69e', r = 0.4) { const s = box(x0, y0, x1, y1, r); p.fill(s, p.grad(x0, y0, x0, y1, [[0, '#d6d3cb'], [0.16, col], [0.85, col], [1, '#77746d']])); p.brush(s, x0, x1, 0.06, 11); p.line(s, 'rgba(255,255,255,.5)', 0.14); },
    screws(list, dark = '#8c887f') { for (const [x, y, r = 1.5] of list) { D(x, y, r + 0.12, 'rgba(0,0,0,.5)'); D(x, y, r, dark); O(x, y, r - 0.1, 'rgba(255,255,255,.55)', 0.16); } },

    /**
     * Pixel-batterij. d: x, y, x1, y1 (rand), fold (y waar het donkere deel begint), strip (y van de witte strook),
     * mark [x, y, breedte] van het woordmerk, rows [x, y, breedte, regels], ce, bin, code [x, y, maat], nums [x, y, uitlijning, regels].
     */
    battery(s, d) {
      const [x0, y0, x1, y1] = bounds(s), body = d.tone ?? '#2a2d32', deep = d.deep ?? '#101215', L = { align: 'left', weight: 500 };
      p.fill(s, deep);
      p.clip(s, () => {
        p.fill(shape([[x0, y0 - 1], [x1, y0 - 1], [x1, d.fold], [d.notch ? d.notch[0] + 3 : x0, d.fold], ...(d.notch ? [[d.notch[0] + 0.6, d.fold - 2], [d.notch[0], d.fold - 5], [d.notch[0], d.notch[1] + 0.8], [d.notch[0] - 0.8, d.notch[1]], [x0, d.notch[1]]] : [])], 0.8), body);
        g.fillStyle = p.grad(0, y0, 0, y0 + 6, [[0, 'rgba(0,0,0,.42)'], [0.5, 'rgba(255,255,255,.05)'], [0.72, 'rgba(0,0,0,.16)'], [1, 'rgba(0,0,0,0)']]); g.fillRect(x0, y0, x1 - x0, 6);
        g.fillStyle = p.grad(x0, 0, x1, 0, [[0, 'rgba(0,0,0,.55)'], [0.014, 'rgba(255,255,255,.16)'], [0.04, 'rgba(255,255,255,0)'], [0.96, 'rgba(255,255,255,0)'], [0.986, 'rgba(255,255,255,.14)'], [1, 'rgba(0,0,0,.55)']]); g.fillRect(x0, y0, x1 - x0, y1 - y0);
        g.fillStyle = p.grad(0, y1 - 1.4, 0, y1, [[0, 'rgba(0,0,0,0)'], [0.6, 'rgba(255,255,255,.12)'], [1, 'rgba(0,0,0,.6)']]); g.fillRect(x0, y1 - 1.4, x1 - x0, 1.4);
        if (d.mark) { const [x, y, w] = d.mark; T('Google', x, y, w * 0.318, d.ink ?? '#79838f', { weight: 600, align: 'left', max: w }); }
        if (d.rows) { const [x, y, w, list, step = 1.48, size = 1.22] = d.rows; const c = d.fine ?? 'rgba(150,160,172,.72)'; if (!d.plain) { path([[x + 0.05, y + 0.52], [x + 0.72, y - 0.62], [x + 1.4, y + 0.52]], c, 0.16, true); T('!', x + 0.73, y + 0.12, 0.8, c, { weight: 700 }); p.line(box(x + 1.8, y - 0.5, x + 3.7, y + 0.5, 0.15), c, 0.16); path([[x + 2.75, y - 0.4], [x + 2.75, y + 0.5]], c, 0.14); } list.forEach((t, i) => T(t, x + (i || d.plain ? 0 : 4.2), y + i * step, size, c, { ...L, max: i || d.plain ? w : w - 4.2 })); }
        if (d.ce) { const [x, y, q = 2.4, w = 0.3] = d.ce, c = d.line ?? 'rgba(132,144,158,.8)'; for (const [o, r] of [[0, q], [0, q - 0.55], [q * 1.7, q], [q * 1.7, q - 0.55]]) { g.strokeStyle = c; g.lineWidth = w * 0.62; g.beginPath(); g.arc(x + o, y, r, 1.42, 4.86); g.stroke(); } path([[x + q * 0.86, y], [x + q * 1.6, y]], c, w * 1.1); }
        if (d.bin) { const [x, y, q = 0.44] = d.bin, c = d.line ?? 'rgba(132,144,158,.8)', z = (a, b) => [x + a * q, y + b * q]; path([z(-4.6, -5), z(4.6, -5)], c, 0.7 * q); path([z(-3.7, -4.6), z(-2.8, 5.2), z(2, 5.2)], c, 0.5 * q); path([z(3.7, -4.6), z(3, 3.6)], c, 0.5 * q); path([z(-6.4, -6.2), z(6.2, 6.2)], c, 0.4 * q); path([z(6.4, -6.2), z(-6.2, 6.2)], c, 0.4 * q); O(...z(2.7, 5), 1.2 * q, c, 0.5 * q); }
        if (d.code) px.qr(...d.code, '#c5d3e2');
        if (d.nums) { const [x, y, align, list, step = 1.35] = d.nums; list.forEach((t, i) => T([...t].join('\u200a'), x, y + i * step, 1.42, '#c5d3e2', { weight: 600, align })); }
      });
    },
    /** QR-code: drie hoekvakken en verder ruis. */
    qr(x, y, s, col, seed = 31, n = 21) {
      const c = s / n; let q = seed; const r = () => ((q = (q * 16807) % 2147483647) / 2147483647), on = (i, j) => { for (const [a, b] of [[0, 0], [n - 7, 0], [0, n - 7]]) { const u = i - a, v = j - b; if (u >= -1 && u <= 7 && v >= -1 && v <= 7) return u >= 0 && u <= 6 && v >= 0 && v <= 6 && (u % 6 === 0 || v % 6 === 0 || (u > 1 && u < 5 && v > 1 && v < 5)); } return r() > 0.5; };
      g.fillStyle = col; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (on(i, j)) g.fillRect(x + i * c, y + j * c, c * 1.04, c * 1.04);
    },
    /** Witte trekstrook met gaatjes, en de groene lip. */
    strip(x0, y0, x1, y1, holes = 0) { B(x0, y0, x1, y1, p.grad(x0, 0, x1, 0, [[0, '#c5cddb'], [0.3, '#e6eaf2'], [1, '#cfd6e2']])); if (holes) for (let y = y0 + 1.4; y < y1 - 0.6; y += 2) D(x0 + holes, y, 0.42, '#1d2025'); },
    lip(s, x0, bands = []) { const [a, y0, x1, y1] = bounds(s); p.fill(s, p.grad(a, y0, x1, y1, [[0, '#a5e2b6'], [0.6, '#b2ebc1'], [1, '#a3e0b4']])); p.clip(s, () => { for (const [u, v, c = 'rgba(66,120,122,.72)'] of bands) B(u, y0, v, y1, c); }); p.line(s, 'rgba(222,255,230,.65)', 0.16); },
  };
  return px;
}

/** Tekst op de batterij: overal hetzelfde, alleen type en vermogen verschillen. */
export const caution = (model, typical, rated) => ['CAUTION: Risk of fire and burns. Do not open, crush, heat above', '45°C, or incinerate. Read manual and follow instructions. 注意：電池有', '起火和燃燒風險，切勿拆解、碾壓、焚燒或加熱至超過攝氏 45 度，請詳閱說明', '書並按照指示使用。 Rechargeable Li-ion Battery/可充式鋰離子電池組', `Model/型號: ${model} Typical Capacity: ${typical}`, 'Nominal Voltage and Rated Capacity/標稱電壓和額定電容量: 3.90V', `${rated}  g.co/pixelrepair`];

/* ---------- Onderkant van de 10 en 10 Pro: luidspreker, usb-poort en laadprint ---------- */
export const LOW = {
  speaker: shape([[2.9, 134.4], [3.8, 133.3], [6, 133], [7.4, 131.9], [39.4, 131.8], [40, 132.6], [40, 142.2], [31, 142.4], [30.9, 150], [9.6, 150], [6.8, 147.6], [3, 143.4]], 0.5),
  cone: shape([[10.1, 133.1], [15, 133], [15.4, 134.6], [16.4, 135.1], [19.4, 135.1], [19.6, 134.6], [21.4, 134.5], [21.8, 132.9], [38.5, 132.9], [38.9, 133.4], [38.9, 140.8], [38.2, 141.5], [25.9, 141.7], [25.7, 148.5], [25.2, 149], [10.7, 149], [5.7, 144], [5.7, 142.2], [7.2, 141.9], [7.4, 137.3], [9.4, 136.8], [10.1, 135.6]], 0.4),
  clip: shape([[16.4, 132.1], [20.9, 132.1], [20.9, 133], [21.7, 133], [21.7, 134], [20.9, 134.8], [19.6, 134.8], [19.4, 134.1], [16.4, 134.1]], 0.2),
  usb: box(31.1, 142.6, 40.7, 149.8, 0.5),
  hood: shape([[40.3, 132.2], [42.3, 132.2], [42.9, 133], [62.9, 132.5], [63.6, 131.6], [65, 133], [65.2, 135.4], [66, 136.6], [67.3, 136.8], [67.5, 137.6], [67.5, 142.4], [66.4, 143.3], [64.4, 143.1], [64.4, 146.3], [48.4, 146.5], [48.1, 148.3], [45.5, 148.3], [45.3, 146.4], [40.9, 146.3], [40.8, 142.8], [40.3, 142.5]], 0.4),
  inner: shape([[41.4, 134.4], [42.2, 133.6], [63.4, 133.6], [64.2, 134.4], [64.3, 136.4], [65.8, 137.9], [48.7, 137.9], [48.2, 138.6], [48.2, 146.2], [45.3, 146.2], [45.2, 144], [44.2, 142.6], [42.2, 142.3], [41.4, 141.6]], 0.7), raised: box(48.3, 138, 64.2, 146.2, 0.6),
  slot: box(47.6, 146.8, 60, 149.4, 0.4),
};
export const lowPieces = [
  [LOW.speaker, 'floor', 2.1, 'cap', 0.25], [LOW.cone, 2.05, 2.4, 'steel', 0.1], [LOW.clip, 2.1, 2.65, 'steel', 0.15], [LOW.usb, 'floor', 1.7, 'cell', 0.3], [LOW.hood, 'floor', 1.9, 'steel', 0.3], [LOW.raised, 1.85, 2.15, 'steel', 0.14], [LOW.slot, 'floor', 1.2, 'cap', 0.1], [box(45.9, 143.1, 47.9, 148, 0.2), 1.85, 2, 'white', 0.03],
];
export const lowScrews = [[7.6, 134.4, 2.35, 1], [29.1, 144.2, 2.2, 1], [43.1, 144.2, 2.05, 1], [66.2, 140.2, 2.05, 1]];
export function lowBase(k, px) {
  const { p, B, D } = k; p.fill(LOW.usb, '#101114'); B(32, 144.2, 39.9, 145, '#8f9094', 0.2); B(32, 145, 39.9, 147.4, '#1b1c20'); B(31.3, 147.8, 40.6, 148.5, '#b9bbbd', 0.3); for (const x of [32.1, 39.4]) D(x, 145.8, 0.3, '#33353a');
  px.spring(43.1, 148.6, 0.9, 1.8, '#c98f3c'); B(27.4, 149.9, 30.6, 150.2, '#d9b870'); B(41.3, 149.9, 45.2, 150.2, '#d9b870'); for (const [a, b, c, d] of [[64.8, 133.6, 65.4, 134.6], [66.5, 133.5, 67.1, 134.5], [65, 135, 65.8, 135.8]]) B(a, b, c, d, '#cfccc4', 0.1);
}
export function lowTop(k, px, { plate, hood, seed = 71, lines }) {
  const { p, g, T, B, D, O, path } = k;
  k.dark(LOW.speaker, '#1a1b1f'); T('GF25', 4.9, 138.4, 1.3, 'rgba(255,255,255,.12)', { rot: Math.PI / 2 }); k.groove([[4, 135], [4, 142.6], [9.8, 148.8]]); B(6.4, 132.2, 9, 136.2, '#a59e92', 0.4);
  p.fill(LOW.cone, p.grad(7, 134, 38, 146, plate)); p.brush(LOW.cone, 5, 39, 0.09, 13); p.line(LOW.cone, 'rgba(255,246,228,.8)', 0.18);
  for (const q of [[11.3, 135.7, 14.1, 137], [16, 135.7, 19.1, 137], [21, 135.7, 24.2, 137], [8.8, 138.5, 10, 140.4], [8.8, 142, 10, 144.3], [25, 138.8, 26.2, 140.6], [30.2, 138.9, 31, 140.4], [31.7, 138.6, 33.3, 139.3], [36, 133.2, 36.7, 134.7], [27.3, 136, 29.6, 138.2], [26.9, 137.8, 30.5, 138.3]]) { const m = box(...q, Math.min(q[2] - q[0], q[3] - q[1]) / 2); p.fill(m, '#141518'); p.line(m, 'rgba(255,250,236,.75)', 0.14); }
  D(24.5, 147.9, 0.5, '#141518'); D(11.8, 134, 0.4, '#141518'); k.code(11.2, 143.6, 5, 'rgba(228,216,196,.88)', seed, 18); lines.forEach((t, i) => T(t, 17.6, 145.9 + i * 1.18, 1.05, 'rgba(228,216,196,.85)', { align: 'left', weight: 600 }));
  k.steel(LOW.clip, '#b6aea1'); D(17.8, 133.2, 0.55, '#1a1b1e'); B(27.6, 142.3, 30.6, 146.2, '#8f8679', 0.2);
  const [a, b, c] = hood; p.fill(LOW.hood, p.grad(41, 132, 66, 146, [[0, a], [0.5, b], [1, c]])); p.brush(LOW.hood, 40, 68, 0.06, 17); px.dimples(LOW.inner, 0.78, 'rgba(255,255,255,.3)'); p.line(LOW.inner, 'rgba(255,252,242,.95)', 0.5); p.line(LOW.inner, 'rgba(60,52,42,.45)', 0.14); path([[43, 133.05], [63, 132.7]], 'rgba(255,255,255,.7)', 0.24); path([[43, 133.4], [63, 133.1]], 'rgba(40,34,28,.5)', 0.16); p.line(LOW.hood, 'rgba(255,250,240,.6)', 0.16);
  p.fill(LOW.raised, p.grad(48, 138, 64, 146, [[0, b], [0.6, c], [1, b]])); p.brush(LOW.raised, 48, 65, 0.07, 19); px.dimples(LOW.raised, 0.78, 'rgba(255,255,255,.3)'); p.line(LOW.raised, 'rgba(255,252,242,.95)', 0.4);
  B(45.9, 143.1, 47.9, 148, '#f1f0ee', 0.2); O(43.1, 144.2, 1.75, 'rgba(255,250,238,.7)', 0.3); O(66.2, 140.2, 1.75, 'rgba(255,250,238,.7)', 0.3);
  k.dark(LOW.slot, '#131417'); B(52.9, 147.7, 58.6, 148.4, '#050506', 0.3);
}
export { shape, box, flex, LIGHT };
