/*
 * Losse onderdelen, voor de reparatiemodus. Een binnenwerk zegt met `loose` wat eraf kan (zie loose-s26.js):
 *   loose: { parts: { naam: { name, needs, screws, holes, more, face, flip } }, zones, frame }
 * needs   wat er eerst af moet
 * screws  de schroefjes die hem vasthouden, uit de lijst `screws` van het binnenwerk; [nummer, hoogte] als hij hoger zit.
 *         Is dat nummer een leeg gaatje, dan krijgt het alleen in de reparatiemodus een schroefje
 * holes   de gaatjes die in dit onderdeel zitten en dus meegaan
 * more    stukken die je alleen in de reparatiemodus ziet, omdat ze in het gewone beeld al weg zijn
 * face    tekening van het onderdeel zoals het er los uitziet, zonder de schaduwen van de telefoon
 * flip    komt met de binnenkant naar boven te liggen
 * zones   welk onderdeel de chips en stekkers boven (top) en onder (bot) en de lenzen (tubes) meeneemt
 * frame   tekening van de lege telefoon
 * Bij de stukken in `pieces` staat de naam achteraan. Schroefjes heten screw-<nummer>.
 * Waar alles op de werkbank ligt, staat in bench.json. Wat eraf is, ligt daar stil, ook als je de telefoon draait.
 */
import * as THREE from 'three';
import { canvasTexture, disc } from './shapes.js';
import BENCH from './bench.json' with { type: 'json' };

const clamp = (v) => Math.min(1, Math.max(0, v)), smooth = (v) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const UP = new THREE.Vector3(0, 0, 1);

export class Loose {
  constructor(group, spec, { W, H }) { this.group = group; this.spec = spec.parts; this.W = W; this.H = H; this.parts = []; this.wanted = new Set(); this.pause = 0; for (const id in spec.parts) this.part(id); }

