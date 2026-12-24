/*
 * Het podium: camera, licht, draaien en de drie weergaven.
 * Er wordt alleen getekend als er iets verandert. Een app over warmte mag de
 * telefoon niet zelf opwarmen.
 */
import * as THREE from 'three';
import { buildPhone } from './phone3d.js';
import { outline, sweep, canvasTexture } from './shapes.js';
import { rampRgb, clamp } from './heat.js';
import { GlassLayer } from './glass.js';

const HOME = { yaw: -0.22, pitch: 0.08 };
const GX = 48, GY = 96;

export class Stage {
  constructor(canvas, { onFrame, onPick, reducedMotion = false, ground = false, glass = false } = {}) {
    this.canvas = canvas;
    this.onFrame = onFrame; this.onPick = onPick; this.slow = 0; this.sharp = 2.5; this.until = 0; this.settled = Infinity; this.calm = reducedMotion;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(20, 1, 50, 2000);
    this.scene.environment = this.studio(ground);
    // Android kan de 3D-weergave in de achtergrond weggooien; het studiolicht moet daarna opnieuw berekend worden
    canvas.addEventListener('webglcontextrestored', () => { this.scene.environment = this.studio(ground); this.kick(true); });
    const key = new THREE.DirectionalLight('#fffaf2', 1.5); key.position.set(-120, 160, 260);
    const rim = new THREE.DirectionalLight('#e4efff', 0.7); rim.position.set(180, 40, 120);
    this.scene.add(key, rim);
    this.pivot = new THREE.Group(); this.scene.add(this.pivot);
    if (ground) this.shade();
    this.glass = glass ? new GlassLayer(this.renderer, reducedMotion) : null;

    const heatMap = () => { const t = new THREE.DataTexture(new Uint8Array(GX * GY * 4).fill(255), GX, GY, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = t.minFilter = THREE.LinearFilter; return t; };
    this.heatTex = heatMap(); this.heatTex2 = heatMap(); // de tweede is voor de draaiende helft van een vouwtoestel
    this.shared = {
      uHeat: { value: this.heatTex }, uInside: { value: 1 }, uOutside: { value: 0 },
      uToPhone: { value: new THREE.Matrix4() }, uSize: { value: new THREE.Vector2(72, 150) },
    };
    this.shared.second = { ...this.shared, uHeat: { value: this.heatTex2 }, uToPhone: { value: new THREE.Matrix4() } };

    this.now = { yaw: HOME.yaw, pitch: HOME.pitch, open: 0, heat: 0, fold: 0 };
    this.to = { ...this.now };
    this.levels = {}; this.shown = {};
    this.selected = null;
    this.markers = [];
    this.controls();
    new ResizeObserver(() => this.resize()).observe(canvas.parentElement);
    this.resize();
  }

  /** Fotostudio met lichtbakken, voor strakke reflecties in glas en metaal. */
  studio(ground) {
    const s = new THREE.Scene();
    const box = (w, h, x, y, z, i, col = '#ffffff') => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(i), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
    };
    s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color('#8b9298').multiplyScalar(0.62), side: THREE.BackSide })));
    box(12, 34, -26, 6, 12, 5.5); box(5, 36, 27, 0, 8, 6.5); box(34, 12, 0, 30, 8, 4.5);
    box(12, 26, 26, 6, -20, 4); box(12, 26, -24, 0, -24, 4); box(40, 10, 0, -30, 4, 0.9, '#cfd6dc');
    box(3, 26, -9, 8, 34, 2.4);
    if (ground) box(90, 90, 0, 0, -36, 0.95, '#2297d7'); // de mat weerkaatst blauw in het frame
    const pm = new THREE.PMREMGenerator(this.renderer);
    const t = pm.fromScene(s, 0.012).texture; pm.dispose();
    return t;
  }

  /** Schaduw op de mat: een diepe, scherpe van de lamp en een zachte eromheen. */
  shade() {
    const soft = (blur) => canvasTexture(256, 512, (g, w, h) => { // de vorm staat buiten beeld, alleen de vervaagde schaduw valt erin
      g.shadowColor = '#000'; g.shadowBlur = blur * 2; g.shadowOffsetX = 2 * w; g.beginPath(); g.roundRect(64 - 2 * w, 128, w - 128, h - 256, 18); g.fill();
    });
    const make = (blur, opacity) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: soft(blur), color: '#03254a', transparent: true, opacity, depthWrite: false, toneMapped: false })); m.matrixAutoUpdate = false; m.renderOrder = -2; this.scene.add(m); return m; };
    this.shades = [make(40, 0.42), make(13, 0.5)];
  }
  castShade() {
    const { W, H, T } = this.size, e = this.pivot.updateMatrix() ?? this.pivot.matrix.elements;
    // Hoogte van het midden boven de mat, zodat de laagste hoek hem net raakt
    const up = (Math.abs(e[2]) * W + Math.abs(e[6]) * H + Math.abs(e[10]) * T) / 2 + 0.4;
    for (const [i, [dx, dy]] of [[0.2, -0.28], [0.55, -0.7]].entries()) {
      const ax = [e[0] + dx * e[2], e[1] + dy * e[2]], ay = [e[4] + dx * e[6], e[5] + dy * e[6]];
      const lx = Math.hypot(...ax), thin = Math.max(1, (T * 0.8) / (lx * W)); // op zijn kant blijft de dikte over
      this.shades[i].matrix.set(ax[0] * W * thin, ay[0] * H, 0, dx * up, ax[1] * W * thin, ay[1] * H, 0, dy * up, 0, 0, 1, -up, 0, 0, 0, 1);
    }
  }

  setPhone(ph, color, { keepPose = true } = {}) {
    if (this.phone) { this.pivot.remove(this.phone.root); this.phone.dispose(); this.markers = []; }
    this.phone = buildPhone(ph, color, this.shared); this.slow = 0; this.settled = performance.now() + 3500;
    this.pivot.add(this.phone.root);
    const { W, H } = this.phone.size, { fold } = this.phone;
    this.shared.uSize.value.set(W, H); if (!fold) this.now.fold = this.to.fold = 0;
    if (!keepPose) Object.assign(this.now, HOME), Object.assign(this.to, HOME);
    // Wat eraf gaat is meestal de achterkant; bij de iPhone Pro's is het de voorkant. Materialen die ook in het
    // frame zitten krijgen een eigen kopie om te vervagen
    const { lid, side } = this.phone, used = new Set(); this.phone.shell.traverse((o) => o.isMesh && used.add(o.material));
    const swap = new Map();
    lid.traverse((o) => {
      if (!o.isMesh || !used.has(o.material)) return;
      if (!swap.has(o.material)) {
        const src = o.material, m = src.clone();
        m.onBeforeCompile = src.onBeforeCompile; m.customProgramCacheKey = src.customProgramCacheKey;
        swap.set(src, m);
      }
      o.material = swap.get(o.material);
    });
    this.fadeMats = new Map(); this.fadeMats2 = new Map();
    const still = (m) => ({ base: 1, clear: !!m.userData.seeThrough, write: !m.polygonOffset });
    if (fold) { // de tweede plaat heeft een eigen deksel: het buitenscherm
      const busy = new Set(), copy = new Map(); fold.half.traverse((o) => { let q = o; while (q && q !== fold.lid) q = q.parent; if (o.isMesh && !q) busy.add(o.material); });
      fold.lid.traverse((o) => {
        if (!o.isMesh) return; const m = o.material;
        if (busy.has(m)) { if (!copy.has(m)) { const c = m.clone(); c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; copy.set(m, c); } o.material = copy.get(m); }
        this.fadeMats2.set(o.material, still(o.material));
      });
    }
    if (side > 0) lid.traverse((o) => o.isMesh && this.fadeMats.set(o.material, still(o.material)));
    else {
      lid.traverse((o) => o.isMesh && !this.fadeMats.has(o.material) && this.fadeMats.set(o.material, { base: o.material.opacity, clear: o.material.transparent, write: o.material.depthWrite }));
      this.phone.exterior.traverse((o) => { if (!o.isMesh) return; const m = o.material, q = still(m); m.opacity = 1; m.transparent = q.clear; m.depthWrite = q.write; });
    }
    if (this.view === 'inside' && !this.facingParts()) this.face('parts');
    this.resize(); this.paintHeat(); this.mark();
  }

  /** Klapt een vouwtoestel open of dicht. Van buiten draait hij meteen naar het binnenscherm. */
  setFold(on, instant = false) {
    if (!this.phone?.fold) return;
    this.to.fold = on ? 1 : 0; if (instant || this.calm) this.now.fold = this.to.fold;
    if (on && this.view === 'outside') this.face('front');
    this.aim(); this.mark(); this.kick();
  }
  get unfolded() { return this.to.fold > 0.5; }
  /** Breedte, hoogte en dikte van dit moment. */
  get size() { const p = this.phone; return p.fold && this.now.fold ? p.fold.size(this.now.fold) : p.size; }

  /** 'outside' | 'inside' | 'heat' */
  setView(view, instant = false) {
    const from = this.side; this.view = view;
    this.to.open = view === 'inside' ? 1 : 0;
    this.to.heat = view === 'heat' ? 1 : 0;
    if ((view === 'inside' || from < 0) && !this.facingParts()) this.face('parts');
    if (instant || this.calm) Object.assign(this.now, { open: this.to.open, heat: this.to.heat });
    this.kick();
  }

  /** Kant waar je de onderdelen ziet: 1 = achterkant, -1 = voorkant (iPhone Pro's, als ze open zijn). */
  get side() { return this.view === 'inside' ? this.phone?.side ?? 1 : 1; }
  facingBack() { return Math.cos(this.to.yaw) > 0; }
  facingParts() { return Math.cos(this.to.yaw) * this.side > 0; }
  face(side) {
    const turn = Math.round(this.to.yaw / (Math.PI * 2)) * Math.PI * 2;
    this.to.yaw = turn + (side === 'front' ? Math.PI + (this.unfolded ? 0.16 : 0.34) : side === 'parts' && this.side < 0 ? Math.PI + HOME.yaw : HOME.yaw);
    this.to.pitch = HOME.pitch;
    if (this.calm) Object.assign(this.now, { yaw: this.to.yaw, pitch: this.to.pitch });
    this.kick();
  }
  flip() { this.face(this.facingBack() ? 'front' : 'back'); return this.facingBack(); }

  setHeat(parts) {
    for (const p of parts) this.levels[p.id] = p.level;
    if (this.calm || !Object.keys(this.shown).length) { Object.assign(this.shown, this.levels); this.paintHeat(); }
    this.kick();
  }

  /** Verdeelt de warmte van de onderdelen vloeiend over de hele telefoon. */
  paintHeat() {
    if (!this.phone || !Object.keys(this.shown).length) return;
    const { lay, fold } = this.phone;
    this.spread(this.heatTex, lay, 1);
    // Dicht liggen de helften tegen elkaar en delen ze hun warmte; open heeft de tweede helft zijn eigen bronnen
    if (fold) this.spread(this.heatTex2, lay, 1 - this.now.fold, fold.lay);
  }
  spread(tex, lay, share, own) {
    const { W, H } = this.phone.size, d = tex.image.data, s = this.shown, src = [];
    const push = (r, level, reach, weight = 1) => r && level !== undefined && weight > 0.002 && src.push([r.x, r.y, r.w / 2, r.h / 2, level, 2 * reach * reach, weight]);
    if (own) { const k = 1 - share; push(own.battery, s.battery, 9, k); push(own.port, s.port, 3.4, 1.1 * k); push(own.speaker, s.speaker, 5, k); push(own.subboard, s.port, 5, k); }
    push(lay.battery, s.battery, 9, share); push(lay.battery2, s.battery, 6, share);
    push(lay.soc, s.soc, 7.5, 1.7 * share); push(lay.memory, s.memory, 6, 1.2 * share); push(lay.modem, s.modem, 6, 1.1 * share);
    push(lay.camera, s.camera, 6, share); push(lay.port, s.port, 3.4, 1.1 * share); push(lay.speaker, s.speaker, 5, share); push(lay.motor, s.speaker, 5, share);
    const rest = Math.max(0, (s.battery ?? 0.3) - 0.09);
    for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) {
      const x = ((i + 0.5) / GX) * W, y = (1 - (j + 0.5) / GY) * H; // rij 0 = onderkant
      let sum = rest * 0.09, tot = 0.09;
      for (const [cx, cy, hw, hh, level, f, weight] of src) {
        const dx = Math.max(0, Math.abs(x - cx) - hw), dy = Math.max(0, Math.abs(y - cy) - hh);
        const w = Math.exp(-(dx * dx + dy * dy) / f) * weight;
        sum += level * w; tot += w;
      }
      const c = rampRgb(sum / tot), k = (j * GX + i) * 4;
      d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = clamp(sum / tot) * 255;
    }
    tex.needsUpdate = true;
  }

  select(id) { this.selected = id; this.mark(); this.kick(); }

  /** Witte rand om het gekozen onderdeel. */
  mark() {
    if (!this.phone) return;
    for (const m of this.markers) { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); }
    this.markers = [];
    const a = this.phone.anchors[this.selected], { fold, root, size } = this.phone;
    if (!a || this.selected === 'display') return;
    const ring = (q, half) => {
      const m = new THREE.Mesh(sweep(outline(q.w + 3.4, q.h + 3.4, 2.6, 2, 8), [[[0, 0], [0.75, 0]]]), new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide, transparent: true, depthTest: false, toneMapped: false }));
      m.position.set(q.x, q.y, 0); m.userData = { z: a.z + 1.2, half }; m.renderOrder = 10;
      (half ? fold.half : root).add(m); this.markers.push(m);
    };
    ring(a, this.inHalf(this.selected));
    // Open zie je twee batterijen: die horen bij dezelfde meting
    if (this.selected === 'battery' && this.unfolded && fold.lay) { const b = fold.lay.battery; ring({ x: b.x - size.W / 2, y: size.H / 2 - b.y, w: b.w, h: b.h }, true); }
  }
  /** Onderdelen die bij een opengeklapt toestel in de draaiende helft zitten. */
  inHalf(id) { return id === 'port' && this.to.fold > 0; }

  controls() {
    // Luister op het hele podium, zodat slepen ook werkt als je op een druppel begint
    const el = this.canvas, box = el.parentElement; let last = null, moved = 0, finger = null;
    box.addEventListener('pointerdown', (e) => { if (last) return; last = [e.clientX, e.clientY]; moved = 0; finger = e.pointerId; });
    box.addEventListener('pointermove', (e) => {
      if (!last || e.pointerId !== finger) return;
      if (moved >= 7 && !box.hasPointerCapture(finger)) box.setPointerCapture(finger); // vanaf nu is het geen tik meer
      const dx = e.clientX - last[0], dy = e.clientY - last[1]; last = [e.clientX, e.clientY]; moved += Math.abs(dx) + Math.abs(dy);
      this.to.yaw += dx * 0.0095;
      this.to.pitch = clamp(this.to.pitch + dy * 0.005, -0.6, 0.6);
      this.kick();
    });
    const up = (e) => { if (e.pointerId !== finger) return; if (last && moved < 7 && e.type === 'pointerup' && e.target === el) this.pick(e); last = null; };
    box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up); box.addEventListener('pointerleave', up);
    el.addEventListener('keydown', (e) => {
      const k = { ArrowLeft: [-0.25, 0], ArrowRight: [0.25, 0], ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] }[e.key];
      if (!k) return;
      e.preventDefault(); this.to.yaw += k[0]; this.to.pitch = clamp(this.to.pitch + k[1], -0.6, 0.6); this.kick();
    });
  }

  pick(e) {
    if (!this.phone || this.view === 'outside') return;
    const r = this.canvas.getBoundingClientRect();
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), this.camera);
    const parts = Math.cos(this.now.yaw) * this.side > 0;
    const open = this.unfolded, seen = (t) => (t.userData.part === 'display' ? (t.userData.inner ? open && !parts : open ? parts && this.view !== 'inside' : !parts) : parts);
    // Opengeklapt zitten de poort en de tweede batterij in de draaiende helft
    const there = (t) => (t.userData.half ? open && parts : seen(t) && !(open && t.userData.part === 'port'));
    const hits = ray.intersectObjects(this.phone.targets.filter(there), false);
    const hit = hits.find((q) => q.object.userData.part !== 'battery') ?? hits[0]; // de batterij ligt onderop
    this.onPick?.(hit ? hit.object.userData.part : null);
  }

  resize() {
    const box = this.canvas.parentElement; const w = box.clientWidth, h = box.clientHeight;
    if (!w || !h) return;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.sharp));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.aim();
    this.kick(true);
  }
  /** Zet de camera zo ver weg dat de telefoon net in het vrije vlak past. */
  aim() {
    const box = this.canvas.parentElement; const w = box.clientWidth, h = box.clientHeight;
    if (!w || !h) return;
    const { W, H, t = 0 } = this.phone ? this.size : { W: 74, H: 158 };
    const half = Math.tan((this.camera.fov * Math.PI) / 360);
    // Het vrije vlak tussen de balken; de telefoon staat daar in het midden, met op de mat wat ruimte ernaast
    const m = { top: 0, bottom: 0, left: 0, right: 0, ...this.margin }; if (m.open) { m.right += m.open.right * t; m.top += m.open.top * t; }
    const high = Math.max(0.2, (h - m.top - m.bottom) / h), broad = Math.max(0.2, (w - m.left - m.right) / w);
    this.dist = Math.max((H * (this.shades ? 1.06 : 1.045)) / 2 / half / high, (W * (this.shades ? 1.34 - 0.2 * t : 1.16)) / 2 / half / this.camera.aspect / broad) + 8;
    this.camera.position.set(0, 0, this.dist); this.camera.near = this.phone?.fold ? Math.max(50, this.dist - 240) : 50; // open staat de camera ver weg; zo blijven dunne lagen netjes op volgorde
    this.camera.setViewOffset(w, h, (m.right - m.left) / 2, (m.bottom - m.top) / 2, w, h);
    this.camera.updateProjectionMatrix();
  }
  /** Hoogte van de telefoon op het scherm in px. */
  scale() { const h = this.canvas.parentElement.clientHeight; return ((this.phone?.size.H ?? 150) / (2 * Math.tan((this.camera.fov * Math.PI) / 360) * this.dist)) * h; }

  /** De telefoon is veranderd: opnieuw tekenen tot alles stilstaat. */
  kick(now = false) { this.fresh = true; if (now) this.draw(); this.run(); }
  /** Alleen het glas beweegt: blijf zo lang (in ms) meetekenen, met de telefoon zoals hij er al stond. */
  wake(ms) { if (!this.glass) return; this.until = Math.max(this.until, performance.now() + ms); this.run(); }
  run() {
    if (this.raf) return;
    let t0 = performance.now();
    const step = (t) => {
      const gone = t - t0, dt = Math.min(0.05, gone / 1000); t0 = t;
      // Haalt het toestel ongeveer een seconde lang geen 25 beelden per seconde, teken dan iets minder
      // scherp. De eerste seconden na het bouwen tellen niet mee.
      if (t > this.settled) this.slow = gone > 40 && gone < 400 ? this.slow + gone : Math.max(0, this.slow - 20);
      if (this.slow > 900 && this.sharp > 1.25) { this.sharp = Math.max(1.25, Math.min(this.sharp, window.devicePixelRatio || 1) * 0.75); this.slow = 0; this.settled = t + 1500; this.resize(); }
      const busy = this.tick(dt); this.fresh ||= busy;
      const gliding = this.draw();
      this.raf = busy || gliding || t < this.until ? requestAnimationFrame(step) : 0;
    };
    this.raf = requestAnimationFrame(step);
  }

  tick(dt) {
    let busy = false;
    const ease = (k, speed) => {
      const d = this.to[k] - this.now[k];
      if (Math.abs(d) < 0.0006) { this.now[k] = this.to[k]; return; }
      this.now[k] += d * (1 - Math.exp(-dt * speed)); busy = true;
    };
    ease('yaw', 9); ease('pitch', 9); ease('open', 4.2); ease('heat', 5);
    const fold = this.now.fold; ease('fold', 2.6); if (fold !== this.now.fold) { this.aim(); this.paintHeat(); }
    let repaint = false;
    for (const id in this.levels) {
      const d = this.levels[id] - (this.shown[id] ?? 0);
      if (Math.abs(d) < 0.003) continue;
      this.shown[id] += d * (1 - Math.exp(-dt * 3)); repaint = busy = true;
    }
    if (repaint) this.paintHeat();
    return busy;
  }

  draw() {
    const box = this.canvas.parentElement, still = this.glass && !this.fresh && this.glass.restore();
    if (!still) { this.fresh = false; if (this.phone) this.drawPhone(); else this.renderer.clear(); this.glass?.capture(); this.onFrame?.(); }
    return this.glass?.draw(box.clientWidth, box.clientHeight);
  }
  drawPhone() {
    const p = this.phone;
    const { yaw, pitch, open, heat } = this.now;
    this.pivot.rotation.set(pitch, yaw, 0);
    // Het achterglas komt los, tilt op en verdwijnt
    p.lid.position.z = open * open * 46 * p.side;
    this.lift(p.lid, this.fadeMats, open);
    p.internals.visible = open > 0.002;
    if (p.fold) {
      const both = open * clamp(this.now.fold * 1.6 - 0.5); // dicht blijft het buitenscherm zitten
      p.fold.set(this.now.fold); p.fold.lid.position.z = both * both * -46; this.lift(p.fold.lid, this.fadeMats2, both); p.fold.internals.visible = both > 0.002;
    }
    this.shared.uInside.value = clamp(open * 1.6 - 0.6);
    this.shared.uOutside.value = Math.max(heat, 0);
    for (const m of this.markers) { m.visible = Math.max(open, heat) > 0.6 && Math.cos(yaw) * this.side > 0.15; m.position.z = m.userData.z * (m.userData.half ? -1 : this.side); }
    if (this.shades) this.castShade();
    this.scene.updateMatrixWorld(true);
    this.shared.uToPhone.value.copy(p.root.matrixWorld).invert();
    if (p.fold) this.shared.second.uToPhone.value.copy(p.fold.half.matrixWorld).invert();
    this.renderer.render(this.scene, this.camera);
  }
  lift(lid, mats, open) {
    const alpha = clamp(1 - open * 1.25);
    lid.visible = alpha > 0.01;
    for (const [m, q] of mats) {
      const clear = alpha < 0.995 || q.clear;
      if (m.transparent !== clear) { m.transparent = clear; m.needsUpdate = true; }
      m.opacity = alpha * q.base; m.depthWrite = q.write && (!clear || alpha > 0.5);
    }
  }

  /** Schermpositie van een onderdeel, voor de druppels. */
  where(id) {
    const a = this.phone?.anchors[id]; if (!a) return null;
    const { W, H, T } = this.phone.size, { fold } = this.phone, f = this.now.fold, half = f > 0 && this.inHalf(id);
    const v = new THREE.Vector3(a.x, a.y, a.z * (half ? 1 - 2 * f : this.side));
    // Het scherm zit aan de andere kant: van achteren wijst de druppel naar de rand
    if (id === 'display') { const edge = this.partness > 0, t = f ? this.size.t : 0; v.set(edge ? (W / 2) * this.side + (fold ? fold.hinge * 2 * t : 0) : fold ? fold.hinge * t : 0, edge ? -H * 0.06 : 0, (-T / 2) * (1 - t)); }
    v.applyMatrix4((half ? fold.half : this.phone.root).matrixWorld).project(this.camera);
    const box = this.canvas.parentElement;
    return { x: (v.x * 0.5 + 0.5) * box.clientWidth, y: (0.5 - v.y * 0.5) * box.clientHeight };
  }
  /** Hoe recht je op de kant met de onderdelen kijkt: 1 = recht erop, -1 = de andere kant. */
  get partness() { return Math.cos(this.now.yaw) * this.side; }

  /** Foto voor de modelkiezer. */
  snapshot(type = 'image/webp', q = 0.9) { this.draw(); return this.canvas.toDataURL(type, q); }
}
