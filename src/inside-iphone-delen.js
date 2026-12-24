/* Bouwstenen die in bijna elke iPhone terugkomen: de laadpoort, de luidspreker en de Taptic Engine. */

/** Usb-c- of Lightning-poort met zijn beugel: midden cx, bovenkant y, onderkant y1. */
export const usb = (cx, y, y1, { kleur = '#e4e2da', b = 5.4, donker, rib } = {}) => [
  ['staal', [cx - b - 4, y + 1, cx + b + 4, y1 - 1, 0.8], { z: 1.35, kleur: '#aeaba2' }],
  ['staal', [cx - b - 0.4, y, cx + b + 0.4, y + 2.4, 0.4], { z: 1.95, kleur: donker ?? '#cfccc3', op: (q, k) => { k.B(cx - b + 0.6, y + 0.35, cx + b - 0.6, y + 0.75, 'rgba(40,36,28,.55)', 0.1); for (let i = 0; i < 12; i++) k.B(cx - b + 1.2 + i * 0.75, y + 0.35, cx - b + 1.45 + i * 0.75, y + 0.75, '#d9b468'); } }],
  ['poort', [cx - b, y + 1.8, cx + b, y1, 0.7], { z: 1.9, kleur: donker ?? kleur, rib }],
  ...[-1, 1].flatMap((s) => [
    ['staal', [cx + s * (b + 2.1) - 1.6, y - 0.5, cx + s * (b + 2.1) + 1.6, y + 2.7, 1.1], { z: 1.8 }], ['staal', [cx + s * (b + 2.3) - 1.5, y1 - 2.7, cx + s * (b + 2.3) + 1.5, y1 + 0.3, 1], { z: 1.7 }],
    ['staal', [cx + s * (b + 1.9) - 1.7, y + 3.2, cx + s * (b + 1.9) + 1.7, y + 4.8, 0.4], { z: 1.75, kleur: '#b7b4ab', op: (q, k) => { k.B(cx + s * (b + 1.9) - 1.7, y + 3.45, cx + s * (b + 1.9) + 1.7, y + 3.75, 'rgba(255,255,255,.7)'); k.B(cx + s * (b + 1.9) - 1.4, y + 2.75, cx + s * (b + 1.9) + 1.4, y + 3.15, '#c98f3c'); } }],
  ]),
];
export const usbSchroef = (cx, y, y1, b = 5.4) => [-1, 1].flatMap((s) => [[cx + s * (b + 2.1), y + 1.1, 2], [cx + s * (b + 2.3), y1 - 1.2, 1.9]]);

/** Luidspreker: zwart huis met een stalen plaat. vorm = omtrek van het huis, plaat = [x0, y0, x1, y1, hap] */
export const luid = (vorm, [x0, y0, x1, y1, hap = 1.4], gaten = [], gy = 0, { kleur = '#deddd5', huis } = {}) => [
  ['plastic', vorm, { r: 0.8, z: 1.9, kleur: huis, op: (q) => { q.naad([[x0 - 3, y1 + 0.2], [x0 + (x1 - x0) * 0.4, y1 + 0.2 - hap + 1], [x1 + 1, y1 + 0.7]]); for (const x of gaten) q.gat(x, gy, 0.24, '#d8d6cf'); } }],
  ['staal', hap < 0 ? [[x0, y0], [x1, y0], [x1, y1], [x0 + 4.4, y1], [x0 + 3, y1 + hap], [x0, y1 + hap]] : [[x0, y0], [x1, y0], [x1, y1], [x0 + (x1 - x0) * 0.58, y1], [x0 + (x1 - x0) * 0.42, y1 - hap], [x0, y1 - hap]], { r: 1.6, z: 2.05, kleur }],
];

/** Taptic Engine met de beugel erboven. */
export const trilmotor = (x0, y0, x1, y1, o = {}) => [
  ...(o.los ? [] : [['staal', [[x0 + 1.4, y0 - 3.7], [x1 + 1, y0 - 3.7], [x1 + 1.6, y0 - 2.3], [x1 + 0.8, y0 - 0.5], [x0 + 0.4, y0 - 0.3], [x0 + 0.6, y0 - 1.7]], { r: 0.7, z: 1.75, rib: [[x0 + 4.2, y0 - 3.5, x1 - 3, y0 - 0.9, 0.3]] }], ['veer', [x1 - 2.5, y0 - 3.5, x1 - 1.4, y0 - 0.1, 0.2], { z: 1.9 }]]),
  ['motor', [x0, y0, x1, y1, 0.8], o],
];
export const trilSchroef = (x0, y0, x1) => [[x0 + 2.5, y0 - 2.2, 1.9], [x1 - 0.1, y0 - 2.2, 1.9]];
/** Buisje van een antennekabel in de hoek. */
export const krul = (x, y) => [['staal', [[x, y + 6], [x, y + 3.6], [x + 0.9, y + 2.8], [x + 3.2, y + 2.6], [x + 4, y + 1.6], [x + 3.6, y + 0.4], [x + 2.2, y + 0.3], [x + 1.6, y + 1.4]], { lint: 0.95, z: 1.9, kleur: '#e2e0d8' }], ['staal', [x - 1.3, y + 5, x + 1.3, y + 7.6, 1.1], { z: 1.7 }]];

