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
import { cutouts, innerHole } from './onphone.js';

const HOME = { yaw: -0.22, pitch: 0.08 };
const MOST = 5; // verder inzoomen kan niet
const GX = 48, GY = 96;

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

    this.seen = { spin: 0, tilt: 0 }; // hoe je op de werkbank kijkt, in de reparatiemodus
    this.now = { yaw: HOME.yaw, pitch: HOME.pitch, open: 0, shut: 0, all: 0, heat: 0, fold: 0, near: 0, span: 1, zx: 0, zy: 0 }; // span = het deel van het beeld dat je ziet, zx en zy = waar dat begint; shut = de achterkant weer erop en de werkbank erbij, voor de reparatiemodus
    this.speed = 0;
    this.to = { ...this.now };
    this.levels = {}; this.shown = {};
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
    for (const s of [...this.shades ?? [], ...this.phone?.loose?.shadows?.children ?? []]) s.material.color.set(ground.drop);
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
  /** Hoogte van het midden van de telefoon boven de mat, zodat de laagste hoek hem net raakt; opgepakt hangt hij erboven. */
  above() {
    const { W, H, T } = this.size, e = this.pivot.updateMatrix() ?? this.pivot.matrix.elements;
    return (Math.abs(e[2]) * W + Math.abs(e[6]) * H + Math.abs(e[10]) * T) / 2 + 0.4 + 14 * this.lifted;
  }
  castShade() {
    const { W, H, T } = this.size, up = this.above(), e = this.pivot.matrix.elements;
    for (const [i, [dx, dy]] of [[0.2, -0.28], [0.55, -0.7]].entries()) {
      const ax = [e[0] + dx * e[2], e[1] + dy * e[2]], ay = [e[4] + dx * e[6], e[5] + dy * e[6]];
      const lx = Math.hypot(...ax), thin = Math.max(1, (T * 0.8) / (lx * W)); // op zijn kant blijft de dikte over
      this.shades[i].material.opacity = [0.42, 0.5][i] * (this.ground.deep ?? 1) * (1 - [0.45, 0.9][i] * this.lifted); // hoger is zachter
      this.shades[i].matrix.set(ax[0] * W * thin, ay[0] * H, 0, dx * up, ax[1] * W * thin, ay[1] * H, 0, dy * up, 0, 0, 1, -up, 0, 0, 0, 1);
    }
  }

  setPhone(ph, color, { keepPose = true } = {}) {
    if (this.phone) { this.pivot.remove(this.phone.root); this.phone.loose?.dispose(); this.phone.dispose(); this.markers = []; }
    this.phone = buildPhone(ph, color, this.shared); this.spec = ph;
    this.repair = false; this.seen = { spin: 0, tilt: 0 }; this.now.shut = this.to.shut = this.now.all = this.to.all = 0; if (this.table) this.leaveTable(); this.slow = 0; this.settled = performance.now() + 3500;
    this.pivot.add(this.phone.root);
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
    this.borrowed = false;
    this.to.fold = on ? 1 : 0; if (instant || this.calm) this.now.fold = this.to.fold;
    if (on && this.view === 'outside') this.face('front');
    this.aim(); this.mark(); this.kick();
  }
  get unfolded() { return this.to.fold > 0.5 && !this.borrowed; }
  /** Breedte, hoogte en dikte van dit moment. */
  get size() { const p = this.phone; return p.fold && this.now.fold ? p.fold.size(this.now.fold) : p.size; }

  /** Pakt de telefoon op en houdt het scherm recht voor je, voor de instellingen (zie onphone.js). */
  present(on) {
    this.to.near = on ? 1 : 0;
    // Een dichte Flip heeft voorop alleen een klein scherm: die klapt eerst even open, en na afloop weer dicht (zie tick)
    if (on && this.phone?.fold?.tall && !this.unfolded) { this.borrowed = true; this.to.fold = 1; }
    if (this.calm) { this.settle(); this.now.near = this.to.near; this.speed = 0; if (this.borrowed) { this.now.fold = this.to.fold = this.to.near; this.borrowed = on; this.paintHeat(); } }
    this.aim(); this.kick();
  }
  /** Klapt een dichte Flip nog open, of gaan er nog onderdelen terug, voordat het scherm naar je toe komt? */
  get waiting() { return this.to.near === 1 && ((!!this.borrowed && this.now.fold <= 0.97) || !(this.phone?.loose?.home ?? true)); }

  /* Reparatiemodus: onderdelen losmaken en terugzetten (zie loose.js) */

  /** Alle losse onderdelen: { id, name, needs, out }. Leeg zolang de reparatiemodus nog niet open is geweest. */
  get loose() { return this.phone?.loose?.list ?? []; }
  /** Aan: de achterkant gaat erop, de werkbank komt erbij, en dan kan alles los. Uit: alles gaat terug, en daarna is het weer zoals het was. */
  setRepair(on) {
    const p = this.phone; if (on && p && !p.loose && p.dismantle) { p.loose = p.dismantle(); if (this.ground) this.scene.add(p.loose.shades(this.ground.drop)); }
    this.repair = !!on && !!p?.loose; this.to.shut = this.repair ? 1 : 0; this.seen = { spin: 0, tilt: 0 }; if (!this.repair) this.aim();
    if (this.repair) { this.select(null); this.aim(); this.onTable?.(true); }
    if (p?.loose) { this.face('parts'); if (on) this.to.yaw -= HOME.yaw; if (on) this.to.pitch = 0; if (this.calm) Object.assign(this.now, { yaw: this.to.yaw, pitch: this.to.pitch }); } // hij ligt plat op de werkbank
    this.loosen([]);
  }
  /** De stand van de reparatiemodus (zie looks() in repair.js). `terug`: je bent aan het terugzetten. */
  applyRepair(look, terug) { const q = this.phone?.loose; if (!q) return; q.state(look, terug); this.settle(); this.kick(); }
  /** Een onderdeel dat je vasthoudt: het zweeft onder je vinger (px op het podium). */
  dragPart(id, x, y) {
    const p = this.phone?.loose?.find(id), box = this.canvas.parentElement; if (!p) return;
    const ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2((x / box.clientWidth) * 2 - 1, 1 - (y / box.clientHeight) * 2), this.camera);
    p.glide = 1; p.drag = ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), this.above() - 26), p.drag ?? new THREE.Vector3()); this.kick();
  }
  /** Losgelaten zonder dat het telt: hij gaat terug naar waar hij lag. */
  dropPart(id) { const q = this.phone?.loose, p = q?.find(id); if (p?.drag) { q.leave(p); this.kick(); } }
  /** Hoe ver een schroefje al los is, 0 tot 1. */
  unscrew(id, f) { const p = this.phone?.loose?.find(id); if (p) { p.free = f; this.kick(); } }
  /** Waar een onderdeel thuishoort, in px: daar zit ook zijn gaatje. */
  homeSpot(id) {
    const p = this.phone?.loose?.find(id), box = this.canvas.parentElement; if (!p) return null;
    const v = p.home.clone().applyMatrix4(p.node.parent.matrixWorld).project(this.camera); return { x: (v.x * 0.5 + 0.5) * box.clientWidth, y: (0.5 - v.y * 0.5) * box.clientHeight };
  }
  /** De hele lijst met wat er los is; [] zet alles terug. De onderdelen liggen op de werkbank zolang je binnenin kijkt. */
  loosen(ids) { const q = this.phone?.loose; if (!q) return; q.want(ids); this.settle(); this.kick(); }
  /** Laat onderdelen even opwippen, om te laten zien wat er eerst moet. */
  nudge(ids) { if (this.calm) return; this.phone?.loose?.nudge(ids); this.kick(); }
  get away() { return this.repair && this.now.shut > 0.97 && this.view === 'inside' && !this.to.near; }
  /** Zonder beweging: zet alles meteen waar het hoort. */
  settle() {
    const q = this.phone?.loose; if (!this.calm || !q) return;
    if (this.repair) this.now.shut = 1;
    q.show(this.repair); q.tick(0, this.away, true); this.now.all = this.to.all = q.whole ? 1 : 0;
    if (!this.repair && this.now.shut) { this.now.shut = 0; this.leaveTable(); }
    this.aim();
  }

  /** Een foto van de werkbank uit bench.json, plat onder de telefoon. main.js zet `photo`: naam -> plaatje. Buiten de foto herhaalt hij zich gespiegeld. */
  layTable() {
    const q = this.phone?.loose, form = q?.wide ? 'liggend' : 'staand'; if (!q || !this.photo || this.table?.form === form) return;
    const table = { form }, old = this.table; this.table = table; if (old?.mesh) table.old = old;
    this.photo(`bank-${form}`).then((img) => {
      if (this.table !== table) return;
      const [x0, y0, x1, y1] = q.bench.foto, [px, py] = q.bench.phone, map = new THREE.Texture(img); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.MirroredRepeatWrapping; map.anisotropy = 4; map.needsUpdate = true;
      const g = new THREE.PlaneGeometry(5 * (x1 - x0), 5 * (y1 - y0)), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 5 - 2, uv.getY(i) * 5 - 2);
      table.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); table.mesh.position.set((x0 + x1) / 2 - px, py - (y0 + y1) / 2, 0); table.mesh.renderOrder = -3;
      this.scene.add(table.mesh); this.dropTable(table.old); table.old = null; this.kick();
    }).catch(() => {}); // zonder foto blijft de gewone mat liggen
  }
  dropTable(t) { if (!t) return; this.dropTable(t.old); if (t.mesh) { t.mesh.removeFromParent(); t.mesh.geometry.dispose(); t.mesh.material.map.dispose(); t.mesh.material.dispose(); } }
  clearTable() { this.dropTable(this.table); this.table = null; }
  leaveTable() { this.clearTable(); this.onTable?.(false); }
  /** Hoe zichtbaar de werkbank is, 0 tot 1. */
  get bench() { return clamp(this.now.shut * 1.4 - 0.2); }
  /** Plek op de werkbank, in mm vanaf het midden van de telefoon, in px op het scherm; k = px per mm. */
  spot(x, y) {
    const box = this.canvas.parentElement, z = -this.above(), v = new THREE.Vector3(), at = (a) => { v.set(a, y, z).project(this.camera); return [(v.x * 0.5 + 0.5) * box.clientWidth, (0.5 - v.y * 0.5) * box.clientHeight]; };
    const [sx, sy] = at(x), [ex, ey] = at(x + 1); return { x: sx, y: sy, k: Math.hypot(ex - sx, ey - sy), turn: Math.atan2(ey - sy, ex - sx) };
  }
  /** Waar een los onderdeel nu op het scherm staat, in px. */
  partSpot(id) {
    const p = this.phone?.loose?.find(id), box = this.canvas.parentElement; if (!p) return null;
    const v = p.node.getWorldPosition(new THREE.Vector3()).project(this.camera); return { x: (v.x * 0.5 + 0.5) * box.clientWidth, y: (0.5 - v.y * 0.5) * box.clientHeight };
  }
  /** Welk onderdeel zit hier? x en y in px op het podium. */
  partAt(x, y) {
    const q = this.phone?.loose, box = this.canvas.parentElement; if (!q || this.view !== 'inside') return null;
    const ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2((x / box.clientWidth) * 2 - 1, 1 - (y / box.clientHeight) * 2), this.camera);
    const can = q.parts.filter((p) => p.t > 0 || Math.cos(this.now.yaw) * this.side > 0), hit = ray.intersectObjects(can.filter((p) => !p.small).map((p) => p.node), true)[0];
    // Een schroefje is klein: ernaast tikken mag ook. Zit er nog iets op, dan zie je het niet
    const v = new THREE.Vector3(); let near = hit ? 12 : 24, id = null;
    for (const p of can) if (p.small && (p.t > 0 || !q.blockers(p.id).length)) { p.node.getWorldPosition(v).project(this.camera); const d = Math.hypot((v.x * 0.5 + 0.5) * box.clientWidth - x, (0.5 - v.y * 0.5) * box.clientHeight - y); if (d < near) { near = d; id = p.id; } }
    return id ?? (hit ? can.find((p) => { let o = hit.object; while (o && o !== p.node) o = o.parent; return o; }).id : null);
  }
  /** Tik in de reparatiemodus. Is onLoose gezet, dan beslist het scherm wat er gebeurt. Zegt of er iets geraakt is. */
  tapLoose(x, y) {
    const q = this.phone.loose, id = this.partAt(x, y); if (!id) return false;
    if (this.onLoose) { this.onLoose(id); return true; }
    const wait = q.blockers(id); if (wait.length) this.nudge(wait); else this.loosen(q.wanted.has(id) ? [...q.wanted].filter((p) => p !== id) : [...q.wanted, id]);
    return true;
  }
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
    const from = this.side; this.view = view;
    this.to.open = view === 'inside' ? 1 : 0;
    this.to.heat = view === 'heat' ? 1 : 0;
    if ((view === 'inside' || from < 0) && !this.facingParts()) this.face('parts');
    if (instant || this.calm) Object.assign(this.now, { open: this.to.open, heat: this.to.heat });
    if (instant) this.phone?.loose?.tick(0, this.away, true); this.settle();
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
      m.position.set(q.x, q.y, 0); m.userData = { z: a.z + 1.2, half }; m.renderOrder = 10;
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
      const [x, y] = spot(e), took = this.pick(e), twice = !took && tap && e.timeStamp - tap.t < 320 && Math.hypot(x - tap.x, y - tap.y) < 32;
      if (twice) this.zoomTo(this.to.span < 1 ? 1 : 2.5, x, y);
      tap = twice || took ? null : { t: e.timeStamp, x, y };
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

  /** Zegt of de tik een los onderdeel raakte. */
  pick(e) {
    if (!this.phone || this.view === 'outside') return false;
    const r = this.canvas.getBoundingClientRect();
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), this.camera);
    if (this.repair) return this.tapLoose(e.clientX - r.left, e.clientY - r.top);
    const parts = Math.cos(this.now.yaw) * this.side > 0;
    const open = this.unfolded, seen = (t) => (t.userData.part === 'display' ? (t.userData.inner ? open && !parts : open ? parts && this.view !== 'inside' : !parts) : parts);
    // Opengeklapt zitten de poort en de tweede batterij in de draaiende helft
    const there = (t) => (t.userData.half ? open && parts : seen(t) && !((open || this.phone.fold?.tall) && this.phone.fold?.holds.includes(t.userData.part)));
    const hits = ray.intersectObjects(this.phone.targets.filter(there), false);
    const hit = hits.find((q) => q.object.userData.part !== 'battery') ?? hits[0]; // de batterij ligt onderop
    this.onPick?.(hit ? hit.object.userData.part : null); return false;
  }

  resize() {
    const box = this.canvas.parentElement; const w = box.clientWidth, h = box.clientHeight;
    if (!w || !h) return;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.sharp));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.aim(); if (this.repair) this.layTable();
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
    // Liggen er onderdelen naast, dan moeten die ook in beeld
    const loose = this.phone?.loose; loose?.arrange(broad * w > high * h * 1.05); const b = loose?.extent(W, H, this.now.shut), out = b?.out ?? 0, bw = b ? b.x1 - b.x0 : W, bh = b ? b.y1 - b.y0 : H;
    this.dist = Math.max((bh * (this.shades ? 1.06 - 0.03 * out : 1.045)) / 2 / half / high, (bw * (this.shades ? 1.34 - 0.2 * t - 0.31 * out : 1.16 - 0.08 * out)) / 2 / half / this.camera.aspect / broad) + 8;
    // Op een klein scherm blijft de telefoon groot genoeg om iets te zien; ligt alles eruit, dan zie je de hele werkbank
    let near = 0; const tools = -W / 2 + (b ? (loose.area.x0 + W / 2) * this.now.shut : 0); // het gereedschap links moet je altijd kunnen pakken
    if (b && this.now.all < 1) { const most = Math.max((h * W) / (2 * half * Math.min(w * broad * 0.62, 104)), (W / 2 - tools + 6) / 2 / half / this.camera.aspect / broad); const to = this.dist > most ? most + (this.dist - most) * this.now.all : this.dist; near = to < this.dist ? 1 - this.now.all : 0; this.dist = to; }
    let dx = (m.right - m.left) / 2, dy = (m.bottom - m.top) / 2; this.far = this.dist;
    if (s) { // opgepakt: het schermvlak op ware grootte, midden in de ruimte die er is
      const c = this.closeup(), near = h / (2 * half * c.k) + this.size.T / 2 + 0.15;
      this.dist = this.dist ** (1 - s) * near ** s; dx += ((c.m.right - c.m.left) / 2 - dx) * s; dy += ((c.m.bottom - c.m.top - c.over) / 2 - dy) * s;
    }
