/*
 * Tekengereedschap voor het binnenwerk van de nieuwere Nothing Phones, boven op dat van Oppo en OnePlus:
 * de witte cel met puntjesletters en oranje trekfolie, de camera's in hun metalen beugels, de selfiecamera, de laadpoort en de trilmotor.
 * Alle maten in mm, gezien vanaf de achterkant.
 */
import { oppo, TYPES, TONES, sheen, bounds, shape, box, wire, TIN, MIX, ICE } from './inside-oppo-kit.js';

export { shape, box, wire, TIN, MIX, ICE };

const DOT = { N: '10001 11001 10101 10101 10101 10011 10001', O: '01110 10001 10001 10001 10001 10001 01110', T: '11111 00100 00100 00100 00100 00100 00100', H: '10001 10001 10001 11111 10001 10001 10001', I: '01110 00100 00100 00100 00100 00100 01110', G: '01111 10000 10000 10011 10001 10001 01111', E: '11111 10000 10000 11110 10000 10000 11111', A: '01110 10001 10001 11111 10001 10001 10001', R: '11110 10001 10001 11110 10100 10010 10001', L: '10000 10000 10000 10000 10000 10000 11111', S: '01111 10000 10000 01110 00001 00001 11110', U: '10001 10001 10001 10001 10001 10001 01110', P: '11110 10001 10001 11110 10000 10000 10000', ' ': '00000 00000 00000 00000 00000 00000 00000', 1: '00100 01100 00100 00100 00100 00100 01110', 2: '01110 10001 00001 00110 01000 10000 11111' };
/** Puntjesletters: hoogte h, linksboven op (x, y), gedraaid met rot. */
export function dots(k, text, x, y, h, col, rot = 0) {
  const { g } = k, u = h / 7; let a = 0; g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = col;
  for (const ch of text) { DOT[ch].split(' ').forEach((row, j) => [...row].forEach((v, i) => { if (v === '1') { g.beginPath(); g.arc(a + (i + 0.5) * u * 0.92, (j + 0.5) * u, u * 0.44, 0, 7); g.fill(); } })); a += u * 6.1; }
  g.restore();
}

Object.assign(TONES, { copper: ['#d9a47e', '#c48d68'], brass: ['#e6cd86', '#c39f4e'], grey: ['#9b9892', '#827f79'], coal: ['#3a3b3f', '#2b2c30'], sand: ['#c4b7a3', '#a89a84'] });

