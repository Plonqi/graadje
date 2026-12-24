/*
 * Achtergrond van het binnenscherm van de iPhone Duo: bergen achter een duindal, overdag of 's nachts.
 * De lijnen en kleuren zijn nagemeten op Apples productfoto's; het landschap zelf wordt hier getekend.
 * Maten: een vlak van 1260 x 887, gelijk aan 157,5 x 110,9 mm.
 */
const W = 1260, H = 887;
/** Gemeten kleuren per vlak, in rijen van boven naar beneden. */
const TINT = {
  white: {
    sky: ['b2c6d4 acc1d2 a8c1d5 aac5da a2bfd7', 'b9cbd4 b3c6d3 b2c6d6 b3c9db a9c4d8', 'c5d0d5 bfcdd4 becfd7 c0d2de b6ccda', 'd1d7d4 ced5d4 ced7d7 d1dcdf c6d5dc', 'ddded2 dbdcd1 dcded7 dfe3de d5dddc', 'e6dfcc e4ddcb e5dfd1 e6e3da dfdfd6', 'ead8be e8d8be e3d8c2 e8dfd0 e2daca', 'ecd3b5 ebd4b7 e8decf e6d9c7 e4d5c2'],
    sand: ['c1b09c beae99 c3b39e c3b39e cbbba6 e1d1ba e0cfb8 e3d2ba ddcbb3', '93826f a89682 bbab96 c0b09b c8b8a2 deceb7 e2d2bb d7c5ae c5b39b', '706150 7e6e5b 988773 baa995 d9c8b3 dac9b4 cfbda6 c4b39b b19f87', '645646 786856 95836e baa995 d3c2ae d6c5af d6c4ad c1af98 ac9a83', '6e5f4f 81705e a08f7b bcac98 cebeaa dfceba e5d3bd c3b29b ad9c85', '867664 978572 b1a18d c3b39f d6c6b2 e7d8c3 e4d3bc bbaa94 ab9a84', '968774 a4937f b8a894 c9b9a4 ddcdb8 eadac5 dccab4 b4a38f a69682'],
    hills: ['bdb09c a49787', 'b4a795 857866', 'a39482 837665', '827464 6c6254', '9a8d7c 5f584c', '6d6455 565044', '433c33 38322b'], back: ['d9c9b2', 'bfae98'], ripple: ['58,42,26', '255,244,226'], rock: ['20,16,10', '236,214,184'], power: 1,
  },
  night: {
    sky: ['162233 162334 1c2839 222f40 222d3e', '1b283a 1c293a 212e40 283546 263344', '263147 283349 2e394f 354054 313c50', '353a52 373d54 40455a 454b60 42475d', '4a465b 514b60 5b5568 5f5a6e 585568', '665464 705c6b 7c6a76 7f6d7b 756473', '886873 90727a 8f727a a2838a 9d7b82', '996e73 9b767d a08189 ac8289 a5777e'],
    sand: ['574e53 544b50 564d53 564d53 5b5258 63565f 60545c 665862 5e535b', '2e282c 443b40 51474e 554c53 5c535a 60545c 635760 51464e 41383e', '1e191d 241e22 383136 51454e 665b61 655a62 584d55 453b43 3c323a', '1e191d 211b1f 2d262c 3d333b 584d53 635860 645960 4d434b 433941', '221c20 262024 332931 3c3339 4e434a 6b5e65 74676e 574c54 483e46', '251f23 2f272d 3b3139 473c44 5a4f55 766970 776a71 564c54 473d45', '282226 352c34 443942 52474f 685b62 7d7077 71656d 51474f 423940'],
    hills: ['625860 50484f', '524b53 3c3a3f', '4a414a 363138', '342f33 2b282b', '4a444b 2e2d30', '302e32 2b2a2e', '222125 1a191c'], back: ['6a5e66', '4e444b'], ripple: ['8,5,10', '214,196,210'], rock: ['4,3,6', '178,168,180'], power: 0.72, stars: true,
  },
};
/** Bergkammen van achter naar voor: [kleur, punten van de kam]. */
const HILLS = [
  [0, 'M120 436 L150 430 175 424 208 421 240 409 268 399 300 394 322 384 345 376 368 374 390 377 412 371 426 375 437 384 446 392 458 383 472 377 490 373 506 376 516 386 530 392 980 398 1004 397 1030 402 1062 411 1100 417 1150 424 1200 432 1262 441'],
  [1, 'M470 402 L500 394 522 379 545 371 562 374 590 367 622 364 648 362 666 358 690 363 722 362 752 366 790 371 822 377 850 376 872 385 900 388 940 392 1000 402 1042 409 1084 419 1104 436 1134 452 1168 467 1262 470'],
  [2, 'M150 468 L196 446 246 424 292 402 326 391 352 382 372 380 398 392 412 404 432 390 456 386 480 390 502 402 526 418 556 434 600 452'],
  [3, 'M-4 448 L22 440 44 430 66 418 92 413 108 420 126 432 146 448 168 466 190 474'],
  [4, 'M700 474 L728 464 752 452 786 444 812 432 836 422 862 420 884 426 906 398 926 386 944 382 972 390 1000 402 1040 412 1078 426 1108 446 1140 458 1170 468 1190 480'],
  [5, 'M140 484 L176 466 206 454 232 456 254 442 290 432 330 426 372 418 404 411 432 408 462 412 490 422 520 430 552 440 584 446 622 450 650 462 688 478 720 494 748 506 790 505 824 512 856 520 890 512 930 520 960 534 990 540'],
  [6, 'M340 580 L372 550 402 530 426 520 452 510 486 505 522 507 552 516 584 532 618 550 660 568 700 584 M620 556 L648 534 672 526 690 512 708 505 730 512 756 528 790 548 826 566 850 575 M836 566 L844 534 872 518 902 512 930 522 954 536 962 548'],
];
const CREST = 'M-4 447 C60 458 120 474 200 500 C270 522 330 548 380 562 C430 584 480 606 560 621 C600 625 650 624 700 618 C780 604 860 584 940 551 C1010 520 1070 496 1160 466 C1200 455 1230 448 1264 442';
const BACK = 'M370 562 C430 563 480 566 540 571 C600 578 640 582 700 582 C770 580 830 570 900 556 C930 548 950 534 975 526 C990 522 1005 522 1016 526';

