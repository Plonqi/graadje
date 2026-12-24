/*
 * De achtergronden waarmee de iPhones 14 tot en met 18 uit de doos komen, met bij elke kleur de eigen tint.
 * Zelf nagetekend in een vlak van 330 x 680 (het hele front), kleuren afgelezen van Apples productfoto's.
 */
const HW = 330, HH = 680;
const hexes = (s) => s.split(' ').map((c) => (c.startsWith('rgba') ? c : `#${c}`));
const fade = (hex, a) => { const n = parseInt(hex, 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

function kit(g) {
  const stops = (q, s) => { const l = hexes(s); l.forEach((c, i) => q.addColorStop(i / (l.length - 1), c)); return q; };
  const d = {
    g,
    lin: (x0, y0, x1, y1, s) => stops(g.createLinearGradient(x0, y0, x1, y1), s),
    rad: (x, y, r0, r1, s) => stops(g.createRadialGradient(x, y, r0, x, y, r1), s),
    /** Verloop met eigen plaatsen: 'hex@plaats hex@plaats' */
    at(q, s) { for (const k of s.split(' ')) { const [c, o] = k.split('@'); q.addColorStop(+o, c.startsWith('rgba') ? c : `#${c}`); } return q; },
    all: (paint) => { g.fillStyle = paint; g.fillRect(-20, -20, HW + 40, HH + 40); },
    fill: (p, paint) => { g.fillStyle = paint; g.fill(new Path2D(p)); },
    line: (p, paint, w) => { g.strokeStyle = paint; g.lineWidth = w; g.lineJoin = g.lineCap = 'round'; g.stroke(new Path2D(p)); },
    /** Alles binnen een vorm tekenen. */
    within(p, draw) { g.save(); g.clip(new Path2D(p)); draw(); g.restore(); },
    /** Alles wazig tekenen; b in eenheden van het vlak. */
    blur(b, draw) { g.save(); g.filter = `blur(${(b * d.k).toFixed(1)}px)`; draw(); g.restore(); },
    blob(x, y, rx, ry, c, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, fade(c, 1)); q.addColorStop(0.5, fade(c, 0.62)); q.addColorStop(1, fade(c, 0)); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); },
    k: 1,
  };
  return d;
}

/* ---------- iPhone 14: drie gladde vormen ---------- */
// [linksboven, midden, rechtsboven, linksonder, gloed langs de rand] [rechts boven, midden, links, onder] [bovenrand, kern, onderkant]
const W14 = {
  midnight: ['d5f59a 2f6f4c 08a878 8fc277 f6fbe9', '9b48dc 7a2fa0 e47bfa e6b4f4', 'a05aa8 101114 7d8287'],
  purple: ['f3b0ff 3f35a0 4a40ee 9a86d8 eef0ff', '3fd43c 1f8f16 63f06a c9ecbe', '12a0a8 1b1640 c9b4da'],
  starlight: ['ff6a8a 7a1052 d83cf0 e0507e ffe0f4', 'a6d216 7c8a08 f2e400 d6dfa0', 'e08a12 1d232c d2d2cb'],
  blue: ['a2ecf6 0a5c8e 5a56f0 7fb4a6 efe6fa', 'ff4526 d2590c ff7a92 ecbcaa', 'a764b0 10182a 93a8bd'],
  red: ['ffd070 a81a04 ec2430 f09a5c ffe9e2', '2f97fb 0b63c8 12dcff a6d2fb', '7a52e0 24080c d00d24'],
  yellow: ['f4ea6c 7a8412 c4ff10 c9c860 fdfce0', 'f2b400 d08a02 ffe000 f0e6a0', 'e8a040 263a08 e4e254'],
};
function w14(d, key) {
  const { g } = d, [a, b, c] = W14[key].map((s) => s.split(' ')), S = 'M0 0 H330 V60 C318 128 262 176 200 214 C128 258 62 294 17 392 L0 392 Z', R = 'M345 40 C318 128 262 176 200 214 C128 258 40 300 10 400 L10 470 L262 438 C300 442 316 424 318 392 L345 392 Z', O = 'M0 700 V440 C18 372 66 346 106 346 C168 348 232 398 268 446 C300 492 316 560 316 700 Z';
  d.all('#0c2142'); d.blob(320, 460, 60, 90, '1c3f78');
  d.within(R, () => {
    d.all(d.lin(312, 90, 250, 440, `${b[0]} ${b[0]} ${b[3]}`));
    d.blur(16, () => { d.blob(196, 300, 90, 120, b[1], 0.4); d.blob(286, 180, 60, 150, b[0]); d.blob(70, 330, 110, 70, b[2], -0.5); d.blob(60, 380, 90, 80, b[2]); d.blob(300, 380, 60, 90, b[3]); d.blob(226, 408, 34, 60, b[1], -0.6); });
  });
  d.within(S, () => {
    d.all(`#${a[1]}`);
    d.blur(26, () => { d.blob(20, 0, 170, 150, a[0]); d.blob(0, 210, 110, 240, a[3]); d.blob(290, 50, 130, 150, a[2], 0.6); d.blob(236, 0, 130, 60, a[2]); d.blob(150, 150, 120, 96, a[1], -0.7); });
    d.blur(20, () => d.line('M326 60 C318 128 262 176 200 214 C128 258 62 294 17 392', fade(a[4], 0.9), 44));
    d.blur(4, () => d.line('M326 60 C318 128 262 176 200 214 C128 258 62 294 17 392', fade(a[4], 0.7), 9));
  });
  d.within(O, () => {
    d.all(d.at(g.createLinearGradient(130, 350, 170, 660), `${c[1]}@0 ${c[1]}@.34 ${c[2]}@.78 ${c[2]}@1`));
    d.blur(12, () => { d.line('M10 440 C24 376 66 346 106 346 C168 348 232 398 268 446', `#${c[0]}`, 34); d.blob(140, 460, 150, 110, c[1], 0.4); });
    d.blur(22, () => { d.line('M262 440 C300 492 322 560 322 700', `#${c[2]}`, 52); });
  });
}

