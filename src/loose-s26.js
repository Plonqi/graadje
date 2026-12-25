/*
 * Wat er van de Galaxy S26 loskomt in de reparatiemodus, en de tekeningen die je alleen dan ziet:
 * de binnenkant van de achterkant, de draadloze oplader, de hele luidsprekerkap en de lege telefoon.
 *
 * Van de gewone S26 zijn daar geen foto's van gevonden. De achterkant, de oplader en de luidsprekerkap zijn nagetekend van de
 * Galaxy S25 (iFixit), passend gemaakt op de gaatjes van de S26. De lege telefoon komt van de batterijbak van de S25 en van
 * de S26 Ultra in Samsungs handleiding. De maten daarvan zijn dus bij benadering.
 */
import { shape, box, eightSided } from './inside-s26-kit.js';

/** Stekkers op de moederprint, onder de twee bovenste doppen van de kabels. */
const PLUGS = [[26.2, 48.1, 36.2, 50.1], [44.4, 48.1, 54.6, 50.1]];

/* ---------- Achterkant ---------- */

const PANE = box(1.35, 1.35, 70.35, 148.25, 9);
function pane({ p, g, D, O, code, T }) {
  p.fill(PANE, '#b9bcc0'); p.line(PANE, '#8d9094', 0.5); // lijmrand
  const sheet = shape([[3.1, 3.1, 7], [30, 2.9], [68.6, 3, 7], [68.7, 60], [68.2, 61], [68.7, 62], [68.7, 146.6, 7], [40, 146.5], [36, 145.3], [31, 146.6], [3, 146.6, 7], [3, 96], [3.5, 95], [3, 94]], 2);
  p.fill(sheet, p.grad(3, 3, 69, 147, [[0, '#454648'], [0.5, '#3b3c3e'], [1, '#434446']])); p.line(sheet, 'rgba(0,0,0,.5)', 0.24);
  const ring = shape([[4.4, 8], [9, 4.6], [18.6, 4.6], [22.6, 8], [22.8, 52], [18.6, 55.6], [9, 55.6], [4.4, 52]], 2.4); p.fill(ring, '#2b2c2e'); p.line(ring, 'rgba(255,255,255,.1)', 0.2);
  for (const [x, y, r] of [[13.9, 13.9, 5.4], [14, 29.8, 6], [13.7, 46.1, 5.4]]) { D(x, y, r, '#17181a'); O(x, y, r - 0.5, '#8f9296', 0.8); D(x, y, r - 1.7, '#d3d8dc'); D(x, y, r - 2, '#aeb6bd'); O(x, y, r - 2, 'rgba(255,255,255,.7)', 0.2); }
  D(29.6, 21.9, 1.9, '#e9eaea'); D(27.8, 14.4, 1.3, '#1a1b1d');
  // Van binnenuit bekeken staat de tekst andersom op onze tekening
  const flip = (x, draw) => { g.save(); g.translate(2 * x, 0); g.scale(-1, 1); draw(); g.restore(); };
  flip(14.6, () => { code(11.6, 70, 6, 'rgba(225,227,230,.62)', 12, 18); code(11.4, 98, 7.4, 'rgba(225,227,230,.62)', 77, 22); T('PA2', 15, 96.6, 1.5, 'rgba(225,227,230,.7)'); T('CBL50011', 15, 107, 1.5, 'rgba(225,227,230,.7)'); });
  p.fill(box(59.6, 118, 64.6, 123.4, 0.3), '#eceded'); flip(62.1, () => code(60.3, 118.8, 3.7, '#1b1c1e', 31, 12));
}

/* ---------- Draadloze oplader ---------- */

