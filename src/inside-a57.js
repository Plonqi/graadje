/*
 * Het binnenwerk van de Galaxy A57, nagetekend van demontagefoto's.
 * Alle vormen staan in mm op het toestel zelf, gezien vanaf de achterkant.
 * Wat op de foto's ontbreekt (de kap over de print en het luidsprekerhuis) laten
 * we ook hier weg: zo zie je de onderdelen die warm worden.
 */
import { setZones, smooth, rect, oct, strip, plateOf, rng, paintSockets, atlases, bench } from './inside-kit.js';

const same = (x, y) => [x, y], ZONE = { any: same, top: same, bot: same };

/** Plaatsen van de onderdelen in mm: midden, breedte, hoogte. */
export const layoutA57 = (kind, lenses) => ({
  camera: { x: lenses[1].x, y: lenses[1].y, w: lenses[1].r * 2, h: lenses[2].y - lenses[0].y + lenses[1].r * 2 },
  soc: { x: 50.5, y: 32.6, w: 15.5, h: 12.5 }, memory: { x: 32, y: 35.2, w: 12, h: 5 }, modem: { x: 65.3, y: 18.8, w: 9, h: 17 },
  battery: { x: 38.4, y: 94, w: 65, h: 80 }, port: { x: 38.2, y: 154.7, w: 9.6, h: 4 }, speaker: { x: 20.6, y: 155.8, w: 13.8, h: 4 },
  boards: [], subboard: { x: 52, y: 147, w: 42, h: 20 },
});

/* ---------- Vormen ---------- */

const makeShapes = () => ({
  bay: smooth([[3.7, 22], [3.8, 13], [4.8, 8.4], [7, 5.4], [10.4, 3.8], [15.5, 3.3], [33.2, 3.3], [34, 2.6], [43, 2.6], [44, 3.8], [46.6, 3.1], [66, 3.2], [70.4, 5.4], [72.3, 8.6], [72.7, 12], [72.6, 34], [73.4, 36.5], [73.4, 46.2], [72.4, 47.4], [72.4, 136.2], [73.5, 137.2], [73.5, 142.2], [72.9, 144], [72.8, 150.4], [71.6, 153], [69.6, 155.7], [65.4, 156.2], [60.8, 157.9], [44, 158.1], [28, 156.4], [27.6, 158], [13.4, 158], [11.6, 156.9], [9.6, 156.2], [8.4, 154.5], [4.6, 153.8], [3.4, 152.4], [3.1, 138], [4.4, 137], [4.6, 47.6], [3.7, 46]], 1, 'any'),
  well: smooth(rect(4.6, 47, 72.3, 136.2), 0.8, 'any'),
  board: smooth([[16.2, 4.6], [17, 3.9], [23.9, 3.9], [24.3, 4.5], [28.5, 4.5], [28.9, 3.8], [32.4, 3.8], [32.5, 12.4], [33.2, 13.2], [40.2, 13.2], [41, 12.1], [43, 12.1], [43.9, 13.2], [43.9, 14.7], [43, 15.5], [41.6, 16], [41.4, 17.2], [41.4, 22.6], [42.4, 23.7], [55.5, 23.7], [56.9, 22.6], [57.3, 21], [57.2, 3.8], [65.6, 3.9], [67.2, 6], [67.5, 8.4], [68.3, 9], [71, 9], [72.1, 10], [72.2, 30.4], [71.8, 32], [71.8, 36], [72.6, 37.4], [72.7, 42.2], [70.2, 42.9], [69.4, 43.7], [69.4, 46.2], [68.6, 46.5], [66, 46.2], [30, 46], [29.2, 46.5], [10.5, 46.7], [5.4, 46.2], [5, 43.5], [7.1, 43.2], [7.2, 39.5], [12.5, 39.2], [13.4, 37.8], [23.5, 37.8], [24.2, 36.8], [24.3, 21.4], [23.4, 20.2], [20, 20], [20.1, 9.4], [19.4, 8.6], [17.4, 8.5], [16.2, 7.4]], 0.45, 'any'),
  can: smooth([[25.1, 31.4], [26.5, 30.8], [27.1, 29.6], [27.1, 26.2], [27.9, 25.8], [33, 25.8], [34.5, 24.6], [39, 24.6], [40.5, 25.7], [57, 25.7], [61, 28.4], [64.9, 28.4], [65.5, 29], [65.5, 36.2], [61.9, 40], [49, 40], [47.3, 37.9], [25.8, 37.9], [25.1, 37.3]], 0.7, 'any'),
  can2: smooth([[62.5, 10.1], [67.6, 10.1], [69.8, 10.9], [69.8, 27.4], [61.6, 27.4], [60.8, 26.6], [60.8, 24.6], [61.2, 23.4], [60.7, 21.2], [61.4, 19.7], [61.5, 13], [61.9, 12.3], [61.9, 10.7]], 0.7, 'any'),
  main: smooth(oct(7.3, 21.1, 22.8, 37.1, 0.9), 0.35, 'any'),
  flexM: smooth(rect(17.6, 41.4, 22.2, 45), 0.2, 'any'), plugM: smooth(rect(22, 40.3, 24.9, 46.2), 0.4, 'any'),
  front: smooth(rect(34.2, 2.7, 42.6, 10.1), 0.5, 'any'), flexF: smooth(rect(34.6, 10, 39.5, 15), 0.25, 'any'), plugF: smooth(rect(34.5, 14.9, 41, 16.4), 0.45, 'any'),
  charge: smooth([[28.3, 40.2], [33.9, 40.2], [33.9, 43.2], [33.3, 44.2], [33.4, 49.2, 1.6], [31.6, 51.5, 1.4], [6.6, 51.5], [6.5, 48.1], [28.8, 47.9, 1], [29.5, 46.8], [29.5, 44.4], [28.4, 43.5]], 0.5, 'any'),
  battery: smooth(rect(5.5, 53.2, 71.3, 134.9), 1.5, 'any'),
  subboard: smooth([[32.7, 137], [45.7, 136.8], [46.3, 137.7], [46.5, 139.2], [47.3, 139.9], [49.4, 139.8], [50.1, 138.9], [50.2, 136.8], [68, 136.8], [69, 137.7], [69, 141.7], [71.8, 141.9], [71.9, 146.4], [72.6, 147], [72.6, 150.1], [71.6, 150.6], [69.4, 150.2], [67.5, 151.4], [67.2, 152.9], [68.3, 154.2], [68.4, 155.4], [63.6, 155.6], [61.2, 157], [60.4, 157.7], [48, 157.7], [47.3, 156.6], [46, 156.6], [44.6, 157.5], [43.6, 157], [43, 155.6], [43, 153], [33.5, 153], [33.4, 155], [28.6, 154.8], [28.2, 152.9], [29.8, 151.4], [30, 147.2], [40.4, 146.9], [41.5, 144.5], [43.2, 144.2], [43.2, 139.7], [35.8, 139.6], [35.6, 142.9], [33.6, 142.9], [33.4, 139.5], [32.7, 139.1]], 0.5, 'any'),
  motor: smooth(rect(36.2, 140.4, 40.1, 146.1), 0.5, 'any'), plugV: smooth(rect(43.2, 139.9, 46.2, 144.5), 0.35, 'any'), flexV: smooth(rect(39.8, 141, 43.6, 143.4), 0.2, 'any'),
  usb: smooth(rect(33.4, 153, 43, 156.4), 0.5, 'any'),
  film: smooth([[10.9, 137.3], [22.8, 137.1], [24, 137.8], [24.6, 139.2], [26, 139.9], [29.1, 140.2], [29.3, 146], [28.3, 147.4], [11.9, 147.4], [10.8, 146.2]], 0.7, 'any'),
  panel: smooth([[12.9, 138.5], [14.7, 138.5], [14.9, 140], [22.4, 140], [22.4, 142.9], [19.4, 143.2], [19.3, 146.4], [15.2, 146.4], [15.1, 143.3], [12.7, 143.4], [12.6, 144.7], [11.3, 144.7], [11.2, 143.5], [11.9, 142.9], [11.9, 140]], 0.4, 'any'),
  glass: smooth([[19.3, 143.2], [22.4, 142.9], [22.4, 140.1], [29, 140.3], [29, 145.9], [28.4, 146.7], [19.3, 146.6]], 0.3, 'any'),
  foilA: smooth([[4.3, 150.2], [12.3, 150], [12.2, 151.7], [9.5, 151.8], [8.7, 150.9], [7.6, 151.1], [7.2, 153], [6, 153.6], [4.4, 153.2]], 0.3, 'any'),
  foilB: smooth([[30, 142.4], [32.4, 142.9], [33.9, 144.5], [34, 146.9], [30, 147.2], [28.7, 148.2], [27.3, 147.8], [28.6, 147], [29.5, 145.8], [29.5, 142.2]], 0.5, 'any'),
  gasket: smooth(rect(13.7, 153.9, 27.4, 157.7), 1.1, 'any'), clip: smooth(rect(28.9, 154.9, 31.6, 158.4), 0.3, 'any'),
  spring: strip([[4, 40], [4.8, 41.4], [5.6, 40.4], [6.6, 41.2]], 1.3),
});
let SHAPES = null;