Object.assign(TYPES, {
  /** Grote camera: metalen huis met een ronde kraag. o: hole [x, y, r], bore [x, y, r] (klein gat), tone, knob (kraag met uitsteeksels) */
  eye: ['metal', 'floor', 2.3, 0.35, (k, px, s, o) => {
    sheen(k, s, o.tone ?? 'silver'); const { D, O } = k; if (o.bore) { D(...o.bore, '#0a0b0c'); O(...o.bore, 'rgba(255,255,255,.5)', 0.24); } if (!o.hole) return; const [x, y, r] = o.hole;
    if (o.knob) for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + 0.42; k.p.fill(shape([-0.34, -0.2, 0.2, 0.34].map((t, j) => [x + Math.cos(a + t) * (r + (j % 3 ? 0.55 : 0.2)), y + Math.sin(a + t) * (r + (j % 3 ? 0.55 : 0.2))]).concat([[x, y]]), 0.2), '#17181b'); }
    D(x, y, r + 0.12, 'rgba(255,255,255,.5)'); D(x, y, r, '#141518'); O(x, y, r - 0.3, 'rgba(150,154,164,.3)', 0.24); O(x, y, r - 1, 'rgba(150,154,164,.18)', 0.3); D(x, y, r - 1.5, '#08090a');
  }],
  /** Beugel van grijs gegoten metaal. */
  bracket: ['metal', 'floor', 1.5, 0.3, (k, px, s, o) => sheen(k, s, o.tone ?? 'grey', 'rgba(255,255,255,.4)')],
  /** Selfiecamera of oorspeaker: donker blok. o: hole [x, y, r], tone */
  block: ['cell', 'floor', 1.6, 0.3, (k, px, s, o) => { px.graphite(s, o.col ?? '#1d1e21', 'rgba(255,255,255,.2)'); if (o.hole) { const [x, y, r] = o.hole; k.D(x, y, r, '#0a0b0c'); k.O(x, y, r, 'rgba(255,255,255,.3)', 0.2); } if (o.text) { const [t, x, y, size = 1, rot = 0] = o.text; k.T(t, x, y, size, 'rgba(232,226,214,.8)', { weight: 600, rot }); } }],
  /** Print met onderdeeltjes, los van het moederbord. */
  pcb: ['cell', 0.4, 0.8, 0.08, (k, px, s, o) => { k.board(s, [o.col ?? '#1d1e21', 'rgba(130,136,146,.16)', 'rgba(0,0,0,.45)'], 29, 40); }],
  /** Zilveren plaatje bovenop, met een vierkante code. o: qr [x, y, maat], tone, text */
  plate: ['steel', 0.4, 1.4, 0.1, (k, px, s, o) => { sheen(k, s, o.tone ?? 'silver', 'rgba(255,255,255,.7)'); if (o.qr) px.qr(...o.qr, 'rgba(70,64,54,.75)', Math.round(o.qr[0] * 9 + 3), 16); if (o.text) { const [t, x, y, size = 1, rot = 0, col = 'rgba(80,74,64,.75)'] = o.text; k.T(t, x, y, size, col, { weight: 600, rot }); } if (o.pin) { k.D(...o.pin, 0.45, '#121315'); } }],
  /** Geweven, goudgrijze afdichting. */
  mesh: ['cap', 0.4, 1.3, 0.08, (k, px, s, o) => { const [x0, y0, x1, y1] = bounds(s); px.weave(x0, y0, x1, y1, o.col ?? '#b39f86'); }],
  /** Zwart kapje van hard kunststof. */
  lid: ['cap', 0.4, 1.4, 0.12, (k, px, s, o) => { px.graphite(s, o.col ?? '#212225', 'rgba(255,255,255,.24)'); if (o.qr) px.qr(...o.qr, 'rgba(206,196,180,.6)', 29, 14); if (o.text) { const [t, x, y, size = 1, rot = 0, col = 'rgba(224,226,230,.75)'] = o.text; k.T(t, x, y, size, col, { weight: 600, rot }); } }],
  /** Laadpoort van gestanst staal. */
  usb: ['steel', 'floor', 1.5, 0.3, (k, px, s, o) => {
    sheen(k, s, o.tone ?? 'silver'); const [x0, y0, x1, y1] = bounds(s), w = x1 - x0, h = y1 - y0;
    for (const v of [0.3, 0.62]) for (const u of [0.22, 0.5, 0.78]) { const m = box(x0 + w * (u - 0.09), y0 + h * v - 0.22, x0 + w * (u + 0.09), y0 + h * v + 0.22, 0.2); k.p.fill(m, '#5b574f'); k.p.line(m, 'rgba(255,255,255,.4)', 0.1); }
  }],
  /** Roze koperfolie met kreukels. */
  foil: ['steel', 1.35, 1.45, 0.25, (k, px, s, o) => { const [x0, y0, x1, y1] = bounds(s), { p, path } = k, w = x1 - x0, h = y1 - y0; let q = (o.seed ?? 11) * 977; const r = () => (q = (q * 16807) % 2147483647) / 2147483647; p.fill(s, p.grad(x0, y0, x1, y1, [[0, '#e6b298'], [0.45, '#d59a80'], [0.6, '#efc2aa'], [1, '#d79c82']])); p.clip(s, () => { for (let i = 0; i < 5 + w * h * 0.12; i++) { const x = x0 + r() * w, y = y0 + r() * h, a = r() * 3, l = 0.6 + r() * 2.6; path([[x, y], [x + Math.cos(a) * l, y + Math.sin(a) * l]], i % 2 ? 'rgba(255,232,218,.5)' : 'rgba(140,72,48,.28)', 0.14 + r() * 0.2); } }); p.line(s, 'rgba(255,226,208,.8)', 0.2); p.line(s, 'rgba(110,56,36,.5)', 0.08); }],
  /** Koperkleurige schijf rond een schroefgat. o: at [x, y, r] */
  washer: ['steel', 0.4, 0.75, 0.05, (k, px, s, o) => { const [x, y, r] = o.at; k.p.fill(s, o.col ?? '#d98a5a'); k.O(x, y, r - 0.12, 'rgba(255,220,190,.6)', 0.16); k.D(x, y, Math.min(1.05, r * 0.5), '#5e3a26'); k.D(x, y, Math.min(0.8, r * 0.38), '#120d0a'); }],
  /** Oranje lintkabel met gouden baantjes. */
  gild: ['flex', 0.4, 0.9, 0.12, (k, px, s) => { const [x0, y0, x1, y1] = bounds(s), tall = y1 - y0 > x1 - x0; k.p.fill(s, k.p.grad(x0, y0, tall ? x1 : x0, tall ? y0 : y1, [[0, '#a8611a'], [0.4, '#e39a35'], [1, '#8d4c12']])); k.p.clip(s, () => { for (let t = (tall ? y0 : x0); t < (tall ? y1 : x1); t += 0.42) k.path(tall ? [[x0, t], [x1, t]] : [[t, y0], [t, y1]], 'rgba(110,56,10,.5)', 0.14); }); }],
  /** Oranje trekfolie met een puntjescijfer. o: mark [cijfer, x, y, hoogte, draaiing] */
  tab: ['flex', 2.02, 2.12, 0.02, (k, px, s, o) => { const [x0, y0, x1, y1] = bounds(s); k.p.fill(s, k.p.grad(x0, y0, x1, y1, [[0, '#e8762a'], [0.5, '#dd6418'], [1, '#e67226']])); k.p.line(s, 'rgba(255,200,150,.5)', 0.14); if (o.mark) dots(k, ...o.mark.slice(0, 4), '#f6ede4', o.mark[4] ?? 0); }],
});

