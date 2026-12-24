/*
 * iPhone 14 tot en met 18, nagemeten op Apples eigen productfoto's (10 tot 17 beeldpunten per mm) en op de
 * reparatiefoto's van iFixit; zie README. Maten in mm, gezien vanaf de achterkant.
 *
 *  flare   eiland dat uit de achterkant omhoog loopt: { x0, y0, x1, y1, r, up, out } (out = breedte van de uitloop)
 *  lens    [x, y, straal van de ring, straal van het glas], hoogte van de ring staat in optics.h
 *  dots    flits, gaasje (mesh), gaatje (hole) en lidar
 */
/** Toestellen met een nagetekend binnenwerk. */
const INSIDE = ['iphone-14', 'iphone-14-plus', 'iphone-15', 'iphone-15-plus', 'iphone-16', 'iphone-16-plus', 'iphone-17', 'iphone-16e', 'iphone-17e', 'iphone-air', 'iphone-duo', 'iphone-16-pro', 'iphone-16-pro-max', 'iphone-14-pro', 'iphone-14-pro-max', 'iphone-15-pro', 'iphone-15-pro-max', 'iphone-17-pro', 'iphone-17-pro-max', 'iphone-18-pro', 'iphone-18-pro-max'];
/** Deze gaan van voren open: het scherm eraf in plaats van de achterkant. */
const VAN_VOREN = /-(14|15|17|18)-pro/;
const LOGO = { icon: 'apple', w: 15.9 };

/** Knoppen in mm vanaf boven. l: linkerkant van de voorkant, r: rechterkant. */
const keys = (H, r, l, o = {}) => [
  ...l.map(([a, b, kind], i) => ({ side: 'left', y: (a + b) / 2 / H, len: b - a, w: 2.9, z: o.z, kind: kind ?? (i ? undefined : 'action') })),
  ...r.map(([a, b, kind]) => ({ side: 'right', y: (a + b) / 2 / H, len: b - a, w: 2.9, z: o.z, kind })),
];
const cam = (a, b) => [a, b, 'camera'];

/** Onderkant: gaatjes links en rechts van de poort, gezien vanaf de achterkant gespiegeld. */
const under = (W, left, right, { port = 'usb', gap = 7.25, first = 12.2, step = 2.4, shift = 0 } = {}) => {
  const m = W / 2 - shift, row = (n, s) => ['dots', m + s * first, m + s * (first + step * (n - 1)), n];
  return { bottom: [row(left, 1), row(right, -1), ['screw', m + gap], ['screw', m - gap], [port, m]], top: [] };
};

/** Hoek nagemeten als superellips: straal R met macht n. */
const corner = (R, n) => ({ r: +(R / (1 + (n - 2) * 0.32)).toFixed(2), n });
const DI = { kind: 'island', w: 20.6, h: 5.95, cy: 8.15 }, NOTCH = { kind: 'notch', w: 26.4, y1: 9 };

