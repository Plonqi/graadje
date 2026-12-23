/*
 * Het binnenwerk van de Galaxy S25 en S25+, nagetekend van demontagefoto's.
 *
 * Alle vormen staan in de coördinaten van die foto's (mm, gezien vanaf de
 * achterkant). De foto's tonen de S25+. Drie zones zetten elk punt om naar het
 * toestel zelf: bij het gewone model zijn de onderdelen boven en onder even
 * groot, alleen de batterij ertussen is korter en smaller.
 */
import * as THREE from 'three';
import { canvasTexture, disc } from './shapes.js';

const base = (x) => x - 3.4 - (x - 14) * 0.012, plus = (x) => 2.5 + (x - 6.2) * 1.0742;
const FIT = {
  s25: {
    top: (x, y) => [base(x), y + 0.7], mid: (x, y) => [base(x), 51.7 + (y - 51) * 0.869], bot: (x, y) => [base(x) + 0.35, y - 10],
    code: 'S931', cell: 'EB-BS931ABY', typical: '4000 mAh, 15.52 Wh', rated: '3885 mAh, 15.07 Wh',
  },
  s25plus: {
    top: (x, y) => [plus(x), 13.1 + (y - 12) * 1.046], mid: (x, y) => [plus(x), 53.9 + (y - 51) * 0.982], bot: (x, y) => [plus(x) + 0.7, y + 1.5],
    code: 'S936', cell: 'EB-BS936ABY', typical: '4900 mAh, 19.02 Wh', rated: '4755 mAh, 18.45 Wh',
  },
};
let ZONE, SHAPES; // van het toestel dat nu gebouwd wordt
const any = (x, y) => (y < 51 ? ZONE.top(x, y) : y > 132.5 ? ZONE.bot(x, y) : ZONE.mid(x, y)); // kabels lopen door alle zones
const known = {};
function use(kind) {
  ZONE = FIT[kind]; ZONE.any = any;
  SHAPES = known[kind] ??= makeShapes();
}

/** Plaatsen van de onderdelen in mm: midden, breedte, hoogte. */
export function layoutS25(kind, lenses) {
  ZONE = FIT[kind];
  const at = (zone, x, y, w, h) => { const [a, b] = ZONE[zone](x, y); return { x: a, y: b, w, h }; };
  const l = lenses[1], r = l.r * 2, [, top] = ZONE.mid(0, 57), [, end] = ZONE.mid(0, 131), [x0] = ZONE.mid(7.6, 0), [x1] = ZONE.mid(71.2, 0);
  return {
    camera: { x: l.x, y: l.y, w: r, h: lenses[2].y - lenses[0].y + r },
    soc: at('top', 48.3, 32.8, 17, 17), memory: at('top', 36.7, 39.7, 6.2, 8.4), modem: at('top', 64.1, 37, 7, 12),
    battery: { x: (x0 + x1) / 2, y: (top + end) / 2, w: x1 - x0, h: end - top },
    port: at('bot', 38.2, 152.3, 9.4, 6.4), speaker: at('bot', 17.5, 148, 23.6, 12.4), boards: [], subboard: at('bot', 51, 143.4, 42, 20.6),
  };
}

/* ---------- Vormen ---------- */

/** Rondt de hoeken van een veelhoek af. Een punt mag een eigen straal hebben: [x, y, r]. */
function smooth(pts, r, zone) {
  const f = ZONE[zone], q = pts.map((p) => [...f(p[0], p[1]), p[2] ?? r]), out = [];
  q.forEach(([x, y, rad], i) => {
    const a = q[(i + q.length - 1) % q.length], b = q[(i + 1) % q.length];
    const la = Math.hypot(a[0] - x, a[1] - y), lb = Math.hypot(b[0] - x, b[1] - y);
    const d = Math.min(rad, la * 0.48, lb * 0.48);
    if (d < 0.05) { out.push([x, y]); return; }
    const p0 = [x + ((a[0] - x) / la) * d, y + ((a[1] - y) / la) * d], p1 = [x + ((b[0] - x) / lb) * d, y + ((b[1] - y) / lb) * d];
    for (let k = 0; k <= 5; k++) { const t = k / 5, s = 1 - t; out.push([s * s * p0[0] + 2 * s * t * x + t * t * p1[0], s * s * p0[1] + 2 * s * t * y + t * t * p1[1]]); }
  });
  return out;
}
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const oct = (x0, y0, x1, y1, c) => [[x0 + c, y0], [x1 - c, y0], [x1, y0 + c], [x1, y1 - c], [x1 - c, y1], [x0 + c, y1], [x0, y1 - c], [x0, y0 + c]];

/** Lint van twee randen: vloeiende lijn door de punten. */
function ribbon(left, right) {
  const line = (pts) => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(...any(x, y), 0)), false, 'centripetal').getPoints(pts.length * 7).map((v) => [v.x, v.y]);
  const L = line(left), R = line(right);
  return Object.assign([...L, ...[...R].reverse()], { L, R });
}
/** Lint met vaste breedte langs een middellijn. */
function strip(mid, w) {
  const c = new THREE.CatmullRomCurve3(mid.map(([x, y]) => new THREE.Vector3(...any(x, y), 0)), false, 'centripetal');
  const n = mid.length * 7, a = [], b = [];
  for (let i = 0; i <= n; i++) { const p = c.getPoint(i / n), t = c.getTangent(i / n); a.push([p.x - (t.y * w) / 2, p.y + (t.x * w) / 2]); b.push([p.x + (t.y * w) / 2, p.y - (t.x * w) / 2]); }
  return [...a, ...b.reverse()];
}