const SOCKETS = [ // steekverbindingen: x0, y0, x1, y1, zone
  [34.2, 17.5, 41, 19.5, 'top'], [47.3, 41.9, 62, 44.1, 'top'], [65.4, 40.6, 67.4, 44.7, 'top'],
  [52.1, 138.9, 62.9, 141.6, 'bot'], [65.6, 138.7, 67.5, 142.9, 'bot'], [12.5, 140.4, 22.2, 142.6, 'bot'],
];
const LIGHT = '#e4e2dc', DARK = '#26282c', TIN = '#c9c4bb';
const CHIPS = [ // x0, y0, x1, y1, zone, kleur, hoogte
  [17.7, 5, 19.9, 7.9, 'top', '#d8d2c6', 1.1], [25.1, 8.9, 28.9, 12.9, 'top', DARK, 0.7], [22.4, 8.9, 24.3, 10.1, 'top', '#b9ab9d', 0.7], [23.5, 17, 24.6, 18.1, 'top', '#d9b98a', 0.5],
  [22.4, 6.6, 23.5, 7.8, 'top', DARK, 0.5], [21.6, 12.4, 22.8, 13.7, 'top', DARK, 0.5], [29.7, 21, 31.7, 22.9, 'top', '#f7f6f0', 0.7],
  [27.4, 16.5, 28.6, 17.2, 'top', LIGHT, 0.6], [27.4, 17.4, 28.6, 18, 'top', LIGHT, 0.6], [27.4, 18.2, 28.6, 18.8, 'top', LIGHT, 0.6],
  [58.7, 12.8, 61, 15.3, 'top', '#c6c7c9', 0.7], [58.4, 16.4, 60, 17.3, 'top', '#c6c7c9', 0.6], [59.3, 17.8, 60.4, 19, 'top', DARK, 0.5], [58.4, 19.3, 59.2, 20.4, 'top', DARK, 0.5], [65.6, 7, 66.8, 8.2, 'top', DARK, 0.6],
  [66.4, 28.3, 69.4, 30.9, 'top', DARK, 0.6], [66.6, 31.6, 69, 34, 'top', DARK, 0.6], [66.3, 36.7, 68.3, 37.9, 'top', '#c6c7c9', 0.6], [69, 36, 69.9, 37.6, 'top', '#b9ab9d', 0.6],
  [32.1, 38.7, 34.1, 40, 'top', DARK, 0.7], [34.3, 38.9, 34.9, 39.9, 'top', '#a79e92', 0.5], [35.1, 38.9, 35.8, 39.9, 'top', '#a79e92', 0.5], [25.7, 44.9, 26.9, 45.6, 'top', DARK, 0.5], [25.7, 43.5, 26.4, 44.4, 'top', '#8c8378', 0.5],
  [42.5, 39.5, 43.2, 41.4, 'top', LIGHT, 0.6], [44.6, 39, 45.4, 40, 'top', LIGHT, 0.6], [46.5, 39, 47.4, 39.8, 'top', LIGHT, 0.6], [38.7, 40.8, 39.4, 41.8, 'top', LIGHT, 0.6], [39.7, 40.8, 40.5, 41.8, 'top', LIGHT, 0.6], [39.6, 42.9, 40.6, 43.5, 'top', LIGHT, 0.6], [39.6, 43.7, 40.6, 44.2, 'top', LIGHT, 0.6],
  [45.2, 152.5, 47.4, 155.5, 'bot', '#d9b14f', 0.9], [50.9, 153.5, 52.2, 155.2, 'bot', DARK, 0.6], [56.6, 152.9, 57.7, 154.5, 'bot', DARK, 0.6], [60.2, 152.3, 61.5, 153.6, 'bot', DARK, 0.6], [63.8, 151.5, 64.8, 152.8, 'bot', DARK, 0.6], [68, 146.2, 69.1, 147.7, 'bot', DARK, 0.6], [30.8, 152.2, 32, 153.8, 'bot', DARK, 0.6],
  [49.7, 156, 53.6, 157.6, 'bot', TIN, 1.3], [56.5, 156, 60.3, 157.6, 'bot', TIN, 1.3], [64, 154, 67.9, 155.6, 'bot', TIN, 1.3],
];
const TAN = ['#cdb9a0', '#a98d6c'], MIX = ['#c4b097', '#2a2c30', '#d9d6cf', '#8a6a4c'], PALE = ['#dcdad4', '#c9c6bf'];
const FIELDS = [ // x0, y0, x1, y1, naast elkaar, onder elkaar, zone, lengte, kleuren
  [24.9, 24.8, 24.9, 26.4, 1, 1, 'top', 2.2, ['#5a4a3c']], [24.9, 28.6, 24.9, 28.6, 1, 1, 'top', 2.2, ['#5a4a3c']], [36.1, 22.1, 39.4, 22.1, 2, 1, 'top', 2, ['#5a4a3c']],
  [21.6, 6.2, 22, 7.4, 2, 3, 'top', 0.5, PALE], [23.9, 6.5, 24.4, 7.2, 2, 2, 'top', 0.5, PALE], [26, 6.4, 29, 6.2, 5, 1, 'top', 0.6, PALE], [25.6, 8.4, 28.6, 8.4, 6, 1, 'top', 0.55, PALE], [29.4, 8, 29.6, 12.4, 2, 7, 'top', 0.55, PALE],
  [21.1, 10.8, 22.4, 11.8, 3, 2, 'top', 0.55, PALE], [23.1, 12.2, 23.7, 15, 2, 5, 'top', 0.5, PALE], [24.7, 10.4, 24.7, 12.2, 1, 3, 'top', 0.7, TAN], [24.7, 13.6, 26.8, 15.2, 4, 3, 'top', 0.72, MIX], [25.7, 15.8, 26.4, 18.2, 2, 4, 'top', 0.72, MIX], [28, 13.7, 29.4, 14.7, 3, 2, 'top', 0.62, MIX],
  [34.4, 21.3, 34.9, 22.6, 2, 3, 'top', 0.55, PALE], [33.8, 23.7, 38.6, 23.7, 8, 1, 'top', 0.55, MIX], [37, 21.3, 37.5, 21.4, 2, 1, 'top', 0.55, PALE], [25.6, 23.8, 27, 24.9, 3, 2, 'top', 0.55, PALE],
  [58.9, 6.4, 59.7, 6.8, 2, 2, 'top', 0.5, PALE], [60.8, 6.3, 61.2, 7, 2, 2, 'top', 0.5, PALE], [58.6, 15.8, 60.2, 16, 5, 1, 'top', 0.5, PALE], [58.5, 18.2, 58.9, 19, 2, 2, 'top', 0.5, PALE], [60.6, 17, 60.8, 18.6, 1, 4, 'top', 0.5, PALE], [65, 6.4, 65, 8.4, 1, 3, 'top', 0.5, PALE],
  [65.9, 28.6, 65.9, 34, 1, 11, 'top', 0.45, PALE], [66.6, 31.2, 68.6, 31.2, 5, 1, 'top', 0.45, PALE], [69.5, 32, 69.9, 34, 2, 5, 'top', 0.5, PALE], [67.4, 34.8, 69.9, 36, 5, 3, 'top', 0.5, PALE], [64.4, 38.4, 65.2, 39, 3, 2, 'top', 0.5, PALE], [66, 38.4, 69.7, 39, 7, 2, 'top', 0.5, PALE],
  [28, 39.1, 31.6, 39.5, 8, 2, 'top', 0.6, MIX], [26, 38.9, 26.6, 38.9, 2, 1, 'top', 0.6, PALE], [26, 41.7, 26.7, 42.2, 2, 2, 'top', 0.6, MIX], [27.4, 44.9, 28.8, 45.3, 5, 2, 'top', 0.5, PALE], [41.9, 39.2, 41.9, 41.8, 1, 6, 'top', 0.5, PALE], [43.8, 39.2, 43.8, 41.8, 1, 6, 'top', 0.5, PALE], [44.7, 40.8, 44.8, 41.5, 1, 2, 'top', 0.7, PALE],
  [49.1, 41, 54, 41, 13, 1, 'top', 0.5, PALE], [55.4, 41, 58.4, 41, 8, 1, 'top', 0.5, PALE], [48.8, 44.6, 50.2, 44.6, 4, 1, 'top', 0.5, PALE], [55.6, 44.6, 56.6, 44.6, 3, 1, 'top', 0.5, PALE], [57.9, 44.6, 60.4, 44.6, 6, 1, 'top', 0.5, MIX], [9.8, 44.3, 10, 45.4, 1, 3, 'top', 0.55, PALE],
  [33.7, 138.4, 39.4, 138.4, 4, 1, 'bot', 1.9, ['#dedad2']], [42.8, 138.1, 44.7, 138.1, 2, 1, 'bot', 1.4, ['#2a2422']], [47.4, 141.4, 50, 141.4, 6, 1, 'bot', 0.45, ['#e8cf8a']], [46.9, 142.7, 48.3, 143.4, 4, 2, 'bot', 0.45, ['#e8cf8a']], [49.3, 142, 49.9, 142.6, 2, 2, 'bot', 0.5, MIX],
  [35.1, 148.6, 35.1, 148.6, 1, 1, 'bot', 1.7, ['#d8c6b4']], [36.8, 149.3, 39.8, 149.4, 8, 1, 'bot', 0.5, PALE], [30.6, 151.7, 32, 151.8, 4, 1, 'bot', 0.5, PALE], [30.6, 154.2, 32.2, 154.2, 4, 1, 'bot', 0.5, PALE], [50.4, 150.2, 51.2, 150.6, 3, 2, 'bot', 0.45, MIX],
  [50.2, 153.6, 50.3, 155.4, 1, 4, 'bot', 0.5, PALE], [52.6, 153.4, 52.7, 155.2, 1, 4, 'bot', 0.5, PALE], [55.6, 155, 57.4, 155, 5, 1, 'bot', 0.5, PALE], [58.1, 152.4, 58.2, 154.4, 1, 4, 'bot', 0.5, PALE], [60.3, 154.2, 62.4, 154.2, 5, 1, 'bot', 0.5, MIX], [65.1, 150.6, 65.3, 153, 1, 5, 'bot', 0.55, MIX], [63.1, 152, 63.2, 153.4, 1, 3, 'bot', 0.5, PALE],
  [67.8, 144.6, 69.2, 145.4, 4, 3, 'bot', 0.5, MIX], [68.4, 148.2, 69.6, 148.2, 3, 1, 'bot', 0.5, PALE], [69.5, 146.2, 69.6, 147.6, 1, 3, 'bot', 0.5, PALE],
];
const SCREWS = [ // x, y, zone, hoogte, schroef of draadbus
  ...[[25.7, 21.2], [42.2, 14], [59.1, 9.9], [58.6, 23.3], [44, 44.2], [7.2, 44.7]].map(([x, y]) => [x, y, 'top', 0.3, 0]),
  ...[[13.2, 7.1], [6, 18.8], [42.8, 20.8], [69.3, 7.6], [71.3, 44.3], [6.7, 138.8], [31.5, 141.4], [48.2, 138.2], [71.6, 139.3], [69.6, 152], [10.7, 155]].map(([x, y]) => [x, y, 'top', 0.35, 0]),
  [63.6, 146.7, 'bot', 0.2, 0], [30.2, 156.4, 'bot', 1.7, 0], [31.5, 149.8, 'bot', 0.35, 1], [45, 149.8, 'bot', 0.35, 1],
];
const KEYS = [[2.8, 22.4, 3.7, 26], [3.9, 23.8, 4.9, 26.7], [2.7, 27.5, 3.8, 31.2], [2.7, 31.8, 3.7, 38.8], [2.8, 42.4, 3.6, 46], [2.8, 50.3, 3.6, 53.8], [2.8, 57, 3.6, 66], [2.8, 67, 3.6, 71.6]];
const SPRINGS = [[21.9, 4.4], [30.5, 4.4], [59, 4.3], [63.9, 4.3]];

