/*
 * Gereedschap voor nagetekende binnenwerken: vormen, beschildering en opbouw.
 * Alle maten in mm, gezien vanaf de achterkant. ZONE zet een punt van de foto om
 * naar het toestel dat nu gebouwd wordt.
 */
import * as THREE from 'three';
import { canvasTexture, disc } from './shapes.js';

let ZONE;
export const setZones = (z) => { ZONE = z; };

/* ---------- Vormen ---------- */

/** Rondt de hoeken van een veelhoek af. Een punt mag een eigen straal hebben: [x, y, r]. */
export function smooth(pts, r, zone) {
  const f = ZONE[zone], q = pts.map((p) => [...f(p[0], p[1]), p[2] ?? r]), out = [];
  q.forEach(([x, y, rad], i) => {
    const a = q[(i + q.length - 1) % q.length], b = q[(i + 1) % q.length];
    const la = Math.hypot(a[0] - x, a[1] - y), lb = Math.hypot(b[0] - x, b[1] - y);
    const d = Math.min(rad, la * 0.48, lb * 0.48);
    if (d < 0.05) { out.push([x, y]); return; }
    const p0 = [x + ((a[0] - x) / la) * d, y + ((a[1] - y) / la) * d], p1 = [x + ((b[0] - x) / lb) * d, y + ((b[1] - y) / lb) * d];
    for (let k = 0; k <= 5; k++) { const t = k / 5, s = 1 - t; out.push([s * s * p0[0] + 2 * s * t * x + t * t * p1[0], s * s * p0[1] + 2 * s * t * y + t * t * p1[1]]); }
  });
  return out;
}
export const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const oct = (x0, y0, x1, y1, c) => [[x0 + c, y0], [x1 - c, y0], [x1, y0 + c], [x1, y1 - c], [x1 - c, y1], [x0 + c, y1], [x0, y1 - c], [x0, y0 + c]];

/** Lint van twee randen: vloeiende lijn door de punten. */
export function ribbon(left, right) {
  const line = (pts) => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(...ZONE.any(x, y), 0)), false, 'centripetal').getPoints(pts.length * 7).map((v) => [v.x, v.y]);
  const L = line(left), R = line(right);
  return Object.assign([...L, ...[...R].reverse()], { L, R });
}
/** Lint met vaste breedte langs een middellijn. */
export function strip(mid, w) {
  const c = new THREE.CatmullRomCurve3(mid.map(([x, y]) => new THREE.Vector3(...ZONE.any(x, y), 0)), false, 'centripetal');
  const n = mid.length * 7, a = [], b = [];
  for (let i = 0; i <= n; i++) { const p = c.getPoint(i / n), t = c.getTangent(i / n); a.push([p.x - (t.y * w) / 2, p.y + (t.x * w) / 2]); b.push([p.x + (t.y * w) / 2, p.y - (t.x * w) / 2]); }
  return [...a, ...b.reverse()];
}
export const plateOf = (x0, y0, x1, y1, zone, r = 0.4) => smooth(rect(x0, y0, x1, y1), r, zone);

/* ---------- Beschildering ---------- */

export const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
export const FONT = '"Geist Variable", sans-serif';

