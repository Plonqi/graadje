/*
 * De achtergronden waarmee de Galaxy S24-serie, S23-serie, A56, A55 en A16 uit de doos komen, nagetekend.
 * Eenheid: een honderdste van de breedte van het beeld; de hoogte is dan ongeveer 216.
 */
const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const fade = (hex, a) => `rgba(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join()},${a})`;

function tools(g) {
  const lin = (x0, y0, x1, y1, ...st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, col]) => q.addColorStop(o, col)); return q; };
  const path = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.closePath(); };
  return {
    lin, path,
    all: (f) => { g.fillStyle = f; g.fillRect(-20, -20, 140, 270); },
    face(pts, f) { path(pts); g.fillStyle = f; g.fill(); g.strokeStyle = f; g.lineWidth = 0.25; g.stroke(); },
    line(pts, col, w) { g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.strokeStyle = col; g.lineWidth = w; g.stroke(); },
    clip(pts, fn) { g.save(); path(pts); g.clip(); fn(); g.restore(); },
    disc(x, y, r, fn) { g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); fn(); g.restore(); },
    glow(x, y, r, hex, a = 1, sx = 1, turn = 0) { g.save(); g.translate(x, y); g.rotate(turn); g.scale(sx, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, fade(hex, a)); q.addColorStop(0.5, fade(hex, a * 0.55)); q.addColorStop(1, fade(hex, 0)); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.restore(); },
    /** Glitters rond een punt, naar buiten toe minder. */
    dust(n, x, y, rx, ry, seed, col = '255,255,255', size = 0.3, turn = 0) {
      const r = rng(seed), c = Math.cos(turn), s = Math.sin(turn);
      for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * r() ** 0.4, u = Math.cos(a) * d * rx, v = Math.sin(a) * d * ry; g.fillStyle = `rgba(${col},${0.25 + r() * 0.7})`; g.beginPath(); g.arc(x + u * c - v * s, y + u * s + v * c, size * (0.35 + r() * 0.9), 0, 7); g.fill(); }
    },
  };
}
/** Zet het tekenvlak om naar honderdsten van het zichtbare beeld. */
function fit(g, W, H, bezel, draw) { const k = (W - bezel * 2) / 100; g.save(); g.translate(bezel, bezel); g.scale(k, k); draw(tools(g), (H - bezel * 2) / k); g.restore(); }