/* ---------- iPhone 14 Pro: twee bollen die elkaar net raken ---------- */
// [boven], [onder], randkleur boven en onder
const W14P = {
  black: ['ecdfdb@0 cbbfc6@.24 77708c@.42 3d4f8e@.56 0a0d1e@.74 000000@.9', 'e6eceb@0 c4d4d6@.2 5d97a8@.38 0c5b74@.52 041c28@.7 000000@.88', '6a7cc0', 'dfe4e4'],
  silver: ['d6edfd@0 9fd2fb@.2 2f8df0@.42 0a4fd2@.58 04154e@.76 000000@.92', 'f8ebe2@0 eed3cb@.22 a893b4@.4 41408a@.55 0e0e2a@.72 000000@.88', '3f9cf2', 'e6cfc8'],
  gold: ['fff298@0 ffd95a@.2 fd9c1c@.42 b85510@.58 2c0f06@.77 000000@.92', 'fdebc2@0 f3d29a@.22 b58a5c@.4 3a4a52@.56 0a1c22@.72 000000@.88', 'f0a83c', 'e6cf90'],
  purple: ['ffb0fa@0 ea86fa@.22 a030dc@.44 4a0ac0@.6 0c0238@.78 000000@.93', 'e2e8ec@0 b9cddd@.22 5a84a6@.4 14365c@.55 050f20@.72 000000@.88', 'c98af4', 'aebfce'],
};
function w14p(d, key) {
  const [top, low, r1, r2] = W14P[key], { g } = d;
  d.all('#000');
  // Bovenste bol: naar boven toe lost hij op in het scherm; de gloed volgt een boog
  const T = 'M0 0 H330 V170 C330 270 258 336 165 336 C72 336 0 270 0 170 Z', L = 'M0 700 H330 V510 C330 408 258 340 165 340 C72 340 0 408 0 510 Z';
  d.within(T, () => { d.all(d.at(g.createRadialGradient(165, 320, 330, 165, 300, 60), top)); });
  d.within(L, () => { d.all(d.at(g.createRadialGradient(165, 352, 318, 165, 372, 54), low)); });
  const rim = (p, c, y0, y1) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, fade(c, 0)); q.addColorStop(0.35, fade(c, 0.75)); q.addColorStop(1, '#fff'); d.blur(1.6, () => d.line(p, q, 3)); d.line(p, q, 1.5); };
  rim('M11 200 C22 284 88 335 165 335 C242 335 308 284 319 200', r1, 200, 336); rim('M11 480 C22 392 88 341 165 341 C242 341 308 392 319 480', r2, 480, 340);
}

/* ---------- iPhone 15: melkglazen druppels ---------- */
// achtergrond, [bovenste, onderste druppel], [hoofddruppel: rand, midden, plooi, onderkant]
const W15 = {
  black: ['d8d8d8 f4f4f4', 'c4d4d2 e8eeec 8f9f9e', '6e7876 c2ccca 748280 d9d9d6 8a8b88', 'e4e9e8'],
  blue: ['c4d2ec f2f6ff', '9cc8ee cfe6fa 5f8ab4', '2c7098 92c8ea 2f7e9c a8dcea 4a9cba', 'd4ebf2'],
  green: ['cfe0c2 f3fbea', 'c6d8a8 dfe8c8 92a684', '4c9a3a 9ae070 4a9e3c b4ea90 58b848', 'd8e6d6'],
  yellow: ['e2dac8 faf6e6', 'd6cf92 e8e2b8 a69c62', '9a8218 e2d050 a8881c e8dca2 c69c2e', 'ecdcc8'],
  pink: ['f2ccd2 fff4f4', 'efc4ca fbdcdc b88890', 'd4606c ffa4a4 c86a6c ffd0c4 f0887e', 'f3dcd6'],
};
function w15(d, key) {
  const [bg, top, main, low] = W15[key], { g } = d, [t0, t1, t2] = top.split(' '), [m0, m1, m2, m3, m4] = main.split(' ');
  d.all(d.lin(0, 0, 0, HH, bg));
  const A = 'M86 -30 C44 40 38 120 58 186 C90 250 150 330 280 352 C318 330 314 236 290 140 C272 72 250 20 226 -30 Z', C = 'M40 340 C8 386 10 470 50 560 C78 626 118 672 170 700 L250 700 C292 648 304 560 288 516 C262 428 120 330 40 340 Z';
  const M = 'M42 246 C40 176 96 146 160 146 C236 148 292 196 296 260 C298 330 284 420 268 466 C248 520 216 538 186 536 C130 530 100 474 82 424 C62 362 44 300 42 246 Z';
  const drop = (p, paint, edge, w) => d.within(p, () => { d.all(paint); d.blur(w * 0.34, () => d.line(p, edge, w)); });
  drop(A, d.lin(120, 0, 220, 330, `${t0} ${t1} ${t0}`), fade(t2, 0.85), 20);
  drop(C, d.lin(100, 360, 180, 680, `${low} ${low}`), fade(t2, 0.75), 18);
  g.save(); g.shadowColor = fade(m0, 0.35); g.shadowBlur = 26 * d.k; d.fill(M, `#${m1}`); g.restore();
  d.within(M, () => {
    d.all(d.lin(150, 150, 190, 540, `${m1} ${m1} ${m3} ${m3}`));
    d.blur(15, () => { d.fill('M20 250 C90 286 130 300 180 350 C220 384 270 376 320 350 L320 250 C260 330 190 300 120 270 Z', `#${m2}`); d.blob(200, 226, 88, 66, m1, 0.2); d.blob(150, 430, 74, 80, m3); d.line('M300 250 C300 330 284 420 268 466', `#${m4}`, 34); });
    d.blur(8, () => { d.line(M, `#${m0}`, 15); }); d.blur(18, () => { d.line('M44 250 C62 180 100 150 150 146', `#${m0}`, 40); d.line('M190 540 C230 530 262 480 280 420', `#${m4}`, 36); });
  });
  grain(d, 'M0 0H330V680H0Z', 900, 'ffffff', 0.35, 3);
}

/** Fijne spikkels. */
function grain({ g }, path, n, c, a, seed, box = [0, 0, HW, HH], size = 0.9) {
  let s = seed; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  g.save(); g.clip(new Path2D(path)); g.fillStyle = `#${c}`;
  for (let i = 0; i < n; i++) { g.globalAlpha = a * rnd(); g.fillRect(box[0] + rnd() * (box[2] - box[0]), box[1] + rnd() * (box[3] - box[1]), size, size); }
  g.restore();
}