const makeShapes = () => ({
  plastic: smooth([[17, 3.6], [34.6, 3.5], [35.2, 3], [43.6, 3], [64.6, 3.2], [65.2, 4], [68, 5], [69.4, 7.6], [71, 9], [71, 15.4], [69.6, 15.8], [70, 16.9], [72, 17.1], [72.2, 29.4], [68.1, 29.4], [67.8, 24.1], [63.6, 24], [63.2, 22.7], [60.5, 23.4], [58.6, 22.8], [58, 20.9], [50.7, 20.8], [49, 20.3], [37.2, 20.3], [36.9, 19.4], [35.3, 19.6], [34.6, 22.6], [32.9, 23.9], [30.9, 24.3], [30.3, 27.1], [25.3, 27.1], [24.9, 19], [24.7, 16], [23.9, 9.4], [23.2, 7.9], [19, 7.6], [17.6, 5.6]], 0.7, 'top'),
  plate: smooth([[46.2, 7.4], [47.3, 6.8], [48.6, 5.6], [52.2, 5.6], [53.5, 6.6], [59, 6.9], [63.6, 6.8], [63.9, 9.6], [65.4, 11], [65.4, 14.6], [65.1, 17.7], [57, 17.1], [47, 17.1], [47, 10.5], [46.2, 10.2]], 0.45, 'top'),
  sensor: smooth(rect(27.1, 8.8, 33.4, 15.3), 1.6, 'top'),
  flash: smooth([[29.2, 17.5], [33, 17.5], [33.2, 18.6], [31.7, 22.3], [30.9, 22.7], [28.9, 22.7], [27.6, 21.7], [27.6, 19.2]], 0.25, 'top'),
  ultra: smooth([[10.5, 7.3], [13, 6.6], [17.2, 6.6], [18.8, 7.7], [21.9, 8.2], [22.1, 8.7], [23.6, 8.8], [23.5, 14.5], [21.9, 14.8], [20.4, 16.2], [18, 17.5, 1.5], [15, 17.4, 1.5], [12.4, 16, 1.2], [10.4, 15]], 0.45, 'top'),
  bridge: smooth([[9, 15.5], [11.6, 15.4], [14, 17], [17, 17.8], [20.6, 15.6], [22.8, 15.9], [23, 18.8], [24, 19.3], [24.4, 34.6], [23, 35.6], [8.6, 36], [8.4, 22.4], [8.9, 20.4]], 0.5, 'top'),
  main: smooth(rect(9.3, 21, 23.3, 35.1), 0.9, 'top'),
  tele: smooth([[7.8, 36.7], [21.4, 36.4], [21.7, 39], [22, 40.5], [22.8, 41.8], [22.9, 45], [25.3, 46], [25.4, 48.8], [21.5, 49.6], [20.6, 50.8], [10, 51], [9.3, 46], [9.3, 40.2], [7.7, 40], [7.1, 37.8]], 0.45, 'top'),
  teleBox: smooth(rect(10, 39.2, 20.7, 49.7), 0.8, 'top'),
  board: smooth([[24.6, 8], [34, 8], [36, 20], [68.4, 20.5], [68.6, 29.4], [71.3, 29.6], [71.3, 34], [68, 35], [67.8, 42.6], [71.7, 43.2], [71.7, 48.2], [70.5, 49.8], [48.6, 49.9], [47.7, 47.7], [46.1, 46.8], [44.5, 47.7], [43.7, 49.9], [26.2, 49.8], [25, 45], [24.8, 30]], 0.5, 'top'),
  can: smooth([[37.3, 21.7], [50, 21.7], [50.4, 25], [51.2, 25.9], [58.2, 25.9], [59, 27], [59.2, 29.6], [60.3, 30.4], [60.4, 38], [59.3, 40.3], [59, 43.3], [58, 44.3], [51.2, 44.3], [50.6, 44.7], [35, 44.6], [34, 43.8], [33.8, 38], [32.9, 36], [32.8, 32], [33.6, 31], [35, 30.4], [35.6, 26], [37, 23.8]], 0.55, 'top'),
  clip: smooth([[67.9, 35.2], [71.6, 35], [71.6, 39.2], [70.2, 39.2], [70, 37.4], [67.8, 37.2]], 0.3, 'top'),
  fold: smooth([[44.2, 45.5], [48.6, 45.5], [49, 49.8], [48, 49.8], [47.4, 47.6], [46.1, 47], [44.9, 47.6], [44.2, 49.8], [43.2, 49.8]], 0.5, 'top'),
  battery: smooth(rect(6.9, 51.6, 71.9, 131.9), 1.6, 'mid'),
  subboard: smooth([[35.3, 133.2], [60.5, 133.2], [62.8, 134], [63, 136], [64.5, 137.5], [66.5, 137.3], [67, 136.6], [71.2, 136.5], [71.9, 139], [71.9, 145.3], [68, 145.3], [67.4, 147], [67.8, 149.5], [66.5, 150.7], [61, 151.5], [60, 153.9], [48.8, 153.9], [47.7, 152.6], [43.2, 152], [33.4, 152], [32, 152.6], [30, 151], [29.6, 145], [30.5, 143.5], [34, 143], [35.6, 142.8]], 0.7, 'bot'),
  panelBoard: smooth([[10.2, 134], [25.4, 134], [25.4, 146], [8.2, 146], [8.2, 141.5], [10, 139.6]], 0.7, 'bot'),
  film: smooth([[25.6, 137], [29.9, 137], [29.8, 140], [27.4, 142.6], [26.6, 146], [25.6, 146]], 0.6, 'bot'),
  bracket: smooth([[63, 133.1], [68.4, 133], [71.2, 135.2], [71.1, 136.4], [66.9, 136.5], [66.2, 137.2], [64.5, 137.4], [63.2, 136]], 0.4, 'bot'),
  usb: smooth(rect(33.7, 149, 42.6, 155.8), 0.9, 'bot'),
  box: smooth([[5.6, 143], [7, 141.6], [28, 141.6], [29.4, 143], [29.3, 153], [27.8, 154.3], [9.4, 154.3], [5.6, 150.4]], 0.9, 'bot'),
  boxPlate: smooth([[8.6, 142.4], [22.6, 142.4], [23.2, 144.2], [27, 144.2], [27, 147.4], [24.4, 148], [23.6, 151], [21, 153.4], [10.6, 153.4], [8.6, 151.4]], 0.7, 'bot'),
  flexA: ribbon(
    [[31, 45], [31, 48], [31, 53], [29, 56.5], [25, 60], [23, 64.5], [22.6, 71], [22.5, 87], [20.5, 98], [16, 110], [13.6, 118], [13, 126], [13, 141]],
    [[42.5, 45], [42.5, 48], [42.5, 55.5], [41.4, 61], [38, 64.5], [34.8, 67.4], [33.9, 72], [33.8, 85], [32, 95], [28, 106], [25.2, 116], [24.6, 126], [24.8, 141]]),
  flexB: ribbon(
    [[50.5, 46.4], [50.5, 54.5], [48.6, 58], [48, 63], [47.7, 84], [46, 92], [41.6, 103], [39, 112], [38.7, 120], [39.5, 124.5], [40.6, 128], [40.5, 138.2]],
    [[64, 46.4], [64, 58], [63.8, 72], [63.6, 85], [62.4, 92], [58.8, 101], [55.6, 109], [54.8, 118], [54.6, 128], [54.6, 138.2]]),
  flexC: strip([[66.3, 44.4], [66.4, 50], [67.6, 58], [68, 72], [67.8, 86], [66, 97], [62.2, 108], [59.4, 118], [58.2, 128], [58, 139]], 2.9),
  orange: strip([[28.4, 35], [27.6, 38], [27, 41.4], [26.8, 45], [25.4, 48.6], [22.6, 50.9], [18.6, 52.4], [14, 53.4], [9.4, 54]], 2.9),
  tape: smooth([[25.4, 35.5], [29.2, 33.2], [29.8, 33.5], [29.7, 36], [28.8, 37.6], [25.5, 38.4]], 0.3, 'top'),
  orangeR1: smooth([[60, 24.7], [62.8, 24.5], [63.9, 25.6], [67.6, 25.7], [67.6, 28.2], [63.9, 28.2], [62.8, 28.7], [59.8, 28.5]], 0.4, 'top'),
  orangeR2: smooth([[63.6, 30.1], [69.7, 30.3], [69.6, 33.7], [66.8, 33.7], [66.5, 34.2], [63.4, 34.2]], 0.3, 'top'),
});
const plateOf = (x0, y0, x1, y1, zone, r = 0.4) => smooth(rect(x0, y0, x1, y1), r, zone);
const SOCKETS = [ // steekverbindingen: x0, y0, x1, y1, zone
  [27.7, 29, 30, 33.8, 'top'], [28.2, 37.8, 32.6, 40, 'top'], [65.3, 43.8, 67.2, 48, 'top'],
  [31.2, 45.9, 42.6, 48.2, 'top'], [50.7, 46.1, 61.9, 48.3, 'top'],
  [41.6, 135.6, 53.8, 137.9, 'bot'], [56.8, 135, 59.2, 139.6, 'bot'], [11.5, 137.8, 23.7, 140.5, 'bot'],
];
const CHIPS = [ // x0, y0, x1, y1, zone, kleur, hoogte
  [31.6, 25.4, 34.7, 28.7, 'top', '#24262a', 0.7], [59.6, 39.7, 62.4, 41.9, 'top', '#a7a5a4', 0.7],
  [51.3, 21.9, 53, 24.1, 'top', '#c3a58c', 0.7], [54, 22.5, 55, 23.9, 'top', '#8fb4e0', 0.6], [60.8, 36.2, 62, 38.1, 'top', '#e4e2dc', 0.7],
  [30, 42.1, 31.6, 43.1, 'top', '#2a2c30', 0.6], [56.9, 24.4, 58.3, 25.4, 'top', '#c8b49c', 0.5], [60.9, 30.4, 62, 31.8, 'top', '#26282c', 0.5], [60.9, 32.4, 62, 34, 'top', '#26282c', 0.5],
  [53, 143.3, 55.8, 146.3, 'bot', '#1f2125', 0.8], [44.5, 147.7, 47.1, 151.4, 'bot', '#d9b14f', 0.9], [30.9, 147.7, 32.2, 149.4, 'bot', '#25272b', 0.6],
  [50, 149.4, 51.2, 151, 'bot', '#25272b', 0.6], [56, 148.4, 57.6, 150.2, 'bot', '#25272b', 0.6], [61.6, 147, 62.9, 148.8, 'bot', '#25272b', 0.6], [66.2, 140, 67.8, 141.2, 'bot', '#25272b', 0.6],
  [48.9, 152.2, 52, 153.8, 'bot', '#c9c4bb', 1.4], [52.8, 152.2, 56, 153.8, 'bot', '#c9c4bb', 1.4], [56.3, 152.2, 59.3, 153.8, 'bot', '#c9c4bb', 1.4], [63.4, 149.8, 66.4, 151.2, 'bot', '#c9c4bb', 1.4],
];
// Velden met kleine onderdelen: x0, y0, x1, y1, aantal naast elkaar, onder elkaar, zone, lengte, kleuren
const TAN = ['#cdb9a0', '#a98d6c'], MIX = ['#c4b097', '#2a2c30', '#d9d6cf', '#8a6a4c'], PALE = ['#dcdad4', '#c9c6bf'], BLUE = ['#9dbde6', '#dcdad4'];
const FIELDS = [
  [32.4, 24.7, 34.6, 24.8, 5, 1, 'top', 0.6, PALE], [35.1, 24, 35.3, 29.2, 1, 9, 'top', 0.6, MIX], [31, 29.4, 34.4, 29.9, 4, 2, 'top', 0.7, MIX],
  [55.4, 22.3, 58, 24.4, 5, 4, 'top', 0.62, BLUE], [51.8, 25, 55.4, 25, 5, 1, 'top', 0.6, PALE],
  [25.4, 28, 26.8, 34, 3, 9, 'top', 0.6, TAN], [30.8, 33.4, 32.2, 36.8, 2, 5, 'top', 0.6, BLUE],
  [28.4, 41, 29.4, 47, 2, 9, 'top', 0.6, PALE], [32.4, 43.4, 33.3, 44.4, 2, 1, 'top', 1, TAN],
  [62.8, 30.2, 63, 34, 1, 5, 'top', 0.6, BLUE], [62.4, 34.7, 64.8, 37.2, 4, 5, 'top', 0.6, BLUE], [63.7, 38, 65, 42.6, 3, 9, 'top', 0.55, PALE],
  [59.8, 42.8, 62.5, 45.5, 6, 6, 'top', 0.42, PALE], [65.9, 36.6, 66.6, 37.4, 1, 1, 'top', 1.3, TAN],
  [33, 45.2, 39.6, 45.2, 11, 1, 'top', 0.6, MIX], [41, 45.1, 42.6, 45.5, 3, 2, 'top', 0.5, PALE], [50.2, 45.3, 57.6, 45.3, 12, 1, 'top', 0.55, PALE],
  [31.2, 48.8, 38.4, 49.3, 11, 2, 'top', 0.55, MIX], [54, 48.9, 60.6, 48.9, 9, 1, 'top', 0.6, PALE], [63, 46.4, 63.2, 48, 1, 4, 'top', 0.5, BLUE],
  [37.9, 138, 37.9, 138.8, 1, 1, 'bot', 1, ['#6d4a34']], [40, 140.2, 43.4, 140.4, 3, 1, 'bot', 0.9, ['#6d4a34']], [38, 141.2, 41.8, 142.6, 3, 1, 'bot', 1.9, ['#e8d9c0']],
  [34.4, 144.6, 40, 144.8, 2, 1, 'bot', 1.8, ['#e8d9c0']], [49.4, 139.2, 50.9, 142.2, 4, 5, 'bot', 0.5, TAN], [53.4, 141.6, 55.8, 142.7, 5, 2, 'bot', 0.7, TAN],
  [51.2, 145, 51.3, 146.4, 1, 1, 'bot', 1.7, ['#d8c6b4']], [49.2, 143.8, 49.4, 147.2, 1, 5, 'bot', 0.6, BLUE], [56.6, 144, 56.9, 146, 1, 4, 'bot', 0.6, BLUE], [51.6, 143, 52, 144.4, 1, 3, 'bot', 0.6, BLUE],
  [65.4, 138.8, 65.6, 139.8, 1, 1, 'bot', 1.7, ['#d8b29c']], [63.4, 138.6, 64.4, 139.8, 2, 3, 'bot', 0.5, BLUE], [67.4, 138.4, 68.6, 141.6, 2, 5, 'bot', 0.55, BLUE],
  [52, 149.4, 52.5, 151, 1, 4, 'bot', 0.55, BLUE], [58.3, 148.4, 58.4, 150, 1, 3, 'bot', 0.55, BLUE], [60.7, 146.8, 60.9, 148.8, 1, 4, 'bot', 0.55, BLUE], [63.5, 146.6, 63.7, 148.8, 1, 4, 'bot', 0.55, BLUE], [32.9, 147.8, 33, 149.2, 1, 3, 'bot', 0.6, BLUE],
];
const SCREWS = [ // x, y, zone, hoogte, schroef of draadbus
  [20.3, 6, 'top', 2.75, 1], [46.1, 4.8, 'top', 2.75, 1], [66.7, 6.3, 'top', 2.75, 1], [35.7, 14.1, 'top', 2.75, 1], [44.3, 14.1, 'top', 2.75, 1], [60.4, 20.7, 'top', 2.75, 0], [26.8, 24.2, 'top', 2.75, 0],
  [10.1, 17, 'top', 2.35, 1], [8.8, 38.3, 'top', 1.75, 1], [23.8, 38.1, 'top', 1.4, 0], [23.6, 47.4, 'top', 1.75, 0], [46.1, 48.8, 'top', 0.9, 0], [68.7, 36, 'top', 1.6, 1], [69.3, 41.3, 'top', 0.5, 0],
  [31.4, 145.4, 'bot', 0.75, 1], [44.8, 145.4, 'bot', 0.75, 1], [6, 135.7, 'bot', 0.4, 0], [32.9, 135.2, 'bot', 0.4, 0], [64.1, 134.1, 'bot', 1.1, 1], [66.4, 134.1, 'bot', 1.1, 1], [69.7, 147.6, 'bot', 0.5, 0], [30, 153.1, 'bot', 0.5, 0], [7.4, 143.7, 'bot', 2.7, 1], [27.6, 152.5, 'bot', 2.7, 1],
];