/* ---------- Galaxy S24 en S24+: drie glazen bollen ---------- */
const BOLS = {
  black: { bg: ['#85878b', '#a3a29f', '#8a8a8c'], a: ['#5c5f65', '#77797c', '#a09f9a'], rim: '#d6d182', b: ['#565960', '#8b8d92'], c: ['#4b4e57', '#6d7078', '#a7a8ad'], cut: '#3e4046' },
  gray: { bg: ['#d9d8d4', '#d3d0ca', '#c0bcb6'], a: ['#9b9892', '#aeaba6', '#d2d0c6'], rim: '#e9ea88', b: ['#8f8c83', '#b3b0a8'], c: ['#837f73', '#a29f95', '#d6d4ca'], cut: '#77746c' },
  violet: { bg: ['#dfe2fb', '#d5d3ee', '#c8c4d8'], a: ['#a5a7d2', '#b2b6e6', '#cfd3f4'], rim: '#fdf9b0', b: ['#989bc9', '#bfc2e4'], c: ['#777aa3', '#9a9ec8', '#d3d7f0'], cut: '#8386b8' },
  yellow: { bg: ['#f7f2d2', '#f4e9cf', '#e3d3ae'], a: ['#bfb07c', '#cabb78', '#e8dba8'], rim: '#f1cb66', b: ['#ae9d6d', '#d2c291'], c: ['#8b7852', '#ae9a70', '#e4d2ab'], cut: '#a08f58' },
};
export function s24Wall(g, W, H, bezel, kind) {
  const q = BOLS[kind] ?? BOLS.black;
  fit(g, W, H, bezel, ({ lin, all, face, disc, glow, dust, line }, h) => {
    all(lin(0, 0, 60, h, [0, q.bg[0]], [0.45, q.bg[1]], [1, q.bg[2]]));
    const ball = (x, y, r, fill, edge = 0.5) => { disc(x, y, r, fill); g.beginPath(); g.arc(x, y, r, 0, 7); g.strokeStyle = lin(x - r, y - r, x + r, y + r, [0, `rgba(255,255,255,${edge * 0.4})`], [0.6, `rgba(255,255,255,${edge * 0.8})`], [1, `rgba(255,255,255,${edge})`]); g.lineWidth = 0.35; g.stroke(); };
    ball(72.3, -18.4, 47.3, () => { all(lin(72, -18, 60, 30, [0, q.b[0]], [1, q.b[1]])); glow(90, 4, 40, q.b[0], 0.8); face([[62, 16], [70, 6], [96, 24], [74, 30], [50, 27]], fade('#ffffff', 0.1)); face([[96, 0], [84, 14], [104, 28]], fade('#ffffff', 0.08)); });
    ball(21.5, 88.8, 69.8, () => {
      all(lin(10, 20, 40, 158, [0, q.a[0]], [0.5, q.a[1]], [1, q.a[2]])); glow(8, 58, 60, q.a[0], 0.75); glow(26, 128, 42, '#ffffff', 0.34);
      face([[67.3, 47.4], [82, 70], [74, 104], [48, 112], [30, 84]], fade('#ffffff', 0.07)); face([[30, 62], [55, 80], [40, 92], [12, 124], [-4, 118]], fade('#ffffff', 0.05));
      // Halve maan van geel licht langs de rechterrand
      const m = g.createRadialGradient(10, 74, 48, 14, 80, 80); m.addColorStop(0, fade(q.rim, 0)); m.addColorStop(0.45, fade(q.rim, 0.28)); m.addColorStop(0.75, fade(q.rim, 0.85)); m.addColorStop(1, fade(q.rim, 1)); g.fillStyle = m; g.fillRect(-60, 20, 160, 150); glow(60, 34, 22, q.a[0], 0.6);
      // Vouw in het glas
      face([[67.3, 47.4], [55.1, 80], [66, 79]], lin(68, 50, 56, 80, [0, fade(q.cut, 0.1)], [0.5, fade(q.cut, 0.75)], [1, fade(q.cut, 0.35)])); face([[67.3, 47.4], [66, 79], [78, 74]], fade('#ffffff', 0.12)); face([[66, 77], [72.5, 80], [73, 88]], fade(q.cut, 0.4));
      dust(520, 75, 78, 14, 36, 5, '255,255,235', 0.3, -0.05); dust(560, 26, 122, 34, 24, 9, '255,255,255', 0.42); dust(30, 24, 124, 34, 22, 19, '255,255,255', 0.9);
    }, 0.8);
    dust(110, 88, 74, 11, 40, 13, '255,255,255', 0.26);
    ball(103.4, 237.4, 99.4, () => { all(lin(30, 236, 96, 176, [0, q.c[2]], [0.34, q.c[1]], [0.75, q.c[0]])); glow(100, 176, 50, q.c[0], 0.7); glow(24, 214, 34, q.c[2], 0.7); face([[52, 160], [100, 138], [100, 154], [64, 176], [58, 172]], fade(q.c[0], 0.3)); dust(900, 58, 166, 32, 13, 3, '255,255,250', 0.3, -0.42); dust(320, 30, 190, 12, 34, 4, '255,255,250', 0.28, 0.5); dust(200, 84, 200, 26, 16, 8, '255,255,250', 0.34); line([[52, 163], [70, 173], [62, 178]], fade('#ffffff', 0.12), 0.4); }, 0.45);
  });
}

