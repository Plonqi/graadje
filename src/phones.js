/*
 * Alle toestellen. Maten in millimeters, gezien vanaf de ACHTERKANT:
 * x telt vanaf de linkerrand, y vanaf de bovenrand.
 *
 *  size    breedte, hoogte, dikte
 *  r       hoekstraal van de behuizing
 *  n       vorm van de hoek (2 = cirkel, hoger = vloeiender, zoals bij Apple)
 *  edge    afronding van het frame
 *  islands verhoogde camera-eilanden   { x, y, w, h, r, up, mat }
 *  lenses  [x, y, straal, hoogte van het vlak eronder]
 *  buttons knoppen, gezien vanaf de VOORKANT (zoals je de telefoon vasthoudt)
 *  codes   Build.MODEL begint met een van deze codes
 */

import { zPhones } from './phones-z.js';
import { applePhones } from './phones-apple.js';

const lens = (x, y, r, up = 0, ring = 'metal') => ({ x, y, r, up, ring });
const dot = (x, y, r, kind = 'flash', up = 0) => ({ x, y, r, kind, up });
const c = (name, back, frame, extra = {}) => ({ name, back, frame, ...extra });

const base = {
  n: 2.3, edge: 0.7, bezel: 1.6, finish: 'matte', layout: 'left', wireless: true,
  hole: { kind: 'punch', r: 1.8, y: 4.6 }, islands: [], lenses: [], dots: [],
  buttons: [{ side: 'right', y: 0.255, len: 20 }, { side: 'right', y: 0.375, len: 11 }],
};

const samsungLogo = { icon: 'samsung', w: 19, y: 0.86 };

/* ---------- Samsung ---------- */
// Nagemeten op persfoto's en demontagefoto's; zie README
const s25 = {
  ...base, brand: 'Samsung', size: [70.5, 146.9, 7.2], r: 9, n: 2, edge: 0.6, edgeB: 0.95, seam: 0.17, bezel: 2.2,
  logo: { icon: 'samsung', w: 24, y: 0.7895, mirror: true }, marks: true, wall: 's25', inside: 's25',
  lenses: [['wide', 12.45], ['main', 28.55], ['tele', 44.6]].map(([eye, y]) => ({ ...lens(12.55, y, 7.28, 0, 'float'), eye })),
  dots: [dot(26.7, 20.6, 2.25)], hole: { kind: 'punch', r: 1.75, y: 5.7 },
  buttons: [{ side: 'right', y: 0.25, len: 20.3, w: 2.54, z: -0.25 }, { side: 'right', y: 0.4203, len: 11.3, w: 2.54, z: -0.25 }],
  antennas: { left: [12.6, 134.3], right: [12.6, 134.3], top: [44.4], bottom: [10, 60.6] },
  ports: { bottom: [['slot', 13.4, 24], ['usb', 35.25], ['hole', 42], ['sim', 44.7, 59.2]], top: [20, 23.1] },
};
const s25p = {
  ...s25, size: [75.8, 158.4, 7.3], inside: 's25plus', logo: { icon: 'samsung', w: 23.7, y: 0.804, mirror: true },
  lenses: [['wide', 13.1], ['main', 30], ['tele', 47]].map(([eye, y]) => ({ ...lens(13.05, y, 7.65, 0, 'float'), eye })),
  dots: [dot(27.8, 21.4, 2.25)],
  buttons: [{ side: 'right', y: 0.2424, len: 20.2, w: 2.54, z: -0.25 }, { side: 'right', y: 0.3997, len: 11.2, w: 2.54, z: -0.25 }],
  antennas: { left: [12.9, 145.3], right: [12.9, 145.3], top: [47], bottom: [12.7, 63.1] },
  ports: { bottom: [['slot', 16, 26.6], ['usb', 37.9], ['hole', 44.7], ['sim', 47.4, 61.9]], top: [21.6, 24.7] },
};
const eyes = (x, r, up, ring, ...ys) => ys.map((y, i) => ({ ...lens(x, y, r, up, ring), eye: ['wide', 'main', 'tele'][i] }));
const keys = (vol, len1, power, len2) => [{ side: 'right', y: vol, len: len1, w: 2.5, z: -0.2 }, { side: 'right', y: power, len: len2, w: 2.5, z: -0.2 }];
// Nagemeten op Samsungs eigen productfoto's (ruim 10 beeldpunten per mm) en reviewfoto's; zie README.
// Het eiland is een pil die overal even ver om de drie lenzen heen loopt: rand = afstand van lens tot rand.
const pill = (x, ys, half, up, more) => [{ x, y: (ys[0] + ys[2]) / 2, w: half * 2, h: ys[2] - ys[0] + half * 2, r: half, up, mat: 'body', ...more }];
const rims = (x, r, up, ys) => ys.map((y, i) => ({ ...lens(x, y, r, up, 'rim'), eye: ['wide26', 'main26', 'tele26'][i] }));
const s26 = {
  ...base, brand: 'Samsung', size: [71.7, 149.6, 7.2], r: 7.7, n: 2, edge: 0.56, edgeB: 0.9, seam: 0.17, bezel: 2.5, wall: 's26', marks: 12.2,
  logo: { icon: 'samsung', w: 23.7, y: 0.7941, quiet: true }, hole: { kind: 'punch', r: 1.9, y: 6.35 },
  islands: pill(13.79, [13.81, 29.86, 45.92], 10, 1.9, { step: 0.55 }), lenses: rims(13.78, 7.5, 1.9, [13.81, 29.86, 45.92]), dots: [dot(29.3, 21.86, 2.14)],
  inside: 's26', buttons: keys(0.2394, 20, 0.4145, 13.4), antennas: { left: [14], right: [14, 135.8], top: [45.5], bottom: [10.4, 61.2] },
  ports: { bottom: [['slot', 13.5, 24], ['usb', 35.85], ['hole', 42.8], ['sim', 45.6, 60.2]], top: [20.4, 23.5] },
};
const s26p = {
  ...s26, inside: 's26plus', size: [75.8, 158.4, 7.3], r: 7.85, bezel: 2.55, logo: { ...s26.logo, y: 0.8047 },
  islands: pill(13.4, [13.48, 29.7, 45.95], 10, 1.9, { step: 0.55 }), lenses: rims(13.4, 7.5, 1.9, [13.48, 29.7, 45.95]), dots: [dot(28.92, 21.62, 2.14)],
  buttons: keys(0.2271, 20, 0.3923, 13.4), antennas: { left: [12.95], right: [12.95, 145.6], top: [47.5], bottom: [12.6, 63.05] },
  ports: { bottom: [['slot', 16, 26.6], ['usb', 37.9], ['hole', 44.8], ['sim', 47.6, 62.1]], top: [21.6, 24.7] },
};
const s26u = {
  ...s26, inside: 's26ultra', size: [78.1, 163.6, 7.9], r: 7.9, bezel: 2.5, logo: { ...s26.logo, w: 23.3, y: 0.8123 }, hole: { kind: 'punch', r: 2, y: 6.44 },
  islands: pill(14.82, [14.86, 33.04, 51.21], 10.5, 2, { step: 0.55 }),
  lenses: [...rims(14.82, 8.4, 2, [14.86, 33.04, 51.21]).map((l, i) => (i === 2 ? { ...l, eye: 'peri26' } : l)), { ...lens(32.82, 33.06, 4.68, 0, 'rim'), eye: 'aux26' }, { ...lens(32.82, 14.88, 4.68, 0, 'rim'), eye: 'laser' }], dots: [dot(32.82, 23.99, 1.95)],
  buttons: keys(0.2506, 20, 0.4102, 13.3), antennas: { left: [15, 148.76], right: [15], top: [51], bottom: [13.05, 64.95] },
  ports: { bottom: [['simL', 15.2, 29.7], ['hole', 32.2], ['usb', 39.05], ['slot', 51.6, 62.2], ['pen', 69.4, 75.4]], top: [20.7, 23.6] },
};
const s26fe = {
  ...s26, inside: 's26fe', size: [76.9, 161.6, 7.4], r: 9.5, edge: 0.45, edgeB: 0.75, seam: 0.25, bezel: 2.4, chin: 1, finish: 'gloss', logo: { ...s26.logo, w: 23.8, y: 0.8096 }, hole: { kind: 'punch', r: 1.85, y: 6.11 },
  islands: pill(13.21, [13.23, 30.07, 46.89], 10.1, 1.7, { soft: 1.05 }), lenses: rims(13.21, 7.65, 1.7, [13.23, 30.07, 46.89]).map((l) => ({ ...l, tint: true })), dots: [dot(29.16, 21.7, 1.9)],
  buttons: keys(0.236, 20, 0.3982, 13.4), antennas: { left: [14], right: [14, 147.6], top: [47.8], bottom: [12.9, 64] },
  ports: { bottom: [['slot', 17.6, 28.2], ['usb', 38.45], ['hole', 45.4], ['sim', 48.2, 62.7]], top: [23.7, 26.6] },
};
// S24- en S23-serie: nagemeten op Samsungs eigen productfoto's (bijna 7 beeldpunten per mm) en demontagefoto's; zie README
const rings = (x, r, eyes, ys, more) => ys.map((y, i) => ({ ...lens(x, y, r, 0, 'rim'), eye: eyes[i], tall: 1.5, wide: 0.055, cone: 0.075, ...more }));
const EYES = ['wide26', 'main26', 'tele26'], EYESU = ['wide25u', 'main25u', 'peri25u'];
const s24 = {
  ...s25, size: [70.6, 147, 7.6], r: 9.6, edge: 0.9, edgeB: 1.2, seam: 0.12, wall: 's24', inside: 's24', logo: { icon: 'samsung', w: 23.8, y: 0.7915 },
  lenses: rings(12.65, 6.75, EYES, [12.65, 28.65, 44.7]), dots: [dot(26.35, 20.7, 2.15)], hole: { kind: 'punch', r: 1.7, y: 5.8 },
  buttons: keys(0.2495, 19.8, 0.42, 10.8), antennas: { left: [12.7, 134.3], right: [12.7, 134.3], top: [44.4], bottom: [12.5, 60.9] },
};
const s24p = {
  ...s24, size: [75.9, 158.5, 7.7], inside: 's24plus', logo: { icon: 'samsung', w: 23.7, y: 0.804 }, dots: [dot(26.8, 21.6, 2.15)], antennas: s25p.antennas, ports: s25p.ports,
  lenses: rings(13, 7.25, EYES, [13, 30.2, 47.3]), buttons: keys(0.2424, 20.2, 0.3997, 11.2),
};
const s23 = {
  ...s24, size: [70.9, 146.3, 7.6], r: 10.4, edge: 1.7, edgeB: 1.5, polish: true, bezel: 2.6, wall: 's23', inside: 's23', logo: { icon: 'samsung', w: 23.8, y: 0.797 },
  lenses: rings(12.8, 6.7, EYES, [12.93, 29, 45.05], { cone: 0.13 }), dots: [dot(26.8, 12.86, 1.95)],
};
const s25u = {
  ...base, brand: 'Samsung', size: [77.6, 162.8, 8.2], r: 7.2, n: 2, bezel: 2, edge: 0.6, edgeB: 0.95,
  logo: { icon: 'samsung', w: 23.6, y: 0.8097, mirror: true }, hole: { kind: 'punch', r: 1.7, y: 6 },
  lenses: [...eyes(14.2, 8.2, 0, 'float', 14.3, 32.6, 50.8), { ...lens(30.9, 32.4, 4.9, 1.1, 'black'), eye: 'tele' }],
  dots: [dot(30.9, 14.3, 4.9, 'sensor', 1.1), dot(30.9, 23.4, 1.65)],
  buttons: keys(0.256, 20.6, 0.4145, 11.3), antennas: { left: [14.2, 148.5], right: [14.2, 148.5], top: [48], bottom: [12.3, 64] },
};
const s24u = {
  ...s25u, size: [79, 162.3, 8.6], r: 2.2, edge: 1.3, edgeB: 1.4, seam: 0.2, bezel: 3.2, wall: 's24u', inside: 's24ultra', marks: true,
  logo: { icon: 'samsung', w: 23.8, y: 0.809 }, hole: { kind: 'punch', r: 1.7, y: 6.2 },
  lenses: [...rings(14.75, 7.75, EYESU, [13.9, 32, 50.15]), ...rings(31.45, 4.7, ['laser', 'tele25u'], [13.86, 32.05], { cone: 0, wide: 0.08, tall: 1.1 })],
  dots: [dot(31.45, 22.9, 1.95)],
  buttons: keys(0.255, 20.3, 0.413, 10.8), antennas: { left: [13.9, 148.5], right: [13.9, 148.5], top: [48], bottom: [13.8, 62] },
  ports: { bottom: [['simL', 15.2, 29.7], ['hole', 32.2], ['usb', 39.5], ['slot', 51.6, 62.2], ['pen', 70, 76]], top: [22.9, 25.7] },
};
const s23u = {
  ...s24u, size: [78.1, 163.4, 8.9], r: 2.4, edge: 2.4, edgeB: 2.2, polish: true, bezel: 3, wall: 's23', inside: 's23ultra', logo: { icon: 'samsung', w: 23.9, y: 0.803 },
  lenses: [...rings(14.45, 7.65, EYESU, [13, 31.05, 49]), ...rings(31.2, 4.75, ['laser', 'tele25u'], [12.86, 31.14], { cone: 0, wide: 0.08, tall: 1.1, black: true })], dots: [dot(31.2, 22, 1.75)],
};
const a5 = {
  ...base, brand: 'Samsung', logo: samsungLogo, wireless: false, bezel: 2.2, r: 10, finish: 'gloss',
  keyIsland: true,
};

