/*
 * Schermachtergronden van OnePlus, Xiaomi, Nothing en Fairphone, zelf getekend naar productfoto's.
 * De vormen staan in beeldpunten van die foto's: `box` is het scherm daarin [x0, y0, x1, y1].
 * Rechte foto's zijn er van OnePlus 13 (blauw en zand), OnePlus 12 (licht en donker), Xiaomi 14 (groen),
 * Xiaomi 15 (oranje met paars, en zilver), Nothing 1 en 3a en beide Fairphones. De andere kleuren zijn daarvan afgeleid.
 */
import { NOTHING_WALLS } from './wall-nothing.js';

const TAU = Math.PI * 2;
const lin = (g, x0, y0, x1, y1, list) => { const q = g.createLinearGradient(x0, y0, x1, y1), c = list.split(' '); c.forEach((v, i) => { const [col, at] = v.split('@'); q.addColorStop(at === undefined ? i / (c.length - 1) : +at, `#${col}`); }); return q; };
const rad = (g, x, y, r, list) => { const q = g.createRadialGradient(x, y, 0, x, y, r), c = list.split(' '); c.forEach((v, i) => q.addColorStop(i / (c.length - 1), `#${v}`)); return q; };
/** Vlak met vloeiende rand: blur in beeldpunten van het doek. */
const shape = (g, d, paint, { blur = 0, line, w = 2, alpha = 1 } = {}) => { const p = new Path2D(d); g.save(); g.globalAlpha = alpha; if (blur) g.filter = `blur(${blur}px)`; if (paint) { g.fillStyle = paint; g.fill(p); } if (line) { g.strokeStyle = line; g.lineWidth = w; g.lineJoin = 'round'; g.stroke(p); } g.restore(); };
const random = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/* ---------- OnePlus 13: kristallen ---------- */
const CRYSTAL = {
  blue: { bg: 'cbdfed b3cbdc 7c97ae 41596f 14222f', rock: '30363d 3c434b 6d7a86', face: '4f7794 3a7396 1d7fb6 1a6fa4', lobe: '37b2f5 1c97e6 45baf4', big: 'e4f7fd bfe9f8 7fd0f2 3f95c4 1c5a80 123a55', side: '5e90a8 23566d 123646', thin: '8cc6ee 5c9fd0 2c678f', ridge: 'cfeaf8 9fd0ea 6fa9ca', low: '5c93bf 40709a 1e3a54', lowL: '4a7fa4 2a5674 132a3b', lowR: '3a7288 1b4452 071318', black: '0f2830 050b0f', edge: 'rgba(226,246,255,.8)' },
  dune: { bg: 'eed8c6 e0c1aa c08f74 7d4d3a 24100b', rock: '3c342f 584c44 8c7c70', face: '7c4a2c a24a16 e05c0a c04a08', lobe: 'ffb52a ff8a12 ffd04a', big: 'fff0e2 f6d4ba e5a981 b46f4c 6b3a2a 3a1c14', side: 'a5674d 5b2c20 2c120d', thin: 'f3c6a4 cb8a66 7a4633', ridge: 'fbe9dc eac9b4 c79d86', low: 'd3a083 9a6650 3c211a', lowL: 'b07a60 6a3e30 2a1510', lowR: '8a5443 45231b 160907', black: '2a120d 0b0403', edge: 'rgba(255,238,222,.8)' },
  ash: { bg: 'a9abb0 8b8d93 5b5d63 303136 0c0c0f', rock: '232428 303136 5a5c62', face: '4a4c53 5d6068 787b84 63666e', lobe: 'b8bcc6 8b8f9a d6d9e0', big: 'f1f2f5 cfd1d7 a0a3ac 666972 383a41 1f2024', side: '6d7078 393b42 1b1c20', thin: 'c2c5cd 8d9099 4d4f57', ridge: 'e8eaee bfc2c9 8f929b', low: '7f828b 565962 26272d', lowL: '666972 3f4148 1b1c20', lowR: '4d4f57 292a30 0c0c0f', black: '1a1b1f 060607', edge: 'rgba(245,246,250,.75)' },
};
const crystal = (c) => (g) => {
  g.fillStyle = lin(g, 640, 127, 180, 1363, c.bg); g.fillRect(100, 100, 620, 1300); const e = c.edge;
  shape(g, 'M184 127 H246 L292 182 L424 462 L398 556 L330 610 L236 754 L117 650 V420 L160 250 Z', lin(g, 170, 130, 420, 520, c.rock));
  shape(g, 'M160 248 L236 436 L340 606 L236 754 L117 652 V410 Z', lin(g, 130, 300, 260, 740, c.face), { blur: 3 }); shape(g, 'M160 248 L236 436 L340 606', null, { line: e, w: 1.6, alpha: 0.4, blur: 1 });
  const rnd = random(77); g.save(); g.clip(new Path2D('M184 127 H246 L292 182 L424 462 L398 556 L330 610 L236 754 L117 650 V420 L160 250 Z')); for (let i = 0; i < 9000; i++) { g.fillStyle = i % 3 ? 'rgba(255,255,255,.09)' : 'rgba(0,0,0,.16)'; g.fillRect(117 + rnd() * 320, 127 + rnd() * 630, 1.6, 1.6); } g.restore();
  shape(g, 'M540 372 L578 378 L654 520 L683 534 V960 L604 984 L560 940 L262 1136 L250 1050 L186 1000 L244 836 L336 690 L392 600 L470 440 Z', lin(g, 540, 380, 330, 1130, c.big));
  shape(g, 'M186 1000 L244 836 L336 690 L300 900 L262 1136 L250 1060 L176 1190 Z', lin(g, 320, 700, 200, 1120, c.thin), { alpha: 0.92 }); shape(g, 'M654 522 L683 536 V944 L604 984 Z', lin(g, 660, 530, 640, 980, c.side)); shape(g, 'M540 372 L578 378 L654 520 L640 530 L560 388 Z', lin(g, 540, 372, 650, 530, c.side), { alpha: 0.85 }); shape(g, 'M470 440 L540 372 L552 386 L500 420 L440 560 L420 560 Z', lin(g, 440, 560, 540, 372, c.side), { alpha: 0.7, blur: 2 });
  shape(g, 'M440 556 L484 640 V668 L438 786 L300 752 L236 754 L334 612 L400 600 Z', lin(g, 300, 740, 470, 600, c.lobe), { alpha: 0.88 }); shape(g, 'M440 556 L484 640 V668 L438 786 L300 752', null, { line: e, w: 1.8, alpha: 0.7 }); shape(g, 'M336 606 L300 752 L356 768 L404 604 Z', '#ffffff', { alpha: 0.12 });
  shape(g, 'M540 372 L470 440 L392 600 L336 690 L244 836 L186 1000 L176 1190 M578 378 L654 520 L604 984 M654 520 L683 534', null, { line: e, w: 1.6, alpha: 0.75 });
  shape(g, 'M600 996 L683 938 V1172 L590 1078 Z', lin(g, 660, 960, 610, 1160, c.lowR)); shape(g, 'M262 1134 L440 1040 L560 958 L598 1000 L590 1080 L440 1363 H206 Z', lin(g, 420, 1010, 330, 1363, c.low)); shape(g, 'M172 1228 L262 1134 L206 1363 L162 1330 Z', lin(g, 230, 1150, 170, 1350, c.lowL)); shape(g, 'M590 1078 L683 1172 V1206 L500 1363 H440 Z', lin(g, 590, 1080, 560, 1363, c.black)); shape(g, 'M683 1206 L500 1363 H683 Z', lin(g, 690, 1200, 600, 1363, c.black), { alpha: 0.7 });
  const ridge = 'M170 1206 L250 1064 L272 1080 L398 1012 L470 990 L520 948 L574 932 L602 994 L630 944 L683 938 V962 L634 990 L600 1004 L560 962 L486 1026 L420 1046 L372 1108 L266 1136 L236 1180 L176 1230 Z'; shape(g, ridge, lin(g, 200, 1200, 640, 940, c.ridge), { alpha: 0.66 });
  g.save(); g.clip(new Path2D(ridge)); g.lineWidth = 1.2; for (let i = 0; i < 190; i++) { const x = 170 + rnd() * 510, y = 1240 - (x - 170) * 0.58 + (rnd() - 0.5) * 90; g.strokeStyle = i % 2 ? 'rgba(255,255,255,.4)' : 'rgba(20,50,72,.26)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8 + rnd() * 34, y - 4 - rnd() * 24); g.stroke(); } g.restore();
  shape(g, 'M250 1064 L262 1134 L206 1363 M590 1078 L440 1363 M600 996 L590 1078 L683 1172', null, { line: e, w: 1.4, alpha: 0.55 });
};

/* ---------- OnePlus 12: glas ---------- */
const glass = (dark) => (g) => {
  g.fillStyle = dark ? lin(g, 0, 95, 0, 1912, '07080a 0b0c0f 15171c 1c1f26 0c0d10') : lin(g, 0, 95, 0, 1912, '7e8b9a 8f98a5 a4a6b2 bcb9c0 b7bac3 c4c9d2'); g.fillRect(0, 60, 900, 1900);
  const rnd = random(515); g.save(); g.filter = 'blur(5px)'; g.lineCap = 'round'; for (let i = 0; i < 46; i++) { const y = 1480 + i * 9 + rnd() * 26, a = 0.04 + rnd() * (dark ? 0.09 : 0.3); g.strokeStyle = i % 4 ? `rgba(255,255,255,${a})` : dark ? 'rgba(0,0,0,.3)' : 'rgba(110,114,126,.13)'; g.lineWidth = 3 + rnd() * 15; g.beginPath(); g.moveTo(-20, y + 230); g.bezierCurveTo(260, y + 150, 420, y + 60, 920, y - 90); g.stroke(); } g.restore();
  const body = 'M270 450 L332 466 L600 690 L736 828 L776 930 L766 1060 L716 1190 L700 1300 L642 1440 L590 1450 L500 1400 L428 1340 L330 1220 L268 1080 L166 900 L118 780 L176 660 L222 500 Z';
  g.save(); g.clip(new Path2D(body)); g.fillStyle = dark ? lin(g, 200, 460, 640, 1440, '3e4a5c 566578 7f8b9b 5f6876 8d97a5 39424f') : lin(g, 200, 460, 640, 1440, 'aeb5bf c8ccd2 dadadd c9c8c8 dcdee3 9aa0a8'); g.fillRect(100, 440, 700, 1020);
  shape(g, 'M118 780 L176 690 C200 860 300 1020 420 1120 C480 1180 520 1300 620 1420 L500 1400 L330 1220 L166 900 Z', dark ? lin(g, 160, 760, 520, 1380, '1b232e 77889c 232b37 a9b6c6 2a323e') : lin(g, 160, 760, 520, 1380, '4d5552 8b918e 3d4444 c9ccd0 8d9298 dfe2e6'), { blur: 12 });
  shape(g, 'M182 690 C230 860 330 990 440 1090 C480 1130 500 1160 520 1210 C420 1140 280 1000 200 830 Z', dark ? '#0e141c' : '#59605e', { blur: 14, alpha: 0.75 }); shape(g, 'M240 860 C300 960 380 1050 460 1150', null, { line: '#4a63b8', w: 16, blur: 12, alpha: 0.6 }); shape(g, 'M262 868 C322 958 396 1040 470 1130', null, { line: '#e8b04c', w: 9, blur: 9, alpha: 0.6 });
  shape(g, 'M290 850 C380 850 470 960 560 1000 C540 1100 490 1090 440 1040 C380 980 300 920 290 850 Z', dark ? '#d98a1c' : '#dc9a33', { blur: 46, alpha: 0.95 }); shape(g, 'M560 800 C660 850 700 960 690 1080 C640 1080 560 1000 520 900 Z', dark ? '#8f9dae' : '#d9d9dc', { blur: 30, alpha: 0.8 });
  shape(g, 'M270 450 L332 466 L600 690 L640 770 L540 690 L300 566 L284 486 Z', dark ? lin(g, 280, 460, 600, 720, 'e4ecf6 b7c6d8 dfe8f4') : '#fdfdff', { blur: 5 }); shape(g, 'M222 500 L270 450 L290 566 L182 690 L118 780 Z', dark ? lin(g, 250, 460, 150, 760, 'cfdcec 8fa3bb 3f4d60') : lin(g, 250, 460, 150, 760, 'd4d8de b4bac3 9ea5b0'), { blur: 5, alpha: 0.85 });
  shape(g, 'M630 764 C700 800 768 880 772 940 L766 1060 L724 1110 C730 1000 690 880 630 764 Z', dark ? lin(g, 640, 780, 760, 1080, '10161f 6f8197 1a222d 4d5c70') : lin(g, 640, 780, 760, 1080, '3b4349 8b979c 2b3237 777d72'), { blur: 7 }); shape(g, 'M730 900 C770 920 760 1000 740 1050', null, { line: '#e7cf97', w: 7, blur: 4, alpha: 0.75 });
  shape(g, 'M492 1122 L600 1146 L700 1240 L692 1310 L642 1440 L610 1390 C560 1310 510 1230 492 1122 Z', dark ? lin(g, 500, 1130, 680, 1420, 'b9c6d6 7c8a9c 46525f a8b4c3') : lin(g, 500, 1130, 680, 1420, 'e3e5ea c2c6cd 9ea4ac d9dce1'), { blur: 4, alpha: 0.85 }); shape(g, 'M620 1300 C640 1250 690 1240 700 1300 L642 1440 L612 1390 Z', dark ? '#222a34' : '#6d747b', { blur: 9, alpha: 0.75 }); shape(g, 'M606 1370 L626 1440', null, { line: '#e39a3e', w: 7, blur: 4 }); g.restore();
  shape(g, body, null, { line: 'rgba(255,255,255,.75)', w: 2.6, blur: 0.8 }); shape(g, 'M176 690 C230 860 380 1030 492 1122 L600 1146 L700 1240 M492 1122 C510 1230 560 1310 610 1390 M182 690 L290 566 L640 770 M290 566 L270 450 M620 1300 C640 1250 660 1240 660 1240', null, { line: 'rgba(255,255,255,.8)', w: 3, blur: 1 }); shape(g, 'M178 700 C232 868 382 1038 490 1128 M124 790 L172 900 L332 1216', null, { line: 'rgba(20,24,30,.5)', w: 2, blur: 1 });
};

/* ---------- Xiaomi ---------- */
const LOOP = { green: ['f3faf9 e2f1ee a3cdc0 3f8a72 123c2e 14503d 1f6b53', 'ffffff d3e9e4 73ae9d 1b604a 0b271e 0f3226', 'rgba(240,255,250,.9)', 'rgba(20,84,66,.75)'], black: ['c9cbd0 a3a6ad 6d7078 3a3c42 16171a 202227 33353b', 'dfe1e5 a9acb3 5d6067 24252a 0b0b0d 131417', 'rgba(255,255,255,.75)', 'rgba(30,32,38,.7)'], white: ['ffffff f4f4f6 dadbe0 a9acb5 7a7e89 8d919c b4b7c0', 'ffffff eceded c3c5cc 868a95 5e626d 6c707b', 'rgba(255,255,255,.95)', 'rgba(90,94,106,.6)'], pink: ['fff6f9 fbe6ed e9bccb c98aa0 8b5067 9d6078 c08a9f', 'ffffff f6d9e3 d59cb0 a0627a 62344a 734057', 'rgba(255,246,250,.95)', 'rgba(140,76,100,.6)'] };
const loops = ([bg, inner, hi, lo]) => (g) => {
  g.fillStyle = lin(g, 0, 10, 0, 732, bg); g.fillRect(50, 0, 370, 760);
  const one = 'M143 10 L310 148 C350 182 352 246 314 290 L147 470 C126 494 100 508 68 510', two = 'M397 121 C360 122 336 132 312 153 L137 313 C98 350 98 412 140 462 L352 668 C368 684 382 693 397 697';
  g.save(); g.clip(new Path2D('M0 0 H143 L310 148 C350 182 352 246 314 290 L147 470 C126 494 100 508 40 510 L0 510 Z')); g.fillStyle = lin(g, 0, 10, 0, 540, bg.split(' ').slice(0, 5).join(' ')); g.fillRect(40, 0, 380, 560); g.restore();
  shape(g, 'M312 153 L137 313 C98 350 98 412 140 462 L147 470 L314 290 C352 246 350 182 312 153 Z', lin(g, 300, 160, 130, 460, inner), { alpha: 0.85 }); shape(g, 'M140 462 L352 668 C368 684 382 693 420 697 L420 760 H50 V510 C100 508 126 494 147 470 Z', lin(g, 100, 480, 340, 740, bg.split(' ').slice(3).join(' ')), { alpha: 0.9 });
  for (const d of [one, two]) { shape(g, d, null, { line: lo, w: 5, blur: 7, alpha: 0.8 }); shape(g, d, null, { line: lo, w: 1.5 }); g.save(); g.translate(-0.8, 0.9); shape(g, d, null, { line: hi, w: 0.9 }); g.restore(); }
};
const sunset = (g) => {
  g.fillStyle = '#f4ecfb'; g.fillRect(420, 0, 600, 1300); const orange = 'M400 0 H1010 V366 C960 396 900 440 850 490 C730 610 640 730 576 850 C556 890 540 938 482 938 C458 938 446 924 436 910 L400 900 Z', purple = 'M1010 376 C960 402 900 448 852 498 C720 632 620 780 560 900 C500 1010 460 1080 442 1160 L430 1300 H1010 Z';
  g.save(); g.shadowColor = 'rgba(120,60,20,.5)'; g.shadowBlur = 14; g.fillStyle = lin(g, 930, 40, 470, 930, 'd9743c dc7a41 e39057 ea9f68 f0c69e'); g.fill(new Path2D(orange)); g.restore(); g.save(); g.clip(new Path2D(orange)); g.fillStyle = rad(g, 822, 268, 330, 'c44c27 cb5429f2 d5642fb0 dd7a3f00'); g.fillRect(400, 0, 620, 940); g.fillStyle = rad(g, 470, 920, 230, 'f6dcbf f2cba4a0 eeb98a00'); g.fillRect(400, 600, 400, 400); g.restore(); shape(g, orange, null, { line: 'rgba(255,226,196,.9)', w: 2.4, blur: 1 });
  g.save(); g.shadowColor = 'rgba(40,20,80,.45)'; g.shadowBlur = 18; g.shadowOffsetX = -3; g.fillStyle = lin(g, 960, 420, 640, 1243, '493a86 5a4a9c 7665bd 9280d2 b09ce0 c6b2ea'); g.fill(new Path2D(purple)); g.restore(); shape(g, 'M1010 376 C960 402 900 448 852 498 C720 632 620 780 560 900', null, { line: 'rgba(38,24,78,.8)', w: 3, blur: 1.6 }); shape(g, purple, null, { line: 'rgba(210,196,255,.35)', w: 3, blur: 2 });
};
const liquid = (g) => {
  g.fillStyle = lin(g, 0, 0, 280, 780, 'd8d8da bfbfc2 a9a8ac c7c6c9 e4e4e6'); g.fillRect(-10, -10, 320, 820);
  shape(g, 'M300 100 C262 190 250 220 200 262 C150 306 176 360 160 420 C146 500 110 590 70 650 C50 690 30 740 30 800 H300 Z', lin(g, 110, 300, 290, 700, '8d8d92 c9c9cc f2f2f3 c2c2c6 a4a4a8 dcdcdf'), { blur: 3 }); shape(g, 'M300 90 C262 190 250 216 204 256 C168 288 158 330 172 372 C180 340 206 300 240 270 C280 230 296 180 300 150 Z', lin(g, 180, 330, 300, 130, '46464a 8b8b90 2e2e32 a6a6ab 5a5a5f'), { blur: 4 });
  shape(g, 'M160 420 C200 460 260 420 300 330 V800 H60 C80 640 150 540 160 420 Z', lin(g, 90, 760, 290, 430, 'f0f0f1 cfcfd2 b0b0b4 dededf'), { blur: 14, alpha: 0.8 }); shape(g, 'M300 100 C262 190 250 220 200 262 C150 306 176 360 160 420 C146 500 110 590 70 650 C50 690 30 740 30 800', null, { line: 'rgba(255,255,255,.95)', w: 2.4, blur: 0.8 });
};

/* ---------- Nothing Phone (3a) ---------- */
const nothing = (g) => {
  g.fillStyle = lin(g, 1000, 42, 1500, 1932, 'b0b0af 8f9696 66767c 495b63 53666f 5b6c74 45494f'); g.fillRect(930, 20, 900, 1940); g.fillStyle = 'rgba(70,96,112,.35)'; g.fillRect(930, 938, 900, 424);
  const ball = (x, y, r, a) => { g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); const q = g.createLinearGradient(x, y - r, x, y + r); q.addColorStop(0, `rgba(214,228,232,${a})`); q.addColorStop(0.45, 'rgba(200,216,222,.02)'); q.addColorStop(1, `rgba(208,224,230,${a * 0.9})`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); }; ball(1375, 986, 472, 0.24); ball(1370, 1800, 440, 0.34);
  g.fillStyle = lin(g, 1518, 42, 1802, 410, '84a0ab 5b87a0 4b7c9b'); g.globalAlpha = 0.75; g.fillRect(1518, 20, 320, 390); g.globalAlpha = 1; [['5d9ab8', 1362], ['3e86b8', 1458], ['3a7dbd', 1550], ['3f6cab', 1650], ['3f5a94', 1745], ['414f7e', 1840]].forEach(([c, y]) => { g.fillStyle = `#${c}`; g.fillRect(930, y, 113, 130); });
  g.fillStyle = 'rgba(226,232,236,.55)'; g.fillRect(1366, 696, 18, 18); g.fillStyle = 'rgba(226,232,236,.4)'; g.fillRect(1343, 987, 64, 2); g.fillRect(1374, 956, 2, 64); for (const y of [1288, 1328, 1530, 1592, 1652, 1672, 1712, 1794]) { g.beginPath(); g.arc(1773, y, 9, 0, TAU); g.fillStyle = 'rgba(214,224,230,.22)'; g.fill(); }
};