/* ---------- Beschildering ---------- */

const GOLD = '#dcc489', INK = '#24262a';

/** Rechte printsporen die netjes naast elkaar lopen en onder 45 graden afbuigen. */
function traces(p, shape, x0, y0, x1, y1, light, dark, n, seed) {
  const { g } = p, r = rng(seed);
  p.clip(shape, () => {
    g.lineWidth = 0.085; g.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const x = x0 + Math.round(r() * (x1 - x0) * 2) / 2, y = y0 + Math.round(r() * (y1 - y0) * 2) / 2, lines = 1 + Math.floor(r() * 5), dir = Math.floor(r() * 4) * (Math.PI / 2), a = 1.5 + r() * 5, b = 1 + r() * 3;
      for (let l = 0; l < lines; l++) { const o = l * 0.24, q = [x + Math.cos(dir) * a + o, y + Math.sin(dir) * a + o]; g.strokeStyle = r() > 0.35 ? light : dark; g.beginPath(); g.moveTo(x + o, y + o); g.lineTo(...q); g.lineTo(q[0] + Math.cos(dir + Math.PI / 4) * b, q[1] + Math.sin(dir + Math.PI / 4) * b); g.stroke(); }
      if (r() > 0.6) { g.fillStyle = light; g.beginPath(); g.arc(x, y, 0.12, 0, 7); g.fill(); }
    }
  });
}