// Nagemeten op persfoto's, reviewfoto's en demontagefoto's; zie README
const a57 = {
  ...a5, size: [76.8, 161.5, 6.9], r: 10, n: 2, edge: 0.55, edgeB: 0.8, seam: 0.2, bezel: 2.6, inside: 'a57', wall: 'a57', marks: true,
  logo: { icon: 'samsung', w: 23.7, y: 0.808, tint: 0.84 },
  islands: [{ x: 14.83, y: 29.05, w: 20.75, h: 49.3, r: 10.37, up: 1.6, mat: 'tint', inner: 2.9 }],
  lenses: [['wide', 14.9], ['main', 29.1], ['tele', 43.3]].map(([eye, y]) => ({ ...lens(14.75, y, 6.58, 1.6, 'black'), eye })),
  dots: [dot(30.76, 21.96, 2.1)], hole: { kind: 'punch', r: 1.85, y: 6.1 },
  keyIsland: { y: 47.05, len: 52.3, w: 5.4, up: 0.5 },
  buttons: [{ side: 'right', y: 0.2211, len: 20.6, w: 2.75 }, { side: 'right', y: 0.3833, len: 13.8, w: 2.75 }],
  antennas: { left: [12.9], right: [12.9, 148.4], top: [50], bottom: [12.8, 63.7] },
  ports: { bottom: [['slot', 13.8, 25], ['usb', 38.4], ['hole', 46.4], ['sim', 48.1, 62.8]], top: [17.6, 21.4] },
};

