/*
 * De ruggen van de Nothing Phones vanaf de (2): platen, groeven en lintkabels onder doorzichtig glas.
 * Getekend in mm, van achteren gezien, nagemeten op Nothings eigen 3D-modellen (nothing.wiki). De lichten zijn losse onderdelen (lights.js).
 */
const TAU = Math.PI * 2;
const random = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/** Puntjesletters: zeven rijen van vijf puntjes, elke rij als getal. */
const DOT = {
  A: '14 17 17 31 17 17 17', C: '14 17 16 16 16 17 14', D: '30 17 17 17 17 17 30', E: '31 16 16 30 16 16 31', G: '14 17 16 19 17 17 14', H: '17 17 17 31 17 17 17', I: '14 4 4 4 4 4 14', L: '16 16 16 16 16 16 31', M: '17 27 21 21 17 17 17', N: '17 25 21 21 21 19 17', O: '14 17 17 17 17 17 14', P: '30 17 17 30 16 16 16', T: '31 4 4 4 4 4 4', Y: '17 17 10 4 4 4 4',
  p: '0 0 30 17 30 16 16', h: '16 16 30 17 17 17 17', o: '0 0 14 17 17 17 14', n: '0 0 30 17 17 17 17', e: '0 0 14 17 31 16 14', a: '0 0 14 1 15 17 15', b: '16 16 30 17 17 17 30', r: '0 0 22 25 16 16 16', l: '12 4 4 4 4 4 14', i: '4 0 12 4 4 4 14', t: '8 8 28 8 8 8 6', '(': '2 4 8 8 8 4 2', ')': '8 4 2 2 2 4 8', ':': '0 4 0 0 0 4 0', '.': '0 0 0 0 0 4 4', ',': '0 0 0 0 4 4 8', '+': '0 4 4 31 4 4 0',
  0: '14 17 19 21 25 17 14', 1: '4 12 4 4 4 4 14', 2: '14 17 1 6 8 16 31', 3: '31 2 4 2 1 17 14', 4: '2 6 10 18 31 2 2', 5: '31 16 30 1 1 17 14', 6: '6 8 16 30 17 17 14', 7: '31 1 2 4 8 8 8', 9: '14 17 17 15 1 2 12',
};
/** Schrijft een regel van h hoog en w lang (0 = vanzelf), met ronde of vierkante puntjes. */
function dotText(g, text, h, w = 0, square = false) {
  const u = h / 7, n = text.length * 6 - 1, sx = w ? w / n : u * 0.92; let x = 0;
  for (const ch of text) { (DOT[ch] ?? '').split(' ').forEach((row, j) => { for (let i = 0; i < 5; i++) if ((+row >> (4 - i)) & 1) { if (square) g.fillRect(x + i * sx, j * u, sx * 0.84, u * 0.84); else { g.beginPath(); g.ellipse(x + (i + 0.5) * sx, (j + 0.5) * u, sx * 0.44, u * 0.44, 0, 0, TAU); g.fill(); } } }); x += sx * 6; }
}

/** Tekengereedschap voor één rug. */
function tools(g, pale, soft = 1) {
  const P = (d) => (d instanceof Path2D ? d : new Path2D(d)), dk = (a) => (pale ? `rgba(40,40,46,${a})` : `rgba(0,0,0,${Math.min(1, a * 1.15)})`), lt = (a) => (pale ? `rgba(255,255,255,${a})` : `rgba(196,206,224,${a * 0.3})`);
  g.lineJoin = 'round'; g.lineCap = 'butt';
  const k = {
    P, dk, lt, pale,
    fill(d, col) { g.fillStyle = col; g.fill(P(d)); },
    line(d, col, w = 0.12) { g.strokeStyle = col; g.lineWidth = w; g.stroke(P(d)); },
    clip(d, draw) { g.save(); g.clip(P(d)); draw(); g.restore(); },
    /** Naad tussen twee platen: een donkere lijn met licht eronder. */
    seam(d, a = 0.75, w = 0.16) { g.save(); g.translate(0.1, 0.12); k.line(d, lt(0.75), w * 0.9); g.restore(); k.line(d, dk(a), w); },
    /** Verhoogde plaat met een schaduw en een lichte bovenrand. */
    plate(d, col, { a = 0.4, drop = 0.28, blur = 6 } = {}) { g.save(); g.shadowColor = dk((pale ? 1 : 1.8) * drop * soft); g.shadowBlur = blur; g.shadowOffsetY = 3; if (col) k.fill(d, col); g.restore(); k.clip(d, () => { g.translate(0.06, 0.14); k.line(d, lt(0.8), 0.2); }); k.line(d, dk(a), 0.12); },
    /** Verzonken vlak: schaduw langs de bovenrand. */
    sink(d, col, a = 0.45) { if (col) k.fill(d, col); k.clip(d, () => { g.save(); g.shadowColor = dk(0.4); g.shadowBlur = 6; g.shadowOffsetY = 3; k.line(d, dk(a), 0.3); g.restore(); }); g.save(); g.translate(0.04, 0.12); k.line(d, lt(0.7), 0.14); g.restore(); k.line(d, dk(a * 0.8), 0.1); },
    circle: (x, y, r) => { const p = new Path2D(); p.arc(x, y, r, 0, TAU); return p; },
    box: (x0, y0, x1, y1, r = 0.3) => { const p = new Path2D(); p.roundRect(x0, y0, x1 - x0, y1 - y0, r); return p; },
    /** Fijne ribbels, vlak of schuin. */
    ribs(d, step = 0.36, ang = 0, a = 1) { k.clip(d, () => { g.translate(38, 80); g.rotate(ang); for (let y = -110; y < 110; y += step) { g.fillStyle = dk((pale ? 0.09 : 0.3) * a); g.fillRect(-110, y, 220, step * 0.4); g.fillStyle = lt((pale ? 0.75 : 0.5) * a); g.fillRect(-110, y + step * 0.45, 220, step * 0.3); } }); },
    /** Groeven rond een punt. */
    rings(d, x, y, r0, r1, step = 0.5, a = 1) { k.clip(d, () => { for (let r = r0; r < r1; r += step) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.lineWidth = step * 0.36; g.strokeStyle = dk((pale ? 0.11 : 0.42) * a); g.stroke(); g.beginPath(); g.arc(x, y, r + step * 0.42, 0, TAU); g.strokeStyle = lt((pale ? 0.8 : 0.55) * a); g.stroke(); } }); },
    /** Raster van puntjes. */
    grid(d, [x0, y0, x1, y1], step = 0.5, a = 1, r = 0.13) { k.clip(d, () => { for (let y = y0, j = 0; y < y1; y += step * 0.8, j++) for (let x = x0 + (j % 2) * step * 0.5; x < x1; x += step) { g.fillStyle = dk((pale ? 0.16 : 0.5) * a); g.fillRect(x, y, r, r); g.fillStyle = lt(0.6 * a); g.fillRect(x + r * 0.8, y + r * 0.9, r, r); } }); },
    /** Schroef met een geribbelde kop in een donker gat. */
    screw(x, y, r = 1.35, col) { g.fillStyle = dk(0.85); g.beginPath(); g.arc(x, y, r + 0.18, 0, TAU); g.fill(); const q = g.createRadialGradient(x - r * 0.35, y - r * 0.4, 0.05, x, y, r); (col ?? (pale ? ['#e9e9ea', '#a9aaac', '#6a6b6f'] : ['#5f6166', '#2e2f33', '#111114'])).forEach((s, i) => q.addColorStop(i / 2, s)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.strokeStyle = 'rgba(20,20,24,.75)'; g.lineWidth = r * 0.22; g.beginPath(); for (let i = 0; i < 3; i++) { const a = 0.4 + (i * Math.PI) / 3; g.moveTo(x - Math.cos(a) * r * 0.5, y - Math.sin(a) * r * 0.5); g.lineTo(x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5); } g.stroke(); },
    /** Gladde stift: donkergrijs met een geribbelde kop. */
    pin(x, y, r = 1.4, col = pale ? '#747577' : '#17181b') { g.fillStyle = dk(0.8); g.beginPath(); g.arc(x + 0.05, y + 0.1, r + 0.18, 0, TAU); g.fill(); g.strokeStyle = lt(0.9); g.lineWidth = 0.16; g.beginPath(); g.arc(x, y, r - 0.02, 0, TAU); g.stroke(); k.fill(k.circle(x, y, r - 0.12), col); k.clip(k.circle(x, y, r - 0.12), () => { for (let i = -r; i < r; i += 0.26) { g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(x - r, y + i, r * 2, 0.1); } }); },
    /** Een regel van onder naar boven. */
    up(x, y, draw) { g.save(); g.translate(x, y); g.rotate(-Math.PI / 2); draw(); g.restore(); },
    /** Het woordmerk, de regels met het model, de afvalbak en het CE-teken. */
    marks({ logo: [lx, ly, lw, lh = 2.2], at: [x, y], model, name, ink, text = ink, ce = 145, uk = false }) {
      g.fillStyle = ink; k.up(lx, ly, () => dotText(g, 'NOTHING', lh, lw)); g.fillStyle = text;
      [[name, 0], [`MODEL: ${model}`, 1.32], ['NOTHING TECHNOLOGY LIMITED', 2.64], ['LONDON, ENGLAND', 3.96]].forEach(([t, d], i) => k.up(x + d, y, () => dotText(g, t, 1.02, t.length * [0.66, 0.66, 0.77, 0.77][i], true)));
      // Afvalbak met een kruis erdoor, daaronder het CE-teken in omtrek
      const cx = x + 2.5, cy = uk ? y + 8.7 : y + 3.6; g.strokeStyle = text; g.lineWidth = 0.17; g.beginPath(); g.moveTo(cx - 3, cy - 3); g.lineTo(cx + 3, cy + 3); g.moveTo(cx - 3, cy + 3); g.lineTo(cx + 3, cy - 3); g.stroke(); g.lineWidth = 0.2; g.beginPath(); g.moveTo(cx - 1.9, cy - 1.7); g.lineTo(cx + 2.35, cy - 1.35); g.lineTo(cx + 2.35, cy + 0.85); g.lineTo(cx - 1.9, cy + 1.25); g.closePath(); g.moveTo(cx - 1.9, cy - 2); g.lineTo(cx - 1.9, cy + 1.6); g.moveTo(cx - 1.9, cy - 1.6); g.quadraticCurveTo(cx - 2.6, cy - 0.3, cx - 1.9, cy + 1.2); g.rect(cx - 2.65, cy - 0.6, 0.3, 0.7); g.moveTo(cx - 1.5, cy - 1.7); g.lineTo(cx - 1.5, cy - 2); g.lineTo(cx - 1, cy - 2); g.lineTo(cx - 1, cy - 1.7); g.stroke(); g.fillRect(cx - 1, cy - 0.9, 0.34, 1); g.beginPath(); g.arc(cx + 1.95, cy - 1.35, 0.42, 0, TAU); g.stroke(); g.beginPath(); g.arc(cx + 1.95, cy - 1.35, 0.16, 0, TAU); g.fill();
      const arc = (Y, bar) => { g.beginPath(); g.moveTo(cx - 2.5, Y); g.lineTo(cx - 2.5, Y + 0.15); g.arc(cx, Y + 0.15, 2.5, Math.PI, 0, true); g.lineTo(cx + 2.5, Y); g.lineTo(cx + 1.8, Y); g.lineTo(cx + 1.8, Y + 0.15); if (bar) { g.arc(cx, Y + 0.15, 1.8, 0, Math.PI / 2 - 0.2); g.lineTo(cx + 0.36, Y + 0.45); g.lineTo(cx - 0.36, Y + 0.45); g.lineTo(cx - 0.36, Y + 1.9); g.arc(cx, Y + 0.15, 1.8, Math.PI / 2 + 0.2, Math.PI); } else g.arc(cx, Y + 0.15, 1.8, 0, Math.PI); g.lineTo(cx - 1.8, Y); g.closePath(); g.stroke(); }; g.lineWidth = 0.14; arc(ce - 1.6, true); arc(ce + 2);
      if (uk) { g.lineWidth = 0.34; k.up(uk[0], uk[1], () => { g.beginPath(); g.moveTo(0.2, 0.2); g.lineTo(0.2, 1.3); g.arc(1.1, 1.3, 0.9, Math.PI, 0, true); g.lineTo(2, 0.2); g.moveTo(2.7, 0.2); g.lineTo(2.7, 2.25); g.moveTo(4.5, 0.2); g.lineTo(2.8, 1.25); g.lineTo(4.5, 2.25); g.moveTo(2, 2.95); g.lineTo(1.2, 2.95); g.arc(1.2, 3.95, 1, -Math.PI / 2, Math.PI / 2, true); g.lineTo(2, 4.95); g.moveTo(2.7, 4.95); g.lineTo(2.7, 3.85); g.arc(3.6, 3.85, 0.9, Math.PI, 0); g.lineTo(4.5, 4.95); g.moveTo(2.7, 4.3); g.lineTo(4.5, 4.3); g.stroke(); }); }
    },
  };
  return k;
}