/* ---------- Voor de Pro's die van voren opengaan ---------- */

/** Liggende stekker met gouden pennetjes. */
export const liggend = (x0, y0, x1, y1) => ['stek', [x0, y0, x1, y1, 0.3], { z: 1, kleur: '#4a4136', goud: 1, op: (q, k) => { const n = Math.floor((x1 - x0 - 1) / 0.55); for (let i = 0; i < n; i++) { const x = x0 + 0.7 + i * ((x1 - x0 - 1.4) / (n - 1)); k.B(x - 0.13, y0 + 0.25, x + 0.13, y0 + (y1 - y0) * 0.42, '#efd28d'); k.B(x - 0.13, y1 - (y1 - y0) * 0.42, x + 0.13, y1 - 0.25, '#efd28d'); } } }];
/** Oogje van een schroef: rond stalen plaatje. */
export const oog = (x, y, r = 1.5, z = 1.6, kleur = '#e6e3dc') => ['staal', [x - r, y - r, x + r, y + r, r * 0.9], { z, kleur }];
/** Moer op het moederbord. */
export const moer = (x, y, r = 1.4) => ['bout', [x, y, r], { goud: r > 1.6 ? 1 : 0, z: 1.5 }];
/** Rij gleuven in een metalen plaat. */
export const gleuven = (k, x0, x1, y0, y1, n, w = 0.42, col = 'rgba(30,28,26,.85)') => { for (let i = 0; i < n; i++) { const x = x0 + ((x1 - x0) * i) / (n - 1); k.B(x - w / 2, y0, x + w / 2, y1, col, 0.1); } };
/** Tekst TAPTIC ENGINE op één regel. */
export const taptic = (q, x, y, kleur = '#a5a29c', z = 1.55) => { q.tekst('TAPTIC', x - 0.35, y, z, { kleur, weight: 700, align: 'right' }); q.tekst('ENGINE', x + 0.35, y, z, { kleur, weight: 400, align: 'left' }); };
/** Contactveertje van goud in een lichte strip. */
export const contact = (q, k, x0, x1, y) => { k.B(x0, y - 0.45, x1, y + 0.45, 'rgba(60,54,44,.5)', 0.3); q.goud(x0 + 0.1, y - 0.35, x1 - 0.1, y + 0.35, 0.3); k.B(x0 + 0.5, y - 0.22, x1 - 0.5, y - 0.02, 'rgba(255,255,255,.85)', 0.1); };

/** Face ID en de selfiecamera, van voren. x, y = hoek linksboven; de lenzen liggen op x + 2.6, + 8.5 en + 16.1. */
export const faceId = (x, y, { kleur = '#d5d2ca', b = 20.6, donker = 0, m = 12.2 } = {}) => [
  ['staal', [x, y + 0.8, x + m, y + 7.8, 0.6], { z: 1.9, kleur }], ['staal', [x + m - 0.6, y, x + b, y + 8.6, 0.6], { z: 2, kleur }],
  ...(donker ? [['kap', [x + 0.5, y + 1.3, x + m - 1, y + 7.3, 0.4], { z: 1.98, kleur: '#2c2c2e' }]] : []),
  ['kap', [x + 0.7, y + 2.1, x + 6, y + 6.2, 0.5], { z: 2.05, kleur: '#232326', op: (q, k) => { k.B(x + 1.3, y + 2.6, x + 4.1, y + 5.6, '#77757c', 0.6); k.B(x + 1.5, y + 2.8, x + 3.9, y + 5.4, donker ? '#c08d35' : '#a9b2d2', 0.5); k.D(x + 2.7, y + 4.1, 0.55, donker ? '#f0cd78' : '#e8ecfa'); } }],
  ['kap', [x + 5.4, y + 1.1, x + 11.6, y + 7.1, 2.9], { z: 2.15, kleur: '#262629', op: (q, k) => { k.O(x + 8.5, y + 4.1, 2.5, 'rgba(255,255,255,.12)', 0.18); k.D(x + 8.5, y + 4.1, 1.5, '#0e0e10'); k.D(x + 8.5, y + 4.1, 0.85, '#d9c46a'); k.D(x + 8.35, y + 3.95, 0.45, '#fbf3c4'); } }],
  ['kap', [x + 13.2, y + 1, x + 19, y + 6.8, 2.85], { z: 2.3, kleur: '#1f2023', op: (q, k) => { k.O(x + 16.1, y + 3.9, 2.4, 'rgba(255,255,255,.14)', 0.2); k.D(x + 16.1, y + 3.9, 1.7, '#0a0b0e'); k.D(x + 16.1, y + 3.9, 1.15, '#16264d'); k.D(x + 15.7, y + 3.5, 0.42, 'rgba(140,170,240,.75)'); k.D(x + 18.6, y + 7.2, 0.4, '#1a1b1e'); } }],
];
/** Simkaartlezer of eSIM-afscherming links van de batterij. */
export const veertjes = (q, k, x, ys) => { for (const y of ys) { k.B(x - 0.9, y - 0.55, x + 0.9, y + 0.55, 'rgba(70,66,56,.55)', 0.4); k.B(x - 0.7, y - 0.35, x + 0.7, y + 0.35, '#f7f5ef', 0.3); } };