/* ---------- Beschildering ---------- */

const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const FONT = '"Geist Variable", sans-serif';

function painter(g, k) {
  const path = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
  const p = {
    g, path,
    fill(pts, col) { path(pts); g.fillStyle = col; g.fill(); },
    line(pts, col, w) { path(pts); g.strokeStyle = col; g.lineWidth = w; g.stroke(); },
    clip(pts, fn) { g.save(); path(pts); g.clip(); fn(); g.restore(); },
    box(x0, y0, x1, y1, zone, col, r = 0) { p.fill(plateOf(x0, y0, x1, y1, zone, r), col); },
    dot(x, y, r, zone, col) { const [a, b] = ZONE[zone](x, y); g.beginPath(); g.arc(a, b, r, 0, 7); g.fillStyle = col; g.fill(); },
    ring(x, y, r, zone, col, w) { const [a, b] = ZONE[zone](x, y); g.beginPath(); g.arc(a, b, r, 0, 7); g.strokeStyle = col; g.lineWidth = w; g.stroke(); },
    text(s, x, y, size, zone, col, { rot = 0, weight = 500, align = 'center', max } = {}) {
      const [a, b] = ZONE[zone](x, y); g.save(); g.translate(a, b); g.rotate(rot); g.scale(1 / k, 1 / k);
      g.font = `${weight} ${size * k}px ${FONT}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, 0, 0, max ? max * k : undefined); g.restore();
    },
    grad(x0, y0, x1, y1, stops) { const q = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => q.addColorStop(o, c)); return q; },
    /** Borstelstreep over een vlak metaal. */
    brush(pts, from, to, strength, seed = 5) {
      const r = rng(seed); p.clip(pts, () => { for (let x = from; x < to; x += 0.09) { g.fillStyle = r() > 0.5 ? `rgba(255,255,255,${r() * strength})` : `rgba(60,45,25,${r() * strength})`; g.fillRect(x, 0, 0.09, 150); } });
    },
    matrix(x, y, s, zone, n, col, seed) { const r = rng(seed), [a, b] = ZONE[zone](x, y), c = s / n; g.fillStyle = col; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i === 0 || j === n - 1 || ((i === n - 1 || j === 0) && (i + j) % 2) || (i && j && i < n - 1 && j < n - 1 && r() > 0.5)) g.fillRect(a + i * c, b + j * c, c * 1.03, c * 1.03); },
  };
  return p;
}

const BEIGE = '#b7ab9c', STEEL = '#b9b9ba';

function paintBase(p, k) {
  const { g } = p, r = rng(23);
  // Bak: zwart kunststof met een grijze rand
  g.fillStyle = '#3f4349'; g.fillRect(0, 0, 80, 150);
  p.fill(smooth([[6.6, 14], [9, 5], [16, 3], [35, 2.9], [65, 2.9], [71.4, 7], [72.4, 15], [72.4, 51], [6.6, 51]], 1.2, 'top'), '#1a1c1f');
  { const [a, b] = ZONE.mid(6.5, 51), [c] = ZONE.mid(72.4, 51); g.fillStyle = '#16181b'; g.fillRect(a, b - 1, c - a, 72); }
  p.fill(smooth([[5, 133], [72, 133], [72.2, 149], [67, 151.4], [61, 153.6], [43, 153.4], [30, 154.4], [27, 149], [10, 149.6], [5, 146]], 1.2, 'bot'), '#15171a');
  // Knoppen aan de zijkant
  for (const [a, b] of [[25.2, 26.6], [27.2, 33.8], [34.1, 35.7], [40, 44.9]]) p.box(6.5, a, 7.7, b, 'top', '#8f8f8d', 0.2);
  p.box(6.6, 46.2, 7.7, 48.8, 'top', '#d8792a', 0.3);

  // Hoofdprint
  p.fill(SHAPES.board, '#17598e');
  const traces = (shape, x0, y0, x1, y1, zone, light, dark, n) => p.clip(shape, () => {
    g.lineWidth = 0.09; g.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      let [x, y] = ZONE[zone](x0 + Math.round(r() * (x1 - x0) * 2) / 2, y0 + Math.round(r() * (y1 - y0) * 2) / 2); const lines = 1 + Math.floor(r() * 3), dir = Math.floor(r() * 4) * (Math.PI / 2);
      for (let l = 0; l < lines; l++) { g.strokeStyle = r() > 0.4 ? light : dark; g.beginPath(); g.moveTo(x + l * 0.22, y + l * 0.22); const a = 1 + r() * 3, b = 1 + r() * 4; const q = [x + Math.cos(dir) * a + l * 0.22, y + Math.sin(dir) * a + l * 0.22]; g.lineTo(...q); g.lineTo(q[0] + Math.cos(dir + Math.PI / 4) * b, q[1] + Math.sin(dir + Math.PI / 4) * b); g.stroke(); }
      if (r() > 0.55) { g.fillStyle = r() > 0.5 ? 'rgba(206,170,96,.85)' : light; g.beginPath(); g.arc(x, y, 0.13, 0, 7); g.fill(); }
    }
  });
  traces(SHAPES.board, 24, 20, 72, 50, 'top', 'rgba(74,146,196,.55)', 'rgba(8,40,72,.6)', 240);
  p.clip(SHAPES.board, () => p.box(68.6, 43, 72, 50, 'top', '#0e5558', 0.4));
  for (const [x, y] of [[41, 49.2], [41.8, 49.2], [42.5, 49.2], [50.6, 45.3], [51.3, 45.3], [59.6, 49.2]]) p.dot(x, y, 0.27, 'top', '#c9a04b');
  p.box(26.6, 28.2, 28, 28.6, 'top', '#c9a04b'); p.box(30.8, 31, 31.1, 32.8, 'top', '#c9a04b'); p.box(66, 39.3, 67.3, 42.4, 'top', '#b98f3c', 0.3); p.box(25, 28.4, 25.9, 29.6, 'top', '#d1ab69', 0.1);
  p.text('BE', 66.4, 29, 0.6, 'top', '#c9a04b'); p.text('B2', 66.4, 29.7, 0.6, 'top', '#c9a04b');
  p.fill(SHAPES.fold, '#c0933a'); p.line(SHAPES.fold, 'rgba(255,228,160,.8)', 0.12);

  // Afschermkap over de processor
  p.fill(SHAPES.can, '#b5ab9a'); p.brush(SHAPES.can, 25, 60, 0.13);
  p.line(SHAPES.can, 'rgba(255,252,240,.85)', 0.5); p.line(SHAPES.can, 'rgba(88,74,54,.55)', 0.16);
  p.box(33.7, 35.6, 39.7, 43.7, 'top', '#d5b106', 0.15); p.box(50.7, 26.3, 52.8, 28.4, 'top', '#cfae0c', 0.1); p.dot(51.8, 27.3, 0.37, 'top', '#15130d');
  for (const [x, y] of [[46.7, 22.7], [46.9, 24.6], [48.9, 30.2]]) p.dot(x, y, 0.37, 'top', '#15130d');
  for (const [x, y, a] of [[47.7, 23.7, 0], [48.3, 28.6, 0], [42.5, 31.9, 1.5], [37.9, 33.2, 1.5], [35.5, 34, 0]]) { const [q, s] = ZONE.top(x, y); g.beginPath(); g.arc(q, s, 0.36, a, a + Math.PI); g.fillStyle = '#15130d'; g.fill(); }

  // Camerablokken
  p.fill(SHAPES.ultra, BEIGE); p.line(SHAPES.ultra, 'rgba(255,250,240,.6)', 0.22); p.brush(SHAPES.ultra, 5, 21, 0.06);
  p.fill(SHAPES.bridge, '#ada294'); p.line(SHAPES.bridge, 'rgba(255,250,240,.55)', 0.22); p.brush(SHAPES.bridge, 5, 22, 0.06);
  for (const [x, y] of [[12.3, 17.4], [20, 17.4]]) p.dot(x, y, 0.55, 'top', '#4d463d');
  for (const x of [13.4, 14.6, 17.6, 18.8]) { const [a, b] = ZONE.top(x, 18.2); g.fillStyle = 'rgba(70,60,48,.35)'; g.fillRect(a, b, 0.13, 2.4); }
  const frame = (shape, hole) => { p.fill(shape, p.grad(0, 0, 24, 50, [[0, '#c6c6c4'], [1, '#a8a8a7']])); p.line(shape, 'rgba(255,255,255,.8)', 0.3); p.fill(hole, '#0b0c0e'); p.line(hole, 'rgba(60,60,60,.9)', 0.3); };
  frame(SHAPES.main, smooth(oct(10.5, 22.3, 21.5, 33.5, 2.1), 0.5, 'top'));
  for (const [x, y] of [[10.6, 21.9], [21.7, 21.9], [10.6, 34.2], [21.7, 34.2]]) { p.dot(x, y, 0.3, 'top', '#8d8d8b'); p.ring(x, y, 0.36, 'top', 'rgba(255,255,255,.7)', 0.08); }
  p.fill(SHAPES.tele, '#a59e95'); p.line(SHAPES.tele, 'rgba(255,250,240,.55)', 0.2); p.brush(SHAPES.tele, 3, 23, 0.05);
  for (const [x, y] of [[11.8, 37.8], [20.4, 37.7]]) { p.dot(x, y, 0.5, 'top', '#5a534a'); p.dot(x, y, 0.24, 'top', '#8c847a'); }
  frame(SHAPES.teleBox, smooth(oct(11.6, 40.7, 19.4, 48.3, 1.5), 0.4, 'top'));
  for (const [x, y] of [[11, 40.4], [11, 48.2]]) p.dot(x, y, 0.28, 'top', '#8d8d8b');
  p.box(22.4, 37, 25.2, 39.3, 'top', '#d6d6d6', 0.3);

  // Batterij
  p.fill(SHAPES.battery, '#e3e6ec');
  p.clip(SHAPES.battery, () => {
    const [x0, y0] = ZONE.mid(6.9, 51.6), [x1, y1] = ZONE.mid(71.9, 131.9);
    g.fillStyle = p.grad(x0, 0, x1, 0, [[0, 'rgba(120,130,150,.5)'], [0.025, 'rgba(255,255,255,.65)'], [0.07, 'rgba(255,255,255,0)'], [0.94, 'rgba(255,255,255,0)'], [0.98, 'rgba(255,255,255,.6)'], [1, 'rgba(110,120,140,.5)']]); g.fillRect(x0, y0, x1 - x0, y1 - y0);
    // Uittrekbare lipjes: doorschijnend grijs folie
    const veil = 'rgba(118,126,140,.17)';
    p.fill(smooth([[14, 51], [22, 51], [23, 68], [33, 71], [60, 71], [63, 67], [63, 51], [59, 51], [59, 66], [27, 66], [26, 51]], 2, 'mid'), veil);
    p.fill(smooth([[20, 71], [62, 71], [62, 116], [20, 116]], 2, 'mid'), veil);
    p.fill(smooth([[12, 132], [12, 118], [17, 114], [62, 114], [67, 118], [67, 132], [63, 132], [63, 121], [16, 121], [16, 132]], 2, 'mid'), veil);
    g.fillStyle = p.grad(0, y0, 0, y0 + 5.2, [[0, '#0f1114'], [0.55, 'rgba(24,26,30,.95)'], [0.93, 'rgba(60,64,72,.55)'], [1, 'rgba(60,64,72,0)']]); g.fillRect(x0, y0, x1 - x0, 5.2);
    g.fillStyle = p.grad(0, y1 - 1.5, 0, y1, [[0, 'rgba(20,22,26,0)'], [0.6, 'rgba(20,22,26,.8)'], [1, '#0d0f12']]); g.fillRect(x0, y1 - 1.5, x1 - x0, 1.5);
    const ink = '#1b1d21', T = (s, x, y, size, o) => p.text(s, x, y, size, 'mid', ink, o);
    p.box(40.4, 64, 49.6, 66.8, 'mid', '#191b1f'); p.box(34.3, 117.4, 44, 120, 'mid', '#191b1f');
    T('EPR 0931 4000 25', 49.3, 68.1, 1.7, { weight: 400, max: 30 }); p.matrix(38.3, 69.7, 6, 'mid', 18, ink, 91);
    T('2025.01', 54, 71, 1.5, { weight: 400 }); T('AA1JS', 52.4, 73, 1.4, { weight: 400 });
    T('SAMSUNG', 19.3, 81, 3.7, { weight: 800, align: 'left', max: 19 });
    const L = { align: 'left', weight: 500 };
    T('Samsung SDI Vietnam Co., Ltd.', 18, 84, 1.3, L); T('ASSEMBLED IN VIETNAM / ASSEMBLÉ AU VIETNAM', 18, 86, 1.2, L);
    for (const y of [87.3, 87.9]) p.box(18, y, 50, y + 0.22, 'mid', ink);
    T(`Nom. Voltage: 3.88 V   Typical Capacity: ${ZONE.typical}`, 18, 89.2, 1.15, L); T(`Rated Capacity: ${ZONE.rated}`, 18, 91, 1.15, L);
    // Doorgestreepte afvalbak
    const [bx, by] = ZONE.mid(31, 99.3); g.strokeStyle = ink; g.lineWidth = 0.34;
    g.beginPath(); g.moveTo(bx - 3.3, by - 4.4); g.lineTo(bx + 3.3, by - 4.4); g.moveTo(bx - 3, by - 4.2); g.lineTo(bx - 2.2, by + 4.4); g.lineTo(bx + 1.7, by + 4.4); g.lineTo(bx + 3, by - 4.2); g.moveTo(bx - 6.2, by - 5.6); g.lineTo(bx + 6.2, by + 5.8); g.moveTo(bx + 6.2, by - 5.6); g.lineTo(bx - 6.2, by + 5.8); g.stroke(); g.beginPath(); g.arc(bx + 2.2, by + 4, 1, 0, 7); g.stroke();
    T('IEC 62133-2', 47.5, 93.6, 1.4); T('Li-ion', 55.6, 96.9, 2); T(ZONE.cell, 44.8, 107.6, 1.5); T('Model:', 37.5, 107.6, 1.3);
    // CE en kringlooptekens
    const [cx, cy] = ZONE.mid(43, 111.6); g.lineWidth = 0.5; g.beginPath(); g.arc(cx, cy, 2.1, 0.9, 5.4); g.stroke(); g.beginPath(); g.arc(cx + 5, cy, 2.1, 0.9, 5.4); g.moveTo(cx + 3, cy); g.lineTo(cx + 5.6, cy); g.stroke();
    for (const [x, y, s] of [[52.6, 111.5, 'CCC'], [58.3, 105, '5'], [52.8, 99.6, 'PSE']]) { p.ring(x, y, 2.1, 'mid', ink, 0.24); T(s, x, y, s.length > 1 ? 1.2 : 2.4, { weight: 600 }); }
    T('Do not disassemble, crush, puncture, heat, burn or reuse.', 17.5, 114, 1.15, L); T('Authorized Service Provider Only.', 17.5, 115.8, 1.15, L);
    for (const [x, y, a] of [[20.7, 63.4, -2.3], [28.2, 64, -0.8], [61.3, 64, -2.3], [19.6, 74, 2.4], [59.7, 74.8, 0.8], [18.8, 110.9, -2.4], [60.4, 111.4, -0.8], [17, 120.4, 0.8], [60.8, 120, 2.4]]) {
      p.dot(x, y, 1.15, 'mid', ink); const [q, s] = ZONE.mid(x, y); g.save(); g.translate(q, s); g.rotate(a); g.strokeStyle = '#fff'; g.lineWidth = 0.24; g.beginPath(); g.moveTo(-0.6, 0); g.lineTo(0.55, 0); g.moveTo(0.1, -0.45); g.lineTo(0.6, 0); g.lineTo(0.1, 0.45); g.stroke(); g.restore();
    }
  });

  // Onderkant: schermaansluiting, laadprint, luidspreker
  p.fill(SHAPES.panelBoard, '#17120e'); p.line(SHAPES.panelBoard, '#8f5f22', 0.18);
  p.text('AMB616FM01', 18.6, 135.2, 0.85, 'bot', '#e8e4dc'); p.text('REV0.0', 17.2, 136.2, 0.85, 'bot', '#e8e4dc'); p.text('2', 13, 137, 0.8, 'bot', '#e8e4dc'); p.text('60', 21.8, 137, 0.8, 'bot', '#e8e4dc');
  p.fill(SHAPES.film, p.grad(0, 126, 0, 136, [[0, '#6b7fd0'], [1, '#22307f']]));
  p.fill(SHAPES.subboard, '#167a8c'); traces(SHAPES.subboard, 30, 133, 72, 153, 'bot', 'rgba(70,170,184,.5)', 'rgba(6,66,82,.55)', 170);
  p.dot(46.6, 141.4, 1.9, 'bot', '#101316'); p.ring(46.6, 141.4, 1.9, 'bot', '#8fa6a8', 0.14);
  p.box(45.4, 138.5, 48.8, 139, 'bot', '#c9a04b'); p.box(36.2, 133.6, 36.4, 137.2, 'bot', '#c9a04b'); p.box(36.2, 137, 37.6, 137.2, 'bot', '#c9a04b'); p.box(40, 135, 40.4, 137.2, 'bot', '#c9a04b'); p.box(57.6, 140.3, 59.8, 140.7, 'bot', '#c9a04b');
  ['B', 'U', 'O', 'N/R'].forEach((s, i) => { p.box(60.4, 133.5 + i * 0.86, 60.9, 133.8 + i * 0.86, 'bot', i === 1 ? '#e9f1f0' : '#c9a04b'); p.text(s, 61.8, 133.7 + i * 0.86, 0.72, 'bot', '#c9a04b'); });
  p.text(`${ZONE.code}_07D`, 38.4, 147.9, 1.25, 'bot', '#c8a35b', { weight: 400 }); p.text('Q', 37.3, 143.3, 1.2, 'bot', '#c8a35b', { weight: 400 });
  for (const [x, y, w, h] of [[33.1, 147.6, 1, 1.5], [32.6, 150.7, 0.9, 1.8], [43.2, 147.5, 0.9, 1.6], [43.6, 150.6, 0.8, 1.8], [34.5, 147.6, 0.7, 1], [41.8, 146.8, 0.7, 1], [48.2, 149.4, 0.8, 1.6], [59.5, 149.4, 0.7, 1.6]]) p.box(x - w / 2, y - h / 2, x + w / 2, y + h / 2, 'bot', '#d6dcdc', w / 2);
  p.fill(SHAPES.bracket, '#a7abaf'); p.line(SHAPES.bracket, 'rgba(255,255,255,.55)', 0.18);
  p.fill(SHAPES.usb, p.grad(30, 0, 40, 0, [[0, '#8f8a82'], [0.2, '#d8d2c7'], [0.8, '#cbc5ba'], [1, '#8f8a82']])); p.line(SHAPES.usb, 'rgba(255,255,255,.7)', 0.2); p.text('USB', 38.2, 151.2, 1.5, 'bot', '#4a4640', { weight: 700 });
}

/** Tweede laag: alles wat boven op iets anders ligt. */
function paintTop(p) {
  const { g } = p;
  // Zwarte kap met de oorspeaker
  p.fill(SHAPES.plastic, '#212327'); p.line(SHAPES.plastic, 'rgba(255,255,255,.12)', 0.22);
  const groove = (pts, w = 0.14) => { g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](...ZONE.top(x, y))); g.lineWidth = w; g.strokeStyle = 'rgba(0,0,0,.6)'; g.stroke(); g.translate(0.1, 0.12); g.strokeStyle = 'rgba(255,255,255,.1)'; g.stroke(); g.translate(-0.1, -0.12); };
  groove([[23, 3.8], [25.4, 7.4], [26.4, 7.8], [33.8, 7.8], [34.2, 9], [34.2, 15.6], [33.4, 16.6], [25.6, 16.6]]); groove([[38.8, 20], [38.8, 16.4], [39.6, 15.6], [41.6, 15.6]]);
  groove([[65.6, 8.4], [69.6, 11.6], [69.8, 15.4]]); groove([[24.9, 18], [27, 17.2], [34.4, 17.2], [34.8, 19]]); groove([[49, 18.8], [58, 18.8], [62.4, 18.8], [63.6, 20.2], [67.8, 20.2]]); groove([[68.4, 17.4], [68.4, 29]]);
  p.text('>PC-GF30<', 36.2, 6.4, 1, 'top', 'rgba(255,255,255,.14)'); p.text(ZONE.code, 36.6, 7.8, 0.9, 'top', 'rgba(255,255,255,.14)');
  p.matrix(37.9, 9.5, 3.8, 'top', 16, '#b9b3a8', 37); p.text('A5A07 AV1', 39.8, 14.1, 1.05, 'top', '#cfcac1', { max: 3.9 });
  p.box(28.3, 4.2, 31.4, 5.4, 'top', '#b7aa98', 0.15); p.dot(30.7, 4.8, 0.14, 'top', '#1a1a1a'); p.box(47.5, 18.3, 49.1, 19.7, 'top', '#cfcfcc', 0.25);
  for (const [x, y] of [[25.4, 17], [67, 16], [66.7, 13.4], [24.8, 13.4]]) p.ring(x, y, 0.6, 'top', 'rgba(0,0,0,.55)', 0.2);
  // Metalen plaat van de oorspeaker
  p.fill(SHAPES.plate, p.grad(42, 6, 62, 18, [[0, '#b2b2b3'], [0.5, '#a5a5a7'], [1, '#b7b7b8']])); p.line(SHAPES.plate, 'rgba(255,255,255,.55)', 0.2);
  { const [a, b] = ZONE.top(47, 10.55), [c] = ZONE.top(58.2, 10.55); g.fillStyle = '#45474a'; g.fillRect(a, b, c - a, 0.16); }
  p.box(54.3, 9.5, 55.4, 12.5, 'top', '#0d0e10', 0.5); p.box(53.8, 10.2, 55.9, 10.9, 'top', '#0d0e10', 0.2);
  p.ring(60.6, 10.4, 2.25, 'top', 'rgba(255,255,255,.75)', 0.3); p.ring(60.6, 10.4, 1.95, 'top', '#6e7073', 0.25); p.dot(60.6, 10.4, 1.75, 'top', '#0c0d0f'); p.dot(60.6, 10.4, 1.2, 'top', '#27b6d2'); p.ring(60.6, 10.4, 0.7, 'top', 'rgba(200,250,255,.35)', 0.2);
  // Omgevingssensor en flitser
  p.fill(SHAPES.sensor, '#a2a4a9'); p.line(SHAPES.sensor, 'rgba(255,255,255,.6)', 0.2); p.box(28.5, 10.4, 32.2, 13.9, 'top', '#111215', 1); p.dot(30.3, 12.2, 0.42, 'top', '#000');
  p.fill(SHAPES.flash, '#f3f2ec'); { const [a, b] = ZONE.top(30, 20); const q = g.createRadialGradient(a, b, 0.1, a, b, 1.9); q.addColorStop(0, '#f4c85a'); q.addColorStop(0.45, '#f8e6b4'); q.addColorStop(1, '#f6f4ee'); g.fillStyle = q; g.beginPath(); g.arc(a, b, 1.9, 0, 7); g.fill(); p.ring(30, 20, 1.95, 'top', 'rgba(150,140,110,.4)', 0.1); }

  // Zwarte lintkabels: fijne lijnen in de lengte
  for (const [shape, x0, x1] of [[SHAPES.flexA, 9, 42], [SHAPES.flexB, 34, 62]]) {
    p.fill(shape, '#212225');
    p.clip(shape, () => { g.fillStyle = p.grad(x0, 0, x1, 0, [[0, 'rgba(255,255,255,.05)'], [0.5, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,.06)']]); g.fillRect(0, 0, 80, 150); });
    p.line(shape, 'rgba(255,255,255,.13)', 0.12);
  }
  for (const { L, R } of [SHAPES.flexA, SHAPES.flexB]) {
    g.lineWidth = 0.05; g.strokeStyle = 'rgba(255,255,255,.085)';
    for (let q = 1; q < 24; q++) {
      g.beginPath();
      for (let i = 0; i <= 60; i++) { const a = L[Math.round((i / 60) * (L.length - 1))], b = R[Math.round((i / 60) * (R.length - 1))], t = q / 24; g[i ? 'lineTo' : 'moveTo'](a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); }
      g.stroke();
    }
  }
  const white = '#eceae4';
  const arrow = (x, y, w, head, sw, len) => { const [a, b] = any(x, y); g.fillStyle = white; g.beginPath(); g.moveTo(a, b); g.lineTo(a + w / 2, b + head); g.lineTo(a + sw / 2, b + head); g.lineTo(a + sw / 2, b + len); g.lineTo(a - sw / 2, b + len); g.lineTo(a - sw / 2, b + head); g.lineTo(a - w / 2, b + head); g.fill(); };
  arrow(35, 54.4, 5, 3.6, 2, 6.8); arrow(55.7, 63, 7.7, 6, 3, 13);
  const W = (s, x, y, size, o) => p.text(s, x, y, size, 'any', white, o);
  W('MAIN', 28.6, 67, 1.8, { weight: 600 }); W('MAIN', 57, 60.6, 2.4, { weight: 600 }); W('SUB', 46.4, 128.2, 2.5, { weight: 600 }); W('UB', 18.9, 119.8, 1.8, { weight: 600 });
  for (const [s, x, y] of [['1', 24.3, 66.4], ['2', 24.3, 67.4], ['59', 32.6, 66.3], ['60', 32.6, 67.4], ['60', 52.9, 58.5], ['59', 52.9, 62.3], ['2', 60.9, 58.5], ['1', 60.9, 62.3], ['2', 15.2, 119.4], ['1', 15.2, 120.4], ['60', 42.6, 126.3], ['59', 42.8, 130.2]]) W(s, x, y, 0.95, { weight: 500 });
  p.box(61, 70.4, 63, 72.6, 'any', white); p.box(61, 73.6, 63, 75.6, 'any', white);
  for (const [x, y] of [[33.3, 50.3], [57.4, 51.2], [50.9, 128.5]]) { const [a, b] = any(x, y); g.fillStyle = white; g.fillRect(a - 0.75, b - 0.22, 1.5, 0.44); g.fillRect(a - 0.22, b - 0.75, 0.44, 1.5); }
  W(`SM-${ZONE.code}B`, 21, 105.5, 2.1, { weight: 600, rot: -Math.PI / 2 + 0.16 }); W('UB CTC REV0.5', 25, 101.5, 1.9, { weight: 600, rot: -Math.PI / 2 + 0.2 });
  W(`SM-${ZONE.code}B IF CTC PBA`, 54.6, 101, 2, { weight: 600, rot: Math.PI / 2 + 0.36 }); W('HF DS IF 503', 51, 94, 1.5, { weight: 500, rot: Math.PI / 2 + 0.3 });

  // Blauwe kabel naar de antenne onderin
  p.fill(SHAPES.flexC, '#1d78bd'); p.line(SHAPES.flexC, 'rgba(180,225,255,.4)', 0.14);
  p.clip(SHAPES.flexC, () => { for (const [y0, y1] of [[43, 48.4], [135.4, 140]]) { const [a, b] = any(60, y0), [, d] = any(60, y1); g.fillStyle = '#157a83'; g.fillRect(a - 9, b, 20, d - b); } for (const [y0, y1] of [[48.4, 53.4], [130.4, 135.4]]) { const [a, b] = any(60, y0), [, d] = any(60, y1); g.fillStyle = '#a1742c'; g.fillRect(a - 9, b, 20, d - b); } });
  p.text('MAIN', 66.3, 46.2, 1, 'any', '#d9f0ee', { rot: Math.PI / 2 }); p.text('SUB', 58.1, 137.6, 1.1, 'any', '#d9f0ee', { rot: Math.PI / 2 }); p.text('DR 548IN', 68, 76, 1.05, 'any', '#cfe7fa', { rot: Math.PI / 2 });

  // Oranje kabels
  for (const s of ['orange', 'orangeR1', 'orangeR2']) { p.fill(SHAPES[s], '#e4812c'); p.line(SHAPES[s], 'rgba(120,56,8,.7)', 0.16); }
  p.clip(SHAPES.orange, () => { g.strokeStyle = 'rgba(255,214,160,.65)'; g.lineWidth = 0.1; const n = SHAPES.orange.length / 2; g.beginPath(); for (let i = 0; i < n; i++) { const a = SHAPES.orange[i], b = SHAPES.orange[SHAPES.orange.length - 1 - i]; g[i ? 'lineTo' : 'moveTo']((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.stroke(); });
  p.text('8T   PA2', 14, 53, 0.85, 'any', '#fff2e2', { rot: -0.18 }); p.text('013  V7.2', 14, 54.4, 0.8, 'any', '#fff2e2', { rot: -0.18 });
  { const [a, b] = ZONE.top(60.4, 25.2); g.strokeStyle = 'rgba(96,44,6,.75)'; g.lineWidth = 0.12; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(a + 0.2 + i * 0.4, b + 1 + i * 0.4); g.lineTo(a + 1.2 + i * 0.3, b + 2.4); g.lineTo(a + 6.6, b + 2.4 - i * 0.45); g.stroke(); } p.dot(60.5, 25.1, 0.34, 'top', '#23140a'); }
  p.box(63.6, 30.3, 66.5, 34, 'top', '#efb184', 0.2); p.text('PCB', 68.1, 32, 1, 'top', '#fff', { rot: -Math.PI / 2, weight: 700 }); p.text('PA3 mmW', 64.3, 32.1, 0.62, 'top', '#8a4a18', { rot: -Math.PI / 2 }); p.text('V2 R0.5', 65.5, 32.1, 0.62, 'top', '#8a4a18', { rot: -Math.PI / 2 });
  p.fill(SHAPES.tape, '#9b9da0'); p.line(SHAPES.tape, 'rgba(255,255,255,.4)', 0.14);
  p.fill(SHAPES.clip, '#aaa59d'); p.line(SHAPES.clip, 'rgba(255,255,255,.5)', 0.16);

  // Luidspreker
  p.fill(SHAPES.box, '#1f2125'); p.line(SHAPES.box, 'rgba(255,255,255,.13)', 0.22);
  p.fill(SHAPES.boxPlate, p.grad(5, 132, 22, 144, [[0, '#8d8f93'], [0.5, '#a3a5a9'], [1, '#85878b']])); p.line(SHAPES.boxPlate, 'rgba(255,255,255,.55)', 0.18);
  p.line(plateOf(13.6, 145.6, 21.4, 149.8, 'bot', 1), 'rgba(255,255,255,.8)', 0.3); p.line(plateOf(14, 146, 21, 149.4, 'bot', 0.8), 'rgba(40,42,46,.7)', 0.2); p.box(9.8, 143, 21.4, 143.5, 'bot', '#6f7175', 0.2); p.dot(25.6, 145.8, 0.55, 'bot', '#33353a'); p.ring(25.6, 145.8, 0.75, 'bot', 'rgba(255,255,255,.6)', 0.14);

  // Metalen klemplaten op de grote stekkers
  for (const [x0, y0, x1, y1, z] of LIDS) { p.box(x0, y0, x1, y1, z, '#6c675f', 0.3); p.line(plateOf(x0, y0, x1, y1, z, 0.3), 'rgba(255,255,255,.45)', 0.18); }
}
const LIDS = [[30.8, 44.8, 42.7, 48.2, 'top'], [50.3, 46, 64.2, 49, 'top'], [12.4, 137.6, 24.9, 141.2, 'bot'], [40.4, 135, 54.7, 138.4, 'bot']];

function paintSockets(p) {
  const { g } = p;
  for (const [x0, y0, x1, y1, z] of SOCKETS) {
    const [a, b] = ZONE[z](x0, y0), [c, d] = ZONE[z](x1, y1), w = c - a, h = d - b, tall = h > w;
    g.fillStyle = '#e3dccd'; g.fillRect(a, b, w, h); g.fillStyle = '#b98a37'; g.fillRect(a + 0.12, b + 0.12, w - 0.24, h - 0.24);
    g.fillStyle = '#17181b'; tall ? g.fillRect(a + w * 0.34, b + 0.9, w * 0.32, h - 1.8) : g.fillRect(a + 0.9, b + h * 0.34, w - 1.8, h * 0.32);
    g.fillStyle = '#f0d391'; const n = Math.floor((tall ? h : w) / 0.36);
    for (let i = 2; i < n - 1; i++) { const q = i * 0.36; if (tall) { g.fillRect(a + 0.2, b + q, w * 0.24, 0.17); g.fillRect(a + w - 0.2 - w * 0.24, b + q, w * 0.24, 0.17); } else { g.fillRect(a + q, b + 0.2, 0.17, h * 0.24); g.fillRect(a + q, b + h - 0.2 - h * 0.24, 0.17, h * 0.24); } }
  }
}

/* ---------- Opbouwen ---------- */

const cache = {};
function atlases(kind, W, H) {
  const ready = document.fonts?.check?.(`500 20px "Geist Variable"`) ?? true;
  if (cache.kind === kind && cache.ready === ready) return cache;
  const k = 15;
  const make = (draw) => { const t = canvasTexture(Math.round(W * k), Math.round(H * k), (g) => { g.scale(k, k); draw(painter(g, k), k); }); t.userData.keep = true; return t; };
  cache.base?.dispose(); cache.top?.dispose();
  Object.assign(cache, { kind, ready, base: make((p, q) => { paintBase(p, q); paintSockets(p); }), top: make(paintTop) });
  cache.lens ??= Object.assign(canvasTexture(256, 256, (g, s) => {
    const c = s / 2, circle = (r, f) => { g.beginPath(); g.arc(c, c, r * c, 0, 7); g.fillStyle = f; g.fill(); };
    circle(1, '#1a1b1e'); for (let r = 0.98; r > 0.62; r -= 0.06) { circle(r, '#0a0b0d'); circle(r - 0.02, '#222429'); }
    const q = g.createRadialGradient(c * 0.92, c * 0.9, 4, c, c, c * 0.62); q.addColorStop(0, '#4a6fb8'); q.addColorStop(0.3, '#25356f'); q.addColorStop(0.65, '#1a1730'); q.addColorStop(1, '#050507'); circle(0.6, q);
    circle(0.2, '#040408'); g.fillStyle = 'rgba(210,235,255,.85)'; g.beginPath(); g.ellipse(c * 0.86, c * 0.72, 10, 6, -0.5, 0, 7); g.fill(); g.fillStyle = 'rgba(120,200,255,.5)'; g.beginPath(); g.ellipse(c * 1.14, c * 1.24, 13, 6, -0.5, 0, 7); g.fill();
  }), { userData: { keep: true } });
  return cache;
}

export function buildInsideS25({ kind, lenses, W, H, T, group, inside, tray }) {
  use(kind);
  const { base, top, lens } = atlases(kind, W, H);
  const floor = -T / 2 + 1.5; // bodem van de bak
  const X = (x) => x - W / 2, Y = (y) => H / 2 - y;

  const uv = (g) => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / W + 0.5, p.getY(i) / H + 0.5); return g; };
  const piece = (pts, z0, z1, mat, bevel = 0.12) => {
    const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(X(x), Y(y))).reverse());
    const b = Math.min(bevel, (z1 - z0) / 2);
    const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.01, z1 - z0 - b), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 2, curveSegments: 1 });
    g.translate(0, 0, z0); const m = new THREE.Mesh(uv(g), mat); group.add(m); return m;
  };
  const M = {
    tray: inside({ map: base, metalness: 0.25, roughness: 0.6 }),
    print: inside({ map: base, metalness: 0.15, roughness: 0.42 }),
    metal: inside({ map: base, metalness: 0.62, roughness: 0.38 }),
    cell: inside({ map: base, metalness: 0.08, roughness: 0.36 }),
    cap: inside({ map: top, metalness: 0.05, roughness: 0.58 }),
    steel: inside({ map: top, metalness: 0.62, roughness: 0.36 }),
    flex: inside({ map: top, metalness: 0.1, roughness: 0.4 }),
    white: inside({ map: top, metalness: 0, roughness: 0.4 }),
    barrel: inside({ color: '#0d0e10', metalness: 0.4, roughness: 0.35 }),
    lens: new THREE.MeshPhysicalMaterial({ map: lens, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.02 }),
    smd: inside({ color: '#ffffff', metalness: 0.1, roughness: 0.5 }),
    tin: inside({ color: '#d7d9da', metalness: 0.75, roughness: 0.35 }),
    screw: inside({ color: '#c3c5c8', metalness: 0.95, roughness: 0.28 }),
    slot: inside({ color: '#3a3c40', metalness: 0.6, roughness: 0.5 }),
  };
  tray(M.tray, floor);
  const S = SHAPES, board = 0.35;

  piece(S.board, floor, board, M.print); piece(S.can, board, board + 1.15, M.metal, 0.32); piece(S.fold, board, board + 0.2, M.metal, 0.05);
  piece(S.battery, floor, 1.95, M.cell, 0.55);
  piece(S.subboard, floor, 0.1, M.print); piece(S.panelBoard, floor, -0.2, M.print); piece(S.film, floor, -0.35, M.cell, 0.03); piece(S.bracket, floor, 0.95, M.metal); piece(S.usb, floor, 1.5, M.metal, 0.5);
  for (const [x0, y0, x1, y1, z] of SOCKETS) piece(plateOf(x0, y0, x1, y1, z, 0.12), z === 'top' ? board : y0 > 137.5 && x0 < 20 ? -0.2 : 0.1, z === 'top' ? board + 0.55 : y0 > 137.5 && x0 < 20 ? 0.35 : 0.65, M.print, 0.06);

  // Camera's: beugel, behuizing en lensbuis
  piece(S.ultra, floor, 1.9, M.metal); piece(S.bridge, floor, 1.5, M.metal); piece(S.tele, floor, 0.9, M.metal);
  piece(S.main, floor, 2.7, M.metal, 0.35); piece(S.teleBox, floor, 2.3, M.metal, 0.3);
  const tube = (x, y, r, z, len, glass) => {
    const g = new THREE.CylinderGeometry(r * 0.93, r, len, 48).rotateX(Math.PI / 2); const m = new THREE.Mesh(g, M.barrel); m.position.set(X(x), Y(y), z + len / 2); group.add(m);
    const d = new THREE.Mesh(disc(glass), M.lens); d.position.set(X(x), Y(y), z + len + 0.02); group.add(d);
  };
  [[4, 1.8, 1.7, 3.5], [4.9, 2.6, 1.2, 4.3], [3.3, 2.2, 1.1, 2.9]].forEach((q, i) => tube(lenses[i].x, lenses[i].y, ...q));

  // Kap met oorspeaker, sensor en flitser
  piece(S.plastic, floor, 2.55, M.cap); piece(S.plate, 2.5, 2.8, M.steel, 0.08); piece(S.sensor, 2.5, 2.95, M.steel, 0.1); piece(S.flash, 1, 2.95, M.white, 0.12);
  // Luidspreker
  piece(S.box, floor, 2.5, M.cap, 0.3); piece(S.boxPlate, 2.45, 2.75, M.steel, 0.08);

  // Lintkabels liggen los over de batterij
  piece(S.flexA, 2.02, 2.16, M.flex, 0.03); piece(S.flexB, 2.02, 2.18, M.flex, 0.03); piece(S.flexC, 2, 2.12, M.flex, 0.03);
  piece(S.orange, 2.04, 2.22, M.flex, 0.04); piece(S.tape, 1.2, 2.3, M.steel, 0.05); piece(S.orangeR1, board, 1.1, M.flex, 0.05); piece(S.orangeR2, board, 1.1, M.flex, 0.05); piece(S.clip, board, 1.45, M.steel, 0.08);
  for (const [x0, y0, x1, y1, z] of LIDS) piece(plateOf(x0, y0, x1, y1, z, 0.3), 1.4, 2.34, M.steel, 0.12);

  for (const [x0, y0, x1, y1, z, col, h] of CHIPS) {
    const [a, b] = ZONE[z](x0, y0), [c, d] = ZONE[z](x1, y1), shiny = /c9c4bb|d9b14f/.test(col);
    const g = new THREE.BoxGeometry(c - a, d - b, h), m = new THREE.Mesh(g, inside({ color: col, metalness: shiny ? 0.8 : 0.1, roughness: shiny ? 0.35 : 0.45 }));
    m.position.set(X((a + c) / 2), Y((b + d) / 2), (z === 'top' ? board : 0.1) + h / 2); group.add(m);
  }

  // Weerstandjes en condensatoren
  const spots = [], rnd = rng(77);
  for (const [x0, y0, x1, y1, nx, ny, z, len, cols] of FIELDS) for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const [x, y] = ZONE[z](nx > 1 ? x0 + ((x1 - x0) * i) / (nx - 1) : (x0 + x1) / 2, ny > 1 ? y0 + ((y1 - y0) * j) / (ny - 1) : (y0 + y1) / 2);
    spots.push([x, y, len, nx > ny ? 1 : 0, cols[Math.floor(rnd() * cols.length)], z === 'top' ? board : 0.1]);
  }
  for (let i = 0; i < 9; i++) { const [x, y] = ZONE.bot(10.9 + i * 1.62, 141.1); spots.push([x, y, 0.9, 1, '#c9b79c', -0.2]); }
  const body = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M.smd, spots.length), caps = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M.tin, spots.length * 2);
  const mt = new THREE.Matrix4(), tint = new THREE.Color();
  spots.forEach(([x, y, len, up, col, z], i) => {
    const w = len * 0.56, h = len * 0.5;
    body.setMatrixAt(i, mt.makeScale(up ? w : len * 0.62, up ? len * 0.62 : w, h).setPosition(X(x), Y(y), z + h / 2)); body.setColorAt(i, tint.set(col));
    for (const s of [-1, 1]) caps.setMatrixAt(i * 2 + (s > 0 ? 1 : 0), mt.makeScale(up ? w : len * 0.2, up ? len * 0.2 : w, h * 1.02).setPosition(X(x) + (up ? 0 : s * len * 0.4), Y(y) + (up ? s * len * 0.4 : 0), z + h / 2));
  });
  group.add(body, caps);

  // Schroeven met kruiskop, en lege draadbussen
  const cross = new THREE.BoxGeometry(1.05, 0.2, 0.04), cross2 = new THREE.BoxGeometry(0.2, 1.05, 0.04);
  for (const [x, y, z, h, solid] of SCREWS) {
    const [a, b] = ZONE[z](x, y), put = (g, mat, dz) => { const m = new THREE.Mesh(g, mat); m.position.set(X(a), Y(b), h + dz); m.rotation.z = x; group.add(m); };
    if (solid) { put(new THREE.CylinderGeometry(1.02, 1.1, 0.24, 28).rotateX(Math.PI / 2), M.screw, 0.1); put(cross.clone(), M.slot, 0.22); put(cross2.clone(), M.slot, 0.22); }
    else { put(new THREE.RingGeometry(0.48, 0.95, 28), M.screw, 0.02); put(disc(0.5), M.slot, 0.01); }
  }
}
