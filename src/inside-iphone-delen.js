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
