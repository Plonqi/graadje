/*
 * Vloeibaar glas voor knoppen, labels, het paneel en de menu's.
 *
 * Het glas wordt in dezelfde 3D-weergave getekend als de telefoon. Zodra mat en
 * telefoon er staan, nemen we daar een kopie van en tekenen we elk glazen vlak met
 * een bolle rand die dat beeld breekt, zoals echt glas. Zo werkt het in elke browser
 * en op elk toestel. Op de pagina zelf staan alleen nog de tekst en de schaduw.
 */
import * as THREE from 'three';

const panes = [], MAX = 28;

/**
 * Maakt van een element een stuk glas.
 *  bezel  breedte van de bolle rand in px
 *  bend   hoe ver die rand het beeld verschuift in px
 *  blur   matheid in px
 *  milk   hoe wit het glas minstens is (0 tot 1)
 *  light  hoe licht het achter tekst minstens moet zijn (helderheid, 0 tot 1)
 *  glide  selector: het glas glijdt binnen `el` naar het kind dat hieraan voldoet
 */
export function glass(el, look = {}) {
  if (!look.glide) el.classList.add('glass');
  panes.push({ el, bezel: 16, bend: 30, blur: 2, milk: 0.28, light: 0.42, gleam: 1, ...look });
}

const vertex = /* glsl */`
  attribute vec4 aBox, aLook, aTone; uniform vec2 uView;
  varying vec2 vAt; varying vec4 vBox, vLook, vTone;
  void main() {
    vAt = position.xy * (aBox.zw + 1.5); vBox = aBox; vLook = aLook; vTone = aTone;
    vec2 p = (aBox.xy + vAt) / uView * 2. - 1.;
    gl_Position = vec4(p.x, -p.y, 0., 1.);
  }`;
const fragment = /* glsl */`
  uniform sampler2D uScene, uMat; uniform vec2 uView, uFine; uniform float uPx;
  varying vec2 vAt; varying vec4 vBox, vLook, vTone;

  // De telefoon (met doorzichtige achtergrond) op de mat; wide = straal van de waas in px
  vec3 behind(vec2 p, float wide) {
    vec2 uv = clamp(vec2(p.x / uView.x, 1. - p.y / uView.y), .001, .999);
    vec4 a = textureLod(uScene, uv, log2(max(1., wide * uFine.x)));
    return a.rgb + textureLod(uMat, uv, log2(max(1., wide * uFine.y))).rgb * (1. - a.a);
  }
  float bright(vec3 c) { return dot(pow(c, vec3(2.2)), vec3(.2126, .7152, .0722)); }

  void main() {
    float r = vLook.x, bezel = vLook.y, bend = vLook.z, blur = vLook.w;
    vec2 half_ = vBox.zw, q = abs(vAt) - half_ + r, side = vec2(vAt.x < 0. ? -1. : 1., vAt.y < 0. ? -1. : 1.);
    float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r;
    float cover = clamp(.5 - d / uPx, 0., 1.); if (cover <= 0.) discard;
    float deep = max(-d, 0.);
    vec2 n = side * (q.x > 0. && q.y > 0. ? normalize(q) : q.x > q.y ? vec2(1., 0.) : vec2(0., 1.));

    // Bolle rand: hoe steiler het oppervlak, hoe verder de lichtstraal afbuigt (brekingsindex 1,5)
    float u = 1. - clamp(deep / bezel, 0., 1.), steep = u * u / sqrt(max(1. - u * u, .02));
    float in_ = steep / sqrt(1. + steep * steep), push = tan(asin(in_) - asin(in_ / 1.5)) * bend;
    vec2 at = vBox.xy + vAt;

    // Twaalf stralen, samen de waas; aan de rand waaieren rood en blauw uiteen
    vec3 sum = vec3(0.), all = vec3(0.); float edge = smoothstep(0., .5, u);
    for (int i = 0; i < 12; i++) {
      float k = float(i), s = (k + .5) / 6. - 1., a = k * 2.39996;
      vec2 spread = vec2(cos(a), sin(a)) * sqrt(fract(k * .618 + .3)) * blur * 1.7;
      vec3 w = mix(vec3(1.), max(vec3(-s, .75 - abs(s), s) + .25, 0.), edge);
      sum += behind(at - n * push * (1. + s * .13) + spread, blur * .9) * w; all += w;
    }
    vec3 c = sum / all; float grey = dot(c, vec3(.3, .59, .11)); c = max(mix(vec3(grey), c, 1.28), 0.);

    // Net zoveel wit als de tekst nodig heeft; de rand blijft helder
    float now = pow(min(bright(c), bright(behind(at, blur * 2. + 7.))), .4545), goal = pow(vTone.y, .4545);
    float white = max(vTone.x, clamp((goal - now) / max(1. - now, .001), 0., 1.));
    c = mix(c, vec3(1.), white * mix(.3, 1., smoothstep(1., 7., deep)));

    // De lamp staat linksboven: glans op die rand, en het licht dat er rechtsonder weer uit komt
    float lamp = dot(n, vec2(-.53, -.85)), lit = pow(max(lamp, 0.), 1.4), out_ = pow(max(-lamp, 0.), 1.8);
    c *= 1. - .2 * u * u * max(-lamp, 0.) * (1. - out_ * .5);
    float line = smoothstep(1.9, .5, deep) , glow = exp(-deep / 5.);
    c += vTone.w * (line * (.16 + .95 * lit + .7 * out_) + glow * (.05 + .26 * lit + .2 * out_));
    c += vTone.w * .07 * smoothstep(half_.y, -half_.y, vAt.y) * (1. - u);
    float a = cover * vTone.z; gl_FragColor = vec4(min(c, 1.) * a, a);
  }`;

