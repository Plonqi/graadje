/*
 * Onderdelen die alleen iPhones hebben: eilanden die vloeiend uit de rug omhoog lopen, lenzen in een metalen ring,
 * de flits, het gaasje van de microfoon, de lidar en de gaatjes langs de onderrand.
 */
import * as THREE from 'three';
import { outline, sweep, slab, arc, disc, lensDisc, canvasTexture } from './shapes.js';

const V = (x) => new THREE.Color(x);

/* ---------- Lenzen ---------- */
// [put, kleur van de put rechtsonder, glas, kleuren van de weerkaatsing linksboven en rechtsonder, ribbels, lamellen]
const EYES = {
  '14wide': [0.46, '#15233a', 0.23, '#5fd0e6', '#7a6cf0'], '14main': [0.56, '#152036', 0.31, '#3fb0a6', '#7a5cf0'], '14tele': [0.62, '#13263f', 0.27, '#59b8e8', '#4a5cd8'],
  '15wide': [0.66, '#24242b', 0.2, '#8d8cf8', '#6a4a86', 1], '15main': [0.53, '#2a2938', 0.27, '#7f86d8', '#6a4a56'], '15tele': [0.4, '#23232f', 0.27, '#5a78d0', '#6a4a56'],
  '16wide': [0.7, '#26252e', 0.19, '#7f8cff', '#7a4a7a', 1], '16main': [0.55, '#2b2a38', 0.27, '#8d90d8', '#c07a62'], '16tele': [0.44, '#262536', 0.39, '#4a5a96', '#8a6a78'],
  '18wide': [0.7, '#26252e', 0.19, '#7f8cff', '#7a4a7a', 1], '18main': [0.67, '#2b2a37', 0.27, '#6f74b0', '#8a5a5c', 0, 1], '18tele': [0.44, '#262536', 0.38, '#4a5a96', '#8a6a78'],
};
export function appleEye(cache, id) {
  if (cache[id]) return cache[id];
  const [well, tint, iris, hi, lo, ribs, blades] = EYES[id];
  return (cache[id] = canvasTexture(512, 512, (g, s) => {
    const c = s / 2, rnd = (r, fill, dx = 0, dy = 0) => { g.beginPath(); g.arc(c + dx * c, c + dy * c, r * c, 0, 7); g.fillStyle = fill; g.fill(); };
    const line = (r, col, w) => { g.beginPath(); g.arc(c, c, r * c, 0, 7); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
    const lin = (r, a, b, d) => { const q = g.createLinearGradient(c - r * c * 0.7, c - r * c * 0.75, c + r * c * 0.7, c + r * c * 0.75); q.addColorStop(0, a); q.addColorStop(0.5, b); q.addColorStop(1, d); return q; };
    rnd(1, '#232325'); line(0.985, 'rgba(255,255,255,.2)', 3); line(0.93, 'rgba(0,0,0,.55)', 5);
    rnd(well, lin(well, '#121216', '#25252e', V(tint).multiplyScalar(1.7).getStyle())); line(well, 'rgba(255,255,255,.05)', 2);
    if (ribs) for (let r = well * 0.94; r > iris * 1.9; r -= 0.036) line(r, r > well * 0.8 ? 'rgba(0,0,0,.28)' : 'rgba(255,255,255,.028)', 3);
    if (blades) { // hoofdcamera van de 18 Pro: zes lamellen om de opening
      g.save(); g.translate(c, c); g.strokeStyle = 'rgba(150,140,170,.4)'; g.lineWidth = 2;
      for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(-iris * c * 0.9, -iris * c * 1.12); g.quadraticCurveTo(iris * c * 0.7, -iris * c * 1.32, iris * c * 1.55, -iris * c * 0.5); g.stroke(); }
      g.restore();
    }
    rnd(iris * 1.32, '#0c0c12'); rnd(iris * 1.08, '#050508');
    rnd(iris, lin(iris, '#0f1430', '#0a0a18', '#1d1226'));
    // Weerkaatsing: koel linksboven, warm rechtsonder, met een klein scherp lichtpuntje
    g.save(); g.beginPath(); g.arc(c, c, iris * c, 0, 7); g.clip();
    const glow = (x, y, r, col, a) => { const q = g.createRadialGradient(c + x * iris * c, c + y * iris * c, 0, c + x * iris * c, c + y * iris * c, r * iris * c); q.addColorStop(0, col); q.addColorStop(1, `${col}00`); g.globalAlpha = a; g.fillStyle = q; g.fillRect(0, 0, s, s); g.globalAlpha = 1; };
    glow(-0.42, -0.36, 0.95, hi, 0.75); glow(0.5, 0.5, 0.8, lo, 0.6); if (id[1] === '4') { glow(0.62, 0.1, 0.7, lo, 0.85); glow(-0.72, 0.1, 0.6, hi, 0.75); }
    g.restore(); rnd(iris * 0.34, 'rgba(4,4,12,.85)');
    rnd(iris * 0.13, 'rgba(255,255,255,.92)', -iris * 0.34, -iris * 0.4); rnd(iris * 0.08, 'rgba(255,220,240,.7)', iris * 0.4, iris * 0.44); line(iris * 0.99, 'rgba(255,255,255,.1)', 2);
  }));
}

