/*
 * De onderdelen uit elkaar laten zweven. Werkt voor elk binnenwerk: de losse vormen worden hier zelf in groepen verdeeld
 * (batterij, printplaten, camera's, kabels, kappen, schroeven) en elke groep krijgt een eigen plek boven de telefoon.
 * Alles rekent in de maten van de groep waar het binnenwerk in ligt: x en y vanuit het midden, z naar de kijker toe.
 */
import * as THREE from 'three';
import { canvasTexture } from './shapes.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = (x) => x * x * (3 - 2 * x), mix = (a, b, t) => a + (b - a) * t;
const spring = (x) => 1 + 2.1 * (x - 1) ** 3 + 1.1 * (x - 1) ** 2; // schiet een klein stukje door
const OVER = new Set(['cap', 'steel', 'flex', 'satin', 'white']); // liggen bovenop en hebben hun eigen tekening
export const HEIGHT = 86; // zo hoog zweeft het bovenste onderdeel, in mm

const areaOf = (s) => Math.abs(s.reduce((sum, [x, y], i) => { const [a, b] = s[(i + 1) % s.length]; return sum + x * b - a * y; }, 0)) / 2;
const within = (s, x, y) => { let on = false; for (let i = 0, j = s.length - 1; i < s.length; j = i++) { const [a, b] = s[i], [c, d] = s[j]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) on = !on; } return on; };

