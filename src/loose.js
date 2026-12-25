/*
 * Losse onderdelen, voor de reparatiemodus. Een binnenwerk zegt met `loose` wat eraf kan (zie inside-s26.js):
 *   loose: { naam: { name, needs, long, face, under } }
 * needs  wat er eerst af moet
 * long   een lang stuk, zoals lintkabels: dat komt onder de telefoon te liggen, of links ernaast als het beeld breed is
 * face   tekening van het onderdeel zoals het er los uitziet, zonder de schaduwen van de telefoon
 * under  wat je ziet als het weg is: { pieces: [[vorm, onder, boven]], paint(k) }
 * Bij de stukken en de lege draadbussen staat de naam achteraan. Vaste schroefjes gaan vanzelf mee en heten screw-<nummer in de lijst>.
 * Een onderdeel dat eraf is, ligt stil op de mat, ook als je de telefoon draait.
 */
import * as THREE from 'three';
import { canvasTexture, disc } from './shapes.js';

const clamp = (v) => Math.min(1, Math.max(0, v)), smooth = (v) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const GAP = 7, STEP = 8, ROW = 5; // mm tussen de onderdelen op de mat, en de schroefjes in rijen van vijf
const UP = new THREE.Vector3(0, 0, 1);

export class Loose {
  constructor(group, spec, { W, H }) { this.group = group; this.spec = spec; this.W = W; this.H = H; this.parts = []; this.wanted = new Set(); this.pause = 0; }