/* ---------- iPhone 15 Pro: korrelig titanium met een grote S ---------- */
const W15P = { natural: 'b9aa94 e8dcc6 6e655a 0c0b0a', blue: '8f9cba c6d2ee 4d5870 0a0c12', white: 'a4aaac dfe6e6 5e6466 0c0d0d', black: '77777f b4b4bc 45454c 0a0a0c' };
function w15p(d, key) {
  const [mid, hi, lo, dark] = W15P[key].split(' '), { g } = d;
  const S = 'M56 -10 C22 60 26 100 60 126 C110 172 270 200 282 322 C286 420 226 450 170 482 C90 520 22 560 26 700 L-20 700 V-10 Z';
  d.all(d.lin(330, 0, 60, 60, `${lo} ${dark}`)); d.blur(30, () => { d.blob(330, 30, 150, 210, lo); d.blob(60, 60, 60, 90, dark); d.blob(330, 430, 90, 260, dark); });
  // Onder de S komt licht van linksonder
  d.within('M282 322 C286 420 226 450 170 482 C90 520 22 560 26 700 L340 700 V322 Z', () => { const q = g.createLinearGradient(0, 330, 0, 480); q.addColorStop(0, fade(lo, 0)); q.addColorStop(1, `#${lo}`); d.all(q); d.blur(26, () => { d.blob(60, 590, 190, 90, mid, -0.6); d.blob(180, 510, 110, 40, mid, -0.55); }); d.blur(16, () => { d.line('M278 400 C262 444 222 458 172 488 C90 526 26 566 30 700', fade(hi, 0.85), 26); d.blob(330, 660, 220, 130, dark); }); });
  d.within(S, () => {
    d.all(d.lin(0, 300, 250, 420, `${mid} ${lo} ${dark} ${dark}`));
    d.blur(26, () => { d.blob(10, 300, 90, 190, hi); d.blob(20, 440, 90, 120, mid); d.blob(210, 400, 110, 130, dark); d.blob(120, 520, 130, 60, dark, -0.5); d.blob(180, 210, 130, 50, mid, 0.55); });
    d.blur(5, () => d.line('M60 122 C110 168 266 196 278 318', fade(hi, 0.55), 12));
  });
  grain(d, 'M0 0H330V680H0Z', 9000, hi, 0.5, 7); grain(d, 'M0 0H330V680H0Z', 5000, dark, 0.6, 11);
}

/* ---------- iPhone 16: twee gloeiende bollen ---------- */
// [achtergrond, stralen, licht], [boven: rand, midden, kern], [onder: licht, kern, rand]
const W16 = {
  black: ['14121f 5d5f74 b4b6cc', '6f7486 474a63 15152c', 'd6d4ee 1a1830 8a7f92'],
  white: ['76868f b9c6cb ffffff', 'e6ebec b4c0c5 3f5561', 'ffffff 4c5159 dfe6ef'],
  pink: ['84195e e0589e ffc4e2', 'f4a2ce d2589c 6a0038', 'fff0fa 5a0a50 ff8cc8'],
  teal: ['004a40 12a070 9af4cc', '7ad0b6 2aa384 003a28', 'cffff0 003a34 12c4c8'],
  ultramarine: ['0a2a86 1c62d8 8cc8ff', '58acfa 2f7cf0 0a2478', 'eae6ff 1c1a66 a8a4fa'],
};
function w16(d, key) {
  const [[bg, ray, hi], [t0, t1, t2], [b0, b1, b2]] = W16[key].map((s) => s.split(' ')), { g } = d;
  const O = (cx, cy, rx, ry) => `M${cx - rx} ${cy} A${rx} ${ry} 0 1 1 ${cx + rx} ${cy} A${rx} ${ry} 0 1 1 ${cx - rx} ${cy} Z`;
  const arc = (p) => { const q = g.createLinearGradient(80, 0, 250, 0); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.5, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); d.line(p, q, 1.8); };
  d.all(`#${bg}`); d.blur(30, () => { d.blob(165, 340, 300, 120, ray); });
  d.blur(9, () => { for (const s of [1, -1]) { g.save(); g.translate(165, 0); g.scale(s, 1); d.fill('M0 320 C70 318 130 270 190 250 L190 300 C130 306 60 326 0 330 Z', `#${ray}`); d.fill('M0 352 C70 350 130 372 190 400 L190 366 C130 344 60 344 0 344 Z', `#${ray}`); d.line('M0 338 C80 338 130 336 190 330', fade(bg, 0.9), 9); g.restore(); } });
  const T = O(165, 184, 136, 135), L = O(165, 494, 137, 136);
  d.within(T, () => {
    d.all(d.lin(165, 50, 165, 320, `${t1} ${t0} ${t1} ${t2} ${t1}`));
    d.blur(14, () => { d.line(T, `#${t0}`, 40); d.blob(165, 120, 120, 50, t0); d.fill('M66 196 C90 170 240 170 264 196 C250 280 200 316 165 316 C130 316 80 280 66 196 Z', `#${t2}`); d.blob(165, 312, 66, 52, t1); d.blob(165, 322, 44, 34, hi); });
  });
  d.blur(5, () => d.line('M52 246 C84 300 124 318 165 318 C206 318 246 300 278 246', `#${hi}`, 5)); arc('M84 286 C112 310 140 318 165 318 C190 318 218 310 246 286');
  d.within(L, () => {
    d.all(d.lin(165, 360, 165, 630, `${b1} ${b2} ${b2} ${b1}`));
    d.blur(15, () => { d.line(L, `#${b2}`, 44); d.blob(165, 566, 126, 56, b2); d.fill('M78 420 C74 480 120 500 165 500 C210 500 256 480 252 420 C240 380 200 362 165 362 C130 362 90 380 78 420 Z', `#${b1}`); d.blob(165, 392, 74, 56, b0); d.blob(165, 380, 46, 36, b0); d.blob(165, 636, 110, 34, b1); });
  });
  d.blur(5, () => d.line('M52 432 C84 378 124 360 165 360 C206 360 246 378 278 432', `#${b2}`, 5)); arc('M80 394 C110 368 140 360 165 360 C190 360 220 368 250 394');
}