// Nagemeten op Samsungs eigen productfoto's; het binnenwerk komt uit Samsungs reparatiehandleidingen. Zie README
const EYES5 = ['wide26', 'main26', 'macro'];
const a56 = {
  ...a57, size: [77.5, 162.2, 7.4], r: 10.2, bezel: 3, chin: 1.25, wall: 'a56', inside: 'a56', logo: { icon: 'samsung', w: 23.9, y: 0.809 }, hole: { kind: 'punch', r: 2, y: 7 },
  islands: [{ x: 14.65, y: 29, w: 17.4, h: 45.8, r: 8.7, up: 1.3, mat: 'black', soft: 0.5 }], lenses: rings(14.55, 6.75, EYES5, [14.75, 28.95, 43.2], { up: 1.3, tall: 0.75, wide: 0.03, cone: 0.185, black: true }), dots: [dot(29.8, 21.85, 2)],
  keyIsland: { y: 48.2, len: 52.6, w: 5.6, up: 0.4 }, buttons: [{ side: 'right', y: 0.234, len: 20.9, w: 2.9 }, { side: 'right', y: 0.391, len: 11, w: 2.9 }],
  antennas: { left: [13], right: [13, 149], top: [50], bottom: [12.8, 63.7] }, ports: { bottom: [['slot', 13.8, 25], ['usb', 38.75], ['hole', 46.4], ['sim', 48.6, 63.2]], top: [17.6, 21.4] },
};
const a55 = {
  ...a56, size: [77.4, 161.1, 8.2], r: 10.9, edge: 0.7, edgeB: 0.9, bezel: 3.2, wall: 'a55', inside: 'a55', logo: { icon: 'samsung', w: 24.2, y: 0.8 }, hole: { kind: 'punch', r: 2, y: 7.3 },
  islands: [], lenses: rings(13, 7.05, EYES5, [13.15, 29.85, 46.55], { tall: 1.3, wide: 0.08, cone: 0.07, black: true, inlay: true }), dots: [dot(26, 21.5, 2)],
  keyIsland: { y: 47.7, len: 52, w: 6.2, up: 0.4 }, buttons: [{ side: 'right', y: 0.2368, len: 19.9, w: 3 }, { side: 'right', y: 0.3864, len: 10, w: 3 }],
  antennas: { left: [13.1], right: [13.1, 148], top: [48.6], bottom: [12.8, 63.7] }, ports: { bottom: [['slot', 13.8, 25], ['usb', 38.7], ['hole', 46.4], ['sim', 48.6, 63.2]], top: [17.6, 21.4] },
};
const a16 = {
  ...a55, size: [77.9, 164.4, 7.9], r: 11, edge: 1.1, edgeB: 1.3, seam: 0.1, bezel: 3.4, chin: 3.5, wall: 'a16', inside: 'a16', logo: { icon: 'samsung', w: 23.7, y: 0.803 }, hole: { kind: 'drop', r: 3.35, y: 6.25, flare: 2 },
  lenses: rings(13.2, 6.85, EYES5, [13.25, 29.2, 45.15], { tall: 1.3, wide: 0.075, cone: 0.14, black: true }), dots: [dot(26.1, 21.25, 2.05)],
  keyIsland: { y: 48.4, len: 55, w: 5.8, up: 0.4 }, buttons: [{ side: 'right', y: 0.2266, len: 20.7, w: 2.9 }, { side: 'right', y: 0.3832, len: 14.3, w: 2.9, flush: true }],
  antennas: { left: [], right: [], top: [], bottom: [] }, ports: { bottom: [['slot', 14, 25], ['usb', 38.95], ['hole', 46.6]], top: [54] },
};

/* ---------- Google ---------- */
/*
 * Pixel 8-, 9- en 10-serie: nagemeten op Googles eigen productfoto's en handleidingen; zie README.
 *  visor  body: metalen balk die op de achterkant ligt { x0, y0, x1, y1, rx } met hoogte up;
 *               met band: true loopt hij over de hele breedte door in het frame (Pixel 8)
 *         panes: ruitjes van zwart glas, met daaronder de lenzen: [soort, x, y, straal van het huis, straal van het glas]
 *  fold   dichtgeklapt vouwtoestel: twee platen met een kier, scharnier aan één kant
 */
