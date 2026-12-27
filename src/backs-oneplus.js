/* Ruggen van de OnePlussen: mat glas, geborsteld metaal, marmer en garen. Getekend in mm, van achteren gezien. */
const random = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const TAU = Math.PI * 2;
/** Fijne korrel van gezandstraald glas; `n` spikkels van `r` mm. */
const frost = (g, W, H, light, dark, n = 60000, r = 0.13) => { const rnd = random(77017); for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? light : dark; g.fillRect(rnd() * W, rnd() * H, r, r); } };
/** Zachte schaduw achter een wit logo, anders valt het weg. */
const dusk = (g, x, y, a) => { const q = g.createRadialGradient(x, y, 2, x, y, 17); q.addColorStop(0, `rgba(118,122,130,${a})`); q.addColorStop(0.45, `rgba(118,122,130,${a * 0.6})`); q.addColorStop(1, 'rgba(118,122,130,0)'); g.fillStyle = q; g.fillRect(x - 17, y - 17, 34, 34); };
/** Zachte plooien, als licht dat over melkglas valt. */
function drift(g, W, H, seed, n, light, dark) {
  const rnd = random(seed);
  for (let i = 0; i < n; i++) {
    const x = (i / n) * W * 1.7 - W * 0.5 + rnd() * 12, bend = 10 + rnd() * 16, w = 2.5 + rnd() * 9;
    const p = (d) => [[x + d, -8], [x + bend + d * 1.6, H * 0.3], [x + bend * 0.7 + d * 0.5, H * 0.52], [x + 34 + bend + d * 1.3, H + 8]];
    const a = p(0), b = p(w), q = g.createLinearGradient(x, 0, x + w * 1.6, -w * 0.9), c = i % 3 === 2 ? light : dark;
    q.addColorStop(0, `rgba(${c[0]},${c[1]})`); q.addColorStop(1, `rgba(${c[0]},0)`); g.save(); g.filter = `blur(${(1.2 + rnd() * 1.6) * 8}px)`; g.fillStyle = q;
    g.beginPath(); g.moveTo(...a[0]); g.bezierCurveTo(...a[1], ...a[2], ...a[3]); g.lineTo(...b[3]); g.bezierCurveTo(...b[2], ...b[1], ...b[0]); g.fill(); g.restore();
  }
}
/** Leernerf: kleine bobbels met licht aan de bovenkant en schaduw eronder. */
function hide(g, W, H, light, dark, k = 12) {
  const rnd = random(2025), bump = (col, dy) => { const c = document.createElement('canvas'); c.width = c.height = 24; const q = c.getContext('2d'), s = q.createRadialGradient(12, 12 + dy, 0, 12, 12 + dy, 9); s.addColorStop(0, `rgba(${col[0]},${col[1]})`); s.addColorStop(1, `rgba(${col[0]},0)`); q.fillStyle = s; q.fillRect(0, 0, 24, 24); return c; };
  const [a, b] = [bump(light, -3), bump(dark, 3)];
  for (let i = 0; i < 42000; i++) { const x = rnd() * W, y = rnd() * H, w = 0.6 + rnd() * 0.7, h = w * (0.6 + rnd() * 0.4); g.drawImage(b, x - w / 2, y - h / 2 + 0.12, w, h); g.drawImage(a, x - w / 2, y - h / 2 - 0.06, w, h); }
}
export const ONEPLUS_ART = {
  hide: Object.assign((g, W, H) => hide(g, W, H, ['150,174,220', 0.085], ['8,16,40', 0.13]), { k: 12 }),
  hideWhite: Object.assign((g, W, H) => hide(g, W, H, ['255,255,255', 0.2], ['140,142,150', 0.05]), { k: 12 }),
  frost: Object.assign((g, W, H) => frost(g, W, H, 'rgba(255,255,255,.06)', 'rgba(60,60,70,.022)', 70000, 0.1), { k: 10 }),
  frostDark: Object.assign((g, W, H) => frost(g, W, H, 'rgba(255,255,255,.03)', 'rgba(0,0,0,.08)', 70000, 0.1), { k: 10 }),
  // Astral Trail van de 13R: krassen in cirkels rond de camera
  spin: Object.assign((g, W, H) => {
    const rnd = random(4242); for (let i = 0; i < 16000; i++) { const r = 20 + rnd() * 150, a = rnd() * TAU, l = 0.12 + rnd() * 0.75; g.beginPath(); g.arc(29.6, 31.4, r, a, a + l); g.lineWidth = 0.04 + rnd() * 0.08; g.strokeStyle = i % 2 ? `rgba(255,255,255,${0.02 + rnd() * 0.1})` : `rgba(70,60,56,${0.01 + rnd() * 0.045})`; g.stroke(); }
    const q = g.createConicGradient(0.5, 29.6, 31.4); [[0, 0], [0.09, 0.2], [0.18, 0], [0.3, 0.1], [0.42, 0], [1, 0]].forEach(([o, v]) => q.addColorStop(o, `rgba(255,255,255,${v})`)); g.fillStyle = q; g.fillRect(0, 0, W, H);
  }, { k: 12 }),
  sands: Object.assign((g, W, H) => { drift(g, W, H, 9001, 7, ['255,255,255', 0.75], ['206,200,192', 0.3]); frost(g, W, H, 'rgba(255,255,255,.1)', 'rgba(120,110,100,.03)'); dusk(g, 38.5, 81.5, 0.07); }, { k: 8 }),
  mist: Object.assign((g, W, H) => { drift(g, W, H, 1207, 15, ['255,255,255', 0.85], ['196,203,211', 0.42]); drift(g, W, H, 60607, 6, ['246,236,222', 0.6], ['208,214,221', 0.3]); frost(g, W, H, 'rgba(255,255,255,.1)', 'rgba(110,118,128,.03)'); dusk(g, 39.5, 81, 0.2); }, { k: 8 }),
  // Electric Violet van de 15R: fijne draden van boven naar onder, met een geweven baan achter het logo
  thread: Object.assign((g, W, H) => {
    const rnd = random(1515); for (let x = 0; x < W; x += 0.16) { const y = rnd() * H, l = H * (0.2 + rnd() * 0.8); g.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${0.04 + rnd() * 0.15})` : `rgba(92,80,140,${0.03 + rnd() * 0.09})`; g.fillRect(x, y - l / 2, 0.1, l); }
    const x0 = 30, x1 = 50, weave = (path) => { g.save(); g.beginPath(); path.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.clip(); for (let y = 0, j = 0; y < H; y += 0.62, j++) for (let x = x0; x < x1; x += 1.05) { const f = Math.min(1, (x - x0) / 5, (x1 - x) / 3); g.fillStyle = `rgba(246,243,255,${0.4 * Math.max(0, f)})`; g.fillRect(x + (j % 2) * 0.52, y, 0.56, 0.3); } g.restore(); };
    weave([[x0, 22], [x1, 34], [x1, 50], [x0, 38]]); weave([[x0, 75], [x1, 75], [x1, 92], [x0, 92]]); weave([[x0, 96], [x1, 96], [x1, 116], [x0, 116]]); weave([[x0, 121], [x1, 134], [x1, 152], [x0, 139]]);
  }, { k: 12 }),
};