/* ---------- Galaxy S24 Ultra: geslepen kristal ---------- */
const STONE = {
  gray: { bg: ['#8b8985', '#bdb0a4', '#cfc6b8'], dark: '#28242c', mid: '#8a8480', light: '#ddd9dd', warm: '#e2d7bd', deep: '#1b1206', edge: '#5c5470', spark: '#ead9b4' },
  black: { bg: ['#7c838a', '#9ba2a9', '#c4cac9'], dark: '#1d2225', mid: '#6f7a82', light: '#d6dae4', warm: '#ccdbd8', deep: '#0a0c14', edge: '#2f8f86', spark: '#9fe6d6' },
  violet: { bg: ['#65658a', '#8a8ca6', '#b9b9c4'], dark: '#231f33', mid: '#7a7596', light: '#d9d3e6', warm: '#c9c9e8', deep: '#130e16', edge: '#6a4fa6', spark: '#d8d2ff' },
  yellow: { bg: ['#8c8468', '#b3a883', '#cdbf97'], dark: '#2b2917', mid: '#8b866c', light: '#dcd3c2', warm: '#dedcae', deep: '#2a1c02', edge: '#c8842c', spark: '#f6e7a8' },
};
export function s24UltraWall(g, W, H, bezel, kind) {
  const q = STONE[kind] ?? STONE.gray;
  fit(g, W, H, bezel, ({ lin, all, face, clip, glow, dust, line }, h) => {
    all(lin(80, 0, 90, h, [0, q.bg[0]], [0.5, q.bg[1]], [1, q.bg[2]]));
    const M = [45.8, 60.4], T = [46.2, -1], L = [-1, 36.4], R = [86.8, 50.6], E = [83.4, 80], D = [73.6, 176], C = [65.2, 171.2], B = [0, 170.6];
    // Boven, links van de naad
    const f1 = [[-1, -1], T, M, L]; face(f1, lin(0, 0, 46, 40, [0, '#8d8894'], [0.5, q.mid], [1, q.dark])); clip(f1, () => { glow(16, 16, 34, q.light, 0.8, 0.42, 0.75); glow(30, 6, 34, q.dark, 0.85, 0.4, 0.4); glow(6, 34, 26, q.dark, 0.7, 1, 0.4); glow(44, 34, 20, q.light, 0.5, 0.5); glow(40, 54, 18, q.dark, 0.7); });
    // Boven, rechts van de naad
    const f2 = [T, [60, -1], R, M]; face(f2, lin(46, 10, 86, 46, [0, q.dark], [0.5, q.mid], [1, q.warm])); clip(f2, () => { glow(50, 28, 28, q.dark, 0.95, 0.6, 0.6); glow(63, 8, 26, q.light, 0.75, 0.5, -0.5); glow(56, 52, 16, q.light, 0.5, 1.4, -0.3); glow(80, 44, 20, q.edge, 0.6); glow(70, 30, 16, q.warm, 0.6, 0.5, -0.6); });
    // Het grote lichte vlak links
    const f3 = [L, M, B]; face(f3, lin(6, 40, 14, 150, [0, q.light], [0.42, '#a9a4a6'], [0.62, q.mid], [1, q.dark])); clip(f3, () => { glow(34, 62, 30, q.light, 0.9); glow(2, 92, 24, q.dark, 0.6, 0.7); glow(22, 100, 22, q.light, 0.35, 0.5, 0.5); });
    // Midden: van donker naar licht
    const f4 = [M, B, C]; face(f4, lin(46, 62, 34, 172, [0, q.deep], [0.34, q.dark], [0.5, '#8d877c'], [0.72, q.light], [1, q.mid])); clip(f4, () => { glow(46, 80, 26, q.deep, 0.95); glow(46, 104, 26, q.deep, 0.5); glow(34, 146, 40, q.light, 0.55); });
    // Rechts: smal lang vlak
    const f5 = [M, R, [86.6, 62], E]; face(f5, lin(48, 60, 86, 70, [0, q.mid], [0.35, q.dark], [0.8, q.deep], [1, q.edge])); clip(f5, () => { glow(60, 62, 14, q.light, 0.35, 1, -0.4); glow(86, 64, 13, q.edge, 0.8, 0.5); });
    const f6 = [M, E, D, C]; face(f6, lin(50, 70, 74, 170, [0, q.light], [0.25, '#b9b4b0'], [0.55, q.mid], [0.8, q.warm], [1, q.edge])); clip(f6, () => { glow(74, 110, 30, q.light, 0.7, 0.4); glow(66, 140, 30, q.warm, 0.8, 0.35); glow(78, 84, 22, q.dark, 0.7, 0.5, 0.2); });
    // Onderkant
    const f7 = [B, C, D, [-1, 200]]; face(f7, lin(10, 170, 30, 206, [0, q.dark], [0.25, q.mid], [0.6, q.light], [1, q.light])); clip(f7, () => { glow(56, 176, 20, q.light, 0.8, 1.6, 0.2); glow(6, 174, 20, q.dark, 0.6, 1.8); });
    face([D, [-1, 199], [-1, h + 1], [22, h + 1]], lin(20, 190, 30, h, [0, q.light], [0.5, q.mid], [1, q.warm])); face([D, [21, h + 1], [58, h + 1]], lin(70, 180, 40, h, [0, q.spark], [0.3, q.mid], [1, q.dark]));
    for (const [a, b, w] of [[T, M, 0.7], [M, R, 0.5], [M, E, 0.35], [M, C, 0.4], [M, B, 0.3], [L, M, 0.6], [B, C, 0.35], [C, D, 0.6], [E, D, 0.45], [R, [60, -1], 0.4], [D, [22, h], 0.3], [D, [58, h], 0.35], [R, E, 0.4]]) line([a, b], 'rgba(255,255,255,.55)', w);
    glow(46, 60.6, 5, '#ffffff', 0.6); glow(73, 175, 9, '#ffffff', 0.75); dust(520, 84, 47, 16, 16, 5, '255,250,238', 0.26); dust(260, 78, 180, 16, 30, 7, '255,250,238', 0.26); dust(60, 88, 100, 8, 60, 9, '255,250,238', 0.2);
  });
}

