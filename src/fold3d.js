/*
 * Openklappen van een vouwtoestel. Dicht liggen de twee platen op elkaar; de plaat met de schermkant draait
 * om de as van het scharnier tot hij naast (of bij een Flip: onder) de plaat met de camera's ligt. Het binnenscherm is één vel dat over
 * beide platen loopt en in het midden meebuigt, en de rug van het scharnier draait half zo ver mee.
 */
import * as THREE from 'three';
import { outline } from './shapes.js';

const BEND = 8; // zoveel mm aan weerszijden van de vouw buigt het vel mee
const smooth = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;

/** Kolommen van een liggende rechthoek met ronde hoeken: [afstand tot de vouw, halve hoogte]. */
function columns(w, h, r, n) {
  const out = []; for (let i = 0; i <= 12; i++) out.push([(BEND * i) / 12, h / 2]);
  const corner = outline(w, h, r, n, 26).slice(0, 27).sort((a, b) => a.x - b.x || b.y - a.y);
  for (const q of corner) out.push([q.x, Math.max(0, q.y)]);
  out.push([w / 2, 0]); return out;
}

/**
 * Bouwt het vel met het binnenscherm en zet alles op zijn plek. hinge = afstand tot de as, cut = halve kier tussen de platen.
 * De groep `half` bevat de draaiende plaat, in dezelfde maten als dichtgeklapt.
 * Alles is gerekend dwars op het scharnier: L is die richting en B loopt met de as mee. Een boek vouwt over zijn
 * breedte (L = x), een Flip over zijn hoogte (L = -y).
 */