/* ---------- Nothing Phone (1): een paarse anemoon achter geribbeld glas ---------- */
const anemone = (g) => {
  const [x0, y0, x1, y1] = [34, 32, 590, 1268], w = x1 - x0, h = y1 - y0, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const q = cv.getContext('2d'); q.translate(-x0, -y0);
  q.fillStyle = lin(q, 34, 32, 590, 1268, 'e9f0f7 fbfcfd ffffff ffffff'); q.fillRect(x0, y0, w, h);
  const petal = (d, list, a, b) => { shape(q, d, lin(q, ...a, ...b, list)); q.save(); q.clip(new Path2D(d)); const rnd = random(d.length * 977); q.lineWidth = 1.6; for (let i = 0; i < 60; i++) { const t = rnd(), s = (rnd() - 0.5) * 190; q.strokeStyle = i % 2 ? 'rgba(20,8,48,.13)' : 'rgba(214,190,255,.12)'; q.beginPath(); q.moveTo(308, 425); q.quadraticCurveTo((308 + b[0]) / 2 + s * 0.4, (425 + b[1]) / 2 + s * 0.4 * t, b[0] + s, b[1] + s * t); q.stroke(); } q.restore(); };
  shape(q, 'M322 640 C330 860 330 1080 330 1290', null, { line: '#2c3112', w: 20 }); shape(q, 'M226 194 C262 204 296 292 316 400 L282 404 C246 300 226 226 226 194 Z', lin(q, 226, 194, 290, 300, '4b3a94 2a1e58'));
  petal('M296 432 C330 330 330 226 410 222 C470 226 452 330 420 400 Z', '271a4c 5a3f9e 7a58c0', [330, 420], [410, 226]); petal('M330 430 C380 330 452 280 552 336 C552 384 470 412 330 446 Z', '2b1c52 5b3f9e 8a62cc', [350, 420], [545, 330]);
  petal('M310 440 C400 440 540 470 545 560 C532 640 420 668 382 610 Z', '2a1b50 4c3790 6d6ad4', [330, 440], [530, 610]); petal('M300 420 C240 330 130 280 92 350 C70 420 90 470 300 452 Z', '1d1238 4a3492 6e55bd', [290, 420], [92, 360]);
  petal('M304 440 C210 420 60 460 48 520 C62 590 160 566 250 540 Z', '35246a 6c50c0 7f63d6', [290, 440], [50, 540]); petal('M300 440 C200 430 110 500 124 540 C150 640 220 650 300 560 Z', '6a4cb0 a07ede 7f70e0', [290, 440], [170, 630]);
  petal('M300 470 C240 560 216 640 250 684 C300 706 360 660 372 560 Z', '2c1c54 5b3fae 7d62d8', [300, 480], [280, 700]); petal('M318 440 C250 300 190 250 186 330 C190 420 240 520 330 560 C400 540 400 460 318 440 Z', '0d081c 1f1438 33225e', [310, 440], [210, 300]);
  petal('M250 540 C300 570 380 560 416 520 C424 590 376 616 320 612 C276 606 246 584 250 540 Z', '7a4fb8 c793ee b07ae6', [310, 530], [340, 612]);
  { const e = q.createRadialGradient(286, 402, 4, 300, 420, 74); e.addColorStop(0, '#77728a'); e.addColorStop(0.3, '#2b2638'); e.addColorStop(0.72, '#0f0b18'); e.addColorStop(1, 'rgba(12,8,22,0)'); q.fillStyle = e; q.beginPath(); q.arc(300, 420, 74, 0, TAU); q.fill(); const rnd = random(717); for (let i = 0; i < 170; i++) { const a = rnd() * TAU, r = 44 + rnd() * 30; q.fillStyle = i % 9 ? (i % 2 ? '#0b0812' : '#6a5f86') : '#d9c25a'; q.beginPath(); q.arc(300 + Math.cos(a) * r * 1.1, 424 + Math.sin(a) * r * 0.7, 1.6 + rnd() * 2, 0, TAU); q.fill(); } }
  // Elke ribbel laat een smalle strook breder zien; de randen vangen licht en donker
  const n = 14, rib = w / n; g.fillStyle = '#fff'; g.fillRect(x0 - 10, y0 - 10, w + 20, h + 20);
  for (let i = 0; i < n; i++) { const a = i * rib; for (let j = 0; j < 40; j++) { const t = j / 40, u = 0.5 + (t - 0.5) * 0.72 + Math.sign(t - 0.5) * Math.abs((t - 0.5) * 2) ** 5 * 0.62, sx = Math.max(0, Math.min(w - 1.2, a + u * rib)); g.drawImage(cv, sx, 0, 1, h, x0 + a + t * rib, y0, rib / 40 + 0.4, h); } const e = g.createLinearGradient(x0 + a, 0, x0 + a + rib, 0); [[0, 'rgba(60,64,76,.5)'], [0.05, 'rgba(150,154,166,.24)'], [0.12, 'rgba(255,255,255,.3)'], [0.3, 'rgba(255,255,255,0)'], [0.75, 'rgba(255,255,255,0)'], [0.8, 'rgba(150,152,170,.22)'], [0.86, 'rgba(255,255,255,.18)'], [1, 'rgba(120,124,138,.2)']].forEach(([o, c]) => e.addColorStop(o, c)); g.fillStyle = e; g.fillRect(x0 + a, y0, rib + 0.3, h); }
};