function paintBase(p) {
  const { g } = p, S = SHAPES, T = (s, x, y, size, col, o) => p.text(s, x, y, size, 'any', col, o), B = (x0, y0, x1, y1, col, r) => p.box(x0, y0, x1, y1, 'any', col, r);
  // Bak: grafietgrijs metaal met een lichtere lijmrand
  g.fillStyle = '#696a71'; g.fillRect(0, 0, 80, 165);
  p.line(smooth(rect(1.6, 1.8, 75.2, 159.7), 9, 'any'), '#9c9ba6', 1.1); p.line(smooth(rect(2.5, 2.7, 74.3, 158.8), 8.4, 'any'), 'rgba(40,40,46,.35)', 0.18);
  for (const [x, y] of [[49.9, 1.6], [12.8, 159.9], [63.7, 159.9]]) B(x - 0.55, y - 1.5, x + 0.55, y + 1.5, '#4a4b50');
  for (const [x, y] of [[1.3, 12.9], [75.5, 12.9], [75.5, 148.4]]) B(x - 1.2, y - 0.5, x + 1.2, y + 0.5, '#4a4b50');
  p.fill(S.bay, '#48494e'); p.line(S.bay, 'rgba(20,20,24,.75)', 0.45); p.line(S.bay, 'rgba(170,172,182,.28)', 0.14);
  for (const x of [7.5, 69]) p.dot(x, 158.2, 1.05, 'any', '#0a0a0d');
  // Uitsparingen rond de camera's
  for (const q of [[[8.8, 7.6], [12, 7.4], [12.2, 9], [9.4, 9.4]], [[7.6, 10], [9.3, 10], [9.5, 12.4], [7.6, 12.6]], [[7.4, 13.3], [9.2, 13.2], [9.2, 19.4], [6.4, 19], [6.2, 16.2]], [[13.4, 8.4], [15.4, 8.4], [15.2, 9.6], [13.6, 9.6]], [[5.3, 20.4], [6.3, 20.4], [6.3, 23.6], [5.3, 23.6]], [[6.1, 24.6], [7.6, 24.6], [7.6, 29], [6.1, 29]], [[6.1, 32], [7.6, 32], [7.6, 36.8], [6.1, 36.8]]]) { const s = smooth(q, 0.5, 'any'); p.fill(s, '#3a3b40'); p.line(s, 'rgba(12,12,15,.7)', 0.18); }
  p.fill(smooth(rect(6.6, 20.5, 24.3, 38), 0.8, 'any'), '#1c1c26');
  // Plaat met de openingen voor de oorspeaker en de lichtsensor
  { const a = smooth([[44.6, 5], [46.3, 3.9], [56.4, 3.9], [57, 4.8], [57, 21.4], [56, 22.6], [46.4, 22.6], [45.2, 21.4]], 1.2, 'any'); p.fill(a, '#6b6e75'); p.line(a, 'rgba(25,26,30,.8)', 0.35); }
  for (const [d, col] of [[0, '#5a5d64'], [0.5, '#71747b'], [1, '#4b4c50']]) p.fill(smooth(rect(46.2 + d, 7 + d, 55 - d, 21 - d), 1.9 - d * 0.5, 'any'), col);
  B(47.1, 8, 54.2, 11.2, '#fff6e2', 0.9); B(48, 12.9, 52, 14.8, '#fff3dc', 0.9);
  B(41.8, 16.4, 45.2, 23.3, '#4a4a4c', 0.8);
  // Batterijvak
  p.fill(S.well, '#131416'); B(5, 49.6, 34, 53, '#1c1d20', 0.3); g.fillStyle = p.grad(0, 47, 0, 54, [[0, '#0b0b0d'], [0.35, '#3d4045'], [0.7, '#54575d'], [1, '#33353a']]); g.fillRect(35, 47, 28, 7); g.fillStyle = p.grad(63, 0, 72, 0, [[0, '#3a3a3a'], [1, '#2a2a2b']]); g.fillRect(63, 47.6, 9, 5.8);
  // Knoppenrail
  B(3.7, 20.8, 4.15, 73.6, '#1a1a1d', 0.2); for (const [a, b, c, d] of KEYS) B(a, b, c, d, '#d2d1cf', 0.15);

  // Hoofdprint
  p.fill(S.board, '#133f59'); traces(p, S.board, 16, 4, 72, 47, 'rgba(58,118,146,.42)', 'rgba(5,26,42,.6)', 210, 23);
  p.clip(S.board, () => { B(15, 3, 33, 6.6, 'rgba(12,50,60,.8)'); B(57, 3, 68, 7.6, 'rgba(12,50,60,.72)'); p.fill(smooth([[70.2, 9], [73, 9], [73, 43], [70, 43], [70.1, 36], [70.8, 27], [71.2, 21], [70, 19]], 0.5, 'any'), 'rgba(12,48,58,.85)'); });
  p.line(S.board, 'rgba(120,170,190,.35)', 0.12);
  for (const [x, y] of [[25.7, 21.2], [42.2, 14], [59.1, 9.9], [58.6, 23.3], [44, 44.2], [7.2, 44.7]]) { p.dot(x, y, 1.18, 'any', GOLD); p.dot(x, y, 0.95, 'any', '#8b867c'); }
  p.dot(30.9, 17.3, 0.95, 'any', '#2f3438'); p.dot(30.9, 17.3, 0.45, 'any', '#0d0e10');
  p.matrix(31.4, 13.4, 2.6, 'any', 14, '#1c1712', 37);
  g.fillStyle = GOLD; for (const [i, s] of ['W', 'BO', 'U1S', 'BEA', 'B2', 'BE'].entries()) T(s, i ? 30.7 : 28.9, 7.6 + i * 1.32 - (i ? 0 : 0), 1, GOLD, { weight: 600 });
  T('A576B/B2/BE/U1', 17.7, 38.8, 0.95, GOLD, { weight: 600 }); T('O/S/W', 20.1, 39.7, 0.85, GOLD, { weight: 600 }); T('BEA', 19.7, 40.6, 0.85, GOLD, { weight: 600 }); T('O5A', 19.7, 46, 0.95, GOLD, { weight: 600 });
  for (const [a, b, c, d] of [[46.1, 40.4, 48.4, 40.9], [46.1, 40.4, 46.6, 42.5], [62.4, 41.5, 62.9, 43.6], [34.7, 41.1, 35.2, 43.3], [10.8, 39.5, 12.2, 40], [10.8, 39.5, 11.2, 41.9], [10.8, 46.2, 12.1, 46.7], [10.8, 44.4, 11.2, 46.7], [23.8, 39.6, 24.7, 39.9], [37, 20.3, 38.7, 20.9], [25.3, 41.4, 25.5, 43.2]]) B(a, b, c, d, GOLD);
  for (const [x, y] of [[63.4, 43], [63.4, 44.5]]) p.dot(x, y, 0.28, 'any', GOLD);
  for (const q of [[[23, 38.8], [23.8, 38.8], [23.4, 39.8]], [[40.2, 15.3], [40.8, 15.3], [40.5, 16.4]], [[69, 42.1], [70.1, 41.8], [70.1, 42.4]], [[62.4, 41.2], [63.4, 40.9], [63.4, 41.5]]]) p.fill(q, GOLD);

  // Afschermkappen
  for (const [s, a, b] of [[S.can, 25, 66], [S.can2, 60, 70]]) { p.fill(s, p.grad(a, 10, b, 40, [[0, '#c9c9c4'], [0.4, '#bcbcb7'], [0.7, '#c6c6c1'], [1, '#b4b4b0']])); p.brush(s, a, b, 0.1, a); p.line(s, 'rgba(255,255,248,.9)', 0.5); p.line(s, 'rgba(80,78,70,.6)', 0.14); }
  B(25.3, 32.7, 38.2, 37.7, '#bd9d00', 0.1); g.fillStyle = 'rgba(255,235,120,.25)'; g.fillRect(25.3, 32.7, 12.9, 0.2);
  const press = (s, x, y, size, turn = 0) => { for (const [d, col] of [[0.05, 'rgba(255,255,255,.8)'], [0, 'rgba(110,110,104,.55)']]) { g.save(); g.translate(x + d, y + d); g.rotate(turn); g.scale(-1, 1); g.translate(-x, -y); T(s, x, y, size, col, { weight: 500 }); g.restore(); } };
  press('S1', 63.2, 11.7, 1.7); press('2', 68.7, 11.5, 1.2); press('948', 67, 25.9, 1.8); press('976', 28.4, 28.6, 1.7, 1.57); press('S5', 63.9, 30, 1.5);
  for (const [x, y] of [[45.2, 31.5], [65.2, 18.2]]) { g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(x - 0.5, y - 0.05, 1, 0.1); g.fillRect(x - 0.05, y - 0.5, 0.1, 1); }
  { const r = rng(5); g.strokeStyle = 'rgba(120,118,110,.4)'; g.lineWidth = 0.05; for (let i = 0; i < 16; i++) { const x = 55.4 + r() * 4, y = 26.2 + r() * 1.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 1.2 + r(), y - 0.6 - r() * 0.5); g.stroke(); } }

  // Hoofdcamera: zilveren huis met achthoekige opening
  p.fill(S.main, p.grad(7, 21, 23, 37, [[0, '#adb0b3'], [0.5, '#9a9da1'], [1, '#a9acaf']])); p.brush(S.main, 7, 23, 0.07); p.line(S.main, 'rgba(255,255,255,.95)', 0.34);
  { const hole = smooth(oct(8.6, 23.3, 20.5, 34.9, 2.7), 0.6, 'any'); p.fill(hole, '#0b0b11'); p.line(hole, 'rgba(240,242,245,.75)', 0.16); p.line(smooth(oct(9.1, 23.8, 20, 34.4, 2.6), 0.6, 'any'), 'rgba(110,112,120,.6)', 0.4); }
  for (const [x, y] of [[9.5, 22.3], [21, 22.2]]) { p.dot(x, y, 0.38, 'any', '#c9ccce'); p.ring(x, y, 0.42, 'any', 'rgba(255,255,255,.7)', 0.08); }
  T('Y1', 9.2, 35.6, 1.3, 'rgba(255,255,255,.75)');

  // Batterij
  p.fill(S.battery, '#fdfdfc');
  p.clip(S.battery, () => {
    g.fillStyle = p.grad(5.5, 0, 71.3, 0, [[0, 'rgba(120,130,150,.45)'], [0.02, 'rgba(255,255,255,.7)'], [0.05, 'rgba(255,255,255,0)'], [0.95, 'rgba(255,255,255,0)'], [0.985, 'rgba(255,255,255,.7)'], [1, 'rgba(110,120,140,.5)']]); g.fillRect(5, 53, 67, 82);
    // Doorschijnend zakje met lijmbanen eronder
    const cells = (x0, y0, x1, y1, nx, ny) => { const w = (x1 - x0) / nx, h = (y1 - y0) / ny; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) B(x0 + i * w + 0.25, y0 + j * h + 0.2, x0 + (i + 1) * w - 0.25, y0 + (j + 1) * h - 0.2, 'rgba(120,124,112,.09)', 0.3); };
    cells(6.6, 55.8, 13.4, 133, 1, 27); cells(14, 55, 18.8, 113, 1, 7); cells(60.4, 55, 64.6, 113, 1, 7); cells(65.2, 55.8, 70, 133, 1, 27); cells(19.4, 55, 60, 65, 13, 1); cells(12.8, 118, 62.6, 126, 14, 1); cells(12.8, 126.4, 62.6, 134, 14, 1);
    g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 2.2; p.path(smooth([[13, 140], [13, 119], [16.4, 116.4], [57, 116.4], [60, 118.4], [61, 122.6], [63.6, 125.6], [64, 140]], 2, 'any')); g.stroke();
    g.fillStyle = p.grad(0, 53, 0, 57, [[0, 'rgba(60,62,66,.45)'], [0.3, 'rgba(120,122,126,.15)'], [1, 'rgba(255,255,255,0)']]); g.fillRect(5, 53, 67, 4); g.fillStyle = p.grad(0, 132, 0, 135, [[0, 'rgba(70,72,78,0)'], [1, 'rgba(60,62,68,.6)']]); g.fillRect(5, 132, 67, 3);
    const L = { align: 'left', weight: 500 }, C = { weight: 600 };
    T('SB', 40.1, 59.6, 5.4, '#303136', { weight: 400, max: 5.2 }); B(35, 66.1, 44.8, 69, '#393a3e'); B(32, 118.5, 41.9, 121.4, '#393a3e');
    p.matrix(24, 69.9, 6.3, 'any', 20, INK, 91); T('2026.01.12  S', 36.3, 70.6, 1.75, INK, { align: 'left', weight: 400, max: 16.4 }); T('AA1JS', 36.3, 73.2, 1.75, INK, L); T('/-2   C', 36.3, 75.8, 1.75, INK, L);
    T('SAMSUNG', 16.4, 83.7, 3.9, INK, { weight: 800, align: 'left', max: 19.8 });
    T('Manufacturer: Samsung SDI VIETNAM Co., Ltd.   GB 31241-2022', 15.5, 86.4, 1.35, INK, { ...L, max: 30.8 }); T('ASSEMBLED IN VIETNAM  ASSEMBLÉ AU VIETNAM', 15.5, 88.4, 1.35, INK, { ...L, max: 27.6 });
    B(15.5, 89.6, 48.7, 90, INK); B(15.5, 90.4, 48.7, 90.7, INK);
    ['Secondary Li-ion Battery     A/S 1588-3366', 'Nom. Voltage: 3.90 V    Charging limit: 4.50 V', 'Rated Capacity: 4905 mAh             1ICP5/68/87', 'Nom. Energy: 19.13 Wh, EPR 4522883029597651', 'Typical Capacity: 5000 mAh, 19.50 Wh,'].forEach((s, i) => T(s, 15.5, [91.5, 93.5, 95.5, 97.8, 99.8][i], 1.35, INK, { ...L, max: [33, 33.6, 33, 25.4, 14.6][i] }));
    T('Warning: Do not disassemble, crush, puncture,', 15.5, 102.1, 1.3, INK, { ...L, max: 17.6 }); T('heat, burn or reuse. Authorized Service Provider Only.', 15.5, 104.1, 1.3, INK, { ...L, max: 20 }); T('Model: EB-BA566ASY', 15.5, 108.4, 1.65, INK, { ...L, weight: 600, max: 18.2 });
    B(17.2, 88.5, 19.9, 98.1, 'rgba(57,58,62,.95)'); B(55.7, 88.9, 58.7, 98.7, 'rgba(57,58,62,.95)');
    g.strokeStyle = INK; g.lineWidth = 0.4; g.beginPath(); g.moveTo(50.2, 88.1); g.lineTo(58.2, 88.1); g.moveTo(50.4, 88.4); g.lineTo(51.4, 99.4); g.lineTo(56, 99.4); g.moveTo(57.4, 88.4); g.lineTo(56.6, 96.4); g.moveTo(46.7, 86.6); g.lineTo(60.5, 100.2); g.moveTo(60.5, 86.6); g.lineTo(46.7, 100.2); g.moveTo(52, 87.4); g.quadraticCurveTo(54, 86.2, 56, 87.4); g.stroke(); g.lineWidth = 0.55; g.beginPath(); g.arc(56.3, 98.8, 1.3, 0, 7); g.stroke();
    T('R', 61.6, 93.5, 3.6, INK, { weight: 400 }); p.ring(50.1, 84.1, 1.65, 'any', INK, 0.2); T('PS', 50.1, 83.7, 1.4, INK, C); T('E', 50.1, 85, 1.2, INK, C);
    T('IS 16046 (Part 2)/', 52.4, 102.2, 1.7, INK, { ...C, max: 11.8 }); T('IEC 62133-2', 52.1, 104.3, 1.7, INK, { ...C, max: 8.4 }); T('UR', 42.3, 103, 3, INK, { weight: 800 }); T('c', 39.2, 103.8, 1.9, INK, C); T('us', 45.6, 103.8, 1.7, INK, C); T('MH29634', 42.3, 105.1, 0.85, INK, C);
    B(41.8, 97.1, 45, 100, INK, 0.3); B(42.1, 97.4, 44.7, 99.7, '#f6f6f4', 0.2); T('✕', 43.4, 98.6, 2, INK, { weight: 700 });
    p.ring(45.4, 108.6, 2.5, 'any', INK, 0.22); T('CCC', 45.4, 108.6, 1.9, INK, { weight: 700, max: 3.6 }); p.line(smooth(rect(49.6, 105.7, 54.4, 110.4), 0.8, 'any'), INK, 0.24); T('S', 52, 108.1, 3.6, INK, { weight: 700 }); p.ring(57.8, 108.3, 1.95, 'any', INK, 0.8); T('5', 57.8, 108.3, 2.2, INK, { weight: 700 });
    g.lineWidth = 0.62; g.beginPath(); g.arc(29.6, 112.2, 2.3, 0.95, 5.33); g.stroke(); g.beginPath(); g.arc(33.9, 112.2, 2.3, 0.95, 5.33); g.moveTo(31.8, 112.2); g.lineTo(33.7, 112.2); g.stroke();
    T('Li-ion', 38.2, 114.1, 1.9, INK, { weight: 400, max: 4.8 }); g.lineWidth = 0.34; for (let k = 0; k < 3; k++) { const a = k * 2.094 - 1.571; g.beginPath(); g.moveTo(39.8 + Math.cos(a + 0.35) * 1.6, 111.6 + Math.sin(a + 0.35) * 1.6); g.lineTo(39.8 + Math.cos(a + 1.75) * 1.6, 111.6 + Math.sin(a + 1.75) * 1.6); g.stroke(); }
    T('KC', 36, 107.7, 2.7, INK, { weight: 800, max: 2.8 }); T('YU101617', 39.6, 107, 0.95, INK, { ...C, max: 3.4 }); T('-25002', 39.6, 108.2, 0.95, INK, { ...C, max: 2.6 }); T('00', 42.4, 114.1, 2.1, INK, { weight: 800 }); T('R-41152579', 52.1, 112.2, 1.8, INK, { ...C, max: 9.6 }); T('www.bis.gov.in', 52, 114.2, 1.7, INK, { ...C, max: 12 });
    p.line(smooth(rect(21.6, 109.7, 26.8, 114.6), 0.1, 'any'), INK, 0.12); p.ring(24.9, 111.5, 1.4, 'any', INK, 0.5); T('ICT', 24.8, 114, 0.9, INK, C);
    for (const [x, y, a] of [[21.3, 66, -0.8], [58.5, 66.4, -2.35], [17.2, 73.7, 2.35], [58.6, 74.3, 0.8], [17.4, 112.7, -2.35], [58.7, 113.2, -0.8], [18.8, 121.4, 0.8], [55.1, 121, 2.35]]) { p.dot(x, y, 1.2, 'any', '#393a3e'); g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = '#fff'; g.lineWidth = 0.3; g.beginPath(); g.moveTo(-0.65, 0); g.lineTo(0.6, 0); g.moveTo(0.08, -0.5); g.lineTo(0.62, 0); g.lineTo(0.08, 0.5); g.stroke(); g.restore(); }
  });

  // Onderkant: vak van de luidspreker, schermaansluiting en folie
  { const s = smooth([[3.5, 140], [10, 139.9], [30, 139.6], [30, 151], [27.4, 153.4], [13, 153.6], [4.4, 152.9], [3.6, 151.6]], 0.8, 'any'); p.fill(s, '#434449'); p.line(s, 'rgba(18,18,22,.5)', 0.2); p.line(smooth(rect(5, 144.6, 28.6, 150.6), 0.5, 'any'), 'rgba(20,20,24,.35)', 0.14); }
  T('>PC+ABS<', 21, 150.9, 1, 'rgba(20,20,22,.5)'); B(16.1, 148.8, 18.2, 149.9, '#55565b', 0.1); B(23.8, 148.8, 25.7, 149.9, '#55565b', 0.1); B(17.5, 151.9, 21.4, 153, '#0c0c0e', 0.5);
  p.fill(S.film, '#1f2022'); p.line(S.film, 'rgba(120,122,130,.35)', 0.14); T('40', 21.5, 138.9, 1.1, '#d6d7da');
  p.fill(S.panel, '#d08a22'); p.line(S.panel, 'rgba(255,214,140,.7)', 0.12); for (const [x, y] of [[13.8, 139.4], [15.9, 144.5]]) { p.dot(x, y, 0.5, 'any', '#f4dca0'); p.dot(x, y, 0.22, 'any', '#6b4310'); }
  for (let i = 0; i < 3; i++) B(17.2 + i * 0.9, 143.9, 17.8 + i * 0.9, 145.9, i % 2 ? '#e8d2ae' : '#4a3018');
  p.fill(S.glass, '#1b615c'); p.clip(S.glass, () => { B(24.2, 141.6, 27, 143.7, '#0c1720', 0.1); const r = rng(9); g.strokeStyle = 'rgba(225,240,238,.75)'; g.lineWidth = 0.14; for (let i = 0; i < 9; i++) { let x = 19 + r() * 9, y = 140.4 + r() * 6; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 3; k++) g.quadraticCurveTo(x += r() * 2, y += (r() - 0.5) * 2.4, x += r() * 1.8, y += (r() - 0.5) * 1.4); g.stroke(); } B(27.8, 140.4, 29, 146.4, 'rgba(40,130,80,.6)'); });
  for (const s of [S.foilA, S.foilB]) { p.fill(s, p.grad(4, 140, 34, 154, [[0, '#ffffff'], [0.3, '#cfd0d2'], [0.5, '#f7f7f8'], [0.8, '#dadbdd'], [1, '#ffffff']])); p.line(s, 'rgba(255,255,255,.8)', 0.12); }
  { p.fill(smooth(rect(12.9, 153.2, 28, 158.2), 1.4, 'any'), '#2c2d31'); p.fill(S.gasket, '#8a9298'); p.line(S.gasket, 'rgba(230,238,242,.45)', 0.2); p.fill(smooth(rect(14.8, 154.8, 26.3, 156.9), 0.7, 'any'), '#6d757b'); B(15.3, 155.1, 20, 156.6, '#101114', 0.3); B(21.1, 155.1, 25.8, 156.6, '#101114', 0.3); }
  p.fill(smooth(rect(35.6, 139.7, 43, 147), 0.7, 'any'), '#2a2b2e');

  // Laadprint
  p.fill(S.subboard, '#1b4454'); traces(p, S.subboard, 30, 137, 72, 157, 'rgba(70,132,146,.5)', 'rgba(6,34,46,.6)', 130, 41); p.line(S.subboard, 'rgba(120,170,180,.3)', 0.12);
  p.clip(S.subboard, () => { g.fillStyle = p.grad(62, 150, 73, 146, [[0, 'rgba(130,160,160,0)'], [1, 'rgba(130,160,160,.5)']]); g.fillRect(60, 141, 13, 17); g.strokeStyle = 'rgba(120,165,175,.5)'; g.lineWidth = 0.2; g.beginPath(); g.moveTo(42, 146.8); g.lineTo(44, 146.8); g.lineTo(58.6, 146.8); g.lineTo(64.3, 141.4); g.lineTo(64.3, 138.2); g.lineTo(50.6, 138.2); g.stroke(); });
  p.dot(63.6, 146.7, 2.15, 'any', '#232427'); p.ring(63.6, 146.7, 2.15, 'any', 'rgba(150,170,176,.6)', 0.14);
  for (const x of [31.5, 45]) { p.dot(x, 149.8, 1.45, 'any', '#e6e8e8'); p.dot(x, 149.8, 1.2, 'any', '#17181a'); }
  T('94V-0 MDK MB-60 V', 52.9, 148.6, 1.15, GOLD, { weight: 600, max: 11.2 }); T('B  R/N  O', 55.8, 149.7, 0.85, GOLD, { weight: 600 }); T('A57_05D', 38.1, 152.1, 1.15, GOLD, { weight: 600, max: 4.9 }); T('UL', 60.6, 149.6, 1.2, GOLD, { weight: 800 }); p.fill([[58.2, 150], [59.4, 150], [58.8, 149]], GOLD);
  for (const [a, b, c, d] of [[51.1, 138.3, 51.6, 139.5], [51.1, 140.4, 51.6, 142.2], [67.8, 138.6, 68.4, 139.8], [65.9, 143.3, 66.8, 143.6], [46.6, 141.2, 47.2, 141.5]]) B(a, b, c, d, GOLD); p.fill([[50.6, 143.2], [51.8, 142.3], [51.9, 143]], GOLD); p.fill([[67.1, 137.5], [68.2, 137.9], [67.1, 138.2]], GOLD);
  g.strokeStyle = '#e2cd92'; g.lineWidth = 0.4; g.beginPath(); g.moveTo(42.7, 140.2); g.quadraticCurveTo(42.8, 139.4, 43.8, 139.4); g.lineTo(44.8, 139.3); g.stroke();
  for (const [x, y, w, h] of [[32.9, 152, 1, 1.4], [34.1, 150.9, 0.8, 1], [34.1, 152.1, 0.8, 1], [32.8, 155.1, 1, 1.1], [42.4, 150.9, 0.8, 1], [42.4, 152.1, 0.8, 1], [43.7, 152.1, 1, 1.4], [43.7, 155.2, 0.9, 1.4], [49, 153.1, 0.9, 1.5], [59, 153.1, 0.8, 1.5]]) B(x - w / 2, y - h / 2, x + w / 2, y + h / 2, '#d6dcdc', w / 2);
  for (const [x, y] of [[33.1, 148], [33.4, 150.5], [47.9, 149.7], [60.6, 148.2]]) p.dot(x, y, 0.28, 'any', '#f0e6c4');
  p.fill(S.usb, p.grad(0, 153, 0, 156.4, [[0, '#8b8985'], [0.25, '#f1efe9'], [0.7, '#dcdad4'], [1, '#a29f99']])); p.line(S.usb, 'rgba(255,255,255,.8)', 0.18); B(33.6, 153.1, 42.8, 153.4, '#3a3a3a'); T('B', 38.6, 154.7, 1.2, 'rgba(90,88,84,.7)');
  for (const x of [36.3, 37, 39.9, 40.6]) for (const y of [154.2, 154.9, 155.6]) p.dot(x, y, 0.2, 'any', '#7a5a3a'); B(37.8, 155.7, 39, 156.5, '#2b2b2d');
}