  /** Het onderdeel met deze naam; de eerste keer wordt het aangemaakt. */
  part(id, extra) {
    let p = this.parts.find((q) => q.id === id);
    if (!p) { p = { id, needs: [], ...this.spec[id], ...extra, art: new THREE.Group(), node: new THREE.Group(), bed: new THREE.Group(), t: 0, bump: 0 }; this.parts.push(p); }
    return p;
  }
  /** Een schroefje: onder de kop komt de draad, en in de telefoon blijft een gat achter. */
  screw(i, x, y, z, M) {
    const p = this.part(`screw-${i}`, { name: 'Schroefje', small: true });
    const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.5, 2.3, 20).rotateX(Math.PI / 2), M.screw); thread.position.set(x, y, z - 1.15); thread.visible = false; p.thread = thread; p.art.add(thread);
    const at = (g, mat, dz) => { const m = new THREE.Mesh(g, mat); m.position.set(x, y, z + dz); p.bed.add(m); };
    at(disc(1), M.slot, 0.004); at(disc(0.62), M.pit, 0.008);
    return p;
  }
  /** Alles is gebouwd: zet elk onderdeel op een eigen draaipunt in zijn midden. */
  finish() {
    for (const p of this.parts) {
      const box = new THREE.Box3().setFromObject(p.art), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
      p.home = c; p.size = p.small ? { x: 3, y: 3, z: 2 } : s;
      p.node.position.copy(c); p.art.position.copy(c).negate(); p.node.add(p.art); p.bed.visible = false; this.group.add(p.node, p.bed);
    }
    this.arrange(false); return this;
  }

  /** Plek op de mat, in mm vanaf het midden van de telefoon. Rechts de schroefjes en de blokken, het lange stuk eronder of links. */
  arrange(wide) {
    if (this.wide === wide) return; this.wide = wide;
    const { W, H } = this, left = W / 2 + GAP, small = this.parts.filter((p) => p.small); let y = H / 2;
    small.forEach((p, i) => { p.rest = { x: left + 3 + (i % ROW) * STEP, y: y - 3 - Math.floor(i / ROW) * STEP, turn: 0.5 + Math.sin(i * 7.3) * 0.5 }; });
    y -= Math.ceil(small.length / ROW) * STEP + GAP - 3;
    for (const p of this.parts) if (!p.small && !p.long) { p.rest = { x: left + p.size.x / 2, y: y - p.size.y / 2, turn: 0 }; y -= p.size.y + GAP; }
    let low = -H / 2 - GAP, side = -W / 2 - GAP;
    for (const p of this.parts) if (p.long) {
      if (wide) { p.rest = { x: side - p.size.x / 2, y: 0, turn: 0 }; side -= p.size.x + GAP; }
      else { p.rest = { x: -W / 2 + p.size.y / 2, y: low - p.size.x / 2, turn: Math.PI / 2 }; low -= p.size.x + GAP; }
    }
  }
  /** Rechthoek om de telefoon en alles wat ernaast ligt, in mm; schuift mee terwijl een onderdeel onderweg is. */
  extent(W, H) {
    const b = { x0: -W / 2, x1: W / 2, y0: -H / 2, y1: H / 2, out: 0 };
    for (const { t, rest: r, size: s } of this.parts) {
      if (!t) continue;
      const k = smooth(t), [w, h] = r.turn === Math.PI / 2 ? [s.y, s.x] : [s.x, s.y], go = (v, edge) => edge + (v - edge) * k;
      b.x0 = Math.min(b.x0, go(Math.min(r.x - w / 2, -W / 2), -W / 2)); b.x1 = Math.max(b.x1, go(Math.max(r.x + w / 2, W / 2), W / 2));
      b.y0 = Math.min(b.y0, go(Math.min(r.y - h / 2, -H / 2), -H / 2)); b.y1 = Math.max(b.y1, go(Math.max(r.y + h / 2, H / 2), H / 2)); b.out = Math.max(b.out, k);
    }
    return b;
  }

  get list() { return this.parts.map(({ id, name, needs }) => ({ id, name, needs, out: this.wanted.has(id) })); }
  /** Zit alles op zijn plek in de telefoon? */
  get home() { return this.parts.every((p) => !p.t); }
  find(id) { return this.parts.find((p) => p.id === id); }
  /** Welke onderdelen zijn los? Wat er eerst af moet, gaat vanzelf mee. */
  want(ids) {
    const all = new Set(), add = (id) => { const p = this.find(id); if (!p || all.has(id)) return; p.needs.forEach(add); all.add(id); };
    ids.forEach(add); this.wanted = all;
  }
  /** Wat houdt dit onderdeel tegen: eraf wat er nog op ligt, of erop wat er nog onder moet. */
  blockers(id) {
    const out = this.wanted.has(id);
    return this.parts.filter((p) => (out ? p.needs.includes(id) && this.wanted.has(p.id) : this.find(id).needs.includes(p.id) && !this.wanted.has(p.id))).map((p) => p.id);
  }
  nudge(ids) { for (const p of this.parts) if (ids.includes(p.id)) p.bump = 1; }

  /** Eén stap verder; `away` is nee als alles terug moet, bijvoorbeeld omdat het deksel dichtgaat. Zegt of er iets beweegt. */
  tick(dt, away, instant) {
    let busy = false; this.pause -= dt;
    for (const p of this.parts) {
      const to = away && this.wanted.has(p.id) ? 1 : 0;
      if (p.bump) { p.bump = instant ? 0 : Math.max(0, p.bump - dt / 0.45); busy = true; }
      if (p.t === to) continue;
      if (instant) { p.t = to; continue; }
      busy = true;
      // Wacht op wat eerst moet, en laat de schroefjes een voor een gaan
      if (p.t === 0 && p.needs.some((id) => this.find(id).t < 0.45)) continue;
      if (p.t === 1 && this.parts.some((q) => q.needs.includes(p.id) && q.t > 0.3)) continue;
      if (p.small && (p.t === 0 || p.t === 1)) { if (this.pause > 0) continue; this.pause = 0.09; }
      const d = dt / (p.small ? 0.8 : 1); p.t = to ? Math.min(1, p.t + d) : Math.max(0, p.t - d);
    }
    return busy;
  }

  /** Zet elk onderdeel neer: in de telefoon, op de mat (hoogte `mat` in de scène) of ertussenin. */
  place(mat) {
    const up = this.group, turn = up.getWorldQuaternion(new THREE.Quaternion()), back = turn.clone().invert(), n = UP.clone().applyQuaternion(turn), inv = up.matrixWorld.clone().invert(), q = new THREE.Quaternion(), e = new THREE.Euler();
    for (const p of this.parts) {
      const { t, node, rest } = p, bump = 1.8 * Math.sin(Math.PI * p.bump); p.bed.visible = t > 0; if (p.thread) p.thread.visible = t > 0;
      if (p.swap) { p.swap[0].visible = !t; p.swap[1].visible = t > 0; }
      if (!t) { node.position.copy(p.home); node.position.z += bump; node.quaternion.identity(); continue; }
      const a = smooth(t / 0.35), b = smooth((t - 0.2) / 0.6), c = smooth((t - 0.75) / 0.25), high = (p.small ? 15 : 24) * a * (1 - c) + bump;
      const pos = p.home.clone().applyMatrix4(up.matrixWorld).lerp(new THREE.Vector3(rest.x, rest.y, mat + p.size.z / 2 + 0.1), b).addScaledVector(n.clone().lerp(UP, b), high);
      // Een schroefje draait los en komt op zijn kant te liggen
      node.quaternion.copy(turn).multiply(q.setFromAxisAngle(UP, p.small ? a * Math.PI * 3 : 0)).slerp(q.setFromEuler(p.small ? e.set(-1.75, 0, rest.turn, 'ZXY') : e.set(0, 0, rest.turn)), b).premultiply(back);
      node.position.copy(pos.applyMatrix4(inv));
    }
  }

  /** Schaduw op de mat, met de vorm van het onderdeel. Komt los in de scène te staan. */
  shades(color) {
    const pad = 6, k = 5;
    this.shadows = new THREE.Group();
    for (const p of this.parts) {
      const w = p.size.x + pad * 2, h = p.size.y + pad * 2;
      const map = canvasTexture(Math.round(w * k), Math.round(h * k), (g, cw) => {
        // De vorm staat buiten beeld, alleen de vervaagde schaduw valt erin
        g.shadowColor = '#000'; g.shadowBlur = 2.6 * k; g.shadowOffsetX = 2 * cw; g.beginPath();
        if (p.small) g.roundRect((w / 2 - 1.1) * k - 2 * cw, (h / 2 - 1.3) * k, 2.2 * k, 2.6 * k, k);
        else for (const m of p.art.children) m.geometry.parameters.shapes?.getPoints().forEach(({ x, y }, i) => g[i ? 'lineTo' : 'moveTo']((x - p.home.x + w / 2) * k - 2 * cw, (p.home.y - y + h / 2) * k));
        g.fill();
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, color, transparent: true, depthWrite: false, toneMapped: false })); m.matrixAutoUpdate = false; m.renderOrder = -1; p.shadow = m; this.shadows.add(m);
    }
    return this.shadows;
  }
  castShade(mat, deep) {
    const v = new THREE.Vector3();
    for (const p of this.parts) {
      p.shadow.visible = p.t > 0.2; if (!p.shadow.visible) continue;
      const e = p.node.matrixWorld.elements, c = v.setFromMatrixPosition(p.node.matrixWorld), h = Math.max(0.4, c.z - mat + p.size.z / 2), [ax, ay] = p.small ? [[1, 0], [0, 1]] : [[e[0], e[1]], [e[4], e[5]]];
      p.shadow.material.opacity = 0.62 * deep * (1 - 0.7 * clamp(h / 30));
      p.shadow.matrix.set(ax[0], ay[0], 0, c.x + 0.4 * h, ax[1], ay[1], 0, c.y - 0.5 * h, 0, 0, 1, mat + 0.02, 0, 0, 0, 1);
    }
  }
  dispose() { this.shadows?.removeFromParent(); this.shadows?.children.forEach((m) => { m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); }); }
}