/** Nothing Phone (3): drie kolommen met platen, de geribbelde schijf rechts en de ronde deksels. */
function nothing3(g, W, H, c, { pale }) {
  const k = tools(g, pale), { fill, line, seam, plate, sink, box, circle, clip, dk, lt } = k, t = pale ? { rim: '#dcdcdb', a: '#d5d3d0', b: '#dad8d5', c: '#d8d6d3', dark: '#c9c5c2', lip: '#e2e1e0', disc: '#dcdad7' } : { rim: '#201e1e', a: '#2f2b2b', b: '#322e2e', c: '#2e2a2a', dark: '#272323', lip: '#393434', disc: '#312d2d' };
  fill(`M-5 -5 H${W + 5} V${H + 5} H-5 Z`, t.rim); g.save(); g.translate(-0.6, 0);
  const tray = 'M4.6 12.6 Q4.6 4 13.2 4 H64 Q72.2 4 72.2 12.6 V148 Q72.2 156.6 63.6 156.6 H13.2 Q4.6 156.6 4.6 148 Z'; fill(tray, t.b);
  clip(tray, () => {
    // Boven: het geribbelde vlak met de telelens, het ronde deksel en het vak van de Glyph Matrix
    k.ribs('M4 4 H30 L22 27 H4 Z'); fill('M12 27 L23 16 L30 4 H42 C48 8 50 12 50 18 V27 Z', t.b); plate('M11 6.4 C15 2.4 24 2.6 25.3 10.9 C25.4 13.2 24 15 22 16.8 L15.4 23 L7 14 Z', pale ? '#cfcacb' : '#3c3737', { drop: 0.3 }); fill(circle(19, 10.2, 3.2), pale ? '#d9d6d5' : '#454347'); k.pin(19, 10.2, 0.9, pale ? '#b5b3b1' : '#6d6b70');
    k.ribs('M42 4 H72.4 V27 H50.2 V16 C50 11 47 6 42 4 Z'); seam('M50.1 27.2 V15 C50 10 46.6 5.4 40.6 4', 0.5); seam('M4.6 24.8 H6.2 V26.6 L8.8 27.4 H21.6 V25.4 Q21.6 24.7 22.4 24.7 H26 Q27.1 24.7 27.1 26 V27.6 H70 Q72 27.6 72.2 25', 0.8, 0.22); plate(box(21.8, 25.1, 26.8, 26.8, 0.8), t.lip, { drop: 0.1 });
    plate(circle(38.4, 15.4, 10.5), pale ? '#dbd8d5' : '#383333', { drop: 0.35 }); { const ring = 'M27.9 15.5 A10.5 10.5 0 0 0 48.9 15.5 H47.6 C46.4 15.5 46.4 17 46.2 18 A8.2 8.2 0 0 1 30.6 18 C30.3 17 30.3 15.5 29.2 15.5 Z'; fill(ring, pale ? '#d2ccc8' : '#2c2828'); k.ribs(ring, 0.4, 0, 0.8); seam('M27.9 15.5 H29.2 C30.3 15.5 30.3 17 30.6 18 A8.2 8.2 0 0 0 46.2 18 C46.4 17 46.4 15.5 47.6 15.5 H48.9', 0.45); }
    sink(circle(38.4, 15.5, 1.9), pale ? '#d3cfc9' : '#4a484b'); k.pin(8, 7.7, 1.4); k.pin(27.5, 6, 1.45); k.pin(70.2, 6, 1.4);
    // Twee vlakken rond de camera's en de rode stip van de opname
    fill('M4.6 28 H26.8 V50 H4.6 Z', t.dark); { const r = random(811); for (let i = 0; i < 2600; i++) { g.fillStyle = i % 2 ? lt(0.35) : dk(0.07); g.fillRect(4.6 + r() * 22.2, 28 + r() * 22, 0.12, 0.12); } } fill('M27.2 28 H48.4 Q49.6 28 49.6 29.4 V50 H27.2 Z', t.b); seam('M49.7 50 V29.4 Q49.6 28.2 48.6 28.2', 0.6, 0.22); seam('M26.95 27.8 V156.4', 0.85, 0.2); seam('M4.6 50.2 H49.8', 0.75, 0.2); seam('M49.75 50.4 V72.6 M49.75 72.6 V125', 0.8, 0.2); fill(box(27.3, 46.1, 31.3, 50, 0.1), '#9d1b26');
    // De grote schijf met groeven
    const disc = 'M50 27.8 H59.6 V29.6 C67 34 72.2 41.6 72.2 50 A22.6 22.6 0 0 1 50 72.6 Z'; fill(disc, t.disc); k.rings(disc, 49.8, 50, 1, 24, 0.52); seam('M59.6 29.8 C67.4 34 72.2 41.6 72.2 50 A22.6 22.6 0 0 1 50 72.6', 0.6, 0.16); fill('M50.2 49.5 H61.6 V49.9 H50.2 Z', dk(0.75)); sink('M59.7 27.8 H72.2 V40.2 H70 C67.6 34.6 64.4 31.6 59.7 29.6 Z', t.c); plate(box(66, 28.6, 71.7, 33.7, 0.9), t.lip, { drop: 0.2 }); k.pin(68.8, 31, 0.95, pale ? '#c3c1bf' : '#4d4b4f');
    // Linkerkolom
    fill('M4.6 50.4 H26.8 V72.7 H4.6 Z', pale ? '#d1cecb' : '#292525'); fill('M4.6 72.7 H26.8 V95 H4.6 Z', pale ? '#d5d2cf' : '#2f2b2b'); { const w = 'M4.6 60.5 H8.6 A2 2 0 0 1 10.2 63.6 L4.6 69.4 Z'; fill(w, t.dark); k.ribs(w); line(w, dk(0.4), 0.1); plate(circle(8.6, 62.5, 1.75), t.lip, { drop: 0.3 }); }
    seam('M4.6 98.4 H8.6 Q9.4 98.4 9.4 99.2', 0.6); plate('M4.7 98.7 H7.6 V121 Q7.4 124.6 4.7 124.6 Z', t.b, { drop: 0.25 }); seam('M4.7 124.8 H5.4', 0.7); k.pin(7, 153.4, 1.45);
    // Middenkolom
    fill('M27.1 50.4 H49.6 V117 H27.1 Z', pale ? '#d3d0cd' : '#2c2828'); seam('M27.2 117.2 H49.9 M27.3 122.7 H49.8', 0.7, 0.16); fill('M27.3 117.4 H49.7 V122.6 H27.3 Z', t.lip); sink(box(23.5, 123.3, 24.9, 127.8, 0.7), t.a); plate(box(23.6, 123.3, 24.8, 125.6, 0.6), t.lip, { drop: 0.1 }); seam('M25.2 124.9 H27', 0.8); for (const x of [30.1, 33.8]) { sink(circle(x, 125.6, 1.1), t.a, 0.5); k.ribs(circle(x, 125.6, 1), 0.3); } k.ribs('M47 122.9 H49.6 V125.6 Z', 0.4); seam('M49.7 125.4 V139', 0.75); seam('M27.2 139.3 H48.8 Q49.7 139.3 49.7 140.4 V156.4', 0.6);
    { const u = 'M29.7 156.4 V147 Q29.9 141.6 36.4 141.6 H41 Q47.2 141.6 47.2 147 V156.4 Z'; sink(u, t.b, 0.5); k.ribs(u, 0.42, 0, 0.9); fill(box(40.6, 144.1, 44, 147.3, 1.5), t.b); line(box(40.6, 144.1, 44, 147.3, 1.5), dk(0.3), 0.1); k.pin(43.4, 145.8, 1.4); k.pin(32, 153.8, 1.45); plate(circle(45, 153.9, 1.5), t.lip, { drop: 0.15 }); sink(box(36, 153.5, 41.2, 154.2, 0.15), t.a); }
    // Rechterkolom: ronde deksels, de hoekplaat met golven en de kleine naden
    seam('M57.8 71.4 V94.8 L56.6 95.8 A1.4 1.4 0 1 0 57.9 96.6', 0.7, 0.16); fill('M58 72 H72.2 V95.6 H58 Z', pale ? '#d3ced0' : '#2b2727'); plate(circle(65.2, 74.8, 6), t.lip, { drop: 0.5 }); line('M64 80.8 V81.8 M66.2 80.8 V81.8', dk(0.7), 0.16); sink(circle(65.2, 88.8, 6.3), pale ? '#d8d5d3' : '#2e2c2f', 0.35); for (const [x, y] of [[61.1, 84.9], [68.9, 92.6]]) { g.save(); g.translate(x, y); g.rotate(-0.8); plate(box(-1.1, -0.6, 1.1, 0.6, 0.3), t.lip, { drop: 0.2 }); g.restore(); } seam('M58.2 95.8 H72.2 V82', 0.6); line(circle(70.7, 66.6, 1.2), dk(0.18), 0.1);
    plate('M72.2 98.4 H71.6 Q69.3 98.6 69.3 101 V122.4 Q69.6 124.6 72.2 124.6 Z', t.b, { drop: 0.25 }); seam('M57.6 156.4 V150 M57.6 139.4 V127.1 H72.2', 0.65); seam('M57.6 139.4 A6.4 6.4 0 0 0 57.6 150', 0.6);
    { const w = 'M57.8 127.3 H67.6 V137.4 H57.8 Z'; fill(w, pale ? '#d4d0cd' : '#332e2e'); clip(w, () => { for (let r = 2; r < 16; r += 0.8) { g.beginPath(); g.arc(58, 127, r, 0, TAU); g.strokeStyle = r % 1.6 < 0.8 ? dk(0.13) : lt(0.5); g.lineWidth = 0.16; g.stroke(); } }); } fill('M67.7 127.2 H72.2 V156.4 H60 L63.8 152 V140 L67.7 137.6 Z', pale ? '#dad7d5' : '#2c2828'); seam('M67.8 127.2 H69.2 M67.8 127.2 V138.6', 0.75); seam('M63.7 140.6 V146.4', 0.7); line(circle(70.8, 130, 0.75), dk(0.45), 0.12);
    k.marks({ logo: [7.3, 139.6, 12.8, 2.35], at: [62.9, 139.2], name: 'phone (3)', model: 'A024', ink: pale ? '#17171a' : '#08080a', ce: 147.6 });
  });
  line(tray, dk(0.55), 0.16); g.restore();
}