/* ---------- Fairphone ---------- */
const drop = (g) => {
  g.fillStyle = lin(g, 760, 133, 960, 1056, '41586f@0 1a3a5c@0.22 02244a@0.42 003a70@0.66 0059a6@1'); g.fillRect(700, 120, 450, 960);
  shape(g, 'M1026 128 H1140 V624 C1102 654 1062 667 1020 667 C900 667 806 574 806 465 C806 420 832 372 880 312 C932 250 980 184 1026 128 Z', lin(g, 960, 133, 1060, 667, '5cb6fc 3fa0f2 1a84dc 0a6fc8')); shape(g, 'M700 692 L1028 743 Q1039 746 1037 755 L987 1070 H700 Z', lin(g, 860, 700, 860, 1056, '9875ea 7f5dd2 6243bb 5237ac'));
};
const fern = (g) => {
  g.fillStyle = lin(g, 135, 37, 676, 1218, '5c8a2a 3f7420 1c4d14 2f6a1c 4c7f28'); g.fillRect(120, 20, 580, 1220);
  const rnd = random(2024), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), curve = (p) => { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 6) g.bezierCurveTo(...p.slice(i, i + 6)); g.stroke(); };
  const fan = (A, B, n, tones, from = 0, to = 1) => { for (let i = 0; i <= n; i++) { const t = from + ((to - from) * (i + rnd() * 0.8)) / n, v = tones(t), L = v + (rnd() - 0.5) * 34; g.strokeStyle = `hsl(${88 + rnd() * 16 - v * 0.12} ${44 + rnd() * 18}% ${Math.max(5, Math.min(78, L - 7))}%)`; g.lineWidth = 0.7 + rnd() * 3; curve(mix(A, B, t)); } };
  g.lineCap = 'round'; const wave = (t, k) => 0.5 + 0.5 * Math.sin(t * k);
  fan([700, 60, 690, 120, 690, 200, 720, 300], [505, 30, 552, 190, 640, 290, 720, 372], 120, (t) => 62 - t * 26 + 8 * wave(t, 30)); fan([505, 30, 552, 190, 640, 290, 720, 372], [-160, 40, 220, 250, 500, 620, 740, 940], 300, (t) => 16 + 26 * wave(t, 19) + 14 * wave(t, 51));
  fan([-160, 40, 220, 250, 500, 620, 740, 940], [120, 420, 330, 410, 430, 720, 780, 1230], 180, (t) => 52 - 18 * wave(t, 14) + 8 * wave(t, 47)); fan([120, 420, 260, 430, 340, 460, 356, 500], [120, 620, 160, 540, 280, 500, 356, 500], 130, (t) => 50 - t * 26 + 12 * wave(t, 26));
  fan([356, 500, 390, 660, 470, 960, 780, 1240], [356, 500, 120, 560, 60, 900, 400, 1300], 330, (t) => 14 + 24 * wave(t, 21) + 12 * wave(t, 57) + t * 6); fan([120, 740, 150, 960, 260, 1140, 400, 1300], [120, 1160, 160, 1200, 180, 1230, 200, 1260], 140, (t) => 50 + 12 * wave(t, 24)); shape(g, 'M500 30 C552 190 640 296 720 380 L720 362 C650 290 566 184 520 30 Z', '#141d12', { alpha: 0.85, blur: 1.5 }); shape(g, 'M450 800 C520 950 620 1080 720 1160 V1186 C600 1100 506 960 450 800 Z', '#0d1a0c', { alpha: 0.8, blur: 2 }); shape(g, 'M356 500 C420 620 440 760 520 900 C430 800 380 640 356 500 Z', '#0b160a', { alpha: 0.6, blur: 7 });
};