const googleG = (w, y, x) => ({ own: true, w, y, x });
const sides = (power, len1, volume, len2, more) => [{ side: 'right', y: power, len: len1, w: 3.45, ...more }, { side: 'right', y: volume, len: len2, w: 3.45, ...more }];
/** De lenzen onder het glas, ook gebruikt om een onderdeel aan te wijzen. */
const under = (visor) => ({ visor, lenses: visor.panes.flatMap((q) => q.eyes).filter(([kind]) => /wide|main|tele|peri/.test(kind)).map(([, x, y, r]) => lens(x, y, r, 0, 'pane')) });
const pix10 = {
  ...base, brand: 'Google', size: [72, 152.8, 8.6], r: 12.3, n: 2.12, edge: 1.15, edgeB: 1.15, seam: 0.1, bezel: 3.2, finish: 'gloss', layout: 'bar', wall: 'pixel10',
  logo: googleG(13.6, 0.5), hole: { kind: 'punch', r: 2.35, y: 8.2 }, buttons: sides(0.3184, 11.9, 0.4722, 21.1),
  ...under({
    body: { x0: 3.6, y0: 14, x1: 68.5, y1: 36.7, rx: 12.6, up: 3.5 },
    panes: [{ x0: 4.4, y0: 14.8, x1: 52.3, y1: 35.9, rx: 11.8, eyes: [['wide', 15, 25.35, 3.1, 1.35], ['spot', 24, 25.2, 0.5], ['main', 33.4, 25.4, 4, 2.7], ['tele', 45.4, 25.4, 2.8, 2.2]] }],
  }),
  dots: [dot(59.9, 25.4, 3.05, 'flash', 3.5)],
  antennas: { left: [25.3, 136.8], right: [25.3, 136.8], top: [36], bottom: [27.4], half: 0.66 },
  ports: { bottom: [['slot', 13.8, 23.2], ['usb', 36], ['slot', 48.8, 58.2]], top: [14.2, ['sim', 45.5, 64.5]] },
};
const pix10pro = {
  ...pix10, r: 12.5, n: 2.2, polish: true, finish: 'matte', bezel: 3.1, logo: googleG(13.6, 0.5),
  ...under({
    body: { x0: 3.8, y0: 14, x1: 68.2, y1: 36.5, rx: 12.6, up: 3.5 },
    panes: [{ x0: 4.5, y0: 14.65, x1: 52.2, y1: 35.9, rx: 11.9, shine: true, eyes: [['wide', 13.6, 25.2, 3.6, 1.8], ['main', 29.2, 25.2, 5.2, 2.9], ['peri', 41.9, 25.3, 3.6, 2.35], ['spot', 48.8, 25.3, 0.4]] }],
  }),
  dots: [dot(58.4, 20.75, 3, 'flash', 3.5), dot(58.4, 29.8, 3.1, 'temp', 3.5)],
};
const pix10xl = {
  ...pix10pro, size: [76.6, 162.8, 8.5], r: 12.3, n: 2.14, bezel: 2.8, logo: googleG(14.2, 0.5), hole: { kind: 'punch', r: 2.35, y: 8 }, buttons: sides(0.3087, 11.9, 0.453, 20.9),
  ...under({
    body: { x0: 3.6, y0: 14, x1: 73, y1: 37, rx: 13, up: 3.5 },
    panes: [{ x0: 4.35, y0: 14.65, x1: 57, y1: 36.3, rx: 12.2, shine: true, eyes: [['wide', 14.2, 25.5, 3.7, 1.8], ['spot', 20.6, 31.9, 0.35], ['main', 29.8, 25.5, 5, 2.9], ['peri', 42.3, 25.5, 3.6, 2.35], ['spot', 51.5, 25.6, 0.5]] }],
  }),
  dots: [dot(63.2, 20.9, 3.05, 'flash', 3.5), dot(63.2, 30.15, 3.1, 'temp', 3.5)],
  antennas: { left: [25.5, 146.8], right: [25.5, 146.8], top: [38.3], bottom: [29.7], half: 0.66 },
  ports: { bottom: [['slot', 16.1, 25.5], ['usb', 38.3], ['slot', 51.1, 60.5]], top: [15.4, ['sim', 49, 68]] },
};
const pix10a = {
  ...pix10, size: [73, 153.9, 9], r: 12.7, n: 2.12, edge: 1.2, edgeB: 1.2, finish: 'matte', bezel: 3.95, logo: googleG(13.5, 0.499),
  hole: { kind: 'punch', r: 2.4, y: 9.1 }, buttons: sides(0.3203, 11.4, 0.4734, 20.9),
  ...under({ panes: [{ x0: 7.4, y0: 11.8, x1: 37.9, y1: 31.2, rx: 10.4, eyes: [['wide', 16, 21.5, 3.1, 1.3], ['main', 29.1, 21.45, 3.3, 2.5]] }] }),
  dots: [dot(46.1, 21.5, 2.95, 'flash', 0)],
  antennas: { left: [21.4, 133.5], right: [21.4, 133.5], top: [36.5], bottom: [26.9], half: 0.66 },
  ports: { bottom: [['slot', 16.4, 25.7], ['usb', 36.5], ['slot', 47.3, 56.6]], top: [22], right: [['sim', 36.4, 51.3]] },
};
const pix10fold = {
  ...pix10, size: [76.3, 155.2, 10.8], r: 12.6, n: 2.12, edge: 1.1, edgeB: 1.1, finish: 'matte', bezel: 2.7, logo: googleG(13.7, 0.5105, 0.49),
  fold: { x1: 74.8, r: [3.2, 12.6, 12.6, 3.2], glass: { x0: 1.25, y0: 1.25, x1: 73.35, y1: 153.95, r: 10.6 }, gap: 0.45 },
  hole: { kind: 'punch', r: 2.3, y: 8.6 }, buttons: sides(0.34, 14.4, 0.518, 20.1, { w: 2.5, z: 2.7 }),
  ...under({
    body: { x0: 4.5, y0: 4.4, x1: 52, y1: 39.4, rx: 11, ry: 10.4, up: 3 },
    panes: [
      { x0: 7, y0: 6.7, x1: 37.5, y1: 21.15, rx: 8, shine: true, eyes: [['spot', 14.7, 13.9, 0.4], ['main', 30.1, 14, 3.3, 2.2]] },
      { x0: 7, y0: 22.45, x1: 37.5, y1: 36.9, rx: 8, shine: true, eyes: [['wide', 15.6, 29.6, 2.9, 1.5], ['peri', 30.3, 29.6, 2.8, 1.7]] },
    ],
  }),
  dots: [dot(44.8, 14, 2.95, 'flash', 3), dot(44.7, 29.7, 0.6, 'hole', 3)],
  antennas: { left: [40.9, 114.2], right: [], top: [18.9, 62.8], bottom: [18.9, 62.8], half: 0.55 },
  ports: { z: 2.75, bottom: [['hole', 28.2], ['usb', 37.6], ['slot', 47.4, 57.4]], top: [24.4] },
};
const PRO10 = [
  c('Moonstone', '#80879a', '#c6cad9', { top: '#8f95a8', bar: '#a9afc0', logo: ['#c3c8d5', '#373b4a'], wall: 'moonstone' }), c('Jade', '#d3e2c3', '#d9ccb4', { bar: '#dacfbd', logo: ['#fdfbee', '#8f8a7a'], wall: 'jade' }),
  c('Porcelain', '#f1ebe3', '#e9dccb', { bar: '#e6d9ca', logo: ['#fffefa', '#9f968b'], wall: 'porcelain' }), c('Obsidian', '#383c3d', '#8f9596', { top: '#424748', bar: '#686d6d', logo: ['#8a9090', '#101113'], wall: 'obsidian' }),
];

/* Pixel 9-serie: dezelfde behuizing als de 10, met een iets lagere balk. */
const pix9xl = {
  ...pix10xl, wall: 'pixel9', hole: { kind: 'punch', r: 2.35, y: 8.2 }, logo: googleG(12.9, 0.497), buttons: sides(0.308, 12.2, 0.4602, 22.4),
  ...under({
    body: { x0: 3, y0: 13, x1: 73.1, y1: 34.8, rx: 12.2, up: 3.4 },
    panes: [{ x0: 4.1, y0: 14.1, x1: 57.4, y1: 33.7, rx: 11.2, shine: true, eyes: [['wide', 13.1, 23.9, 3.1, 1.8], ['main', 29.2, 23.9, 5.4, 3.3], ['peri', 42.4, 23.9, 3.4, 2.7], ['spot', 51.6, 24, 0.45]] }],
  }),
  dots: [dot(63.6, 19.4, 2.85, 'flash', 3.4), dot(63.6, 28.3, 2.85, 'temp', 3.4)],
  antennas: { left: [24.7, 147.8], right: [24.7, 147.8], top: [38.1], bottom: [29.9], half: 0.6 },
};
const pix9pro = {
  ...pix10pro, wall: 'pixel9', hole: { kind: 'punch', r: 2.35, y: 8.2 }, logo: googleG(12.3, 0.502), buttons: sides(0.3148, 12.2, 0.4754, 22.4),
  ...under({
    body: { x0: 3.1, y0: 13.3, x1: 68.9, y1: 35.1, rx: 12.2, up: 3.4 },
    panes: [{ x0: 4.2, y0: 14.4, x1: 54.3, y1: 34, rx: 11.2, shine: true, eyes: [['wide', 13, 24.2, 3.1, 1.8], ['spot', 19.7, 18.9, 0.3], ['main', 29.2, 24.2, 5, 3], ['peri', 42.2, 24.2, 3.3, 2.6], ['spot', 49.9, 24.4, 0.45]] }],
  }),
  dots: [dot(59.8, 19.9, 2.8, 'flash', 3.4), dot(59.8, 28.6, 2.8, 'temp', 3.4)],
  antennas: { left: [24.4, 137.6], right: [24.4, 137.6], top: [35.8], bottom: [27.3], half: 0.6 },
};
const pix9 = {
  ...pix10, size: [72, 152.8, 8.5], finish: 'gloss', wall: 'pixel9', hole: { kind: 'punch', r: 2.35, y: 8.4 }, logo: googleG(12.3, 0.498), buttons: sides(0.315, 12, 0.476, 22.4),
  ...under({
    body: { x0: 3.2, y0: 13.4, x1: 68.7, y1: 34.9, rx: 12, up: 3.4 },
    panes: [{ x0: 4.4, y0: 14.5, x1: 45, y1: 33.8, rx: 11.1, eyes: [['wide', 13, 24.2, 3.2, 1.8], ['main', 29.2, 24.2, 5, 2.9], ['spot', 40.4, 24.4, 0.45]] }],
  }),
  dots: [dot(57.6, 24.1, 2.75, 'flash', 3.4)],
  antennas: { left: [24.4, 137.2], right: [24.4, 137.2], top: [35.9], bottom: [27.3], half: 0.6 },
};
const pix9a = {
  ...pix10a, size: [73.3, 154.7, 8.9], r: 12.4, wall: 'pixel9', bezel: 4.2, hole: { kind: 'punch', r: 2.4, y: 9.8 }, logo: googleG(12.1, 0.499), buttons: sides(0.3203, 11.8, 0.4734, 22),
  ...under({ panes: [{ x0: 7.3, y0: 15, x1: 38.5, y1: 32.7, rx: 9.6, eyes: [['wide', 16.5, 23.9, 3, 1.4], ['main', 29.8, 23.9, 3.4, 2.1]] }] }),
  dots: [dot(46.5, 23.8, 2.85, 'flash', 0)],
  antennas: { left: [23.6, 134.4], right: [23.6, 134.4], top: [36.7], bottom: [26.9], half: 0.6 },
};
/* Pixel 8-serie: ronde zijkanten en een metalen band van zijkant tot zijkant. */
const pix8pro = {
  ...pix10pro, front: true, size: [76.5, 162.6, 8.8], r: 9.6, n: 2.1, edge: 1.5, edgeB: 1.1, seam: 0.04, bezel: 2.6, wall: 'pixel9', hole: { kind: 'punch', r: 2.2, y: 7.3 }, logo: googleG(12.4, 0.498), buttons: sides(0.327, 11, 0.462, 21.6),
  ...under({
    body: { band: true, x0: 0, y0: 16, x1: 76.5, y1: 37.4, rx: 1, up: 2.4 },
    panes: [{ x0: 7.7, y0: 18.1, x1: 55.7, y1: 35, rx: 8.45, shine: true, eyes: [['wide', 15.6, 26.6, 4, 1.9], ['spot', 22.9, 27.7, 0.5], ['main', 32.2, 26.6, 5, 2.6], ['peri', 47.2, 26.6, 3.2, 2.7], ['spot', 53, 26.6, 0.4]] }],
  }),
  dots: [dot(65, 22, 3.4, 'flash', 2.4), dot(65, 31.4, 3.4, 'temp', 2.4)],
  antennas: { left: [13.8, 146.6], right: [13.8, 146.6], top: [38.2], bottom: [29.9], half: 0.6 },
};
const pix8 = {
  ...pix8pro, front: true, size: [70.8, 150.5, 8.9], r: 11, polish: false, finish: 'gloss', bezel: 3.4, hole: { kind: 'punch', r: 2.2, y: 7.8 }, logo: googleG(12.2, 0.496), buttons: sides(0.327, 11, 0.462, 21.4),
  ...under({
    body: { band: true, x0: 0, y0: 11.6, x1: 70.8, y1: 32.7, rx: 1, up: 2.4 },
    panes: [{ x0: 9.3, y0: 14, x1: 43.1, y1: 30.4, rx: 8.2, eyes: [['wide', 17.4, 22.2, 3.5, 1.9], ['spot', 25.8, 22.2, 0.4], ['main', 34.8, 22.2, 4.4, 2.5]] }],
  }),
  dots: [dot(58.5, 22.2, 2.7, 'flash', 2.4), dot(51.8, 22.2, 0.45, 'hole', 2.4)],
  antennas: { left: [40.4, 136.4], right: [40.4, 136.4], top: [35.4], bottom: [27.4], half: 0.6 },
};