const flat = (tex) => { tex.colorSpace = THREE.NoColorSpace; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; return tex; };

export class GlassLayer {
  constructor(renderer, calm = false, color = '#229cdf') {
    this.renderer = renderer; this.calm = calm; this.camera = new THREE.Camera();
    const c = parseInt(color.slice(1), 16), even = new THREE.DataTexture(new Uint8Array([c >> 16, (c >> 8) & 255, c & 255, 255]), 1, 1); even.needsUpdate = true; // tot de foto er is
    this.uniforms = { uScene: { value: null }, uMat: { value: even }, uView: { value: new THREE.Vector2(1, 1) }, uFine: { value: new THREE.Vector2(1, 1) }, uPx: { value: 1 } };
    const geo = new THREE.InstancedBufferGeometry(); geo.setIndex([0, 2, 1, 0, 3, 2]);
    geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    this.data = ['aBox', 'aLook', 'aTone'].map((name) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); a.setUsage(THREE.DynamicDrawUsage); geo.setAttribute(name, a); return a; });
    const plain = { depthTest: false, depthWrite: false, toneMapped: false, transparent: true, premultipliedAlpha: true, side: THREE.DoubleSide };
    const add = (g, m) => { const s = new THREE.Scene(), o = new THREE.Mesh(g, m); o.frustumCulled = false; s.add(o); return s; };
    this.geo = geo; this.panes = add(geo, new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: vertex, fragmentShader: fragment, ...plain }));
    // Zet de bewaarde telefoon terug als alleen het glas beweegt
    this.still = add(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'uniform sampler2D uScene; varying vec2 vUv; void main() { gl_FragColor = textureLod(uScene, vUv, 0.); }', ...plain, blending: THREE.NoBlending }));
  }
  setMat(canvas) {
    if (this.mat?.image !== canvas || this.matW !== canvas.width || this.matH !== canvas.height) { this.mat?.dispose(); this.mat = flat(new THREE.CanvasTexture(canvas)); [this.matW, this.matH] = [canvas.width, canvas.height]; }
    this.mat.needsUpdate = true; this.uniforms.uMat.value = this.mat;
  }
  /** Kopie van wat er nu staat, met steeds kleinere versies voor de waas. */
  capture() {
    const { width, height } = this.renderer.domElement;
    if (this.copy?.image.width !== width || this.copy?.image.height !== height) { this.copy?.dispose(); this.copy = flat(new THREE.FramebufferTexture(width, height)); this.uniforms.uScene.value = this.copy; }
    this.renderer.copyFramebufferToTexture(this.copy);
    const gl = this.renderer.getContext(); gl.bindTexture(gl.TEXTURE_2D, this.renderer.properties.get(this.copy).__webglTexture); gl.generateMipmap(gl.TEXTURE_2D); this.renderer.state.unbindTexture();
  }
  pass(scene) { const r = this.renderer, clear = r.autoClear; r.autoClear = false; r.render(scene, this.camera); r.autoClear = clear; }
  restore() { if (!this.copy) return false; this.renderer.clear(); this.pass(this.still); return true; }

  /** Tekent al het glas dat nu te zien is. Geeft true zolang er nog iets glijdt. */
  draw(w, h) {
    const U = this.uniforms, [box, look, tone] = this.data, now = performance.now(); let n = 0, busy = false;
    const gone = Math.min(0.1, (now - (this.last ?? now)) / 1000); this.last = now;
    U.uView.value.set(w, h); U.uPx.value = w / this.renderer.domElement.width; U.uFine.value.set(1 / U.uPx.value, (this.matW ?? w) / w);
    for (const p of panes) {
      if (n >= MAX) break;
      const el = p.glide ? p.el.querySelector(p.glide) : p.el; if (!el?.isConnected) continue;
      let { left, top, width, height } = el.getBoundingClientRect();
      if (width < 2 || height < 2 || left > w || top > h || left + width < 0 || top + height < 0) { p.x = undefined; continue; }
      const css = getComputedStyle(el); if (css.visibility === 'hidden') continue;
      let alpha = 1; for (let e = el; e && e !== document.body && alpha > 0.01; e = e.parentElement) alpha *= e === el ? css.opacity : getComputedStyle(e).opacity;
      if (alpha <= 0.01) continue;
      if (p.glide) { // veert naar zijn nieuwe plek en rekt onderweg uit
        const from = p.el.getBoundingClientRect(), x = left - from.left, pad = top - from.top;
        if (p.x === undefined || p.wide !== width || this.calm) { p.x = x; p.v = 0; p.wide = width; }
        // In vaste stapjes, zodat het op een traag toestel dezelfde beweging blijft
        for (let k = Math.ceil(gone / 0.008); k > 0; k--) { p.v += ((x - p.x) * 320 - p.v * 27) * 0.008; p.x += p.v * 0.008; }
        const moving = Math.abs(p.v) > 4 || Math.abs(x - p.x) > 0.2; busy ||= moving; if (!moving) { p.x = x; p.v = 0; }
        const pull = Math.min(16, Math.abs(p.v) * 0.018), end = from.width - pad;
        const a = Math.max(pad, p.x - pull / 2), b = Math.min(end, p.x + width + pull / 2);
        left = from.left + a; width = b - a; top += pull * 0.1; height -= pull * 0.2;
      }
      const corner = css.borderTopLeftRadius, small = Math.min(width, height) / 2, r = Math.min(small, corner.endsWith('%') ? small : parseFloat(corner) || 0);
      box.setXYZW(n, left + width / 2, top + height / 2, width / 2, height / 2);
      look.setXYZW(n, Math.max(r, 1), Math.min(p.bezel, small), p.bend, p.blur); tone.setXYZW(n, p.milk, p.light, alpha, p.gleam); n++;
    }
    this.geo.instanceCount = n; for (const a of this.data) a.needsUpdate = true;
    if (n) this.pass(this.panes);
    return busy;
  }
}

/** Roept `wake` aan zodra een stuk glas beweegt of van maat verandert. */
export function watchGlass(wake) {
  const sizes = new ResizeObserver(() => wake(120)); for (const p of panes) sizes.observe(p.el);
  for (const type of ['transitionrun', 'transitionstart', 'animationstart', 'click', 'change', 'toggle']) document.addEventListener(type, () => wake(760), true);
  document.addEventListener('pointermove', (e) => e.buttons && wake(120), { capture: true, passive: true });
}