/* ---------- Oppo Find X: vloeiende vlakken (X10) en glazen bollen (X9) ---------- */
/** Kleuren: boven, onder, licht, diep, rand. */
const fluid = ([top, bottom, light, deep, edge]) => (g) => {
  g.fillStyle = lin(g, 0, 0, 30, 220, `${top} ${bottom}`); g.fillRect(-5, -5, 110, 230);
  const upper = 'M-5 100 C18 66 52 62 78 80 C92 90 100 94 110 92 V118 C86 132 56 126 34 112 C18 102 6 96 -5 100 Z', lower = 'M-5 160 C10 130 34 112 56 112 C76 112 94 128 110 120 V156 C90 188 58 196 30 184 C14 176 2 166 -5 160 Z';
  for (const [d, y0, y1] of [[upper, 62, 130], [lower, 112, 196]]) { shape(g, d, lin(g, 0, y0, 14, y1, `${light} ${deep}`), { blur: 2, alpha: 0.8 }); shape(g, d, null, { line: `#${edge}`, w: 0.9, blur: 0.6, alpha: 0.85 }); }
  shape(g, 'M-5 196 C30 170 70 150 110 92', null, { line: `#${edge}`, w: 0.7, blur: 1, alpha: 0.6 });
};
/** Kleuren: boven, onder, het licht in de bollen, hun schaduw, de rand. */
const orbs = ([top, bottom, light, deep, edge]) => (g) => {
  g.fillStyle = lin(g, 0, 0, 40, 220, `${top} ${bottom}`); g.fillRect(-5, -5, 110, 230);
  for (const [x, y, r, lx, ly] of [[84, 44, 52, 92, 52], [22, 178, 86, 52, 152]]) {
    g.save(); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 14; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = `#${deep}`; g.fill(); g.restore();
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = rad(g, lx, ly, r * 1.15, `${light} ${light}cc ${deep}99 ${deep}00`); g.fill();
    g.save(); g.filter = 'blur(1px)'; g.beginPath(); g.arc(x, y, r - 0.6, Math.PI * 0.8, Math.PI * 1.75); g.strokeStyle = `#${edge}`; g.lineWidth = 0.8; g.stroke(); g.restore();
  }
};
/* ---------- OnePlus 15 en 15R: maansikkels ---------- */
const moons = ([top, bottom, light, deep, edge]) => (g) => {
  g.fillStyle = lin(g, 0, 0, 20, 220, `${bottom} ${top}`); g.fillRect(-5, -5, 110, 230);
  for (const [x, y, r, a] of [[86, 116, 82, 1], [96, 140, 68, 0.95]]) {
    g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 18; g.shadowOffsetX = -4; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = lin(g, x - r, y - r, x, y + r, `${deep} ${bottom}`); g.fill(); g.restore();
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.globalAlpha = a; g.fillStyle = rad(g, x - r * 0.3, y + r * 0.25, r * 0.95, `${light}ee ${light}88 ${deep}00`); g.fill(); g.globalAlpha = 1;
    g.save(); g.filter = 'blur(0.8px)'; g.beginPath(); g.arc(x, y, r - 0.5, Math.PI * 0.62, Math.PI * 1.5); g.strokeStyle = `#${edge}`; g.lineWidth = 1.1; g.stroke(); g.restore();
  }
};
/* ---------- OnePlus Nord: een liggende glazen capsule ---------- */
const bar = ([top, bottom, light, deep, edge]) => (g) => {
  g.fillStyle = lin(g, 0, 0, 0, 220, `${top}@0 ${top}@0.25 ${bottom}@1`); g.fillRect(-5, -5, 110, 230);
  const box = (y0, y1) => { g.beginPath(); g.roundRect(1, y0, 98, y1 - y0, 24); };
  for (const [y0, y1] of [[88, 106], [108, 170]]) {
    box(y0, y1); g.fillStyle = lin(g, 0, y0, 0, y1, `${light}@0 ${deep}@0.4 ${bottom}@0.82 ${deep}@1`); g.fill();
    g.save(); g.filter = 'blur(0.7px)'; box(y0, y1); g.strokeStyle = lin(g, 0, y0, 0, y1, `${edge}ff ${edge}00 ${edge}00 ${edge}aa`); g.lineWidth = 1.2; g.stroke(); g.restore();
  }
};