/** De flits: matglas met kringen en een warm lampje in het midden. */
function lamp(cache) {
  return (cache.lampApple ??= canvasTexture(256, 256, (g, s) => {
    const c = s / 2, q = g.createRadialGradient(c, c, 0, c, c, c); [[0, '#ecd9c6'], [0.12, '#e6d8cc'], [0.24, '#d9d5d2'], [0.6, '#e4e2e0'], [0.86, '#efeeed'], [1, '#d2d0ce']].forEach(([o, k]) => q.addColorStop(o, k)); g.fillStyle = q; g.fillRect(0, 0, s, s);
    for (let r = 0.94; r > 0.16; r -= 0.075) { g.beginPath(); g.arc(c, c, r * c, 0, 7); g.strokeStyle = 'rgba(120,112,106,.2)'; g.lineWidth = 2.4; g.stroke(); g.beginPath(); g.arc(c, c, (r - 0.03) * c, 0, 7); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 2.4; g.stroke(); }
    g.beginPath(); g.arc(c * 0.93, c * 0.93, c * 0.12, 0, 7); g.fillStyle = 'rgba(255,248,238,.9)'; g.fill();
  }));
}
/** Glas dat zijn eigen tekening houdt, met een zachte spiegeling erover. */
const glow = (map, own, coat) => new THREE.MeshPhysicalMaterial({ map, color: '#8a8a8a', emissive: '#ffffff', emissiveMap: map, emissiveIntensity: own, roughness: 0.4, specularIntensity: 0.25, clearcoat: coat, clearcoatRoughness: 0.03 });