const rgb = (c) => [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16));
/** Vloeiend kleurvlak uit een raster gemeten kleuren. */
function field(g, rows, y0, y1) {
  const m = rows.map((r) => r.split(' ').map(rgb)), cols = m[0].length, w = 64, h = 48, cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const q = cv.getContext('2d'), img = q.createImageData(w, h), soft = (t) => t * t * (3 - 2 * t);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const u = (i / (w - 1)) * (cols - 1), v = (j / (h - 1)) * (m.length - 1), a = Math.min(cols - 2, Math.floor(u)), b = Math.min(m.length - 2, Math.floor(v)), s = (u - a + soft(u - a)) / 2, t = (v - b + soft(v - b)) / 2;
    for (let c = 0; c < 3; c++) img.data[(j * w + i) * 4 + c] = (m[b][a][c] * (1 - s) + m[b][a + 1][c] * s) * (1 - t) + (m[b + 1][a][c] * (1 - s) + m[b + 1][a + 1][c] * s) * t;
    img.data[(j * w + i) * 4 + 3] = 255;
  }
  q.putImageData(img, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(cv, 0.5, 0.5, w - 1, h - 1, 0, y0, W, y1 - y0);
}

/** Zachte ruis uit een vaste tabel, elke keer hetzelfde. */
const TABLE = (() => { let s = 7; return Float32Array.from({ length: 4096 }, () => (s = (s * 16807) % 2147483647) / 2147483647); })();
function noise(x, y) {
  const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, at = (i, j) => TABLE[((i * 73) ^ (j * 911)) & 4095];
  const s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v), p = at(a, b), q = at(a, b + 1);
  return (p + (at(a + 1, b) - p) * s) * (1 - t) + (q + (at(a + 1, b + 1) - q) * s) * t;
}
/** Doorzichtige tekening uit een schaduwfunctie: onder nul donker, boven nul licht. */
function relief(w, h, [dark, light], shade) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const q = cv.getContext('2d'), img = q.createImageData(w, h), D = dark.split(',').map(Number), L = light.split(',').map(Number);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const s = shade(i, j), n = (j * w + i) * 4, c = s > 0 ? L : D;
    img.data[n] = c[0]; img.data[n + 1] = c[1]; img.data[n + 2] = c[2]; img.data[n + 3] = Math.min(1, Math.abs(s)) * 255;
  }
  q.putImageData(img, 0, 0); return cv;
}
/** Rotswand: kammen en geulen, met licht van linksboven. */
function rock(tones) {
  const w = 760, h = 180, z = new Float32Array((w + 1) * (h + 1));
  for (let j = 0; j <= h; j++) for (let i = 0; i <= w; i++) {
    let v = 0, a = 1; const x = i + 9 * noise(i / 26, j / 22) + j * 1.9 * (noise(i / 64, 3) - 0.5), y = j + 6 * noise(i / 17, j / 17 + 9);
    for (let o = 0, f = 1 / 62; o < 6; o++, f *= 1.95, a *= 0.62) v += a * (1 - Math.abs(noise(x * f + o * 17, y * f * 0.95 + o * 31) * 2 - 1));
    z[j * (w + 1) + i] = v;
  }
  return relief(w, h, tones, (i, j) => { const k = j * (w + 1) + i, s = (z[k + 1] - z[k]) * 2.5 - (z[k + w + 1] - z[k]) * 1.1; return s > 0 ? Math.min(0.24, s * 0.6) : Math.max(-0.6, s * 1.5); });
}