  /** Het onderdeel met deze naam; de eerste keer wordt het aangemaakt. */
  part(id, extra) {
    let p = this.parts.find((q) => q.id === id);
    if (!p) { p = { id, needs: [], only: [], bed: [], ...this.spec[id], ...extra, art: new THREE.Group(), node: new THREE.Group(), t: 0, bump: 0, free: 0, pop: false, glide: 1 }; this.parts.push(p); }
    return p;
  }
  /** Een schroefje: onder de kop komt de draad, en in `host` blijft een gat achter. `only`: alleen in de reparatiemodus. */
  screw(n, { x, y, z, needs, only, host, head }, M) {
    const p = this.part(`screw-${n}`, { name: 'Schroefje', small: true, needs });
    const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.5, 2.3, 20).rotateX(Math.PI / 2), M.screw); thread.position.set(x, y, z - 1.15); thread.visible = false; p.thread = thread; p.art.add(thread, ...head);
    if (only) { p.only = head; return p; }
    p.bed = [[disc(1), M.slot, 0.004], [disc(0.62), M.pit, 0.008]].map(([g, mat, dz]) => { const m = new THREE.Mesh(g, mat); m.position.set(x, y, z + dz); m.visible = false; host.add(m); return m; });
    return p;
  }
  /** Alles is gebouwd: zet elk onderdeel op een eigen draaipunt in zijn midden. De achterkant hangt in `outer`, want die zie je ook als hij dicht is. */
  finish(outer = this.group) {
    for (const p of this.parts) {
      const box = new THREE.Box3().setFromObject(p.art), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
      p.home = c; p.size = p.small ? { x: 3, y: 3, z: 2 } : s;
      p.node.position.copy(c); p.art.position.copy(c).negate(); p.node.add(p.art); (p.flip ? outer : this.group).add(p.node);
    }
    this.show(false); this.arrange(false); return this;
  }
  /** Zet de telefoon klaar om uit elkaar te halen, of weer zoals je hem anders ziet. Dat gebeurt terwijl de achterkant dicht zit. */
  show(on) {
    if (this.shown === on) return; this.shown = on;
    for (const p of this.parts) for (const m of p.only) m.visible = on;
    if (this.ground) this.ground.mesh.material = this.ground.looks[on ? 1 : 0];
  }

  /** De werkbank staand of liggend. Alle plekken worden mm vanaf het midden van de telefoon. */
  arrange(wide) {
    if (this.wide === wide) return; this.wide = wide;
    const b = this.bench = BENCH[wide ? 'liggend' : 'staand'], [px, py] = b.phone, [sx, sy, step, row] = b.schroef; let n = 0;
    this.area = { x0: Math.min(0, ...Object.values(b.gereedschap).map(([x]) => x - 14)) - px, x1: b.size[0] - px, y0: py - b.size[1], y1: py };
    for (const p of this.parts) {
      if (p.small) { p.rest = { x: sx + (n % row) * step - px, y: py - sy - Math.floor(n / row) * step, turn: 0.5 + Math.sin(n * 7.3) * 0.5, w: 3, h: 3 }; n += 1; continue; }
      const [x, y, w, h, turn] = b.vak[p.id]; p.rest = { x: x - px, y: py - y, turn: turn ? Math.PI / 2 : 0, w, h };
    }
  }
  /** Rechthoek om de telefoon, het gereedschap en alles wat ernaast ligt, in mm; schuift mee terwijl een onderdeel onderweg is. `at` = hoe ver de werkbank er is. */
  extent(W, H, at = 1) {
    const b = { x0: -W / 2 + (this.area.x0 + W / 2) * at, x1: W / 2, y0: -H / 2, y1: H / 2, out: at };
    for (const { t, rest: r } of this.parts) {
      if (!t) continue; const k = smooth(t), w = r.w / 2 + 3, h = r.h / 2 + 3, go = (v, edge) => edge + (v - edge) * k;
      b.x0 = Math.min(b.x0, go(r.x - w, W / 2)); b.x1 = Math.max(b.x1, go(r.x + w, -W / 2)); b.y0 = Math.min(b.y0, go(r.y - h, H / 2)); b.y1 = Math.max(b.y1, go(r.y + h, -H / 2));
    }
    return b;
  }

  get list() { return this.parts.map(({ id, name, needs }) => ({ id, name, needs, out: this.wanted.has(id) })); }
  /** Zit alles op zijn plek in de telefoon? */
  get home() { return this.parts.every((p) => !p.t && p.glide >= 1); }
  /** Moet alles eruit? */
  get bare() { return this.wanted.size === this.parts.length; }
  /** Dan moet de hele werkbank in beeld: alles ligt eruit, of je bent aan het terugzetten en moet erbij kunnen. */
  get whole() { return this.bare || this.back; }
  find(id) { return this.parts.find((p) => p.id === id); }
  /** Welke onderdelen zijn los? Wat er eerst af moet, gaat vanzelf mee, behalve met `exact`. */
  want(ids, exact) {
    const all = new Set(), add = (id) => { const p = this.find(id); if (!p || all.has(id)) return; if (!exact) p.needs.forEach(add); all.add(id); };
    ids.forEach(add); this.wanted = all;
  }
  /**
   * De stand van de reparatiemodus: precies deze onderdelen liggen eruit, en deze stekkers staan omhoog.
   * Wat je net zelf vasthield (of losdraaide) glijdt vanaf daar naar zijn plek; de rest beweegt zoals altijd.
   */
  state({ out, popped, peel, off }, terug) {
    this.want(out, true); this.back = terug; const fresh = !out.length && !popped.length;
    for (const p of this.parts) {
      p.pop = popped.includes(p.id); if (p.id === 'back') p.peel = peel; const to = this.wanted.has(p.id) ? 1 : 0;
      if (p.drag) { this.leave(p); p.t = to; }
      else if (p.free && to !== p.t) { this.leave(p); p.t = to; }
      if (p.small && (to || fresh || p.t !== to)) p.free = 0;
    }
  }
  /** Onthoud waar hij nu is; vandaar glijdt hij naar zijn plek. */
  leave(p) { p.from = p.node.getWorldPosition(new THREE.Vector3()); p.fromTurn = p.node.getWorldQuaternion(new THREE.Quaternion()); p.glide = 0; p.drag = null; }
  /** Wat houdt dit onderdeel tegen: eraf wat er nog op ligt, of erop wat er nog onder moet. */
  blockers(id) {
    const out = this.wanted.has(id);
    return this.parts.filter((p) => (out ? p.needs.includes(id) && this.wanted.has(p.id) : this.find(id).needs.includes(p.id) && !this.wanted.has(p.id) && !p.pop)).map((p) => p.id);
  }
  nudge(ids) { for (const p of this.parts) if (ids.includes(p.id)) p.bump = 1; }

  /** Eén stap verder; `away` is nee als alles terug moet, bijvoorbeeld omdat het deksel dichtgaat. Zegt of er iets beweegt. */
  tick(dt, away, instant) {
    let busy = false; if (!this.wanted.size || !away) dt *= 2.5; this.pause -= dt; // alles terug mag vlot
    for (const p of this.parts) {
      const to = away && this.wanted.has(p.id) ? 1 : 0;
      if (p.bump) { p.bump = instant ? 0 : Math.max(0, p.bump - dt / 0.45); busy = true; }
      if (p.glide < 1) { p.glide = instant ? 1 : Math.min(1, p.glide + dt / 0.35); busy = true; }
      if (p.t === to) continue;
      if (instant) { p.t = to; continue; }
      busy = true;
      // Wacht op wat eerst moet, en laat de schroefjes een voor een gaan
      if (p.t === 0 && p.needs.some((id) => this.find(id).t < 0.45)) continue;
      if (p.t === 1 && this.parts.some((q) => q.needs.includes(p.id) && q.t > 0.3)) continue;
      if (p.small && (p.t === 0 || p.t === 1)) { if (this.pause > 0) continue; this.pause = 0.09; }
      const d = dt / (p.small ? 0.8 : p.flip ? 1.25 : 1); p.t = to ? Math.min(1, p.t + d) : Math.max(0, p.t - d);
    }
    return busy;
  }

  /** Zet elk onderdeel neer: in de telefoon, op de werkbank (hoogte `mat` in de scène) of ertussenin. */
  place(mat) {
    const up = this.group, turn = up.getWorldQuaternion(new THREE.Quaternion()), back = turn.clone().invert(), n = UP.clone().applyQuaternion(turn), inv = up.matrixWorld.clone().invert(), q = new THREE.Quaternion(), e = new THREE.Euler();
    for (const p of this.parts) {
      const { t, node, rest } = p, bump = 1.8 * Math.sin(Math.PI * p.bump); for (const m of p.bed) m.visible = t > 0; if (p.thread) p.thread.visible = t > 0;
      if (p.swap) { p.swap[0].visible = !t; p.swap[1].visible = t > 0; }
      if (!t) {
        node.position.copy(p.home); node.position.z += bump + 2.6 * p.free + (p.pop ? 1.6 : 0) + (p.peel ? 2.4 : 0); node.quaternion.identity();
        if (p.free) node.quaternion.setFromAxisAngle(UP, p.free * Math.PI * 6); if (p.thread) p.thread.visible = p.free > 0;
        this.held(p, turn, back, inv); continue;
      }
      const a = smooth(t / 0.35), b = smooth((t - 0.2) / 0.6), c = smooth((t - 0.75) / 0.25), high = (p.small ? 15 : p.flip ? 46 : 24) * a * (1 - c) + bump;
      const pos = p.home.clone().applyMatrix4(up.matrixWorld).lerp(new THREE.Vector3(rest.x, rest.y, mat + p.size.z / 2 + 0.1), b).addScaledVector(n.clone().lerp(UP, b), high);
      // Een schroefje draait los en komt op zijn kant te liggen
      node.quaternion.copy(turn).multiply(q.setFromAxisAngle(UP, p.small ? a * Math.PI * 3 : 0)).slerp(q.setFromEuler(p.small ? e.set(-1.75, 0, rest.turn, 'ZXY') : e.set(0, p.flip ? Math.PI * 0.9999 : 0, rest.turn)), b).premultiply(back);
      node.position.copy(pos.applyMatrix4(inv)); this.held(p, turn, back, inv);
    }
  }
  /** Aan je vinger, of net losgelaten en onderweg naar zijn plek. `p.node` staat al waar hij hoort. */
  held(p, turn, back, inv) {
    const { node } = p;
    if (p.drag) { node.position.copy(p.drag).applyMatrix4(inv); return; }
    if (p.glide >= 1) return;
    const k = smooth(p.glide), to = node.position.clone().applyMatrix4(this.group.matrixWorld), spin = turn.clone().multiply(node.quaternion);
    node.position.copy(p.from.clone().lerp(to, k).applyMatrix4(inv)); node.quaternion.copy(p.fromTurn).slerp(spin, k).premultiply(back);
  }

  /** Schaduw op de werkbank, met de vorm van het onderdeel. Komt los in de scène te staan. */
  shades(color) {
    const pad = 6, k = 5;
    this.shadows = new THREE.Group();
    for (const p of this.parts) {
      const w = p.size.x + pad * 2, h = p.size.y + pad * 2;
      const map = canvasTexture(Math.round(w * k), Math.round(h * k), (g, cw) => {
        // De vorm staat buiten beeld, alleen de vervaagde schaduw valt erin
        g.shadowColor = '#000'; g.shadowBlur = 2.6 * k; g.shadowOffsetX = 2 * cw; g.beginPath();
        if (p.small) g.roundRect((w / 2 - 1.1) * k - 2 * cw, (h / 2 - 1.3) * k, 2.2 * k, 2.6 * k, k);
        else if (p.flip) g.roundRect(pad * k - 2 * cw, pad * k, p.size.x * k, p.size.y * k, 8 * k);
        else for (const m of p.art.children) m.geometry?.parameters.shapes?.getPoints().forEach(({ x, y }, i) => g[i ? 'lineTo' : 'moveTo']((x - p.home.x + w / 2) * k - 2 * cw, (p.home.y - y + h / 2) * k));
        g.fill();
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, color, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })); m.matrixAutoUpdate = false; m.renderOrder = -1; p.shadow = m; this.shadows.add(m);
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
  dispose() {
    for (const m of this.ground?.looks ?? []) if (m !== this.ground.mesh.material) { if (!m.map.userData.keep) m.map.dispose(); m.dispose(); }
    this.shadows?.removeFromParent(); this.shadows?.children.forEach((m) => { m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); });
  }
}