/* ---------- Eiland, lenzen en puntjes ---------- */
export function buildApple(ph, color, { add, group, optics, X, Y, B, W, H, M, outside, tex, studio, look }) {
  const L = {
    back: outside({ ...look, vertexColors: true, color: '#ffffff' }, 1, true),
    top: outside({ color: studio(color.island ?? color.back), map: tex.sheen, metalness: 0.05, roughness: ph.islands[0]?.gloss ? 0.16 : 0.44, clearcoat: ph.islands[0]?.gloss ? 1 : 0.2, clearcoatRoughness: 0.05 }, 1, true),
    band: outside({ color: studio(color.band ?? color.back), metalness: 0.12, roughness: 0.5 }),
    ring: outside({ color: studio(color.ring ?? color.frame, 1.3), metalness: ph.polish ? 0.92 : 0.55, roughness: ph.polish ? 0.12 : 0.34 }, 0.6),
    flash: glow(lamp(tex.eyes), 0.78, 0.3),
    dark: outside({ color: '#111113', metalness: 0.1, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.02 }, 0.7, true),
    hole: outside({ color: V(color.island ?? color.back).multiplyScalar(0.12), roughness: 0.7 }, 0.6), rim: outside({ color: V(color.island ?? color.back).lerp(V('#000000'), 0.35), metalness: 0.3, roughness: 0.4 }, 0.8),
  };
  /** Laat de lichtval op de rug doorlopen over het eiland. */
  const sheenUV = (geo, x, y) => { const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + x) / W + 0.5, (p.getY(i) + y) / H + 0.5); return geo; };
  for (const i of ph.islands) {
    const w = i.x1 - i.x0, h = i.y1 - i.y0, x = X((i.x0 + i.x1) / 2), y = Y((i.y0 + i.y1) / 2), z = B + (i.frame ? 0.1 : 0.121), pts = i.round ? outline(w, h, Math.min(i.r, h / 2, w / 2), 2, 30) : outline(w, h, i.r, 2.3, 30), e = 0.28;
    if (i.frame) {
      // Hele bovenkant loopt op vanuit de zijkanten, met een antennerand rond het plateau
      const rise = (o) => [[-3.5, -0.85], [-2.9, -0.32], [-2.2, 0.02], [-1.5, 0.36], [-0.9, 0.84], [-0.42, 1.42], [-0.1, i.up - 0.42], [0.04, i.up - 0.16], [0.28, i.up]].map(([d, q]) => [d - o, q + o * 0.6]);
      add(group, sweep(pts, [rise(0)]), M.frame, x, y, z); add(group, sweep(pts, [[[0.28, i.up], [i.band, i.up]]]), L.band, x, y, z);
      add(group, sweep(pts, [[[i.band, i.up], [i.band + 0.06, i.up + 0.03]]], { cap: [i.band + 0.06, i.up + 0.03] }), M.frame, x, y, z);
      for (const s of [1, -1]) { const a = Y(i.mark - 0.75), b = Y(i.mark + 0.75), ex = s * (w / 2); add(group, sweep([{ x: ex, y: s > 0 ? b : a, nx: s, ny: 0 }, { x: ex, y: s > 0 ? a : b, nx: s, ny: 0 }], [rise(0.014)], { from: 0, to: 0.5 }), M.antenna, 0, 0, z); }
      continue;
    }
    // Een kwart boog die vlak begint en steil eindigt; de kleur verloopt mee van de rug naar het eiland
    const steps = 9, up = Array.from({ length: steps + 1 }, (_, k) => { const a = (k / steps) * 1.36; return [-i.out * (1 - Math.sin(a) / Math.sin(1.36)), ((i.up - e) * (1 - Math.cos(a))) / (1 - Math.cos(1.36))]; });
    const flare = sheenUV(sweep(pts, [up]), x, y), pos = flare.attributes.position, col = new Float32Array(pos.count * 3), c0 = studio(color.back), c1 = studio(color.island ?? color.back), c = new THREE.Color();
    for (let k = 0; k < pos.count; k++) { const t = Math.min(1, Math.floor(k / (pos.count / up.length)) / steps); c.copy(c0).lerp(c1, t ** 0.8).toArray(col, k * 3); }
    flare.setAttribute('color', new THREE.BufferAttribute(col, 3)); add(group, flare, L.back, x, y, z);
    add(group, sheenUV(sweep(pts, [[[-0.004, i.up - e - 0.02], [0.05, i.up - 0.13], [0.14, i.up - 0.035], [e, i.up]]], { cap: [e, i.up], w, h }), x, y), L.top, x, y, z);
  }
  for (const l of ph.lenses) {
    const x = X(l.x), y = Y(l.y), z = B + (l.up ? l.up + 0.08 : 0.1), h = l.h, o = outline(l.r * 2, l.r * 2, l.r, 2, 26), wide = l.r - l.g;
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(l.r * 2.9, l.r * 2.9), new THREE.MeshBasicMaterial({ map: tex.soft, transparent: true, depthWrite: false, opacity: 1, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 }));
    sh.material.userData.seeThrough = true; sh.position.set(x + 0.7, y - 0.8, z + 0.04); sh.renderOrder = 1; group.add(sh);
    add(optics, sweep(o, [[[0, -0.1], [0, h - 0.42]], arc(0, h - 0.42, 0.42, h, 6), [[0.42, h], [wide - 0.16, h - 0.02]], [[wide - 0.16, h - 0.02], [wide, h - 0.2]], [[wide, h - 0.2], [wide, h - 0.6]]]), L.ring, x, y, z);
    add(optics, lensDisc(l.g + 0.03, h - 0.22), glow(appleEye(tex.eyes, l.eye), 0.95, 0.1), x, y, z);
  }
  for (const d of ph.dots) {
    const x = X(d.x), y = Y(d.y), z = B + (d.up ? d.up + (ph.unibody ? 0.15 : 0.135) : 0.135), at = (geo, mat, dz = 0) => add(group, geo, mat, x, y, z + dz);
    if (d.kind === 'flash') { at(sweep(outline(d.r * 2, d.r * 2, d.r, 2, 16), [[[0, 0], [0, 0.16]], arc(0, 0.16, 0.2, 0.3, 3)]), L.flash); at(lensDisc(d.r - 0.2, 0.3), L.flash); }
    if (d.kind === 'lidar') { at(new THREE.RingGeometry(d.r, d.r + 0.12, 48), L.rim, 0.01); at(disc(d.r, 0.02), L.dark); }
    if (d.kind === 'hole') { at(new THREE.RingGeometry(d.r, d.r + 0.18, 32), L.rim, 0.01); at(disc(d.r, 0.012), L.hole); }
    if (d.kind === 'mesh' || d.kind === 'slot') {
      const w = d.kind === 'slot' ? 3.1 : d.r * 2, h = d.kind === 'slot' ? 1.75 : d.r * 2;
      const map = canvasTexture(Math.round(w * 60), Math.round(h * 60), (g, a, b) => { g.fillStyle = '#6f7073'; g.fillRect(0, 0, a, b); g.fillStyle = '#1b1c1e'; for (let v = 6, r = 0; v < b + 8; v += 12, r++) for (let u = (r % 2) * 7; u < a + 8; u += 14) { g.beginPath(); g.arc(u, v, 4.6, 0, 7); g.fill(); } });
      at(slab(w + 0.2, h + 0.2, h / 2 + 0.1, 0.03, { soft: 0.01, seg: 16 }), L.rim); at(slab(w, h, h / 2, 0.05, { soft: 0.01, seg: 16 }), outside({ map, metalness: 0.4, roughness: 0.5 }, 0.8));
    }
  }
}