/* ---------- iPhone 16 Pro: grote schijven met een gloeiende rand ---------- */
// [bovenste schijf licht, donker], [middelste licht, donker], [rand boven], [rand onder], [onderste schijf]
const W16P = {
  black: ['8a869a 1c1b20', '55526a 08080c', 'cfc8ea', '3f66ff 9cc4ff', '0a1230'],
  white: ['96a4aa 2a2e30', '4a5760 0c1010', 'b8f0e8', '2cc4c0 bfe4ff', '04262c'],
  natural: ['8c8678 26241f', '56524a 0b0a08', 'f0dcae', 'e0a850 fff0c8', '241a0c'],
  desert: ['8a736c 2a2220', '6e5e5a 0c0a0a', 'f6bfa4', 'ff6a20 ffd08a', '3a1408'],
};
function w16p(d, key) {
  const [a, m, r1, r2, low] = W16P[key], [e0, e1] = r2.split(' '), { g } = d;
  d.all(d.lin(0, 0, 0, HH, `${m.split(' ')[1]} 000000`));
  const circle = (x, y, r) => `M${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} Z`;
  const M = circle(0, 344, 274), T = circle(356, -26, 320), B = circle(356, 700, 304);
  d.within(B, () => { d.all(d.lin(330, 400, 120, 660, `${low} ${low} 050304`)); d.blur(12, () => d.line(B, fade(e0, 0.6), 16)); }); d.blur(3, () => d.line(B, `#${e0}`, 4)); d.line(B, `#${e1}`, 1.2);
  d.within(M, () => { d.all(d.lin(60, 90, 160, 560, `${m.split(' ')[0]} ${m.split(' ')[0]} ${m.split(' ')[1]} ${m.split(' ')[1]}`)); d.blur(16, () => { d.line(M, fade('000000', 0.75), 26); }); d.blur(10, () => d.line('M-10 618 C110 618 190 550 240 470', `#${e0}`, 12)); });
  const rim = g.createLinearGradient(0, 200, 0, 620); rim.addColorStop(0, fade(r1, 0)); rim.addColorStop(0.2, fade(r1, 0.6)); rim.addColorStop(0.55, `#${e0}`); rim.addColorStop(1, `#${e1}`);
  d.blur(4, () => d.line(M, rim, 5)); d.line(M, rim, 1.6);
  d.within(T, () => { d.all(d.lin(120, 0, 330, 280, `${a.split(' ')[1]} ${a.split(' ')[0]}`)); d.blur(24, () => { d.blob(210, 20, 150, 90, a.split(' ')[1]); d.blob(330, 60, 60, 120, a.split(' ')[1]); }); d.blur(8, () => d.line(T, fade(r1, 0.55), 10)); });
  d.line(T, `#${r1}`, 1.4);
  // Twee lenzen waar de schijven over elkaar vallen
  const L1 = 'M78 102 C140 90 252 220 244 264 C236 288 170 246 128 200 C94 158 70 110 78 102 Z', L2 = 'M256 424 C262 470 170 600 98 598 C70 590 120 500 176 458 C214 430 250 416 256 424 Z';
  d.within(L1, () => { d.all(d.lin(150, 110, 170, 260, `${a.split(' ')[1]} ${a.split(' ')[0]} ${a.split(' ')[0]}`)); d.blur(9, () => { d.line('M78 102 C140 90 252 220 244 264', fade('000000', 0.8), 26); d.line('M244 264 C236 288 170 246 128 200', fade(r1, 0.8), 14); }); });
  d.blur(2, () => d.line(L1, fade(r1, 0.8), 2.4)); d.line(L1, `#${r1}`, 0.9);
  d.within(L2, () => { d.all(d.lin(190, 440, 150, 590, `0c0908 ${low}`)); d.blur(8, () => d.line(L2, `#${e0}`, 12)); });
  d.blur(3, () => d.line(L2, `#${e0}`, 4)); d.line(L2, `#${e1}`, 1.3); d.line('M250 420 C200 420 120 500 90 560 C82 580 84 592 92 598', `#${e1}`, 1);
}

/* ---------- iPhone 16e: een glazen bol met regenboogranden ---------- */
function w16e(d) {
  const { g } = d, cx = 165, cy = 340;
  d.all(d.at(g.createLinearGradient(0, 0, 0, HH), 'f6f6f8@0 d2d3d6@.14 8c8f96@.3 5d6169@.5 23262c@.66 0a0b10@.8 05060a@1'));
  const arcs = (y, r, from, to, w, a) => ['ff5a3c', 'ffc940', '6fe08a', '3aa0ff', '8a5cff'].forEach((c, i) => { g.save(); g.globalAlpha = a; d.blur(3.4, () => { g.beginPath(); g.arc(cx, y, r - (i - 2) * w * 0.6, from, to); g.strokeStyle = `#${c}`; g.lineWidth = w; g.stroke(); }); g.restore(); });
  // Zachte halo's boven en onder
  d.blur(18, () => { d.blob(60, 200, 90, 40, '9fc4e0'); d.blob(270, 200, 90, 40, '9fc4e0'); d.blob(cx, 590, 190, 60, '0e3a6e'); });
  arcs(cy, 199, -2.62, -0.52, 4.4, 0.5); d.blur(2.5, () => { g.beginPath(); g.arc(cx, cy, 200, -2.5, -0.64); g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.stroke(); });
  arcs(cy, 193, 0.48, 2.66, 5, 0.95); d.blur(3, () => { g.beginPath(); g.arc(cx, cy, 186, 0.7, 2.44); g.strokeStyle = '#e8f6ff'; g.lineWidth = 5; g.stroke(); });
  for (const [y, s, a] of [[128, 1, 0.45], [562, -1, 0.35]]) { g.save(); g.globalAlpha = a; d.blur(5, () => { for (const [c, o] of [['ff8a60', 0], ['8adfa0', 5], ['6aa8ff', 10]]) d.line(`M${20} ${y - s * (52 - o)} C80 ${y - s * (60 - o)} 150 ${y - s * 40} ${cx} ${y - s * o} C180 ${y - s * 40} 250 ${y - s * (60 - o)} 310 ${y - s * (52 - o)}`, `#${c}`, 6); }); g.restore(); }
  // De bol
  const B = `M${cx - 122} ${cy} A122 122 0 1 1 ${cx + 122} ${cy} A122 122 0 1 1 ${cx - 122} ${cy} Z`;
  d.within(B, () => { d.all(d.at(g.createLinearGradient(0, 218, 0, 462), '0a0b0e@0 3a3e46@.35 3f434c@.6 343840@.8 b8c2d0@1')); d.blur(9, () => { d.line(B, '#e8eef6', 20); d.line('M60 268 C100 214 230 214 270 268', '#0b0c10', 30); }); });
  d.line(B, 'rgba(255,255,255,.85)', 1.2);
  const V = 'M64 300 C74 262 116 232 165 232 C214 232 256 262 266 300 C268 312 250 308 236 300 C210 284 190 282 165 282 C140 282 120 284 94 300 C80 308 62 312 64 300 Z';
  d.within(V, () => { d.all(d.lin(0, 232, 0, 306, '8f929a e4e2ee ffffff')); d.blur(4, () => d.line(V, '#ffffff', 7)); }); d.blur(1.6, () => { d.line('M70 306 C84 312 112 282 165 282 C218 282 246 312 260 306', 'rgba(255,180,70,.9)', 3); });
  const E = 'M116 242 C130 224 200 224 214 242 C214 262 116 262 116 242 Z'; d.fill(E, '#050507'); d.line(E, 'rgba(230,240,250,.8)', 1.4); d.blur(2, () => d.line('M124 246 C146 234 184 234 206 246', 'rgba(90,140,255,.9)', 3));
  const S = 'M94 412 C130 424 200 424 238 412 C236 436 204 450 165 450 C126 450 96 436 94 412 Z'; d.within(S, () => { d.all(d.lin(0, 412, 0, 450, '04050a 0c2a6c 6ab0ff')); }); d.blur(1.4, () => d.line(S, 'rgba(170,210,255,.95)', 2));
}

