/*
 * Het podium: camera, licht, draaien en de drie weergaven.
 * Er wordt alleen getekend als er iets verandert. Een app over warmte mag de
 * telefoon niet zelf opwarmen.
 */
import * as THREE from 'three';
import { buildPhone } from './phone3d.js';
import { outline, sweep, canvasTexture } from './shapes.js';
import { rampRgb, clamp } from './heat.js';
import { PLAY } from './lights.js';
import { GlassLayer } from './glass.js';
import { cutouts, innerHole } from './onphone.js';
import { explode } from './explode.js';

const soft = (t) => t * t * (3 - 2 * t);
const HOME = { yaw: -0.22, pitch: 0.08 };
const MOST = 5; // verder inzoomen kan niet
const GX = 48, GY = 96;
const APART = { yaw: -0.62, pitch: 0.36 }, OUT = 1.7, BACK = 1.15, SWAY = 7; // uit elkaar: van opzij bekeken, hoeveel seconden heen en terug, en hoe lang alles nog deint
const PULL = 0.13; // zo ver open trekken de magneten van een vouwtoestel hem vanzelf dicht

export class Stage {
  constructor(canvas, { onFrame, onPick, reducedMotion = false, ground = null, glass = false } = {}) {
    this.canvas = canvas;
    this.onFrame = onFrame; this.onPick = onPick; this.slow = 0; this.sharp = 2.5; this.until = 0; this.settled = Infinity; this.calm = reducedMotion;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(20, 1, 50, 2000);
    this.ground = ground; this.scene.environment = this.studio();
    // Android kan de 3D-weergave in de achtergrond weggooien; het studiolicht moet daarna opnieuw berekend worden
    canvas.addEventListener('webglcontextrestored', () => { this.scene.environment = this.studio(); this.kick(true); });
    const key = new THREE.DirectionalLight('#fffaf2', 1.5); key.position.set(-120, 160, 260);
    const rim = new THREE.DirectionalLight('#e4efff', 0.7); rim.position.set(180, 40, 120);
    this.scene.add(key, rim);
    this.pivot = new THREE.Group(); this.scene.add(this.pivot);
    if (ground) this.shade();
    this.glass = glass ? new GlassLayer(this.renderer, reducedMotion, ground?.color) : null;

    const heatMap = () => { const t = new THREE.DataTexture(new Uint8Array(GX * GY * 4).fill(255), GX, GY, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = t.minFilter = THREE.LinearFilter; return t; };
    this.heatTex = heatMap(); this.heatTex2 = heatMap(); // de tweede is voor de draaiende helft van een vouwtoestel
    this.shared = {
      uHeat: { value: this.heatTex }, uInside: { value: 1 }, uOutside: { value: 0 },
      uToPhone: { value: new THREE.Matrix4() }, uSize: { value: new THREE.Vector2(72, 150) },
    };
    this.shared.second = { ...this.shared, uHeat: { value: this.heatTex2 }, uToPhone: { value: new THREE.Matrix4() } };

    this.now = { yaw: HOME.yaw, pitch: HOME.pitch, open: 0, heat: 0, fold: 0, apart: 0, near: 0, span: 1, zx: 0, zy: 0 }; // span = het deel van het beeld dat je ziet, zx en zy = waar dat begint
    this.speed = 0; this.drop = 0; this.rise = 0; // rise = zo veel schermhoogtes ligt hij nog onder beeld, voor de intro
    this.to = { ...this.now };
    this.loose = null; this.sway = 0; this.shift = new THREE.Vector3(); // loose = de zwevende onderdelen, per helft
    this.levels = {}; this.shown = {}; this.lit = true; this.glow = 1; this.beat = PLAY; this.rows = this.charge = null;
    this.selected = null;
    this.markers = [];
    this.controls();
    new ResizeObserver(() => this.resize()).observe(canvas.parentElement);
    this.resize();
  }

  /** Fotostudio met lichtbakken, voor strakke reflecties in glas en metaal. */
  studio() {
    const s = new THREE.Scene();
    const box = (w, h, x, y, z, i, col = '#ffffff') => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(i), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
    };
    s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color('#8b9298').multiplyScalar(0.62), side: THREE.BackSide })));
    box(12, 34, -26, 6, 12, 5.5); box(5, 36, 27, 0, 8, 6.5); box(34, 12, 0, 30, 8, 4.5);
    box(12, 26, 26, 6, -20, 4); box(12, 26, -24, 0, -24, 4); box(40, 10, 0, -30, 4, 0.9, '#cfd6dc');
    box(3, 26, -9, 8, 34, 2.4);
    if (this.ground) box(90, 90, 0, 0, -36, 0.95, this.ground.glow); // de mat weerkaatst zijn kleur in het frame
    const pm = new THREE.PMREMGenerator(this.renderer);
    this.light = pm.fromScene(s, 0.012); pm.dispose(); s.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
    return this.light.texture;
  }

  /** Een andere achtergrond uit grounds.js: die kleurt mee in het frame en in de schaduw. */
  setGround(ground) {
    if (ground === this.ground) return;
    const old = this.light; this.ground = ground; this.scene.environment = this.studio(); old.dispose();
    for (const s of this.shades ?? []) s.material.color.set(ground.drop);
    this.kick();
  }

  /** Schaduw op de mat: een diepe, scherpe van de lamp en een zachte eromheen. */
  shade() {
    const soft = (blur) => canvasTexture(256, 512, (g, w, h) => { // de vorm staat buiten beeld, alleen de vervaagde schaduw valt erin
      g.shadowColor = '#000'; g.shadowBlur = blur * 2; g.shadowOffsetX = 2 * w; g.beginPath(); g.roundRect(64 - 2 * w, 128, w - 128, h - 256, 18); g.fill();
    });
    const make = (blur, opacity) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: soft(blur), color: this.ground.drop, transparent: true, opacity, depthWrite: false, toneMapped: false })); m.matrixAutoUpdate = false; m.renderOrder = -2; this.scene.add(m); return m; };
    this.shades = [make(40, 0.42), make(13, 0.5)];
  }
  castShade() {
    const { W, H, T } = this.size, e = this.pivot.updateMatrix() ?? this.pivot.matrix.elements;
    // Hoogte van het midden boven de mat, zodat de laagste hoek hem net raakt; opgepakt hangt hij erboven
    const up = (Math.abs(e[2]) * W + Math.abs(e[6]) * H + Math.abs(e[10]) * T) / 2 + 0.4 + 14 * this.lifted;
    for (const [i, [dx, dy]] of [[0.2, -0.28], [0.55, -0.7]].entries()) {
      const ax = [e[0] + dx * e[2], e[1] + dy * e[2]], ay = [e[4] + dx * e[6], e[5] + dy * e[6]];
      const lx = Math.hypot(...ax), thin = Math.max(1, (T * 0.8) / (lx * W)); // op zijn kant blijft de dikte over
      this.shades[i].material.opacity = [0.42, 0.5][i] * (this.ground.deep ?? 1) * (1 - [0.45, 0.9][i] * this.lifted) * (1 - 0.35 * soft(this.now.apart)); // hoger is zachter
      this.shades[i].matrix.set(ax[0] * W * thin, ay[0] * H, 0, dx * up, ax[1] * W * thin, ay[1] * H, 0, dy * up, 0, 0, 1, -up, 0, 0, 0, 1);
    }
  }

  setPhone(ph, color, { keepPose = true } = {}) {
    this.together();
    if (this.phone) { this.pivot.remove(this.phone.root); this.phone.dispose(); this.markers = []; }
    this.phone = buildPhone(ph, color, this.shared); this.spec = ph; this.slow = 0; this.settled = performance.now() + 3500;
    this.pivot.add(this.phone.root); for (const b of this.phone.lights.boards) b.rows = this.rows;
    const { W, H } = this.phone.size, { fold } = this.phone;
    this.shared.uSize.value.set(W, H); if (!fold || (this.borrowed && !fold.tall)) { this.now.fold = this.to.fold = 0; this.borrowed = false; }
    if (fold?.tall && this.to.near && !this.to.fold) { this.now.fold = this.to.fold = 1; this.borrowed = true; }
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
    this.setApart(false);
    this.borrowed = false;
    if (!instant && (on ? 1 : 0) !== this.to.fold) this.onCue?.(this.calm ? (on ? 'open' : 'shut') : on ? 'unfolding' : 'folding', { flip: !!this.phone.fold.tall });
    this.to.fold = on ? 1 : 0; if (instant || this.calm) this.now.fold = this.to.fold;
    if (on && this.view === 'outside') this.face('front');
    this.aim(); this.mark(); this.kick();
  }
  get unfolded() { return this.to.fold > 0.5 && !this.borrowed; }
  /** Breedte, hoogte en dikte van dit moment. */
  get size() { const p = this.phone; return p.fold && this.now.fold ? p.fold.size(this.now.fold) : p.size; }

  /** Laat de onderdelen uit elkaar zweven, of klikt ze weer in elkaar. Kan alleen als hij open is. */
  setApart(on) {
    on = !!on && this.view === 'inside' && !!this.phone; if (on === this.isApart) return;
    if (on && !this.loose) {
      const { size: { W, H }, inner, side, fold } = this.phone, { lenses } = this.spec;
      this.loose = [explode(inner, { W, H, lenses, turn: side < 0 ? 'y' : null }), fold?.inner ? explode(fold.inner, { W, H, lenses: [], turn: fold.tall ? 'x' : 'y' }) : null];
    }
    this.onCue?.(on ? 'apart' : this.calm ? 'whole' : 'gather');
    this.to.apart = on ? 1 : 0; this.sway = on ? SWAY : 0;
    if (on) { this.zoomOut(); this.face('parts'); this.to.yaw += APART.yaw - HOME.yaw; this.to.pitch = APART.pitch; } else if (this.view === 'inside') this.face('parts');
    if (this.calm) { this.now.apart = this.to.apart; this.sway = 0; Object.assign(this.now, { yaw: this.to.yaw, pitch: this.to.pitch }); this.aim(); }
    this.onApart?.(on); this.kick();
  }
  get isApart() { return this.to.apart === 1; }
  /** Meteen weer in elkaar, zonder beweging. */
  together() {
    const was = this.isApart; this.now.apart = this.to.apart = 0; for (const l of this.loose ?? []) { l?.set(0); l?.dispose(); }
    this.loose = null; this.sway = 0; if (was) { this.face(this.facingParts() ? 'parts' : 'front'); this.onApart?.(false); }
  }
  /** Hoever een onderdeel van zijn plek is gezweefd, in de maten van zijn plaat. */
  drift(id, half = false) {
    const lay = half ? this.phone.fold?.lay : this.phone.lay, q = id === 'camera' && this.phone.anchors.camera.tip ? { x: this.phone.anchors.camera.tip.x + this.phone.size.W / 2, y: this.phone.size.H / 2 - this.phone.anchors.camera.tip.y } : lay?.[id], l = this.loose?.[half ? 1 : 0];
    return l && q && this.now.apart ? l.offset(q.x, q.y, this.shift) : this.shift.set(0, 0, 0);
  }

  /** Pakt de telefoon op en houdt het scherm recht voor je, voor de instellingen (zie onphone.js). */
  present(on) {
    this.to.near = on ? 1 : 0; if (on) this.setApart(false); // eerst klikt alles weer in elkaar
    // Een dichte Flip heeft voorop alleen een klein scherm: die klapt eerst even open, en na afloop weer dicht (zie tick)
    if (on && this.phone?.fold?.tall && !this.unfolded) { this.borrowed = true; this.to.fold = 1; if (!this.calm) this.onCue?.('unfolding'); }
    if (this.calm) { this.now.near = this.to.near; this.speed = 0; if (this.borrowed) { this.now.fold = this.to.fold = this.to.near; this.borrowed = on; this.paintHeat(); } }
    this.aim(); this.kick();
  }
  /** Klapt een dichte Flip nog open, of klikt hij nog in elkaar, voordat het scherm naar je toe komt? */
  get waiting() { return this.to.near === 1 && (this.now.apart > 0 || (!!this.borrowed && this.now.fold <= 0.97)); }
  get covered() { return this.now.near === 1 && this.to.near === 1; }
  /** Hoe ver hij al is opgepakt. Beweegt als een veer (zie tick), dus ook halverwege omkeren gaat soepel. */
  get lifted() { return this.now.near; }
  /** Waar de telefoon dan komt: px per mm, op zijn kant of niet, en hoeveel hij onderaan uit beeld steekt. */
  closeup() {
    const box = this.canvas.parentElement, { W, H } = this.size, m = { top: 6, bottom: 6, left: 6, right: 6, ...this.nearMargin };
    const aw = Math.max(80, box.clientWidth - m.left - m.right), ah = Math.max(80, box.clientHeight - m.top - m.bottom), most = 980 / Math.max(W, H);
    const up = Math.min(aw / W, ah / H, most), side = Math.min(aw / H, ah / W, most);
    if (side > up * 1.25 && Math.min(W, H) * up < 330) return { k: side, roll: 1, over: 0, m };
    // Op een smal scherm mag de onderkant een stukje uit beeld vallen; dan blijft alles leesbaar
    const k = Math.max(up, Math.min(aw / W, 330 / W, (ah * 1.14) / H, most)); return { k, roll: 0, over: Math.max(0, H * k - ah), m };
  }
  /** Omtrek en hoeken van het scherm in px, voor het paneel dat erop ligt. */
  screen() {
    const p = this.phone; if (!p) return null;
    const { k, roll, over, m } = this.closeup(), { fold } = p, inner = fold && this.now.fold > 0.5, box = this.canvas.parentElement;
    // Randpunten in mm, van voren gezien; het binnenscherm van een vouwtoestel ligt in de maten van de achterkant
    let ring, z, at;
    if (inner) { const [a, b] = fold.sheet.children.slice(-2).map((o) => o.geometry.attributes.position); z = a.getZ(a.count - 1); at = p.root; ring = [a, b].flatMap((q) => Array.from({ length: q.count - 2 }, (_, i) => { const [x, y] = fold.flat(q.getX(i + 2), q.getY(i + 2)); return [-x, y]; })); }
    else { const q = p.screen.geometry.attributes.position; z = q.getZ(0); at = p.screen; ring = Array.from({ length: q.count - 2 }, (_, i) => [q.getX(i + 1), q.getY(i + 1)]); }
    const xs = ring.map((q) => q[0]), ys = ring.map((q) => q[1]), e = 0.4 / k, x0 = Math.min(...xs) - e, x1 = Math.max(...xs) + e, y0 = Math.min(...ys) - e, y1 = Math.max(...ys) + e;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, grow = 1 + (2 * e) / (x1 - x0), px = roll ? ([x, y]) => [(y1 - y) * k, (x1 - x) * k] : ([x, y]) => [(x - x0) * k, (y1 - y) * k];
    if (inner) ring.sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx));
    const lift = inner ? 0 : p.screen.position.y;
    const w = (roll ? y1 - y0 : x1 - x0) * k, h = (roll ? x1 - x0 : y1 - y0) * k, W = box.clientWidth, H = box.clientHeight;
    const v = new THREE.Vector3(), spot = (x, y) => { v.set(inner ? -x : x, y, z).applyMatrix4(at.matrixWorld).project(this.camera); return { x: (v.x * 0.5 + 0.5) * W, y: (0.5 - v.y * 0.5) * H }; };
    const corners = roll ? [spot(x1, y1), spot(x1, y0), spot(x0, y0), spot(x0, y1)] : [spot(x0, y1), spot(x1, y1), spot(x1, y0), spot(x0, y0)];
    const [a, b, , d] = corners, facing = (b.x - a.x) * (d.y - a.y) - (b.y - a.y) * (d.x - a.x) > 1;
    return {
      at: this.now.near, w, h, roll, corners, facing, key: [p.root.id, w.toFixed(1), h.toFixed(1), roll, inner].join(), below: over ? Math.max(0, a.y + h - H + m.bottom - (m.edge ?? 6)) : 0,
      ring: ring.map(([x, y]) => px([cx + (x - cx) * grow, cy + (y - cy) * grow])), cuts: inner ? innerHole(this.spec).map((c) => c.map(([x, y]) => px([x + cx, y + cy]))) : cutouts(this.spec, p.bezel, p.mid).map((c) => c.map(([x, y]) => px([x - p.screen.position.x, y - lift]))),
      round: Math.max(0, (this.spec.r?.[1] ?? this.spec.r) - p.bezel) * k, picture: (inner ? fold.sheet.children.at(-1) : p.screen).material.map.image,
    };
  }

  /** 'outside' | 'inside' | 'heat' */
  setView(view, instant = false) {
    if (!instant && this.view && view !== this.view) { if (view === 'inside') this.onCue?.('off'); else if (this.view === 'inside') this.onCue?.('on'); }
    const from = this.side; if (view !== 'inside' && (this.isApart || this.now.apart)) { this.together(); this.aim(); } this.view = view;
    this.to.open = view === 'inside' ? 1 : 0;
    this.to.heat = view === 'heat' ? 1 : 0;
    if ((view === 'inside' || from < 0) && !this.facingParts()) this.face('parts');
    // Dicht gaat in één keer: een terugzakkende achterkant bleef een seconde doorzichtig, vooral onderin
    if (!this.to.open) this.now.open = 0;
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
    if (!this.covered) this.kick(); // achter de instellingen hoeft er niets getekend te worden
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
    push(lay.camera, s.camera, 6, share); push(lay.port, s.port, 3.4, 1.1 * share * (!own && this.phone.fold?.tall ? 1 - this.now.fold : 1)); // bij een Flip klapt de poort mee weg
    push(lay.speaker, s.speaker, 5, share); push(lay.motor, s.speaker, 5, share);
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
      m.position.set(q.x, q.y, 0); m.userData = { x: q.x, y: q.y, z: a.z + 1.2, half }; m.renderOrder = 10;
      (half ? fold.half : root).add(m); this.markers.push(m);
    };
    ring(a, this.inHalf(this.selected));
    // Open zie je twee batterijen: die horen bij dezelfde meting
    if (this.selected === 'battery' && this.unfolded && fold.lay) { const b = fold.lay.battery; ring({ x: b.x - size.W / 2, y: size.H / 2 - b.y, w: b.w, h: b.h }, true); }
  }
  /** Onderdelen die bij een opengeklapt toestel in de draaiende helft zitten. */
  inHalf(id) { return this.to.fold > 0 && !!this.phone.fold?.holds.includes(id); }

  /** Hoe ver er is ingezoomd: 1 = de hele telefoon. */
  get zoom() { return 1 / this.to.span; }
  /** Zoomt in of uit; de plek onder (x, y) schuift mee naar (nx, ny). Alles in px op het scherm. */
  zoomTo(z, x, y, nx = x, ny = y) {
    const { clientWidth: w, clientHeight: h } = this.canvas.parentElement, q = this.to, px = q.zx + x * q.span, py = q.zy + y * q.span;
    q.span = clamp(1 / z, 1 / MOST, 1); if (q.span > 0.97) q.span = 1;
    q.zx = clamp(px - nx * q.span, 0, w * (1 - q.span)); q.zy = clamp(py - ny * q.span, 0, h * (1 - q.span));
    if (this.calm) { Object.assign(this.now, { span: q.span, zx: q.zx, zy: q.zy }); this.aim(); }
    this.onZoom?.(this.zoom); this.kick();
  }
  zoomOut() { this.zoomTo(1, 0, 0); }

  controls() {
    // Luister op het hele podium, zodat slepen ook werkt als je op een druppel begint
    const el = this.canvas, box = el.parentElement, fingers = new Map(); let moved = 0, pinched = false, tap = null;
    const spot = (e) => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    box.addEventListener('pointerdown', (e) => {
      if (fingers.size > 1 || (e.pointerType === 'mouse' && e.button)) return;
      if (!fingers.size) { moved = 0; pinched = false; }
      fingers.set(e.pointerId, spot(e));
      if (fingers.size === 2) { pinched = true; for (const id of fingers.keys()) box.setPointerCapture(id); }
    });
    box.addEventListener('pointermove', (e) => {
      const was = fingers.get(e.pointerId); if (!was) return;
      const at = spot(e), dx = at[0] - was[0], dy = at[1] - was[1];
      if (fingers.size === 2) { // knijpen: zoomen en schuiven tegelijk
        const [other] = [...fingers].filter(([id]) => id !== e.pointerId).map((q) => q[1]), gap = (p) => Math.max(24, Math.hypot(p[0] - other[0], p[1] - other[1]));
        this.zoomTo((this.zoom * gap(at)) / gap(was), (was[0] + other[0]) / 2, (was[1] + other[1]) / 2, (at[0] + other[0]) / 2, (at[1] + other[1]) / 2);
        fingers.set(e.pointerId, at); return;
      }
      fingers.set(e.pointerId, at);
      if (moved >= 7 && !box.hasPointerCapture(e.pointerId)) box.setPointerCapture(e.pointerId); // vanaf nu is het geen tik meer
      moved += Math.abs(dx) + Math.abs(dy);
      if (this.to.span < 1) { this.zoomTo(this.zoom, was[0], was[1], at[0], at[1]); return; } // ingezoomd schuif je
      if (pinched) return; // de vinger die na het knijpen blijft liggen, draait niets
      this.to.yaw += dx * 0.0095;
      this.to.pitch = clamp(this.to.pitch + dy * 0.005, -0.6, 0.6);
      this.kick();
    });
    const up = (e) => {
      if (!fingers.delete(e.pointerId) || pinched || moved >= 7 || e.type !== 'pointerup' || e.target !== el) return;
      this.pick(e);
      const [x, y] = spot(e), twice = tap && e.timeStamp - tap.t < 320 && Math.hypot(x - tap.x, y - tap.y) < 32;
      if (twice) this.zoomTo(this.to.span < 1 ? 1 : 2.5, x, y);
      tap = twice ? null : { t: e.timeStamp, x, y };
    };
    box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up); box.addEventListener('pointerleave', up);
    box.addEventListener('wheel', (e) => { e.preventDefault(); this.zoomTo(this.zoom * Math.exp(-clamp(e.deltaY * (e.deltaMode ? 24 : 1), -120, 120) * (e.ctrlKey ? 0.012 : 0.0024)), ...spot(e)); }, { passive: false });
    el.addEventListener('keydown', (e) => { // + en - zoomen rond het midden, 0 laat alles weer zien
      const z = { '+': 1.4, '=': 1.4, '-': 1 / 1.4, 0: 0 }[e.key]; if (z === undefined || e.ctrlKey || e.metaKey) return;
      e.preventDefault(); this.zoomTo(Math.max(1, this.zoom * z), box.clientWidth / 2, box.clientHeight / 2);
    });
    el.addEventListener('keydown', (e) => {
      const k = { ArrowLeft: [-0.25, 0], ArrowRight: [0.25, 0], ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] }[e.key];
      if (!k) return;
      e.preventDefault(); this.to.yaw += k[0]; this.to.pitch = clamp(this.to.pitch + k[1], -0.6, 0.6); this.kick();
    });
  }

  pick(e) {
    if (!this.phone || (this.view === 'outside' && !this.phone.lights.any)) return;
    const r = this.canvas.getBoundingClientRect();
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), this.camera);
    if (this.view === 'outside') { if (this.facingBack() && ray.intersectObject(this.phone.root, true).length) this.onGlow?.(); return; } // een tik op de rug laat de lichten spelen
    const parts = Math.cos(this.now.yaw) * this.side > 0;
    const open = this.unfolded, seen = (t) => (t.userData.part === 'display' ? (t.userData.inner ? open && !parts : open ? parts && this.view !== 'inside' : !parts) : parts);
    // Opengeklapt zitten de poort en de tweede batterij in de draaiende helft
    const there = (t) => (t.userData.half ? open && parts : seen(t) && !((open || this.phone.fold?.tall) && this.phone.fold?.holds.includes(t.userData.part)));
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
    const m = { top: 0, bottom: 0, left: 0, right: 0, ...this.margin }; if (m.open && !this.phone?.fold?.tall) { m.right += m.open.right * t; m.top += m.open.top * t; }
    const s = this.phone ? this.lifted : 0;
    const high = Math.max(0.2, (h - m.top - m.bottom) / h), broad = Math.max(0.2, (w - m.left - m.right) / w);
    this.dist = Math.max((H * (this.shades ? 1.06 : 1.045)) / 2 / half / high, (W * (this.shades ? 1.34 - 0.2 * t : 1.16)) / 2 / half / this.camera.aspect / broad) + 8;
    let dx = (m.right - m.left) / 2, dy = (m.bottom - m.top) / 2; this.far = this.dist;
    if (s) { // opgepakt: het schermvlak op ware grootte, midden in de ruimte die er is
      const c = this.closeup(), near = h / (2 * half * c.k) + this.size.T / 2 + 0.15;
      this.dist = this.dist ** (1 - s) * near ** s; dx += ((c.m.right - c.m.left) / 2 - dx) * s; dy += ((c.m.bottom - c.m.top - c.over) / 2 - dy) * s;
    }
    dy -= this.rise * h;
    // Uit elkaar: een stap naar achteren, en kijken naar het midden van alles wat er zweeft
    const a = soft(this.now.apart) * (1 - s), mid = 40 * a * (this.phone?.side ?? 1), { yaw, pitch } = this.now; this.dist *= 1 + 0.34 * a;
    this.camera.position.set(Math.sin(yaw) * mid, -Math.sin(pitch) * Math.cos(yaw) * mid, this.dist); this.camera.near = this.phone?.fold ? Math.max(50, this.dist - 240) : 50; // open staat de camera ver weg; zo blijven dunne lagen netjes op volgorde
    // Ingezoomd zie je een uitsnede; voor de instellingen gaat die vanzelf weer open
    const span = this.now.span + (1 - this.now.span) * s; this.now.zx = Math.min(this.now.zx, w * (1 - this.now.span)); this.now.zy = Math.min(this.now.zy, h * (1 - this.now.span));
    this.camera.setViewOffset(w, h, dx + this.now.zx * (1 - s), dy + this.now.zy * (1 - s), w * span, h * span);
    this.camera.updateProjectionMatrix();
  }
  /** Het midden van de telefoon op het scherm en zijn breedte, in px. */
  spot() {
    const box = this.canvas.parentElement, m = { top: 0, bottom: 0, left: 0, right: 0, ...this.margin }, { W, H } = this.size;
    return { x: (m.left + box.clientWidth - m.right) / 2, y: (m.top + box.clientHeight - m.bottom) / 2, w: (this.scale() * W) / H };
  }
  /** Begin koel en kleur dan op naar de echte warmte. */
  cool() { if (this.calm) return; for (const id in this.shown) this.shown[id] = 0; this.paintHeat(); this.kick(); }
  /** Hoogte van de telefoon op het scherm in px. */
  scale() { const h = this.canvas.parentElement.clientHeight; return ((this.phone?.size.H ?? 150) / (2 * Math.tan((this.camera.fov * Math.PI) / 360) * (this.far ?? this.dist))) * h; }

  /** De telefoon is veranderd: opnieuw tekenen tot alles stilstaat. */
  kick(now = false) { this.fresh = true; if (now) this.draw(); this.run(); }
  /** Alleen het glas beweegt: blijf zo lang (in ms) meetekenen, met de telefoon zoals hij er al stond. */
  wake(ms) { if (!this.glass || this.covered) return; this.until = Math.max(this.until, performance.now() + ms); this.run(); }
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
    const turn = this.now.apart !== this.to.apart ? 4.5 : 9; ease('yaw', turn); ease('pitch', turn); ease('open', 4.2);
    if (this.now.apart !== this.to.apart) { // vlugger als de instellingen erop wachten
      const before = this.now.apart, step = dt / (this.to.apart ? OUT : this.to.near ? 0.5 : BACK); this.now.apart = this.to.apart ? Math.min(1, this.now.apart + step) : Math.max(0, this.now.apart - step); busy = true;
      if (this.onCue) { for (const l of this.unfolded ? this.loose : [this.loose[0]]) for (const q of l?.passed(before, this.now.apart) ?? []) this.onCue(this.to.apart ? 'loose' : 'land', q); if (!this.now.apart) this.onCue('whole'); }
    }
    if (this.sway > 0 && !this.calm) { this.sway = Math.max(0, this.sway - dt); busy = true; } // even deinen, dan stil: blijven tekenen kost stroom
    if (this.now.apart || turn !== 9) this.aim(); ease('heat', 5);
    if (this.borrowed && !this.to.near && this.now.near < 0.04 && this.to.fold) { this.to.fold = 0; this.onCue?.('folding'); }
    const fold = this.now.fold, pace = this.borrowed ? 9 : 2.6;
    if (this.to.fold || fold > PULL || !fold) { ease('fold', pace); this.drop = 0; } else { // het laatste stukje trekken de magneten hem dicht: steeds sneller, tot de klik
      this.drop = (this.drop || pace * fold) + 14 * dt; this.now.fold = Math.max(0, fold - this.drop * dt); busy = true;
    }
    if (this.borrowed) { if (this.to.fold && this.now.fold > 0.97) this.now.fold = 1; else if (!this.to.fold && !this.now.fold) this.borrowed = false; }
    if (this.onCue) { const f = this.now.fold; if (!this.to.fold && fold && !f) this.onCue('shut', { flip: !!this.phone?.fold?.tall }); else if (this.to.fold && fold < 0.94 && f >= 0.94) this.onCue('open'); } // hier raken de helften elkaar, of staat hij open
    if (fold !== this.now.fold) { this.aim(); this.paintHeat(); }
    const { span, zx, zy } = this.now; ease('span', 20); ease('zx', 20); ease('zy', 20); if (span !== this.now.span || zx !== this.now.zx || zy !== this.now.zy) this.aim();
    if (this.now.near !== this.to.near && !this.waiting) { // kritisch gedempte veer: vlot weg, zacht aankomen, nooit doorschieten
      const pace = 8, d = this.now.near - this.to.near, a = (this.speed + pace * d) * dt, fade = Math.exp(-pace * dt);
      this.now.near = clamp(this.to.near + (d + a) * fade); this.speed = (this.speed - pace * a) * fade;
      if (Math.abs(this.now.near - this.to.near) < 0.0015) { this.now.near = this.to.near; this.speed = 0; }
      busy = true; this.aim();
    }
    let repaint = false;
    for (const id in this.levels) {
      const d = this.levels[id] - (this.shown[id] ?? 0);
      if (Math.abs(d) < 0.003) continue;
      this.shown[id] += d * (1 - Math.exp(-dt * 3)); repaint = busy = true;
    }
    if (repaint) this.paintHeat();
    if (this.phone?.lights.any) { // de lichten op de rug: alleen meetekenen zolang er iets beweegt
      if (this.beat < PLAY) { this.beat = Math.min(PLAY, this.beat + dt); busy = true; }
      const d = (this.lit ? 1 : 0) - this.glow; if (d) { this.glow = Math.abs(d) < 0.01 ? +this.lit : this.glow + d * (1 - Math.exp(-dt * 9)); busy = true; }
    }
    return busy;
  }

  draw() {
    const box = this.canvas.parentElement, still = this.glass && !this.fresh && this.glass.restore();
    if (!still) { this.fresh = false; if (this.phone) this.drawPhone(); else this.renderer.clear(); this.glass?.capture(); this.onFrame?.(); }
    return this.glass?.draw(box.clientWidth, box.clientHeight);
  }
  drawPhone() {
    const p = this.phone;
    let { yaw, pitch, open, heat } = this.now, roll = 0; const { near } = this.now;
    if (near) { // opgepakt: eerst gaat het deksel dicht, dan draait het scherm naar voren
      const s = this.lifted, shut = clamp(1 - near * 4.5), swing = Math.sin(Math.PI * s), front = Math.PI * (2 * Math.round((yaw / Math.PI - 1) / 2) + 1);
      yaw += (front - yaw) * s; pitch += -pitch * s + 0.16 * swing; roll = -(Math.PI / 2) * s * this.closeup().roll - 0.05 * swing; open *= shut; heat *= shut;
    }
    this.pivot.rotation.set(pitch, yaw, roll);
    if (p.lights.any) { p.lights.dim = clamp(1 - heat * 1.2); p.lights.on = this.glow; p.lights.level = this.charge; p.lights.t = this.beat; p.lights.apply(); }
    // Het achterglas komt los, tilt op en verdwijnt
    p.lid.position.z = open * open * 46 * p.side;
    this.lift(p.lid, this.fadeMats, open);
    p.internals.visible = open > 0.002;
    if (p.fold) {
      const both = open * clamp(this.now.fold * 1.6 - 0.5); // dicht blijft het buitenscherm zitten
      p.fold.set(this.now.fold); p.fold.sheet.visible = this.now.fold > (open > 0.5 ? 0.2 : 0.002); /* bijna dicht prikt het binnenscherm anders door de onderdelen */ p.fold.lid.position.z = both * both * -46; this.lift(p.fold.lid, this.fadeMats2, both); p.fold.internals.visible = both > 0.002;
    }
    if (this.loose) {
      const k = this.now.apart, sway = soft(clamp(this.sway / 2.5)); this.loose[0].set(k, SWAY - this.sway, sway);
      this.loose[1]?.set(p.fold.internals.visible ? k : 0, SWAY - this.sway, sway);
      for (const t of p.targets) { const { part, half, inner } = t.userData; if (part === 'display' || inner) continue; t.userData.home ??= t.position.clone(); t.position.copy(t.userData.home).add(this.drift(part, half)); }
    }
    this.shared.uInside.value = clamp(open * 1.6 - 0.6);
    this.shared.uOutside.value = Math.max(heat, 0);
    for (const m of this.markers) { m.visible = Math.max(open, heat) > 0.6 && Math.cos(yaw) * this.side > 0.15; const d = this.drift(this.selected, m.userData.half); m.position.set(m.userData.x + d.x, m.userData.y + d.y, m.userData.z * (m.userData.half ? -1 : this.side) + d.z); }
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
      m.opacity = alpha * q.base * (m.userData.glow ?? 1); m.depthWrite = q.write && (!clear || alpha > 0.5);
    }
  }

  /** De lichten van een Nothing Phone aan of uit; aan begint met een spelletje. */
  setLights(on, play = on) { this.lit = !!on; if (this.calm) this.glow = +this.lit; if (play && on && !this.calm) this.beat = 0; this.kick(); }
  /** Wat er op de Glyph Matrix staat (regels), en hoe vol de batterij is als hij laadt (0 tot 1). */
  setReadout(rows, charge = null) {
    this.rows = rows; const same = this.charge === charge && this.phone?.lights.boards.every((b) => String(b.rows) === String(rows)); this.charge = charge;
    for (const b of this.phone?.lights.boards ?? []) b.rows = rows; if (!same && this.phone?.lights.any) this.kick();
  }

  /** Schermpositie van een onderdeel, voor de druppels. */
  where(id) {
    const a = this.phone?.anchors[id]; if (!a) return null;
    const { W, H, T } = this.phone.size, { fold } = this.phone, f = this.now.fold, half = f > 0 && this.inHalf(id);
    const v = new THREE.Vector3(a.x, a.y, a.z * (half ? 1 - 2 * f : this.side)); if (id !== 'display') v.add(this.drift(id, half));
    // Het scherm zit aan de andere kant: van achteren wijst de druppel naar de rand
    if (id === 'display') { const edge = this.partness > 0, t = f ? this.size.t : 0; const d = fold ? fold.hinge * t : 0, z = (-T / 2) * (1 - t); if (fold?.tall) v.set(edge ? W / 2 : 0, (edge ? -H * 0.06 * (1 - t) : 0) - d * (edge ? 1.12 : 1), z); else v.set(edge ? (W / 2) * this.side + d * 2 : d, edge ? -H * 0.06 : 0, z); }
    v.applyMatrix4((half ? fold.half : this.phone.root).matrixWorld).project(this.camera);
    const box = this.canvas.parentElement;
    return { x: (v.x * 0.5 + 0.5) * box.clientWidth, y: (0.5 - v.y * 0.5) * box.clientHeight };
  }
  /** Hoe recht je op de kant met de onderdelen kijkt: 1 = recht erop, -1 = de andere kant. */
  get partness() { return Math.cos(this.now.yaw) * this.side; }

  /** Foto voor de modelkiezer. */
  snapshot(type = 'image/webp', q = 0.9) { this.draw(); return this.canvas.toDataURL(type, q); }
}