/** Alles wat er over een vorm te weten valt: omtrek in mm vanaf linksboven, midden, oppervlak, onder- en bovenkant. */
function measure(mesh, W, H) {
  const g = mesh.geometry; g.boundingBox ?? g.computeBoundingBox();
  const { min, max } = g.boundingBox, { x, y, z } = mesh.position, x0 = min.x + x + W / 2, x1 = max.x + x + W / 2, y0 = H / 2 - max.y - y, y1 = H / 2 - min.y - y;
  const shape = mesh.userData.shape ?? [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  return { mesh, shape, box: [x0, y0, x1, y1], cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, z0: min.z + z, z1: max.z + z, area: areaOf(shape), kind: mesh.material.name, piece: !!mesh.userData.shape };
}

/** Verdeelt een binnenwerk in groepen. Geeft per groep de vormen terug, van onder naar boven. */
export function sort(inner, { W, H, lenses = [] }) {
  const all = [], many = [], screws = new Map(), groups = [];
  let tray = null;
  for (const mesh of inner.children) {
    if (!mesh.isMesh || mesh.userData.part) continue;
    if (mesh.isInstancedMesh) { many.push(mesh); continue; }
    if (mesh.material.name === 'tray') { tray = mesh; continue; }
    if (mesh.userData.fixed) continue;
    if (mesh.userData.screw !== undefined) { const n = mesh.userData.screw; screws.set(n, [...(screws.get(n) ?? []), mesh]); continue; }
    all.push(measure(mesh, W, H));
  }
  const make = (kind, q) => { const g = { kind, bits: [q], main: q }; groups.push(g); q.group = g; return g; };
  const join = (g, q) => { g.bits.push(q); q.group = g; };
  const isLens = (q) => q.kind === 'barrel' || q.kind === 'lens' || q.kind === 'glass';
  const pieces = all.filter((q) => !isLens(q)).sort((a, b) => b.area - a.area), under = (q, x = q.cx, y = q.cy, low = q.z0) => {
    let best = null; for (const g of groups) for (const p of g.bits) if (p !== q && p.area > q.area * 0.9 && p.z1 <= low + 0.9 && within(p.shape, x, y) && (!best || p.z1 > best.z1)) best = p;
    return best;
  };
  const near = (q) => lenses.some((l) => Math.hypot(q.cx - l.x, q.cy - l.y) < l.r + 3) || all.some((l) => l.kind === 'barrel' && Math.hypot(q.cx - l.cx, q.cy - l.cy) < 3.4);
  const touch = (a, b, gap = 0.4) => a.box[0] < b.box[2] + gap && b.box[0] < a.box[2] + gap && a.box[1] < b.box[3] + gap && b.box[1] < a.box[3] + gap;
  const cells = pieces.filter((q) => !OVER.has(q.kind) && q.kind !== 'print' && q.area > 650 && q.z0 < -1), stays = [];
  const rim = (q) => { const w = q.box[2] - q.box[0], h = q.box[3] - q.box[1]; return q.area < W * H * 0.3 && ((w > W * 0.8 && h > H * 0.8) || h > H * 0.93); }; // een rand rondom, of de helft ervan, hoort bij het frame
  for (const q of cells) make('cell', q);
  for (const q of pieces) {
    const over = OVER.has(q.kind); if (q.group) continue;
    if (rim(q) || (q.kind === 'print' && cells.some((c) => c.z1 > q.z1 && within(q.shape, c.cx, c.cy)))) stays.push(q); // ook de plaat onder de batterij blijft liggen
    else if (q.kind === 'print' && q.area > 60) make('board', q);
    else if (!over && q.area < 650 && near(q)) { const g = groups.find((e) => e.kind === 'camera' && e.bits.some((p) => touch(p, q))); if (g) join(g, q); else make('camera', q); }
    else {
      // Wat klein is of dezelfde tekening deelt met wat eronder ligt, blijft daarop zitten
      const p = q.z0 > q.z1 - 0.9 || !over || q.area < 40 ? under(q, q.cx, q.cy, Math.max(q.z0, q.z1 - 1.3)) : null;
      if (p && (!over || q.area < 40)) join(p.group, q);
      else if (q.area > (over ? 14 : 24)) make(over ? 'top' : 'part', q);
    }
  }
  for (const q of all.filter(isLens)) { // lenzen en vensters horen bij de camera waar ze in zitten
    const g = groups.filter((e) => e.kind === 'camera').find((e) => e.bits.some((p) => within(p.shape, q.cx, q.cy) || touch(p, q, 0)));
    if (g) join(g, q); else make('camera', q);
  }
  // Raken twee camera's elkaar alsnog, dan zweven ze samen
  for (let i = 0; i < groups.length; i++) for (let j = groups.length - 1; j > i; j--) if (groups[i].kind === 'camera' && groups[j].kind === 'camera' && groups[i].bits.some((a) => groups[j].bits.some((b) => touch(a, b, -0.6)))) { for (const q of groups[j].bits) join(groups[i], q); groups.splice(j, 1); j = groups.length; }
  for (const q of all) if (!q.group && q.piece === false) { const p = under(q); if (p) join(p.group, q); } // chips
  return { groups, many, tray, stays, screws: [...screws.values()], under: (x, y, z) => { let best = null; for (const g of groups) for (const p of g.bits) if (p.area > 12 && p.z1 <= z + 0.5 && within(p.shape, x, y) && (!best || p.z1 > best.z1)) best = p; return best?.group ?? null; } };
}

/** De plek van elke groep: [x, y, hoogte] in mm, en `wait`: wanneer hij loskomt (0 = eerst). Hoger komt eerder los. */
function arrange(groups, W, H) {
  const base = { cell: 0, board: 1, part: 2, camera: 3, top: 4 }, order = [...groups].sort((a, b) => base[a.kind] - base[b.kind] || a.main.z1 - b.main.z1 || b.main.area - a.main.area);
  const LOW = { cell: 16, board: 28, part: 39, camera: 49 }, tops = order.filter((g) => g.kind === 'top'), seen = {};
  for (const g of order) {
    const n = seen[g.kind] = (seen[g.kind] ?? -1) + 1, q = g.main;
    const up = g.kind === 'top' ? mix(58, HEIGHT, tops.length > 1 ? n / (tops.length - 1) : 0.4) : LOW[g.kind] + Math.min(n, 5) * (g.kind === 'board' ? 1.4 : 2);
    const out = g.kind === 'cell' ? 0.04 : g.kind === 'board' ? 0.12 : 0.26;
    g.to = [(q.cx - W / 2) * out, (H / 2 - q.cy) * out * 0.75, up]; g.wait = clamp(1 - up / HEIGHT) * 0.62;
  }
}

/** Tekening van de bak zonder de onderdelen die eruit zijn: op hun plek zit een kuil. */
function emptied(map, W, H, shapes) {
  const src = map.image, small = 0.6;
  return canvasTexture(Math.round(src.width * small), Math.round(src.height * small), (g, w, h) => {
    g.drawImage(src, 0, 0, w, h); const k = w / W, path = (s) => { g.beginPath(); s.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x * k, y * k)); g.closePath(); };
    for (const s of shapes) {
      const ys = s.map((q) => q[1] * k), fill = g.createLinearGradient(0, Math.min(...ys), 0, Math.max(...ys)); fill.addColorStop(0, '#3d4047'); fill.addColorStop(1, '#33363c');
      path(s); g.fillStyle = fill; g.fill();
      g.save(); g.clip(); g.shadowColor = '#000'; g.shadowBlur = 2 * k; g.shadowOffsetX = 0.5 * k; g.shadowOffsetY = 0.8 * k; g.lineWidth = 0.8 * k; g.strokeStyle = '#15171b'; path(s); g.stroke(); g.restore();
      path(s); g.lineWidth = 0.14 * k; g.strokeStyle = 'rgba(255,255,255,.2)'; g.stroke();
    }
  });
}