/* ---------- Galaxy S23-serie: gloeiende bol op zwart ---------- */
const MOON = {
  black: { glow: '#2733b4', top: '#12143c', hi: '#2f37b4', mid: '#8a82be', warm: '#c0a3a2', pale: '#b7b6c4', low: '#5a5cb4', ring: '#4653dc' },
  cream: { glow: '#8a5418', top: '#2a1408', hi: '#9c4a22', mid: '#d88a4a', warm: '#d99a4e', pale: '#d8c690', low: '#c2a040', ring: '#b8762c' },
  green: { glow: '#5a7a1e', top: '#141c06', hi: '#4c5a14', mid: '#a89440', warm: '#bfa25a', pale: '#c6c6a0', low: '#a8ac62', ring: '#7f9c34' },
  lavender: { glow: '#5a3fb0', top: '#24102e', hi: '#8c3c92', mid: '#b05c86', warm: '#b8806a', pale: '#d0b2c8', low: '#a07ac0', ring: '#7a5ae0' },
};
export function s23Wall(g, W, H, bezel, kind) {
  const q = MOON[kind] ?? MOON.black;
  fit(g, W, H, bezel, ({ lin, all, disc, glow, dust }, h) => {
    all('#020204'); const x = 18.9, y = 99.6, r = 73.4;
    const halo = g.createRadialGradient(x, y, r * 0.86, x, y, r * 1.4); halo.addColorStop(0, fade(q.glow, 0.95)); halo.addColorStop(0.32, fade(q.glow, 0.62)); halo.addColorStop(0.66, fade(q.glow, 0.18)); halo.addColorStop(1, fade(q.glow, 0)); g.fillStyle = halo; g.fillRect(-20, -20, 140, 260); glow(10, 174, 44, q.glow, 0.75, 1.5);
    disc(x + 4.6, y - 0.6, r + 0.2, () => { g.fillStyle = lin(60, 30, 98, 120, [0, fade(q.ring, 0.25)], [0.4, fade(q.ring, 0.95)], [0.8, fade(q.ring, 0.7)], [1, fade(q.pale, 0.55)]); g.fillRect(-20, 20, 140, 160); });
    disc(x, y, r, () => {
      all(lin(20, 26, 34, 174, [0, q.top], [0.05, q.top], [0.17, q.hi], [0.32, q.mid], [0.55, q.warm], [0.8, q.low], [1, q.glow]));
      glow(66, 112, 54, q.pale, 0.95); glow(44, 140, 48, q.pale, 0.7); glow(4, 92, 38, q.warm, 0.7); glow(30, 26, 40, q.top, 0.8, 1.7); glow(0, 172, 40, q.glow, 0.7, 1.4); glow(80, 70, 26, q.mid, 0.4);
    });
    g.beginPath(); g.arc(x, y, r, -1.2, 1); g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 0.35; g.stroke();
    dust(900, 34, 182, 40, 22, 5, '232,226,240', 0.22, -0.1); dust(260, 60, 24, 34, 12, 7, '232,226,240', 0.16, 0.5);
  });
}

