/*
 * OnePlus, Xiaomi, Nothing en Fairphone, nagemeten op productfoto's (4 tot 16 beeldpunten per mm); zie README.
 * Maten in mm, gezien vanaf de achterkant.
 *
 *  deck     de camera's en platen op de rug, getekend in decks.js; `lenses` zegt alleen nog waar de camera's zitten
 *  art      de tekening van de rug (backs.js), `glow` het kleurverloop eronder
 *  view     het scherm in mm: { x0, y0, x1, y1, r }
 *  wrap     het achterglas loopt door over de ronde rand
 *  letters  xiaomi, van onder naar boven te lezen: midden en lengte
 */
const at = (x, y, r = 7) => ({ x, y, r, up: 2, ring: 'deck' });
/** Knoppen in mm vanaf boven, gezien vanaf de voorkant. */
const key = (H, side, a, b, o = {}) => ({ side, y: (a + b) / 2 / H, len: b - a, w: 2.5, ...o });

export function otherPhones({ base, c, p }) {
  const oneplus = { ...base, brand: 'OnePlus', logo: { icon: 'oneplus', w: 11.8, y: 0.524, x: 0.512 } };
  const xiaomi = { ...base, brand: 'Xiaomi', lenses: [at(17.35, 17.25), at(17.35, 35.6), at(35.3, 35.6)] };
  const fairphone = { ...base, brand: 'Fairphone', wireless: false };
  const nothing = (tones, bump, o) => ({ art: 'nothing', glow: `${tones.panel.slice(1)} ${tones.panel.slice(1)} ${tones.deep.slice(1)} ${tones.deep.slice(1)}`, tones, bump, wall: 'nothing', ...o });
  return [
    p('oneplus-13', 'OnePlus 13', oneplus, {
      codes: ['CPH2649', 'CPH2653', 'CPH2655', 'PJZ110'], size: [76.5, 162.9, 8.5], r: 9.6, edge: 0.9, edgeB: 1.1, polish: true, deck: 'op13', inside: 'oneplus13', view: { x0: 1.75, y0: 2.1, x1: 74.75, y1: 160.8, r: 8 }, hole: { kind: 'punch', r: 2, y: 6.1 },
      lenses: [at(20.95, 25.3), at(39.25, 25.3), at(20.95, 43.5)],
      buttons: [key(162.9, 'right', 55.3, 64.9), key(162.9, 'right', 29.2, 48.9), key(162.9, 'left', 30.4, 37.6, { kind: 'slider' })],
      antennas: { left: [26, 69.2], right: [25.5, 118], top: [13.1, 63.1], bottom: [30, 46.6], half: 0.45 },
      ports: { bottom: [['sim', 52.7, 68.1], ['hole', 49.9], ['usb', 38.25], ['hole', 26.8], ['slot', 16, 21.9], ['slot', 9.4, 15.2]], top: [46.3, 53.2, 60.3], topSlot: [23.1, 27.1] },
      colors: [
        c('Midnight Ocean', '#27467f', '#c9ccd1', { glow: '4666a6 2f4e92 203c74 14305f', art: 'leather', mark: '#8094bd', disc: '#dcdddf', wall: 'op13blue' }),
        c('Black Eclipse', '#29292b', '#4a4b4f', { glow: '4b4b4d 373739 28282a 1b1b1d', art: 'wood', mark: '#121214', disc: '#2f3034', darkDisc: true, wall: 'op13ash' }),
        c('Arctic Dawn', '#eeeff0', '#d3d5d8', { glow: 'fafafa f3f3f4 ebecee e2e3e6', art: 'pebble', mark: '#b2b5ba', disc: '#dfe0e2', wall: 'op13dune' }),
      ],
    }),
    p('oneplus-12', 'OnePlus 12', oneplus, {
      codes: ['CPH2573', 'CPH2581', 'CPH2583', 'PJD110'], size: [75.8, 164.3, 9.2], r: 9.4, edge: 2.2, edgeB: 2.9, polish: true, wrap: true, deck: 'op12', inside: 'oneplus12', view: { x0: 2.3, y0: 2.6, x1: 73.5, y1: 161.6, r: 8.2 }, hole: { kind: 'punch', r: 2.1, y: 7 },
      lenses: [at(19.35, 27.25), at(38.6, 27.25), at(19.35, 46.7)],
      buttons: [key(164.3, 'right', 59.3, 69.3), key(164.3, 'right', 31.7, 52.3), key(164.3, 'left', 32.4, 39.2, { kind: 'slider' })],
      antennas: { left: [71.4], right: [25.5], top: [12.2, 63.6], bottom: [30, 45.8], half: 0.45 },
      ports: { bottom: [['sim', 52.1, 67.7], ['hole', 49.2], ['usb', 37.8], ['slot', 16.4, 22.6], ['slot', 9.2, 15.3]], top: [53.5, 60.8], topSlot: [23.9, 27.6] },
      colors: [
        c('Flowy Emerald', '#5f9187', '#8fb5ac', { glow: '7db3a8 69a094 528577 3f6b60', art: 'marble', wrapTone: '#5d9085', mark: '#1d3331', disc: '#a5c6be', wall: 'op12dark' }),
        c('Silky Black', '#2a2b2f', '#5a5b60', { glow: '46474c 34353a 26272b 1a1b1e', art: 'silk', wrapTone: '#2b2c30', mark: '#0c0c0e', disc: '#6d6e74', wall: 'op12dark' }),
        c('Glacial White', '#f0f1f3', '#cfd1d5', { glow: 'fbfbfc f4f5f7 eaebee dfe1e4', wrapTone: '#eceef0', mark: '#4c4f55', disc: '#d6d7da', lite: true, wall: 'op12light' }),
      ],
    }),
    p('xiaomi-15', 'Xiaomi 15', xiaomi, {
      codes: ['24129PN74'], size: [71.2, 152.3, 8.1], r: 11.6, n: 2.4, edge: 0.6, edgeB: 0.7, deck: 'xiaomi15', inside: 'xiaomi15', view: { x0: 1.75, y0: 1.75, x1: 69.45, y1: 150.55, r: 9.8 }, hole: { kind: 'punch', r: 2, y: 5.9 },
      buttons: [key(152.3, 'right', 61.4, 72.3), key(152.3, 'right', 34.1, 54.9)], letters: { x: 13, y: 127.2, w: 19 },
      antennas: { left: [26.5, 58, 112.6], right: [28.6, 112.6], top: [21.5, 52], bottom: [25, 41], half: 0.45 },
      ports: { bottom: [['sim', 46, 60.5], ['hole', 44], ['usb', 35.6], ['dots', 11.6, 25.9, 6]], top: [30.5], topSlot: [38, 41.5] },
      colors: [
        c('Black', '#3c3d40', '#4b4c50', { glow: '56575a 454649 3a3b3e 303134', mark: '#141416', wall: 'x15' }), c('White', '#f3f3f3', '#dcdddd', { glow: 'fafafa f5f5f5 efefef e8e8e8', mark: '#a6a7a9', wall: 'x15' }),
        c('Green', '#d5e6d6', '#bcd0be', { glow: 'e2efe1 dae9d9 d0e2d1 c5d9c8', mark: '#8d9f90', wall: 'x15' }), c('Purple', '#d6dbf5', '#aeb8dc', { glow: 'dfe3f8 d8ddf7 d0d6f2 c6cce6', mark: '#8088a6', wall: 'x15' }),
        c('Liquid Silver', '#c5c6c9', '#bfc1c5', { glow: 'c5c6c9 c5c6c9 c5c6c9 c5c6c9', art: 'waves', mark: '#1c1c1f', silver: true, wall: 'x15silver' }),
      ],
    }),
    p('xiaomi-14', 'Xiaomi 14', xiaomi, {
      codes: ['23127PN0C'], size: [71.5, 152.8, 8.2], r: 11.6, n: 2.4, edge: 0.8, edgeB: 1.6, finish: 'gloss', polish: true, deck: 'xiaomi14', inside: 'xiaomi14', view: { x0: 1.9, y0: 1.9, x1: 69.6, y1: 150.9, r: 9.8 }, hole: { kind: 'punch', r: 2.1, y: 6 },
      buttons: [key(152.8, 'right', 61.3, 72.2), key(152.8, 'right', 34.2, 54.8)], letters: { x: 13.9, y: 125.05, w: 19 },
      antennas: { left: [28.4, 112.6], right: [26, 111], top: [21.5, 52], bottom: [28.4, 42.9], half: 0.45 },
      ports: { bottom: [['sim', 47.8, 62.4], ['hole', 46.2], ['usb', 36], ['dots', 11.6, 25.9, 7]], top: [30.5], topSlot: [38, 41.5] },
      colors: [
        c('Jade Green', '#4d6a5c', '#7fa892', { glow: '9cc4ac 6d8c7c 4c6457 3a4b43', mark: '#e9efec', wall: 'x14green' }), c('Black', '#27282c', '#55565b', { glow: '3b3c41 2c2d31 232428 1f2024', mark: '#8f9095', wall: 'x14black' }),
        c('White', '#eaeaea', '#c4c5c7', { glow: 'fbfbfb f2f2f2 e4e4e4 d6d6d7', mark: '#5c5d60', wall: 'x14white' }), c('Snow Pink', '#e8cfd8', '#b7979f', { glow: 'eedae1 ead2da e3c8d1 dbbfc9', art: 'skin', mark: '#8a747c', wall: 'x14pink' }),
      ],
    }),
    p('nothing-3a', 'Nothing Phone (3a)', base, {
      brand: 'Nothing', codes: ['A059'], size: [77.5, 163.5, 8.35], r: 11.4, edge: 0.6, edgeB: 0.9, finish: 'gloss', wireless: false, layout: 'bar', deck: 'nothing3a', plastic: true, inside: 'nothing3a', view: { x0: 3.25, y0: 3.3, x1: 74.25, y1: 160.2, r: 7.4 }, hole: { kind: 'punch', r: 2, y: 7.8 },
      lenses: [at(25.7, 36.75, 3.3), at(38.7, 36.75, 2.3), at(51.8, 36.75, 5.2)],
      buttons: [[62.7, 77.3, 'left'], [88.5, 98, 'left'], [56.5, 68.6, 'right'], [71.4, 83.6, 'right']].map(([a, b, side]) => key(163.5, side, a, b, { tint: '#38393d', w: 2.2 })),
      antennas: { left: [], right: [], top: [14.8], bottom: [24.5], half: 0.35 },
      ports: { bottom: [['sim', 48.6, 63.4], ['hole', 46], ['usb', 38.75], ['slot', 15.5, 20.6], ['slot', 22, 27.1]], top: [38.7] },
      colors: [
        c('White', '#efefee', '#ececeb', nothing({ frame: '#f3f3f2', panel: '#d9d8d5', circle: '#ebebea', boss: '#e3e3e1', corner: '#c9cacc', deep: '#d4d3d0', box: ['#cbcac7', '#dddcda', '#ebebe9'], ribbon: '#ecebea', ink: '#33343a', small: 'rgba(50,50,56,.85)', red: '#b01f2a' }, '#e4e4e3', { pale: true })),
        c('Black', '#1c2127', '#14181e', nothing({ frame: '#0c1218', panel: '#2a2d31', circle: '#323940', boss: '#0d0e11', corner: '#3d3f42', deep: '#1f262d', box: ['#1c232b', '#2a3037', '#262c34'], ribbon: '#313940', ink: '#05070a', small: 'rgba(4,6,9,.8)', screw: ['#5b6068', '#23272d', '#0a0c0f'], red: '#a11c22' }, '#1c232b')),
        c('Blue', '#1a6d98', '#176593', nothing({ frame: '#14618f', panel: '#28617f', circle: '#1d759d', boss: '#1a6f9c', corner: '#d5d6d8', deep: '#205a77', box: ['#26607e', '#3079a0', '#357fa6'], ribbon: '#21779f', ink: '#0d2636', small: 'rgba(9,26,38,.85)' }, '#1468a2')),
      ],
    }),
    p('fairphone-6', 'Fairphone (Gen. 6)', fairphone, {
      names: ['Fairphone (Gen. 6)', 'FP6'], size: [73.3, 156.5, 9.6], r: 9.8, edge: 0.7, edgeB: 0.8, deck: 'fair6', plastic: true, inside: 'fairphone6', view: { x0: 2.75, y0: 4.4, x1: 70.55, y1: 152.3, r: 7.2 }, hole: { kind: 'punch', r: 1.3, y: 8.8 }, slit: 23,
      lenses: [at(15.1, 15.35), at(15.1, 32.4)],
      buttons: [key(156.5, 'right', 61.5, 77.8, { flush: true, w: 3.3 }), key(156.5, 'left', 62.1, 73.8, { w: 2.7 }), key(156.5, 'left', 77.2, 88.8, { w: 2.7 }), key(156.5, 'right', 32, 48.1, { tint: '#ece84c', w: 2.4, up: 1.2 })],
      antennas: { left: [], right: [], top: [], bottom: [], half: 0.4 },
      ports: { bottom: [['slot', 7.6, 11], ['slot', 12.2, 15.6], ['slot', 16.8, 20.2], ['usb', 36.65], ['sim', 47, 60], ['hole', 63.4]], top: [40] },
      colors: [
        c('Forest Green', '#30604f', '#2f6452', { glow: '4c8a76 356a5a 2a574b 234c41', art: 'fair6', hollow: 'rgba(6,28,22,.34)', screw: '#1d4338', mark: '#122c25', wall: 'fair6' }), c('Cloud White', '#e3e6eb', '#dfe3ea', { glow: 'eff1f4 e8ebef dfe2e6 d5d8dd', art: 'fair6', hollow: 'rgba(110,118,130,.24)', screw: '#5a5d63', mark: '#9da1a9', wall: 'fair6' }),
        c('Horizon Black', '#3b3b3b', '#3d3d3d', { glow: '4a4a49 404040 383838 313131', art: 'fair6', hollow: 'rgba(0,0,0,.3)', screw: '#232323', mark: '#151515', wall: 'fair6' }),
      ],
    }),
    p('fairphone-5', 'Fairphone 5', fairphone, {
      names: ['FP5', 'Fairphone 5'], size: [75.8, 161.6, 9.6], r: 12.6, edge: 0.7, edgeB: 1.5, deck: 'fair5', inside: 'fairphone5', view: { x0: 3.35, y0: 5.4, x1: 72.45, y1: 156, r: 7.4 }, hole: { kind: 'punch', r: 1.5, y: 9.2 }, slit: 26,
      lenses: [at(16.05, 16.35, 6.2), at(16.3, 31.35, 6.2), at(31.35, 16.35, 6.2)],
      buttons: [key(161.6, 'right', 25.6, 37.9, { w: 2.8 }), key(161.6, 'right', 40.8, 52.9, { w: 2.8 })],
      antennas: { left: [38, 146], right: [38, 146], top: [], bottom: [14, 62], half: 0.4 },
      ports: { bottom: [['dots', 12, 24, 5], ['usb', 37.9], ['hole', 48]], top: [22] },
      colors: [
        c('Sky Blue', '#a3bcd4', '#83a9d0', { glow: 'b6c7d9 aabfd4 98b2cd 809fc2', mark: '#6d8db1', lensRing: '#8a97a6', wall: 'fair5' }), c('Matte Black', '#333333', '#2a2a2b', { glow: '444444 393939 303030 292929', mark: '#1b1b1b', wall: 'fair5' }),
        c('Transparent', '#2d2c31', '#26272c', { glow: '39383d 2b2a2f 2b2a2f 2a2a2e', art: 'fair5clear', clear: true, isle: '#363b46', mark: '#23365c', wall: 'fair5' }),
      ],
    }),
  ];
}