/** Tweede laag: alles wat boven op iets anders ligt. */
function paintTop(p) {
  const { g } = p, S = SHAPES, T = (s, x, y, size, col, o) => p.text(s, x, y, size, 'any', col, o), B = (x0, y0, x1, y1, col, r) => p.box(x0, y0, x1, y1, 'any', col, r);
  // Camera voor, met zijn oranje kabel
  p.fill(S.front, '#1b1d20'); p.line(S.front, 'rgba(255,255,255,.2)', 0.2); B(42, 2.8, 42.5, 9.6, '#c9cbcd'); B(39.4, 9.6, 42.5, 10, '#c9cbcd'); for (const [x, y] of [[41.8, 4.7], [35.1, 8.5]]) p.dot(x, y, 0.32, 'any', '#e9e6d8');
  p.fill(S.flexF, p.grad(0, 10, 0, 15, [[0, '#2a1604'], [0.15, '#a56214'], [0.6, '#c57a1c'], [1, '#6b3b08']])); p.clip(S.flexF, () => { g.fillStyle = 'rgba(80,40,6,.45)'; for (let x = 34.7; x < 39.5; x += 0.32) g.fillRect(x, 10, 0.1, 5); B(34.6, 11, 39.5, 11.25, '#e8e6e0'); });
  p.fill(S.plugF, '#b9bcbf'); p.line(S.plugF, 'rgba(255,255,255,.7)', 0.14); T('H', 36, 15.7, 0.8, INK); p.matrix(37, 15.15, 1, 'any', 6, INK, 3); p.matrix(38.1, 15.15, 1, 'any', 6, INK, 13); p.matrix(39.2, 15.15, 1, 'any', 6, INK, 31);
  // Macrocamera
  p.fill(S.flexM, '#c87a1f'); p.clip(S.flexM, () => { B(18.3, 41.4, 20.3, 45, '#e9e2da'); g.fillStyle = INK; T('M05CFR0', 19.3, 43.2, 0.95, INK, { rot: -Math.PI / 2, weight: 600 }); g.strokeStyle = 'rgba(80,40,8,.8)'; g.lineWidth = 0.1; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(20.5, 41.9 + i * 0.62); g.lineTo(21.8, 42.4 + i * 0.62); g.moveTo(21.8, 41.9 + i * 0.62); g.lineTo(20.5, 42.4 + i * 0.62); g.stroke(); } });
  p.fill(S.plugM, p.grad(22, 40, 25, 46, [[0, '#dfe6ec'], [1, '#bcc4cb']])); p.line(S.plugM, 'rgba(255,255,255,.9)', 0.2);
  // Laadkabel
  p.fill(S.charge, p.grad(0, 40, 0, 52, [[0, '#a4653b'], [0.33, '#a86a3a'], [0.4, '#c9791c'], [1, '#d28420']])); p.line(S.charge, 'rgba(255,216,150,.6)', 0.14);
  g.strokeStyle = 'rgba(70,34,6,.7)'; g.lineWidth = 0.13; g.beginPath(); g.moveTo(30.6, 40.4); g.lineTo(31.2, 43.4); g.lineTo(31.3, 48, 0); g.quadraticCurveTo(31.2, 49.6, 29.6, 49.7); g.lineTo(6.8, 49.8); g.moveTo(31.7, 40.4); g.lineTo(31.2, 43.4); g.stroke();
  T('P+(8,11,7)', 26, 48.8, 0.95, '#f6ead8'); T('P-(10,12,9)', 25.8, 50.8, 0.95, '#f6ead8'); T('R5104-X03A', 14.4, 50.9, 0.95, 'rgba(246,234,216,.75)'); p.line([[31.5, 48.8], [32.5, 49.4], [31.5, 49.9]], '#f6ead8', 0.12); for (const y of [49, 50.8]) B(7.6, y - 0.5, 7.9, y + 0.5, '#f6ead8');
  p.clip(S.charge, () => { g.fillStyle = p.grad(8, 48, 16, 52, [[0, 'rgba(255,255,255,0)'], [0.4, 'rgba(255,250,240,.55)'], [0.55, 'rgba(255,250,240,.05)'], [1, 'rgba(255,255,255,0)']]); g.fillRect(8, 48, 9, 4); });
  p.fill(S.spring, '#b5793a'); p.line(S.spring, '#e9bd84', 0.16);
  // Trilmotor
  p.fill(S.motor, p.grad(36, 140, 40, 146, [[0, '#efe9de'], [1, '#dcd4c7']])); p.line(S.motor, 'rgba(255,255,255,.9)', 0.24); p.matrix(37.1, 142.3, 2, 'any', 14, INK, 71);
  p.fill(S.flexV, '#9c6a50'); p.clip(S.flexV, () => { g.fillStyle = 'rgba(240,215,195,.55)'; T('A57901', 41.7, 141.8, 0.75, 'rgba(250,232,215,.8)'); T('2351F', 41.7, 142.7, 0.75, 'rgba(250,232,215,.8)'); });
  p.fill(S.plugV, p.grad(43, 140, 46, 144, [[0, '#dcd7d0'], [1, '#bdb8b1']])); p.line(S.plugV, 'rgba(255,255,255,.7)', 0.18); T('A57', 44.7, 142.2, 1.1, 'rgba(110,106,100,.5)', { rot: Math.PI / 2 });
  p.fill(S.clip, '#eef0f1'); p.line(S.clip, 'rgba(150,154,158,.8)', 0.16);
}