/* ---------- Overig ---------- */
const oneplus = {
  ...base, brand: 'OnePlus', size: [76.5, 162.9, 8.5], r: 9.6, logo: { icon: 'oneplus', w: 8.6, y: 0.5 },
  buttons: [{ side: 'right', y: 0.38, len: 11 }, { side: 'right', y: 0.26, len: 20 }, { side: 'left', y: 0.24, len: 7 }],
  islands: [
    { x: 27.4, y: 29, w: 45, h: 45, r: 22.5, up: 1.6, mat: 'frame' },
    { x: 27.4, y: 29, w: 41.4, h: 41.4, r: 20.7, up: 2, mat: 'glass' },
  ],
  lenses: [lens(18.6, 20.4, 6.4, 2, 'black'), lens(36.2, 20.4, 6.4, 2, 'black'), lens(18.6, 37.8, 6.4, 2, 'black')],
  dots: [dot(36.2, 37.8, 2.8, 'flash', 2)],
};
const xiaomi = {
  ...base, brand: 'Xiaomi', size: [71.2, 152.3, 8.1], r: 11.4, logo: { icon: 'xiaomi', w: 7.6, y: 0.88, x: 0.15 },
  finish: 'matte',
  islands: [
    { x: 23.4, y: 23.4, w: 39.6, h: 39.6, r: 10.6, up: 1.9, mat: 'frame' },
    { x: 23.4, y: 23.4, w: 37.4, h: 37.4, r: 9.6, up: 2.2, mat: 'glass' },
  ],
  lenses: [lens(14.4, 14.4, 6.2, 2.2, 'black'), lens(32.4, 14.4, 6.2, 2.2, 'black'), lens(14.4, 32.4, 6.2, 2.2, 'black')],
  dots: [dot(32.4, 32.4, 2.8, 'flash', 2.2)],
};
const nothing3a = {
  ...base, brand: 'Nothing', size: [77.5, 163.5, 8.35], r: 11.6, finish: 'gloss', wireless: false, layout: 'bar', bezel: 1.9,
  logo: { text: 'NOTHING', w: 12, y: 0.93, x: 0.17 }, glyph: { x: 38.75, y: 31, r: 27 }, clear: true,
  buttons: [{ side: 'right', y: 0.31, len: 12 }, { side: 'left', y: 0.27, len: 9 }, { side: 'left', y: 0.345, len: 9 }],
  islands: [
    { x: 0, y: 31, w: 46.5, h: 46.5, r: 23.2, up: 0.7, mat: 'body', center: true },
    { x: 0, y: 31, w: 43, h: 15, r: 7.5, up: 1.7, mat: 'glass', center: true },
  ],
  lenses: [lens(24.6, 31, 5.6, 1.7, 'black'), lens(38.7, 31, 5.6, 1.7, 'black'), lens(52.9, 31, 5.6, 1.7, 'black')],
  dots: [dot(51.5, 18.5, 2.2, 'flash', 0.7)],
};
const fair6 = {
  ...base, brand: 'Fairphone', size: [73.3, 156.5, 9.6], r: 9.6, wireless: false, bezel: 2.6,
  logo: { icon: 'fairphone', w: 24, y: 0.5 }, screws: true,
  lenses: [lens(13.6, 14.4, 7, 0), lens(13.6, 33, 7, 0)], dots: [dot(13.6, 46.4, 2.8)],
};
const fair5 = {
  ...fair6, size: [75.8, 161.6, 9.6], r: 10.6, bezel: 2.4,
  islands: [{ x: 21.6, y: 22.6, w: 36, h: 38, r: 11, up: 1.4, mat: 'body' }],
  lenses: [lens(13.4, 13.6, 6, 1.4), lens(13.4, 31.6, 6, 1.4), lens(29.6, 22.6, 6, 1.4)],
  dots: [dot(30, 9.8, 1.9, 'flash', 1.4)],
};