const COIL = shape([[36.6, 20.2], [57.6, 20.2], [57.8, 22.6], [60, 23.6], [61.8, 26], [62.2, 46], [63.6, 48.4], [65.4, 50.5], [65.6, 84], [64.6, 90], [61, 97], [58.6, 104], [57.8, 110], [57.8, 128.4], [6, 128.4], [5.4, 126], [5.2, 59], [6.4, 55.4], [10, 53.4], [17.5, 52.2], [21.6, 51.4], [30.6, 50.8], [30.8, 47.6], [29.6, 46.2], [29.8, 42.4], [31.6, 40.6], [31.8, 32], [31.4, 29.6], [34.4, 26.4]], 0.8);
const ARMS = {
  left: shape([[23.2, 25.2], [24, 24.6], [31, 24.6], [33.4, 22.2], [36.8, 22], [36.8, 24.4], [34.2, 25], [31.8, 27.6], [31.8, 29.6], [33.2, 30.6], [33.2, 39.4], [30.8, 39.6], [30, 41], [28.6, 40.6], [28.6, 30], [27.2, 28], [23.6, 27.8]], 0.5),
  tab: shape([[21.4, 38.9], [24, 38.9], [24.6, 42], [26.4, 43.6], [32.4, 43.4], [33, 44.2], [31.6, 48.6], [29.6, 50.6], [26.4, 50.4], [24.7, 48.4], [24.4, 51.2], [21, 51.2], [20.9, 48.2], [22.4, 47.2], [22.6, 43], [21.4, 42]], 0.5),
  right: shape([[59, 19.3], [62.6, 19.3], [62.9, 22.6], [62.9, 38], [64.4, 41], [67.9, 41.2], [67.9, 45], [65.4, 45.4], [65.2, 50], [63.2, 50.6], [61.4, 47], [60.6, 30], [59, 23]], 0.5),
  mid: box(38.2, 48.2, 42.6, 53, 0.7),
};
function coil({ p, g, path }) {
  p.fill(COIL, p.grad(5, 20, 66, 128, [[0, '#3c3c3d'], [0.3, '#323233'], [0.7, '#383839'], [1, '#2f2f30']]));
  p.clip(COIL, () => {
    for (const [y, a] of [[29, 0.5], [53.2, 0.65], [125.4, 0.4]]) { path([[4, y], [68, y]], `rgba(0,0,0,${a})`, 0.18); path([[4, y + 0.18], [68, y + 0.18]], 'rgba(255,255,255,.09)', 0.14); }
    // De koperen spoel zit onder de folie: je ziet alleen de bolling
    for (const [r, w, c] of [[22.6, 1.1, 'rgba(255,255,255,.045)'], [21.7, 0.5, 'rgba(0,0,0,.16)'], [11.2, 0.7, 'rgba(255,255,255,.04)'], [10.6, 0.4, 'rgba(0,0,0,.14)']]) { g.beginPath(); g.arc(35.4, 84, r, 0, 7); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }
    path([[52, 128], [52.4, 108], [58, 92], [60, 82], [60, 54]], 'rgba(255,255,255,.04)', 0.5); path([[52.4, 128], [52.8, 108], [58.4, 92], [60.4, 82], [60.4, 54]], 'rgba(0,0,0,.2)', 0.3);
  });
  p.line(COIL, 'rgba(255,255,255,.12)', 0.3);
  const gold = box(48.2, 46.7, 53.4, 49.1, 0.5); p.fill(gold, '#c79a3f'); p.line(gold, 'rgba(255,236,180,.7)', 0.2); path([[49.2, 47.9], [52.4, 47.9]], 'rgba(120,84,20,.5)', 0.3);
}
function arms(k) {
  const { p, T, path } = k;
  for (const s of Object.values(ARMS)) { k.steel(s, '#b9b9ba'); p.brush(s, 20, 68, 0.06, 7); }
  T('PA2', 28.6, 46.6, 1.7, 'rgba(70,70,74,.75)', { weight: 500 }); path([[38.7, 49], [42.1, 49]], 'rgba(255,255,255,.8)', 0.3); path([[38.7, 49.4], [42.1, 49.4]], 'rgba(40,40,44,.4)', 0.16); path([[29.6, 30.6], [29.6, 39.4]], 'rgba(40,40,44,.35)', 0.2);
}

/* ---------- Luidsprekerkap, het deel dat in het gewone beeld weg is ---------- */