const LIGHT = 'rgba(255,255,255,.95)', DARK = 'rgba(22,28,38,.84)', op13 = [117, 127, 683, 1363], op12 = [25, 95, 850, 1912], x14 = [70, 10, 395, 732], x15 = [443, 19, 992, 1243], tall = [0, 0, 100, 220];
const FIND = {
  x10blue: [fluid(['dce9ec', '7f9ea8', 'f6fbfc', '8fb2bd', 'ffffff']), DARK], x10coral: [fluid(['f8cdbd', 'c9826a', 'ffe6dc', 'e59a80', 'fff2ec']), LIGHT, 'rgba(120,60,40,.6)'], x10grey: [fluid(['c9c5c6', '6f696c', 'e8e5e6', '8d868a', 'ffffff']), LIGHT, 'rgba(40,34,38,.6)'],
  x10white: [fluid(['eef0f2', 'a9b0b8', 'ffffff', 'c3c9d0', 'ffffff']), DARK],
  x9red: [orbs(['7c1c30', '3a0a16', 'f4a6b0', '8e2238', 'ffd2d8']), LIGHT, 'rgba(50,6,16,.7)'], x9brown: [orbs(['5a3426', '1c0e0a', 'e8cbb8', '6e3c28', 'ffe2cc']), LIGHT, 'rgba(30,14,8,.7)'], x9white: [orbs(['d9d6d2', '9d9894', 'ffffff', 'b9b4ae', 'ffffff']), DARK], x9dark: [orbs(['23252b', '08090c', '9aa0ae', '30333c', 'dfe4f0']), LIGHT, 'rgba(0,0,0,.7)'],
  x9orange: [orbs(['a8521c', '2e1206', 'ffd2a6', 'a4501a', 'ffe6c8']), LIGHT, 'rgba(60,24,6,.7)'],
  op15violet: [moons(['7b4a6c', '2a0f24', 'f1dce8', '7d3766', 'ffd9f0']), LIGHT, 'rgba(36,6,28,.7)'], op15black: [moons(['45567c', '080d1c', 'dfe6f8', '2c3f74', 'd6e2ff']), LIGHT, 'rgba(4,8,22,.7)'], op15sand: [moons(['9a8672', '2e241a', 'f6eee2', '8a7258', 'fff1dc']), LIGHT, 'rgba(36,26,16,.7)'], op15green: [moons(['5f8a4c', '12280f', 'e6f2dc', '3c6a2e', 'e2ffd2']), LIGHT, 'rgba(10,30,8,.7)'],
  nordgrey: [bar(['1d1a2c', '0d0a14', 'd9d2ee', '5d5478', 'e9ddff']), LIGHT], nordblue: [bar(['18222e', '05080c', 'd4e6f4', '41607a', 'd6efff']), LIGHT], nordsand: [bar(['2a2418', '0d0a06', 'eee2c4', '6e6040', 'ffefc4']), LIGHT],
};
const WALLS = {
  ...Object.fromEntries(Object.entries(FIND).map(([n, [draw, ink, shadow]]) => [n, [tall, draw, ink, shadow]])),
  op13blue: [op13, crystal(CRYSTAL.blue), LIGHT, 'rgba(24,52,78,.75)'], op13dune: [op13, crystal(CRYSTAL.dune), LIGHT, 'rgba(84,44,24,.75)'], op13ash: [op13, crystal(CRYSTAL.ash), LIGHT, 'rgba(20,20,26,.75)'], op12light: [op12, glass(false), LIGHT], op12dark: [op12, glass(true), LIGHT],
  x14green: [x14, loops(LOOP.green), DARK], x14black: [x14, loops(LOOP.black), DARK], x14white: [x14, loops(LOOP.white), DARK], x14pink: [x14, loops(LOOP.pink), DARK], x15: [x15, sunset, LIGHT], x15silver: [[14, 12, 272, 770], liquid, DARK],
  nothing: [[948, 42, 1802, 1932], nothing, LIGHT], nothing1: [[34, 32, 590, 1268], anemone, DARK], ...NOTHING_WALLS, fair5: [[714, 133, 1135, 1056], drop, LIGHT], fair6: [[135, 37, 676, 1218], fern, LIGHT],
};
/** Tekent de achtergrond over een scherm van w bij h mm en geeft de kleur van de klok terug, met zo nodig een schaduw erachter. */
export function otherWall(g, w, h, name) {
  const [[x0, y0, x1, y1], draw, ink, shadow] = WALLS[name]; g.save(); g.scale(w / (x1 - x0), h / (y1 - y0)); g.translate(-x0, -y0); draw(g); g.restore(); return [ink, shadow];
}