/* ---------- Kleuren ---------- */
const S26C = [
  c('Cobalt Violet', '#5f5f7e', '#777d9c', { top: '#8f8fae', wall: 'violet' }), c('Sky Blue', '#d2e0ec', '#c3d0dd', { wall: 'blue' }),
  c('Black', '#36393e', '#4b4f53', { top: '#5c5f64', wall: 'black' }), c('White', '#f4f5f6', '#cfd1d4', { wall: 'white' }),
  c('Silver Shadow', '#a5a6a9', '#b0b1b5', { top: '#d6d7d9', wall: 'silver' }), c('Pink Gold', '#f3e4d9', '#e6d7cc', { wall: 'pink' }),
];
const S26FEC = [
  c('Blueberry', '#3d4679', '#c4c6ca', { top: '#6b76ab', wall: 'violet' }), c('Pistachio', '#cfe5dc', '#c9cccd', { wall: 'mint' }), c('Graphite', '#33383f', '#bfc1c5', { top: '#555a62', wall: 'graphite' }),
];
const S25C = [
  c('Navy', '#2b4377', '#41598f', { top: '#3d5b98' }), c('Icyblue', '#cdd6e6', '#cdd7e8'), c('Mint', '#d2e4d8', '#d3e3da'), c('Silver Shadow', '#a2a3a7', '#b9babe', { top: '#c6c7cb' }),
  c('Pinkgold', '#ead8ca', '#ecd6c4'), c('Coralred', '#f4767b', '#ee747a'), c('Blueblack', '#333743', '#434854', { top: '#464b59' }),
];
/** Mat glas met het verloop van de productfoto: vier kleuren van boven naar beneden, ring = metaal om de lenzen. */
const shade = (hex, f) => `#${[0, 2, 4].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('')}`;
const matte = (name, glow, frame, wall, ring, more) => { const q = glow.split(' '); return c(name, `#${q[2]}`, frame, { glow, wall, ring, mark: shade(q[3], parseInt(q[3].slice(0, 2), 16) < 110 ? 0.72 : 0.86), ...more }); };
const S24C = [
  matte('Cobalt Violet', '8b88a8 6f6c89 524f6c 3e3a58', '#7b7896', 'violet', '#8d8aa4'), matte('Onyx Black', '757575 525252 393939 282828', '#55565a', 'black', '#8f8f91'), matte('Marble Gray', 'e3e2e2 d4d2d2 bebcbc aba9a9', '#cfcdcd', 'gray', '#d6d4d2'), matte('Amber Yellow', 'fdf3da f8eccf f1e5c8 eadec1', '#e6dabc', 'yellow', '#e9e0c8'),
  matte('Jade Green', 'e9f4e1 dfead7 d4dfcc cad5c2', '#c9d3c4', 'gray', '#d6ddd0'), matte('Sapphire Blue', 'dce3f0 d1d7e4 c6ccda bcc2cf', '#bfc4d0', 'violet', '#ced3dd'), matte('Sandstone Orange', 'e6a677 df9f70 d89869 d29262', '#d3946a', 'yellow', '#dcab86'),
];
const S24UC = [
  matte('Titanium Gray', 'bfb8b0 a49e97 89837c 7e7770', '#aaa59c', 'gray', '#d8d2c9'), matte('Titanium Black', '706e6b 53514f 383634 2f2d2b', '#5b5a59', 'black', '#a9a6a1'), matte('Titanium Violet', '6c6581 534d65 3c364e 332d45', '#aaa59c', 'violet', '#d3ccc4'), matte('Titanium Yellow', 'fdf0c5 f5e7b9 e8daab e1d3a4', '#b5ad90', 'yellow', '#ddd4b8'),
  matte('Titanium Green', 'e9f4e0 dee9d5 d3deca c9d5c0', '#5b5a59', 'black', '#c4c5bf'), matte('Titanium Blue', 'dce2f0 d0d6e4 c4cbd8 bdc3d0', '#5b5a59', 'black', '#c2c5cb'), matte('Titanium Orange', 'e6a676 de9f6f d79767 d19262', '#a49d97', 'gray', '#d8c3b0'),
];
const S23C = [
  matte('Phantom Black', '3d3e3f 2e2f30 1f2021 171819', '#6c6d70', 'black', '#77787b'), matte('Cream', 'fdf8ef f8f3ea f3eee4 efe9df', '#d3ccc8', 'cream', '#d9d4ce'), matte('Green', '89908a 696e67 4b5048 3b4139', '#8c938c', 'green', '#8d948d'), matte('Lavender', 'f4e9f2 ece0ea e4d8e2 ded2dd', '#c8bac4', 'lavender', '#d5c9d2'),
];
const A56C = [
  matte('Graphite', '626364 555658 4c4d4f 454648', '#74767a', undefined, '#6a6b6e', { art: 'a56', mark: '#5d5e61' }), matte('Lightgray', 'dcdddd d4d5d5 c9cbcb bfc1c1', '#c9cacb', undefined, undefined, { art: 'a56' }),
  matte('Olive', 'becdc2 b2bdb5 a6b2aa 98a69c', '#b3bdb6', undefined, undefined, { art: 'a56' }), matte('Pink', 'fbeef4 f5e7ee efdee5 e8d6dd', '#e0d2d8', undefined, undefined, { art: 'a56' }),
];
const A55C = [
  matte('Navy', '3b3f49 333743 262a34 2b303a', '#4b5162', undefined, '#a3a9b8', { art: 'a55', mark: '#464b57' }), matte('Iceblue', 'eef3f8 ebf0f5 e4eaf1 edf2f6', '#c3d3e3', undefined, '#e3e8ee', { art: 'a55', mark: '#c9d2dc' }),
  matte('Lilac', 'f7eaf6 f2e4f0 e8dcec e4dcf4', '#dccde2', undefined, '#eee6ee', { art: 'a55lilac', mark: '#f8f2f8' }), matte('Lemon', 'fdf8c8 fcf5c4 f9f1be f3f1d2', '#e9e5ae', undefined, '#f1eed8', { art: 'a55lemon', mark: '#eadf96' }),
];
const A16C = [
  matte('Blue Black', '52607a 38445a 232d40 1c2434', '#2b3444', undefined, '#6a6f78', { art: 'a16', mark: '#0e1420' }), matte('Light Green', 'd6f0ee c6e9e7 b8e2e0 bfe5e2', '#a9d3d1', undefined, undefined, { art: 'a16', mark: '#8fbdbb' }), matte('Gray', 'f1f5fb eaeff6 e2e8f0 e8edf5', '#cfd5dd', undefined, undefined, { art: 'a16', mark: '#c3cad3' }),
];
const NINE = [
  c('Hazel', '#a6a9a5', '#c9cdc8', { top: '#b0b3af', bar: '#b4b7b3', logo: ['#a9aca8', '#6b6e6b'], wall: 'hazel' }), c('Rose Quartz', '#fbe2eb', '#eccfd6', { bar: '#ecd2db', logo: ['#fbdcec', '#e6b3cf'], wall: 'rose' }),
  c('Porcelain', '#f3eee7', '#e9e0d3', { bar: '#e7e0d6', logo: ['#ebe6df', '#bbb4a9'], wall: 'porcelain' }), c('Obsidian', '#37383a', '#97999b', { top: '#424345', bar: '#6e6f71', logo: ['#38393b', '#0c0c0d'], wall: 'dusk' }),
];
const p = (id, name, spec, more) => ({ ...spec, id, name, ...more });