/* ---------- iPhone 17: een bloem van doorzichtige bladen ---------- */
// [achtergrond boven, midden, onder], [blad boven: kern, midden, punt], [blad onder: kern, midden, punt], rand
const W17 = {
  black: ['b9c4d4 ececf0 ccd0dc', '10141f 3f5470 a4b0bc', '0c0a18 46425e b4b0b8', 'a4cce8'],
  white: ['c4c8dc ecebf4 dadce8', '181e22 5c707a b8c0c6', '141414 5e5c60 cac4c2', 'b4dcec'],
  mist: ['a8dce8 e4f2f6 c8d4ec', '020e50 0a6cd8 8cdcec', '04085c 1048dc a8bcf0', '7ad8ff'],
  sage: ['b4e6b0 e4f4dc cfe6c0', '001c10 129048 94dc9c', '0a2410 3c8c44 a8d49c', '8ae8d8'],
  lavender: ['c0ccee f0ecf6 dccde4', '160844 5a50cc b0acec', '1c0a38 6a48a0 d4aed0', '9cc4fc'],
};
function w17(d, key) {
  const [bg, up, dn, rim] = W17[key], { g } = d, cx = 165, cy = 341;
  d.all(d.lin(0, 0, 0, HH, bg)); d.blur(24, () => { d.blob(cx, 180, 90, 260, 'ffffff'); d.blob(cx, 560, 80, 220, 'ffffff'); d.blob(cx, cy, 240, 24, 'ffffff'); });
  // blad: punt in het midden, lengte, breedte, hoek vanaf recht omhoog
  const petal = (a, len, w, tone, alpha) => {
    const [k, m, t] = tone.split(' ');
    for (const s of [1, -1]) {
      g.save(); g.translate(cx, cy); g.rotate(s * a); const p = `M0 0 C${-w * 0.75} ${-len * 0.3} ${-w} ${-len * 0.78} ${-w * 0.16} ${-len} Q0 ${-len * 1.012} ${w * 0.16} ${-len} C${w} ${-len * 0.78} ${w * 0.75} ${-len * 0.3} 0 0 Z`;
      const q = g.createLinearGradient(0, 0, 0, -len); q.addColorStop(0, fade(k, 0.95)); q.addColorStop(0.2, fade(k, 0.62)); q.addColorStop(0.5, fade(m, 0.6 * alpha)); q.addColorStop(1, fade(t, 0.62 * alpha));
      d.fill(p, q); const l = g.createLinearGradient(0, 0, 0, -len); l.addColorStop(0, fade(rim, 0)); l.addColorStop(0.4, fade(rim, 0.5)); l.addColorStop(1, fade(rim, 0.85)); d.line(p, l, 0.9); g.restore();
    }
  };
  const flower = (tone, flip) => { const A = (x) => (flip ? Math.PI - x : x); for (const [a, len, w, o] of [[0.235, 326, 40, 0.42], [0.5, 285, 42, 0.5], [0.78, 214, 36, 0.62], [1.05, 192, 26, 0.7], [0.36, 200, 32, 0.85], [0.66, 172, 30, 0.95], [1.27, 172, 20, 0.95], [0.2, 104, 18, 0.9], [0.56, 108, 21, 1], [0.94, 98, 20, 1], [1.3, 92, 15, 1]]) petal(A(a), len, w, tone, o); };
  flower(up, false); flower(dn, true);
  d.blur(2.4, () => { g.globalAlpha = 0.8; d.fill(`M${cx} ${cy} L${cx - 5} 200 L${cx + 5} 200 Z`, '#ffffff'); d.fill(`M${cx} ${cy} L${cx - 5} 480 L${cx + 5} 480 Z`, '#ffffff'); }); d.blur(9, () => d.blob(cx, cy, 34, 20, up.split(' ')[0]));
}

