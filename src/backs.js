/*
 * Ruggen met een eigen tekening: marmer, leer, hout, golven en de doorzichtige ruggen van Nothing en Fairphone.
 * Getekend in mm, van achteren gezien; `k` is het aantal beeldpunten per mm.
 */
import { NOTHING_ART } from './backs-nothing.js';
import { ONEPLUS_ART } from './backs-oneplus.js';

const random = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const TAU = Math.PI * 2, FONT = '"Geist Variable", sans-serif';

const DOT = { N: '10001 11001 10101 10101 10101 10011 10001', O: '01110 10001 10001 10001 10001 10001 01110', T: '11111 00100 00100 00100 00100 00100 00100', H: '10001 10001 10001 11111 10001 10001 10001', I: '01110 00100 00100 00100 00100 00100 01110', G: '01111 10000 10000 10011 10001 10001 01111' };
/** Puntjesletters van Nothing: hoogte h, begin op 0,0. */
function dotText(g, text, h) {
  const u = h / 7; let x = 0;
  for (const ch of text) { DOT[ch].split(' ').forEach((row, j) => [...row].forEach((v, i) => { if (v === '1') { g.beginPath(); g.arc(x + (i + 0.5) * u * 0.86, (j + 0.5) * u, u * 0.44, 0, TAU); g.fill(); } })); x += u * 5.7; }
  return x;
}

/** Marmer van de groene OnePlus 12: donkere vegen, schuin omhoog. */
export function marble(g, W, H, seed = 11) {
  const rnd = random(seed * 7919), q = g.createLinearGradient(0, 0, W * 0.3, H); ['80b0a6', '64978c', '4a7b71', '315b54'].forEach((c, i) => q.addColorStop(i / 3, `#${c}`)); g.fillStyle = q; g.fillRect(0, 0, W, H);
  const veil = (x, y, len, w, a, col) => { g.save(); g.translate(x, y); g.rotate(-0.98 + (rnd() - 0.5) * 0.22); g.beginPath(); g.moveTo(-len / 2, 0); const p = [0, 1, 2, 3].map(() => (rnd() - 0.5) * w * 2.4); g.bezierCurveTo(-len / 4, p[0] - w / 2, len / 4, p[1] - w / 2, len / 2, p[2]); g.bezierCurveTo(len / 4, p[1] + w / 2, -len / 4, p[0] + w / 2, -len / 2, 0); g.fillStyle = `rgba(${col},${a})`; g.fill(); g.restore(); };
  g.save(); g.filter = 'blur(9px)'; for (let i = 0; i < H * 0.42; i++) veil(rnd() * W, rnd() * H, 18 + rnd() * 46, 2 + rnd() * 5, 0.04 + rnd() * 0.09, rnd() > 0.24 ? '24,66,58' : '186,226,216'); g.restore();
  g.save(); g.filter = 'blur(2.4px)'; for (let i = 0; i < H * 0.95; i++) veil(rnd() * W, rnd() * H, 5 + rnd() * 26, 0.2 + rnd() * 1.1, 0.07 + rnd() * 0.17, rnd() > 0.12 ? '22,58,52' : '196,232,222'); g.restore();
}

const noise = (g, W, H, n, r, light, dark, seed = 5) => { const rnd = random(seed * 104729); for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? light : dark; g.fillRect(rnd() * W, rnd() * H, r, r); } };

/** Nerfjes als van leer: korte, kromme lijntjes met een licht en een donker randje. */
function grain(g, W, H, n, len, dark, light) {
  const rnd = random(90071), d = new Path2D();
  for (let i = 0; i < n; i++) { let x = rnd() * W, y = rnd() * H, a = rnd() * TAU; d.moveTo(x, y); for (let k = 0; k < 3; k++) { a += (rnd() - 0.5) * 1.7; x += Math.cos(a) * len * (0.5 + rnd()); y += Math.sin(a) * len * (0.5 + rnd()); d.lineTo(x, y); } }
  g.lineCap = g.lineJoin = 'round'; g.lineWidth = 0.13; g.save(); g.translate(0.09, 0.1); g.strokeStyle = light; g.stroke(d); g.restore(); g.strokeStyle = dark; g.stroke(d);
}