/**
 * Maakt een binnenwerk klaar om uit elkaar te zweven. `turn` is hoe de groep zelf gedraaid ligt ('x', 'y' of niets), zodat
 * offset() de verplaatsing geeft in de maten van de telefoon.
 */
export function explode(inner, { W, H, lenses, turn = null }) {
  const { groups, many, tray, stays, screws, under } = sort(inner, { W, H, lenses }), made = [];
  arrange(groups, W, H);
  for (const g of groups) { g.node = new THREE.Group(); inner.add(g.node); for (const q of g.bits) g.node.add(q.mesh); }
  // Onderdeeltjes die in één keer getekend worden, gaan mee met de print waar ze op zitten
  const mt = new THREE.Matrix4(), tint = new THREE.Color();
  for (const m of many) {
    const lists = new Map();
    for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, mt); const e = mt.elements, g = under(e[12] + W / 2, H / 2 - e[13], e[14]); if (!lists.has(g)) lists.set(g, []); lists.get(g).push(i); }
    for (const [g, list] of lists) {
      const c = new THREE.InstancedMesh(m.geometry, m.material, list.length); (g?.node ?? inner).add(c);
      list.forEach((i, n) => { m.getMatrixAt(i, mt); c.setMatrixAt(n, mt); if (m.instanceColor) { m.getColorAt(i, tint); c.setColorAt(n, tint); } });
    }
    m.removeFromParent(); m.dispose();
  }
  const loose = [];
  for (const [i, list] of screws.entries()) {
    const { x, y, z } = list[0].position, solid = list.length > 2;
    if (!solid) { const g = under(x + W / 2, H / 2 - y, z); if (g) g.node.add(...list); continue; }
    const node = new THREE.Group(); node.position.set(x, y, z); for (const m of list) { m.position.sub(node.position); node.add(m); } inner.add(node);
    loose.push({ node, home: node.position.clone(), side: [Math.sin(i * 2.4) * 12 + x * 0.3, Math.cos(i * 1.7) * 9 + y * 0.16], wait: i / screws.length });
  }

  // De bak en de printplaten laten een kuil zien waar iets lag; dicht ligt het onderdeel er weer op
  const swaps = [], maps = [];
  function dig() {
    if (made.length) return; made.push(1);
    const pit = (mesh, list) => { const map = mesh?.material.map; if (!map?.image || !list.length) return; const own = mesh.material.clone(); own.onBeforeCompile = mesh.material.onBeforeCompile; own.customProgramCacheKey = mesh.material.customProgramCacheKey; own.map = emptied(map, W, H, list); maps.push(own); swaps.push([mesh, mesh.material, own]); };
    const lying = (g) => g.bits.filter((q) => q.piece && (q.z0 < -1 || q === g.main)).map((q) => q.shape), cut = (kind) => groups.filter((g) => g.kind === kind);
    const gone = [...cut('board'), ...cut('part'), ...cut('camera'), ...cut('top').filter((g) => g.main.z0 < -1), ...cut('cell')].flatMap(lying); pit(tray, gone); for (const q of stays) if (q.kind === 'print') pit(q.mesh, gone);
    for (const b of cut('board')) { const [x0, y0, x1, y1] = b.main.box; pit(b.main.mesh, groups.filter((g) => g !== b && ['camera', 'cell', 'part'].includes(g.kind)).flatMap((g) => g.bits).filter((q) => q.piece && q.box[0] < x1 && q.box[2] > x0 && q.box[1] < y1 && q.box[3] > y0).map((q) => q.shape)); }
  }

  const flip = turn === 'x' ? [1, -1, -1] : turn === 'y' ? [-1, 1, -1] : [1, 1, 1]; let was = 0;
  const known = new Map();
  /** De groep die op deze plek ligt; kappen en kabels erboven tellen niet mee. */
  function holder(x, y) {
    const key = `${x},${y}`; if (known.has(key)) return known.get(key);
    const at = turn === 'y' ? [W - x, y] : turn === 'x' ? [x, H - y] : [x, y], some = groups.filter((g) => g.kind !== 'top'), far = (g) => Math.hypot(g.main.cx - at[0], g.main.cy - at[1]);
    let best = null; for (const g of some) for (const q of g.bits) if (q.area > 12 && within(q.shape, ...at) && (!best || q.z1 > best.z1)) best = q;
    const found = best?.group ?? some.sort((a, b) => far(a) - far(b))[0] ?? null; known.set(key, found); return found;
  }
  return {
    groups, screws: loose,
    /** k: 0 = in elkaar, 1 = uit elkaar. time en sway laten alles nog even zachtjes deinen. */
    set(k, time = 0, sway = 0) {
      if (!k && !was) return;
      if (k && !was) { dig(); for (const [m, , own] of swaps) m.material = own; }
      if (!k) for (const [m, old] of swaps) m.material = old;
      was = k;
      groups.forEach((g, i) => {
        const t = k >= 1 ? 1 : Math.max(0, spring(clamp((k - g.wait) / 0.38))) * (k > g.wait ? 1 : 0), wave = Math.sin(time * 1.2 + i * 1.3) * sway * t, [x, y, z] = g.to;
        g.node.position.set(x * t, y * t + wave * 0.5, z * t + wave * 1.7); g.node.rotation.set(wave * 0.012, wave * -0.014, 0);
      });
      loose.forEach(({ node, home, side, wait }, i) => {
        const t = smooth(clamp((k - wait * 0.2) / 0.42)), wave = Math.sin(time * 1.5 + i) * sway * t;
        node.position.set(home.x + side[0] * t, home.y + side[1] * t, home.z + (HEIGHT + 12) * t + wave * 2); node.scale.setScalar(1 + 0.7 * t); node.rotation.set(t * side[1] * 0.035, t * side[0] * 0.03, t * 16);
      });
    },
    /** Welke onderdelen tussen deze twee standen loskomen of vastklikken: [{ kind, side }], met side van -1 (links) tot 1. */
    passed(from, to) {
      const low = Math.min(from, to), high = Math.max(from, to), hit = (at) => at > low && at <= high;
      return [...groups.filter((g) => hit(g.wait + 0.012)).map((g) => ({ kind: g.kind, side: (g.main.cx / W) * 2 - 1 })), ...loose.filter((s) => hit(s.wait * 0.2 + 0.03)).map((s) => ({ kind: 'screw', side: (s.home.x / W) * 2 }))];
    },
    /** Hoeveel het onderdeel op deze plek (mm vanaf linksboven) verschoven is, in de maten van de telefoon. */
    offset(x, y, out = new THREE.Vector3()) {
      const p = holder(x, y)?.node.position; return p ? out.set(p.x * flip[0], p.y * flip[1], p.z * flip[2]) : out.set(0, 0, 0);
    },
    dispose() { for (const [m, old] of swaps) m.material = old; for (const m of maps) { m.map.dispose(); m.dispose(); } },
  };
}