/** Keurmerken op een batterij: elk krijgt (k, x, y, hoogte, kleur), met (x, y) linksboven. */
export const ICON = {
  /** Koreaans keurmerk: een K die in een C grijpt. */
  kc: (k, x, y, h, c) => { const { g, path } = k, u = h / 5, w = 0.72 * u; path([[x + 0.36 * u, y], [x + 0.36 * u, y + h]], c, w); path([[x + 2.7 * u, y + 0.3 * u], [x + 1.9 * u, y + 0.4 * u], [x + 0.6 * u, y + 2.3 * u]], c, w * 0.9); path([[x + 0.9 * u, y + 2.2 * u], [x + 1.9 * u, y + 4.6 * u], [x + 2.7 * u, y + 4.7 * u]], c, w * 0.9); g.strokeStyle = c; g.lineWidth = w * 0.9; g.beginPath(); g.arc(x + 3.7 * u, y + 2.5 * u, 1.25 * u, 1.35, 4.93); g.stroke(); path([[x + 3.9 * u, y + 1.28 * u], [x + 4.5 * u, y + 1.28 * u]], c, w * 0.9); path([[x + 3.9 * u, y + 3.72 * u], [x + 4.5 * u, y + 3.72 * u]], c, w * 0.9); },
  /** Afvalbak met een kruis. */
  bin: (k, x, y, h, c) => { const { O, D, path, p } = k, u = h / 13, z = (list) => list.map(([a, b]) => [x + a * u, y + b * u]), l = 0.34 * u; path(z([[0, 0.2], [13, 13.2]]), c, l); path(z([[13.4, 0], [0.6, 13.2]]), c, l); path(z([[3.4, 2.2], [10.4, 2.2]]), c, 0.56 * u); path(z([[4, 1.9], [5.4, 1], [8.8, 1], [10, 1.9]]), c, l * 0.8); path(z([[6, 0.7], [8.2, 0.7]]), c, l); path(z([[4, 2.4], [4.8, 11.6], [7.6, 11.6]]), c, l); path(z([[10, 2.4], [9.4, 9.8]]), c, l); path(z([[6.2, 4.7], [8.6, 4.7]]), c, 0.56 * u); p.line(shape(z([[10, 2.9], [11, 2.9], [11, 4], [10, 4]]), 0.05), c, l * 0.8); O(x + 9.2 * u, y + 11 * u, 1.1 * u, c, l); D(x + 9.2 * u, y + 11 * u, 0.5 * u, c); path(z([[5, 11.7], [5, 12.4]]), c, 0.5 * u); },
  ce: (k, x, y, h, c) => { const { g, path } = k, r = h / 2, w = h * 0.15; g.strokeStyle = c; g.lineWidth = w; for (const cx of [x + r, x + r + h * 0.92]) { g.beginPath(); g.arc(cx, y + r, r - w / 2, 1.35, 4.93); g.stroke(); } path([[x + h * 0.98, y + r], [x + h * 1.42, y + r]], c, w); },
  ukca: (k, x, y, h, c) => { const o = { weight: 800, max: h * 1.02 }; k.T('UK', x + h * 0.5, y + h * 0.27, h * 0.62, c, o); k.T('CA', x + h * 0.5, y + h * 0.78, h * 0.62, c, o); },
  /** Drie pijlen in een driehoek. */
  loop: (k, x, y, h, c) => { const u = h / 7.6, cx = x + h / 2, cy = y + h * 0.56; for (let i = 0; i < 3; i++) { const a = (i * 2 * Math.PI) / 3, z = ([p, v]) => [cx + (p * Math.cos(a) - v * Math.sin(a)) * u, cy + (p * Math.sin(a) + v * Math.cos(a)) * u]; k.path([[-2.5, 1.1], [0.4, 1.1], [0.4, 0.5], [2.2, 1.9], [0.4, 3.3], [0.4, 2.7], [-1.7, 2.7], [-2.5, 1.1]].map(z), c, 0.3 * u); } },
  pse: (k, x, y, h, c) => { const r = h / 2; k.O(x + r, y + r, r - 0.12, c, 0.26); k.T('PS', x + r, y + r * 0.72, h * 0.36, c, { weight: 700 }); k.T('E', x + r, y + r * 1.42, h * 0.34, c, { weight: 700 }); },
  /** Taiwanees keurmerk: een pijl dwars door een ring. */
  ring: (k, x, y, h, c) => { const { g, path } = k, r = h / 2; g.strokeStyle = c; g.lineWidth = h * 0.12; for (const [a, b] of [[3.5, 5.9], [0.36, 2.78]]) { g.beginPath(); g.arc(x + r, y + r, r * 0.88, a, b); g.stroke(); } path([[x, y + r], [x + h * 0.8, y + r]], c, h * 0.12); k.p.fill([[x + h * 0.66, y + r * 0.62], [x + h, y + r], [x + h * 0.66, y + r * 1.38]], c); },
  /** Inzamelen: vier pijlen in een vierkant. */
  four: (k, x, y, h, c) => { const s = box(x + h * 0.06, y + h * 0.06, x + h * 0.94, y + h * 0.94, h * 0.14), w = 'rgba(224,226,230,1)'; k.p.line(s, c, h * 0.13); k.path([[x + h * 0.28, y + h * 0.28], [x + h * 0.72, y + h * 0.72]], c, h * 0.13); k.path([[x + h * 0.72, y + h * 0.28], [x + h * 0.28, y + h * 0.72]], c, h * 0.13); for (const [a, b] of [[0.5, 0.06], [0.94, 0.5], [0.5, 0.94], [0.06, 0.5]]) k.D(x + h * a, y + h * b, h * 0.09, w); },
  ctp: (k, x, y, h, c) => { const { g } = k, r = h / 2; g.fillStyle = c; g.beginPath(); g.arc(x + r, y + r, r, 0.55, 5.73); g.arc(x + r * 1.36, y + r, r * 0.55, 5.4, 0.88, true); g.fill(); k.T('TP', x + r * 1.75, y + r, h * 0.34, c, { weight: 800 }); },
  bis: (k, x, y, h, c) => { k.p.line(box(x, y, x + h, y + h, h * 0.16), c, 0.3); k.T('8', x + h / 2, y + h / 2, h * 0.86, c, { weight: 700 }); },
};
/** Rijtje waarschuwingen: niet slopen, kortsluiten, verbranden of heet laten worden. */
export const warn = (k, x0, y, step, c) => { const { path, p, D, T } = k; for (let i = 0; i < 5; i++) { const x = x0 + i * step; if (i) { path([[x - 1.8, y - 1.8], [x + 1.8, y + 1.8]], c, 0.22); path([[x + 1.8, y - 1.8], [x - 1.8, y + 1.8]], c, 0.22); } if (i === 0) { path([[x - 2, y + 1.6], [x, y - 1.8], [x + 2, y + 1.6], [x - 2, y + 1.6], [x, y - 1.8]], c, 0.26); path([[x, y - 0.6], [x, y + 0.6]], c, 0.36); D(x, y + 1.1, 0.2, c); } if (i === 1) { path([[x - 1.1, y - 0.3], [x + 1.1, y - 0.3]], c, 0.7); path([[x, y - 1.7], [x, y + 1.7]], c, 0.44); D(x, y + 1.2, 0.6, c); } if (i === 2) { p.line(box(x - 1.9, y - 0.9, x + 1.9, y + 1.2, 0.2), c, 0.28); for (const q of [-1, 1]) p.line(box(x + q - 0.3, y - 1.5, x + q + 0.3, y - 0.9, 0.05), c, 0.2); } if (i === 3) p.fill(shape([[x - 1.3, y + 0.7], [x - 0.9, y - 0.6], [x - 0.4, y - 0.2], [x, y - 1.8], [x + 0.9, y - 0.5], [x + 1.3, y + 0.8], [x + 0.6, y + 1.7], [x - 0.7, y + 1.7]], 0.3), c); if (i === 4) { p.fill(box(x - 0.35, y - 1.8, x + 0.35, y + 1, 0.3), c); D(x, y + 1.1, 0.7, c); T('60°C', x + 1.4, y - 0.4, 1.3, c, { weight: 600, align: 'left', max: 3.6 }); } } };
export const RISK = ['DO NOT DISASSEMBLE. DO NOT SHORT CIRCUIT. DO NOT DISPOSE OF', 'IN FIRE. DO NOT EXPOSE TO HIGH TEMPERATURE (60°C/140°F).', 'Ne pas désassembler. Ne pas court-circuiter. Ne pas jeter au feu.', 'Ne pas exposer à une température supérieure à 60°C /140°F.', '電池警告事項請參見說明書；勿在高溫區使用或者存放；禁止拆解、', '撞擊、擠壓或投入火中；若浸水或出現嚴重鼓脹，請勿繼續使用；', '使用專用充電器進行充電，否則會有爆炸風險。'];
/**
 * Opdruk van de cellen in de (2a) en (3a) Pro. Bovenaan de regels, daaronder de keurmerken op eigen plekken.
 * o: at [x, y, breedte], model, marks [[naam, x, y, hoogte]], notes [[tekst, x, y, maat, breedte]], dash [y], warn [x, y, stap], risk y, qr, day
 */