/** De rug van de Nothing Phone (3a), overgetrokken van een foto waarop 15.72 punten een mm zijn. */
function nothing(g, W, H, c, { tones: t, pale }) {
  g.save(); g.scale(1 / 15.72, 1 / 15.72); g.translate(-52, -3);
  const P = (d) => new Path2D(d), fill = (d, col) => { g.fillStyle = col; g.fill(P(d)); }, line = (d, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.stroke(P(d)); };
  const shade = pale ? 'rgba(70,70,74,' : 'rgba(0,10,20,', lite = pale ? 'rgba(255,255,255,' : 'rgba(210,235,255,', dk = (a) => `${shade}${a})`, lt = (a) => `${lite}${a})`;
  const plate = (d, col, { drop = 0.45, rim = 0.16, blur = 8, dy = 4 } = {}) => { g.save(); g.shadowColor = dk(pale ? drop * 0.6 : drop); g.shadowBlur = blur; g.shadowOffsetY = dy; fill(d, col); g.restore(); line(d, dk(pale ? 0.28 : 0.4), 2.4); g.save(); g.clip(P(d)); g.translate(0, 3); line(d, lt(rim), 2); g.restore(); };
  const hole = (x, y, r, col = dk(0.3)) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 2; g.strokeStyle = dk(0.45); g.stroke(); g.beginPath(); g.arc(x, y + 1.5, r, 0.4, 2.7); g.strokeStyle = lt(0.35); g.stroke(); };
  const screw = (x, y, r = 19) => { g.beginPath(); g.arc(x, y, r + 5, 0, TAU); g.fillStyle = dk(0.75); g.fill(); const q = g.createRadialGradient(x - 6, y - 7, 1, x, y, r); (t.screw ?? ['#ffffff', '#c9c9cb', '#77787c']).forEach((s, i) => q.addColorStop(i / 2, s)); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = q; g.fill(); g.strokeStyle = 'rgba(30,30,34,.7)'; g.lineWidth = 4; g.beginPath(); for (let i = 0; i < 3; i++) { const a = 0.4 + (i * Math.PI) / 3; g.moveTo(x - Math.cos(a) * r * 0.55, y - Math.sin(a) * r * 0.55); g.lineTo(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55); } g.stroke(); };
  const dots = (d, a, s = 8) => { g.save(); g.clip(P(d)); g.fillStyle = lt(a); const [x0, y0, x1, y1] = [100, 60, 1215, 2510]; for (let y = y0, j = 0; y < y1; y += s, j++) for (let x = x0 + (j % 2) * s * 0.5; x < x1; x += s) g.fillRect(x, y, 2.4, 2.4); g.restore(); };
  fill('M-20 -20 H1400 V2700 H-20 Z', t.frame);
  // Bak met de platen
  const tray = 'M110 150 Q110 65 195 65 H1125 Q1210 65 1210 150 V2420 Q1210 2506 1125 2506 H195 Q110 2506 110 2420 Z';
  g.save(); g.shadowColor = dk(0.5); g.shadowBlur = 16; fill(tray, t.panel); g.restore(); line(tray, dk(0.6), 4); g.save(); g.clip(P(tray));
  const top = 'M110 60 H1212 V1100 H110 Z'; dots(top, pale ? 0.35 : 0.07);
  line('M455 60 V182 M512 104 L540 134 H856 V68', dk(0.4), 3); fill('M512 104 L540 134 H856 V66 H486 Z', dk(0.07));
  hole(784, 99, 10); hole(824, 99, 10); hole(265, 150, 36, dk(0.1)); g.beginPath(); g.roundRect(167, 200, 40, 54, 20); g.fillStyle = dk(0.12); g.fill(); g.strokeStyle = dk(0.3); g.lineWidth = 2; g.stroke();
  plate('M105 464 H130 Q149 464 149 484 V680 Q149 700 130 700 H105 Z', dk(0.12)); hole(187, 936, 22, dk(0.1)); hole(148, 1015, 19, dk(0.1)); hole(358, 1054, 12); fill('M397 1042 H424 V1068 H397 Z', dk(0.35)); line('M826 1054 H968', dk(0.75), 11); g.lineCap = 'round'; line('M826 1054 H968', dk(0.75), 11); line('M1186 822 V886', dk(0.3), 3);
  // Lichte hoekplaat
  plate('M866 60 H1212 V340 H1045 L860 182 Z', t.corner, { rim: 0.4 }); g.beginPath(); g.roundRect(908, 107, 26, 52, 13); g.fillStyle = t.circle; g.fill(); g.lineWidth = 2; g.strokeStyle = dk(0.45); g.stroke(); g.beginPath(); g.arc(1069, 217, 41, 0, TAU); g.fillStyle = t.circle; g.fill(); g.beginPath(); g.arc(1162, 134, 30, 0, TAU); g.fillStyle = t.circle; g.fill();
  // De grote schijf met fijne ringen
  g.save(); g.shadowColor = dk(0.55); g.shadowBlur = 12; g.shadowOffsetY = 5; g.beginPath(); g.arc(658, 583, 446, 0, TAU); g.fillStyle = t.circle; g.fill(); g.restore(); g.lineWidth = 3; g.strokeStyle = dk(0.6); g.stroke();
  g.save(); g.beginPath(); g.arc(658, 583, 443, 0, TAU); g.clip(); const q = g.createLinearGradient(0, 137, 0, 1030); q.addColorStop(0, lt(0.02)); q.addColorStop(0.75, lt(0)); q.addColorStop(1, lt(0.16)); g.fillStyle = q; g.fillRect(200, 130, 920, 910);
  for (let r = 150; r < 444; r += 7) { g.beginPath(); g.arc(658, 583, r, 0, TAU); g.lineWidth = 2.4; g.strokeStyle = (r / 7) % 2 < 1 ? lt(pale ? 0.5 : 0.09) : dk(pale ? 0.05 : 0.13); g.stroke(); }
  g.restore(); g.beginPath(); g.arc(560, 277, 59, 0, TAU); g.fillStyle = t.boss ?? t.circle; g.fill(); hole(560, 898, 21, dk(0.14));
  for (const [x, y] of [[170, 115], [484, 121], [150, 338], [150, 765], [1162, 134]]) screw(x, y); screw(1069, 217, 9);
  fill('M1126 1021 H1212 V1098 H1126 Z', t.red ?? '#c3272b');
  // Onderste helft
  fill('M105 1102 H1215 V2510 H105 Z', t.deep); line('M105 1101 H1215', dk(0.95), 5); line('M105 1106 H1215', lt(0.2), 2);
  plate('M105 1472 H474 V1832 H105 Z', t.box[0]); g.save(); g.clip(P('M105 1472 H474 V1832 H105 Z')); noiseIn(g, 110, 1475, 364, 356, 1500, lt(0.07), dk(0.1)); g.restore();
  plate('M105 1832 H474 V2186 H105 Z', t.box[1], { drop: 0.1 }); plate('M105 2186 H474 V2510 H105 Z', t.box[2], { drop: 0.1 }); hole(174, 1550, 19); hole(174, 1611, 19); hole(394, 2102, 17); line('M105 1911 H164 L174 1918', dk(0.7), 7); fill('M105 1911 H156 V2042 Q156 2062 138 2062 H105 Z', dk(0.13)); fill('M458 2378 H474 V2420 H458 Z', dk(0.4));
  // Brede linten met gegoten banen
  const band = 'M298 1113 H890 C1080 1113 1205 1250 1205 1440 V1908 H1045 L1012 1874 Q996 1866 992 1884 L1028 1924 V2510 H850 V1512 L878 1500 Q900 1486 880 1470 H118 V1290 H298 Z'; plate(band, t.ribbon); g.save(); g.clip(P(band));
  const groove = (d) => { line(d, dk(pale ? 0.1 : 0.2), 2.6); g.save(); g.translate(0, 3); line(d, lt(pale ? 0.6 : 0.12), 2); g.restore(); };
  for (let i = 0; i < 13; i++) { const y = 1186 + i * 18, x = 1130 - i * 18, r = Math.max(24, 300 - i * 18); groove(`M${i < 6 ? 430 + i * 4 : 118} ${y} H${i < 6 ? 890 : 484} ${i < 6 ? '' : `L526 ${y - 14} H890 `}C${890 + r * 0.55} ${y - (i < 6 ? 0 : 14)} ${x} ${y + r * 0.45} ${x} ${y + r} V${1650 + i * 6} C${x} ${1740 + i * 3} ${x + 40 + i * 2} ${1790 + i * 6} ${1206} ${1700 + i * 14}`); }
  for (let i = 0; i < 9; i++) groove(`M${306 + i * 15} 1113 V${1150 + i * 3} C${306 + i * 15} 1230 ${360 + i * 9} ${1288 - i * 6} 440 ${1290 - i * 12}`);
  g.fillStyle = dk(0.3); g.fillRect(448, 1108, 24, 42); dots('M118 1418 H890 Q910 1430 900 1470 H118 Z M470 1116 H890 C1060 1116 1190 1250 1190 1440 V1530 H1166 V1440 C1166 1262 1060 1142 890 1142 H470 Z M850 1512 H905 V1770 L1000 1870 L1028 1924 V2510 H850 Z', pale ? 0.4 : 0.13, 7); line('M118 1415 H870 Q910 1415 908 1460', dk(0.18), 2); g.restore();
  fill('M720 1474 H850 V1984 H748 Q720 1984 720 1960 Z', dk(pale ? 0.05 : 0.18)); const hook = 'M485 1474 H720 V1955 Q720 1986 750 1986 H846 V2222 H740 C595 2222 485 2100 485 1960 Z'; plate(hook, t.ribbon); g.save(); g.clip(P(hook));
  for (let i = 0; i < 16; i++) { const x = 500 + i * 13.5, a = 1640 + i * 5; groove(`M${x} 1470 V${a} L${x + 16} ${a + 22} V1955 C${x + 16} ${2110 - i * 8} ${610 + i * 9} ${2206 - i * 13} 748 ${2206 - i * 13} H770 L800 ${2190 - i * 13} H850`); } dots('M690 1868 H720 V1990 H846 V2016 H738 Q690 2010 690 1960 Z', 0.12, 7); g.restore();
  g.fillStyle = dk(0.6); g.beginPath(); g.roundRect(850, 1471, 40, 32, 16); g.fill();
  g.beginPath(); g.arc(203, 1200, 85, 0, TAU); g.save(); g.shadowColor = dk(0.5); g.shadowBlur = 8; g.fillStyle = t.ribbon; g.fill(); g.restore(); g.lineWidth = 3; g.strokeStyle = dk(0.6); g.stroke(); for (const [x, y] of [[245, 1155], [158, 1242]]) { g.save(); g.translate(x, y); g.rotate(0.75); g.strokeStyle = dk(0.5); g.lineWidth = 3; g.strokeRect(-12, -7, 24, 14); g.restore(); }
  hole(1108, 1150, 24, dk(0.08)); hole(1160, 1200, 24, dk(0.08)); hole(1165, 1611, 18, dk(0.2)); fill('M1030 1912 H1212 V2255 H1030 Z', dk(0.08)); line('M474 2254 H850 M1030 2256 H1212', dk(0.85), 4); fill('M474 2256 H850 V2510 H474 Z M1030 2258 H1212 V2510 H1030 Z', dk(pale ? 0.05 : 0.16)); g.strokeStyle = dk(0.3); g.lineWidth = 2; g.strokeRect(792, 2280, 40, 116); g.strokeRect(879, 2166, 16, 30); g.strokeRect(980, 2166, 16, 30); line('M626 2470 H694', dk(0.7), 7); hole(763, 2470, 21, dk(0.1)); hole(944, 2386, 18, dk(0.05)); hole(925, 2446, 18, dk(0.05)); line('M962 2510 V2455 H986', dk(0.7), 6);
  for (const [x, y] of [[551, 2286], [558, 2470], [1117, 2291], [1140, 2470]]) screw(x, y);
  g.restore();
  // Opschriften
  g.save(); g.translate(180, 2332); g.rotate(-Math.PI / 2); g.fillStyle = t.ink; dotText(g, 'NOTHING', 35); g.restore();
  g.save(); g.translate(1082, 2200); g.rotate(-Math.PI / 2); g.fillStyle = t.small; const rnd = random(4242); for (let j = 0; j < 4; j++) for (let x = 0, n = [86, 120, 300, 230][j]; x < n; x += 10) if (rnd() > 0.12) g.fillRect(x, j * 21, 6.5, 13); g.restore();
  g.strokeStyle = t.small; g.lineWidth = 9; for (const y of [2345, 2388]) { g.beginPath(); g.arc(1117, y, 36, 0.3, Math.PI - 0.3); g.stroke(); } g.lineWidth = 6; line('M1117 2350 V2378', t.small, 6); line('M1072 2214 L1160 2288 M1072 2288 L1160 2214 M1086 2224 H1150 L1140 2282 H1096 Z', t.small, 4);
  g.restore();
}
/** De rug van de Nothing Phone (1): de draadloze oplader, de lange kabel en de lichtstrips onder doorzichtig glas. In mm, van een foto met 8 punten per mm. */
function nothing1(g, W, H, c, { pale }) {
  const P = (d) => new Path2D(d), dk = (a) => (pale ? `rgba(34,38,46,${a})` : `rgba(4,6,10,${Math.min(1, a * 1.25)})`), lt = (a) => (pale ? `rgba(255,255,255,${a})` : `rgba(178,192,216,${a * 0.42})`);
  const t = pale ? { rim: '#e9eaec', low: '#e2e2e4', plate: '#f4f4f5', coil: '#f3f3f5', disc: '#e9e9eb', ink: '#a9abb0', glyph: '#fdfdfd', edge: '#c2c4c8' } : { rim: '#4a4d53', low: '#3b3e43', plate: '#4a4d53', coil: '#42454b', disc: '#4b4e54', ink: '#cfd2d7', glyph: '#f1f3f5', edge: '#1c1e21' };
  const fill = (d, col) => { g.fillStyle = col; g.fill(P(d)); }, line = (d, col, w = 0.14) => { g.strokeStyle = col; g.lineWidth = w; g.stroke(P(d)); }, seam = (d, a = 0.7, w = 0.17) => { g.save(); g.translate(0.08, 0.14); line(d, lt(0.8), w); g.restore(); line(d, dk(a), w); };
  const plate = (d, col = t.plate, a = 0.45) => { g.save(); g.shadowColor = dk(pale ? 0.28 : 0.6); g.shadowBlur = 5; g.shadowOffsetY = 2; fill(d, col); g.restore(); g.save(); g.clip(P(d)); g.translate(0.05, 0.16); line(d, lt(0.9), 0.22); g.restore(); line(d, dk(a), 0.13); };
  const weave = (d, a = pale ? 0.09 : 0.42) => { g.save(); g.clip(P(d)); g.lineWidth = 0.16; for (let i = -170; i < 90; i += 0.52) { g.strokeStyle = dk(a); g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 170, 170); g.stroke(); g.strokeStyle = lt(pale ? 0.8 : 0.3); g.beginPath(); g.moveTo(i + 0.22, 0); g.lineTo(i + 170.22, 170); g.stroke(); } g.restore(); };
  const ring = (x, y, r, a = 0.35, col) => { g.beginPath(); g.arc(x, y, r, 0, TAU); if (col) { g.fillStyle = col; g.fill(); } g.lineWidth = 0.12; g.strokeStyle = dk(a); g.stroke(); };
  const screw = (x, y, r = 1.3) => { g.beginPath(); g.arc(x, y, r + 0.12, 0, TAU); g.fillStyle = dk(0.8); g.fill(); const q = g.createRadialGradient(x - 0.4, y - 0.5, 0.1, x, y, r); (pale ? ['#ffffff', '#c6c7ca', '#6d6f75'] : ['#8b9099', '#3a3e46', '#0c0e11']).forEach((s, i) => q.addColorStop(i / 2, s)); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = q; g.fill(); g.strokeStyle = pale ? 'rgba(20,22,26,.8)' : 'rgba(0,0,0,.85)'; g.lineWidth = 0.3; g.beginPath(); for (let i = 0; i < 3; i++) { const a = 0.4 + (i * Math.PI) / 3; g.moveTo(x - Math.cos(a) * 0.7, y - Math.sin(a) * 0.7); g.lineTo(x + Math.cos(a) * 0.7, y + Math.sin(a) * 0.7); } g.stroke(); };
  g.lineJoin = 'round'; g.lineCap = 'butt';
  // Rand onder het glas, en de bak met de platen
  fill(`M-5 -5 H${W + 5} V${H + 5} H-5 Z`, t.rim); const tray = 'M3.3 13 Q3.3 3.6 12.8 3.6 H62.8 Q72.3 3.6 72.3 13 V146 Q72.3 155.3 62.8 155.3 H12.8 Q3.3 155.3 3.3 146 Z'; fill(tray, t.low); g.save(); g.clip(P(tray));
  // Bovenste helft: vlak met weefsel, plaatje naast de camera's en het blok met het rode lampje
  const cam = 'M3 3 H29.2 V35.2 H3 Z'; fill(cam, t.plate); fill('M20 3 H29.2 V13.4 H24 Q23.6 7.6 20 3 Z', t.low); seam('M3 35.2 H22 M30.7 34.2 V35.2 H36.1 V34.2 M39.4 34.2 V35.4', 0.85, 0.2); line('M22.7 29.2 H29.2 M21.8 32 H29.2', dk(0.4)); line('M22.6 13.4 V29.2', dk(0.4)); plate('M22.7 13.6 H29.2 V29.2 H22.7 Z', t.plate, 0.2);
  const top = 'M29.2 4.2 H60.6 V12.2 L42.4 33.4 Q41.6 34.2 40.6 34.2 H30.6 Q29.2 34.2 29.2 32.8 Z'; plate(top, t.plate, 0.7); weave(top); fill('M18 3.5 H32.7 L31.9 4.3 H18.2 Z', dk(0.75)); fill('M57 3.5 H68 L71 6.6 L66 4.1 H57 Z', dk(0.75)); line('M68.4 19 V13.6 H72.3', dk(0.4));
  const block = 'M59.6 19.2 H72.3 V34.5 H61.2 C58.2 31.6 57.4 28.6 57.4 25.8 C57.4 23 58.2 20.8 59.6 19.2 Z'; plate(block, t.plate, 0.5); seam('M61.2 34.5 H72.2 V19.4', 0.75, 0.2); ring(66.8, 26.8, 2.5, 0.22, pale ? '#f7f7f8' : '#3a3e46'); g.beginPath(); g.arc(66.8, 26.8, 0.65, 0, TAU); g.fillStyle = '#b3202c'; g.fill(); ring(25.8, 17.5, 2.5, 0.3); g.beginPath(); g.arc(25.8, 17.5, 0.6, 0, TAU); g.fillStyle = dk(0.6); g.fill();
  // Weefsel rond de oplader, met de drie ronde vlakjes rechtsboven
  const around = 'M3 35.3 H57.4 L72.6 35.3 V119.6 H62.6 L62.2 122.2 H29 L28.4 120.8 C20.6 119 15 116 10.9 112.6 L3 105 Z'; fill(around, t.plate); weave(around); fill('M39.4 35.3 H57.4 V40.2 C52 37.6 46 36.7 39.4 36.6 Z', t.low); for (const [x, y, r] of [[64.3, 40, 3], [70, 38.9, 1.7], [70, 43, 1.6]]) ring(x, y, r, 0.25, t.plate); plate('M3 41 H6.2 L7.2 42 V47 H3 Z', t.low, 0.6);
  // Spoel van de draadloze oplader: twee keer afgeplatte cirkel met fijne ringen
  const coil = 'M6.45 57.4 A37.5 37.5 0 0 1 69.2 57.4 V99.4 A37.5 37.5 0 0 1 6.45 99.4 Z', halo = 'M6.45 54.8 A39.2 39.2 0 0 1 69.2 54.8 V102 A39.2 39.2 0 0 1 6.45 102 Z'; fill(halo, t.plate); weave(halo); seam(halo, 0.65, 0.16); fill(coil, t.coil);
  g.save(); g.clip(P(coil)); for (let r = 10.4; r < 40; r += 0.4) { g.beginPath(); g.arc(37.8, 78.5, r, 0, TAU); g.lineWidth = 0.17; g.strokeStyle = dk(pale ? 0.05 : 0.42); g.stroke(); g.beginPath(); g.arc(37.8, 78.5, r + 0.2, 0, TAU); g.lineWidth = 0.13; g.strokeStyle = lt(pale ? 0.9 : 0.34); g.stroke(); }
  { const q = g.createConicGradient(0.5, 37.8, 78.5); [0, 0.25, 0.5, 0.75, 1].forEach((o, i) => q.addColorStop(o, i % 2 ? dk(pale ? 0.02 : 0.1) : lt(pale ? 0.3 : 0.34))); g.fillStyle = q; g.fillRect(3, 38, 70, 82); } g.restore(); seam(coil, 0.6, 0.15);
  g.save(); g.shadowColor = dk(0.4); g.shadowBlur = 4; fill('M42.4 69.7 L43.4 68.6 Q44 68.1 44.7 68.6 L46.4 70.2 L44.6 72 Z', t.disc); g.beginPath(); g.arc(37.8, 78.5, 9.95, 0, TAU); g.fillStyle = t.disc; g.fill(); g.restore(); ring(37.8, 78.5, 9.95, 0.5); line('M42.4 69.7 L43.4 68.6 Q44 68.1 44.7 68.6 L46.4 70.2', dk(0.5)); fill('M63.4 80 Q63.4 78.6 64.6 78.6 H72.3 V86 H69.2 Z', t.low); seam('M63.4 80 Q63.4 78.6 64.6 78.6 H69.2 M69.8 78.6 H71.8', 0.5, 0.15); line('M63.4 80 L69 86.4', dk(0.22));
  // Onderste helft: kabel links, deksel van de laadprint rechts
  const lid = 'M23 128 L28.8 122.3 H62.3 V120.8 Q62.3 119.5 63.6 119.5 H72.3 V155.4 H22 Z'; plate(lid, t.plate, 0.3); fill('M62.4 119.6 H72.3 V122.3 H62.4 Z', t.low); seam('M28.9 122.3 H62.3 V120.8 Q62.3 119.5 63.6 119.5 H72.3', 0.95, 0.24); fill('M68.9 119.5 H69.3 V122.4 H68.9 Z M70.6 119.5 H71.3 V122.4 H70.6 Z', dk(0.95)); fill('M34.6 122.4 H41 V123.8 Q40.6 124.9 39.4 124.9 H36 Q34.6 124.9 34.6 123.8 Z', t.low); line('M34.6 122.4 V123.8 Q34.6 124.9 36 124.9 H39.4 Q40.6 124.9 41 123.8', dk(0.3));
  fill('M11 112.8 C16 117 22 119.8 28.5 121.2 V124 H12.9 Z', t.low); const tail = 'M3.2 105.6 L12 113.8 Q12.9 114.8 12.9 117 V142.6 H13.5 V131 Q13.5 122.8 21.8 122.8 H28.4 L23.4 128 Q22.7 129 22.7 132 V148 Q22.7 155.2 15.6 155.2 H3 Z'; plate(tail, t.plate, 0.35); seam('M12.95 116 V136.8 M22.7 132 V136.8', 0.9, 0.22); seam('M10.9 112.4 C16 117 22 119.8 28.6 120.9', 0.8, 0.2);
  g.save(); g.clip(P(tail)); for (let i = 0; i < 9; i++) { line(`M${4.2 + i * 0.5} ${110 + i} V${148 - i * 0.6} Q${4.6 + i * 0.6} ${153.4 - i * 0.6} ${11 + i * 0.3} ${153.6 - i * 0.7} Q${21.6 - i * 0.6} ${153.4 - i * 0.7} ${21.6 - i * 0.6} ${147 - i * 0.6} V${130 + i * 0.4} Q${21.6 - i * 0.5} ${124.4 + i * 0.4} 28 ${123.6 + i * 0.5}`, dk(pale ? 0.05 : 0.22), 0.1); line(`M${4.35 + i * 0.5} ${110 + i} V${148 - i * 0.6}`, lt(0.4), 0.08); } g.restore();
  fill('M3.3 109 H4.4 V110 H4 V122.6 H4.4 V123.6 H3.3 Z M3.3 130 H3.8 V137.4 H3.3 Z', dk(0.95)); ring(6.1, 111.3, 0.45, 0.35); ring(13.2, 153.2, 0.55, 0.45);
  fill('M28.2 147.2 L33.5 141 H34.2 V150.4 L31.4 150.8 L28.6 153 Z', pale ? '#d3d3d6' : '#1f2227'); { const d = 'M28.2 147.2 L33.5 141 H34 V150.4 L31.4 150.6 L28.2 153 Z'; g.save(); g.clip(P(d)); g.strokeStyle = dk(pale ? 0.45 : 0.7); g.lineWidth = 0.16; for (let i = 0; i < 40; i++) { g.beginPath(); g.moveTo(22 + i * 0.55, 154); g.lineTo(32 + i * 0.55, 142); g.stroke(); } g.restore(); } seam('M34.4 141 H33.5 L28.2 147.2 V152 Q27.6 154 25.6 154 Q24.4 154 23.8 153.2', 0.7, 0.18); fill('M29.2 152 H34.8 V155.4 H29.2 Z', t.low);
  plate('M62.2 155.4 V144 C62.4 139.8 65 137.5 68.6 137.5 H72.3 V155.4 Z', t.low, 0.5); seam('M71.9 123 V136.6 Q71.9 137.5 71 137.5 H69', 0.75, 0.18); plate('M51.5 155.4 V151.4 Q51.5 149.5 53.1 149.5 Q54.7 149.5 54.7 151.4 V154 L56 155.4 Z', t.low, 0.4); seam('M35 155.2 H51.5 M56 155.2 H62', 0.95, 0.24); line('M58 138.6 C58.4 137.4 60 137.6 61 137.6 Q62 138 62 139 Q61.8 140.3 60.6 140.3 C59.4 140.3 60 139 58.8 139.4 Q57.8 139.4 58 138.6 Z', dk(0.4)); ring(60.6, 120.6, 0.7, 0.3); ring(28.9, 138.8, 1.7, 0.25);
  g.restore(); line(tray, dk(0.7), 0.2);
  // De lichtstrips
  const glyph = (d, w = 2.7) => { g.save(); g.lineCap = 'round'; g.shadowColor = pale ? 'rgba(60,66,78,.4)' : 'rgba(0,0,0,.5)'; g.shadowBlur = 3; line(d, t.edge, w + 0.22); g.shadowBlur = 0; line(d, t.glyph, w); g.restore(); };
  glyph('M70.55 80 V102.2 A40.5 40.5 0 0 1 5.05 102.2 V54.8 A40.5 40.5 0 0 1 69 52.6'); fill('M36.1 34.3 H39.4 V37.2 H36.1 Z', t.plate); line('M36.1 34.3 V36.7 M39.4 34.3 V36.7', dk(0.55)); g.save(); g.lineCap = 'butt'; line('M21.7 13.4 A8.2 8.2 0 0 0 5.3 13.4 V28 A8.2 8.2 0 0 0 21.7 28 V23.3', t.edge, 2.92); line('M21.7 13.3 A8.2 8.2 0 0 0 5.3 13.3 V28 A8.2 8.2 0 0 0 21.7 28 V23.4', t.glyph, 2.7); g.restore(); glyph('M65 10.4 L51.2 26.7', 2.8); glyph('M37.75 128.6 V144.9', 2.6); glyph('M37.75 150.4 V151.4', 2.6);
  for (const [x, y] of [[27, 5.8], [57.2, 10.2], [69.9, 15.2], [5.5, 45.1], [28.9, 138.8], [6.1, 151.5], [31.3, 152.5], [66.7, 153.4], [68, 138.8]]) screw(x, y);
  // Opschriften
  g.save(); g.translate(7, 145.3); g.rotate(-Math.PI / 2); g.fillStyle = t.ink; dotText(g, 'NOTHING', 2.35); g.restore(); g.save(); g.translate(64.2, 135); g.rotate(-Math.PI / 2); g.fillStyle = t.ink; const rnd = random(5151); for (let j = 0; j < 5; j++) for (let x = 0, n = [6, 14.6, 20, 15.4, 5][j]; x < n; x += 0.62) if (rnd() > 0.12) g.fillRect(x, j * 1.12, 0.42, 0.72); g.restore();
  g.strokeStyle = t.ink; g.lineWidth = 0.42; for (const y of [143.2, 147.4]) { g.beginPath(); g.arc(66.8, y, 2.3, -0.1, Math.PI + 0.1); g.stroke(); } line('M66.8 143.4 V145.4', t.ink, 0.4); line('M64.4 136.2 L69.4 141.6 M69.4 136.2 L64.4 141.6 M65.2 136.8 H68.8 L68.2 141 H65.8 Z', t.ink, 0.24);
}
const noiseIn = (g, x, y, w, h, n, light, dark) => { g.save(); g.translate(x, y); noise(g, w, h, n, 3, light, dark); g.restore(); };