const CAP = shape([[27.2, 129.3], [43.4, 129.1], [43.8, 128.6], [64.4, 128.6], [67.2, 130], [67.6, 133], [67.4, 139], [65.8, 142.6], [63.2, 144.2], [58.8, 144.4], [58.2, 145.2], [31.6, 145.2], [29.8, 146.4], [27.2, 146.4]], 0.6);
const SCREWS = [[44.7, 135.3], [66, 130.8], [65.4, 139.8], [28.9, 144.5]];
function cap(k) {
  const { p, B, D, O, T, code } = k; k.dark(CAP, '#202024');
  const metal = shape([[27.1, 131.6], [30.6, 131.6], [30.6, 130.1], [42, 130.1], [42, 131.8], [57.6, 131.6], [57.6, 133.6], [48, 133.8], [47.4, 134.8], [47.2, 137.2], [42.4, 137.2], [42, 134], [40.6, 132.4], [32.4, 132.4], [32.2, 134.8], [27.1, 134.8]], 0.4); k.steel(metal, '#b4b4b5'); p.brush(metal, 27, 58, 0.05, 6);
  k.groove([[58.4, 131.2], [58.4, 136.4], [64, 136.6]]); k.groove([[33, 136.2], [33, 142.4], [44, 142.8], [44, 138.6]]); k.groove([[47.8, 137.4], [58, 137.4]]);
  const text = box(48.8, 138.8, 57.4, 142.2, 0.3); p.fill(text, '#17171a'); T('>PC+GF30<', 53.1, 139.8, 1.1, 'rgba(255,255,255,.2)'); T('S942 LOWER', 53.1, 141.2, 0.95, 'rgba(255,255,255,.2)');
  code(59.9, 131.6, 3.9, 'rgba(214,212,206,.8)', 58, 16); T('A5A17 AV1', 61.8, 136.8, 0.9, '#c9c7c1');
  B(45.2, 138.9, 47, 142.3, '#a87f35', 0.25); B(45.6, 139.4, 46.6, 141.8, '#e3bd6c', 0.2); D(46.1, 140.7, 0.24, '#33230a'); B(35.6, 140.6, 39.4, 141.4, '#0c0c0e', 0.2); B(35.9, 140.9, 39.1, 141.1, '#8d7f69');
  for (const [x, y] of SCREWS) { O(x, y, 1.6, 'rgba(0,0,0,.65)', 0.4); O(x, y, 0.8, '#b9babc', 0.4); D(x, y, 0.6, '#09090b'); }
}

/* ---------- De lege telefoon ---------- */

/** De bak waar de batterij in lag: donker metaal met de koelplaat van de processor erin, die van boven tot over de helft doorloopt. */
function well({ p, g, path }) {
  const all = box(4.9, 55.9, 67.7, 127.7, 1.2);
  p.fill(all, p.grad(5, 56, 68, 128, [[0, '#2b2d34'], [0.5, '#24262c'], [1, '#2a2c33']]));
  p.clip(all, () => {
    for (let x = 9, i = 0; x < 65; x += 2.9, i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.028)' : 'rgba(0,0,0,.09)'; g.fillRect(x, 62, 1.5, 61); } // sporen van de lijm
    const edge = shape([[7, 59.4], [8.6, 57.6], [64, 57.6], [65.6, 59.4], [65.6, 124.2], [64, 126], [8.6, 126], [7, 124.2]], 0.9); p.line(edge, 'rgba(0,0,0,.6)', 0.5); p.line(edge.map(([x, y]) => [x + 0.2, y + 0.2]), 'rgba(255,255,255,.12)', 0.16);
    // Koelplaat: dof metaal met kleine putjes en een glanzende groef langs de rand
    const plate = shape([[21.6, 55], [54.8, 55], [56, 61], [56, 104], [56.8, 106.4], [18, 106.4], [18.6, 104], [18.6, 66], [21.6, 60.6]], 1.2);
    p.line(plate, 'rgba(0,0,0,.5)', 0.9); p.fill(plate, p.grad(18, 56, 56, 106, [[0, '#4d4a44'], [0.45, '#5c5850'], [1, '#48453f']])); p.brush(plate, 18, 57, 0.05, 12); p.line(plate, 'rgba(214,206,190,.3)', 0.16);
    p.clip(plate, () => { for (let y = 57.4, r = 0; y < 103.6; y += 1.1, r++) for (let x = 22 + (r % 2) * 0.65; x < 52.6; x += 1.3) { g.fillStyle = 'rgba(0,0,0,.13)'; g.beginPath(); g.arc(x, y, 0.32, 0, 7); g.fill(); g.fillStyle = 'rgba(255,246,226,.07)'; g.beginPath(); g.arc(x + 0.12, y + 0.16, 0.24, 0, 7); g.fill(); } });
    const rim = shape([[23, 50], [23, 60.6], [20.4, 65.6], [20.4, 104.4], [53.8, 104.4], [53.8, 61], [54, 50]], 1.4); p.line(rim, 'rgba(0,0,0,.4)', 0.8); p.line(rim, '#b9b1a0', 0.3); p.line(rim, 'rgba(255,252,240,.55)', 0.1);
    for (let x = 21; x < 54; x += 0.9) path([[x, 105.1], [x, 105.7]], 'rgba(230,222,204,.35)', 0.1);
    const shade = (x0, y0, x1, y1, X, Y, w, h) => { g.fillStyle = p.grad(x0, y0, x1, y1, [[0, 'rgba(0,0,0,.6)'], [1, 'rgba(0,0,0,0)']]); g.fillRect(X, Y, w, h); }; // de wanden werpen schaduw in de bak
    shade(0, 55.9, 0, 59.4, 4, 55.9, 65, 3.5); shade(4.9, 0, 7.4, 0, 4.9, 55, 2.5, 74); shade(67.7, 0, 66.2, 0, 66.2, 55, 1.5, 74); shade(0, 127.7, 0, 126.4, 4, 126.4, 65, 1.3);
  });
}