export const label2 = (o) => (k, px) => {
  const { T, path } = k, [X, Y, W] = o.at, c = o.ink ?? 'rgba(44,44,48,.92)', L = { align: 'left', weight: 600, max: W }, step = o.step ?? 1.68;
  dots(k, 'NOTHING', X, Y, 2.2, c);
  [`型号/型號/Model : ${o.model}`, '可充式锂离子电池组/可充式鋰離子電池組/Rechargeable Li-ion Battery', `标称电压/標稱電壓/Nominal Voltage:${o.volt ?? 'DC 3.89V'}`, `充电限制电压/充電限制電壓/Limited Charge Voltage:${o.limit ?? 'DC 4.48V'}`, `额定容量/額定電容量/Rated Capacity:${o.cap[0]}`, `典型电容量/Typical Capacity : ${o.cap[1]}`, '生产厂/製造商: NOTHING TECHNOLOGY LIMITED', 'London        中國製造/Made in China'].forEach((t, i) => T(t, X, Y + 4 + i * step, 1.3, c, L));
  T(o.size ?? '1ICP5/66/89', X + W, Y + 4 + (o.sizeRow ?? 0) * step, 1.3, c, { ...L, align: 'right', max: 9 });
  for (const [y, a = X, b = X + W] of o.dash ?? []) for (let x = a; x < b; x += 0.9) path([[x, y], [x + 0.55, y]], c, 0.12);
  for (const [n, x, y, h] of o.marks) ICON[n](k, x, y, h, c); for (const [t, x, y, s = 1.2, max = 12, align = 'left'] of o.notes) T(t, x, y, s, c, { align, weight: 500, max });
  warn(k, ...o.warn, c); RISK.forEach((t, i) => T(t, o.risk[0], o.risk[1] + i * 1.55, i > 3 ? 1.34 : 1.2, c, { ...L, weight: 500, max: o.risk[2] * [0.98, 0.92, 0.92, 0.86, 0.95, 0.95, 0.7][i] }));
  px.qr(...o.qr, 'rgba(34,34,38,.95)', 47, 21); ['MANUFACTURED', 'DATE: 2024/00/00', 'S/N: 000000XXX'].forEach((t, i) => T(t, o.day[0], o.day[1] + i * 1.7, 1.6, 'rgba(34,34,38,.95)', { align: 'left', weight: 600, max: [15, 19, 17][i] }));
};
/** Schuift onderdelen op: nagemeten op een schuine foto, f(x, y) geeft de echte plek. */
export const move = (parts, f) => parts.map(([t, s, o = {}]) => { const q = { ...o }; for (const n of ['qr', 'hole', 'bore', 'at', 'pin']) if (q[n]) q[n] = [...f(q[n][0], q[n][1]), ...q[n].slice(2)]; if (q.text) q.text = [q.text[0], ...f(q.text[1], q.text[2]), ...q.text.slice(3)]; return [t, typeof s[0] === 'number' ? [...f(s[0], s[1]), ...f(s[2], s[3])] : s.map(([x, y, ...r]) => [...f(x, y), ...r]), q]; });
/** Plugje van een antennekabel, gedraaid met a. */
export const plug = (x, y, a, tone = 'gold') => ['plate', [[-1.1, -1.2], [1.1, -1.2], [1.2, 0.8], [0.6, 1.4], [0.6, 3], [-0.6, 3], [-0.6, 1.4], [-1.2, 0.8]].map(([u, v]) => [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)]), { tone, z: [0.4, 1.5], r: 0.3 }];

