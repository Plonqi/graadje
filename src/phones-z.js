/*
 * De Galaxy Z-toestellen: twee platen met een scharnier. Nagemeten op Samsungs eigen productfoto's (9 tot 15 beeldpunten
 * per mm); zie README. Alle maten in mm, gezien vanaf de achterkant met het toestel dicht.
 *
 *  fold.x1, y1  tot waar een plaat loopt; de rest is de rug van het scharnier
 *  fold.tall    de Flip: het scharnier ligt onderaan en de tweede plaat klapt naar beneden open
 *  fold.open    het binnenscherm: hinge = afstand tot de as, border = zwarte rand, hole = camera (van voren gezien)
 *  cover        het buitenscherm. Bij de Flip ligt het naast de camera's, bij de Fold op de plaat die draait
 *  ports.at     [kant, plaat, soort, van, tot]; plaat 0 heeft de camera's. Bij een Flip ligt de onderkant dichtgeklapt bovenaan
 */
export function zPhones({ base, c, p, keys, pill }) {
  const z = { ...base, brand: 'Samsung', n: 2, edge: 0.45, edgeB: 0.5, wall: 'z', finish: 'matte' };
  const eye = (kind, x, y, r, up, tall) => ({ x, y, r, up, tall, ring: 'rim', eye: kind });
  const lamp = (x, y, r, up = 0, halo) => ({ x, y, r, up, halo, kind: 'flash' });
  const push = (vol, side, half) => keys(...vol, ...side).map((b, i) => ({ ...b, w: 2, z: half, ...(i ? { flush: true } : { rise: 0.45 }) }));

  /* ---------- Z Fold: open als een boek ---------- */
  const book = (H, x1, W, T, thin, { r = 3.3, volume, side, ant, glass, usb, slot, sim, mics, hole, border = 3.65, coverX, coverY, inside }) => {
    const half = (T + 0.7) / 4, mid = (a) => (a[0] + a[1]) / 2 / H, len = (a) => a[1] - a[0];
    return {
      ...z, size: [W, H, T], r, fold: {
        x1, r: [0.5, r, r, 0.5], glass, gap: 0.7, spine: { deep: 2.7, thin: 2.3, r: 1.3, ends: 1.35, logo: 18.3 },
        open: { hinge: x1 + 0.33, border, screen: 1.4, hole, holds: [], inside },
      },
      cover: { x0: coverX[0], x1: coverX[1], y0: coverY[0], y1: coverY[1], r: 1.2 }, hole: { kind: 'punch', r: 1.85, y: 7.05 }, bezel: 3.2, slit: 18,
      buttons: push([mid(volume), len(volume)], [mid(side), len(side)], half),
      antennas: { left: ant.left, right: [], top: ant.top, bottom: ant.bottom, half: 0.45 },
      ports: { at: [['bottom', 0, 'usb', usb], ['bottom', 0, 'slot', ...slot], ...mics.map((x) => ['bottom', 0, 'hole', x]), ['top', 0, 'hole', ant.top[0] + 9], ['top', 1, 'sim', ...sim], ['top', 1, 'slot', x1 / 2 - 9, x1 / 2 + 3]] },
    };
  };
  const ultra = {
    ...book(158.4, 71.3, 72.8, 8.9, 1, {
      glass: { x0: 1.25, y0: 1.3, x1: 70.3, y1: 157.1, r: [1.4, 2.6, 2.6, 1.4] }, volume: [41.4, 60.2], side: [68.5, 82], ant: { left: [38.5, 116.4], top: [20.2, 44.2], bottom: [21, 50.8] },
      usb: 36, slot: [47.5, 58.5], sim: [47, 59], mics: [27.5], hole: { x: 106.3, y: 7.5, r: 1.9 }, inside: 'zfold8ultrab', coverX: [3.15, 68.15], coverY: [3.4, 155],
    }),
    series: 8, inside: 'zfold8ultra', islands: pill(16.25, [16, 32.25, 48.5], 10.35, 3, { step: 0.8 }), lenses: [eye('wide26', 16.1, 15.9, 7.55, 3, 2.2), eye('main26', 16.1, 32.15, 7.55, 3, 2.2), eye('tele26', 16.1, 48.4, 7.55, 3, 2.2)], dots: [lamp(33, 24.15, 1.75)],
  };
  const fold7 = {
    ...book(158.4, 71.3, 72.8, 8.9, 1, {
      glass: { x0: 1.25, y0: 1.3, x1: 70.3, y1: 157.1, r: [1.4, 2.6, 2.6, 1.4] }, volume: [41.7, 60.2], side: [66.3, 79.2], ant: { left: [38, 119], top: [20.3, 44.4], bottom: [20.6, 51.4] },
      usb: 36, slot: [47.5, 58.5], sim: [46.5, 58.5], mics: [27.5], hole: { x: 106.3, y: 7.5, r: 2.1 }, inside: 'zfold7b', coverX: [3.15, 68.15], coverY: [3.4, 155],
    }),
    series: 7, inside: 'zfold7', islands: pill(16.55, [15.95, 32.05, 48.1], 10.25, 3, { step: 0.8 }), lenses: [eye('wide26', 16.6, 15.8, 7.5, 3, 2.2), eye('main26', 16.6, 31.9, 7.5, 3, 2.2), eye('tele26', 16.6, 48.05, 7.5, 3, 2.2)], dots: [lamp(33.3, 23.8, 1.75)],
  };
  const fold8 = {
    ...book(123.9, 80.35, 81.9, 9.7, 1, {
      glass: { x0: 1.2, y0: 1.34, x1: 79.4, y1: 122.6, r: [1.5, 2.5, 2.5, 1.5] }, volume: [12.3, 31], side: [41.7, 54.6], ant: { left: [36.4, 84.5], top: [24.5, 50.7], bottom: [25, 55.5] },
      usb: 40.2, slot: [56.5, 67.5], sim: [55.5, 67.5], mics: [31.5], hole: { x: 121.6, y: 6.8, r: 1.85 }, border: 3.7, inside: 'zfold8b', coverX: [3.2, 77.15], coverY: [3.4, 120.5],
    }),
    series: 8, wide: true, inside: 'zfold8', islands: [{ x: 16.25, y: 26.45, w: 20.7, h: 43.1, r: 10.35, up: 3, mat: 'body', step: 0.85 }], lenses: [eye('wide26', 16.2, 15.55, 7.15, 3, 2.2), eye('main26', 16.2, 31.3, 7.15, 3, 2.2)], dots: [lamp(16.2, 42.4, 1.95, 3)],
  };

  /* ---------- Z Flip: open naar beneden ---------- */
  const flip = (size, y1, { r, glass, glass2, volume, side, ant, ports, cover, hole, border, screen, rug, inside }) => {
    const [, H, T] = size, half = (T + 0.8) / 4, mid = (a) => (a[0] + a[1]) / 2 / H, len = (a) => a[1] - a[0];
    return {
      ...z, size, r, fold: {
        tall: true, y1, r: [r, r, 0.5, 0.5], glass, glass2, gap: 0.8, spine: { deep: H - y1 + 0.8, thin: 2.3, r: 1.5, ends: 1.25, logo: rug },
        open: { hinge: y1 + 0.35, border, screen, hole, holds: ['port'], inside },
      },
      cover, hole: { kind: 'punch', r: 2, y: 7 }, bezel: 2.5,
      buttons: push([mid(volume), len(volume)], [mid(side), len(side)], half),
      antennas: { left: ant.side, right: ant.side, top: ant.top, bottom: [], flap: ant.flap, half: 0.5 }, ports: { at: ports },
    };
  };
  const flip8 = {
    ...flip([75.4, 85.7, 13.1], 83.1, {
      r: 9, glass: { x0: 1.25, y0: 1.3, x1: 74.15, y1: 81.4, r: [7.7, 7.7, 0.8, 0.8] }, glass2: { x0: 1, y0: 1, x1: 74.4, y1: 81.6, r: [8, 8, 0.8, 0.8] }, volume: [23, 41.7], side: [50.7, 64], ant: { side: [15.5, 67.1], top: [47.2], flap: [47.4] },
      ports: [['top', 1, 'slot', 8.2, 19.2], ['top', 1, 'usb', 37.7], ['top', 1, 'hole', 54.6], ['top', 1, 'hole', 65.4], ['top', 0, 'hole', 54.5], ['top', 0, 'hole', 66], ['left', 0, 'hole', 46.4], ['right', 0, 'simB', 17.5, 38]],
      cover: { x0: 2.5, y0: 2.6, x1: 72.8, y1: 80.2, pts: [[2.5, 2.6, 6], [72.8, 2.6, 6], [72.8, 80.2, 0.9], [2.5, 80.2, 0.9]] }, hole: { x: 37.7, y: 6.9, r: 1.95 }, border: 3.25, screen: 5.6, rug: 20.2, inside: 'zflip8b',
    }),
    series: 8, inside: 'zflip8', lenses: [eye('wide26', 11.15, 11.2, 6.4, 0, 2.5), eye('main26', 25.35, 11.2, 6.4, 0, 2.5)], dots: [lamp(36.45, 11.25, 1.75, 0, 0.65)],
  };
  const flip7 = {
    ...flip([75.2, 85.5, 13.7], 83, {
      r: 9, glass: { x0: 1.25, y0: 1.3, x1: 73.95, y1: 81.3, r: [7.7, 7.7, 0.8, 0.8] }, glass2: { x0: 1, y0: 1, x1: 74.2, y1: 81.5, r: [8, 8, 0.8, 0.8] }, volume: [23.3, 42], side: [51.2, 64.4], ant: { side: [15.8, 68], top: [48.6], flap: [49.5] },
      ports: [['top', 1, 'slot', 9.9, 20.9], ['top', 1, 'usb', 37.6], ['top', 1, 'hole', 55], ['top', 1, 'hole', 62.4], ['top', 0, 'hole', 55], ['top', 0, 'hole', 63], ['left', 0, 'hole', 47], ['right', 0, 'sim', 17.5, 38]],
      cover: { x0: 2.5, y0: 2.5, x1: 72.7, y1: 80, pts: [[2.5, 2.5, 6], [72.7, 2.5, 6], [72.7, 80, 0.9], [2.5, 80, 0.9]] }, hole: { x: 37.6, y: 6.9, r: 1.95 }, border: 3.3, screen: 5.6, rug: 20.2, inside: 'zflip7b',
    }),
    series: 7, inside: 'zflip7', lenses: [eye('wide26', 11.1, 11.1, 6.4, 0, 2.3), eye('main26', 25.2, 11.1, 6.4, 0, 2.3)], dots: [lamp(36.3, 11.1, 1.7, 0, 0.7)],
  };
  const fe = {
    ...flip([71.9, 85.1, 14.9], 82.2, {
      r: 10.6, glass: { x0: 0.95, y0: 1, x1: 70.95, y1: 79.2, r: [9.6, 9.6, 0.7, 0.7] }, glass2: { x0: 0.95, y0: 1, x1: 70.95, y1: 79, r: [9.6, 9.6, 0.7, 0.7] }, volume: [24, 42.7], side: [52.5, 66], ant: { side: [16.4, 67.5], top: [11.8, 60], flap: [8.9, 59.6] },
      ports: [['top', 1, 'slot', 12, 22], ['top', 1, 'usb', 36], ['top', 1, 'hole', 50.2], ['top', 1, 'hole', 57.2], ['top', 0, 'hole', 55.5], ['top', 0, 'hole', 63], ['right', 0, 'sim', 17.5, 38]],
      cover: { x0: 4.6, y0: 15.2, x1: 67.4, y1: 75.3, pts: [[4.6, 20.5, 2.6], [33.6, 20.5, 5], [39.4, 15.2, 5], [67.4, 15.2, 3.4], [67.4, 75.3, 3.4], [4.6, 75.3, 3.4]] }, hole: { x: 36, y: 7, r: 1.95 }, border: 3.6, screen: 6.4, rug: 20.4, inside: 'zflip7feb',
    }),
    series: 7, inside: 'zflip7fe', lenses: [eye('wide26', 10.5, 10.9, 5.95, 0, 1.9), eye('main26', 24, 10.9, 5.95, 0, 1.9)], dots: [lamp(35.2, 10.9, 1.7)],
  };
  fe.buttons[1] = { ...fe.buttons[1], flush: false };

  const graphite = c('Graphite', '#45464d', '#5c5d65', { top: '#74757e', wall: 'graphite' }), cream = c('Cream', '#fbfaf5', '#d9d7d0', { wall: 'cream' }), jet = c('Jetblack', '#29282d', '#38373d', { top: '#4a494f', wall: 'jet' }), mint = c('Mint', '#e1eeed', '#cfdcdb', { wall: 'teal' });
  return [
    p('z-fold8-ultra', 'Galaxy Z Fold8 Ultra', ultra, { codes: ['SM-F976'], colors: [graphite, cream, c('Violet Shadow', '#2f242e', '#463b46', { top: '#4c3f4c', wall: 'violet' }), c('Green Shadow', '#29302c', '#3b453f', { top: '#434e48', wall: 'green' })] }),
    p('z-fold8', 'Galaxy Z Fold8', fold8, { codes: ['SM-F971'], colors: [graphite, cream, c('Lavender', '#cfc8d8', '#bab3c4', { wall: 'lavender' }), c('Pistachio', '#c6d0d1', '#aebaba', { wall: 'pistachio' })] }),
    p('z-flip8', 'Galaxy Z Flip8', flip8, { codes: ['SM-F776'], colors: [graphite, cream, c('Pink', '#f8d2e4', '#e8c4d6', { wall: 'pink' }), c('Mint', '#e8eedd', '#d6ddcb', { wall: 'mint' })] }),
    p('z-fold7', 'Galaxy Z Fold7', fold7, { codes: ['SM-F966'], colors: [c('Blue Shadow', '#1a2a52', '#33426f', { top: '#33467e', wall: 'blue' }), c('Silver Shadow', '#bcbcbd', '#a5a5a8', { wall: 'silver' }), jet, mint] }),
    p('z-flip7', 'Galaxy Z Flip7', flip7, { codes: ['SM-F766'], colors: [c('Blue Shadow', '#1a2a52', '#33426f', { top: '#33467e', wall: 'blue' }), jet, c('Coralred', '#f3686a', '#dd5b60', { wall: 'coral' }), mint] }),
    p('z-flip7-fe', 'Galaxy Z Flip7 FE', fe, { codes: ['SM-F761'], colors: [c('Black', '#212122', '#2b2b2d', { top: '#3b3b3d', wall: 'black' }), c('White', '#f2f2f2', '#dedede', { wall: 'white' })] }),
  ];
}