/** Tekent op een vlak van w x h beeldpunten dat het hele binnenscherm bedekt. */
export function duoWall(g, w, h, key) {
  const c = TINT[key] ?? TINT.white; let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  g.save(); g.scale(w / W, h / H); g.lineCap = 'round'; g.lineJoin = 'round';
  field(g, c.sky, 0, 452);
  if (c.stars) for (let i = 0; i < 95; i++) { const big = rnd() > 0.86; g.fillStyle = `rgba(226,232,246,${(0.2 + rnd() * 0.5) * (big ? 1.3 : 1)})`; g.beginPath(); g.arc(rnd() * W, 8 + rnd() ** 1.25 * 245, big ? 1.25 : 0.55 + rnd() * 0.4, 0, 7); g.fill(); }
  const wallOf = rock(c.rock);
  // Tussen de gemeten punten is een kam grillig
  const crag = (d) => { let px, py; return d.replace(/([ML]?)(-?\d+) (\d+)/g, (_, k, x, y) => { x = +x; y = +y; let out = ''; if (k !== 'M' && px !== undefined) { const m = Math.max(1, Math.round((x - px) / 5)); for (let q = 1; q < m; q++) out += `${(px + ((x - px) * q) / m).toFixed(1)} ${(py + ((y - py) * q) / m + (rnd() - 0.5) * 3.4).toFixed(1)} `; } px = x; py = y; return `${k}${out}${x} ${y}`; }); };
  HILLS.forEach(([n, d], i) => {
    const area = new Path2D(crag(d).split(' M').map((q) => { const p = `${q[0] === 'M' ? '' : 'M'}${q}`, x0 = p.match(/M(-?\d+)/)[1], x1 = p.trim().split(' ').at(-2).replace('L', ''); return `${p} L${x1} 600 L${x0} 600 Z`; }).join(' '));
    const [a, b] = c.hills[n].split(' '), top = Math.min(...d.match(/-?\d+ \d+/g).map((q) => +q.split(' ')[1])), q = g.createLinearGradient(0, top, 0, Math.min(590, top + 130)); q.addColorStop(0, `#${a}`); q.addColorStop(1, `#${b}`);
    g.fillStyle = q; g.fill(area); g.save(); g.clip(area); g.globalAlpha = [0.2, 0.55, 0.5, 0.8, 0.9, 1, 1][n] * c.power; g.drawImage(wallOf, -i * 41, top - 4 - i * 7, W + 260, 340); g.restore();
  });
  // Achterste duin en daarvoor het grote duindal
  const under = (d) => new Path2D(`${d} L1270 900 L-10 900 Z`);
  const back = g.createLinearGradient(380, 0, 1010, 0); back.addColorStop(0, `#${c.back[1]}`); back.addColorStop(0.35, `#${c.back[0]}`); back.addColorStop(1, `#${c.back[0]}`);
  g.fillStyle = back; g.fill(new Path2D(`${BACK} L1016 640 L370 640 Z`)); const dim = g.createLinearGradient(0, 566, 0, 622); dim.addColorStop(0, `rgba(${c.ripple[0]},0)`); dim.addColorStop(1, `rgba(${c.ripple[0]},.2)`); g.fillStyle = dim; g.fill(new Path2D(`${BACK} L1016 640 L370 640 Z`));
  g.save(); g.clip(under(CREST)); field(g, c.sand, 440, 890);
  // Windribbels: ze lopen mee met het dal, onderaan steeds grover. Midden rechts valt het licht vol op het zand
  const dip = [447, 470, 500, 536, 566, 594, 611, 621, 623, 619, 608, 594, 578, 556, 530, 506, 487, 466, 454, 442].map((v) => v - 623), fall = (x) => { const t = Math.min(18.999, (x / W) * 19), i = Math.floor(t); return dip[i] + (dip[i + 1] - dip[i]) * (t - i); };
  g.drawImage(relief(W, 450, c.ripple, (x, j) => {
    const y = j + 440, deep = Math.min(1, Math.max(0, (y - 470) / 400)), v = y - fall(x) * (x < 620 ? 1 - 0.95 * deep : 1 + 1.15 * deep) - 440;
    const line = Math.log(1 + (0.0062 * v) / 4) / 0.0062 + 1.5 * noise(x / 95, y / 48) + 0.62 * noise(x / 27, y / 15 + 40), a = Math.sin(line * Math.PI * 2);
    const near = Math.min(1, Math.max(0, (v - 6) / 260)), left = Math.max(0, 1 - x / 560), open = 1 - 0.72 * Math.exp(-(((x - 760) / 260) ** 2 + ((y - 690) / 170) ** 2));
    return (a > 0 ? 0.17 * a ** 1.5 : -0.23 * (-a) ** 1.2) * (0.22 + 0.78 * near) * (0.8 + 0.75 * left) * open * (0.55 + 0.9 * noise(x / 60 + 7, y / 22));
  }), 0, 440);
  for (const [wide, a] of [[46, 0.05], [26, 0.07], [11, 0.1]]) { g.strokeStyle = `rgba(${c.ripple[1]},${a * (c.stars ? 0.55 : 1)})`; g.lineWidth = wide; g.stroke(new Path2D(CREST)); }
  g.restore();
  g.strokeStyle = `rgba(${c.ripple[1]},${c.stars ? 0.3 : 0.5})`; g.lineWidth = 1.2; g.stroke(new Path2D(CREST)); g.lineWidth = 2; g.stroke(new Path2D(BACK));
  // De camera onder het scherm is als vaag rondje te zien
  g.fillStyle = c.stars ? 'rgba(12,16,28,.55)' : 'rgba(120,140,164,.2)'; g.beginPath(); g.arc(897, 56, 19.5, 0, 7); g.fill();
  g.restore();
}