/** De doorzichtige Fairphone 5: de blauwe vlakken van de onderdelen schijnen door. Overgetrokken van een foto met 4.25 punten per mm. */
function fair5clear(g, W, H) {
  const q = g.createLinearGradient(0, 0, W * 0.2, H); q.addColorStop(0, '#39383d'); q.addColorStop(0.45, '#2b2a2f'); q.addColorStop(1, '#2a2a2e'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  g.save(); g.scale(1 / 4.25, 1 / 4.288); g.translate(-437, -49); const fill = (d, col, blur = 0.6) => { g.save(); g.filter = `blur(${blur}px)`; g.fillStyle = col; g.fill(new Path2D(d)); g.restore(); }, line = (d, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.stroke(new Path2D(d)); };
  g.lineJoin = 'round'; const pale = 'rgba(150,140,144,.52)';
  fill('M440 268 H500 Q514 268 514 282 V303 H440 Z', 'rgba(0,0,0,.12)', 2); fill('M457 304 H717 V638 H457 Z', 'rgba(0,0,0,.22)', 2); line('M457 304 H717 V638 H457 Z', 'rgba(150,150,158,.24)', 0.8); line('M440 268 H500 Q514 268 514 282 V303', 'rgba(150,150,158,.18)', 0.8);
  // Antennes
  fill('M448 192 H455 L462 128 L470 90 L492 74 H521 V61 H489 L466 74 L450 98 Z M552 65 H620 V84 H611 L622 116 L605 108 V83 L567 80 V74 H552 Z M703 107 H729 V120 H745 V173 H733 V140 H718 V143 H703 Z M702 225 H712 V268 H703 L702 291 H738 V285 H744 V264 H724 V240 H718 V226 Z M445 644 H465 V683 H457 V668 H452 V678 H444 Z M684 711 L690 704 H711 V730 H686 Z', pale, 1);
  fill('M709 113 H722 V134 H709 Z M560 70 H604 V77 H560 Z M708 246 H717 V262 H708 Z M455 98 L462 90 L458 140 L452 180 Z', '#333237', 1);
  // Blauwe vlakken
  fill('M617 160 L678 223 H590 Z', '#2d5287', 0.8); fill('M587 226 H684 L697 241 V291 H560 Z', '#2c68b3', 0.8); fill('M549 316 H717 V373 L513 405 Z', '#2b66b0', 0.8); fill('M457 552 L560 553 C615 553 652 590 652 634 H457 Z', '#30569a', 0.8); fill('M480 654 H632 C628 690 605 704 575 704 H480 Z', '#2f5498', 0.8);
  // Het verhoogde vlak van binnen in de achterkant
  g.beginPath(); g.roundRect(532, 222, 169, 289, 8); g.fillStyle = 'rgba(120,150,190,.05)'; g.fill(); g.strokeStyle = 'rgba(190,196,210,.2)'; g.lineWidth = 0.9; g.stroke();
  fill('M602 278 H622 V300 H602 Z', '#2a2a2f', 0.4); fill('M549 291 L600 292 L603 297 H549 Z M624 292 H686 V296 H628 Z', 'rgba(206,200,196,.62)', 0.6); fill('M530 654 H565 V667 H530 Z', '#2b2b30', 0.4);
  for (const [x, y] of [[459, 216], [460, 290], [640, 128], [732, 94], [729, 219], [612, 293], [612, 658], [455, 674], [554, 716], [729, 660], [680, 717]]) { const s = g.createRadialGradient(x, y, 0, x, y, 6); s.addColorStop(0, 'rgba(186,182,186,.85)'); s.addColorStop(0.7, 'rgba(160,156,160,.7)'); s.addColorStop(1, 'rgba(150,146,150,0)'); g.fillStyle = s; g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); }
  // Tekentjes: camera, luidspreker, batterij
  const ico = '#3565a4'; g.fillStyle = ico; g.beginPath(); g.roundRect(656, 142, 18, 13, 2); g.roundRect(661, 139, 8, 5, 1); g.fill(); g.strokeStyle = '#2f2f35'; g.lineWidth = 1.4; g.beginPath(); g.arc(665, 148.5, 3.6, 0, TAU); g.stroke(); fill('M656 167 H661 L668 162 V178 L661 173 H656 Z', ico, 0.2); g.strokeStyle = ico; g.beginPath(); g.arc(667, 170, 6, -0.9, 0.9); g.stroke();
  fill('M467 323 H481 V347 H467 Z', '#3b77c4', 0.3); fill('M476 326 L470 336 H474 L472 344 L478 333 H474 Z', '#232329', 0.1); fill('M526 683 H531 L537 678 V692 L531 687 H526 Z', '#28282d', 0.2); g.strokeStyle = '#28282d'; g.lineWidth = 1.5; g.beginPath(); g.arc(537, 685, 5, -0.9, 0.9); g.moveTo(554, 685); g.stroke(); g.strokeRect(552, 681, 15, 6.5);
  g.fillStyle = 'rgba(232,231,234,.86)'; g.textAlign = 'center'; g.font = `600 23.5px ${FONT}`; for (const [s, y] of [['Change', 433], ['is in your', 460], ['hands', 487]]) g.fillText(s, 616, y);
  g.restore(); g.fillStyle = 'rgba(190,184,190,.035)'; g.fillRect(0, 0, W, H);
}