/* ---------- iPhone 17e: vijf bloembladen rond een lichtpunt ---------- */
// [achtergrond midden, buiten], [blad binnen, buiten], lijn, [gloed, kern]
const W17E = {
  black: ['1c1838 05050c', '5a5596 1c1938', 'cfcaf0', 'c06ad0 ffd0f0'],
  white: ['ffffff e6e2ee', 'f3eaf4 cfc6da', '8a7ce0', 'c4d6ff a486ec'],
  pink: ['fff6f2 ffb4b0', 'ffd2cc ff8a90', 'b85a40', 'ff9cee e45cd8'],
};
function w17e(d, key) {
  const [bg, leaf, line, core] = W17E[key], { g } = d, cx = 165, cy = 338, [l0, l1] = leaf.split(' '), [c0, c1] = core.split(' ');
  d.all(d.rad(cx, cy, 60, 420, bg));
  const R = 149, at = (i) => (-0.72 + i * 1.2566) - Math.PI / 2;
  for (let i = 0; i < 5; i++) {
    const a = at(i) + 0.9, x = cx + Math.cos(a) * R * 1.06, y = cy + Math.sin(a) * R * 1.06, p = `M${x - R * 1.06} ${y} A${R * 1.06} ${R * 1.06} 0 1 1 ${x + R * 1.06} ${y} A${R * 1.06} ${R * 1.06} 0 1 1 ${x - R * 1.06} ${y} Z`;
    g.save(); g.globalAlpha = 0.62; const q = g.createLinearGradient(cx, cy, cx + Math.cos(a) * 250, cy + Math.sin(a) * 250); q.addColorStop(0, fade(l0, 0.2)); q.addColorStop(0.5, fade(l0, 0.85)); q.addColorStop(0.8, `#${l1}`); q.addColorStop(1, `#${l1}`); d.fill(p, q); g.restore();
  }
  for (let i = 0; i < 5; i++) {
    const a = at(i) + 0.9, r = R * 1.06, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    d.blur(5, () => { g.beginPath(); g.arc(x, y, r, a + Math.PI, a + Math.PI * 1.98); g.strokeStyle = fade(l1, 0.55); g.lineWidth = 8; g.stroke(); });
    g.beginPath(); g.arc(x, y, r, a + Math.PI * 0.86, a + Math.PI * 2.02); const q = g.createRadialGradient(cx, cy, 10, cx, cy, 235); q.addColorStop(0, `#${line}`); q.addColorStop(1, fade(line, 0.75)); g.strokeStyle = q; g.lineWidth = 1.2; g.stroke();
  }
  d.blur(12, () => { d.blob(cx, cy, 104, 104, c0); d.blob(cx, cy, 60, 60, c0); }); d.blur(3, () => d.blob(cx, cy, 26, 26, c1)); if (key === 'black') d.blur(1, () => d.blob(cx, cy, 11, 11, 'ffffff'));
  for (let i = 0; i < 5; i++) { const a = at(i) + 0.55; for (const s of [-1, 1]) { const u = a + s * 0.26; d.line(`M${cx} ${cy} Q${cx + Math.cos(u) * 34} ${cy + Math.sin(u) * 34} ${cx + Math.cos(a) * 66} ${cy + Math.sin(a) * 66}`, fade(line, 0.65), 0.9); } }
}

/* ---------- iPhone Air: kussens van glas ---------- */
// [linksboven boven, onder], [rechtsboven boven, onder], [middenstuk boven, onder], donkere lijn, lichte lijn
const WAIR = {
  black: ['1e1a1a 3a3231', '2a2626 4a4240', '2c2726 060505', '8a7478', '000000'],
  white: ['ccd6d6 e2e8e6', 'b8bab6 dcdedb', 'd6d8d4 ffffff', '47534f', 'ffffff'],
  gold: ['ddd4c0 f4eee0', 'bcb4a6 ddd6ca', 'dcd4c8 fdf9f4', '5a4030', 'ffffff'],
  blue: ['a4c6de cddde6', '93abbf bccbd6', 'ccdbe4 fdfeff', '0f4a78', 'ffffff'],
};
function wAir(d, key) {
  const [a, b, m, dark, hi] = WAIR[key], noir = key === 'black';
  d.all(d.lin(0, 200, 0, HH, `${m}`));
  const A = 'M-10 -10 H170 C196 6 206 26 206 60 V170 C206 190 212 208 226 222 C232 228 200 228 196 228 H70 C34 228 10 206 10 160 V-10 Z', B = 'M170 -10 C196 6 206 26 206 60 V166 C206 200 232 224 264 224 C300 224 322 198 322 160 V-10 Z';
  const C = 'M70 340 C36 340 10 366 10 396 C10 428 36 449 74 449 H258 C306 449 322 480 322 520 V-0 L322 280 C322 318 298 340 258 340 Z', D = 'M10 500 C14 540 40 560 72 560 H196 C204 560 206 566 206 576 V620 C208 650 224 672 250 680 H0 V500 Z';
  d.fill(B, d.lin(260, 0, 260, 224, b)); d.within(B, () => d.blur(9, () => d.line('M264 224 C300 224 322 198 322 160', fade(hi, noir ? 0.3 : 0.8), 12)));
  d.fill(A, d.lin(60, 40, 120, 228, a)); d.within(A, () => d.blur(8, () => { d.line('M10 40 V160 C10 206 34 228 70 228', fade(hi, noir ? 0.2 : 0.75), 14); }));
  d.fill('M10 396 C10 366 36 340 70 340 H258 L322 340 V449 H74 C36 449 10 428 10 396 Z', d.lin(0, 340, 0, 449, noir ? '1c1818 0c0a0a' : `${m.split(' ')[0]} ${m.split(' ')[1]}`));
  d.fill(D, d.lin(0, 560, 0, 680, noir ? '161212 080606' : `${a.split(' ')[1]} ffffff`));
  // Elke naad: zachte schaduw, donkere lijn en een lichtstreep ernaast
  const seam = (p, dx, dy) => { const { g } = d; d.blur(5, () => { g.save(); g.translate(dx * 5, dy * 5); d.line(p, fade(dark, 0.3), 7); g.restore(); }); { g.save(); g.translate(-dx * 1.8, -dy * 1.8); d.line(p, fade(hi, noir ? 0.35 : 0.95), 2); g.restore(); } d.line(p, fade(dark, 0.92), 1.5); };
  seam('M166 8 C194 14 206 30 206 60 V166 C206 200 232 224 264 224', -1, 0.1); seam('M10 176 C12 208 36 228 70 228 H256 C300 228 322 256 322 284 C322 318 298 340 258 340 H70 C36 340 10 366 10 396 C10 428 36 449 74 449 H258 C300 449 320 472 322 504', 0, -1);
  seam('M10 516 C16 546 40 560 72 560 H194 C203 560 206 565 206 574 V612 C206 644 222 668 252 676', 0.4, 0.9);
}