/* ---------- Voorkant: Dynamic Island, inkeping of gaatje ---------- */
export function buildAppleFront(ph, { add, front, pit, M, Y, W, T2, inset }) {
  const q = ph.hole, z = T2 + 0.17;
  if (q.kind === 'island') { const s = q.left ? -1 : 1; add(front, slab(q.w, q.h, q.h / 2, 0.03, { soft: 0.02, seg: 18 }), pit, 0, Y(q.cy), z); add(front, disc(1.5), M.lens, s * (q.w / 2 - 2.95), Y(q.cy), z + 0.05); }
  else if (q.kind === 'notch') {
    // Inkeping met holle hoeken bovenaan en bolle hoeken onderaan
    const w = q.w / 2, top = ph.bezel, k = 1.6, r = 3.1, s = new THREE.Shape();
    s.moveTo(-w - k, top - 0.6); s.lineTo(-w - k, top); s.quadraticCurveTo(-w, top, -w, top + k); s.lineTo(-w, q.y1 - r); s.quadraticCurveTo(-w, q.y1, -w + r, q.y1); s.lineTo(w - r, q.y1); s.quadraticCurveTo(w, q.y1, w, q.y1 - r); s.lineTo(w, top + k); s.quadraticCurveTo(w, top, w + k, top); s.lineTo(w + k, top - 0.6); s.closePath();
    const g = new THREE.ShapeGeometry(s, 10); g.scale(1, -1, 1); g.index.array.reverse(); add(front, g, pit, 0, Y(0), z + 0.01);
    add(front, disc(1.35), M.lens, -w + 3.2, Y((top + q.y1) / 2 - 0.2), z + 0.05); add(front, slab(9.5, 0.7, 0.35, 0.03), M.black, 0, Y(2.5), T2 + 0.12); return;
  } else { const x = W / 2 - q.x; add(front, disc(q.r), pit, x, Y(q.y), z); add(front, disc(1.35), M.lens, x, Y(q.y), z + 0.05); return; }
  add(front, slab(11.5, 0.42, 0.21, 0.03), M.black, 0, Y(inset + 0.55), T2 + 0.12);
}