export const OTHER_ART = {
  ...ONEPLUS_ART,
  marble: Object.assign((g, W, H) => marble(g, W, H), { k: 8 }),
  // OnePlus 13: blauw met een nerf als leer, wit met een fijne korrel, zwart met een houtnerf
  leather: Object.assign((g, W, H) => { grain(g, W, H, 11000, 0.62, 'rgba(6,14,38,.24)', 'rgba(150,180,235,.12)'); noise(g, W, H, 26000, 0.13, 'rgba(255,255,255,.035)', 'rgba(0,0,0,.07)'); }, { k: 12 }),
  pebble: Object.assign((g, W, H) => { grain(g, W, H, 4200, 0.9, 'rgba(150,152,160,.11)', 'rgba(255,255,255,.6)'); noise(g, W, H, 30000, 0.14, 'rgba(255,255,255,.4)', 'rgba(120,122,130,.07)'); }, { k: 12 }),
  wood: Object.assign((g, W, H) => { const rnd = random(31337); g.lineCap = 'round'; for (let i = 0; i < 15000; i++) { const x = rnd() * W * 1.1 - 3, y = rnd() * H, l = 0.8 + rnd() * 4.5; g.lineWidth = 0.05 + rnd() * 0.12; g.strokeStyle = i % 2 ? `rgba(0,0,0,${0.1 + rnd() * 0.26})` : `rgba(255,255,255,${0.02 + rnd() * 0.075})`; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - l * 0.03, y + l / 2, x - l * 0.16, y + l); g.stroke(); } }, { k: 12 }),
  silk: Object.assign((g, W, H) => noise(g, W, H, 42000, 0.12, 'rgba(255,255,255,.07)', 'rgba(0,0,0,.12)'), { k: 10 }),
  skin: Object.assign((g, W, H) => { grain(g, W, H, 5200, 0.8, 'rgba(150,100,118,.13)', 'rgba(255,255,255,.32)'); }, { k: 12 }),
  // Xiaomi 15 Liquid Silver: golven in glanzend zilver
  waves: Object.assign((g, W, H) => {
    const w = 178, h = Math.round((w * H) / W), cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x2 = cv.getContext('2d'), im = x2.createImageData(w, h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const x = (i / w) * W, y = (j / h) * H, bend = Math.sin(x * 0.07 + y * 0.031) * 7 + Math.sin(y * 0.083 - x * 0.05) * 5, u = y + x * 0.42 + bend;
      const v = Math.sin(u * 0.52 + Math.sin(x * 0.16) * 1.3) * 0.62 + Math.sin(u * 0.27 + x * 0.12) * 0.38, s = 0.5 + 0.5 * v, L = 98 + 152 * s ** 1.5, k = (j * w + i) * 4;
      im.data[k] = L; im.data[k + 1] = L + 1; im.data[k + 2] = L + 4; im.data[k + 3] = 255;
    }
    x2.putImageData(im, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(cv, 0, 0, W, H);
  }, { k: 8 }),
  nothing: Object.assign(nothing, { k: 14 }),
  nothing1: Object.assign(nothing1, { k: 14 }),
  ...NOTHING_ART,
  fair5clear: Object.assign(fair5clear, { k: 12 }),
  /** Verzonken vlak onderaan de Fairphone (Gen. 6). */
  fair6: Object.assign((g, W, H, c, color) => {
    noise(g, W, H, 26000, 0.13, 'rgba(255,255,255,.035)', 'rgba(0,0,0,.05)'); const box = () => { g.beginPath(); g.roundRect(2.9, 137.8, 67.9, 16.4, 8.2); };
    g.save(); box(); g.clip(); const q = g.createLinearGradient(0, 137.8, 0, 150); q.addColorStop(0, color.hollow ?? 'rgba(0,0,0,.2)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 136, W, 20); g.restore();
  }, { k: 10 }),
};