/* ---------- iPhone 17 Pro: gloeiende buizen ---------- */
// [lijn, gloed], [boven boven, boven onder], [vlak boven, vlak onder], [warm]
const W17P = {
  silver: ['d9f4fa 3aa6c4', '04141e 0c3a4e', '02080c 1290c8', 'c8a888'],
  orange: ['ffd0a4 f0761c', '1a0a02 5a2606', '1c0802 b84a12', 'c86a28'],
  blue: ['dfe4ff 5c6cd8', '0a1228 2c3462', '06081e 2c48c4', 'a8623a'],
};
function w17p(d, key) {
  const [ln, top, slab, warm] = W17P[key], [c, glow] = ln.split(' '), { g } = d;
  d.all('#010102');
  const A = 'M0 64 H262 C278 64 287 74 287 92 V152 C287 170 278 178 262 178 H52 C20 180 10 208 10 240 V64 Z', cap = 'M62 20 C40 24 34 52 66 52 H262 C294 52 300 70 300 92 V160 C300 184 290 191 266 191 H70 C24 194 24 240 36 262 C30 280 14 290 10 330 V20 Z';
  d.fill('M0 0 H330 V52 H66 C34 52 40 24 62 20 Z', d.lin(0, 0, 0, 60, `${top.split(' ')[1]} ${top.split(' ')[0]}`));
  d.fill('M298 60 C304 90 300 170 304 188 C314 176 320 150 320 60 Z', fade(glow, 0.3)); d.fill(A, d.lin(150, 60, 150, 180, top));
  d.within(A, () => d.blur(13, () => { d.line('M0 178 H262 C278 178 287 170 287 152', `#${glow}`, 12); }));
  const pill = 'M78 216 H270 C300 214 318 190 318 160 M270 246 H78 C56 246 56 216 78 216'; d.fill('M78 216 H280 C300 214 316 206 320 190 V250 C310 248 300 246 280 246 H78 C56 246 56 216 78 216 Z', d.lin(0, 216, 0, 246, `${top.split(' ')[1]} ${top.split(' ')[0]}`));
  // Het grote vlak: van diep donker naar een lichte horizon, met warm licht eronder
  const P1 = 'M58 280 H268 C290 282 294 298 292 312 C290 334 270 336 246 336 C216 338 214 352 200 370 L204 371 H56 C48 350 42 320 42 300 C42 286 48 280 58 280 Z';
  d.within(P1, () => { d.all(d.at(g.createLinearGradient(0, 280, 0, 371), `${slab.split(' ')[0]}@0 ${slab.split(' ')[0]}@.45 ${slab.split(' ')[1]}@.86 ffffff@1`)); });
  d.within('M52 371 H206 C236 392 262 420 276 440 V452 H42 Z', () => { const q = g.createLinearGradient(0, 369, 0, 452); d.at(q, `ffffff@0 fff4ec@.12 ${warm}@.3 ${fade(warm, 0.35)}@.6 rgba(0,0,0,0)@1`); d.blur(7, () => d.fill('M58 369 H204 C236 392 256 420 268 452 H50 Z', q)); });
  const P2 = 'M64 485 H262 C278 485 284 494 284 508 C284 530 276 560 270 575 H60 C54 560 48 530 48 508 C48 494 52 485 64 485 Z';
  d.within(P2, () => d.all(d.at(g.createLinearGradient(0, 485, 0, 576), `${slab.split(' ')[0]}@0 ${slab.split(' ')[0]}@.4 ${slab.split(' ')[1]}@.84 ffffff@1`)));
  d.blur(8, () => { const q = g.createLinearGradient(0, 573, 0, 630); d.at(q, `ffffff@0 fff4ec@.16 ${warm}@.4 rgba(0,0,0,0)@1`); d.fill('M62 574 H268 L262 640 H68 Z', q); });
  d.blur(7, () => { d.blob(312, 380, 26, 30, warm); d.blob(320, 372, 12, 14, 'ffffff'); d.blob(12, 640, 14, 40, glow); d.blob(320, 640, 14, 40, glow); d.blob(20, 60, 14, 26, 'ffffff'); d.blob(304, 60, 10, 26, 'ffffff'); d.blob(318, 236, 8, 14, 'ffffff'); });
  const lines = ['M290 22 H62 C36 24 34 52 66 52 H262 C296 52 300 74 300 92 V156 C300 184 288 191 264 191 H70 C22 194 26 236 36 268', 'M0 64 H262 C278 64 287 74 287 92 V152 C287 170 278 178 262 178 H52 C20 182 10 210 10 250', 'M306 40 C312 70 300 120 304 172 C300 194 288 200 266 200 H78 C36 200 32 262 78 263 H262 C300 263 318 290 318 316 C318 336 296 348 262 358 C240 364 252 382 270 400 C304 436 320 462 318 520',
    pill, 'M270 246 C300 246 310 254 318 232', 'M58 280 H268 C290 282 294 298 292 312 C290 334 270 336 246 336 C216 338 212 352 200 370 M56 371 C48 350 42 320 42 300 C42 286 48 280 58 280', 'M292 344 C288 354 270 354 246 360 C222 366 230 384 248 402 C268 424 286 440 276 452 H56 C36 456 40 420 26 352 C20 380 14 440 12 560', 'M64 485 H262 C278 485 284 494 284 508 C284 530 276 560 270 575 M60 575 C54 560 48 530 48 508 C48 494 52 485 64 485', 'M36 268 C14 280 10 300 10 340 M10 560 C10 640 20 656 52 656 H280 C312 656 320 636 320 520', 'M30 640 C40 664 60 668 80 668 H250 C280 668 296 662 304 640'];
  for (const p of lines) { d.blur(5, () => d.line(p, fade(glow, 0.8), 6)); d.blur(1.2, () => d.line(p, `#${c}`, 2.6)); d.line(p, '#ffffff', 1); }
}

/* ---------- iPhone 18 Pro: gevouwen banen ---------- */
const W18P = { black: '242426 38383a c8c8ca', silver: 'cfcfcd e0e0de ffffff', glacier: 'bcc8dc cfd9ea ffffff', burgundy: '3f1d22 6a363d ffb4bc' };
function w18p(d, key) {
  const [lo, md, hi] = W18P[key].split(' '), { g } = d; let s = 5;
  d.all(d.lin(0, 0, 330, HH, `${md} ${lo} ${md} ${lo}`));
  const folds = ['M10 172 C18 128 50 107 92 107 H202 C204 86 196 62 186 46', 'M202 107 C202 118 198 122 190 122 H129 C128 114 130 107 140 107', 'M129 122 C134 180 168 218 224 220 H272 C300 220 316 200 320 176', 'M129 122 H226 C276 122 304 100 318 56', 'M10 300 C20 246 50 221 92 220 H272', 'M10 372 C20 350 40 340 64 340 H266 C300 340 316 318 320 290', 'M266 340 C300 342 316 356 320 384', 'M10 494 C20 470 40 459 66 459 H262 C290 460 306 466 318 486', 'M126 459 C178 466 202 500 202 557 H92 C48 558 20 580 10 628', 'M202 557 C202 568 198 573 190 573 H129 C128 564 132 557 140 557', 'M129 573 H222 C272 572 306 556 318 516', 'M129 573 C132 626 156 654 188 668'];
  const under = [['M10 172 C18 128 50 107 92 107 H202 V170 H10 Z', 107], ['M129 122 H340 V200 H129 Z', 122], ['M10 300 C20 246 50 221 92 220 H340 V300 H10 Z', 220], ['M10 372 C20 350 40 340 64 340 H340 V420 H10 Z', 340], ['M10 494 C20 470 40 459 66 459 H340 V530 H10 Z', 459], ['M10 628 C20 580 48 558 92 557 H202 V640 H10 Z', 557], ['M129 573 H340 V650 H129 Z', 573]];
  for (const [p, y] of under) { const q = g.createLinearGradient(0, y, 0, y + 74); q.addColorStop(0, fade(hi, key === 'black' ? 0.3 : 0.5)); q.addColorStop(0.3, fade(md, 0.55)); q.addColorStop(1, fade(lo, 0)); d.fill(p, q); }
  d.blur(16, () => { for (const y of [90, 205, 322, 440, 540, 640]) d.line(`M40 ${y} H300`, fade(lo, 0.55), 22); });
  folds.forEach((p) => { d.blur(7, () => d.line(p, fade(hi, 0.42), 9)); d.blur(1.6, () => d.line(p, fade(hi, 0.7), 2.6)); d.line(p, fade(hi, key === 'black' ? 0.75 : 0.95), 0.8); });
  grain(d, 'M0 0H330V680H0Z', 5000, key === 'black' || key === 'burgundy' ? 'ffffff' : '5a6478', 0.09, (s += 3), [0, 0, HW, HH], 0.8);
}