/** Alles eruit: het frame met de koelplaat, de schuimrandjes van de camera's en de bussen van de schroefjes. */
function bare(k, rim) {
  const { p, g, D, O, B, path } = k; rim(k);
  /** Een verdieping: donkerder, met een lichte rand rechtsonder en schaduw linksboven. */
  const pit = (s, col = '#131316') => { p.fill(s, col); p.line(s, 'rgba(0,0,0,.7)', 0.4); p.line(s.map(([x, y]) => [x + 0.22, y + 0.24]), 'rgba(255,255,255,.13)', 0.18); };
  const foam = (s, w = 1.1) => { p.line(s, '#6f7c96', w); p.line(s, 'rgba(255,255,255,.12)', w * 0.25); };
  // Koelplaat onder de printplaat, met grijze kussentjes en een veeg warmtepasta
  const plate = shape([[24.6, 29], [35.6, 27.4], [38, 24], [62, 24.4], [63.4, 30], [63.6, 45], [62, 52.6], [25.4, 52.6]], 1.2);
  p.line(plate, 'rgba(0,0,0,.55)', 0.8); p.fill(plate, p.grad(24, 24, 64, 53, [[0, '#4a4741'], [0.5, '#57534b'], [1, '#45423c']])); p.brush(plate, 24, 64, 0.05, 15); p.line(plate, 'rgba(214,206,190,.3)', 0.16);
  const pad = (x0, y0, x1, y1, c = '#83868a') => { const s = box(x0, y0, x1, y1, 0.5); p.fill(s, c); p.line(s, 'rgba(255,255,255,.22)', 0.2); for (let i = 0; i < 60; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.09)'; g.fillRect(x0 + ((i * 7.13) % 1) * (x1 - x0), y0 + ((i * 3.77) % 1) * (y1 - y0), 0.4, 0.3); } };
  pad(27.4, 37.4, 36, 45.6); pad(27.2, 29.8, 34.6, 34.6, '#777a7e'); pad(55, 28.4, 61.2, 35.6, '#7d8084');
  const gel = shape([[38.6, 36.4], [42, 34.6], [47, 35.4], [51.4, 34.4], [54.6, 36.8], [53.8, 40.6], [55.2, 44.2], [51, 46.8], [46.6, 45.6], [41.6, 47], [38, 44.4], [39.4, 40.6]], 2.2); p.fill(gel, '#b9bbbd'); p.line(gel, 'rgba(255,255,255,.55)', 0.24);
  p.clip(gel, () => { for (let i = 0; i < 34; i++) { const x = 38 + ((i * 6.71) % 17), y = 34.6 + ((i * 4.37) % 12); path([[x, y], [x + 1.5, y + 0.7], [x + 2.4, y + 0.3]], i % 2 ? 'rgba(255,255,255,.35)' : 'rgba(70,72,76,.3)', 0.24); } });
  // Bakjes van de drie camera's, met schuim waar ze tegenaan drukken
  const wide = shape([[6.4, 9], [9.4, 7], [18.4, 7], [21.4, 9.8], [21.4, 17.4], [18.6, 20.2], [9.2, 20.2], [6.4, 17.4]], 1); pit(wide); foam(eightSided(8.6, 8.8, 19.2, 18.8, 2.6)); D(13.9, 13.9, 2.4, '#0b0b0d');
  pit(box(6.2, 22, 22, 37.6, 1.2)); foam(box(8, 23.8, 20.1, 35.8, 1.4), 1.3); pad(10.4, 26.2, 17.8, 33.4, '#5a5d62');
  pit(box(6.2, 40.2, 20, 52.6, 1.2)); foam(box(7.8, 41.8, 18.4, 51, 1.2)); pad(9.8, 43.6, 16.4, 49.2, '#5a5d62');
  // Bovenin: het oortje, de camera voorop en de plek van de kap
  pit(box(26, 5.4, 32.4, 9.4, 1.4), '#0c0c0e'); pit(box(44, 8.4, 62.6, 17.6, 1.2)); const mesh = box(46, 10, 56.4, 13, 1.2); p.fill(mesh, '#3a3b3f'); p.clip(mesh, () => { for (let x = 46.4; x < 56.4; x += 0.7) for (let y = 10.4; y < 13; y += 0.7) D(x, y, 0.2, '#0c0c0e'); }); p.line(mesh, 'rgba(255,255,255,.2)', 0.16);
  D(36.6, 7.4, 2.9, '#0c0c0f'); O(36.6, 7.4, 2.5, '#6a6b70', 0.5); D(36.6, 7.4, 1.6, '#1a2138'); D(36, 6.8, 0.42, 'rgba(190,215,255,.8)');
  k.groove([[23, 12], [23, 27.4], [36, 26]]); k.groove([[40.4, 20.6], [62.6, 20.6], [65, 23]]);
  well(k);
  // Onderin: de luidsprekerkamer, de trilmotor en het gat van de usb-poort
  pit(shape([[5.4, 131.4], [23, 131], [25.6, 134], [25.8, 144.6], [13, 145], [8, 144], [5.4, 139]], 1.2), '#101013'); pit(box(27.6, 128.8, 42.8, 136.9, 0.9)); foam(box(29.4, 130.4, 41, 135.4, 0.8), 0.8);
  pit(shape([[44, 129.6], [62, 129.6], [66.4, 133.4], [66.2, 138], [62.6, 142.4], [46, 143], [44, 141]], 1)); pit(box(31.8, 140.9, 41.4, 146.2, 0.8), '#08080a'); p.line(box(32.6, 141.6, 40.6, 146, 0.8), '#8d8f94', 0.3); pad(48, 134.6, 58, 139.6, '#4c4f54');
  // Bussen waar de schroefjes in draaien
  for (const [x, y] of [[16.8, 5.4], [42.5, 4.9], [63.7, 6.5], [31.7, 15.8], [40.6, 15], [5.7, 19.3], [6.4, 39.7], [60.9, 20.8], [25.5, 25.6], [40.4, 50.8], [22.5, 49.5], [22.6, 40.5], [44.7, 135.3], [29.9, 138.6], [43, 138.6], [66, 130.8], [65.4, 139.8], [28.9, 144.5], [8.2, 144], [25.6, 130.2]]) { D(x, y, 1.35, '#1b1b1f'); O(x, y, 0.95, '#b0a07c', 0.5); D(x, y, 0.68, '#060607'); O(x - 0.05, y - 0.05, 1.12, 'rgba(255,246,220,.35)', 0.1); }
  B(24, 53.4, 60, 55, 'rgba(0,0,0,.35)', 0.4);
}

/** S: de vormen van het binnenwerk; cell: de opdruk van de batterij; rim: tekent de rand van het frame. */
export const looseS26 = (S, cell, rim) => ({
  zones: { top: 'board', bot: 'sub', tubes: 'cameras' }, frame: (k) => bare(k, rim),
  parts: {
    back: { name: 'Achterkant', flip: true, more: [{ pieces: [[PANE, 3.1, 3.24]], paint: pane, rough: 0.55 }] },
    coil: { name: 'Draadloze oplader', needs: ['back'], screws: [[8, 2.72], [7, 2.72], [15, 2.72], [14, 2.72], [13, 2.72], [12, 2.72]], more: [{ pieces: [[COIL, 2.5, 2.6]], paint: coil, metal: 0.15, rough: 0.62 }, { pieces: Object.values(ARMS).map((s) => [s, 2.5, 2.72, 0.06]), paint: arms, metal: 0.6, rough: 0.38 }] },
    speaker: { name: 'Luidspreker', needs: ['coil'], screws: [23, [16, 2.5], [19, 2.5], [20, 2.5], [21, 2.5], 22], holes: [22, 23], more: [{ pieces: [[CAP, 2.32, 2.5]], paint: cap, metal: 0.2, rough: 0.5 }] },
    plug: { name: 'Batterijstekker', needs: ['coil'] },
    cap: { name: 'Bovenkap', needs: ['coil'], screws: [0, 1, 2, 3, 4], holes: [0, 1, 2, 3, 4, 7, 8, 9] },
    cables: { name: 'Lintkabels', needs: ['coil', 'speaker'] },
    battery: { name: 'Batterij', needs: ['cables', 'plug'], face: (k) => k.battery(S.battery, { ...cell, bare: true }) },
    board: { name: 'Printplaat', needs: ['cap', 'cables', 'plug'], screws: [5, 6], holes: [13], more: [{ pieces: PLUGS.map((q) => [box(...q, 0.12), 0.35, 0.9]), paint: (k) => PLUGS.forEach((q) => k.socket(...q)), metal: 0.3, rough: 0.5 }] },
    cameras: { name: 'Camera’s', needs: ['board'], holes: [5, 6, 14, 15] },
    sub: { name: 'Laadprint', needs: ['speaker', 'cables'], screws: [17, 18], holes: [16, 17, 18, 19, 20, 21] },
    motor: { name: 'Trilmotor', needs: ['speaker'] },
  },
});