/* ---------- Galaxy A56: roze en groene heuvels ---------- */
export function a56Wall(g, W, H, bezel) {
  fit(g, W, H, bezel, ({ lin, all, disc, glow }, h) => {
    all(lin(0, 0, 0, h, [0, '#5d9f80'], [0.4, '#5d9f80'], [0.5, '#a9cf7a'], [0.68, '#fbe2b2'], [0.8, '#f6d98c'], [1, '#f0cc62'])); glow(98, 122, 22, '#8fc276', 0.9, 0.7); glow(98, 142, 26, '#fde4b4', 0.9); glow(-4, 156, 24, '#a9d07c', 0.95); glow(4, 180, 24, '#f2cf6e', 0.9);
    disc(23.8, 69.5, 82, () => { all(lin(20, 0, 36, 150, [0, '#5cb272'], [0.22, '#6fbc70'], [0.44, '#bdd07c'], [0.6, '#eacdb4'], [0.78, '#f8c0cb'], [1, '#f790a0'])); glow(96, 8, 60, '#5cb67a', 0.9); glow(0, 30, 44, '#62b46c', 0.8); glow(88, 74, 34, '#cfd47c', 0.8); glow(52, 112, 38, '#fbc4d4', 0.95, 1.3); glow(36, 144, 40, '#f98b9b', 0.6, 2); });
    g.beginPath(); g.moveTo(-2, 186); g.lineTo(42, 149); g.bezierCurveTo(54, 140.4, 78, 138, 102, 151.6); g.lineTo(102, h + 4); g.lineTo(-2, h + 4); g.closePath();
    g.save(); g.clip(); all(lin(40, 138, 74, h, [0, '#f98ca4'], [0.12, '#f9a49f'], [0.34, '#efc292'], [0.6, '#b9c982'], [1, '#83bf78'])); glow(92, 214, 60, '#83bf7a', 0.9); glow(0, 200, 30, '#f9a8a0', 0.75); glow(24, 172, 26, '#fa98a6', 0.7, 1.6, -0.7); g.restore();
  });
}

/* ---------- Galaxy A55: kristal met sterrennevel ---------- */
export function a55Wall(g, W, H, bezel) {
  fit(g, W, H, bezel, ({ lin, all, face, clip, glow, dust, line }, h) => {
    all(lin(60, 0, 40, h, [0, '#e2f1f3'], [0.5, '#d4edf2'], [1, '#d3eaf6'])); face([[0, 190], [84, 168], [30, h + 2], [-2, h + 2]], lin(0, 190, 60, h, [0, '#8f97a8'], [0.4, '#c3ccd6'], [1, '#dfeaf2']));
    const top = [30, 5], ur = [43, 9], a = [55, 46], b = [89.6, 46], c = [38, 80], d = [90, 70], e = [85, 125], f = [44, 121], low = [-2, 189], end = [83, 170];
    const cells = [
      [[[-2, 34], top, ur, a, c, [-2, 88]], ['#5a74e6', '#2b46c4', '#3a2fb6'], [[8, 40, 26, '#a8c0f8'], [30, 26, 24, '#1f3cba'], [22, 70, 24, '#2318a0'], [-2, 78, 20, '#6e92f0'], [34, 12, 14, '#7f9af0']]],
      [[ur, b, a], ['#6c86ee', '#a65ae6', '#c77ef0'], [[64, 34, 18, '#c05cf0'], [50, 26, 14, '#7aa0f2'], [84, 48, 12, '#d6b0ea']]],
      [[a, b, d, c], ['#5a34d0', '#8a48e0', '#6e4cd8'], [[74, 52, 16, '#c06ae8'], [50, 72, 16, '#3a18b4'], [84, 66, 10, '#8c6ae6']]],
      [[c, d, e, f], ['#4a28c4', '#6a34d2', '#f2c4d8'], [[56, 88, 22, '#3416ac'], [80, 116, 18, '#ffd4dc'], [50, 112, 16, '#8f7ce8'], [82, 84, 16, '#7a30d0']]],
      [[[-2, 88], c, f, low, [-2, 190]], ['#a9b4f0', '#d3cdea', '#b0b8d4'], [[14, 122, 28, '#f2dce6'], [28, 100, 20, '#6e78e2'], [10, 96, 14, '#c4d4f8'], [8, 160, 24, '#9aa4c0'], [30, 140, 16, '#9c9ae0'], [2, 178, 16, '#8f9aa8']]],
      [[f, e, end, [42, 184], low], ['#a08ae0', '#d0b4dc', '#8fd0ee'], [[70, 146, 20, '#d7aec8'], [48, 168, 20, '#7fdcf4'], [24, 178, 18, '#a8f0dc'], [60, 130, 16, '#b48ae8'], [76, 166, 14, '#96b8ee'], [34, 160, 16, '#dcd4f2']]],
      [[b, [92, 70], [90, 126], e, d], ['#b090d8', '#d8c8ee', '#e6eef6'], []], [[e, [90, 126], [84, 172], end], ['#c8d0f0', '#a6c4ea', '#cfe2f0'], []],
    ];
    for (const [pts, [p, q, r], spots] of cells) { face(pts, lin(pts[0][0], pts[0][1], pts[2][0], pts[2][1], [0, p], [0.5, q], [1, r])); clip(pts, () => { for (const [x, y, s, col] of spots) glow(x, y, s, col, 0.95); }); }
    for (const [p, w, t] of [[[top, ur, a, b], 0.5, 0.55], [[a, c, d], 0.45, 0.5], [[c, f, e, d], 0.6, 0.6], [[f, low, end, e], 0.8, 0.7], [[[-2, 88], [8, 86], c], 0.5, 0.5], [[b, d, e], 0.7, 0.7], [[[-2, 34], top], 0.6, 0.5]]) { line(p, `rgba(240,240,255,${t})`, w); line(p.map(([x, y]) => [x + 0.5, y + 0.6]), 'rgba(40,20,120,.3)', w * 0.6); }
    glow(8, 88, 8, '#ffffff', 0.7); glow(80, 120, 9, '#fff0f4', 0.8); dust(420, 58, 72, 34, 44, 5, '255,255,255', 0.3); dust(160, 40, 140, 40, 40, 6, '255,255,255', 0.26); dust(220, 66, 28, 30, 18, 8, '120,150,250', 0.24, 0.6); dust(70, 90, 40, 9, 40, 9, '120,150,250', 0.2);
  });
}