/**
 * Opdruk van Nothings witte cel. d: at [x0, y0, breedte] van de tekst, model, cap, volt, limit, size (1ICP...), lines (extra), qr [x, y, maat], day [x, y], tilt.
 * De hoogte van de regels volgt uit `step`.
 */
export const label = ({ at: [X, Y, W], model, cap, volt = 'DC 3.86V', limit = 'DC 4.5V', size = '1ICP5/65/85', qr, day, date = '2025/00/00', ink = 'rgba(44,44,48,.92)', step = 1.62, only, ul = true, more = [] }) => (k, px) => {
  const { T, path } = k, L = { align: 'left', weight: 600, max: W }, c = ink, dash = (y) => { for (let x = X; x < X + W; x += 0.9) path([[x, y], [x + 0.55, y]], c, 0.12); };
  dots(k, 'NOTHING', X, Y, 2.6, c);
  [`型號/Model/모델명: ${model}`, '二次鋰電池組/충전배터리/Rechargeable Li-ion Polymer Battery', `標稱電壓/Nominal Voltage/정격전압: ${volt}`, `充電限制電壓/Limited Charge Voltage: ${limit}`, `額定電容量/Rated Capacity/정격용량: ${cap}`, `中國製造/MADE IN CHINA/중국제조   ${size}`, ...more].forEach((t, i) => T(t, X, Y + 4.6 + i * step, 1.32, c, L));
  let y = Y + 4.6 + (6 + more.length) * step + 0.9; dash(y);
  // Keurmerken
  const s = X + W * 0.48, r = X + W * 0.7, u = X + W * 0.82, up = { weight: 500, align: 'left' };
  y += 1.6; ICON.kc(k, X, y, 4.4, c); T('KC Certification number:', X + 4.5, y + 0.9, 1.15, c, { ...up, max: 15.6 }); T('XXXXXXX-XXXXX', X + 4.5, y + 3.8, 1.2, c, { ...up, max: 12 }); ICON.four(k, s, y, 4, c); ICON.ring(k, r - 2, y, 4, c); T('廢電池請回收', s + 1.9, y + 5.1, 1.2, c, { weight: 600, max: 8 }); T('R39121', r, y + 5.1, 1.3, c, { weight: 500 });
  if (ul) { T('c UL us', X + W * 0.9, y + 2.2, 3, c, { weight: 800, max: 8.6 }); T('MH45584', X + W * 0.9, y + 5.1, 1.3, c, { weight: 500 }); }
  y += 7; ICON.bin(k, X, y, 13, c); ICON.ce(k, X + 14.4, y + 1, 5, c); ICON.pse(k, X + 13.8, y + 8.2, 4.8, c); T('NOTHING', X + 19.4, y + 9.4, 1.6, c, { ...up, max: 9 }); T('TECH JP', X + 19.4, y + 11.6, 1.6, c, { ...up, max: 9 }); ICON.loop(k, u - 4.4, y + 0.6, 8.8, c); T('Li-ion 00', u, y + 11.6, 3, c, { weight: 700, max: 13.4 });
  y += 14.2; dash(y); y += 2.8; warn(k, X + 2.4, y, W * 0.17, c);
  y += 3.8; if (!only) RISK.forEach((t, i) => T(t, X, y + i * step, i > 3 ? 1.34 : 1.2, c, { ...L, weight: 500, max: W * [0.93, 0.88, 0.9, 0.82, 0.93, 0.9, 0.65][i] }));
  if (qr) px.qr(...qr, 'rgba(34,34,38,.95)', 47, 21); if (day) ['MANUFACTURED', `DATE:${date}`, 'S/N:000000XXX', '0000000'].forEach((t, i) => T(t, day[0], day[1] + i * 1.36, 1.3, 'rgba(34,34,38,.95)', { align: 'left', weight: 700, max: [14.6, 18.4, 15.8, 8.4][i] }));
};

