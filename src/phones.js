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
const s24 = {
  ...s25, size: [70.6, 147, 7.6], wall: null, inside: null, marks: false, seam: 0,
  lenses: eyes(12.5, 6.83, 1.5, 'metal', 12.7, 28.6, 44.8), dots: [dot(26.2, 20.7, 2.2)], hole: { kind: 'punch', r: 1.7, y: 5.8 },
  buttons: keys(0.249, 19.2, 0.42, 10.6), antennas: { left: [12.7, 134.3], right: [12.7, 134.3], top: [44.4], bottom: [12.5, 60.9] },
};
const s25u = {
  ...base, brand: 'Samsung', size: [77.6, 162.8, 8.2], r: 7.2, n: 2, bezel: 2, edge: 0.6, edgeB: 0.95,
  logo: { icon: 'samsung', w: 23.6, y: 0.8097, mirror: true }, hole: { kind: 'punch', r: 1.7, y: 6 },
  lenses: [...eyes(14.2, 8.2, 0, 'float', 14.3, 32.6, 50.8), { ...lens(30.9, 32.4, 4.9, 1.1, 'black'), eye: 'tele' }],
  dots: [dot(30.9, 14.3, 4.9, 'sensor', 1.1), dot(30.9, 23.4, 1.65)],
  buttons: keys(0.256, 20.6, 0.4145, 11.3), antennas: { left: [14.2, 148.5], right: [14.2, 148.5], top: [48], bottom: [12.3, 64] },
};
const s24u = {
  ...s25u, size: [79, 162.3, 8.6], r: 2.2, edge: 1.3, edgeB: 1.3, bezel: 3.2,
  logo: { icon: 'samsung', w: 23.8, y: 0.809, mirror: true }, hole: { kind: 'punch', r: 1.7, y: 6.2 },
  lenses: [...eyes(14.9, 7.8, 1.5, 'metal', 13.9, 32.1, 50.4), { ...lens(31.7, 32.1, 4.75, 1.1), eye: 'tele' }],
  dots: [dot(31.7, 13.9, 4.75, 'sensor', 1.1), dot(31.7, 23.1, 2)],
  buttons: keys(0.255, 20.3, 0.413, 10.8), antennas: { left: [13.9, 148.5], right: [13.9, 148.5], top: [48], bottom: [13.8, 62] },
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

/* ---------- Google ---------- */
const pixelLogo = { icon: 'google', w: 10.5, y: 0.5 };
const pixelButtons = [{ side: 'right', y: 0.3, len: 10 }, { side: 'right', y: 0.425, len: 20 }];
const pixelBar = (w, cams, dots) => ({
  layout: 'bar',
  islands: [
    { x: 0, y: 27, w, h: 25, r: 12.5, up: 2.2, mat: 'frame', center: true },
    { x: 0, y: 27, w: w - 3.4, h: 21.6, r: 10.8, up: 2.6, mat: 'glass', center: true },
  ],
  lenses: cams.map(([x, r]) => lens(x, 27, r, 2.6, 'black')),
  dots: dots.map(([x, y, r, k]) => dot(x, y, r, k, 2.6)),
});
const pixelPro = {
  ...base, brand: 'Google', size: [72, 152.8, 8.6], r: 11.6, logo: pixelLogo, buttons: pixelButtons, polish: true,
  bezel: 1.4, ...pixelBar(63, [[15.6, 6.6], [30.6, 6.6], [44, 5]], [[55, 23, 2.2, 'flash'], [55, 31, 2, 'sensor']]),
};
const pixelStd = {
  ...pixelPro, polish: false, finish: 'gloss', bezel: 1.7,
  ...pixelBar(63, [[15.6, 6.6], [30.6, 6.2], [43.6, 4.6]], [[54.6, 27, 2.3, 'flash']]),
};
const pixel9 = {
  ...pixelStd, size: [72, 152.8, 8.5],
  ...pixelBar(63, [[17, 6.6], [36, 6.6]], [[53, 27, 2.3, 'flash']]),
};
const pixel8 = {
  ...base, brand: 'Google', size: [70.8, 150.5, 8.9], r: 12.6, edge: 1.9, logo: pixelLogo, buttons: pixelButtons,
  finish: 'gloss', layout: 'bar', bezel: 2,
  islands: [
    { x: 0, y: 27, w: 70.4, h: 24, r: 2.4, up: 1.8, mat: 'frame', center: true },
    { x: 24.5, y: 27, w: 36, h: 17.6, r: 8.8, up: 2.1, mat: 'glass' },
  ],
  lenses: [lens(15.6, 27, 6, 2.1, 'black'), lens(33.4, 27, 6, 2.1, 'black')],
  dots: [dot(52, 27, 2.6, 'flash', 1.8)],
};
const pixelA = {
  ...base, brand: 'Google', size: [73.3, 154.7, 8.9], r: 11.8, logo: pixelLogo, buttons: pixelButtons, bezel: 2.4,
  layout: 'bar',
  islands: [{ x: 22.5, y: 18.6, w: 34, h: 15.4, r: 7.7, up: 0.5, mat: 'glass' }],
  lenses: [lens(14.2, 18.6, 5.6, 0.5, 'black'), lens(30.6, 18.6, 5.2, 0.5, 'black')],
  dots: [dot(46, 18.6, 2.3)],
};

/*
 * Pixel 10-serie: nagemeten op Googles eigen productfoto's (ruim 11 beeldpunten per mm); zie README.
 *  visor  body: metalen balk die op de achterkant ligt { x0, y0, x1, y1, rx } met hoogte up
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

/* ---------- Apple ---------- */
const appleLogo = { icon: 'apple', w: 12.6, y: 0.5 };
const appleButtons = [
  { side: 'left', y: 0.31, len: 9 }, { side: 'left', y: 0.4, len: 9 }, { side: 'left', y: 0.225, len: 5.4 },
  { side: 'right', y: 0.34, len: 17 }, { side: 'right', y: 0.585, len: 15, flush: true },
];
const apple = {
  ...base, brand: 'Apple', n: 2.7, edge: 1.1, logo: appleLogo, buttons: appleButtons, finish: 'matte',
  hole: { kind: 'island', w: 19.6, h: 5.6, y: 6.2 }, bezel: 1.5, layout: 'side', magsafe: true,
};
const appleSquare = (s) => ({
  islands: [{ x: 21.4 * s, y: 21.4 * s, w: 38.6 * s, h: 38.6 * s, r: 10.6 * s, up: 1.6, mat: 'body', gloss: true }],
  lenses: [lens(12.6 * s, 12.6 * s, 7.8 * s, 1.6), lens(12.6 * s, 30.4 * s, 7.8 * s, 1.6), lens(30.8 * s, 21.5 * s, 7.8 * s, 1.6)],
  dots: [dot(31 * s, 8.6 * s, 2.6 * s, 'flash', 1.6), dot(31 * s, 34.6 * s, 2.6 * s, 'lidar', 1.6), dot(21.6 * s, 21.5 * s, 0.6, 'mic', 1.6)],
});
const ip17p = {
  ...apple, size: [71.9, 150, 8.75], r: 13.4, edge: 1.9, layout: 'left', unibody: true, bezel: 1.3,
  logo: { ...appleLogo, y: 0.615 },
  window: { x: 0, y: 0.625, w: 59, h: 97, r: 10, center: true },
  islands: [{ x: 0, y: 22.4, w: 69.6, h: 41, r: 12.6, up: 3, mat: 'body', center: true, soft: 1.9 }],
  lenses: [lens(13.8, 13, 8, 3), lens(13.8, 31.6, 8, 3), lens(31.8, 22.3, 8, 3)],
  dots: [dot(60, 12.4, 2.7, 'flash', 3), dot(60, 32.4, 2.7, 'lidar', 3), dot(60, 22.4, 0.7, 'mic', 3)],
};
const ip16 = {
  ...apple, size: [71.6, 147.6, 7.8], r: 12.6,
  islands: [{ x: 13.4, y: 22.6, w: 18.4, h: 37.6, r: 9.2, up: 1.5, mat: 'body', gloss: true }],
  lenses: [lens(13.4, 13.4, 7.4, 1.5), lens(13.4, 31.8, 7.4, 1.5)],
  dots: [dot(28.6, 22.6, 2.5), dot(13.4, 22.6, 0.5, 'mic', 1.5)],
};
const ip15 = {
  ...apple, size: [71.6, 147.6, 7.8], r: 12.2, buttons: appleButtons.slice(0, 4),
  islands: [{ x: 18.8, y: 18.8, w: 32, h: 32, r: 9.2, up: 1.3, mat: 'body', gloss: true }],
  lenses: [lens(11.8, 11.8, 6.7, 1.3), lens(25.8, 25.8, 6.7, 1.3)],
  dots: [dot(25.8, 11.8, 2.4, 'flash', 1.3), dot(11.8, 25.8, 0.5, 'mic', 1.3)],
};
const notch = { hole: { kind: 'notch', w: 26, h: 5.4, y: 0 }, bezel: 2.1 };
const ip16p = { ...apple, size: [71.5, 149.6, 8.25], r: 13.2, bezel: 1.2, ...appleSquare(1) };
const ip15p = { ...ip16p, size: [70.6, 146.6, 8.25], r: 12.6, bezel: 1.5, buttons: appleButtons.slice(0, 4), ...appleSquare(0.97) };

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
const PIX = {
  obsidian: c('Obsidian', '#2b2d30', '#3a3c40'),
  porcelain: c('Porcelain', '#ece9e1', '#d6d1c6'),
};

const p = (id, name, spec, more) => ({ ...spec, id, name, ...more });

export const PHONES = [
  p('s26-ultra', 'Galaxy S26 Ultra', s26u, { codes: ['SM-S948'], colors: S26C }),
  p('s26-plus', 'Galaxy S26+', s26p, { codes: ['SM-S947'], colors: S26C }),
  p('s26', 'Galaxy S26', s26, { codes: ['SM-S942'], colors: S26C }),
  p('s26-fe', 'Galaxy S26 FE', s26fe, { codes: ['SM-S741'], colors: S26FEC }),
  p('s25-ultra', 'Galaxy S25 Ultra', s25u, {
    codes: ['SM-S938'],
    colors: [
      c('Titanium Silverblue', '#8f97ad', '#c3cad8', { top: '#d6dcec' }), c('Titanium Black', '#2d2e31', '#47484b'),
      c('Titanium Gray', '#a19e99', '#b3afa8'), c('Titanium Whitesilver', '#dfe1e2', '#d3d5d6'),
    ],
  }),
  p('s25-plus', 'Galaxy S25+', s25p, { codes: ['SM-S936'], colors: S25C }),
  p('s25', 'Galaxy S25', s25, { codes: ['SM-S931'], colors: S25C }),
  p('s24-ultra', 'Galaxy S24 Ultra', s24u, {
    codes: ['SM-S928'],
    colors: [
      c('Titanium Gray', '#98958f', '#aaa59c'), c('Titanium Black', '#36373a', '#4c4d50'),
      c('Titanium Violet', '#5d5870', '#7b768b'), c('Titanium Yellow', '#e4d9b4', '#d3c7a2'),
    ],
  }),
  p('s24-plus', 'Galaxy S24+', s24, {
    codes: ['SM-S926'], size: [75.9, 158.5, 7.7], logo: s25p.logo, dots: s25p.dots, antennas: s25p.antennas, ports: s25p.ports,
    lenses: eyes(13.05, 7.1, 1.5, 'metal', 13.1, 30, 47), buttons: keys(0.2424, 20.2, 0.3997, 11.2),
    colors: [c('Cobalt Violet', '#57536c', '#6f6b83'), c('Onyx Black', '#2c2d30', '#43444a'), c('Marble Gray', '#c9cacb', '#cfd0d1'), c('Amber Yellow', '#f0dfae', '#e3d3a5')],
  }),
  p('s24', 'Galaxy S24', s24, {
    codes: ['SM-S921'],
    colors: [c('Cobalt Violet', '#57536c', '#6f6b83'), c('Onyx Black', '#2c2d30', '#43444a'), c('Marble Gray', '#c9cacb', '#cfd0d1'), c('Amber Yellow', '#f0dfae', '#e3d3a5')],
  }),
  p('s23-ultra', 'Galaxy S23 Ultra', s24u, {
    codes: ['SM-S918'], size: [78.1, 163.4, 8.9], r: 2.4, edge: 2.4, edgeB: 2.4, polish: true,
    colors: [c('Phantom Black', '#2a2b2c', '#3c3d3e'), c('Cream', '#ece4d8', '#d9cdbb'), c('Green', '#4d5a50', '#6b776d'), c('Lavender', '#dcd2dc', '#d9ced9')],
  }),
  p('s23', 'Galaxy S23', s24, {
    codes: ['SM-S911'], kin: { 'SM-S916': 'Galaxy S23+' }, size: [70.9, 146.3, 7.6], edge: 1.9, edgeB: 1.9, polish: true,
    colors: [c('Phantom Black', '#2a2b2c', '#3c3d3e'), c('Cream', '#ece4d8', '#d9cdbb'), c('Green', '#4d5a50', '#6b776d'), c('Lavender', '#dcd2dc', '#d9ced9')],
  }),
  p('a57', 'Galaxy A57', a57, {
    codes: ['SM-A576'],
    colors: [
      c('Icyblue', '#dfe9f1', '#ccd3de', { rim: '#7fb2d2' }), c('Lilac', '#c3aee0', '#c9bfdc', { rim: '#a78ad0' }),
      c('Gray', '#66656a', '#7e7d83', { rim: '#77757c' }), c('Navy', '#1a202e', '#333e54', { rim: '#3f5c86' }),
    ],
  }),
  p('a56', 'Galaxy A56', a5, {
    codes: ['SM-A566'], kin: { 'SM-A366': 'Galaxy A36' }, size: [77.5, 162.2, 7.4],
    islands: [{ x: 13.4, y: 30, w: 17.6, h: 50, r: 8.8, up: 1, mat: 'glass' }],
    lenses: [lens(13.4, 14, 6, 1, 'black'), lens(13.4, 30, 6, 1, 'black'), lens(13.4, 45.4, 4.6, 1, 'black')],
    dots: [dot(28, 21.6, 2.3)],
    colors: [c('Graphite', '#4a4b4e', '#6a6b6e'), c('Lightgray', '#d9dadb', '#cfd0d1'), c('Olive', '#6d7363', '#82887a'), c('Pink', '#ecd0cd', '#e2c8c5')],
  }),
  p('a55', 'Galaxy A55', a5, {
    codes: ['SM-A556'], kin: { 'SM-A546': 'Galaxy A54' }, size: [77.4, 161.1, 8.2],
    lenses: [lens(13, 14, 6.4), lens(13, 30.4, 6.4), lens(13, 46.4, 5.4)], dots: [dot(27.4, 22, 2.3)],
    colors: [c('Navy', '#2f3547', '#4b5163'), c('Iceblue', '#cfe0ec', '#c8d8e3'), c('Lilac', '#ddd2ea', '#d3c9df'), c('Lemon', '#f1edc0', '#dfdbb2')],
  }),
  p('a16', 'Galaxy A16', a5, {
    codes: ['SM-A165', 'SM-A166'], kin: { 'SM-A155': 'Galaxy A15', 'SM-A156': 'Galaxy A15', 'SM-A256': 'Galaxy A25', 'SM-A266': 'Galaxy A26' }, size: [77.9, 164.4, 7.9], bezel: 2.9,
    hole: { kind: 'drop', r: 2.2, y: 3.4 },
    lenses: [lens(13, 14, 6.2), lens(13, 30, 6.2), lens(13, 45.4, 5)], dots: [dot(27, 22, 2.3)],
    colors: [c('Blue Black', '#2c313b', '#3d434f'), c('Light Green', '#c9dccb', '#bdd0c0'), c('Gray', '#b9bcc0', '#b4b7bb')],
  }),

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
  p('pixel-9-pro-xl', 'Pixel 9 Pro XL', pixelPro, {
    names: ['Pixel 9 Pro XL'], size: [76.6, 162.8, 8.5], r: 12,
    ...pixelBar(67, [[16.4, 6.8], [32, 6.8], [46.4, 5.2]], [[58.6, 23, 2.2, 'flash'], [58.6, 31, 2, 'sensor']]),
    colors: [c('Hazel', '#8d938a', '#a3a89e'), c('Rose Quartz', '#e6cfcc', '#dcc0b8'), PIX.porcelain, PIX.obsidian],
  }),
  p('pixel-9-pro', 'Pixel 9 Pro', pixelPro, {
    names: ['Pixel 9 Pro'], size: [72, 152.8, 8.5],
    colors: [c('Hazel', '#8d938a', '#a3a89e'), c('Rose Quartz', '#e6cfcc', '#dcc0b8'), PIX.porcelain, PIX.obsidian],
  }),
  p('pixel-9', 'Pixel 9', pixel9, {
    names: ['Pixel 9'],
    colors: [c('Peony', '#f08a9e', '#e27d91'), c('Wintergreen', '#cfe0cd', '#bcd0bb'), PIX.porcelain, PIX.obsidian],
  }),
  p('pixel-9a', 'Pixel 9a', pixelA, {
    names: ['Pixel 9a'], kin: { 'Pixel 10a': 'Pixel 10a' },
    colors: [c('Iris', '#a9b0ea', '#9aa1dc'), c('Peony', '#f3a0ae', '#e592a0'), PIX.porcelain, PIX.obsidian],
  }),
  p('pixel-8-pro', 'Pixel 8 Pro', pixel8, {
    names: ['Pixel 8 Pro'], size: [76.5, 162.6, 8.8], finish: 'matte', polish: true,
    islands: [
      { x: 0, y: 28, w: 76, h: 24, r: 2.4, up: 1.8, mat: 'frame', center: true },
      { x: 32.5, y: 28, w: 51, h: 17.6, r: 8.8, up: 2.1, mat: 'glass' },
    ],
    lenses: [lens(15.8, 28, 6.2, 2.1, 'black'), lens(31.4, 28, 6.2, 2.1, 'black'), lens(47.6, 28, 6.2, 2.1, 'black')],
    dots: [dot(65.4, 23.6, 2.2, 'flash', 1.8), dot(65.4, 32.4, 2, 'sensor', 1.8)],
    colors: [c('Bay', '#a5cbe8', '#a8c6dd'), PIX.porcelain, PIX.obsidian],
  }),
  p('pixel-8', 'Pixel 8', pixel8, {
    names: ['Pixel 8'], kin: { 'Pixel 8a': 'Pixel 8a', 'Pixel 7': 'Pixel 7', 'Pixel 7a': 'Pixel 7a' },
    colors: [c('Hazel', '#8b8f88', '#9da197'), c('Rose', '#edccc3', '#dfbcae'), PIX.obsidian],
  }),

  p('iphone-17-pro-max', 'iPhone 17 Pro Max', ip17p, {
    size: [78, 163.4, 8.75], r: 14,
    window: { x: 0, y: 0.625, w: 64.6, h: 109, r: 11, center: true },
    islands: [{ x: 0, y: 22.8, w: 75.6, h: 41.6, r: 12.9, up: 3, mat: 'body', center: true, soft: 1.9 }],
    dots: [dot(66, 12.6, 2.7, 'flash', 3), dot(66, 33, 2.7, 'lidar', 3), dot(66, 22.8, 0.7, 'mic', 3)],
    colors: [c('Cosmic Orange', '#e2793f', '#e07a43', { window: '#dd8656' }), c('Deep Blue', '#35425c', '#3b4966', { window: '#3e4b66' }), c('Silver', '#dfe0e1', '#d9dadb', { window: '#ebecec' })],
  }),
  p('iphone-17-pro', 'iPhone 17 Pro', ip17p, {
    colors: [c('Cosmic Orange', '#e2793f', '#e07a43', { window: '#dd8656' }), c('Deep Blue', '#35425c', '#3b4966', { window: '#3e4b66' }), c('Silver', '#dfe0e1', '#d9dadb', { window: '#ebecec' })],
  }),
  p('iphone-air', 'iPhone Air', apple, {
    size: [74.7, 156.2, 5.64], r: 13.4, edge: 1.3, polish: true, layout: 'left', bezel: 1.3,
    islands: [{ x: 0, y: 16, w: 69.4, h: 24, r: 12, up: 4, mat: 'body', center: true, soft: 2.4, gloss: true }],
    lenses: [lens(15.4, 16, 8.4, 4)], dots: [dot(57.6, 16, 2.7, 'flash', 4), dot(50, 16, 0.6, 'mic', 4)],
    colors: [c('Sky Blue', '#dbe7ef', '#c9dae5'), c('Light Gold', '#f1e8d8', '#e4d2b2'), c('Cloud White', '#f1f1ef', '#dcdcda'), c('Space Black', '#26272a', '#34353a')],
  }),
  p('iphone-17', 'iPhone 17', ip16, {
    size: [71.5, 149.6, 7.95], r: 13.2, bezel: 1.3,
    colors: [c('Lavender', '#ddd3ea', '#cdc2dc'), c('Mist Blue', '#a9bdd6', '#9db1ca'), c('Sage', '#b4c09b', '#a5b18d'), c('White', '#f3f3f1', '#dededc'), c('Black', '#2e3033', '#3b3d41')],
  }),
  p('iphone-16-pro-max', 'iPhone 16 Pro Max', ip16p, {
    size: [77.6, 163, 8.25], r: 13.8,
    colors: [c('Desert Titanium', '#c9b29b', '#bfa58c'), c('Natural Titanium', '#c2bcb2', '#aea79c'), c('White Titanium', '#f0efec', '#d6d5d1'), c('Black Titanium', '#3b3b3d', '#4a4a4c')],
  }),
  p('iphone-16-pro', 'iPhone 16 Pro', ip16p, {
    colors: [c('Desert Titanium', '#c9b29b', '#bfa58c'), c('Natural Titanium', '#c2bcb2', '#aea79c'), c('White Titanium', '#f0efec', '#d6d5d1'), c('Black Titanium', '#3b3b3d', '#4a4a4c')],
  }),
  p('iphone-16', 'iPhone 16', ip16, {
    colors: [c('Ultramarine', '#97a9f0', '#8093e6'), c('Teal', '#a5d0cf', '#8bbcbb'), c('Pink', '#f3b1da', '#e698c8'), c('White', '#f5f5f3', '#dfdfdd'), c('Black', '#3a3d40', '#46494d')],
  }),
  p('iphone-15-pro', 'iPhone 15 Pro', ip15p, {
    colors: [c('Natural Titanium', '#a9a297', '#9c958a'), c('Blue Titanium', '#3c4656', '#4b5463'), c('White Titanium', '#eceae5', '#d3d1cb'), c('Black Titanium', '#343536', '#444546')],
  }),
  p('iphone-15', 'iPhone 15', ip15, {
    colors: [c('Pink', '#f3d9d9', '#e8c8c8'), c('Yellow', '#f0ebc9', '#e4deb6'), c('Green', '#d6e2d0', '#c8d6c2'), c('Blue', '#d3e0e8', '#c3d2dc'), c('Black', '#3a3d40', '#484b4e')],
  }),
  p('iphone-14', 'iPhone 14', ip15, {
    size: [71.5, 146.7, 7.8], edge: 0.6, finish: 'gloss', ...notch,
    colors: [c('Blue', '#a5bccf', '#9ab0c3'), c('Purple', '#e2dbe8', '#d5cddc'), c('Midnight', '#26303a', '#36404b'), c('Starlight', '#f5f0e7', '#e4ddd0'), c('Red', '#c8263a', '#b72237')],
  }),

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