/** Een lijn op vaste afstanden van een pad: brede strepen over elkaar heen, van buiten naar binnen. */
function contours(k, g, area, path, far, step, a = 1) {
  k.clip(area, () => { g.lineCap = 'butt'; g.lineJoin = 'round'; for (let d = far; d > 0.1; d -= step) for (const [o, c] of [[0, k.dk((k.pale ? 0.13 : 0.4) * a)], [0.13, k.lt((k.pale ? 0.95 : 0.6) * a)], [0.3, k.base]]) { g.lineWidth = Math.max(0.02, (d - o) * 2); g.strokeStyle = c; g.stroke(k.P(path)); } });
}

/** Nothing Phone (2): de grote geribbelde schijf van de oplader met de lichtbogen eromheen. Nagemeten op een rechte persfoto. */
function nothing2(g, W, H, c, { pale, skin: t }) {
  const k = tools(g, pale), { fill, line, seam, plate, sink, box, circle, clip, dk, lt } = k;
  fill(`M-5 -5 H${W + 5} V${H + 5} H-5 Z`, t.rim); const tray = 'M3.4 11.6 Q3.4 3.6 11.4 3.6 H64.8 Q72.8 3.6 72.8 11.6 V150.8 Q72.8 158.8 64.8 158.8 H11.4 Q3.4 158.8 3.4 150.8 Z'; fill(tray, t.low);
  clip(tray, () => {
    // Boven: het camerahoekje, de geweven middenplaat en de hoek met de halve schijf
    const top = 'M21.5 3 H63 V10.5 L46.1 29.6 V37.4 H26.2 V14 A11.6 11.6 0 0 0 21.5 5.6 Z'; plate(top, t.plate, { drop: 0.3 }); k.grid(top, [21.6, 3.6, 63, 37.4], 0.5, 1.1); seam('M63.1 3.6 V10.6 L46.2 29.7 V37.4', 0.85, 0.2); line(circle(49.8, 14.7, 6), dk(0.3), 0.3); g.save(); g.translate(0.1, 0.2); line(circle(49.8, 14.7, 6), lt(0.5), 0.2); g.restore();
    const cam = 'M3 3 H21.4 V5.5 A11.6 11.6 0 0 1 26.1 14.4 V39.2 C22 39.8 18 41.6 14.8 44.1 H3 Z'; plate(cam, t.plate, { drop: 0.3 }); seam('M21.5 3.6 V5.6 A11.6 11.6 0 0 1 26.2 14.4 V39.2 C22 39.8 18 41.6 14.8 44.2 H3.4', 0.85, 0.2); line('M4.4 14.5 A10.05 10.05 0 0 1 24.5 14.5 V29.9 A10.05 10.05 0 0 1 4.4 29.9 Z', dk(0.5), 0.16); sink(circle(5.9, 41, 1.35), t.plate, 0.35);
    fill(circle(72.6, 26.2, 11.2), t.plate); plate(circle(72.6, 26.2, 11.1), t.plate, { drop: 0.6, a: 0.7 }); fill('M69.1 25.7 H72.8 V26.8 H69.1 Z', t.red); seam('M61.6 29.6 V37.4', 0.5); plate(circle(55.7, 32.9, 3.5), t.lid, { drop: 0.4 }); sink(box(54.75, 31, 56.75, 34.4, 0.7), t.low, 0.8); plate(circle(30.5, 17.1, 2.75), t.lid, { drop: 0.6 }); sink(box(28.3, 21.4, 32.5, 29.6, 2.1), pale ? '#e9e8e4' : '#6b6d70', 0.8); k.pin(30.3, 16.8, 0.6, pale ? '#9a9b9d' : '#a9abb0');
    // De grote plaat met de schijf
    const main = 'M3 44.6 H14.9 C18.2 42 22.4 40 26.4 39.4 V37.8 H73 V121.4 H61.8 V124.8 H26.4 V123 C17.8 120.4 10 114.8 3 107 Z'; plate(main, t.plate, { drop: 0.45, a: 0.7 }); k.grid(main, [3.4, 37.8, 72.8, 124.8], 0.5, 1); fill('M27.4 37.4 H34.7 V38.4 H27.4 Z M34.8 36.7 H41.4 V37.7 H34.8 Z M34.8 124.2 H41.4 V125.2 H34.8 Z', dk(0.8));
    { const disk = new Path2D(); const a = Math.acos(31.3 / 37.8); disk.arc(38.1, 80.9, 37.8, Math.PI + a, TAU - a); disk.arc(38.1, 80.9, 37.8, a, Math.PI - a); disk.closePath(); plate(disk, t.disc, { drop: 0.3, a: 0.8 }); clip(disk, () => { for (let r = 10.4; r < 38; r += 0.62) { g.beginPath(); g.arc(38.1, 80.9, r, 0, TAU); g.lineWidth = 0.22; g.strokeStyle = dk(pale ? 0.13 : 0.5); g.stroke(); g.beginPath(); g.arc(38.1, 80.9, r + 0.27, 0, TAU); g.strokeStyle = lt(pale ? 0.85 : 0.8); g.lineWidth = 0.2; g.stroke(); }
      const q = g.createConicGradient(-Math.PI / 2, 38.1, 80.9); (pale ? [[0, 'rgba(255,255,255,.5)'], [0.12, 'rgba(255,255,255,0)'], [0.25, 'rgba(90,90,96,.12)'], [0.4, 'rgba(255,255,255,.3)'], [0.52, 'rgba(255,255,255,0)'], [0.75, 'rgba(90,90,96,.12)'], [0.9, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,.5)']] : [[0, 'rgba(170,178,194,.3)'], [0.09, 'rgba(120,128,142,.06)'], [0.25, 'rgba(0,0,0,.12)'], [0.38, 'rgba(170,178,194,.2)'], [0.5, 'rgba(120,128,142,.08)'], [0.75, 'rgba(0,0,0,.1)'], [0.9, 'rgba(170,178,194,.16)'], [1, 'rgba(170,178,194,.3)']]).forEach(([o, col]) => q.addColorStop(o, col)); g.fillStyle = q; g.fillRect(3, 40, 70, 84); }); }
    plate(circle(38.1, 80.9, 10), t.hub, { drop: 0.2, a: 0.9 }); seam('M69.5 79.6 H68.2 A1.45 1.45 0 1 0 67.2 83.8 L69.4 88.6', 0.8); sink(circle(66.8, 82.4, 0.9), t.disc, 0.6); sink(box(63.8, 40.7, 68.4, 45.2, 0.5), t.low, 0.8); for (const y of [42.9, 46.5]) sink(circle(70.8, y, 1.05), t.plate, 0.35); sink(circle(59.4, 122.4, 0.95), t.plate, 0.4); sink(circle(5.5, 113.9, 0.65), t.plate, 0.5);
    // Onder: de lintkabel in een S en de platen rond de streep
    const foot = 'M26.4 124.8 H61.8 C68 125.4 72.8 130 72.8 136 V159 H22.6 V130.2 Z'; plate(foot, t.foot, { drop: 0.45 }); fill('M61.8 121.4 H73 V136 C72.4 129.8 68 125.2 61.8 124.8 Z', t.low);
    const S = 'M3.4 109 L11.6 116.2 Q12.6 117.2 12.6 119 V145 C12.6 146 13.4 146 13.4 145 V135.6 C13.4 128.6 17 125.2 24.2 124.9 L26.2 124.9 L22.7 130.2 V152.6 Q22.7 158.8 16.4 158.8 H3.4 Z'; plate(S, t.band, { drop: 0.45, a: 0.7 }); k.base = t.band; contours(k, g, S, 'M13 119 V145.4 M13.1 145.4 V136 C13.1 130 17.4 128 26.6 128', 8.6, 0.85, 0.5); g.save(); g.lineCap = 'round'; line('M13 129 V145.6', dk(0.9), 0.55); g.restore();
    const lower = 'M22.8 140 H35 V152.4 A3.1 3.1 0 0 0 41.2 152.4 V148 L46.5 141.8 H73 V160 H22.8 Z'; plate(lower, t.plate, { drop: 0.15, a: 0.8 }); seam('M22.8 140 H34.9 V152.5 A3.15 3.15 0 0 0 41.2 152.5 V148 L46.5 141.8 H72.8', 0.85, 0.2); plate('M35.1 138 H41.1 V152.4 A3 3 0 0 1 35.1 152.4 Z', t.foot, { drop: 0, a: 0 }); fill('M35.2 136 H41 V141 H35.2 Z', t.foot); sink(box(50.3, 141.8, 61.7, 144.3, 0.9), t.low, 0.8); line('M54.7 158.8 V155.6 Q54.7 153.4 57.2 153.4 Q59.7 153.4 59.7 155.6 V158.8 M54.7 156.4 H59.7', dk(0.7), 0.16); seam('M64.6 158.8 V152.6 Q64.6 149 68 149 H72.8', 0.7);
    for (const [x, y] of [[27.1, 5.7], [70.1, 7.4], [29.6, 143.5], [31.7, 155.8], [5.9, 155.8], [67.7, 156.6]]) k.screw(x, y, 1.3, t.screw);
    k.marks({ logo: [6.9, 146.6, 12.7, 2.6], at: [65.4, 133.4], name: 'phone (2)', model: 'A065', ink: t.ink, text: t.small, ce: 148.3, uk: [65.4, 138.7] });
  });
  line(tray, dk(0.7), 0.2);
}

/** Nothing Phone (2a) en (2a) Plus: de schijf rond de camera's en de brede lintkabel in een S. */
function nothing2a(g, W, H, c, { pale, skin: t }) {
  const k = tools(g, pale || t.soft, 0.8), { fill, line, seam, plate, sink, box, circle, clip, dk, lt } = k;
  fill(`M-5 -5 H${W + 5} V${H + 5} H-5 Z`, t.rim); g.save(); g.translate(-0.5, 0); const tray = 'M4 13 Q4 3.4 13.6 3.4 H64 Q73.6 3.4 73.6 13 V148.8 Q73.6 158.4 64 158.4 H13.6 Q4 158.4 4 148.8 Z'; fill(tray, t.panel);
  clip(tray, () => {
    // Bovenste helft: raster van puntjes met gaatjes en de schijf
    fill('M3 3 H74 V68.2 H3 Z', t.panel); k.grid('M3 3 H74 V68.2 H3 Z', [3.4, 3.4, 74, 68.2], 0.5, 0.8); const disc = circle(38.7, 35.7, 27.95); plate('M26.9 11 V7.4 A2 2 0 0 1 30.5 6.4 L31.6 7.6 H51.4 V3 H27 Z M26.8 3 H51.6 V7.7 H32 L30.6 6.4 A2.2 2.2 0 0 0 26.8 7.4 Z', null, { drop: 0 });
    fill('M26.9 11 V7.6 A2.1 2.1 0 0 1 30.6 6.5 L31.8 7.7 H51.7 V11 L60 20 H26.9 Z', t.disc); seam('M10.9 33 C11.6 24 18 15.6 25.6 11 Q26.9 10.4 26.9 9.2 V7.6 A2.1 2.1 0 0 1 30.6 6.5 L31.8 7.7 H51.5 V3.4', 0.5, 0.14); plate(disc, t.disc, { drop: 0.35, a: 0.6 }); k.rings(disc, 38.7, 35.7, 14, 28, 0.55, t.etch ?? 1); 
    for (const [x, y] of [[47.2, 12.2], [47.2, 59.1]]) sink(circle(x, y, 1.15), t.disc); fill(circle(57, 22.8, 3.4), t.disc); line(circle(57, 22.8, 3.4), dk(0.12), 0.1);
    // Lichte hoekplaat rechtsboven
    plate('M52 3 H74 V19.7 H61.8 C59.4 16 56 13 52 10.9 Z', t.corner, { drop: 0.2, a: 0.5 }); sink(box(55, 6.2, 58.4, 7.6, 0.7), t.corner); sink(box(62.6, 5.9, 64.5, 7.9, 0.2), t.corner); sink(circle(66.6, 6.9, 0.9), t.corner); fill(circle(63.5, 14.4, 2.4), t.disc); k.fill(circle(63.5, 14.4, 0.7), '#1c1d20'); seam('M61.8 19.8 H68.6 A1.8 1.8 0 0 1 72 19.8 H74', 0.4);
    // Gaatjes, sleuven en schroeven links
    for (const [x, y, w, h] of [[15, 7, 3.3, 4], [6.9, 14.4, 1.4, 1.9], [9.2, 14.4, 1.4, 1.9], [6.4, 51.6, 2.9, 2.9], [9.4, 56.2, 1.9, 2.4], [7.1, 61.4, 2.4, 2.4], [49.4, 5.4, 1.4, 1.4]]) sink(box(x - w / 2, y - h / 2, x + w / 2, y + h / 2, Math.min(w, h) * (w > 1.5 || w === h ? 0.5 : 0.25)), t.disc);
    sink('M3.6 28.6 H6 Q8 28.6 8 31 V40.4 Q8 42.8 6 42.8 H3.6 Z', t.low); k.grid(circle(66.7, 55.8, 3.4), [63, 52, 70.4, 59.6], 0.5, 1.1); line(circle(66.7, 55.8, 3.4), dk(0.14), 0.12); sink('M74 49.6 H73 V57.2 H74 Z', t.low); fill('M67.6 62 H73.8 V68.2 H67.6 Z', t.red); sink(box(48.5, 66.2, 55.2, 69.6, 1.1), t.disc);
    for (const [x, y] of [[8.1, 7.5], [28.8, 7.4], [6.4, 19.8], [6.4, 45.2], [70.3, 19.8]]) k.screw(x, y, 1.3, t.screw);
    // Onderste helft
    fill('M3 68.4 H74 V160 H3 Z', t.low); k.ribs('M3 68.4 H56 V111 H3 Z', 0.4, Math.PI / 2, 0.5); fill('M3 68 H74 V68.7 H3 Z', t.disc); seam('M3 68.2 H74', 0.6);
    plate('M55.3 68.7 H74 V87 H72.2 C70.6 79 63 71.6 55.3 70.4 Z', t.mid, { drop: 0.15 }); for (const x of [68.3, 70.6]) sink(box(x - 0.75, 72.3, x + 0.75, 74.2, 0.5), t.mid); fill('M30 113 H60 L66 109.6 L68 110.7 H74 V139 H30 Z', t.mid); seam('M65.8 109.6 L67.4 110.7 H73.4', 0.5); sink('M4 87 H5.2 V104 H4 Z', t.mid); sink('M74 103 H73 V110.6 H74 Z', t.low);
    const band = 'M6.3 68.7 V70 C7.5 82.6 16.4 92.3 28.4 92.7 H49.6 A0.35 0.35 0 0 1 49.6 93.4 H28.4 C22.4 93.4 19.6 94.8 17.4 96.9 L11 103.6 Q9.8 104.8 8.2 104.8 H3.6 V158.6 H24.4 Q26.2 158.6 26.2 156.6 V141.8 Q26.2 140.3 27.8 140.3 H47.8 Q49.2 140.3 49.2 138.6 A1 1 0 0 1 51.2 138.6 V138.5 H62 V135.4 Q61.6 129.3 56 129.2 H30.4 Q26.4 129 26.4 125 V120.2 L30.5 115.9 H50 A22.55 22.55 0 0 0 50 70.6 H30.2 Q28.5 70.6 28.5 68.7 Z';
    plate(band, t.band, { drop: 0.35, a: 0.5 }); k.base = t.band; const P1 = 'M6.3 60 V70 C7.5 82.6 16.4 92.3 28.4 93 H49.6 H28.4 C22.4 93.2 19.6 94.8 17.4 96.9 L11 103.6 Q9.8 104.8 8.2 104.8 H-4', P2 = 'M61 104.5 H26.6 L15.6 115 V170', P3 = 'M50 115.9 H30.5 L26.4 120.2 V125 Q26.4 129.2 30.4 129.2 H56 Q62 129.4 62 135.4 V150';
    clip(band, () => { contours(k, g, 'M3 68 H75 V120 H30 L27 104.5 L12 118 H3 Z', P1, 23, 0.782, t.etch ?? 1); contours(k, g, 'M27 104.7 L15 116 V160 H20.6 V116.6 L30 107.6 Z', P2, 12, 0.782, t.etch ?? 1); fill('M3 112.4 H10 L15 114 V135 H3 Z', t.band); contours(k, g, 'M3 112.4 H10 L15 114 V134 H3 Z', 'M-4 113 H8 Q10.6 113 10.6 116 V126 Q10.6 127.6 9 127.6 H-4', 4.4, 0.782, t.etch ?? 1); contours(k, g, 'M20.6 116.6 L31 106.4 V116 H63 V141 H20.6 Z', P3, 11, 0.782, t.etch ?? 1); });
    fill('M3.6 134.6 H14.6 V158.6 H3.6 Z M15.6 141 H26.2 V158.6 H15.6 Z', t.band); k.grid('M4.4 134.8 H14 V157.8 H4.4 Z M15.8 141 H25.8 V157.8 H15.8 Z M4.8 116.2 H10.4 V127.2 H4.8 Z M42 137.8 H48.4 V140 H38 Z', [4.4, 116, 49, 158], 0.52, (t.etch ?? 1) * 0.8); clip(band, () => fill('M26.4 140.3 H49 V160 H26.4 Z', t.low));
    // De groeven tussen de banen
    const slot = (d, w = 0.75) => { g.save(); g.lineCap = 'round'; line(d, dk(0.4), w + 0.16); line(d, t.slot, w); g.translate(0.04, 0.1); g.restore(); }; slot('M17.4 70.7 C18.6 77.6 22.4 81.6 28.4 81.6 H49.8 A11.45 11.45 0 0 1 49.8 104.5 H27.4 Q26 104.5 25 105.5 L16.2 113.8 Q15.1 114.8 15.1 116.2 V147.2'); slot('M28.6 93.05 H49.5', 0.7); slot('M4.2 115.9 H5.7 M4.2 127.4 H5.7', 0.6);
    // Deksel van de laadprint en de hoek ernaast
    plate('M27.8 140.3 H49 V139.5 H51.2 V158.6 H26.2 V141.8 Q26.2 140.3 27.8 140.3 Z', t.low, { drop: 0.3 }); k.ribs('M26.6 141 H51 V158.6 H26.6 Z', 0.42, Math.PI / 2, 0.45); plate('M51.3 139 H74 V159 H51.3 Z', t.mid, { drop: 0.2 }); seam('M62.4 129.6 V138.4 H73.4', 0.35, 0.12); g.save(); g.translate(57, 152.2); g.rotate(-0.86); sink(box(-2.1, -0.75, 2.1, 0.75, 0.75), t.mid); g.restore(); for (const x of [51.3, 72.8]) sink(box(x, 147.9, x + 0.7, 149.3, 0.1), t.low);
    for (const [x, y] of [[30.9, 142], [32.4, 155.1], [45, 155.1], [66, 142]]) k.screw(x, y, 1.3, t.screw);
    k.marks({ logo: [8.9, 146.3, 12.2, 2.2], at: [64.4, 133.8], name: t.plus ? 'phone (2a) plus' : 'phone (2a)', model: t.plus ? 'A142P' : 'A142', ink: t.ink, text: t.small, ce: 147.1, uk: [64.5, 138.9] });
  });
  line(tray, dk(0.5), 0.16); g.restore();
}

/** Nothing Phone (3a) Pro: de grote cameraschijf en de lintkabel die naar beneden afbuigt. */
function nothing3ap(g, W, H, c, { pale, skin: t }) {
  const k = tools(g, false, 1), { fill, line, seam, plate, sink, box, circle, clip, dk, lt } = k;
  fill(`M-5 -5 H${W + 5} V${H + 5} H-5 Z`, t.rim); g.save(); g.translate(-0.8, 0); const tray = 'M4.7 13 Q4.7 4 13.8 4 H65.4 Q74.6 4 74.6 13 V150.6 Q74.6 159.7 65.4 159.7 H13.8 Q4.7 159.7 4.7 150.6 Z'; fill(tray, t.low);
  clip(tray, () => {
    fill('M4 3 H75 V69.8 H4 Z', t.panel); k.grid('M4 3 H75 V69.8 H4 Z', [4.8, 4, 74.4, 69.8], 0.68, 1.5, 0.2); seam('M26.4 4 V12 M26.4 6.6 A2.4 2.4 0 0 1 30.4 6.6 L32 8.2 H51.4 Q52.2 8.2 52.2 7.4 V4', 0.8); for (const x of [47.4, 50]) sink(circle(x, 6.3, 0.75), t.low);
    plate('M52.6 4 H74.2 V21.4 H52.6 Z', t.corner, { drop: 0.3 }); sink(box(55.3, 7, 56.8, 9.9, 0.7), t.low); fill(circle(65.5, 13.8, 2.6), t.boss); k.screw(65.5, 13.8, 0.6, ['#c9cacc', '#8a8b8e', '#4a4b4f']); sink(circle(71.4, 8.4, 1.8), t.corner);
    for (const [x, y, w, h] of [[14.4, 9.5, 4.8, 5], [9.4, 14.4, 2.8, 3.8], [9.6, 59.4, 3, 3], [7.1, 64.4, 2.2, 2.3], [20.4, 67, 1.8, 1.8], [23.6, 67, 1.9, 1.7]]) sink(box(x - w / 2, y - h / 2, x + w / 2, y + h / 2, x > 23 ? 0.4 : Math.min(w, h) / 2), t.low); sink('M4 29.4 H5.6 Q7 29.4 7 31.2 V43 Q7 44.6 5.6 44.6 H4 Z', t.low); sink('M75 52 H72.9 V57 H75 Z', t.low); sink(box(49.6, 66.4, 59.4, 67.6, 0.6), t.low, 0.8);
    fill('M69.2 64.8 H74.2 V69.8 H69.2 Z', t.tab); fill('M4 69.7 H75 V70.4 H4 Z', dk(0.75)); { const q = g.createRadialGradient(39.8, 38.4, 26, 39.8, 39.4, 33); q.addColorStop(0, 'rgba(0,0,0,.75)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(6, 6, 66, 63); }
    // Onderste helft
    k.ribs('M27.8 143.4 H75 V160 H27.8 Z', 0.44, Math.PI / 2, 0.5); fill('M4 93.6 H27.6 V160 H4 Z', t.panel); seam('M27.7 93.6 V159.7', 0.85, 0.2); seam('M27.7 143.3 H51.4 M62.8 143.3 H74.6', 0.8); plate(circle(10.4, 76, 5.4), t.disc, { drop: 0.7 }); for (const [x, y] of [[13.2, 73.3], [7.7, 78.8]]) { g.save(); g.translate(x, y); g.rotate(0.75); fill(box(-0.75, -0.45, 0.75, 0.45, 0.05), t.low); g.restore(); }
    for (const [x, y, r] of [[8.8, 98.5, 1.2], [8.8, 102.3, 1.2], [22.7, 133.5, 1]]) sink(circle(x, y, r), t.low, 0.8); for (const [x, y] of [[68.1, 73.1], [71.3, 76.1]]) sink(circle(x, y, 1.4), t.low, 0.4);
    // Smalle kabel in het midden
    const cable = 'M27.9 93.5 H43.4 V124.4 Q43.4 126 45 126 H51.4 V141.1 H45 C35 140.6 28.4 133.6 27.9 124 Z'; plate(cable, t.band, { drop: 0.4 }); k.base = t.band; contours(k, g, cable, 'M43.4 90 V124.4 Q43.4 126 45 126 H54', 15.4, 0.7, 0.7); k.grid('M28.8 94 H30.8 V107 H28.8 Z M40.8 118 H42.8 V127 L46 128.6 H42.4 L40.8 125 Z', [28.8, 94, 46.4, 129], 0.52, 1.6, 0.2);
    // De brede kabel met de geborstelde banen
    const wide = 'M16.4 70.7 H26.2 V72.4 Q26.4 73.2 27 73.2 Q27.7 73.2 27.7 72.4 V70.7 H53 C66 71 74.2 80 74.2 93 V121.1 H66 L64.2 120.6 L62 118.8 A0.8 0.8 0 0 0 60.8 119.8 L62.8 122 V159.4 H51.4 V95.4 H53 A1.1 1.1 0 0 0 53 93.4 H5.1 V82 H16.4 Z'; plate(wide, t.wide, { drop: 0.6, a: 0.6 }); k.base = t.wide;
    clip(wide, () => { const inner = 'M5 90.3 H28.4 L31 89.5 H52.6 Q55 89.8 55.2 92.6 V108 C55.6 114 60 119.6 66 121.1 H76'; contours(k, g, 'M54 70 H75 V121.2 H55 Z', 'M50 89.5 H52.6 Q55 89.8 55.2 92.6 V108 C55.6 114 60 119.6 66 121.1 H76', 19, 0.62, 0.75);
      const lines = (list, from, turn) => { g.lineCap = 'butt'; for (const y of list) { g.beginPath(); g.moveTo(5, y); g.lineTo(from, y); g.lineTo(from + 3, y + turn); g.lineTo(28.2, y + turn); g.lineTo(31, y); g.lineTo(53, y); g.strokeStyle = lt(1); g.lineWidth = 0.2; g.stroke(); g.save(); g.translate(0, 0.2); g.strokeStyle = dk(0.4); g.lineWidth = 0.1; g.stroke(); g.restore(); } }; lines([82.8, 83.25, 83.7, 84.15, 84.5], 16.8, 0.95); lines([86.3, 86.75, 87.2, 87.65, 88.1, 88.9, 89.3, 89.7].map((y) => y - 0.6), 24.4, 0.6);
      for (const [y, x] of [[73.8, 26.4], [74.3, 26.1], [74.9, 25.8], [76.1, 25], [76.6, 24.6], [77.2, 24.2], [78.4, 23.4], [78.9, 23], [79.5, 22.6], [80.4, 21.8], [81, 21.2], [81.6, 20.6]]) { const p = `M${x - 7.2 + (y - 73) * 0.2} 70.7 C${x - 7} ${y - 1} ${x - 2} ${y} ${x + 2} ${y} H53`; line(p, lt(1), 0.2); } line(inner, dk(0.3), 0.1);
      for (const q of [98, 98.6, 99.2, 99.7, 106.2, 106.7, 107.9, 108.4, 108.9, 109.5, 110, 110.6, 112.2, 112.8, 113.4, 113.9, 116.4, 116.9, 117.5, 118, 118.5, 119.2, 119.7, 120.2]) line(`M${q < 101 ? 71.6 : q < 115 ? 68.4 + (q - 110) * -0.3 : 66} ${q} H74.2`, lt(1.1), 0.2);
      k.grid('M27.9 71.2 H53 C62 71.4 71 78 73.8 90 V97.4 H71.6 C71.4 84 64.4 74.4 53 73.2 H27.9 Z M6.8 90.8 H28.6 L31.2 89.8 H53 Q54.8 90.4 54.8 92.8 V136.8 H52 V95.4 L53.6 95 Q55 93.6 53 92.8 H6.8 Z M54.8 114.8 L62.2 122 V136.8 H59.2 V139.6 H55.2 V136.8 H52 V114.8 Z', [6.8, 71, 74, 139.6], 0.52, 1.9, 0.22); });
    fill('M51.5 140.6 H62.8 V159.4 H51.5 Z', t.foot); for (const x of [53.9, 60.3]) sink(box(x - 0.5, 137.6, x + 0.5, 139.7, 0.1), t.low); for (const [x, y] of [[57.6, 151.8], [52.6, 155.5], [56.4, 155.5]]) { line(circle(x, y, 1.05), lt(1.2), 0.12); line(circle(x, y, 0.65), dk(0.4), 0.1); } seam('M58.4 159.4 V156.6 Q58.4 155.8 59.2 155.8 H60.4', 0.6); sink(box(47.7, 144.7, 50.2, 152.1, 0.5), t.low, 0.3); sink(box(37, 156.6, 42, 157.2, 0.1), t.low, 0.8);
    sink('M4.6 121 H8 Q8.8 121.2 8.8 121.8 Q8.6 122.2 7.4 122.2 V130 Q7 130.8 6 130.8 H4.6 Z', t.low); k.grid('M5 122 H7 V130.4 H5 Z', [5, 122, 7.2, 130.4], 0.52, 1.6, 0.2); sink(circle(71.7, 102.3, 1.2), t.wide, 0.7); fill(circle(45.9, 156.8, 1.35), t.panel); k.ribs('M63 121.6 H74.6 V160 H63 Z', 0.44, Math.PI / 2, 0.5); line('M63 126 H74.4 V120', lt(0.5), 0.1);
    const dull = t.pin; for (const [x, y] of [[8.3, 7.2], [28.3, 7.6], [7, 21.3], [7, 48.5], [71.4, 8.4], [32.6, 145.2], [68.5, 145.4], [33.1, 156.8], [70, 156.8]]) k.pin(x, y, 1.45, dull);
    k.marks({ logo: [9.1, 147.6, 12, 2.1], at: [65.9, 139.5], name: 'phone (3a) pro', model: 'A059P', ink: t.ink, ce: 148.4 });
  });
  line(tray, dk(0.7), 0.2); g.restore();
}

/** Nothing Phone (3a) Lite: een vlakke rug met een groot deksel met puntjes. */
function nothing3al(g, W, H, c, { pale, skin: t }) {
  const k = tools(g, pale, 0.8), { fill, line, seam, plate, sink, box, circle, clip, dk, lt } = k;
  fill(`M-5 -5 H${W + 5} V${H + 5} H-5 Z`, t.rim); g.save(); g.translate(-0.8, 0); const tray = 'M4.5 13 Q4.5 3.8 13.6 3.8 H66 Q75 3.8 75 13 V151 Q75 160.2 66 160.2 H13.6 Q4.5 160.2 4.5 151 Z'; fill(tray, t.panel);
  clip(tray, () => {
    fill('M75.2 25.8 H31 C25.6 25.8 22 29.4 22 35 V129.4 C22 135 25.6 138.5 31 138.5 H75.2 Z', t.gap); seam('M75.2 138.5 H31 C25.6 138.5 22 135 22 129.4 V35 C22 29.4 25.6 25.7 31 25.7 H75.2', 0.6, 0.17);
    const lid = 'M32 27.8 H67.4 C72 27.8 75 31 75 36 V128 C75 133 72 136.4 67.4 136.4 H32 C27.4 136.4 24 133 24 128 V36 C24 31 27.4 27.8 32 27.8 Z'; plate(lid, t.panel, { drop: 0.25, a: 0.35 }); k.grid(lid, [24.4, 34, 75, 136], 0.62, 0.75, 0.16);
    plate(box(42.1, 30.2, 56.7, 34.1, 1), t.panel, { drop: 0.1, a: 0.3 }); fill('M43.5 31.6 H55.4 V33.2 H54.9 V32.1 H44 V33.2 H43.5 Z', dk(0.7)); fill('M44 34 H55 V34.4 H44 Z', t.panel); sink(circle(28.5, 131.9, 2.5), t.gap, 0.3); fill('M49 136.4 H64.7 V138.6 H49 Z', t.lip); fill('M48.7 136.5 H49.1 V138.6 H48.7 Z M64.6 136.5 H65 V138.6 H64.6 Z', dk(0.8)); { const q = g.createLinearGradient(0, 138.6, 0, 146.4); q.addColorStop(0, t.panel); q.addColorStop(1, t.lip); clip('M40 138.7 H75 V147 H40 Z', () => { g.fillStyle = q; g.beginPath(); g.arc(56.9, 138.2, 7.9, 0, TAU); g.fill(); }); }
    fill('M70 20.6 H75 V25.6 H70 Z', t.red); sink(box(6.2, 18.7, 8.8, 23.9, 1.3), t.panel, 0.3); for (const y of [19.9, 22.9]) { line(circle(7.5, y, 0.8), dk(0.3), 0.12); line(circle(7.5, y, 0.4), dk(0.25), 0.1); }
    for (const [x, y] of [[28.5, 5.5], [45.2, 144.2], [70.5, 144.2]]) { sink(circle(x, y, 1.5), t.panel, 0.3); sink(circle(x, y, 0.45), t.panel, 0.4); } for (const [x, y] of [[7.5, 156.4], [46.1, 157.3]]) sink(circle(x, y, 1.5), t.panel, 0.3);
    for (const [x, y] of [[71.2, 6.9], [60.5, 12], [20.7, 19], [5.6, 47.6], [32.2, 48.9], [73.8, 47.6], [5.6, 146], [33.3, 157.3], [69.7, 158.4]]) { sink(circle(x, y, 1.5), t.gap, 0.45); fill(circle(x, y, 1.27), '#14181a'); fill(circle(x, y + 0.05, 1.18), '#1e2427'); }
    k.marks({ logo: [10.6, 127, 12.5, 2.2], at: [67.5, 120], name: 'phone (3a) lite', model: 'A001T', ink: t.ink, ce: 128.8 });
  });
  line(tray, dk(0.5), 0.15); g.restore();
}

/** Nothing Phone (4a): de ovale spoel rond de camera's en het grote verhoogde vlak eronder. */
function nothing4a(g, W, H, c, { pale, skin: t }) {
  const k = tools(g, pale, 0.8), { fill, line, seam, plate, sink, box, circle, clip, dk, lt } = k;
  fill(`M-5 -5 H${W + 5} V${H + 5} H-5 Z`, t.rim); g.save(); g.translate(-0.55, 0); const tray = 'M4.3 13 Q4.3 3.8 13.4 3.8 H65.2 Q74.3 3.8 74.3 13 V151 Q74.3 160.2 65.2 160.2 H13.4 Q4.3 160.2 4.3 151 Z'; fill(tray, t.panel);
  clip(tray, () => {
    fill('M4 3.8 H75 V54.2 H4 Z', t.panel); k.ribs('M4.6 16 H12 L10 21 L9 27 L10 34 L20 45 V54 H4.6 Z M27.2 4 H74 V15.6 H65.4 C62 11.6 58 9.4 52 8.8 L47 6 L41 8.4 H27.2 Z', 0.36, 0, 0.7); seam('M27.2 4 V8.6 H40.4 L43.6 6.2 H46 L49 8.8 H53 C58 9.2 61.6 11.6 65.4 15.6 H74', 0.3, 0.12); line('M4.6 54 H19.6 V44.8 C15 42 10.8 37 9.4 31.6 M12 16.2 H4.6 V29.4 H8.8 M4.6 32.8 V54', dk(0.3), 0.12);
    fill('M4.8 15.3 V12.6 Q5 4.2 13.4 4.2 H26.6 V8.6 C21 9 16 11.4 13 15.3 Z', t.dark); fill(box(19.1, 5.5, 22.5, 7.6, 1), t.panel); sink(circle(8.6, 8.8, 1.9), t.panel, 0.3); for (const x of [29.4, 31.9]) line(box(x - 0.6, 5.8, x + 0.6, 7, 0.4), dk(0.35), 0.1);
    fill('M20.3 54 V45 L24 45.6 H54 C60 45.4 66 41 69.4 34 L61.8 14.4 L65.6 16.4 H69.4 V45 L67 46 L62 49 V54 Z', t.dark); fill('M58 10 L65.6 16.4 H69.4 V44.6 H67.6 L58 47 Z', t.dark);
    const oval = (d) => `M${27.4} ${27.45 - 18.2 + d} H${51.2} A${18.2 - d} ${18.2 - d} 0 0 1 ${51.2} ${27.45 + 18.2 - d} H${27.4} A${18.2 - d} ${18.2 - d} 0 0 1 ${27.4} ${27.45 - 18.2 + d} Z`; fill(oval(0), t.dark); for (let d = 0.1; d < 6; d += 0.62) line(oval(d), t.light, 0.17); { g.save(); g.beginPath(); g.rect(40, 5.8, 9.4, 6); g.clip(); fill(circle(44.6, 11.3, 4.6), t.dark); line(circle(44.6, 11.3, 4.4), t.light, 0.16); g.restore(); } fill(circle(44.6, 11.3, 3.2), t.panel); plate(oval(6.2), t.well ?? t.panel, { drop: 0.15, a: 0.25 }); for (const [x, y] of [[61.3, 38.7], [57.1, 41.5]]) fill(circle(x, y, 0.8), t.light);
    for (const [a, b] of [[23, 34.4], [42.9, 53.2], [54.4, 60.8]]) { fill(box(a, 48.4, b, 52.7, 1.1), t.panel); sink(box(a + 0.35, 48.7, b - 0.35, 52.4, 0.9), t.panel, 0.3); } plate('M62.4 54 V49.4 L68 45.4 H74 V54 Z', t.panel, { drop: 0.05, a: 0.3 }); fill('M69.6 16.4 H74.2 V45 H69.6 Z', t.panel);
    // Onderste helft: raster met het gladde vlak
    fill('M4 54.8 H75 V161 H4 Z', t.mesh); const inner = 'M4.6 54.8 H74 V161 H4.6 Z'; k.grid(inner, [4.4, 54.8, 74.4, 160], 0.62, t.net ?? 1.25, 0.22); fill('M4 54 H75 V54.9 H4 Z', t.panel);
    const shape = (o) => `M${17 - o * 0.3} ${59.6 - o} H54 C${64 + o * 0.6} ${59.8 - o} ${69.4 + o} ${66 - o * 0.4} ${69.4 + o} 76 V147 C${69.4 + o} ${152.6 + o * 0.6} ${66.4 + o * 0.6} ${155.3 + o} 61 ${155.3 + o} H40.4 C${32.6 - o * 0.4} ${155.3 + o} ${29 - o} ${151.4 + o * 0.4} ${29 - o} 144 V107 C${29 - o} ${102.4 + o * 0.5} ${27.4 - o} ${100 + o} ${23.4 - o * 0.4} ${98 + o} L${14.6 - o * 0.4} ${94 + o} C${11 - o} ${92 + o} ${9.2 - o} ${89.4 + o * 0.4} ${9.2 - o} 85.6 V67.6 C${9.2 - o} ${62.6 - o} ${12.2 - o * 0.7} ${59.6 - o} ${17 - o * 0.3} ${59.6 - o} Z`;
    line(shape(2.1), lt(t.ring ?? 0.6), 0.34); g.save(); g.translate(0, 0.35); line(shape(2.1), dk(0.18), 0.3); g.restore(); plate(shape(0), t.pad, { drop: 0.35, a: 0.22 });
    for (const [a, b, r] of [['14.4 64.8', '19.1 72.1', 2.3], ['35.6 73.5', '55.5 80.8', 3.6], ['40.7 97.4', '57.8 143.3', 3]]) { const [x0, y0] = a.split(' ').map(Number), [x1, y1] = b.split(' ').map(Number); line(box(x0, y0, x1, y1, r), dk(0.22), 0.1); } for (const [x, y] of [[61.2, 71], [66.2, 85.8], [61.2, 101], [66.2, 101], [61.2, 152]]) fill(box(x - 0.6, y - 1.2, x + 0.6, y + 1.2, 0.05), t.dim); sink('M29.1 111.4 H30.6 Q32.2 111.6 32.2 113.4 V130.6 Q32.2 132.4 30.6 132.5 H29.1 Z', t.dim, 0.15); sink('M69.4 111.4 H68 Q66.4 111.6 66.4 113.4 V130.6 Q66.4 132.4 68 132.5 H69.4 Z', t.dim, 0.15); fill(box(47.8, 146.1, 57.8, 147.9, 0.4), t.dim); fill(box(68.8, 56.6, 72, 61.8, 1.6), lt(t.ring ?? 0.7));
    fill('M4 143.2 H28.8 V143.8 H24.6 V157 H21.2 V154.4 H4 Z', t.foot ?? t.panel); sink(box(8.9, 144.7, 23.3, 152.9, 1.7), t.dark, 0.2); line(circle(21, 146.9, 0.7), lt(1), 0.12); for (const x of [17.3, 19.9, 22.4, 24.9]) fill(box(x - 0.78, 138.1, x + 0.78, 140.8, 0.7), '#050506');
    const p = t.pin; for (const [x, y] of [[8.6, 8.8], [47.3, 5.4], [69.3, 8.3], [6.5, 31.1], [12.6, 51.4], [38.6, 51.5], [66.2, 50.9], [34.6, 146.5], [44.3, 149.3], [7.8, 156.7], [66, 159.5], [73.5, 147]]) k.pin(x, y, 1.42, p);
    k.marks({ logo: [8.4, 139, 12.2, 2.2], at: [62.1, 135.4], name: 'phone (4a)', model: 'A069', ink: t.ink, ce: 143.8 });
  });
  line(tray, dk(0.3), 0.12); g.restore();
}

/** Nothing Phone (4a) Pro: glad aluminium met antennes; de camera's staan op hun eigen glazen plaat (decks-nothing.js). */
function nothing4ap(g, W, H, c, { pale, skin: t }) {
  const k = tools(g, pale, 0.8), { fill, line, dk, lt, circle } = k; const r = random(4177); for (let i = 0; i < 60000; i++) { g.fillStyle = i % 2 ? (pale ? 'rgba(255,255,255,.2)' : 'rgba(255,255,255,.03)') : pale ? 'rgba(60,66,80,.07)' : 'rgba(0,0,0,.2)'; g.fillRect(r() * W, r() * H, 0.14, 0.14); }
  g.save(); g.translate(-0.8, 0); fill('M17.3 -2 H18.4 V6 H17.3 Z M59.8 -2 H60.9 V6 H59.8 Z M0 25 H8 V26.2 H0 Z M0 41.7 H8 V42.9 H0 Z M70 25 H79 V26.2 H70 Z M70 41.7 H79 V42.9 H70 Z', t.band); g.lineCap = 'round'; line('M3 145.4 V151 C3 157.4 7.4 161.4 13.4 161.4 H65 C71 161.4 75.2 157.4 75.2 151 V145.4', t.band, 1.4); g.lineCap = 'butt'; line(circle(12, 152.4, 6.2), dk(0.5), 0.14); g.save(); g.translate(0.06, 0.16); line(circle(12, 152.4, 6.2), lt(1), 0.12); g.restore();
  k.marks({ logo: [11, 140, 12.4, 2.2], at: [62.7, 136.2], name: 'phone (4a) pro', model: 'A069P', ink: t.ink, ce: 144.8 }); g.restore();
}

/** Nothing Phone (4b): een gladde rug met bovenaan een doorzichtig vak. */
function nothing4b(g, W, H, c, { pale, skin: t }) {
  const k = tools(g, pale, 0.8), { fill, line, plate, sink, box, circle, clip, dk, lt } = k; const r = random(991); for (let i = 0; i < 42000; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.04)'; g.fillRect(r() * W, r() * H, 0.14, 0.14); }
  g.save(); g.translate(-0.8, 0); const pane = 'M1.8 15 C1.8 6 6.4 1.4 15 1.4 H65 C73.4 1.4 78 6 78 15 V37 C78 45.6 73.4 50.4 65 50.4 H15 C6.4 50.4 1.8 45.6 1.8 37 Z'; fill(pane, t.pane); line(pane, dk(0.35), 0.16); g.save(); g.translate(0, 0.22); line(pane, lt(0.8), 0.14); g.restore(); { const q = g.createLinearGradient(0, 1.4, 0, 4); q.addColorStop(0, 'rgba(255,255,255,.5)'); q.addColorStop(1, 'rgba(255,255,255,0)'); clip(pane, () => { g.fillStyle = q; g.fillRect(0, 1, 80, 3); }); }
  const tray = 'M4.8 14 C4.8 7 8 3.8 14.4 3.8 H65.6 C72 3.8 75.1 7 75.1 14 V37.6 C75.1 44.6 72 47.9 65.6 47.9 H14.4 C8 47.9 4.8 44.6 4.8 37.6 Z'; clip(tray, () => { fill('M4 3 H76 V49 H4 Z', t.pane); fill('M4 3 H76 V49 H69.3 V11 L71 9.4 A1 1 0 0 0 69.2 8 L67.7 9.5 H35.4 V8 A1.9 1.9 0 0 0 31.6 8 V9.5 H4 Z', t.dark); for (const y of [5.5, 7.7]) fill(box(24.7, y - 0.65, 25.9, y + 0.65, 0.2), t.panel); fill(box(55.3, 7.1, 57.8, 8.3, 0.1), t.panel); fill(box(71.3, 33, 73, 36.1, 0.8), t.panel);
    const plateD = 'M4 11.7 H65.6 Q67.1 11.7 67.1 13.2 V48 H43.4 V46.2 A1.8 1.8 0 0 0 39.8 46.2 V48 H15.7 V46.2 A1.8 1.8 0 0 0 12.2 46.2 V48 H4 Z'; plate(plateD, t.panel, { drop: 0.15, a: 0.25 }); k.grid(plateD, [4.8, 12.2, 67, 47.8], 0.66, t.net ?? 1.1, 0.24); fill(circle(8.1, 22.5, 1.2), t.pane); plate(box(28.1, 15.3, 42.6, 22.8, 3.75), t.pane, { drop: 0.4, a: 0.2 }); sink(circle(38.8, 19, 2.05), '#1c1f22', 0.7); fill(circle(38.8, 19, 1.95), '#17191c');
    for (const [x, y] of [[33.4, 8.3], [56.5, 14.5], [13.9, 46.1], [41.6, 46.1]]) k.pin(x, y, 1.25, t.pin); }); line(tray, dk(0.18), 0.12);
  line(circle(14, 151.1, 6.2), dk(0.45), 0.13); g.save(); g.translate(0.05, 0.15); line(circle(14, 151.1, 6.2), lt(0.9), 0.11); g.restore();
  k.marks({ logo: [12.8, 139.5, 12.2, 2.2], at: [63.2, 135.9], name: 'phone (4b)', model: 'A009P', ink: t.ink, ce: 144.3 }); g.restore();
}

export const NOTHING_ART = Object.fromEntries(Object.entries({ nothing2, nothing3, nothing2a, nothing3ap, nothing3al, nothing4a, nothing4ap, nothing4b }).map(([n, draw]) => [n, Object.assign(draw, { k: 14 })]));
export { dotText, tools };