/** Ronde vorm voor een schijfje. */
export const round = (x, y, r, n = 20) => Array.from({ length: n }, (_, i) => [x + Math.cos((i * 2 * Math.PI) / n) * r, y + Math.sin((i * 2 * Math.PI) / n) * r]);
export const washer = (x, y, r = 2.35, col) => ['washer', round(x, y, r), { at: [x, y, r], col, r: 0 }];
/** Oorspeaker of kleine luidspreker: zwart huis, stalen rand met twee sleuven en een plaat in het midden [x0, x1]. */
export const ear = ([x0, y0, x1, y1], [a, b], { tone = 'tin', qr = 3.6 } = {}) => [
  ['plastic', [x0, y0, x1, y1], { z: ['floor', 1.3], col: '#131416' }], ['plate', [x0 + 0.5, y0 + 1, x1 - 0.5, y1 - 1], { tone: 'silver', z: [1.3, 1.5], r: 1 }],
  ['lid', [x0 + 1, y0 + 1.8, a - 0.3, y1 - 1.8], { z: [1.5, 1.52], col: '#0c0d0e', r: 0.8 }], ['lid', [b + 0.3, y0 + 1.8, x1 - 1, y1 - 1.8], { z: [1.5, 1.52], col: '#0c0d0e', r: 0.8 }],
  ['plate', [a, y0 + 0.1, b, y1 - 0.1], { tone, z: [1.5, 1.9], qr: [(a + b) / 2 - qr / 2, (y0 + y1) / 2 - qr / 2, qr] }],
];
/** Zwarte plakstrook over de rechterkant van de cel: twee keer 'tear loose' en in het midden de treklip. (dx, dy) schuift hem op. */
export const liner = (k, dx = 0, dy = 0) => {
  const { p, path, D, O, T } = k, m = (list) => list.map(([x, y]) => [x + dx, y + dy]), w = '#f1efe9', C = (x, y, n) => { D(x + dx, y + dy, 2, w); dots(k, n, x + dx - 0.85, y + dy - 1.3, 2.6, '#1b1c1e'); };
  p.fill(shape(m([[72, 64.6], [68, 64.8], [64.8, 66.6], [63.6, 70], [63.6, 83.4], [62.4, 86.4], [58.6, 88.6], [55, 91.4], [53.7, 96], [53.2, 104], [52.8, 109], [53.6, 113.4], [56.4, 116.6], [60.4, 118.2], [63.4, 119.4], [64.5, 122], [64.8, 131], [66.4, 135.4], [69.4, 137.2], [72, 137.2]]), 1.2), '#17181a');
  for (const [a, b, c, d] of [[65, 74, 69, 86], [58, 91, 66, 88.4], [54.6, 98, 54, 108], [58, 114.6, 66, 117], [67, 121, 67.4, 130]]) path(m([[a, b], [(a + c) / 2 + 0.7, (b + d) / 2], [c, d]]), 'rgba(255,255,255,.1)', 0.6);
  const lip = shape(m([[72, 93.2], [59.6, 93.4], [56.4, 95], [55.2, 98.4], [55.2, 106], [56.6, 109.4], [59.6, 111.2], [72, 111.4]]), 0.8); p.fill(lip, '#222326'); p.clip(lip, () => { for (let i = 0; i < 40; i++) path(m([[52 + i, 92], [44 + i, 112]]), 'rgba(255,255,255,.035)', 0.16); }); path(m([[72, 93.3], [60, 93.4]]), w, 0.5); path(m([[55.2, 99], [55.2, 106], [56.6, 109.4], [59.6, 111.2], [72, 111.4]]), w, 0.6);
  p.fill(m([[57.6, 112.4], [72, 112.4], [71, 113.6], [70.2, 113.8], [69.4, 112.8], [67.4, 112.8], [66.6, 114], [65.6, 114], [65, 112.8], [63.4, 112.8], [62.4, 114.4], [61, 114], [60.4, 113]]), w);
  const t = 'rgba(236,236,232,.85)'; dots(k, 'TEAR', 65.2 + dx, 73.2 + dy, 1.6, t); dots(k, 'LOOSE', 64.6 + dx, 75.8 + dy, 1.6, t); dots(k, 'PULL UP', 57 + dx, 96 + dy, 1.34, t); dots(k, 'TEAR', 66.2 + dx, 124.6 + dy, 1.6, t); dots(k, 'LOOSE', 65.6 + dx, 127.3 + dy, 1.6, t); C(67.7, 68.9, '1'); C(68, 96.7, '2'); C(69.1, 132.7, '1');
  path(m([[60.4, 105.4], [65.4, 104], [70.2, 107], [65, 108.6], [60.4, 105.4]]), t, 0.18); path(m([[60.4, 105.9], [65, 109.1], [70.2, 107.5]]), t, 0.14); path(m([[62.6, 103], [62.6, 105.4]]), t, 0.12); for (const [n, x, y] of [['2', 62.6, 102], ['1', 57.6, 107.9]]) { O(x + dx, y + dy, 0.9, t, 0.14); T(n, x + dx, y + dy, 1.2, t, { weight: 600 }); }
};
/** Rijtje stalen veercontacten op de print, elk [x, y] met een breedte en hoogte. */
export const springs = (list, w = 1.5, h = 1.2) => list.map(([x, y, a = w, b = h]) => ['plate', [x - a / 2, y - b / 2, x + a / 2, y + b / 2], { tone: 'silver', z: [0.4, 1.2], r: 0.15 }]);

/** Een Nothing Phone. Zelfde opbouw als `oppo()`, met een zwarte binnenbak van kunststof en een cel in een lichte zak. */
export const nothing = (d) => ({
  ...oppo({ rim: '#1a1b1d', pcb: ['#1b1c1f', 'rgba(120,128,140,.14)', 'rgba(0,0,0,.5)'], wellCol: '#101113', ...d, battery: { tape: 0.01, foot: 0.01, white: true, ...d.battery }, parts: [...(d.tabs ?? []).map(([s, mark, o]) => ['tab', s, { mark, ...o }]), ...d.parts] }), glass: d.glass ?? undefined });