/* ---------- iPhone Duo: bergen achter een duin ---------- */
// lucht, [verre berg, dichtbij], [zand licht, zand donker], sterren
const WDUO = {
  white: ['a4c2dc c0d2dc e0dccc f0d9b8 f2d4a8', 'a89882 74695a 4c443a', 'e6d6bc c0a886 8c7456', 0],
  night: ['0e2038 1c2c4c 3f3a5e 8a5c78 c08088', '5e535c 3a363e 1c1b20', '6e5a68 4a3c4a 241d28', 1],
};
function wDuo(d, key) { // vlak van 330 x 460
  const [sky, hill, sand, stars] = WDUO[key], [h0, h1, h2] = hill.split(' '), [s0, s1, s2] = sand.split(' '), { g } = d;
  let s = 9; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  d.all(d.lin(0, 0, 0, 230, sky));
  if (stars) for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.25 + rnd() * 0.6})`; g.beginPath(); g.arc(rnd() * 330, rnd() * 130, 0.35 + rnd() * 0.5, 0, 7); g.fill(); }
  // Bergkam: een grillige lijn met vouwen die naar beneden lopen
  const ridge = (pts, rough, c0, c1, base) => {
    const line = []; for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.max(2, Math.round((x1 - x0) / 5)); for (let k = 0; k < n; k++) line.push([x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n + (rnd() - 0.5) * rough]); } line.push(pts.at(-1));
    const p = `M${line.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join(' L')} L340 ${base} L-10 ${base} Z`, q = g.createLinearGradient(0, Math.min(...pts.map((v) => v[1])), 0, base); q.addColorStop(0, `#${c0}`); q.addColorStop(1, `#${c1}`); d.fill(p, q);
    d.within(p, () => d.blur(0.5, () => { for (let i = 0; i < 260; i++) { const [x, y] = line[Math.floor(rnd() * line.length)], top = y + rnd() * rnd() * 90, dir = rnd() > 0.45 ? 1 : -1, l = 14 + rnd() * 34; g.beginPath(); g.moveTo(x + rnd() * 6, top); g.lineTo(x + dir * l * (0.5 + rnd() * 0.4), top + l); g.lineTo(x + dir * l * 0.15, top + l * (1 + rnd() * 0.4)); g.closePath(); g.fillStyle = dir > 0 ? fade(h2, 0.3) : fade(h0, 0.2); g.fill(); } }));
  };
  ridge([[-10, 172], [16, 160], [44, 168], [70, 172], [96, 164], [130, 182], [150, 168], [176, 176], [206, 170], [250, 178], [300, 168], [340, 176]], 4, h0, h0, 300);
  ridge([[-10, 214], [30, 200], [66, 208], [96, 176], [120, 184], [146, 200], [190, 188], [226, 210], [262, 188], [300, 176], [340, 206]], 6, h1, h1, 330);
  ridge([[-10, 236], [30, 226], [72, 200], [110, 200], [150, 214], [184, 250], [230, 262], [262, 240], [300, 262], [340, 270]], 7, h2, h1, 360);
  // Duin met windribbels
  const D = 'M-10 262 C60 286 120 320 180 338 C196 330 260 340 340 352 V480 H-10 Z', E = 'M-10 262 C70 290 150 346 220 372 C270 392 310 404 340 410 V480 H-10 Z';
  d.fill(D, d.lin(200, 330, 330, 430, `${s0} ${s1}`)); d.fill(E, d.lin(40, 280, 150, 470, `${s0} ${s1} ${s2}`));
  d.within(E, () => { for (let i = 0; i < 46; i++) { const y = 286 + i * 6; g.beginPath(); g.moveTo(-10, y + 20); for (let x = -10; x <= 340; x += 12) g.lineTo(x, y + (x + 10) * 0.16 + Math.sin(x * 0.07 + i * 0.8) * 2.2 + (rnd() - 0.5) * 1.6 + 12); g.strokeStyle = fade(i % 2 ? s2 : s0, 0.2); g.lineWidth = 1.6; g.stroke(); } });
  d.blur(1, () => d.line('M-10 262 C70 290 150 346 220 372 C270 392 310 404 340 410', fade(s0, 0.7), 1.4));
}

const DRAW = { 14: w14, '14p': w14p, 15: w15, '15p': w15p, 16: w16, '16p': w16p, '16e': w16e, 17: w17, '17e': w17e, air: wAir, '17p': w17p, '18p': w18p, duo: wDuo };
/** Lichte achtergronden krijgen een donkere klok. */
export const darkClockApple = (design, key) => design === '15' || (design === '16e') || (design === '17') || (design === '17e' && key !== 'black') || (design === 'air' && key !== 'black') || (design === '18p' && /silver|glacier/.test(key)) || (design === 'duo' && key === 'white');
/** Tekent op een vlak van w x h beeldpunten dat precies het hele front bedekt. */
export function iphoneWall(g, w, h, design, key) {
  const high = design === 'duo' ? 460 : HH;
  g.save(); g.scale(w / HW, h / high); const d = kit(g); d.k = w / HW; DRAW[design](d, key); g.restore();
}
