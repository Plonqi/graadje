/*
 * Camera's, lampjes en losse delen op de rug van de Nothing Phones vanaf de (2). Maten in mm, van achteren gezien.
 */
import { bow, round, square } from './lights.js';
import { tools } from './backs-nothing.js';

export const NOTHING_DECKS = ({ eye, raise, circ, sheet, outline }) => {
  const WIDE = { well: 0.5, iris: 0.26, coat: 'blue', sheen: 0.05, wall: '#202126' }, MAIN = { well: 0.5, iris: 0.26, coat: 'blue', sheen: 0.05, wall: '#26272b' };
  return {
    nothing3(k, color) {
      const black = k.gloss('#101014');
      for (const [x, y, r] of [[10.55, 17.8, 6.65], [15.1, 38.8, 7.25], [37.75, 38.8, 7.25]]) k.shade(x, y, r);
      eye(k, 10.55, 17.8, 6.65, 0, 1.9, { box: [0.42, 0.62], iris: 0.42, coat: 'blue' }, black, 0.6); eye(k, 15.1, 38.8, 7.25, 0, 1.5, MAIN, black, 0.7); eye(k, 37.75, 38.8, 7.25, 0, 1.5, WIDE, black, 0.7);
      k.turn(circ(10.95, 72), 60.6, 15.5, [[[0, -0.02], [0.1, 0.12], [0.3, 0.14]]], k.gloss('#0b0b0d')); k.matrix(60.6, 15.5, 10.75, 0.14, 25, 18.9);
      k.lamp(37.8, 15.5, 1.55, 0.02, '#c9c5be', k.M.lampWhite); k.led(square(26.7, 46.1, 30.7, 50), { off: '#a51d28', color: '#ff2436', power: 0.5, glow: 0.25, at: 0.5, z: 0.05 });
    },
    nothing2(k, color) {
      const t = color.skin, black = k.gloss('#0c0d10'), o = { off: t.lamp }, X = 14.45, U = 8.25;
      for (const y of [14.7, 29.9]) { k.shade(14.6, y, 6.7); eye(k, 14.6, y, 6.7, 0, 1.75, { ...MAIN, well: 0.5, iris: 0.24 }, black, 0.9); }
      k.lamp(30.4, 23.7, 1.5, 0.05, '#e8d3a4', k.M.lampWhite); k.lamp(30.4, 27.2, 1.5, 0.05, '#e9e9ea', k.M.lampWhite);
      k.beam([[X - U, 25.3], [X - U, 14.5], ...bow(X, 14.5, U, 180, 360).slice(1)], 2.7, { ...o, round: false, zones: 1, at: [0, 0.1] }); k.beam([[X + U, 22.2], ...bow(X, 29.95, U, 0, 124)], 2.7, { ...o, round: false, zones: 1, at: [0.1, 0.2] });
      k.beam([[66.8, 9.4], [50.4, 28.1]], 2.4, { ...o, at: [0.2, 0.3] }); const c = (a, b, zones, at, meter) => k.beam(bow(38.1, 80.9, 40.4, a, b), 2.5, { ...o, zones, at, meter });
      c(259.4, 324.6, 16, [0.3, 0.6], true); c(215.6, 247.8, 1, [0.35, 0.45]); k.beam([[5.65, 61.4], [5.65, 81.5]], 2.4, { ...o, at: [0.45, 0.55] }); k.beam([[70.75, 81], [70.75, 96.5]], 2.4, { ...o, at: [0.6, 0.7] }); c(144, 79.2, 1, [0.6, 0.75]); c(35.8, 67.7, 1, [0.7, 0.8]);
      k.beam([[38.05, 149.5], [38.05, 130.4]], 2.4, { ...o, zones: 8, at: [0.85, 1] }); k.beam([[38.05, 151.4], [38.05, 155.5]], 2.3, { ...o, at: [0.9, 1] });
    },
    nothing2a(k, color) {
      const t = color.skin, body = k.outside({ color: t.bump, metalness: 0.08, roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.08 }, 1, true), black = k.gloss('#0d0e11');
      k.turn(outline(39.4, 23, 11.5, 2.2, 36), 38.2, 35.7, [[[0, -0.05], [0.15, 0.5], [0.7, 1.05], [1.7, 1.5], [3, 1.66]]], body, { cap: [3, 1.66], w: 39.4, h: 23 });
      eye(k, 29.6, 35.6, 6.75, 1.6, 1.1, { ...MAIN, well: 0.54 }, black, 0.9); eye(k, 46.6, 35.6, 6.75, 1.6, 1.1, { ...WIDE, well: 0.44, iris: 0.2 }, black, 0.9);
      k.lamp(56.5, 22.8, 1.4, 0.04, '#b9b2a6'); const o = { off: t.lamp };
      k.beam(bow(38.2, 35.7, 31, 195.6, 245.6), 3, { ...o, zones: 24, at: [0, 0.45], meter: true }); k.beam([[69.2, 23.8], [69.2, 47.7]], 3, { ...o, zones: 1, at: [0.55, 0.75] }); k.beam(bow(38.2, 35.7, 31, 132.3, 157), 3, { ...o, zones: 1, at: [0.8, 1] });
    },
    nothing3ap(k, color) {
      const t = color.skin, steel = k.metal(t.ring, 0.24), X0 = -0.8, [x, y] = [38.8, 36.9], black = k.gloss('#0a0a0c'), box = [x - 27, y - 27, x + 27, y + 27];
      k.shade(x, y, 28.6); k.turn(circ(28.5, 96), x, y, [[[0, -0.1], [0.05, 1.7], [0.3, 2.3], [0.9, 2.62]], [[0.9, 2.62], [1.7, 2.5], [2.2, 2.2]]], steel);
      const face = sheet(box, t.disc, (g) => {
        g.save(); g.translate(X0, 0); const c = (px, py, r) => { g.beginPath(); g.arc(px, py, r, 0, Math.PI * 2); }, line = (col, w) => { g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
        c(39.6, 36.9, 24.8); g.fillStyle = t.inner; g.fill(); g.save(); g.clip(); for (let r = 6; r < 32; r += 0.62) { c(39.6, 36.9 + (30 - r) * 0.28, r); line('rgba(255,255,255,.09)', 0.24); c(39.6, 36.9 + (30 - r) * 0.28, r + 0.26); line('rgba(0,0,0,.34)', 0.2); } g.restore();
        g.fillStyle = t.disc; g.beginPath(); g.arc(39.6, 36.9, 25.2, (212 * Math.PI) / 180, (278 * Math.PI) / 180); g.quadraticCurveTo(44, 16, 43.6, 20); g.quadraticCurveTo(41, 23.4, 36, 23.6); g.quadraticCurveTo(31, 24.6, 28.6, 27.4); g.quadraticCurveTo(23, 28, 21.4, 21.4); g.closePath(); g.fill(); line('rgba(0,0,0,.5)', 0.16);
        c(39.6, 36.9, 24.8); line('rgba(0,0,0,.7)', 0.3); c(39.6, 36.9, 25.6); line('rgba(255,255,255,.14)', 0.6);
        g.save(); c(39.6, 36.9, 26.2); g.clip(); g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 20; g.beginPath(); g.roundRect(35.8, 27.5, 36, 19.1, 3.4); g.fillStyle = t.block; g.fill(); g.restore(); g.save(); c(39.6, 36.9, 26.2); g.clip(); g.beginPath(); g.roundRect(35.8, 27.5, 36, 19.1, 3.4); line('rgba(255,255,255,.2)', 0.16); g.restore(); g.beginPath(); g.roundRect(37.8, 29.3, 11, 15.2, 5); g.fillStyle = '#050506'; g.fill(); line('rgba(255,255,255,.12)', 0.14);
        c(56.6, 49.4, 1.25); g.fillStyle = 'rgba(0,0,0,.25)'; g.fill(); line('rgba(255,255,255,.12)', 0.12); g.restore();
      });
      k.turn(circ(26.7, 96), x, y, [], null, { cap: [0, 2.3], w: 53.4, h: 53.4, face: k.panel(face) });
      eye(k, 25.8, 36.9, 5.8, 2.3, 0.5, { ...MAIN, face: '#050506' }, black, 0.4); eye(k, 25.8, 22.9, 4.5, 2.3, 0.35, { ...WIDE, well: 0.62 }, black, 0.3); eye(k, 38.8, 17.9, 4.5, 2.3, 0.35, { draw: 'plain' }, black, 0.3); k.lamp(38.8, 17.9, 2.3, 2.62, '#8f8c86');
      k.glass(42.5, 36.9, 4.9, 2.33, { box: [0.66, 0.84], iris: 0.42, coat: 'blue', face: '#050506', sheen: 0 }, { rim: 0, rise: 0.02 });
      const o = { off: t.lamp }; k.beam(bow(x, y, 31.45, 195.6, 241.8), 2.6, { ...o, zones: 20, at: [0, 0.4], meter: true }); k.beam(bow(x, y, 31.6, -16, 33.4), 2.6, { ...o, zones: 11, at: [0.45, 0.75] }); k.beam([[9.8, 51], [17.3, 60.9]], 2.6, { ...o, zones: 5, at: [1, 0.8] });
    },
    nothing3al(k, color) {
      const t = color.skin, black = k.gloss('#0b0e11');
      for (const [x, y, r, o, h] of [[10.8, 10.9, 7.05, MAIN, 1.5], [10.8, 32.1, 7.05, MAIN, 1.5], [27.7, 15.9, 5.65, { ...WIDE, well: 0.34, iris: 0.13 }, 1.2]]) { k.shade(x, y, r); eye(k, x, y, r, 0, h, o, black, 0.8); }
      k.lamp(27.7, 32.1, 2.3, 0.04, '#d3cfc6', k.M.lampWhite); k.led(round(69.7, 149.4, 1.75), { off: t.lamp, at: 0.5, glow: 0.6, power: 1.1 });
    },
    nothing4a(k, color) {
      const t = color.skin, body = k.outside({ color: t.bump, metalness: 0.12, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.1 }, 1, true), black = k.gloss('#050506');
      k.turn(outline(41.4, 17.6, 8.8, 2, 36), 38.75, 27.45, [[[0, -0.05], [0, 1.5], [0.25, 1.95], [0.8, 2.15]]], body, { cap: [0.8, 2.15], w: 41.4, h: 17.6 });
      raise(k, [21.25, 21.9, 43.35, 33], 5.55, 2.25, black, null, 2); k.turn(circ(6, 64), 50.75, 27.45, [[[0, 2], [0.05, 2.22], [0.14, 2.25]]], black, { cap: [0.14, 2.25], w: 12, h: 12 });
      for (const [x, r, o] of [[26.7, 4, MAIN], [37.9, 3, { ...WIDE, iris: 0.3 }], [50.75, 4, { ...WIDE, coat: 'teal' }]]) k.glass(x, 27.45, r, 2.27, { ...o, face: '#050506', sheen: 0 }, { rim: 0, rise: 0.02 });
      k.lamp(44.05, 11.3, 1.5, 0.05, '#d9b79a'); const o = { off: t.lamp, glow: 0.3, power: 0.9 };
      for (let i = 0; i < 6; i++) k.led(square(69.45, 17 + i * 4, 73.15, 20.75 + i * 4), { ...o, at: (5 - i) / 6 + 0.1, meter: (5 - i) / 6 }); k.led(square(69.45, 41, 73.15, 44.75), { off: '#8e0f14', color: '#ff1f2c', power: 0.5, glow: 0.25, at: 0 });
    },
    nothing4ap(k, color) {
      const t = color.skin, frame = k.outside({ color: t.edge, metalness: 0.3, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.04 }, 1, true), box = [4, 3.8, 72.8, 54.5], black = k.gloss('#050506'), ring = k.metal(t.ring, 0.2);
      const face = sheet(box, t.edge, (g) => {
        g.translate(-0.8, 0); const p = tools(g, color.pale, 0.8), { fill, line, plate, sink, dk, lt } = p; const win = 'M21 5.7 H57.6 C67 5.7 71.5 10.4 71.5 19.4 V38.6 C71.5 47.8 67 52.5 57.6 52.5 H21 C11.6 52.5 6.8 47.8 6.8 38.6 V19.4 C6.8 10.4 11.6 5.7 21 5.7 Z'; fill(win, t.mesh);
        p.clip(win, () => { p.grid(win, [6.8, 5.7, 71.5, 52.5], 0.72, 1.4, 0.26); p.ribs('M6.8 18.6 H10.4 V38 H6.8 Z M60 7.8 L71.5 14 V24 H66 Z', 0.4, 0, 0.9); fill('M6 17.8 H12 V18.5 H6 Z M69.4 22.9 H72 V23.8 H69.4 Z M32.4 51 H33 V53 H32.4 Z M26.6 5 H27.2 V7.6 H26.6 Z', t.edge); });
        const plateD = 'M19 7.6 H57 C64.6 8 69.4 14.4 69.4 23.4 C69.4 32 63 38.3 54.4 38.4 H50.2 C45.6 38.4 43.8 41.6 42.6 44 C40.8 48 38.4 50.4 33 50.4 H19 C13.4 50.4 9.4 46 9.4 40 C9.4 34.4 11.2 33 11.2 29.6 C11.2 25 9.4 23.6 9.4 18.2 C9.4 12 13.4 7.6 19 7.6 Z'; plate(plateD, t.plate, { drop: 0.35, a: 0.3 }); line('M20 8.4 H57 C64 8.8 68.6 14.8 68.6 23.4', lt(0.8), 0.14); sink(p.circle(40.3, 12.3, 0.75), t.plate, 0.5); fill(p.circle(33.8, 13.9, 0.62), t.dot); fill(p.box(13.7, 29, 19.4, 29.5, 0.2), dk(0.35)); fill(p.box(8.6, 25.4, 9.8, 28, 0.6), t.plate);
        for (const [a, b] of [[63.3, 9.4], [68, 14], [68.1, 34.2], [62.8, 39.6], [47.5, 42.4], [49.9, 42.4]]) fill(p.circle(a, b, 0.62), t.plate); for (const [a, b] of [[66.8, 11], [8.4, 31.7], [42.8, 49.2], [66.9, 43.2]]) { sink(p.circle(a, b, 1.6), t.mesh, 0.3); p.screw(a, b, 1.2, t.screw); } plate('M46 52.5 V46.8 Q46 45.8 47 45.8 H61.6 Q62.7 45.8 62.7 46.8 V52.5 Z', t.plate, { drop: 0.1, a: 0.3 }); sink(p.box(46.6, 46.2, 62, 49.5, 1.4), t.plate, 0.25);
      });
      k.shade(38.4, 27, 25, 1); raise(k, box, 14.4, 1.9, frame, k.panel(face));
      eye(k, 18.1, 18.2, 9.1, 1.9, 0.9, { ...MAIN, face: '#020203', well: 0.4, iris: 0.24, sheen: 0 }, ring, 1.3);
      { const o = (s) => outline(32 - s, 18.4 - s, 9.2 - s / 2, 2, 36); k.turn(o(0), 25.15, 40.2, [[[0, 1.8], [0, 2.6], [0.14, 2.8], [0.8, 2.82], [1.2, 2.68]]], ring); k.turn(o(2.4), 25.15, 40.2, [], null, { cap: [0, 2.68], w: 32, h: 18.4, face: black }); for (const [x, r, q] of [[18.1, 4, { ...WIDE, coat: 'teal' }], [31.8, 3.6, WIDE]]) k.glass(x, 40.2, r, 2.7, { ...q, face: '#030304', sheen: 0 }, { rim: 0, rise: 0.02 }); }
      k.lamp(33.05, 22.5, 1.45, 1.95, '#cbb8a6'); k.turn(circ(13.9, 72), 53.2, 23.4, [[[0, 1.85], [0.05, 1.98], [0.2, 2.02]]], black); k.matrix(53.2, 23.4, 13.8, 2.02, 13, 22.4, { tone: '#0b0b16', glass: '#030305' });
      k.led(square(64.35, 36.6, 67.9, 40.1), { off: '#96101f', color: '#ff1f3c', power: 0.5, glow: 0.25, at: 0.5, z: 1.96, lift: 1.93 });
    },
    nothing4b(k, color) {
      const t = color.skin, black = k.gloss('#0c0f12');
      for (const y of [13.2, 31.7]) { k.shade(13.1, y, 7.2); eye(k, 13.1, y, 7.25, 0, 1.7, { ...MAIN, well: 0.36, iris: 0.2 }, black, 0.8); } k.lamp(31.05, 19, 1.9, 0.05, '#d8c5b2', k.M.lampWhite);
      const o = { off: t.lamp, glow: 0.3, power: 0.9 }; for (let i = 0; i < 4; i++) k.led(square(62.4, 20.45 + i * 4.08, 66.25, 24.2 + i * 4.08), { ...o, at: (3 - i) / 4 + 0.15, meter: (3 - i) / 4 }); k.led(square(62.4, 36.9, 66.25, 40.6), { off: '#a8111a', color: '#ff1f2c', power: 0.5, glow: 0.25, at: 0 });
    },
  };
};