const mid = (lo, hi, half_) => { const c = (lo + hi) / 2; return near ? Math.max(Math.min(c, half_), -half_) : c; }, spare = (part, size) => Math.max(0, part * half * this.dist - size / 2 - 4); // dichterbij: schuif, maar houd de telefoon in beeld
    const wide = half * this.dist * this.camera.aspect * broad, across = (x) => (near ? Math.min(Math.max(x, W / 2 + 3 - wide), tools - 3 + wide) : x);
    this.camera.position.set(b ? across(mid(b.x0, b.x1, spare(broad * this.camera.aspect, W))) * (1 - s) : 0, b ? mid(b.y0, b.y1, spare(high, H)) * (1 - s) : 0, this.dist); this.camera.far = Math.max(2000, this.dist + 400); this.camera.near = this.phone?.fold || out ? Math.max(50, this.dist - 240) : 50; // open staat de camera ver weg; zo blijven dunne lagen netjes op volgorde
    // Ingezoomd zie je een uitsnede; voor de instellingen gaat die vanzelf weer open
    const span = this.now.span + (1 - this.now.span) * s; this.now.zx = Math.min(this.now.zx, w * (1 - this.now.span)); this.now.zy = Math.min(this.now.zy, h * (1 - this.now.span));
    this.camera.setViewOffset(w, h, dx + this.now.zx * (1 - s), dy + this.now.zy * (1 - s), w * span, h * span);
    this.camera.updateProjectionMatrix();
    // In de reparatiemodus kun je de werkbank draaien en er schuin op kijken
    const { spin, tilt } = this.seen, at = this.camera.position;
    this.camera.quaternion.setFromEuler(new THREE.Euler(tilt, 0, spin, 'ZYX'));
    if (spin || tilt) at.copy(new THREE.Vector3(0, 0, at.z).applyQuaternion(this.camera.quaternion).add(new THREE.Vector3(at.x, at.y, 0)));
    this.camera.updateMatrixWorld(true);
  }
  /** De werkbank draaien (`spin`) en kantelen (`tilt`), in radialen erbij. */
  orbit(spin, tilt = 0) { if (!this.repair) return; this.seen.spin += spin; this.seen.tilt = clamp(this.seen.tilt + tilt, 0, 0.8); this.aim(); this.onZoom?.(this.zoom); this.kick(); }
  /** Weer recht van boven, en alles in beeld. */
  straight() { this.seen = { spin: 0, tilt: 0 }; this.zoomOut(); this.aim(); this.kick(); }
  /** Een plek op de telefoon (0 tot 1 van links en van boven, zoals je hem nu recht ziet) op het scherm, in px. */
  phonePoint(fx, fy) {
    const { W, H } = this.size, m = this.pivot.matrixWorld, box = this.canvas.parentElement, v = new THREE.Vector3((fx - 0.5) * W * Math.sign(m.elements[0] || 1), (0.5 - fy) * H * Math.sign(m.elements[5] || 1), 0).applyMatrix4(m).project(this.camera);
    return [(v.x * 0.5 + 0.5) * box.clientWidth, (0.5 - v.y * 0.5) * box.clientHeight];
  }
  /** Andersom: waar op de telefoon is dit punt van het scherm? Ook in mm vanaf zijn linkerbovenhoek. */
  toPhone(x, y) {
    const { W, H } = this.size, m = this.pivot.matrixWorld, box = this.canvas.parentElement, ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2((x / box.clientWidth) * 2 - 1, 1 - (y / box.clientHeight) * 2), this.camera);
    const n = new THREE.Vector3().setFromMatrixColumn(m, 2).normalize(), o = new THREE.Vector3().setFromMatrixPosition(m), p = ray.ray.intersectPlane(new THREE.Plane().setFromNormalAndCoplanarPoint(n, o), new THREE.Vector3()) ?? o;
    p.applyMatrix4(m.clone().invert()); const fx = 0.5 + (p.x * Math.sign(m.elements[0] || 1)) / W, fy = 0.5 - (p.y * Math.sign(m.elements[5] || 1)) / H; return { fx, fy, x: fx * W, y: fy * H };
  }
  /** Een plek op een onderdeel (0 tot 1 van links en van boven) op het scherm, in px. */
  partPoint(id, fx = 0.5, fy = 0.5) {
    const p = this.phone?.loose?.find(id), box = this.canvas.parentElement; if (!p) return null;
    p.node.updateWorldMatrix(true, true); const b = new THREE.Box3().setFromObject(p.node), v = new THREE.Vector3(b.min.x + (b.max.x - b.min.x) * fx, b.max.y - (b.max.y - b.min.y) * fy, b.max.z).project(this.camera);
    return [(v.x * 0.5 + 0.5) * box.clientWidth, (0.5 - v.y * 0.5) * box.clientHeight];
  }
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
    let busy = !!this.tools?.tick(dt); // het gereedschap van de mat (zie tools.js)
    const ease = (k, speed) => {
      const d = this.to[k] - this.now[k];
      if (Math.abs(d) < 0.0006) { this.now[k] = this.to[k]; return; }
      this.now[k] += d * (1 - Math.exp(-dt * speed)); busy = true;
    };
    const { shut } = this.now, q = this.phone?.loose; if (this.repair || (q?.home ?? true)) ease('shut', 5); // de achterkant gaat pas weer open als alles terug is
    if (shut !== this.now.shut) { q?.show(this.now.shut > 0.97); this.aim(); if (!this.now.shut) this.leaveTable(); }
    if (q?.tick(dt, this.away)) { busy = true; this.aim(); }
    this.to.all = q?.whole ? 1 : 0; const { all } = this.now; ease('all', 4); if (all !== this.now.all) this.aim(); // de camera gaat rustig naar achteren
    ease('yaw', 9); ease('pitch', 9); if (this.to.open || (this.phone?.loose?.home ?? true)) ease('open', 4.2); ease('heat', 5); // het deksel wacht tot alles terug is
    if (this.borrowed && !this.to.near && this.now.near < 0.04) this.to.fold = 0;
    const fold = this.now.fold; ease('fold', this.borrowed ? 9 : 2.6);
    if (this.borrowed) { if (this.to.fold && this.now.fold > 0.97) this.now.fold = 1; else if (!this.to.fold && !this.now.fold) this.borrowed = false; }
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
    return busy;
  }

  draw() {
    const box = this.canvas.parentElement, still = this.glass && !this.fresh && this.glass.restore();
    if (!still) { this.fresh = false; if (this.phone) this.drawPhone(); else this.renderer.clear(); this.tools?.draw(this.renderer); this.glass?.capture(); this.onFrame?.(); }
    return this.glass?.draw(box.clientWidth, box.clientHeight);
  }
  drawPhone() {
    const p = this.phone;
    let { yaw, pitch, open, heat } = this.now, roll = 0; open *= 1 - this.now.shut; const { near } = this.now;
    if (near) { // opgepakt: eerst gaat het deksel dicht, dan draait het scherm naar voren
      const s = this.lifted, shut = clamp(1 - near * 4.5), swing = Math.sin(Math.PI * s), front = Math.PI * (2 * Math.round((yaw / Math.PI - 1) / 2) + 1);
      yaw += (front - yaw) * s; pitch += -pitch * s + 0.16 * swing; roll = -(Math.PI / 2) * s * this.closeup().roll - 0.05 * swing; open *= shut; heat *= shut;
    }
    this.pivot.rotation.set(pitch, yaw, roll);
    // Het achterglas komt los, tilt op en verdwijnt
    p.lid.position.z = open * open * 46 * p.side;
    this.lift(p.lid, this.fadeMats, open);
    p.internals.visible = open > 0.002 || !(p.loose?.home ?? true);
    if (p.fold) {
      const both = open * clamp(this.now.fold * 1.6 - 0.5); // dicht blijft het buitenscherm zitten
      p.fold.set(this.now.fold); p.fold.lid.position.z = both * both * -46; this.lift(p.fold.lid, this.fadeMats2, both); p.fold.internals.visible = both > 0.002;
    }
    this.shared.uInside.value = clamp(open * 1.6 - 0.6);
    this.shared.uOutside.value = Math.max(heat, 0);
    for (const m of this.markers) { m.visible = Math.max(open, heat) > 0.6 && !p.loose?.find(this.selected)?.t && Math.cos(yaw) * this.side > 0.15; m.position.z = m.userData.z * (m.userData.half ? -1 : this.side); }
    if (this.table?.mesh) { const t = this.table.mesh; t.position.z = -this.above() - 0.02; t.material.opacity = this.bench; t.visible = this.bench > 0; }
    if (this.shades) this.castShade();
    if (p.loose) { const mat = -this.above(); this.pivot.updateMatrixWorld(true); p.loose.place(mat); if (p.loose.shadows) { this.pivot.updateMatrixWorld(true); p.loose.castShade(mat, this.ground.deep ?? 1); } }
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
    if (id === 'display') { const edge = this.partness > 0, t = f ? this.size.t : 0; const d = fold ? fold.hinge * t : 0, z = (-T / 2) * (1 - t); if (fold?.tall) v.set(edge ? W / 2 : 0, (edge ? -H * 0.06 * (1 - t) : 0) - d * (edge ? 1.12 : 1), z); else v.set(edge ? (W / 2) * this.side + d * 2 : d, edge ? -H * 0.06 : 0, z); }
    const part = this.phone.loose?.find(id); // ligt het op de mat, dan wijst de druppel daarheen
    if (part?.t) part.node.getWorldPosition(v).project(this.camera); else v.applyMatrix4((half ? fold.half : this.phone.root).matrixWorld).project(this.camera);
    const box = this.canvas.parentElement;
    return { x: (v.x * 0.5 + 0.5) * box.clientWidth, y: (0.5 - v.y * 0.5) * box.clientHeight };
  }
  /** Hoe recht je op de kant met de onderdelen kijkt: 1 = recht erop, -1 = de andere kant. */
  get partness() { return Math.cos(this.now.yaw) * this.side; }

  /** Foto voor de modelkiezer. */
  snapshot(type = 'image/webp', q = 0.9) { this.draw(); return this.canvas.toDataURL(type, q); }
}