export function buildFold({ root, half, spine, seam, W, H, T, cut, spec, skin, picture }) {
  const tall = !!spec.tall, L = tall ? H : W, B = tall ? W : H, axis = tall ? 'x' : 'y';
  const move = (o, d) => { if (tall) o.position.y = -d; else o.position.x = d; };
  const hinge = spec.hinge - L / 2, swing = new THREE.Group(), sheet = new THREE.Group();
  move(swing, hinge); move(half, -hinge); swing.add(half); root.add(swing, sheet);
  const wide = spec.hinge * 2, back = new THREE.Group(); move(back, hinge); root.add(back); if (tall) sheet.rotation.z = -Math.PI / 2;
  const deep = spec.deep ?? 5.2, out = L - spec.hinge, spineAt = out - deep / 2; // dicht steekt de rug `out` mm voorbij de as
  for (const m of spine) { move(m, spineAt); back.add(m); }

  // Twee lagen: de zwarte rand tot aan het frame en daarop het beeld. Per plaat een eigen stuk, want de warmte verschilt
  const parts = [];
  const lay = (w, h, r, lift, mats) => [-1, 1].forEach((side, i) => {
    const cols = columns(w, h, r, 2.4), n = cols.length, pos = new Float32Array(n * 6), nor = new Float32Array(n * 6), col = new Float32Array(n * 6), uv = new Float32Array(n * 4), idx = [];
    cols.forEach(([u, y], k) => { uv.set(tall ? [0.5 - y / h, 0.5 - (side * u) / w, 0.5 + y / h, 0.5 - (side * u) / w] : [0.5 - (side * u) / w, 0.5 + y / h, 0.5 - (side * u) / w, 0.5 - y / h], k * 4); if (k) { const a = k * 2 - 2; side < 0 ? idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) : idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } });
    const g = new THREE.BufferGeometry(); g.setIndex(idx); for (const [name, data, size] of [['position', pos, 3], ['normal', nor, 3], ['color', col, 3], ['uv', uv, 2]]) g.setAttribute(name, new THREE.BufferAttribute(data, size));
    const m = new THREE.Mesh(g, mats[i]); m.frustumCulled = false; sheet.add(m); parts.push({ m, g, cols, side, lift });
  });
  lay(wide - 0.7, B - 0.7, spec.r - 0.35, 0.09, skin); lay(wide - spec.border * 2, B - spec.border * 2, spec.screen, 0.17, picture);

  const bend = (angle) => {
    const c = Math.cos(angle), s = Math.sin(angle);
    for (const { g, cols, side, lift } of parts) {
      const q = cut - lift, P = g.attributes.position, N = g.attributes.normal, C = g.attributes.color;
      const on = (u) => (u <= 0 ? [u, q] : [-u * c + q * s, -u * s - q * c]);
      const p0 = on(-BEND), p3 = on(BEND), k = (BEND * 2) / 3, p1 = [p0[0] + k, p0[1]], p2 = [p3[0] + c * k, p3[1] + s * k];
      cols.forEach(([d, y], i) => {
        let x, z, tx, tz; const u = side * d;
        if (d < BEND) {
          const t = (u + BEND) / (BEND * 2), v = 1 - t, b = [v * v * v, 3 * v * v * t, 3 * v * t * t, t * t * t], e = [3 * v * v, 6 * v * t, 3 * t * t];
          [x, z] = [0, 1].map((a) => b[0] * p0[a] + b[1] * p1[a] + b[2] * p2[a] + b[3] * p3[a]);
          [tx, tz] = [0, 1].map((a) => e[0] * (p1[a] - p0[a]) + e[1] * (p2[a] - p1[a]) + e[2] * (p3[a] - p2[a]));
        } else { [x, z] = on(u); [tx, tz] = u < 0 ? [1, 0] : [-c, -s]; }
        const l = Math.hypot(tx, tz) || 1, nx = tz / l, nz = -tx / l, shade = 1 - 0.3 * Math.min(1, Math.max(0, 1 + nz)); // schuin gezien iets donkerder
        for (const [w, sign] of [[i * 2, 1], [i * 2 + 1, -1]]) { P.setXYZ(w, x + hinge, sign * y, z); N.setXYZ(w, nx, 0, nz); C.setXYZ(w, shade, shade, shade); }
      });
      P.needsUpdate = N.needsUpdate = C.needsUpdate = true;
    }
  };

  let last = -1;
  return {
    half, hinge, wide, sheet, tall,
    /** Punt van het vel, van achteren gezien in mm vanuit het midden van de dichte telefoon. */
    flat: (x, y) => (tall ? [y, -x] : [x, y]),
    /** Hoe breed en dik het toestel is, bij f = 0 (dicht) tot 1 (open). */
    size(f) { const a = Math.PI * smooth(f), t = (1 - Math.cos(a)) / 2; const l = mix(L, wide, t), b = B * (1 + 0.13 * Math.sin(a)); return { W: tall ? b : l, H: tall ? l : b, T: mix(T, T / 2 - cut, t) + 46 * Math.sin(a), t }; },
    set(f) {
      if (f === last) return; last = f;
      const a = Math.PI * smooth(f), t = (1 - Math.cos(a)) / 2, turn = -0.3 * Math.sin(a), cx = hinge * t, cz = ((T / 2 + cut) / 2) * t;
      swing.rotation[axis] = -a; back.rotation[axis] = -a / 2;
      // De rug zakt onderweg tussen de platen weg, zodat hij open niet door het binnenwerk steekt
      const q = a / Math.PI, edge = (T / 2) * Math.sin(a / 2) - 0.3 * Math.cos(a / 2) - 0.45, r1 = mix(out, edge, smooth(Math.min(1, q / 0.42))) - (edge - 1.1) * smooth(Math.max(0, (q - 0.55) / 0.45)), r0 = mix(out - deep, 0.5, smooth(Math.min(1, q / 0.35)));
      const k = f ? (r1 - r0) / deep : 1; back.scale[tall ? 'y' : 'x'] = k; for (const m of spine) move(m, f ? (r0 + r1) / 2 / k : spineAt);
      // Een boek klap je naar twee kanten open: onderweg draait ook de cameraplaat een stukje mee
      root.rotation[axis] = turn; move(root, -(cx * Math.cos(turn) + cz * Math.sin(turn))); root.position.z = cx * Math.sin(turn) - cz * Math.cos(turn);
      for (const m of spine) for (const o of m.children) o.visible = f < 0.7; // open zakt ook het merk op de rug weg
      sheet.visible = f > 0.002; seam.visible = f < 0.01; if (sheet.visible) bend(a);
    },
  };
}
