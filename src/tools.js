/*
 * Het gereedschap op de blauwe mat oppakken en terugleggen.
 *
 * Wat ligt, hoort bij de foto van de mat (zie mat.js). Pak je iets op, dan verdwijnt het daar
 * en tekenen we het in de 3D-weergave boven de telefoon, zodat het glas het ook breekt.
 *  slepen   het gereedschap volgt je vinger; laat je los bij zijn plek, dan gaat het weer liggen
 *  tikken   oppakken, en nog een keer tikken legt terug
 * In de reparatiemodus ligt er meer gereedschap, op de werkbank. Die schuift mee met de camera, dus
 * daar tekenen we ook wat ligt. Wat je ermee doet, beslist work.js.
 * Je hebt er één tegelijk vast. Raak je iets anders aan, dan werkt de telefoon zoals altijd.
 */
import * as THREE from 'three';
import { clamp } from './heat.js';
import { el } from './widget.js';

const NAMES = { pincet: 'Pincet', nylon: 'Spudger', schroevendraaier: 'Schroevendraaier', zuignap: 'Zuignap', fohn: 'Lijmverwarmer', meter: 'Warmtemeter', plectrum: 'Plectrum', lijm: 'Lijmrol' };
const TILT = 0.2, GROW = 0.05; // hoe schuin je het vasthoudt, en hoeveel groter het van dichtbij lijkt
const NEAR = 56, FINGER = 22; // px: zo dicht bij zijn plek legt loslaten terug, en zo ver ernaast raak je het nog

const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

/** Haalt de schaduw van de mat uit de foto, en maakt een zachte schaduw voor als het erboven hangt. */
function cutOut(img) {
  const w = img.naturalWidth, h = img.naturalHeight, body = canvas(w, h), g = body.getContext('2d'); g.drawImage(img, 0, 0);
  const px = g.getImageData(0, 0, w, h); for (let i = 3; i < px.data.length; i += 4) px.data[i] = clamp((px.data[i] - 200) / 50) * 255; // schaduw is nooit dekkender dan 200
  g.putImageData(px, 0, 0);
  const shade = canvas(w, h), q = shade.getContext('2d'); q.shadowColor = '#000'; q.shadowBlur = 34; q.shadowOffsetX = 2 * w; q.drawImage(body, -2 * w, 0);
  return [img, shade, body].map((c) => { const t = new THREE.Texture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t; });
}

export class Tools {
  /** stage: het podium; mat: het doek waar paintMat op tekent; root: hier komen de knoppen voor toetsenbord en schermlezer */
  constructor(stage, mat, root) {
    this.stage = stage; this.mat = mat; this.root = root; this.list = []; this.scene = new THREE.Scene(); this.camera = new THREE.OrthographicCamera(0, 1, 0, -1, -1, 1);
    stage.tools = this; this.listen();
  }
  get held() { return this.list.find((t) => t.up && !t.home && !t.stuck); }
  /** Zet gereedschap ergens vast (de zuignap op de achterkant); `at` zegt elke keer waar, in px. */
  stick(id, at) { const t = this.list.find((q) => q.spot.id === id); if (!t) return; this.lift(t); t.grab = t.pose = null; t.stuck = at; this.stage.kick(); }
  unstick() { for (const t of this.list) if (t.stuck) this.back(t); }
  get stuckAt() { return this.list.find((t) => t.stuck)?.stuck(); }

  /** De mat is opnieuw getekend: alles ligt weer op zijn plek. laid komt uit paintMat. */
  place(laid) {
    const focus = this.list.findIndex((t) => t.button === document.activeElement);
    for (const t of this.list) this.hide(t);
    this.laid = laid; this.bench = laid.spots.some((s) => s.mm); if (this.bench) this.follow3d(laid.spots);
    this.list = laid.spots.map((spot) => {
      const button = el('button', { onclick: () => this.toggle(t) }), t = { spot, button }; // up = los van de mat, home = op weg terug
      Object.assign(button.style, { left: `${spot.x - FINGER}px`, top: `${spot.y - spot.len / 2}px`, width: `${2 * FINGER}px`, height: `${spot.len}px`, transform: `rotate(${spot.turn}rad)` });
      this.label(t); return t;
    });
    if (this.bench) for (const t of this.list) this.show(t);
    this.root.replaceChildren(...this.list.map((t) => t.button)); this.list[focus]?.button.focus({ preventScroll: true });
    this.stage.kick();
  }
  label(t) { const up = !!t.up && !t.home; t.button.setAttribute('aria-label', `${NAMES[t.spot.id]} ${up ? 'terugleggen' : 'oppakken'}`); t.button.setAttribute('aria-pressed', up); }