export const PHONES = [
  p('s26-ultra', 'Galaxy S26 Ultra', s26u, { codes: ['SM-S948'], colors: S26C }),
  p('s26-plus', 'Galaxy S26+', s26p, { codes: ['SM-S947'], colors: S26C }),
  p('s26', 'Galaxy S26', s26, { codes: ['SM-S942'], colors: S26C }),
  p('s26-fe', 'Galaxy S26 FE', s26fe, { codes: ['SM-S741'], colors: S26FEC }),
  ...zPhones({ base, c, p, keys, pill }),
  p('s25-ultra', 'Galaxy S25 Ultra', s25u, {
    codes: ['SM-S938'], inside: 's25ultra', lean: { soc: [6, 26], memory: [22, -2], modem: [-18, -26] }, wall: 's25u', soft: true, hole: { kind: 'punch', r: 1.85, y: 5.7 },
    lenses: [...['wide25u', 'main25u', 'peri25u'].map((eye, i) => ({ ...lens(14.2, [14.2, 32.45, 50.7][i], 8.17, 0, 'float'), eye })), { ...lens(31, 32.44, 4.78, 1.1, 'black'), eye: 'tele25u' }, { ...lens(31, 14.2, 4.78, 1.1, 'black'), eye: 'laser' }], dots: [dot(31, 23.3, 1.72)],
    ports: { bottom: [['simL', 15.2, 29.7], ['hole', 32.2], ['usb', 38.8], ['slot', 51.6, 62.2], ['pen', 69.4, 75.4]], top: [22.9, 25.7] },
    colors: [
      c('Titanium Silverblue', '#a7acbb', '#cdcdcf', { glow: 'dadee9 c1c6d3 a2a7b6 838a9c', mark: '#8b91a2', wall: 'blue' }), c('Titanium Black', '#2f3034', '#cac5c1', { glow: '68696d 47484c 313236 1f2024', mark: '#1c1d20', wall: 'black' }),
      c('Titanium Gray', '#b5b0ac', '#cac5c1', { glow: 'efeae6 d3cecb afaaa6 8e8985', mark: '#86827e', wall: 'gray' }), c('Titanium Whitesilver', '#d3d3d5', '#cdcdcf', { glow: 'f9f9fb e4e4e6 cfcfd1 bdbdbf', mark: '#b6b6b8', wall: 'white' }),
      c('Titanium Jadegreen', '#afb7a8', '#cac5c1', { glow: 'e3ebde ccd1c5 aab2a3 8d9387', mark: '#858d80', wall: 'white' }), c('Titanium Jetblack', '#303137', '#5c5f66', { glow: '686b72 484b52 323338 1f2025', mark: '#1c1d21', wall: 'black' }),
      c('Titanium Pinkgold', '#ebdacf', '#cac5c1', { glow: 'fdf3e8 f3e4d9 ead9cd e3d1c5', mark: '#cbb6a8', wall: 'pink' }),
    ],
  }),
  p('s25-plus', 'Galaxy S25+', s25p, { codes: ['SM-S936'], colors: S25C }),
  p('s25', 'Galaxy S25', s25, { codes: ['SM-S931'], colors: S25C }),
  p('s24-ultra', 'Galaxy S24 Ultra', s24u, { codes: ['SM-S928'], colors: S24UC }),
  p('s24-plus', 'Galaxy S24+', s24p, { codes: ['SM-S926'], colors: S24C }),
  p('s24', 'Galaxy S24', s24, { codes: ['SM-S921'], colors: S24C }),
  p('s23-ultra', 'Galaxy S23 Ultra', s23u, {
    codes: ['SM-S918'], colors: [...S23C, matte('Graphite', '919397 7b7d81 64666a 595b5f', '#48494c', 'black', '#6a6b6e'), matte('Sky Blue', 'bfcfe7 b5c5dd aabad2 a4b4cc', '#c9cbd0', 'black', '#cfd2d6'), matte('Lime', 'e5ecbf dfe6b9 dae1b4 d6ddb0', '#cbccc9', 'green', '#cfd2d0'), matte('Red', 'df796c c96358 b34c43 a8403a', '#48494c', 'cream', '#6a6b6e')],
  }),
  p('s23', 'Galaxy S23', s23, { codes: ['SM-S911'], kin: { 'SM-S916': 'Galaxy S23+' }, colors: [...S23C, matte('Graphite', '9a9ca0 838589 6d6f73 616367', '#48494c', 'black', '#6a6b6e'), matte('Lime', 'eaf1c4 e3eabd dbe2b5 d5dcaf', '#cbccc9', 'green', '#cfd2d0')] }),
  p('a57', 'Galaxy A57', a57, {
    codes: ['SM-A576'],
    colors: [
      c('Icyblue', '#dfe9f1', '#ccd3de', { rim: '#7fb2d2' }), c('Lilac', '#c3aee0', '#c9bfdc', { rim: '#a78ad0' }),
      c('Gray', '#66656a', '#7e7d83', { rim: '#77757c' }), c('Navy', '#1a202e', '#333e54', { rim: '#3f5c86' }),
    ],
  }),
  p('a56', 'Galaxy A56', a56, { codes: ['SM-A566'], kin: { 'SM-A366': 'Galaxy A36' }, colors: A56C }),
  p('a55', 'Galaxy A55', a55, { codes: ['SM-A556'], kin: { 'SM-A546': 'Galaxy A54' }, colors: A55C }),
  p('a16', 'Galaxy A16', a16, { codes: ['SM-A165', 'SM-A166'], kin: { 'SM-A155': 'Galaxy A15', 'SM-A156': 'Galaxy A15', 'SM-A256': 'Galaxy A25', 'SM-A266': 'Galaxy A26' }, colors: A16C }),

  p('pixel-10-pro-xl', 'Pixel 10 Pro XL', { ...pix10xl, inside: 'pixel10proxl' }, { names: ['Pixel 10 Pro XL'], colors: PRO10 }),
  p('pixel-10-pro', 'Pixel 10 Pro', { ...pix10pro, inside: 'pixel10pro' }, { names: ['Pixel 10 Pro'], colors: PRO10 }),
  p('pixel-10', 'Pixel 10', { ...pix10, inside: 'pixel10' }, {
    names: ['Pixel 10'],
    colors: [
      c('Indigo', '#3f69c8', '#5c86ea', { top: '#4a78dc', bar: '#4c82f2', logo: '#1f5bc4', wall: 'indigo' }), c('Frost', '#dbe3f6', '#c3cbdc', { bar: '#b8c4da', logo: '#b4c0da', wall: 'frost' }),
      c('Lemongrass', '#e9ffb8', '#dadabf', { bar: '#d3d4b8', logo: '#bfdc84', wall: 'lemon' }), c('Obsidian', '#3c4242', '#666a6b', { top: '#464d4d', bar: '#606565', logo: '#353b3b', wall: 'obsidian10' }),
    ],
  }),
  p('pixel-10-pro-fold', 'Pixel 10 Pro Fold', { ...pix10fold, inside: 'pixel10fold' }, {
    names: ['Pixel 10 Pro Fold'],
    colors: [c('Moonstone', '#80879a', '#a9b0c0', { top: '#8f95a8', bar: '#a6acbd', logo: ['#c3c8d5', '#373b4a'], wall: 'foldmoonstone' }), c('Jade', '#d3e2c3', '#c9c9b0', { bar: '#d2d0b8', logo: ['#f3f0dc', '#8f8a70'], wall: 'foldjade' })],
  }),
  p('pixel-10a', 'Pixel 10a', { ...pix10a, inside: 'pixel10a' }, {
    names: ['Pixel 10a'],
    colors: [c('Lavender', '#819ff5', '#7f98e4', { logo: '#6d87e0', wall: 'lavender' }), c('Berry', '#ff5766', '#ee4457', { logo: '#ec3650', wall: 'berry' }), c('Fog', '#dbe2db', '#bccac0', { logo: '#b5c6bc', wall: 'fog' }), c('Obsidian', '#393d3c', '#4b4f4e', { logo: '#292d2c', wall: 'obsidian10a' })],
  }),
  p('pixel-9-pro-xl', 'Pixel 9 Pro XL', { ...pix9xl, inside: 'pixel9proxl' }, { names: ['Pixel 9 Pro XL'], colors: NINE }),
  p('pixel-9-pro', 'Pixel 9 Pro', { ...pix9pro, inside: 'pixel9pro' }, { names: ['Pixel 9 Pro'], colors: NINE }),
  p('pixel-9', 'Pixel 9', { ...pix9, inside: 'pixel9' }, {
    names: ['Pixel 9'],
    colors: [
      c('Peony', '#ffa9b6', '#ec95a4', { top: '#ffb4c0', bar: '#f2b9c2', logo: '#f8909f', wall: 'peony' }), c('Wintergreen', '#d2efd6', '#acc9b1', { bar: '#bfdac4', logo: '#b9d6be', wall: 'mint' }),
      c('Porcelain', '#f4efe9', '#d3ccc1', { bar: '#ddd6cd', logo: '#d8d2c9', wall: 'cream' }), c('Obsidian', '#404143', '#737476', { top: '#4b4c4e', bar: '#7d7e80', logo: '#636466', wall: 'coal' }),
    ],
  }),
  p('pixel-9a', 'Pixel 9a', { ...pix9a, inside: 'pixel9a' }, {
    names: ['Pixel 9a'],
    colors: [c('Iris', '#a3aedd', '#8d9ad0', { logo: '#8f9acb', wall: 'iris' }), c('Peony', '#ff6e8a', '#f58c9e', { logo: '#e45773', wall: 'petals' }), c('Porcelain', '#efe7dd', '#d3c7b8', { logo: '#d3cabf', wall: 'sand' }), c('Obsidian', '#333436', '#5c5d60', { logo: '#4c4d50', wall: 'ink' })],
  }),
  p('pixel-8-pro', 'Pixel 8 Pro', { ...pix8pro, inside: 'pixel8pro' }, {
    names: ['Pixel 8 Pro'],
    colors: [c('Bay', '#9acbf1', '#b9cfe4', { bar: '#dbe9f7', logo: ['#8ec1ea', '#6da6d3'], wall: 'bay' }), c('Porcelain', '#efe7e1', '#e3d9d0', { bar: '#ece5df', logo: ['#efe8e2', '#c5b9ae'], wall: 'shell' }), c('Obsidian', '#2c2d2f', '#77797c', { bar: '#727476', logo: ['#2b2c2e', '#0a0a0b'], wall: 'slate' })],
  }),
  p('pixel-8', 'Pixel 8', { ...pix8, inside: 'pixel8' }, {
    names: ['Pixel 8'], kin: { 'Pixel 8a': 'Pixel 8a', 'Pixel 7': 'Pixel 7', 'Pixel 7a': 'Pixel 7a' },
    colors: [c('Rose', '#ffe2d1', '#ecccbd', { bar: '#eed8cd', logo: '#f1cbb6', wall: 'amber' }), c('Hazel', '#8d918b', '#9a9e99', { bar: '#a3a7a2', logo: '#6d716c', wall: 'moss' }), c('Obsidian', '#2a2b2d', '#5f6164', { bar: '#6b6d70', logo: '#5a5b5e', wall: 'night' })],
  }),

  ...applePhones({ base, c, p }),

  p('oneplus-13', 'OnePlus 13', oneplus, {
    codes: ['CPH2649', 'CPH2653', 'CPH2655', 'PJZ110'],
    colors: [c('Midnight Ocean', '#27344f', '#5d6677'), c('Black Eclipse', '#26262a', '#3d3d42'), c('Arctic Dawn', '#e8ecef', '#d2d7db')],
  }),
  p('oneplus-12', 'OnePlus 12', oneplus, {
    codes: ['CPH2573', 'CPH2581', 'CPH2583', 'PJD110'], size: [75.8, 164.3, 9.2], edge: 2.4, polish: true,
    islands: [
      { x: 25.4, y: 29, w: 49, h: 49, r: 24.5, up: 1.8, mat: 'frame' },
      { x: 25.4, y: 29, w: 44, h: 44, r: 22, up: 2.2, mat: 'glass' },
    ],
    lenses: [lens(16.4, 20.2, 6.6, 2.2, 'black'), lens(34.6, 20.2, 6.6, 2.2, 'black'), lens(16.4, 38, 6.6, 2.2, 'black')],
    dots: [dot(34.6, 38, 3, 'flash', 2.2)],
    colors: [c('Flowy Emerald', '#3f6a5b', '#6b8579'), c('Silky Black', '#2b2b2e', '#46464a')],
  }),
  p('xiaomi-15', 'Xiaomi 15', xiaomi, {
    codes: ['24129PN74'],
    colors: [c('Black', '#29292b', '#414144'), c('White', '#ededeb', '#d5d5d3'), c('Green', '#b9c9b5', '#aebda9')],
  }),
  p('xiaomi-14', 'Xiaomi 14', xiaomi, {
    codes: ['23127PN0C'], size: [71.5, 152.8, 8.2],
    colors: [c('Jade Green', '#a9bfb0', '#a0b3a6'), c('Black', '#29292b', '#414144'), c('White', '#ededeb', '#d5d5d3')],
  }),
  p('nothing-3a', 'Nothing Phone (3a)', nothing3a, {
    codes: ['A059'],
    colors: [c('White', '#e4e6e7', '#cfd1d3'), c('Black', '#2a2b2d', '#3b3c3f'), c('Blue', '#8fa6bd', '#8399ae')],
  }),
  p('fairphone-6', 'Fairphone (Gen. 6)', fair6, {
    names: ['Fairphone (Gen. 6)', 'FP6'],
    colors: [c('Forest Green', '#4d5f50', '#5b6c5e'), c('Cloud White', '#e9eae6', '#d5d6d2'), c('Horizon Black', '#2c2e31', '#3f4246')],
  }),
  p('fairphone-5', 'Fairphone 5', fair5, {
    names: ['FP5', 'Fairphone 5'],
    colors: [c('Sky Blue', '#a9c9dc', '#a5b7c2'), c('Matte Black', '#2b2c2e', '#4a4b4d')],
  }),

  /* Als je telefoon er niet tussen zit */
  p('standaard', 'Standaardtelefoon', base, {
    brand: 'Standaard', size: [74, 158, 8], r: 11, finish: 'matte', bezel: 1.8,
    islands: [{ x: 21, y: 23, w: 34, h: 38, r: 10, up: 1.3, mat: 'body', gloss: true }],
    lenses: [lens(13, 14, 6.4, 1.3), lens(13, 32, 6.4, 1.3), lens(29.4, 23, 6.4, 1.3)],
    dots: [dot(30, 9.6, 2, 'flash', 1.3)],
    colors: [c('Leisteen', '#5b6670', '#76818b'), c('Zand', '#dfd6c6', '#cfc5b3'), c('Klei', '#c9785c', '#bd7159'), c('Inkt', '#26292e', '#3a3e45')],
  }),
];