export function painter(g, k) {
  const path = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
  const p = {
    g, path,
    fill(pts, col) { path(pts); g.fillStyle = col; g.fill(); },
    line(pts, col, w) { path(pts); g.strokeStyle = col; g.lineWidth = w; g.stroke(); },
    clip(pts, fn) { g.save(); path(pts); g.clip(); fn(); g.restore(); },
    box(x0, y0, x1, y1, zone, col, r = 0) { p.fill(plateOf(x0, y0, x1, y1, zone, r), col); },
    dot(x, y, r, zone, col) { const [a, b] = ZONE[zone](x, y); g.beginPath(); g.arc(a, b, r, 0, 7); g.fillStyle = col; g.fill(); },
    ring(x, y, r, zone, col, w) { const [a, b] = ZONE[zone](x, y); g.beginPath(); g.arc(a, b, r, 0, 7); g.strokeStyle = col; g.lineWidth = w; g.stroke(); },
    text(s, x, y, size, zone, col, { rot = 0, weight = 500, align = 'center', max } = {}) {
      const [a, b] = ZONE[zone](x, y); g.save(); g.translate(a, b); g.rotate(rot); g.scale(1 / k, 1 / k);
      g.font = `${weight} ${size * k}px ${FONT}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, 0, 0, max ? max * k : undefined); g.restore();
    },
    grad(x0, y0, x1, y1, stops) { const q = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => q.addColorStop(o, c)); return q; },
    /** Borstelstreep over een vlak metaal. */
    brush(pts, from, to, strength, seed = 5) {
      const r = rng(seed); p.clip(pts, () => { for (let x = from; x < to; x += 0.09) { g.fillStyle = r() > 0.5 ? `rgba(255,255,255,${r() * strength})` : `rgba(60,45,25,${r() * strength})`; g.fillRect(x, 0, 0.09, 150); } });
    },
    matrix(x, y, s, zone, n, col, seed) { const r = rng(seed), [a, b] = ZONE[zone](x, y), c = s / n; g.fillStyle = col; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i === 0 || j === n - 1 || ((i === n - 1 || j === 0) && (i + j) % 2) || (i && j && i < n - 1 && j < n - 1 && r() > 0.5)) g.fillRect(a + i * c, b + j * c, c * 1.03, c * 1.03); },
  };
  return p;
}

/** Steekverbindingen met hun gouden contacten: [x0, y0, x1, y1, zone]. */
export function paintSockets(p, list) {
  const { g } = p;
  for (const [x0, y0, x1, y1, z] of list) {
    const [a, b] = ZONE[z](x0, y0), [c, d] = ZONE[z](x1, y1), w = c - a, h = d - b, tall = h > w;
    g.fillStyle = '#e3dccd'; g.fillRect(a, b, w, h); g.fillStyle = '#b98a37'; g.fillRect(a + 0.12, b + 0.12, w - 0.24, h - 0.24);
    g.fillStyle = '#17181b'; tall ? g.fillRect(a + w * 0.34, b + 0.9, w * 0.32, h - 1.8) : g.fillRect(a + 0.9, b + h * 0.34, w - 1.8, h * 0.32);
    g.fillStyle = '#f0d391'; const n = Math.floor((tall ? h : w) / 0.36);
    for (let i = 2; i < n - 1; i++) { const q = i * 0.36; if (tall) { g.fillRect(a + 0.2, b + q, w * 0.24, 0.17); g.fillRect(a + w - 0.2 - w * 0.24, b + q, w * 0.24, 0.17); } else { g.fillRect(a + q, b + 0.2, 0.17, h * 0.24); g.fillRect(a + q, b + h - 0.2 - h * 0.24, 0.17, h * 0.24); } }
  }
}

/* ---------- Opbouwen ---------- */

const slots = [{}, {}];
/** Twee grote tekeningen (onderlaag en bovenlaag) ter grootte van de telefoon, plus lensglas. */
export function atlases(key, W, H, paintBase, paintTop, slot = 0) {
  const cache = slots[slot];
  const ready = document.fonts?.check?.(`500 20px "Geist Variable"`) ?? true;
  if (cache.key === key && cache.ready === ready) return cache;
  const k = 15;
  const make = (draw) => { const t = canvasTexture(Math.round(W * k), Math.round(H * k), (g) => { g.scale(k, k); draw(painter(g, k), k); }); t.userData.keep = true; return t; };
  // Plek 1 is voor de tweede helft van een vouwtoestel; een ander toestel ruimt die mee op
  for (const c of slot ? [cache] : slots) { c.base?.dispose(); c.top?.dispose(); c.key = c.base = c.top = null; }
  // Donkere ondergrond: doorschijnende randlijnen op een lege tekening worden anders wit op de zijkanten.
  const onDark = (paint) => (p, n) => { p.g.fillStyle = '#26262b'; p.g.fillRect(0, 0, W, H); paint(p, n); };
  Object.assign(cache, { key, ready, base: make(paintBase), top: make(onDark(paintTop)) });
  cache.lens ??= Object.assign(canvasTexture(256, 256, (g, s) => {
    const c = s / 2, circle = (r, f) => { g.beginPath(); g.arc(c, c, r * c, 0, 7); g.fillStyle = f; g.fill(); };
    circle(1, '#1a1b1e'); for (let r = 0.98; r > 0.62; r -= 0.06) { circle(r, '#0a0b0d'); circle(r - 0.02, '#222429'); }
    const q = g.createRadialGradient(c * 0.92, c * 0.9, 4, c, c, c * 0.62); q.addColorStop(0, '#4a6fb8'); q.addColorStop(0.3, '#25356f'); q.addColorStop(0.65, '#1a1730'); q.addColorStop(1, '#050507'); circle(0.6, q);
    circle(0.2, '#040408'); g.fillStyle = 'rgba(210,235,255,.85)'; g.beginPath(); g.ellipse(c * 0.86, c * 0.72, 10, 6, -0.5, 0, 7); g.fill(); g.fillStyle = 'rgba(120,200,255,.5)'; g.beginPath(); g.ellipse(c * 1.14, c * 1.24, 13, 6, -0.5, 0, 7); g.fill();
  }), { userData: { keep: true } });
  return cache;
}

/** Zet onderdelen in de telefoon. level(zone) is de hoogte van de printplaat daar. */
export function bench({ W, H, group, inside, base, top, lens, level }) {
  const X = (x) => x - W / 2, Y = (y) => H / 2 - y;
  const uv = (g) => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / W + 0.5, p.getY(i) / H + 0.5); return g; };
  const piece = (pts, z0, z1, mat, bevel = 0.12) => {
    const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(X(x), Y(y))).reverse());
    const b = Math.min(bevel, (z1 - z0) / 2);
    const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.01, z1 - z0 - b), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 2, curveSegments: 1 });
    g.translate(0, 0, z0); const m = new THREE.Mesh(uv(g), mat); m.userData.shape = pts; group.add(m); return m; // shape: voor explode.js
  };
  const M = {
    tray: inside({ map: base, metalness: 0.25, roughness: 0.6 }),
    print: inside({ map: base, metalness: 0.15, roughness: 0.42 }),
    metal: inside({ map: base, metalness: 0.62, roughness: 0.38 }),
    cell: inside({ map: base, metalness: 0.08, roughness: 0.36 }),
    cap: inside({ map: top, metalness: 0.05, roughness: 0.58 }),
    steel: inside({ map: top, metalness: 0.62, roughness: 0.36 }),
    flex: inside({ map: top, metalness: 0.1, roughness: 0.4 }),
    satin: inside({ map: top, metalness: 0.26, roughness: 0.4 }), // licht metaal van de iPhones
    house: inside({ map: base, metalness: 0.26, roughness: 0.42 }),
    white: inside({ map: top, metalness: 0, roughness: 0.4 }),
    barrel: inside({ color: '#0d0e10', metalness: 0.4, roughness: 0.35 }),
    lens: new THREE.MeshPhysicalMaterial({ map: lens, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.02 }),
    glass: new THREE.MeshPhysicalMaterial({ map: base, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.03 }),
    smd: inside({ color: '#ffffff', metalness: 0.1, roughness: 0.5 }),
    tin: inside({ color: '#d7d9da', metalness: 0.75, roughness: 0.35 }),
    screw: inside({ color: '#c3c5c8', metalness: 0.95, roughness: 0.28 }),
    slot: inside({ color: '#3a3c40', metalness: 0.6, roughness: 0.5 }),
  };
  for (const n in M) M[n].name = n;
  const tube = (x, y, r, z, len, glass, mat = M.barrel) => {
    const g = new THREE.CylinderGeometry(r * 0.93, r, len, 48).rotateX(Math.PI / 2); const m = new THREE.Mesh(g, mat); m.position.set(X(x), Y(y), z + len / 2); group.add(m);
    const d = new THREE.Mesh(disc(glass), M.lens); d.position.set(X(x), Y(y), z + len + 0.02); group.add(d);
  };

  const chips = (list) => {
  for (const [x0, y0, x1, y1, z, col, h] of list) {
    const [a, b] = ZONE[z](x0, y0), [c, d] = ZONE[z](x1, y1), shiny = /c9c4bb|d9b14f/.test(col);
    const g = new THREE.BoxGeometry(c - a, d - b, h), m = new THREE.Mesh(g, inside({ color: col, metalness: shiny ? 0.8 : 0.1, roughness: shiny ? 0.35 : 0.45 }));
    m.position.set(X((a + c) / 2), Y((b + d) / 2), level(z) + h / 2); group.add(m);
  }
  };
  /** Weerstandjes en condensatoren in één keer: [x, y, lengte, staand, kleur, z]. */
  const parts = (fields, extra = []) => {
  const spots = [], rnd = rng(77);
  for (const [x0, y0, x1, y1, nx, ny, z, len, cols] of fields) for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const [x, y] = ZONE[z](nx > 1 ? x0 + ((x1 - x0) * i) / (nx - 1) : (x0 + x1) / 2, ny > 1 ? y0 + ((y1 - y0) * j) / (ny - 1) : (y0 + y1) / 2);
    spots.push([x, y, len, nx > ny ? 1 : 0, cols[Math.floor(rnd() * cols.length)], level(z)]);
  }
  spots.push(...extra);
  const body = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M.smd, spots.length), caps = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M.tin, spots.length * 2);
  const mt = new THREE.Matrix4(), tint = new THREE.Color();
  spots.forEach(([x, y, len, up, col, z], i) => {
    const w = len * 0.56, h = len * 0.5;
    body.setMatrixAt(i, mt.makeScale(up ? w : len * 0.62, up ? len * 0.62 : w, h).setPosition(X(x), Y(y), z + h / 2)); body.setColorAt(i, tint.set(col));
    for (const s of [-1, 1]) caps.setMatrixAt(i * 2 + (s > 0 ? 1 : 0), mt.makeScale(up ? w : len * 0.2, up ? len * 0.2 : w, h * 1.02).setPosition(X(x) + (up ? 0 : s * len * 0.4), Y(y) + (up ? s * len * 0.4 : 0), z + h / 2));
  });
  group.add(body, caps);
  };
  /** Schroeven met kruiskop, en lege draadbussen: [x, y, zone, hoogte, schroef of bus]. */
  const screws = (list) => {
  const cross = new THREE.BoxGeometry(1.05, 0.2, 0.04), cross2 = new THREE.BoxGeometry(0.2, 1.05, 0.04);
  for (const [i, [x, y, z, h, solid]] of list.entries()) {
    const [a, b] = ZONE[z](x, y), put = (g, mat, dz) => { const m = new THREE.Mesh(g, mat); m.position.set(X(a), Y(b), h + dz); m.rotation.z = x; m.userData.screw = i; group.add(m); };
    if (solid) { put(new THREE.CylinderGeometry(1.02, 1.1, 0.24, 28).rotateX(Math.PI / 2), M.screw, 0.1); put(cross.clone(), M.slot, 0.22); put(cross2.clone(), M.slot, 0.22); }
    else { put(new THREE.RingGeometry(0.48, 0.95, 28), M.screw, 0.02); put(disc(0.5), M.slot, 0.01); }
  }
  };
  return { M, piece, tube, chips, parts, screws, X, Y };
}