  /** De werkbank ligt vast onder de telefoon: waar ligt het gereedschap nu op het scherm? */
  follow3d(spots) { for (const s of spots) { const [x, y, len] = s.mm, at = this.stage.spot(x, y); Object.assign(s, { x: at.x, y: at.y, len: len * at.k, turn: at.turn }); } }
  /**
   * Zo ligt het gereedschap terwijl je ermee werkt: de punt op (x, y), gedraaid over `turn`, eventueel samengeknepen (`squeeze`)
   * of groter (`big`). `null` laat het weer gewoon liggen. Zegt of het gereedschap er is.
   */
  pose(id, pose) {
    const t = this.list.find((q) => q.spot.id === id); if (!t) return false;
    if (!pose) { if (t.pose) { t.pose = null; t.rest = true; this.stage.kick(); } return true; }
    if (!t.up) this.lift(t); t.pose = pose; t.home = false; this.stage.kick(); return true;
  }
  /** Reikt naar een plek op het scherm en gaat daarna vanzelf terug: zo zie je waar je het gereedschap gebruikt. */
  reach(id, x, y) {
    const t = this.list.find((q) => q.spot.id === id); if (!t || this.stage.calm) return;
    const keep = this.held === t; this.lift(t); t.keep = keep; const r = t.spot.wide ? 0 : t.spot.len / 2; t.goal = { x: x - Math.sin(TILT) * r, y: y + Math.cos(TILT) * r }; t.stay = 0.75;
  }
  /** Even opwippen: dit gereedschap heb je nodig. */
  hint(id) { const t = this.list.find((q) => q.spot.id === id); if (!t || t.up || this.stage.calm) return; this.lift(t); t.hinting = true; t.goal = { x: t.spot.x, y: t.spot.y - 10 }; t.stay = 0.18; }
  /** Wat je nu in je hand hebt, om te kunnen werken. */
  get hand() { const t = this.held; return t && !t.hinting ? t.spot.id : null; }

  toggle(t) { if (t.up && !t.home && !t.hinting) this.back(t); else { this.lift(t); t.rest = true; } }
  lift(t) {
    const other = this.held; if (other && other !== t) this.back(other);
    if (!t.up) { Object.assign(t, { up: true, x: t.spot.x, y: t.spot.y, turn: t.spot.turn, high: 0 }); this.show(t); this.relay(); }
    t.home = t.rest = t.keep = t.hinting = false; t.stay = 0; t.goal = { x: t.x, y: t.y }; this.label(t); this.stage.kick(true); // meteen, anders is er één beeld lang niets te zien
  }
  back(t = this.held) { if (!t?.up) return; t.home = true; t.grab = t.stuck = t.pose = null; this.label(t); this.stage.kick(); }

