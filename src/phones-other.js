/*
 * OnePlus, Oppo, Xiaomi, Nothing en Fairphone, nagemeten op productfoto's (4 tot 16 beeldpunten per mm); zie README.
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
  // De nieuwere OnePlussen en de Find X'en: vlakke rand, dus dezelfde bouw; alleen de maten verschillen
  const flat = (W, H, r, o = {}) => ({
    r, edge: 0.7, edgeB: 0.9, view: { x0: 1.55, y0: 1.6, x1: W - 1.55, y1: H - 1.6, r: r - 1.5 }, hole: { kind: 'punch', r: 1.9, y: 6 },
    antennas: { left: [26, H - 46], right: [26, H - 46], top: [14, W - 14], bottom: [28, W - 28], half: 0.45 },
    ports: { bottom: [['sim', W * 0.67, W * 0.87], ['hole', W * 0.63], ['usb', W / 2], ['hole', W * 0.36], ['slot', 16, 21.9], ['slot', 9.4, 15.2]], top: [W * 0.62], topSlot: [23, 30] }, ...o,
  });
  const keys = (H, right, left) => [...right.map(([a, b, o]) => key(H, 'right', a, b, o)), ...left.map(([a, b, o]) => key(H, 'left', a, b, o))];
  /** Een OnePlus met het logo op (x, y) mm, `w` breed. */
  const plus = (W, H, x, y, w) => ({ ...oneplus, logo: { icon: 'oneplus', w, x: x / W, y: y / H } });
  /** Een Find X met het woordmerk op (x, y) mm. */
  const find = (W, H, x, y, lenses) => ({ ...base, brand: 'Oppo', logo: { word: 'oppo', w: 21, x: x / W, y: y / H }, lenses });
  const xiaomi = { ...base, brand: 'Xiaomi', lenses: [at(17.35, 17.25), at(17.35, 35.6), at(35.3, 35.6)] };
  const fairphone = { ...base, brand: 'Fairphone', wireless: false };
  const nothing = (tones, bump, o) => ({ art: 'nothing', glow: `${tones.panel.slice(1)} ${tones.panel.slice(1)} ${tones.deep.slice(1)} ${tones.deep.slice(1)}`, tones, bump, wall: 'nothing', ...o });
  return [
    p('oneplus-15', 'OnePlus 15', plus(76.67, 161.42, 39.7, 80, 14), {
      codes: ['CPH2747', 'CPH2745', 'CPH2749', 'PLK110'], size: [76.67, 161.42, 8.1], ...flat(76.67, 161.42, 11.4), deck: 'op15', inside: 'oneplus15',
      lenses: [at(18.8, 17.6), at(37.8, 16.8), at(18.8, 37.3)], buttons: keys(161.42, [[29, 49], [56, 66]], [[29, 38]]),
      colors: [
        c('Infinite Black', '#1e1f23', '#2b2c31', { glow: '2e2f33 222327 1d1e22 191a1d', mark: '#0c0d10', isle: '#202125', ring: '#3a3b41', wall: 'op15black' }),
        c('Ultra Violet', '#dfd9e8', '#c4bdd3', { glow: 'e8e3ef e2dcea dbd4e5 d0c9de', mark: '#9b93ac', isle: '#d8d1e3', ring: '#c3bdd0', wall: 'op15violet' }),
        c('Sand Storm', '#d9d4d0', '#c6c0ba', { glow: 'e2ded9 dbd6d2 d6d1cd cbc6c2', mark: '#8f8981', isle: '#d4cfca', ring: '#bfb8b1', wall: 'op15sand' }),
      ],
    }),
    p('oneplus-15r', 'OnePlus 15R', plus(77, 163.4, 39.5, 80.4, 14), {
      codes: ['CPH2769', 'CPH2767'], size: [77, 163.4, 8.3], ...flat(77, 163.4, 11.8), deck: 'op15r', inside: 'oneplus15r',
      lenses: [at(16.25, 15.9), at(16.25, 36.4)], buttons: keys(163.4, [[29, 49], [56, 66]], [[29, 38]]),
      colors: [
        c('Charcoal Black', '#3f4042', '#2e2f32', { glow: '4a4b4d 404143 3c3d3f 37383a', mark: '#141517', isle: '#3a3b3e', wall: 'op15black' }),
        c('Mint Breeze', '#e2ecd4', '#c4d0b6', { glow: 'eef6e2 e6f0d9 dfe9d0 d6e2c8', mark: '#a9b69c', isle: '#c3d0b6', wall: 'op15green' }),
        c('Electric Violet', '#bdb8d6', '#a39dc2', { glow: 'd6d2ea c2bdda b4aecf aca7c8', mark: '#f4f2fb', isle: '#aaa4c8', wall: 'op15violet' }),
      ],
    }),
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
    p('oneplus-13r', 'OnePlus 13R', plus(75.8, 161.7, 38.5, 81, 11.6), {
      codes: ['CPH2645', 'CPH2691', 'CPH2647'], size: [75.8, 161.7, 8], ...flat(75.8, 161.7, 9.8), deck: 'op13r', inside: 'oneplus13r',
      lenses: [at(21, 22.9), at(38.1, 22.9), at(21, 40)], buttons: keys(161.7, [[31, 50], [61.5, 72]], [[31.5, 39, { kind: 'slider' }]]),
      colors: [
        c('Astral Trail', '#bfbab7', '#cbc7c3', { glow: 'dedad6 c3bebb b4afac a5a09d', art: 'silk', mark: '#77726e', disc: '#dddbd8', wall: 'op13dune' }),
        c('Nebula Noir', '#3b3c40', '#47484d', { glow: '515257 414246 3a3b3f 333438', art: 'silk', mark: '#141518', disc: '#404147', darkDisc: true, wall: 'op13blue' }),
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
    p('oneplus-nord-5', 'OnePlus Nord 5', plus(77, 163.4, 38.5, 81.5, 13), {
      codes: ['CPH2709', 'CPH2707'], size: [77, 163.4, 8.1], ...flat(77, 163.4, 11.2), deck: 'nord5', inside: 'oneplusnord5',
      lenses: [at(15.7, 15), at(15.7, 30.1)], buttons: keys(163.4, [[28.5, 48], [55, 64.5]], [[28.5, 37.5]]),
      colors: [
        c('Phantom Grey', '#4f4e59', '#45444d', { glow: '64636f 55545f 4b4a55 43424c', mark: '#2b2a33', isle: '#4a4954', wall: 'nordgrey' }),
        c('Dry Ice', '#d4dde9', '#b9c3d1', { glow: 'e0e7f2 d6dfeb d0dae8 c6d2e1', mark: '#aab6c6', isle: '#cbd5e3', wall: 'nordblue' }),
        c('Marble Sands', '#efedea', '#d8d4cd', { glow: 'f7f6f4 f2f0ed efedea e8e5e0', art: 'silk', mark: '#c3beb5', isle: '#e2ded7', wall: 'nordsand' }),
      ],
    }),
    p('oneplus-nord-ce5', 'OnePlus Nord CE5', plus(76, 163.58, 39.5, 81, 13), {
      codes: ['CPH2719', 'CPH2717'], size: [76, 163.58, 8.17], ...flat(76, 163.58, 9.8, { view: { x0: 2.3, y0: 2.2, x1: 73.7, y1: 159.9, r: 8 } }), deck: 'nordce5', inside: 'oneplusnordce5',
      lenses: [at(16.3, 16.1), at(16.3, 36.9)], buttons: keys(163.58, [[37.5, 57], [64, 73.5]], []),
      colors: [
        c('Black Infinity', '#353536', '#2c2c2e', { glow: '4c4c4e 3c3c3e 333335 2a2a2c', mark: '#161617', isle: '#363638', wall: 'nordgrey' }),
        c('Marble Mist', '#ecedee', '#d3d5d9', { glow: 'f3f4f5 eeeff0 eaecee e2e5e8', art: 'silk', mark: '#bfc2c7', isle: '#e0e2e5', wall: 'nordsand' }),
        c('Nexus Blue', '#7d94b4', '#6d84a4', { glow: '98adca 859cbc 7890b0 6c84a4', mark: '#4f6584', isle: '#728aab', wall: 'nordblue' }),
      ],
    }),
    p('find-x10-pro-max', 'Find X10 Pro Max', find(76.57, 161.32, 38.2, 130.7, [at(17.3, 17.1), at(38.6, 19), at(17.5, 39.4)]), {
      codes: ['CPH2913', 'PMX110'], size: [76.57, 161.32, 8.4], ...flat(76.57, 161.32, 11.2), deck: 'findx10pm', inside: 'findx10promax',
      buttons: keys(161.32, [[27.8, 47.6], [53.6, 63.6]], [[33, 42]]),
      colors: [
        c('Orange', '#fdbb9e', '#e9a98e', { glow: 'ffd6c4 fec3aa feb899 f6ac8c', mark: '#ffe7dc', isle: '#f8b294', ring: '#e7a98f', wall: 'x10coral' }),
        c('Luna White', '#eeeef0', '#d5d6da', { glow: 'f8f8fa f1f1f3 ececee e5e5e7', mark: '#b9bbc1', isle: '#e6e7ea', ring: '#cfd0d5', wall: 'x10white' }),
        c('Titanium Grey', '#aaa5a7', '#97929a', { glow: 'c9c4c7 b2adaf a29da0 938e92', mark: '#e3e0e2', isle: '#9d989b', ring: '#908b90', wall: 'x10grey' }),
      ],
    }),
    p('find-x10', 'Find X10', find(74.29, 156.51, 37.1, 127.2, [at(16, 16), at(35.8, 21.8), at(16, 37.5)]), {
      codes: ['CPH2911', 'PMW110'], size: [74.29, 156.51, 8.35], ...flat(74.29, 156.51, 11.4), deck: 'findx10', inside: 'findx10',
      buttons: keys(156.51, [[27.3, 48.3], [54, 65]], [[27, 37]]),
      colors: [
        c('Glacier Blue', '#eff4f7', '#cdd8df', { glow: 'fbfdfe f2f7fa ecf2f5 e3eaef', mark: '#b8c6cf', isle: '#e4edf1', ring: '#c3d0d8', hmark: '#8c9aa4', wall: 'x10blue' }),
        c('Glow Coral', '#ffe6e1', '#efc8bf', { glow: 'fff2f0 ffeae5 ffe4de fcd8d0', mark: '#e3b2a8', isle: '#fbdcd4', ring: '#e8bbb0', hmark: '#b98276', wall: 'x10coral' }),
        c('Mist Grey', '#b5b0b4', '#9d989d', { glow: 'd0ccd0 bcb8bc b0abaf a19ca1', mark: '#e8e6e8', isle: '#a8a3a7', ring: '#99949a', hmark: '#e5e3e6', wall: 'x10grey' }),
      ],
    }),
    p('find-x9-ultra', 'Find X9 Ultra', find(76.97, 163.16, 38.5, 148, [at(58.2, 38.8), at(39, 58.5), at(20, 38.8), at(39, 19.6)]), {
      codes: ['CPH2841', 'PMA110'], size: [76.97, 163.16, 8.65], ...flat(76.97, 163.16, 11), deck: 'findx9u', inside: 'findx9ultra',
      buttons: keys(163.16, [[31, 50], [56.5, 66.7], [108, 126, { flush: true, w: 3 }]], [[37, 45]]),
      colors: [
        c('Canyon Orange', '#ee7f4d', '#e07a48', { glow: 'ff9c64 f48c55 ea7c4a df7043', art: 'silk', mark: '#ffd3bd', ring: '#e8864f', wall: 'x9orange' }),
        c('Tundra Umber', '#2e2e2e', '#3a3936', { glow: '3a3a3a 303030 2b2b2b 242424', art: 'leather', mark: '#8d8a84', ring: '#8a867d', wall: 'x9brown' }),
        c('Polar Glacier', '#e6e6e6', '#cfd0d2', { glow: 'f1f1f1 e9e9e9 e1e1e1 d9d9d9', mark: '#aeb0b4', ring: '#c9cacd', wall: 'x9white' }),
      ],
    }),
    p('find-x9-pro', 'Find X9 Pro', find(76.46, 161.26, 38, 130.4, [at(17.4, 17.4), at(37.2, 17.1), at(17.4, 40.1)]), {
      codes: ['CPH2791', 'PLG110'], size: [76.46, 161.26, 8.25], ...flat(76.46, 161.26, 11.4), deck: 'findx9pro', inside: 'findx9pro',
      buttons: keys(161.26, [[27.6, 48], [54, 63.6], [100, 118, { flush: true, w: 3 }]], [[33, 42]]),
      colors: [
        c('Silk White', '#e7e8e3', '#cfd0cc', { glow: 'f6f7f2 eaebe6 e2e3de d6d7d3', mark: '#a8aaa6', isle: '#dfe0db', ring: '#c6c7c3', hmark: '#7d7f7c', wall: 'x9white' }),
        c('Titanium Charcoal', '#665f60', '#57514f', { glow: '8a8486 6e686a 605a5c 534e50', mark: '#c9c4c4', isle: '#5d5758', ring: '#77706f', hmark: '#d3cecd', wall: 'x9dark' }),
        c('Velvet Red', '#98334f', '#7e2b43', { glow: 'b94a6c a23959 90304f 7f2745', mark: '#4f1426', isle: '#8b2c48', ring: '#9d3b57', hmark: '#f0c4cf', wall: 'x9red' }),
      ],
    }),
    p('find-x9', 'Find X9', find(73.93, 156.98, 37, 127, [at(16.8, 17.1), at(35.9, 17), at(16.8, 37.3)]), {
      codes: ['CPH2797', 'PLJ110'], size: [73.93, 156.98, 7.99], ...flat(73.93, 156.98, 11), deck: 'findx9', inside: 'findx9',
      buttons: keys(156.98, [[28.7, 49], [57, 67]], [[29, 37]]),
      colors: [
        c('Titanium Grey', '#b8b6b5', '#a09e9e', { glow: 'd2d0ce bfbdbc b0aeae a19f9f', mark: '#4f4d4d', isle: '#adabaa', ring: '#959393', hmark: '#3f3d3d', wall: 'x9brown' }),
        c('Space Black', '#454547', '#333436', { glow: '5e5e60 4a4b4d 3d3e40 323335', mark: '#a9a9ac', isle: '#404143', ring: '#55565a', hmark: '#d0d0d3', wall: 'x9dark' }),
        c('Velvet Red', '#aa4060', '#8f3350', { glow: 'c65678 b2466a a23b5c 943553', mark: '#561629', isle: '#9c3757', ring: '#b04767', hmark: '#f4c8d4', wall: 'x9red' }),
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
    p('nothing-1', 'Nothing Phone (1)', base, {
      brand: 'Nothing', codes: ['A063'], size: [75.8, 159.2, 8.3], r: 12.4, edge: 0.6, edgeB: 0.7, finish: 'gloss', layout: 'bar', deck: 'nothing1', inside: 'nothing1', view: { x0: 3.1, y0: 3.1, x1: 72.7, y1: 156.1, r: 9.4 }, hole: { kind: 'punch', r: 2.1, x: 10.3, y: 8.1 },
      lenses: [at(13.5, 13.4, 6.3), at(13.5, 28, 6.3)],
      buttons: [[44, 57.6, 'left'], [59.6, 73.2, 'left'], [58.6, 74.4, 'right']].map(([a, b, side]) => key(159.2, side, a, b, { w: 3 })),
      antennas: { left: [32.4, 124], right: [45.9, 124], top: [15, 61.4], bottom: [27.6, 48], half: 0.45 },
      ports: { bottom: [['slot', 9, 11.4], ['slot', 13, 15.4], ['slot', 17, 19.4], ['usb', 37.9], ['hole', 47], ['sim', 50, 65]], top: [40] },
      colors: [
        c('White', '#eeeeee', '#6d7178', { art: 'nothing1', glow: 'f1f1f1 ededed e8e8e8 e6e6e6', pale: true, wall: 'nothing1' }),
        c('Black', '#3b3d42', '#4a4c50', { art: 'nothing1', glow: '4a4d53 44474d 404348 3b3e43', wall: 'nothing1' }),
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