/* ---------- Opbouwen ---------- */

export function buildInsideA57({ kind, lenses, W, H, T, group, inside, tray }) {
  setZones(ZONE); SHAPES ??= makeShapes();
  const S = SHAPES, floor = -T / 2 + 1.45, board = 0.2, sub = 0.1;
  const art = atlases(kind, W, H, (p) => { paintBase(p); paintSockets(p, SOCKETS); }, paintTop);
  const { M, piece, tube, chips, parts, screws } = bench({ W, H, group, inside, ...art, level: (z) => (z === 'top' ? board : sub) });
  tray(M.tray, floor);

  piece(S.board, floor, board, M.print); piece(S.can, board, board + 1.2, M.metal, 0.35); piece(S.can2, board, board + 1.1, M.metal, 0.35);
  piece(S.battery, floor, 1.75, M.cell, 0.55); piece(S.subboard, floor, sub, M.print);
  piece(S.panel, floor, floor + 0.16, M.print, 0.03); piece(S.glass, floor, floor + 0.1, M.cell, 0.03); piece(S.usb, floor, 1.5, M.metal, 0.5); piece(S.gasket, floor, 0.9, M.print, 0.35); piece(S.clip, floor, 1.6, M.white, 0.15);
  for (const [x0, y0, x1, y1, z] of SOCKETS) { const low = x0 < 20 ? floor + 0.16 : z === 'top' ? board : sub; piece(plateOf(x0, y0, x1, y1, z, 0.12), low, low + 0.55, M.print, 0.06); }
  for (const [x0, y0, x1, y1] of KEYS) piece(plateOf(x0, y0, x1, y1, 'any', 0.12), floor, 0.6, M.metal, 0.1);

  // Camera's: huis en lensbuis
  const [wide, main, macro] = lenses;
  const shell = inside({ color: '#4b4e57', metalness: 0.35, roughness: 0.42 });
  tube(14.6, 14.6, 4.95, floor, 2.2 - floor, 0.1, shell); tube(wide.x - 0.1, wide.y - 0.25, 4, 1.8, 0.9, 3.1);
  piece(S.main, floor, 2.3, M.metal, 0.3); tube(main.x - 0.2, main.y, 5.2, 1.6, 1.05, 4.5);
  piece(plateOf(11.2, 39.6, 17.8, 46.4, 'any', 0.5), floor, 1.2, M.barrel, 0.2); tube(macro.x - 0.2, macro.y - 0.35, 3.3, 1, 1.1, 2.4, shell);
  piece(S.flexM, 0.7, 0.85, M.flex, 0.03); piece(S.plugM, board, 1.2, M.white, 0.12);
  piece(S.front, floor, 1.9, M.cap, 0.2); piece(S.flexF, 0.9, 1.05, M.flex, 0.03); piece(S.plugF, board, 1.1, M.steel, 0.15);

  piece(S.charge, 1.1, 1.28, M.flex, 0.04); piece(S.spring, floor, 0.8, M.steel, 0.1);
  piece(S.motor, floor, 1.4, M.white, 0.3); piece(S.flexV, 0.9, 1.05, M.flex, 0.03); piece(S.plugV, sub, 1, M.white, 0.1);
  chips(CHIPS); chips(SPRINGS.flatMap(([x, y]) => [[x - 1.3, y - 0.1, x + 1.3, y + 0.8, 'top', TIN, 0.5], [x - 0.6, y - 0.6, x + 0.6, y + 0.5, 'top', TIN, 1.1]]));
  chips([[62.3, 7.2, 64.1, 9, 'top', '#e4e2dc', 0.6], [62.8, 7.7, 63.6, 8.5, 'top', '#141518', 0.65], [30.2, 21.4, 31.2, 22.5, 'top', '#f3dc3a', 0.74]]);
  parts(FIELDS); screws(SCREWS);
}
