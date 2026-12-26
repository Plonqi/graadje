/*
 * Schermachtergronden van de Nothing Phones vanaf de (2), zelf getekend naar de schermen op Nothings eigen 3D-modellen.
 * Op die modellen liggen overal widgets; wat daaronder zit is een inschatting. Het doek is 100 breed en 214 hoog.
 */
const TAU = Math.PI * 2, W = 100, H = 214;
const lin = (g, x0, y0, x1, y1, list) => { const q = g.createLinearGradient(x0, y0, x1, y1), c = list.split(' '); c.forEach((v, i) => q.addColorStop(i / (c.length - 1), `#${v}`)); return q; };
const glow = (g, x, y, r, col, sx = 1, sy = 1, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(sx, sy); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); [[0, 'ff'], [0.35, 'c4'], [0.7, '4a'], [1, '00']].forEach(([o, a]) => q.addColorStop(o, `#${col}${a}`)); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.restore(); };
const disc = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); };
const random = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const grain = (g, n, a, size = 0.35) => { const r = random(n + 7); for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; g.fillRect(r() * W, r() * H, size, size); } };
const back = (g, paint) => { g.fillStyle = paint; g.fillRect(-2, -2, W + 4, H + 4); };

/** (3): glas met fijne ringen, met een rode gloed erachter. */
const grooves = (dark) => (g) => {
  back(g, dark ? lin(g, 0, 0, 100, 214, '3c4650 343544 2c2b38 26303a 5d6a72 23272f') : lin(g, 60, 0, 40, 214, '55716b 8ba198 a9bbb2 6d8a82 9db4ab 5f8078'));
  const ring = (x, y, r0, r1, a) => { g.lineWidth = 0.3; for (let r = r0; r < r1; r += 1.15) { disc(g, x, y, r); g.strokeStyle = `rgba(255,255,255,${a})`; g.stroke(); disc(g, x, y, r + 0.5); g.strokeStyle = `rgba(0,20,24,${a})`; g.stroke(); } };
  if (dark) { glow(g, 88, 28, 60, '4a2632', 1, 1.6, 0.4); glow(g, 20, 150, 80, '8a9aa2'); glow(g, 78, 150, 46, '0f1620', 1, 1.8); glow(g, 70, 118, 34, '2b6f7a', 0.6, 1.5, 0.3); g.save(); disc(g, -14, 128, 74); g.clip(); g.fillStyle = lin(g, 0, 60, 60, 190, '3c4c56 7e8f97 a2b0b6 5d6d76'); g.globalAlpha = 0.75; g.fillRect(-2, -2, 104, 220); g.restore(); ring(-14, 128, 6, 74, 0.09); ring(-14, 128, 80, 128, 0.045); glow(g, 43, 98, 17, 'ff5a3c', 0.62, 1.15, -0.25); glow(g, 43, 99, 8, 'ffb09a', 0.6, 1.2, -0.25); disc(g, -14, 128, 74.4); g.strokeStyle = 'rgba(255,120,90,.5)'; g.lineWidth = 0.7; g.stroke(); }
  else { ring(58, 40, 4, 90, 0.07); g.save(); disc(g, 66, 168, 90); g.clip(); g.fillStyle = lin(g, 0, 80, 60, 190, '3b5750 2f4a45 4f6f67 a4bab1 c2d1c9 7d988f'); g.fillRect(-2, -2, 104, 220); g.restore(); glow(g, 92, 124, 46, '1c3532', 1.3, 0.5, -0.2); ring(66, 168, 10, 89, 0.075); glow(g, 34, 90, 22, 'f0472f', 1.05, 0.62, -0.35); glow(g, 36, 90, 11, 'ff9478', 1.1, 0.6, -0.35); glow(g, 20, 206, 44, '3f5f58'); }
  grain(g, 9000, 0.03);
};
/** (2): bobbelig glas in grijs. */
const ice = (g) => {
  back(g, lin(g, 0, 0, 100, 214, 'c9c9c9 8f8f90 6a6a6c b4b4b5 9a9a9b 5c5c5e')); const r = random(2023);
  for (let i = 0; i < 26; i++) glow(g, r() * W, r() * H, 14 + r() * 26, r() > 0.5 ? 'e8e8e8' : '4a4a4c', 0.6 + r(), 0.6 + r(), r() * 3);
  for (let i = 0; i < 2600; i++) { const x = r() * W, y = r() * H, s = 0.8 + r() * 2.2, q = g.createLinearGradient(x - s, y - s, x + s, y + s), v = r() * 0.34; q.addColorStop(0, `rgba(255,255,255,${v})`); q.addColorStop(0.5, 'rgba(128,128,128,0)'); q.addColorStop(1, `rgba(20,20,22,${v})`); g.fillStyle = q; g.beginPath(); g.ellipse(x, y, s, s * (0.55 + r() * 0.4), r() * 3, 0, TAU); g.fill(); }
};
/** (2a): zacht grijs licht met korrel. */
const mist = (g) => { back(g, lin(g, 0, 0, 100, 214, 'c6c6c6 9a9a9a a9a9a9 8b8b8b b6b6b6 7e7e7e')); glow(g, 24, 26, 60, 'e4e4e4', 1, 1.1); glow(g, 92, 62, 56, '6e6e6e', 0.8, 1.6, 0.4); glow(g, 26, 150, 62, 'dadada', 1.2, 0.8, -0.5); glow(g, 88, 190, 60, '666666', 1.1, 0.8, -0.3); glow(g, 2, 98, 40, '7c7c7c', 0.7, 1.6); grain(g, 32000, 0.07, 0.4); };
/** (2a) Plus: groene geribbelde zuilen. */
const pillars = (g) => {
  back(g, lin(g, 0, 0, 0, 214, '5c7360 7f977f 93a98f 6f8a74 2e4a3e 122820')); glow(g, 48, 60, 60, 'bccdb2', 0.5, 2); glow(g, 98, 96, 44, 'a7bda0', 0.5, 1.8);
  for (const [x, w, y0, y1] of [[4, 24, -20, 152], [56, 25, -30, 120], [86, 24, 30, 170]]) { g.save(); g.beginPath(); g.roundRect(x, y0, w, y1 - y0, w / 2); g.clip(); g.fillStyle = lin(g, x, 0, x + w, 0, '14261f 2f4a3d 5d7a65 2c463a 10201a'); g.fillRect(x, y0, w, y1 - y0); for (let i = 0; i < w; i += 0.9) { g.fillStyle = 'rgba(210,235,205,.11)'; g.fillRect(x + i, y0, 0.3, 220); g.fillStyle = 'rgba(0,14,8,.2)'; g.fillRect(x + i + 0.4, y0, 0.3, 220); } g.restore(); }
  g.fillStyle = lin(g, 0, 150, 0, 214, '12282000 122820c0 0c1c16ff'); g.fillRect(-2, 150, 104, 70); grain(g, 9000, 0.03);
};
/** (3a) Pro: doorschijnende cirkels en vierkanten op een raster. */
const plan = (g) => {
  back(g, lin(g, 0, 0, 0, 214, '8a8d99 777c8c 4b566e 27375a 0e1a38 050d22')); const sq = (x, y, w, h, c, a) => { g.globalAlpha = a; g.fillStyle = `#${c}`; g.fillRect(x, y, w, h); g.globalAlpha = 1; };
  for (const [x, y, r, a] of [[33, 50, 34, 0.2], [33, 118, 34, 0.24], [33, 184, 34, 0.14]]) { disc(g, x, y, r); const q = g.createLinearGradient(x, y - r, x, y + r); q.addColorStop(0, `rgba(232,236,246,${a * 1.5})`); q.addColorStop(1, `rgba(150,170,206,${a * 0.4})`); g.fillStyle = q; g.fill(); g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 0.25; g.stroke(); }
  sq(84, -2, 20, 22, '5b68b8', 0.6); sq(33, 118, 70, 64, '1b3478', 0.45); sq(33, 184, 70, 34, '0a1a5e', 0.6); sq(0, 85, 6, 6.5, 'b0503e', 0.8); sq(33, 85.5, 2.4, 2, '2d62c4', 0.9); sq(66, 85.5, 13, 2, '244a94', 0.8); disc(g, 92, 190, 30); g.fillStyle = 'rgba(28,46,190,.55)'; g.fill();
  g.strokeStyle = 'rgba(235,240,255,.3)'; g.lineWidth = 0.18; g.beginPath(); for (const y of [50, 118, 184]) { g.moveTo(29, y); g.lineTo(37, y); g.moveTo(33, y - 4); g.lineTo(33, y + 4); } g.stroke(); grain(g, 24000, 0.055);
};
/** (3a) Lite: een bleke lichtschijf in het donker. */
const eclipse = (g) => { back(g, '#020814'); glow(g, 20, 118, 112, '0a6f98', 1, 1.05); g.save(); g.filter = 'blur(14px)'; disc(g, 8, 116, 78); g.fillStyle = lin(g, 60, 40, 0, 190, 'cfe3e8 b5cdd4 8fb0bb 4a7f93 134e6c'); g.fill(); g.restore(); glow(g, 26, 206, 70, '03273f', 1.5, 0.8); glow(g, 18, 4, 60, '04101c', 1.6, 0.8); grain(g, 14000, 0.035); };
/** (4a): vier cirkels die elkaar in het midden raken. */
const petals = (c) => (g) => {
  const X = 53, R = 56, m = 107, up = m - R - 2, low = m + R; back(g, lin(g, 0, 0, 100, 214, c.bg)); const half = (x, y, list, side, from) => { g.save(); g.beginPath(); g.rect(side < 0 ? -2 : X, y < m ? -2 : m, side < 0 ? X + 2 : W + 2 - X, m + 2); g.clip(); disc(g, x, y, R); g.fillStyle = lin(g, ...from, list); g.fill(); g.lineWidth = 0.35; g.strokeStyle = c.line; g.stroke(); g.restore(); };
  half(X, up, c.a, -1, [4, 10, 52, 104]); half(X, up, c.b, 1, [54, 100, 100, 20]); half(X + R, up, c.c, 1, [100, 6, 58, 90]); half(X, low, c.d, -1, [4, 206, 52, 112]); half(X, low, c.e, 1, [100, 200, 54, 116]);
  g.fillStyle = lin(g, X - 9, 0, X, 0, `${c.deep}00 ${c.deep}66`); g.fillRect(X - 9, 30, 9, 184); g.strokeStyle = c.seam; g.lineWidth = 0.4; g.beginPath(); g.moveTo(X, 34); g.lineTo(X, H); g.stroke(); glow(g, X, m, 13, c.deep, 1, 0.8); grain(g, 5000, 0.02);
};
/** (4a) Pro: grote zachte ovalen boven een donkere onderkant. */
const domes = (c) => (g) => { back(g, lin(g, 0, 0, 0, 214, c.bg)); const oval = (x, y, rx, ry, list) => { g.save(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.clip(); g.fillStyle = lin(g, x - rx * 0.4, y - ry, x + rx * 0.4, y + ry, list); g.fillRect(x - rx, y - ry, rx * 2, ry * 2); g.restore(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.lineWidth = 0.3; g.strokeStyle = c.line; g.stroke(); }; oval(52, 64, 62, 44, c.a); g.fillStyle = lin(g, 0, 107, 0, 214, c.low); g.fillRect(-2, 107, 104, 110); oval(50, 140, 56, 33, c.b); g.strokeStyle = c.line; g.beginPath(); g.moveTo(0, 107); g.lineTo(W, 107); g.stroke(); glow(g, 84, 84, 44, c.hot, 1, 0.7); glow(g, 40, 176, 60, c.dark, 1.4, 0.6); grain(g, 5000, 0.02); };
/** (4b): stroken glas die in elkaar overlopen. */
const flow = (c) => (g) => {
  back(g, lin(g, 0, 0, 100, 214, c.bg)); glow(g, 88, 20, 70, c.hi, 0.8, 1.2, 0.5); const curve = (d, list, box, a) => { g.save(); g.filter = 'blur(6px)'; g.globalAlpha = a; g.fillStyle = lin(g, ...box, list); g.fill(new Path2D(d)); g.restore(); g.save(); g.globalAlpha = a * 0.6; g.strokeStyle = c.line; g.lineWidth = 0.4; g.stroke(new Path2D(d)); g.restore(); };
  curve('M-10 40 C30 60 60 52 74 24 C88 -4 110 6 116 30 V96 C80 112 30 116 -10 96 Z', c.a, [0, 30, 100, 110], 0.9); curve('M-10 122 C30 100 66 104 78 122 C90 142 104 140 116 130 V190 C70 206 30 198 -10 176 Z', c.b, [0, 110, 100, 200], 0.9); glow(g, 62, 142, 34, c.spot, 0.8, 1.2, 0.5); glow(g, 30, 214, 64, c.dark, 1.6, 0.7); grain(g, 7000, 0.025);
};
const LIGHT = 'rgba(255,255,255,.95)', DARK = 'rgba(22,28,38,.84)', box = [0, 0, W, H], put = (draw, ink = LIGHT, shadow = 'rgba(10,16,24,.6)') => [box, draw, ink, shadow];
export const NOTHING_WALLS = {
  nothing2: put(ice, DARK), nothing2a: put(mist, DARK), nothing2ap: put(pillars), nothing3: put(grooves(false)), nothing3dark: put(grooves(true)), nothing3apro: put(plan), nothing3alite: put(eclipse),
  nothing4amber: put(petals({ bg: 'd8a878 dcae80 c98f58', a: 'efc79a e2ab70 b87436', b: '6e3a10 b46f38 d6a89a', c: 'e4bfb4 c08a74 6a3a1c', d: 'e08a22 c26a10 5a2a06', e: 'd66f0a a24a04 4a1e04', line: 'rgba(80,30,6,.4)', seam: 'rgba(60,20,4,.7)', deep: '3a1804' })),
  nothing4azure: put(petals({ bg: '9fbce0 8fb6d2 6f9fbe', a: '93aee0 6f93cc 3a62a4', b: '0a3a86 1c62b4 3f8ad8', c: '4a8ede 1c5cb4 0a2c6c', d: '8db9d8 4f8fc0 134a7c', e: '1c8ab8 0a5c94 04305c', line: 'rgba(4,24,70,.45)', seam: 'rgba(2,14,48,.75)', deep: '04184a' })),
  nothing4rose: put(petals({ bg: 'eab4b8 e59aa2 cf6678', a: 'f0bcbe e898a0 c25266', b: '9c0c30 d43058 ee6a80', c: 'f07488 d82c50 8c0c2c', d: 'eeb0b2 d8667a 7e1230', e: 'd84a6c a8183e 5a0620', line: 'rgba(90,4,28,.4)', seam: 'rgba(70,0,20,.7)', deep: '5a0420' })),
  nothing4silver: put(domes({ bg: 'c49a68 c88a48 b8702a 6a3a10', a: 'd0a878 c88a4a c46a1c a04c08', b: 'b8641c 8c4a10 3a1c06', low: '7a4210 3c1e06 140a02', line: 'rgba(255,214,160,.28)', hot: 'd8761a', dark: '180a02' })),
  nothing4crimson: put(domes({ bg: 'b0707c a03a4c 8a1c30 4a0814', a: 'bc7e8a a83c50 98182e 700a1c', b: '9c2438 6c1020 2c040a', low: '6a0e1e 380610 140204', line: 'rgba(255,190,200,.26)', hot: 'b01c34', dark: '160204' })),
  nothing4blue: put(flow({ bg: '2f7cae 1f6a9e 0e3f6c 08243e', hi: '4d9cc8', a: '1c5f94 3a86b4 0f4a7a', b: '4f92b8 2a6c98 0d3556', spot: '7fb2cc', line: 'rgba(170,220,246,.5)', dark: '061c34' })),
  nothing4grey: put(flow({ bg: 'b4b4b4 9c9c9c 808080 545250', hi: 'cccccc', a: '9a9a9a b8b8b8 868686', b: 'a4a2a0 8a8684 5a5654', spot: 'b46a48', line: 'rgba(255,255,255,.4)', dark: '3c3a3a' })),
  nothing4night: put(flow({ bg: '3a3b48 23242f 0e1230 070a1c', hi: '4a4a5a', a: '1c1d28 34364a 14162a', b: '141a48 0c1238 04061a', spot: '1c2a78', line: 'rgba(150,160,210,.22)', dark: '04061a' })),
};