export function applePhones({ base, c, p }) {
  const apple = { ...base, brand: 'Apple', apple: true, magsafe: true, edge: 1.05, edgeB: 1.15, seam: 0.12, layout: 'side', wall: 'iphone' };
  const kinds = { m: 'main', u: 'wide', t: 'tele' };
  const optics = (h, up, gen, list) => list.map(([k, x, y, r, g]) => ({ x, y, r, g, h, up, ring: 'apple', eye: `${gen}${kinds[k]}` }));
  const dot = (x, y, r, kind, up = 0) => ({ x, y, r, kind, up });
  const flare = (x0, y0, x1, y1, r, up, out, more) => [{ kind: 'flare', x0, y0, x1, y1, r, up, out, ...more }];
  const bands = (H, y0, y1, half, W, tx) => ({ left: [y0, y1], right: [y0, y1], top: tx ? [tx] : [], bottom: tx ? [W - tx] : [], half });

  /* ---------- 14 ---------- */
  const f14 = (W, H, R, dx, L, lens, d) => ({
    ...apple, size: [W, H, 7.8], ...corner(...R), edge: 0.5, edgeB: 0.62, finish: 'gloss', bezel: 3.65, hole: NOTCH, design: '14', logo: { ...LOGO, y: 0.503 },
    buttons: keys(H, [[43.4, 61.3]], [[28.9, 34.6, 'switch'], [38.4, 49.6], [52.4, 63.6]]), antennas: bands(H, 15.1 + dx, L, 0.7, W, 14.5 + dx), islands: flare(...lens.isl, 1.8, 1.7), ...d,
    lenses: optics(1.5, 1.8, 14, [['u', ...lens.a, 7.45, 6.4], ['m', ...lens.b, 7.45, 6.4]]),
  });
  const COL14 = [
    c('Blue', '#a1b3c7', '#a3b0bf', { island: '#a8b8c9', logo: '#e9ebee', paper: 'blue' }),
    c('Midnight', '#1d242a', '#3b4045', { island: '#2c3036', logo: '#6b6f74', paper: 'midnight' }),
    c('Purple', '#e8dded', '#cfc4d4', { island: '#e0d6e6', logo: '#fbfafc', paper: 'purple' }),
    c('Starlight', '#faf5f2', '#e3ddd6', { island: '#efeae3', logo: '#ffffff', paper: 'starlight' }),
    c('Red', '#e80c27', '#cf2436', { island: '#e02a3a', logo: '#e4dfdc', paper: 'red' }),
    c('Yellow', '#fbe36c', '#e6d27a', { island: '#f2de84', logo: '#fafaf6', paper: 'yellow' }),
  ];
  const pro14 = (W, H, R, y1, ports) => ({
    ...apple, size: [W, H, 7.85], ...corner(...R), edge: 0.5, edgeB: 0.6, polish: true, bezel: 3.05, hole: DI, design: '14p', logo: { ...LOGO, y: 0.503 }, ports,
    buttons: keys(H, [[46.3, 64.4]], [[28.3, 34, 'switch'], [38.9, 50.1], [53, 64.3]]), antennas: bands(H, 15.8, y1, 0.5, W, 15.4),
    islands: flare(4.9, 4.8, 41.5, 42.4, 10.6, 1.9, 2.6, { gloss: true }), lenses: optics(2.2, 1.9, 14, [['u', 14.15, 14.2, 7.9, 6.9], ['m', 14.15, 33.4, 7.9, 6.9], ['t', 31.95, 23.75, 7.9, 6.9]]),
    dots: [dot(32, 10.3, 3.2, 'flash', 1.9), dot(32, 37.4, 3.25, 'lidar', 1.9), dot(37.7, 33.9, 0.42, 'hole', 1.9)],
  });
  const COL14P = [
    c('Deep Purple', '#514958', '#5d5365', { island: '#534c60', logo: '#8b7e91', paper: 'purple' }),
    c('Space Black', '#3d3c3a', '#4a4745', { island: '#3b3a38', logo: '#23221f', paper: 'black' }),
    c('Silver', '#f1f2f4', '#d6d6d4', { island: '#e9ebea', logo: '#cfd2d5', paper: 'silver' }),
    c('Gold', '#f4e6cb', '#e3d3af', { island: '#eadfca', logo: '#d3c5a9', paper: 'gold' }),
  ];

  /* ---------- 15 ---------- */
  const f15 = (W, H, R, y0, y1, ports, power, left) => ({
    ...apple, size: [W, H, 7.8], ...corner(...R), edge: 1.15, edgeB: 1.3, bezel: 3.35, hole: DI, design: '15', logo: { ...LOGO, y: 0.503 }, ports,
    buttons: keys(H, [power], left), antennas: bands(H, y0, y1, 0.8, W, 14), islands: flare(3.9, 3.85, 34.3, 34.35, 9.6, 1.9, 1.9, { gloss: true }),
    lenses: optics(1.4, 1.9, 15, [['u', 12.65, 12.55, 7.35, 6.5], ['m', 25.55, 25.45, 7.35, 6.5]]), dots: [dot(27.2, 11, 3.1, 'flash', 1.9), dot(11.4, 26.8, 1.1, 'mesh', 1.9)],
  });
  const COL15 = [
    c('Pink', '#fde4e4', '#ecc9cc', { island: '#f7c8d0', logo: '#fad0d2', paper: 'pink' }),
    c('Black', '#4d4e50', '#4c5052', { island: '#2f3335', logo: '#2e3235', paper: 'black' }),
    c('Blue', '#edf4f7', '#c6d2d9', { island: '#d3e0e6', logo: '#dfe8ec', paper: 'blue' }),
    c('Green', '#eef5e3', '#cbd6c4', { island: '#d3e0c8', logo: '#dbe5cd', paper: 'green' }),
    c('Yellow', '#fdf7d9', '#e4dcb8', { island: '#f3ebc2', logo: '#f6ecc2', paper: 'yellow' }),
  ];
  const pro15 = (W, H, y1, ports) => ({
    ...apple, size: [W, H, 8.25], ...corner(13.75, 2.4), edge: 1.2, edgeB: 1.35, brushed: true, bezel: 2.8, hole: { ...DI, cy: 7.7 }, design: '15p', logo: { ...LOGO, y: 0.503 }, ports,
    buttons: keys(H, [[47, 65]], [[28.6, 35.5], [39.5, 50.7], [53.6, 64.8]]), antennas: bands(H, 15.7, y1, 0.5, W, 15.4),
    islands: flare(4.75, 4.65, 42, 41.9, 10.6, 2.1, 2.3, { gloss: true }), lenses: optics(1.7, 2.1, 15, [['u', 14.15, 14.05, 8, 6.9], ['m', 14.15, 33.1, 8, 6.9], ['t', 32.05, 23.55, 8, 6.9]]),
    dots: [dot(32.1, 10.2, 3.35, 'flash', 2.1), dot(32.1, 37.2, 3.25, 'lidar', 2.1), dot(37.9, 33.7, 0.42, 'hole', 2.1)],
  });
  const COL15P = [
    c('Natural Titanium', '#a7a29c', '#948d85', { island: '#aba79d', logo: '#928f88', paper: 'natural' }),
    c('Black Titanium', '#4c4b49', '#454547', { island: '#303133', logo: '#2d2e30', paper: 'black' }),
    c('White Titanium', '#efece5', '#b9b7b1', { island: '#e6e4dd', logo: '#d9d5cb', paper: 'white' }),
    c('Blue Titanium', '#4e525d', '#46505f', { island: '#2e3644', logo: '#2f333e', paper: 'blue' }),
  ];

  /* ---------- 16 ---------- */
  const pill = (x1, y1) => flare(4.6, 4.9, x1, y1, 9.45, 1.9, 1.7, { gloss: true, round: true });
  const f16 = (W, H, R, y1, shutter, ports) => ({
    ...apple, size: [W, H, 7.8], ...corner(...R), edge: 1.15, edgeB: 1.3, bezel: 3.35, hole: DI, design: '16', logo: { ...LOGO, y: 0.503 }, ports,
    buttons: keys(H, [[46.3, 64.2], cam(...shutter)], [[30.6, 37.5], [42.5, 53.7], [56.7, 67.9]]), antennas: bands(H, 15.7, y1, 0.5, W, 15.9), islands: pill(23.5, 40.7),
    lenses: optics(1.5, 1.9, 16, [['u', 13.5, 13.45, 7.8, 6.9], ['m', 13.5, 31.1, 7.8, 6.9]]), dots: [dot(29.95, 22.4, 2.9, 'flash'), dot(20.5, 22.3, 0.6, 'hole', 1.9)],
  });
  const COL16 = [
    c('Ultramarine', '#93a6f2', '#7f90d2', { island: '#3b34d6', logo: '#6a7dd9', paper: 'ultramarine' }),
    c('Black', '#444547', '#4a4b4d', { island: '#1c1c1e', logo: '#2b2f32', paper: 'black' }),
    c('White', '#f7f6f4', '#d2d2d1', { island: '#dedede', logo: '#e2e4e0', paper: 'white' }),
    c('Pink', '#f3aad8', '#d58fba', { island: '#b83a8c', logo: '#df7fbc', paper: 'pink' }),
    c('Teal', '#abd2d1', '#83aaab', { island: '#2f6068', logo: '#73a6aa', paper: 'teal' }),
  ];
  const pro16 = (W, H, R, y1, shutter, ports) => ({
    ...apple, size: [W, H, 8.25], ...corner(...R), edge: 1.2, edgeB: 1.35, brushed: true, bezel: 2.45, hole: { ...DI, cy: 7.75 }, design: '16p', logo: { ...LOGO, y: 0.503 }, ports,
    buttons: keys(H, [[46.3, 64.2], cam(...shutter)], [[30.6, 37.5], [42.5, 53.7], [56.7, 67.9]]), antennas: bands(H, 15.8, y1, 0.5, W, 15.4),
    islands: flare(4.75, 4.7, 41.7, 42.1, 10.6, 2.1, 2.3, { gloss: true }), lenses: optics(2.1, 2.1, 16, [['u', 14.2, 14.05, 7.95, 6.9], ['m', 14.2, 33.15, 7.95, 6.9], ['t', 32.15, 23.6, 7.95, 6.9]]),
    dots: [dot(32, 10.2, 3.35, 'flash', 2.1), dot(32, 37.2, 3.25, 'lidar', 2.1), dot(37.9, 34, 0.42, 'hole', 2.1)],
  });
  const COL16P = [
    c('Desert Titanium', '#e4d1c2', '#c4a992', { island: '#dccbc0', logo: '#d6c1af', paper: 'desert' }),
    c('Black Titanium', '#505050', '#454545', { island: '#262626', logo: '#242527', paper: 'black' }),
    c('White Titanium', '#efefed', '#cbcbc9', { island: '#ebebeb', logo: '#e0e0de', paper: 'white' }),
    c('Natural Titanium', '#cfcac4', '#b7b1a7', { island: '#cbc6bf', logo: '#b2ada7', paper: 'natural' }),
  ];
  const fe = (over) => ({
    ...apple, size: [71.5, 146.7, 7.8], ...corner(13.8, 2.5), edge: 0.5, edgeB: 0.62, bezel: 3.6, hole: NOTCH, design: '16e', logo: { ...LOGO, y: 0.503 }, ports: under(71.5, 3, 5),
    buttons: keys(146.7, [[43.4, 61.4]], [[27.7, 34.6], [38.4, 49.6], [52.4, 63.6]]), antennas: bands(146.7, 15.1, 131.4, 0.75, 71.5, 14.8), islands: [],
    lenses: optics(1.55, 0, 16, [['m', 13.3, 13.2, 7.3, 6.4]]), dots: [dot(24.2, 13.3, 0.65, 'mesh'), dot(29.6, 13.3, 1.85, 'flash')], ...over,
  });

  /* ---------- 17 ---------- */
  const f17 = {
    ...apple, size: [71.5, 149.6, 7.95], ...corner(15.5, 2.5), edge: 1.2, edgeB: 1.35, bezel: 2.5, hole: { ...DI, cy: 7.75 }, design: '17', logo: { ...LOGO, y: 0.503 }, ports: under(71.5, 3, 5),
    buttons: keys(149.6, [[46.3, 64.4], cam(89.5, 107)], [[30.7, 37.6], [42.7, 53.9], [56.9, 68.1]]), antennas: bands(149.6, 15.8, 133.8, 0.5, 71.5, 15.8), islands: pill(23.6, 40.9),
    lenses: optics(1.5, 1.8, 16, [['u', 13.6, 13.55, 7.95, 7], ['m', 13.6, 31.3, 7.95, 7]]), dots: [dot(30.5, 22.5, 3, 'flash'), dot(20.6, 22.5, 0.6, 'hole', 1.8)],
  };
  const COL17 = [
    c('Lavender', '#eee3f3', '#c8bed2', { island: '#bfa6d6', logo: '#dcc8e6', paper: 'lavender' }),
    c('Black', '#606261', '#565757', { island: '#141519', logo: '#343537', paper: 'black' }),
    c('White', '#f7f6f4', '#d0cfcd', { island: '#dcdcdb', logo: '#e2e4e0', paper: 'white' }),
    c('Mist Blue', '#b3c3da', '#98a9c2', { island: '#40609e', logo: '#8ea8cd', paper: 'mist' }),
    c('Sage', '#bfcaa0', '#94a27c', { island: '#58713a', logo: '#a4b184', paper: 'sage' }),
  ];
  const wide = (W, H, R, y1, shutter, o) => ({
    ...apple, size: [W, H, 8.75], ...corner(...R), unibody: true, edge: 1.25, edgeB: 2.2, bezel: 2.5, layout: 'left', hole: { ...DI, cy: 7.95 }, ports: under(W, o.max ? 6 : 5, o.max ? 6 : 5),
    window: { y0: 48.8, y1: H - 4, x0: 3.85, r: 9.2 }, buttons: keys(H, [[46.3, 64.4], cam(...shutter)], [[30.9, 37.9], [42.7, 54], [57, 68.3]]), antennas: bands(H, 16, y1, 0.75),
    islands: flare(4, 4, W - 4, 44, 10.5, 2.4, 3.1, { band: 1, frame: true, mark: 16 }), ...o,
  });
  const dots17 = (x) => [dot(x, 13.8, 3.4, 'flash', 2.4), dot(x, 34.1, 3.35, 'lidar', 2.4), dot(x, 23.9, 0.5, 'hole', 2.4)];
  const pro17 = (W, H, R, y1, shutter, x, max) => wide(W, H, R, y1, shutter, { max, design: '17p', logo: { ...LOGO, y: 95.1 / 150 + (max ? 0.002 : 0) }, dots: dots17(x), lenses: optics(1.95, 2.4, 16, [['u', 14.45, 14.25, 8, 7], ['m', 14.45, 33.65, 8, 7], ['t', 32.4, 23.85, 8, 7]]) });
  const pro18 = (W, H, R, y1, shutter, x, max) => wide(W, H, R, y1, shutter, { max, design: '18p', hole: { ...DI, w: 15.8, h: 6, cy: 8 }, logo: { ...LOGO, y: 91 / 150 + (max ? 0.002 : 0) }, dots: dots17(x), lenses: optics(1.95, 2.4, 18, [['u', 14.3, 14.25, 8.25, 7.2], ['m', 14.3, 33.6, 8.25, 7.2], ['t', 32.5, 23.9, 8.25, 7.2]]) });
  const COL17P = [
    c('Cosmic Orange', '#e8783a', '#e8783a', { window: '#f98a48', island: '#ea7c3e', band: '#c96634', logo: '#ef7533', paper: 'orange' }),
    c('Silver', '#dededc', '#d4d4d3', { window: '#efefed', island: '#dfdfde', band: '#c3c3c2', logo: '#dfdfdd', paper: 'silver' }),
    c('Deep Blue', '#3a4256', '#3a4256', { window: '#414659', island: '#3c4458', band: '#4d5670', logo: '#2b303e', paper: 'blue' }),
  ];
  const COL18P = [
    c('Burgundy', '#582f38', '#5a313a', { window: '#4d2c33', island: '#603842', band: '#7a4a55', logo: '#6b434c', paper: 'burgundy' }),
    c('Black', '#28282a', '#2b2b2d', { window: '#242426', island: '#2d2d2f', band: '#3d3d40', logo: '#38383a', paper: 'black' }),
    c('Silver', '#dcdcda', '#d5d5d4', { window: '#dfdfde', island: '#e2e2e0', band: '#c6c6c6', logo: '#efefee', paper: 'silver' }),
    c('Glacier', '#aebbcd', '#aebbcd', { window: '#b1bcce', island: '#b9c5d8', band: '#97a5bd', logo: '#cbd6ec', paper: 'glacier' }),
  ];
  const air = {
    ...apple, size: [74.7, 156.2, 5.64], ...corner(15.5, 2.5), edge: 1.05, edgeB: 1.1, polish: true, layout: 'left', bezel: 2.45, hole: { ...DI, left: true, cy: 8.1 }, design: 'air', logo: { ...LOGO, w: 15.4, y: 0.4965 },
    ports: under(74.7, 2, 2, { gap: 7.8, first: 11.8, step: 2.1 }), buttons: keys(156.2, [[46.3, 64.2], [96.2, 113.5]], [[30.8, 37.6], [42.6, 53.8], [56.9, 68.1]]).map((b) => ({ ...b, w: 2.45 })),
    antennas: bands(156.2, 16.1, 140.1, 0.5), islands: flare(4.8, 4.5, 70, 28, 11.6, 3, 2.6, { gloss: true, round: true }), lenses: optics(2.4, 3, 16, [['m', 16.3, 16.2, 7.85, 6.7]]), dots: [dot(51.4, 16.2, 1.05, 'mesh', 3), dot(58.6, 16.2, 3.15, 'flash', 3)],
  };
  const COLAIR = [
    c('Sky Blue', '#e4eef5', '#b7c8d5', { island: '#e2ecf3', logo: '#f6fcff', paper: 'blue' }),
    c('Space Black', '#3c3c3b', '#2b2b2c', { island: '#262729', logo: '#1a1b1d', paper: 'black' }),
    c('Cloud White', '#f5f7f6', '#cfcfcd', { island: '#f3f5f4', logo: '#ffffff', paper: 'white' }),
    c('Light Gold', '#f7f4ef', '#d8d0b6', { island: '#f5f3ee', logo: '#fffefa', paper: 'gold' }),
  ];
  const duo = {
    ...apple, size: [84.1, 117.8, 11.3], ...corner(13.6, 2.4), edge: 0.95, edgeB: 1, polish: true, magsafe: true, layout: 'left', bezel: 1.75, design: 'duo', logo: { ...LOGO, x: 0.488, y: 0.507 },
    fold: { x1: 82, r: [1.6, 12, 12, 1.6], glass: { x0: 1, y0: 1, x1: 81, y1: 116.8, r: [0.9, 11.2, 11.2, 0.9] }, gap: 0.9, open: { hinge: 82.3, border: 3.45, screen: 9.4, inside: 'iphoneduo2' } }, hole: { kind: 'punch', r: 2.75, x: 10.4, y: 10 },
    buttons: [...keys(117.8, [[32.9, 51.2], [77.5, 95.6]], [], { z: 3 }).map((b) => ({ ...b, w: 2.45 })), { side: 'top', x: 25.9, len: 11.3, w: 2.45, z: 3 }, { side: 'top', x: 39.5, len: 11.3, w: 2.45, z: 3 }],
    antennas: { left: [14.5, 103.4], right: [], top: [15, 67], bottom: [28.1, 53.2], half: 0.6 },
    ports: { z: -3, bottom: [['usb', 40.7], ['screw', 33.2], ['screw', 48.2], ['dots', 14.9, 22.2, 4, 3], ['dots', 58.7, 66.1, 4, 3], ['screw', 33.2, 33.2, 3], ['screw', 48.1, 48.1, 3]], top: [], more: [['dots', 34.4, 47.9, 6]] },
    islands: flare(4.95, 4.4, 60.3, 26.9, 11.2, 3.7, 1.9, { gloss: true, round: true }), lenses: optics(2, 3.7, 16, [['u', 15.1, 15.65, 8, 7], ['m', 32.85, 15.65, 8, 7]]), dots: [dot(48.3, 11.3, 1.6, 'slot', 3.7), dot(48.3, 20, 1.95, 'flash', 3.7)],
  };

  const S3 = under(71.5, 3, 5), S4 = (W) => under(W, 4, 6, { first: 12.4 }), light = { port: 'light', gap: 6.7, first: 12 };
  const PM16 = [[14.25, 2.3], 147.3, [103.2, 120.3]];
  const list = [
    p('iphone-18-pro-max', 'iPhone 18 Pro Max', pro18(78, 163.4, [15.5, 2.5], 147.5, [103.2, 120.3], 64.1, true), { colors: COL18P }),
    p('iphone-18-pro', 'iPhone 18 Pro', pro18(71.9, 150, [15.75, 2.5], 134, [89.8, 107], 57.9), { colors: COL18P }),
    p('iphone-duo', 'iPhone Duo', duo, { colors: [c('Star White', '#eeedeb', '#d3d1cb', { island: '#efeeec', logo: '#dedad8', paper: 'white' }), c('Night Sky', '#39424e', '#3a4a66', { island: '#2b333e', logo: '#17202b', paper: 'night' })] }),
    p('iphone-17-pro-max', 'iPhone 17 Pro Max', pro17(78, 163.4, [14.5, 2.3], 147.5, [103.2, 120.3], 64.1, true), { colors: COL17P }),
    p('iphone-17-pro', 'iPhone 17 Pro', pro17(71.9, 150, [15.75, 2.5], 134, [89.8, 107], 57.9), { colors: COL17P }),
    p('iphone-air', 'iPhone Air', air, { colors: COLAIR }),
    p('iphone-17', 'iPhone 17', f17, { colors: COL17 }),
    p('iphone-17e', 'iPhone 17e', fe({ design: '17e', ...corner(14, 2.6) }), { colors: [c('Black', '#404143', '#525254', { logo: '#2b2f32', paper: 'black' }), c('White', '#f6f6f4', '#d6d6d4', { logo: '#e4e6e3', paper: 'white' }), c('Soft Pink', '#ffebeb', '#e9d3d5', { logo: '#f8dde1', paper: 'pink' })] }),
    p('iphone-16-pro-max', 'iPhone 16 Pro Max', pro16(77.6, 163, ...PM16, S4(77.6)), { colors: COL16P }),
    p('iphone-16-pro', 'iPhone 16 Pro', pro16(71.5, 149.6, [15.5, 2.5], 133.9, [89.7, 107], S3), { colors: COL16P }),
    p('iphone-16-plus', 'iPhone 16 Plus', f16(77.8, 160.9, [15, 2.4], 145.2, [100.9, 118.2], S4(77.8)), { colors: COL16 }),
    p('iphone-16', 'iPhone 16', f16(71.6, 147.6, [14.25, 2.4], 131.8, [87.5, 104.9], under(71.6, 3, 5)), { colors: COL16 }),
    p('iphone-16e', 'iPhone 16e', fe({}), { colors: [c('Black', '#404143', '#505153', { logo: '#2b2f32', paper: 'x' }), c('White', '#f6f6f4', '#d2d2d0', { logo: '#e4e6e3', paper: 'x' })] }),
    p('iphone-15-pro-max', 'iPhone 15 Pro Max', pro15(76.7, 159.9, 144.1, S4(76.7)), { colors: COL15P }),
    p('iphone-15-pro', 'iPhone 15 Pro', pro15(70.6, 146.6, 130.8, under(70.6, 3, 5)), { colors: COL15P }),
    p('iphone-15-plus', 'iPhone 15 Plus', f15(77.8, 160.9, [14.5, 2.4], 16, 144.7, S4(77.8), [43.5, 61.3], [[29.2, 34.8, 'switch'], [39.7, 50.9], [53.8, 65]]), { colors: COL15 }),
    p('iphone-15', 'iPhone 15', f15(71.6, 147.6, [14.25, 2.4], 15.7, 131.9, under(71.6, 3, 5), [44.3, 62.2], [[29.9, 35.5, 'switch'], [40.5, 51.7], [54.7, 65.9]]), { colors: COL15 }),
    p('iphone-14-pro-max', 'iPhone 14 Pro Max', pro14(77.6, 160.7, [15.5, 2.6], 144.4, under(77.6, 4, 6, light)), { colors: COL14P }),
    p('iphone-14-pro', 'iPhone 14 Pro', pro14(71.5, 147.5, [14.25, 2.4], 131.3, under(71.5, 3, 5, light)), { colors: COL14P }),
    p('iphone-14-plus', 'iPhone 14 Plus', f14(78.1, 160.8, [14.25, 2.4], 1.2, 143.9, { isl: [3.6, 3.7, 34.4, 34.5, 9.4], a: [12.45, 12.4], b: [25.15, 25.1] }, { ports: under(78.1, 4, 6, light), dots: [dot(26.95, 10.7, 3.1, 'flash', 1.8), dot(11.1, 26.5, 1.1, 'mesh', 1.8)] }), { colors: COL14 }),
    p('iphone-14', 'iPhone 14', f14(71.5, 146.7, [12.75, 2.3], 0, 131.2, { isl: [3.2, 3.25, 33.5, 33.6, 9.4], a: [11.9, 11.85], b: [24.75, 24.55] }, { ports: under(71.5, 3, 5, light), dots: [dot(26.4, 10.2, 3.1, 'flash', 1.8), dot(10.65, 25.9, 1.1, 'mesh', 1.8)] }), { colors: COL14 }),
  ];
  // Het nagetekende binnenwerk heet net als het toestel zelf
  for (const x of list) if (INSIDE.includes(x.id)) { x.inside = x.id.replaceAll('-', ''); x.front = VAN_VOREN.test(x.id); }
  return list;
}