/* ---------- Galaxy A16: geslepen vlakken in turkoois ---------- */
export function a16Wall(g, W, H, bezel) {
  fit(g, W, H, bezel, ({ lin, all, face }, h) => {
    all(lin(90, 0, 40, h, [0, '#b4f2e6'], [0.5, '#d6fdf6'], [0.75, '#c4f6ec'], [1, '#8fe3d8']));
    const M = [40, 76], T = [64, -2], R1 = [92.6, 49], R2 = [94, 107], K = [80, 45], B = [17, 148], S = [25, 182];
    face([[-2, 41], [-2, -2], T, [66, 2], K, M], lin(10, 0, 50, 76, [0, '#4fb6e6'], [0.5, '#3aa8da'], [1, '#2fb4d2'])); face([T, [66, -2], R1, K], lin(66, 0, 90, 48, [0, '#2f9cd0'], [1, '#3a9ed8'])); face([K, R1, R2], lin(82, 46, 94, 106, [0, '#58b6d8'], [0.5, '#a4d8b8'], [1, '#e6ee8c']));
    face([[-2, 41], M, B, [-2, 146]], lin(4, 44, 14, 146, [0, '#2fa2d0'], [0.45, '#36bcd2'], [1, '#58dcc6'])); face([M, K, R2, B], lin(38, 62, 84, 116, [0, '#5ccbe6'], [0.36, '#a9bcc0'], [0.6, '#dccf96'], [0.85, '#eef088'], [1, '#e2f08e'])); { const q = g.createLinearGradient(22, 146, 50, 100); q.addColorStop(0, 'rgba(92,230,206,1)'); q.addColorStop(1, 'rgba(92,230,206,0)'); g.beginPath(); [M, K, R2, B].forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.fillStyle = q; g.fill(); }
    face([[-2, 145], B, S, [-2, 169]], lin(0, 146, 24, 182, [0, '#52dcc4'], [1, '#48cfae'])); face([B, R2, S], lin(20, 176, 94, 108, [0, '#54d6ac'], [0.5, '#8ce094'], [1, '#c8ee94']));
    face([[69, 165], [100, 156], [100, 190], [92.4, 187]], lin(70, 162, 100, 188, [0, '#8ee69a'], [1, '#6fd8b0'])); face([[69, 165], [92.4, 187], [82, h + 2], [56, h + 2]], lin(70, 166, 70, h, [0, '#6cc4d8'], [0.5, '#4fa6e6'], [1, '#3f94e4'])); face([[92.4, 187], [102, 190], [102, h + 2], [82, h + 2]], lin(90, 188, 100, h, [0, '#3f9ae2'], [1, '#3a86dc']));
  });
}

export const samsungWall = { s24: s24Wall, s24u: s24UltraWall, s23: s23Wall, a56: a56Wall, a55: a55Wall, a16: a16Wall };
/** Is de achtergrond licht, dan een donkere klok. */
export const darkClockSamsung = (wall, kind) => (wall === 's24' && kind !== 'black') || wall === 'a55';