  /** Op de mat ligt alleen wat niet is opgepakt. */
  relay() { this.laid.set(new Set(this.list.filter((t) => t.up).map((t) => t.spot))); this.stage.glass?.setMat(this.mat); }
  show(t) {
    if (t.meshes) return;
    const maps = (this.maps ??= {})[t.spot.id] ??= cutOut(t.spot.img), { w, h, spec } = t.spot, k = 1 / spec; // op maat gezet in draw()
    t.meshes = maps.map((map, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w * k, h * k), new THREE.MeshBasicMaterial({ map, color: i === 1 ? this.stage.ground.drop : '#ffffff', transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); this.scene.add(m); return m; });
  }
  hide(t) { for (const m of t.meshes ?? []) { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); } t.meshes = null; t.up = t.home = false; t.grab = null; }
  /** Het gereedschap ligt weer. */
  land(t) { if (this.bench) { t.up = t.home = false; t.grab = null; } else this.hide(t); }

  /** Een stap van de beweging; geeft true zolang er iets beweegt. Het podium roept dit aan. */
  tick(dt) {
    let busy = false; if (this.bench) this.follow3d(this.laid.spots);
    for (const t of this.list) {
      if (!t.up) continue;
      if (t.stay > 0) { busy = true; t.stay -= dt; if (t.stay <= 0) { if (t.keep) t.rest = true; else this.back(t); } }
      if (this.stage.to.near && !t.home) this.back(t); // de instellingen komen eroverheen
      const to = t.home ? { x: t.spot.x, y: t.spot.y, turn: t.spot.turn, high: 0 } : { ...(t.rest ? { x: t.spot.x + 4, y: t.spot.y - 14 } : t.goal), turn: t.spot.turn + TILT, high: 1 }, k = this.stage.calm ? 1 : 1 - Math.exp(-dt * 13);
      let far = 0;
      for (const [q, size] of [['turn', 200], ['high', 40], ['x', 1], ['y', 1]]) {
        if (t.grab && (q === 'x' || q === 'y')) continue;
        const d = to[q] - t[q]; t[q] += d * k; far = Math.max(far, Math.abs(to[q] - t[q]) * size);
      }
      if (t.grab) this.follow(t);
      if (t.pose) { const { x, y, turn = 0 } = t.pose, r = t.spot.wide ? 0 : t.spot.len / 2; Object.assign(t, { x: x - Math.sin(turn) * r, y: y + Math.cos(turn) * r, turn, high: 0.6 }); continue; }
      if (t.stuck) { const [x, y] = t.stuck(); Object.assign(t, { x, y, turn: 0, high: 0 }); continue; }
      if (far > 0.4) { busy = true; continue; }
      if (t.home) { this.land(t); this.label(t); this.relay(); } else { Object.assign(t, to, t.grab && { x: t.x, y: t.y }); }
    }
    return busy;
  }
  /** Houdt de plek waar je het vastpakte precies onder je vinger. */
  follow(t) { const { u, v, x, y } = t.grab, c = Math.cos(t.turn), s = Math.sin(t.turn), k = 1 + GROW * t.high; t.x = x - (u * c - v * s) * k; t.y = y - (u * s + v * c) * k; t.goal = { x: t.x, y: t.y }; }

  draw(renderer) {
    const box = this.mat.parentElement, w = box.clientWidth, h = box.clientHeight, seen = this.bench ? this.stage.bench : 1; let n = 0;
    if (this.bench) this.follow3d(this.laid.spots);
    for (const t of [...this.list].sort((a, b) => !!a.up - !!b.up)) {
      if (!t.meshes || !seen) continue;
      if (!t.up) Object.assign(t, { x: t.spot.x, y: t.spot.y, turn: t.spot.turn, high: 0 });
      if (this.bench) this.seat(t);
      const [flat, shade, body] = t.meshes, size = (1 + GROW * t.high) * t.spot.len;
      const big = t.pose?.big ?? 1, squeeze = t.pose?.squeeze ?? 1;
      for (const m of t.meshes) { m.position.set(t.x, -t.y, 0); m.rotation.z = -t.turn; m.scale.set(size * big * squeeze, size * big, 1); m.renderOrder = n++; }
      shade.position.x += 16 * t.high; shade.position.y -= 22 * t.high; // de lamp staat linksboven
      flat.material.opacity = 1 - t.high; shade.material.opacity = 0.5 * t.high * seen; body.material.opacity = t.up ? seen : 0; if (seen < 1) flat.material.opacity *= seen;
    }
    if (!n) return;
    Object.assign(this.camera, { right: w, bottom: -h }).updateProjectionMatrix();
    const clear = renderer.autoClear; renderer.autoClear = false; renderer.render(this.scene, this.camera); renderer.autoClear = clear;
  }

  /** Zet de knop voor de schermlezer op dezelfde plek. */
  seat({ button: { style }, spot: { x, y, len } }) { style.left = `${(x - FINGER).toFixed(1)}px`; style.top = `${(y - len / 2).toFixed(1)}px`; style.height = `${len.toFixed(1)}px`; }

  /** Plek langs en naast het gereedschap, gemeten vanaf het midden. */
  local(t, x, y) { const at = t.up ? t : t.spot, dx = x - at.x, dy = y - at.y, c = Math.cos(at.turn), s = Math.sin(at.turn), k = t.up ? 1 + GROW * t.high : 1; return { u: (dx * c + dy * s) / k, v: (dy * c - dx * s) / k }; }
  /** Welk gereedschap ligt hier? Wat je vasthoudt ligt boven op de telefoon, de rest eronder. */
  hit(x, y) {
    const over = (t) => { const { u, v } = this.local(t, x, y); return Math.abs(u) < (t.spot.wide ? Math.max(FINGER, t.spot.len / 2) : FINGER) && Math.abs(v) < t.spot.len / 2 + (t.spot.wide ? 0 : 8); };
    // Op de werkbank liggen ze dicht naast elkaar: het dichtstbijzijnde wint, ook van wat je vasthoudt
    const off = (t) => Math.abs(this.local(t, x, y).u), list = this.list.filter(over).sort((a, b) => (this.bench ? off(a) - off(b) : !!b.up - !!a.up || off(a) - off(b)));
    return list.find((t) => t.up || !this.covered(x, y));
  }
  /** Ligt de telefoon over dit punt heen? */
  covered(x, y) {
    const { stage } = this; if (!stage.phone) return false;
    const { W, H } = stage.size, box = this.mat.parentElement, v = new THREE.Vector3(); let inside = false;
    const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { v.set((a * W) / 2, (b * H) / 2, 0).applyMatrix4(stage.pivot.matrixWorld).project(stage.camera); return [(v.x * 0.5 + 0.5) * box.clientWidth, (0.5 - v.y * 0.5) * box.clientHeight]; });
    for (let i = 0, j = 3; i < 4; j = i++) if (q[i][1] > y !== q[j][1] > y && x < ((q[j][0] - q[i][0]) * (y - q[i][1])) / (q[j][1] - q[i][1]) + q[i][0]) inside = !inside;
    return inside;
  }

  /**
   * Luistert vóór het podium, zodat de telefoon niet meedraait met het gereedschap. Is `work` er (de reparatiemodus),
   * dan gaat elke aanraking van de telefoon en de onderdelen daarheen. Twee vingers knijpen en draaien de werkbank,
   * en met één vinger over de lege mat draai je hem (ingezoomd: schuiven).
   */
  listen() {
    const { stage } = this, cv = stage.canvas, box = cv.parentElement, fingers = new Map(); let drag = null, two = false, tap = null;
    const spot = (e) => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const at = (e) => (e.target === cv && !stage.to.near && !document.body.classList.contains('sheet-open') ? this.hit(...spot(e)) : undefined);
    const points = (t, xy) => { if (!t || t.spot.wide) return [xy]; const r = t.spot.len / 2; return [[t.x + Math.sin(t.turn) * r, t.y - Math.cos(t.turn) * r], xy]; }; // de punt, en je vinger
    const working = () => !!this.work && this.bench && !stage.to.near;
    /** Er komt een tweede vinger bij: wat de eerste deed, telt niet. */
    const drop = () => { const d = drag; drag = null; if (!d || d.view) return; const t = d.t; if (t?.grab) { t.grab = null; t.rest = true; } this.work?.pointer('cancel', t?.spot.id ?? null, [[d.x, d.y]]); };
    box.addEventListener('pointerdown', (e) => {
      if (e.target !== cv || (e.pointerType === 'mouse' && e.button)) return;
      if (e.isPrimary) { fingers.clear(); two = false; drag = null; }
      const [x, y] = spot(e), work = working();
      if (work) {
        fingers.set(e.pointerId, [x, y]);
        if (fingers.size > 1) { e.stopPropagation(); if (fingers.size === 2) { drop(); two = true; for (const id of fingers.keys()) cv.setPointerCapture(id); } return; }
      }
      if (!e.isPrimary || drag) return;
      let t = at(e);
      if (work && t && !t.stuck && this.work.onPhone(x, y)) t = undefined; // op en vlak om de telefoon werk je
      if (!t && !work) return;
      e.stopPropagation(); cv.setPointerCapture(e.pointerId);
      if (t && !t.stuck) { const was = !!t.up && !t.home; t.pose = null; this.lift(t); drag = { id: e.pointerId, t, was, x, y, far: 0, own: true }; t.grab = { ...this.local(t, x, y), x, y }; if (work) this.work.pointer('down', t.spot.id, [[x, y]]); return; }
      if (!this.work.touches(x, y)) { drag = { id: e.pointerId, view: true, x, y, at: [x, y], far: 0 }; return; }
      t = this.held ?? null; drag = { id: e.pointerId, t, x, y, far: 0 };
      if (t) { t.pose = null; this.lift(t); t.grab = { u: 0, v: t.spot.wide ? 0 : -t.spot.len / 2, x, y }; this.follow(t); }
      this.work.pointer('down', t?.spot.id ?? null, [[x, y]]);
    }, true);
    box.addEventListener('pointermove', (e) => {
      const [x, y] = spot(e), was = fingers.get(e.pointerId);
      if (two) { // knijpen zoomt, draaien draait, en samen schuiven schuift
        if (!was) return; e.stopPropagation(); fingers.set(e.pointerId, [x, y]);
        const other = [...fingers].find(([id]) => id !== e.pointerId)?.[1]; if (!other) return;
        const gap = (p) => Math.max(24, Math.hypot(p[0] - other[0], p[1] - other[1])), angle = (p) => Math.atan2(p[1] - other[1], p[0] - other[0]), turn = angle([x, y]) - angle(was);
        stage.zoomTo((stage.zoom * gap([x, y])) / gap(was), (was[0] + other[0]) / 2, (was[1] + other[1]) / 2, (x + other[0]) / 2, (y + other[1]) / 2);
        stage.orbit(Math.atan2(Math.sin(turn), Math.cos(turn))); return;
      }
      if (!drag) { if (e.pointerType === 'mouse' && !e.buttons) cv.style.cursor = at(e) ? 'pointer' : ''; return; }
      if (e.pointerId !== drag.id) return;
      e.stopPropagation(); const { t, own } = drag; drag.far = Math.max(drag.far, Math.hypot(x - drag.x, y - drag.y));
      if (drag.view) {
        const [px, py] = drag.at; drag.at = [x, y]; if (drag.far < 7) return;
        if (stage.zoom > 1.01) stage.zoomTo(stage.zoom, px, py, x, y); else stage.orbit((x - px) * 0.008, (y - py) * 0.005);
        return;
      }
      if (t?.grab) { Object.assign(t.grab, { x, y }); this.follow(t); stage.kick(); }
      this.work?.pointer('move', t?.spot.id ?? null, own ? points(t, [x, y]) : [[x, y]]);
    }, true);
    const end = (e) => {
      const known = fingers.delete(e.pointerId);
      if (two) { if (known) e.stopPropagation(); if (!fingers.size) two = false; return; }
      if (e.pointerId !== drag?.id) return;
      e.stopPropagation(); const { t, was, far, own, view } = drag, xy = spot(e); drag = null;
      const phase = e.type === 'pointercancel' ? 'cancel' : 'up';
      if (view) { // twee keer tikken op de mat zoomt in, en nog een keer weer uit
        if (far >= 7 || phase !== 'up') return;
        const twice = tap && e.timeStamp - tap.t < 320 && Math.hypot(xy[0] - tap.x, xy[1] - tap.y) < 32; if (twice) stage.zoomTo(stage.zoom > 1.01 ? 1 : 2.5, ...xy);
        tap = twice ? null : { t: e.timeStamp, x: xy[0], y: xy[1] }; return;
      }
      if (!t) { this.work?.pointer(phase, null, [xy]); return; }
      if (!t.grab) { this.work?.pointer('cancel', t.spot.id, [xy]); return; } // onderweg al teruggelegd
      const pts = own ? points(t, xy) : [xy]; t.grab = null;
      if (own && far < 7) { this.work?.pointer('cancel', t.spot.id, pts); if (was) this.back(t); else t.rest = true; } // een tik
      else if (own && Math.hypot(t.x - t.spot.x, t.y - t.spot.y) < NEAR) { this.work?.pointer('cancel', t.spot.id, pts); this.back(t); }
      else if (this.work) { this.work.pointer(phase, t.spot.id, pts); if (!t.stuck && !t.home) Object.assign(t, { stay: 0.45, keep: true }); } // daarna houd je het vast
      stage.kick();
    };
    for (const type of ['pointerup', 'pointercancel']) box.addEventListener(type, end, true);
  }
}