export const DEFAULT_ID = 'standaard';
export const phoneById = (id) => PHONES.find((x) => x.id === id) || PHONES.find((x) => x.id === DEFAULT_ID);

const clean = (s) => String(s || '').toLowerCase().replace(/^(samsung|google|apple|xiaomi|oneplus|nothing|fairphone)\s+/, '').replace(/\s+5g$/, '').trim();

/**
 * Zoekt het toestel bij wat Android meldt.
 *  { phone, name, exact: true }   dit model staat in de lijst
 *  { phone, name, exact: false }  een broertje dat er bijna hetzelfde uitziet
 *  null                           onbekend: de app toont de standaardtelefoon
 */
export function detectPhone(device) {
  if (!device) return null;
  const model = String(device.model || '').trim();
  const upper = model.toUpperCase();
  const known = PHONES.filter((x) => x.id !== DEFAULT_ID);

  const byCode = known.find((x) => x.codes?.some((code) => upper.startsWith(code)));
  if (byCode) return { phone: byCode, name: byCode.name, exact: true };

  // Precies vergelijken: 'Pixel 10' mag niet op 'Pixel 10 Pro' slaan.
  for (const raw of [model, device.marketName, device.deviceName]) {
    const name = clean(raw);
    if (!name) continue;
    const hit = known.find((x) => [x.name, ...(x.names || [])].some((nm) => clean(nm) === name));
    if (hit) return { phone: hit, name: hit.name, exact: true };
  }

  for (const phone of known) {
    for (const [code, name] of Object.entries(phone.kin || {})) {
      if (upper.startsWith('SM-') ? upper.startsWith(code) : clean(model) === clean(code)) return { phone, name, exact: false };
    }
  }
  return null;
}
