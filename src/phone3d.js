/*
 * Bouwt één telefoon uit de gegevens in phones.js. De achterkant wijst naar +z.
 *  exterior  achterglas, eilanden, logo: tilt eraf om binnenin te kijken
 *  shell     frame, scherm, lenzen: blijft altijd staan
 *  internals batterij, printplaat, enz.
 */
import { LOCALE } from './taal.js';
import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { siApple, siGoogle, siSamsung, siOneplus, siXiaomi, siFairphone } from 'simple-icons';
import { outline, oval, sweep, slab, ring, disc, lensDisc, arc, canvasTexture } from './shapes.js';
import { buildInsideS25, layoutS25 } from './inside-s25.js';
import { buildInsideA57, layoutA57 } from './inside-a57.js';
import { s26 } from './inside-s26.js';
import { s26plus } from './inside-s26-plus.js';
import { s26ultra } from './inside-s26-ultra.js';
import { s26fe } from './inside-s26-fe.js';
import { pixel10 } from './inside-pixel10.js';
import { pixel10pro } from './inside-pixel10-pro.js';
import { pixel10proxl } from './inside-pixel10-proxl.js';
import { pixel9proxl } from './inside-pixel9-proxl.js';
import { pixel9pro } from './inside-pixel9-pro.js';
import { pixel9 } from './inside-pixel9.js';
import { pixel9a } from './inside-pixel9a.js';
import { fairphone5 } from './inside-fairphone5.js';
import { fairphone6 } from './inside-fairphone6.js';
import { xiaomi15 } from './inside-xiaomi15.js';
import { nothing3a } from './inside-nothing3a.js';
import { Lights } from './lights.js';
import { nothing1 } from './inside-nothing1.js';
import { nothing2 } from './inside-nothing2.js';
import { nothing3 } from './inside-nothing3.js';
import { nothing2a, nothing2aplus } from './inside-nothing2a.js';
import { nothing3apro } from './inside-nothing3apro.js';
import { nothing3alite } from './inside-nothing3alite.js';
import { nothing4b } from './inside-nothing4b.js';
import { nothing4a } from './inside-nothing4a.js';
import { nothing4apro } from './inside-nothing4apro.js';
import { xiaomi14 } from './inside-xiaomi14.js';
import { oneplus12 } from './inside-oneplus12.js';
import { oneplus13 } from './inside-oneplus13.js';
import { findx10promax } from './inside-find-x10-pro-max.js';
import { findx10 } from './inside-find-x10.js';
import { findx9 } from './inside-find-x9.js';
import { findx9pro } from './inside-find-x9-pro.js';
import { findx9ultra } from './inside-find-x9-ultra.js';
import { oneplus15 } from './inside-oneplus15.js';
import { oneplus13r } from './inside-oneplus13r.js';
import { oneplusnord5 } from './inside-oneplus-nord5.js';
import { oneplusnordce5 } from './inside-oneplus-nord-ce5.js';
import { oneplus15r } from './inside-oneplus15r.js';
import { pixel8pro } from './inside-pixel8-pro.js';
import { pixel8 } from './inside-pixel8.js';
import { pixel10a } from './inside-pixel10a.js';
import { pixel10fold } from './inside-pixel10-fold.js';
import { assemble, place } from './inside-s26-kit.js';
import { iphone14, iphone14plus } from './inside-iphone14.js';
import { s25ultra } from './inside-s25-ultra.js';
import { s24, s24plus } from './inside-s24.js';
import { s24ultra } from './inside-s24-ultra.js';
import { s23 } from './inside-s23.js';
import { s23ultra } from './inside-s23-ultra.js';
import { a56 } from './inside-a56.js';
import { a55 } from './inside-a55.js';
import { a16 } from './inside-a16.js';
import { iphone15, iphone15plus } from './inside-iphone15.js';
import { iphone16, iphone16plus, iphone17 } from './inside-iphone16.js';
import { iphone16pro, iphone16promax } from './inside-iphone16pro.js';
import { iphone14pro, iphone14promax } from './inside-iphone14pro.js';
import { iphone15pro, iphone15promax } from './inside-iphone15pro.js';
import { iphone17pro, iphone17promax } from './inside-iphone17pro.js';
import { iphone18pro, iphone18promax } from './inside-iphone18pro.js';
import { iphone16e, iphone17e } from './inside-iphone16e.js';
import { iphoneair } from './inside-iphone-air.js';
import { iphoneduo } from './inside-iphone-duo.js';
import { iphoneduo2 } from './inside-iphone-duo2.js';
import { zfold8, zfold8b } from './inside-z-fold8.js';
import { zfold8ultra, zfold8ultrab } from './inside-z-fold8-ultra.js';
import { zfold7, zfold7b } from './inside-z-fold7.js';
import { zflip8, zflip8b } from './inside-z-flip8.js';
import { zflip7, zflip7b } from './inside-z-flip7.js';
import { zflip7fe, zflip7feb } from './inside-z-flip7-fe.js';
import { buildFold } from './fold3d.js';
import { duoWall } from './wall-duo.js';
import { zWall, darkClockZ } from './wall-z.js';
import { s25UltraWall } from './wall-s25-ultra.js';
import { s26Wall } from './wall-s26.js';
import { samsungWall, darkClockSamsung } from './wall-samsung.js';
import { pixel10Wall, darkClock } from './wall-pixel10.js';
import { pixel9Wall, darkClock9 } from './wall-pixel9.js';
import { iphoneWall, darkClockApple } from './wall-iphone.js';
import { otherWall } from './wall-other.js';
import { OTHER_ART } from './backs.js';
import { buildDeck } from './decks.js';
import { buildApple, buildAppleFront } from './apple3d.js';

const INSIDES = { s25: [buildInsideS25, layoutS25], s25plus: [buildInsideS25, layoutS25], a57: [buildInsideA57, layoutA57] };
for (const [kind, model] of Object.entries({ s25ultra, s24, s24plus, s24ultra, s23, s23ultra, a56, a55, a16, s26, s26plus, s26ultra, s26fe, pixel10, pixel10pro, pixel10proxl, pixel10a, pixel10fold, pixel9proxl, pixel9pro, pixel9, pixel9a, pixel8pro, pixel8, fairphone5, fairphone6, oneplus12, oneplus13, findx10promax, findx10, findx9, findx9pro, findx9ultra, oneplus15, oneplus13r, oneplusnord5, oneplusnordce5, oneplus15r, xiaomi15, xiaomi14, nothing3a, nothing1, nothing3, nothing2, nothing2a, nothing2aplus, nothing3apro, nothing3alite, nothing4a, nothing4apro, nothing4b, iphone14, iphone14plus, iphone15, iphone15plus, iphone16, iphone16plus, iphone17, iphone16e, iphone17e, iphoneair, iphoneduo, iphoneduo2, iphone16pro, iphone16promax, iphone14pro, iphone14promax, iphone15pro, iphone15promax, iphone17pro, iphone17promax, iphone18pro, iphone18promax, zfold8, zfold8b, zfold8ultra, zfold8ultrab, zfold7, zfold7b, zflip8, zflip8b, zflip7, zflip7b, zflip7fe, zflip7feb })) INSIDES[kind] = [(o) => assemble({ ...o, model }), (_, lenses) => place(model, lenses)];
const ICONS = { apple: siApple, google: siGoogle, samsung: siSamsung, oneplus: siOneplus, xiaomi: siXiaomi, fairphone: siFairphone };
const V = (x) => new THREE.Color(x);
const lum = (hex) => { const k = V(hex); return 0.3 * k.r + 0.59 * k.g + 0.11 * k.b; };

/* ---------- Waar zit wat ---------- */

/** Rechthoeken per onderdeel in mm: { x, y, w, h } met het midden, y naar beneden vanaf de bovenrand. */
export function layoutOf(ph) {
  const [W, H] = ph.size;
  if (ph.inside) return { ...INSIDES[ph.inside][1](ph.inside, ph.lenses), display: { x: W / 2, y: H * 0.5, w: W - 5, h: H - 6 } };
  const L = ph.lenses;
  const cam = {
    x0: Math.min(...L.map((l) => l.x - l.r)), x1: Math.max(...L.map((l) => l.x + l.r)),
    y0: Math.min(...L.map((l) => l.y - l.r)), y1: Math.max(...L.map((l) => l.y + l.r)),
  };
  const box = (x0, y0, x1, y1) => ({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 });
  const m = 4.2; // afstand tot de rand
  const o = { camera: box(cam.x0, cam.y0, cam.x1, cam.y1) };
  const sub = H - 25;
  o.speaker = box(W * 0.6, H - 20.5, W - m - 2, H - 7);
  o.port = box(W / 2 - 5.6, H - 11.6, W / 2 + 5.6, H - 3.2);
  o.motor = box(m + 2, H - 20.5, W * 0.36, H - 8);

  if (ph.layout === 'side') {
    const bx = W * 0.585;
    const top = Math.max(cam.y1 + 4, H * 0.3);
    o.boards = [box(bx, m + 1, W - m, H * 0.6), box(cam.x1 + 1, m + 1, bx + 2, Math.min(cam.y1, 26))];
    if (cam.x1 > bx - 2) o.boards = [box(bx, cam.y1 + 1.5, W - m, H * 0.62), box(cam.x1 + 1.5, m + 1, W - m, cam.y1 + 3)];
    const y = Math.max(H * 0.34, cam.y1 + 10);
    const cx = (bx + W - m) / 2;
    o.soc = { x: cx, y, w: 14, h: 14 };
    o.memory = { x: cx, y: y + 17.5, w: 13, h: 12 };
    o.modem = { x: cx, y: Math.min(y + 32, H * 0.6 - 6), w: 10, h: 9 };
    o.battery = box(m + 0.5, top, bx - 1.6, sub - 1);
    o.battery2 = box(bx - 4, H * 0.645, W - m - 0.5, sub - 1);
  } else if (ph.layout === 'bar') {
    const y0 = cam.y1 + 2.5, y1 = y0 + 24;
    o.boards = [box(m, y0, W - m, y1), box(W * 0.3, m, W - m, Math.max(cam.y0 - 2, m + 5))];
    o.soc = { x: W * 0.62, y: y0 + 12, w: 15, h: 15 };
    o.memory = { x: W * 0.37, y: y0 + 11.4, w: 13, h: 13 };
    o.modem = { x: W * 0.86, y: y0 + 11, w: 10, h: 11 };
    o.battery = box(m + 2, y1 + 2, W - m - 2, sub - 1);
  } else {
    const x0 = cam.x1 + 1.6, room = W - m - x0;
    const y1 = Math.max(H * 0.335, cam.y1 + 1.5);
    o.boards = [box(x0, m + 1, W - m, y1)];
    if (room > 34) {
      o.soc = { x: x0 + room * 0.58, y: y1 - 10.4, w: 15, h: 15 };
      o.memory = { x: x0 + room * 0.58, y: y1 - 26.8, w: 14, h: 12 };
      o.modem = { x: W - m - 7.4, y: m + 7.6, w: 11, h: 9 };
    } else {
      // Smalle printplaat naast een groot camera-eiland: alles onder elkaar
      const cx = x0 + room / 2;
      o.boards.push(box(m, y1 - 0.5, W - m, y1 + 13));
      o.modem = { x: cx, y: m + 8, w: Math.min(11, room - 4), h: 8 };
      o.memory = { x: cx, y: m + 21, w: Math.min(13, room - 3), h: 12 };
      o.soc = { x: cx, y: m + 37, w: Math.min(15, room - 2), h: 15 };
    }
    o.battery = box(m + 2, (room > 34 ? y1 : y1 + 13) + 2, W - m - 2, sub - 1);
  }
  o.subboard = box(m, sub + 0.5, W - m, H - m);
  o.display = { x: W / 2, y: H * 0.5, w: W - 5, h: H - 6 };
  return o;
}

/* ---------- Warmte in de materialen ---------- */

/** Mengt het warmtebeeld door een materiaal heen, op basis van de plek in de telefoon. */
export function heatable(mat, shared, amount = 1) {
  mat.userData.heat = amount;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, shared);
    sh.uniforms.uAmount = { value: amount };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform mat4 uToPhone; uniform vec2 uSize; varying vec2 vHeat;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 hp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          hp = instanceMatrix * hp;
        #endif
        ${mat.userData.near ? `vec4 ahead = projectionMatrix * (mvPosition + vec4(0.0, 0.0, ${mat.userData.near.toFixed(2)}, 0.0)); gl_Position.z = ahead.z / ahead.w * gl_Position.w;` : ''}
        vHeat = (uToPhone * modelMatrix * hp).xy / uSize + 0.5;`);
    if (mat.isMeshBasicMaterial) {
      // Het scherm geeft zelf licht, dus daar mengen we de kleur direct
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform sampler2D uHeat; uniform float uOutside; varying vec2 vHeat;')
        .replace('#include <map_fragment>', `#include <map_fragment>
          vec3 heat = texture2D(uHeat, clamp(vHeat, 0.01, 0.99)).rgb;
          diffuseColor.rgb = mix(diffuseColor.rgb, heat * (0.62 + 0.4 * dot(diffuseColor.rgb, vec3(0.33))), uOutside * 0.86);`);
      return;
    }
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D uHeat; uniform float uInside; uniform float uOutside; uniform float uAmount; varying vec2 vHeat;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float hk = ${mat.userData.outside ? 'uOutside' : 'uInside'} * uAmount;
        vec4 heatAt = texture2D(uHeat, clamp(vHeat, 0.01, 0.99));
        vec3 heat = heatAt.rgb;
        float shade = dot(diffuseColor.rgb, vec3(0.33));
        ${mat.userData.outside ? `
        diffuseColor.rgb = mix(diffuseColor.rgb, heat * (0.62 + 0.5 * shade), hk * 0.9);
        metalnessFactor *= 1.0 - hk * 0.9;
        roughnessFactor = mix(roughnessFactor, max(roughnessFactor, 0.4), hk);
        totalEmissiveRadiance = mix(totalEmissiveRadiance, heat * 0.34, hk);` : `
        // Binnenin zie je de echte kleuren. Alleen wat warm wordt, gaat gloeien (alpha = niveau)
        float lit = smoothstep(0.0, 0.5, shade), glow = hk * smoothstep(0.62, 1.0, heatAt.a);
        diffuseColor.rgb = mix(diffuseColor.rgb, heat * (0.25 + lit), glow * (0.3 + 0.35 * lit));
        totalEmissiveRadiance += heat * (0.12 + 0.3 * lit) * glow;`}`);
  };
  mat.customProgramCacheKey = () => `heat-${mat.type}-${mat.userData.outside ? 'o' : 'i'}${mat.userData.near ? `-${mat.userData.near}` : ''}`;
  return mat;
}

/* ---------- Texturen die elk toestel deelt ---------- */

let sharedTex;
function textures() {
  if (sharedTex) return sharedTex;
  const lensTex = canvasTexture(256, 256, (g, s) => {
    const c = s / 2;
    const circle = (r, fill) => { g.beginPath(); g.arc(c, c, r * c, 0, 7); g.fillStyle = fill; g.fill(); };
    circle(1, '#050608');
    circle(0.86, '#0d0f13'); circle(0.82, '#060709');
    for (let r = 0.8; r > 0.56; r -= 0.035) { g.beginPath(); g.arc(c, c, r * c, 0, 7); g.lineWidth = 0.8; g.strokeStyle = 'rgba(120,130,145,.22)'; g.stroke(); }
    circle(0.55, '#101318');
    const glass = g.createRadialGradient(c * 0.86, c * 0.8, 2, c, c, c * 0.52);
    glass.addColorStop(0, '#31558f'); glass.addColorStop(0.35, '#1b2b5c'); glass.addColorStop(0.7, '#251741'); glass.addColorStop(1, '#07070c');
    circle(0.5, glass);
    circle(0.2, '#020203');
    const spot = (x, y, r, col) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, 'transparent'); g.fillStyle = q; g.fillRect(0, 0, s, s); };
    spot(c * 0.78, c * 0.72, 17, 'rgba(190,225,255,.95)');
    spot(c * 1.26, c * 1.3, 24, 'rgba(90,220,190,.42)');
    spot(c * 1.1, c * 0.72, 30, 'rgba(180,90,255,.32)');
  });
  const pcb = canvasTexture(512, 512, (g, s) => {
    g.fillStyle = '#123a37'; g.fillRect(0, 0, s, s);
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    g.lineWidth = 2; g.lineCap = 'round';
    for (let i = 0; i < 150; i++) {
      let x = Math.round(rnd() * 32) * 16, y = Math.round(rnd() * 32) * 16;
      g.strokeStyle = rnd() > 0.5 ? 'rgba(66,140,124,.55)' : 'rgba(8,30,28,.6)';
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 4; k++) { const L = 16 + rnd() * 60, d = Math.floor(rnd() * 8) * Math.PI / 4; x += Math.cos(d) * L; y += Math.sin(d) * L; g.lineTo(x, y); }
      g.stroke();
      g.fillStyle = 'rgba(214,176,98,.85)'; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill();
    }
  });
  pcb.wrapS = pcb.wrapT = THREE.RepeatWrapping;
  // Zacht verloop van licht over het achterglas
  const sheen = canvasTexture(64, 128, (g, w, h) => {
    const q = g.createLinearGradient(0, 0, w, h);
    q.addColorStop(0, '#ffffff'); q.addColorStop(0.42, '#f1f1f1'); q.addColorStop(0.62, '#dcdcdc'); q.addColorStop(1, '#c4c4c4');
    g.fillStyle = q; g.fillRect(0, 0, w, h);
  });
  // Sterker verloop voor donker, satijn glas: boven licht, onder diep
  const sheenDeep = canvasTexture(64, 128, (g, w, h) => {
    const q = g.createLinearGradient(w * 0.15, 0, w * 0.75, h);
    q.addColorStop(0, '#ffffff'); q.addColorStop(0.3, '#dadada'); q.addColorStop(0.62, '#a6a6a8'); q.addColorStop(1, '#7c7c82');
    g.fillStyle = q; g.fillRect(0, 0, w, h);
  });
  const chip = (title, sub) => canvasTexture(256, 256, (g, s) => {
    g.fillStyle = '#17191d'; g.fillRect(0, 0, s, s);
    g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 3; g.strokeRect(14, 14, s - 28, s - 28);
    g.fillStyle = 'rgba(255,255,255,.72)'; g.textAlign = 'center';
    g.font = '600 50px "Geist Variable", sans-serif'; g.fillText(title, s / 2, s / 2 + 8);
    g.font = '500 24px "Geist Variable", sans-serif'; g.fillStyle = 'rgba(255,255,255,.42)'; g.fillText(sub, s / 2, s / 2 + 46);
    g.beginPath(); g.arc(38, 38, 8, 0, 7); g.fill();
  });
  const holes = canvasTexture(128, 64, (g, w, h) => {
    g.fillStyle = '#24262a'; g.fillRect(0, 0, w, h); g.fillStyle = '#08090a';
    for (let y = 6; y < h; y += 9) for (let x = 6 + ((y / 9) % 2 | 0) * 4; x < w; x += 9) { g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill(); }
  });
  const soft = canvasTexture(128, 128, (g, s) => { const q = g.createRadialGradient(s / 2, s / 2, s * 0.27, s / 2, s / 2, s / 2); q.addColorStop(0, 'rgba(0,4,16,.34)'); q.addColorStop(0.3, 'rgba(0,4,16,.13)'); q.addColorStop(0.65, 'rgba(0,4,16,.035)'); q.addColorStop(1, 'rgba(0,4,16,0)'); g.fillStyle = q; g.fillRect(0, 0, s, s); });
  const lamp = canvasTexture(64, 64, (g, s) => {
    const q = g.createRadialGradient(s / 2, s / 2, 2, s / 2, s / 2, s / 2);
    q.addColorStop(0, '#fbeec6'); q.addColorStop(0.5, '#f1e4c8'); q.addColorStop(0.8, '#efe9dd'); q.addColorStop(1, '#d6d1c6');
    g.fillStyle = q; g.fillRect(0, 0, s, s);
    g.strokeStyle = 'rgba(160,140,90,.35)'; for (let r = 6; r < 32; r += 5) { g.beginPath(); g.arc(s / 2, s / 2, r, 0, 7); g.stroke(); }
  });
  const lampWhite = canvasTexture(128, 128, (g, s) => {
    g.fillStyle = '#e4e2de'; g.fillRect(0, 0, s, s); for (let r = 62; r > 6; r -= 3.4) { g.beginPath(); g.arc(s / 2, s / 2, r, 0, 7); g.strokeStyle = 'rgba(150,146,138,.2)'; g.lineWidth = 0.9; g.stroke(); }
    const q = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, 26); q.addColorStop(0, 'rgba(240,210,160,.6)'); q.addColorStop(0.4, 'rgba(244,224,190,.35)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, s, s);
  });
  // Lensglas van de Galaxy S25: zwart glas, een tunneltje en klein gecoat glas in het midden
  const eye = (tunnel, glassR, tilt) => canvasTexture(512, 512, (g, s) => {
    const c = s / 2;
    const circle = (r, fill, dx = 0, dy = 0) => { g.beginPath(); g.arc(c + dx * c, c + dy * c, r * c, 0, 7); g.fillStyle = fill; g.fill(); };
    const line = (r, col, w) => { g.beginPath(); g.arc(c, c, r * c, 0, 7); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
    circle(1, '#070708'); line(0.985, 'rgba(255,255,255,.1)', 3);
    const wall = g.createLinearGradient(c * (1 - tunnel), c * (1 - tunnel), c * (1 + tunnel), c * (1 + tunnel));
    wall.addColorStop(0, '#060607'); wall.addColorStop(0.6, '#17181b'); wall.addColorStop(1, '#34363b');
    circle(tunnel, wall); circle(tunnel * 0.9, '#0c0d0f', -0.012, -0.012); line(tunnel, 'rgba(255,255,255,.1)', 2);
    for (let r = tunnel * 0.86; r > glassR * 1.1; r -= 0.028) line(r, 'rgba(150,156,170,.1)', 1.5);
    circle(glassR * 1.12, '#030304');
    const q = g.createRadialGradient(c * (1 - 0.1), c * (1 - 0.12), 2, c, c, c * glassR);
    q.addColorStop(0, '#5d79e8'); q.addColorStop(0.32, '#2b2f86'); q.addColorStop(0.66, '#20143c'); q.addColorStop(1, '#08070d'); circle(glassR, q);
    circle(glassR * 0.42, 'rgba(3,3,8,.85)'); line(glassR * 0.72, 'rgba(150,160,255,.22)', 3);
    const glint = (x, y, rx, ry, a, col) => { g.save(); g.translate(c + x * c, c + y * c); g.rotate(a); g.beginPath(); g.ellipse(0, 0, rx * c, ry * c, 0, 0, 7); g.fillStyle = col; g.fill(); g.restore(); };
    glint(-glassR * 0.42, -glassR * 0.48, glassR * 0.26, glassR * 0.16, tilt, 'rgba(226,240,255,.95)');
    glint(glassR * 0.36, glassR * 0.44, glassR * 0.3, glassR * 0.13, tilt + 0.2, 'rgba(96,214,232,.7)');
    glint(glassR * 0.1, glassR * 0.66, glassR * 0.16, glassR * 0.07, 0.1, 'rgba(214,150,255,.55)');
  });
  // Lensglas van de S26-serie: groot vlak zwart glas met een klein lensje diep in het midden
  const eye26 = (well, glassR, hue = 0) => canvasTexture(512, 512, (g, s) => {
    const c = s / 2, circle = (r, fill, dx = 0) => { g.beginPath(); g.arc(c + dx * c, c + dx * c, r * c, 0, 7); g.fillStyle = fill; g.fill(); };
    const line = (r, col, w) => { g.beginPath(); g.arc(c, c, r * c, 0, 7); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
    const face = g.createLinearGradient(c * 0.4, c * 0.2, c * 1.5, c * 1.8); face.addColorStop(0, '#17171a'); face.addColorStop(0.5, '#0c0c0e'); face.addColorStop(1, '#070708');
    circle(1, face); line(0.985, 'rgba(255,255,255,.07)', 3); line(well * 1.3, 'rgba(255,255,255,.035)', 3);
    const wall = g.createLinearGradient(c * (1 - well), c * (1 - well), c * (1 + well), c * (1 + well)); wall.addColorStop(0, '#050506'); wall.addColorStop(0.55, '#151619'); wall.addColorStop(1, '#3b3d42');
    circle(well, wall); circle(well * 0.86, '#0a0a0c', -0.012); circle(glassR * 1.16, '#020203');
    const q = g.createRadialGradient(c * 0.94, c * 0.93, 1, c, c, c * glassR); q.addColorStop(0, hue ? '#8a6ff0' : '#5f7bf0'); q.addColorStop(0.3, '#2c2c92'); q.addColorStop(0.62, '#1b1540'); q.addColorStop(1, '#07060c'); circle(glassR, q);
    circle(glassR * 0.36, 'rgba(3,3,8,.85)'); line(glassR * 0.66, 'rgba(120,150,255,.28)', 3);
    const glint = (x, y, rx, ry, a, col) => { g.save(); g.translate(c * (1 + x), c * (1 + y)); g.rotate(a); g.beginPath(); g.ellipse(0, 0, rx * c, ry * c, 0, 0, 7); g.fillStyle = col; g.fill(); g.restore(); };
    glint(-glassR * 0.4, -glassR * 0.46, glassR * 0.24, glassR * 0.13, -0.7, 'rgba(214,234,255,.95)'); glint(glassR * 0.4, glassR * 0.4, glassR * 0.34, glassR * 0.12, -0.75, 'rgba(84,206,232,.75)'); glint(glassR * 0.02, glassR * 0.7, glassR * 0.2, glassR * 0.07, 0.1, 'rgba(190,130,255,.6)');
  });
  // Lensglas van de S25 Ultra, per camera nagetekend van de productfoto. Maten als deel van de straal van het glas
  const eye25u = (kind) => canvasTexture(512, 512, (g, s) => {
    const c = s / 2, [well, iris] = { wide: [0.58, 0.37], main: [0.58, 0.28], peri: [0.58, 0.5], tele: [0.5, 0.36] }[kind];
    const disc = (r, fill, dx = 0, dy = 0) => { g.beginPath(); g.arc(c * (1 + dx), c * (1 + dy), r * c, 0, 7); g.fillStyle = fill; g.fill(); }, line = (r, col, w, a = 0, b = 7) => { g.beginPath(); g.arc(c, c, r * c, a, b); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
    const glow = (x, y, r, col, sx = 1, turn = 0) => { g.save(); g.translate(c * (1 + x), c * (1 + y)); g.rotate(turn); g.scale(sx, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r * c); q.addColorStop(0, `rgba(${col},1)`); q.addColorStop(0.35, `rgba(${col},.55)`); q.addColorStop(1, `rgba(${col},0)`); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r * c, 0, 7); g.fill(); g.restore(); };
    disc(1, '#0b0b0b'); line(0.985, 'rgba(255,255,255,.12)', 3);
    const wall = g.createLinearGradient(c * (1 - well * 0.7), c * (1 - well * 0.7), c * (1 + well * 0.7), c * (1 + well * 0.7)); wall.addColorStop(0, '#0a0a0a'); wall.addColorStop(0.5, '#151515'); wall.addColorStop(1, '#2b2b2a'); disc(well, wall); disc(iris * 1.25, '#060607');
    g.save(); g.beginPath(); g.arc(c, c, iris * c, 0, 7); g.clip();
    if (kind === 'wide') { disc(iris, '#0b0a1c'); glow(0, 0, 0.37, '62,56,150'); for (let i = 1; i < 8; i++) line(iris * i / 8, i % 2 ? 'rgba(120,130,230,.3)' : 'rgba(4,4,16,.5)', 5, 0, 7); glow(-0.14, -0.16, 0.16, '70,96,190'); glow(0.16, 0.2, 0.2, '104,70,200', 1.7, -0.8); glow(-0.02, 0, 0.09, '170,196,255'); glow(-0.05, -0.05, 0.05, '255,255,255', 2, 0.8); }
    if (kind === 'main') { disc(iris, '#08080f'); glow(0.02, 0.02, 0.26, '34,36,84'); glow(0.12, 0.12, 0.13, '46,110,214', 1.6, -0.9); glow(0.03, 0.2, 0.12, '110,52,190', 1.6, -0.2); glow(-0.02, 0.02, 0.05, '120,150,220', 1.5, 0.7); glow(-0.11, -0.12, 0.05, '196,220,255'); }
    if (kind === 'peri') { disc(iris, '#07070b'); glow(0, 0.05, 0.42, '30,24,60'); glow(-0.24, -0.33, 0.15, '64,110,220', 1.5, -0.5); glow(-0.25, -0.34, 0.05, '214,234,255', 1.4, -0.5); glow(0.24, 0.24, 0.17, '112,62,206', 1.2, -0.6); }
    if (kind === 'tele') { disc(iris, '#090a16'); glow(0, 0, 0.34, '36,44,108'); glow(-0.13, -0.11, 0.12, '80,128,240', 1.4, -0.9); glow(-0.14, -0.12, 0.04, '214,234,255', 1.4, -0.9); glow(0.04, 0.05, 0.06, '70,130,236'); glow(0.23, 0.17, 0.11, '96,110,240', 1.5, -0.9); glow(0.23, 0.17, 0.04, '206,220,255', 1.5, -0.9); }
    g.restore(); line(iris, 'rgba(150,156,190,.16)', 2);
  });
  const laser = canvasTexture(256, 256, (g, s) => { // scherpstellen met een laser: twee donkerblauwe venstertjes
    g.fillStyle = '#0c0c0e'; g.fillRect(0, 0, s, s); g.fillStyle = '#16263d'; for (const y of [0.29, 0.71]) { g.beginPath(); g.roundRect(s * 0.39, s * (y - 0.11), s * 0.22, s * 0.22, s * 0.05); g.fill(); }
  });
  // Gedraaid metaal glanst in taartpunten
  const lathe = canvasTexture(256, 256, (g, s) => {
    const q = g.createConicGradient(-2.2, s / 2, s / 2);
    [[0, '#fff'], [0.05, '#a9a9ab'], [0.2, '#55565a'], [0.4, '#46474b'], [0.5, '#dedee0'], [0.545, '#8b8b8e'], [0.7, '#5a5b5f'], [0.93, '#66676b'], [1, '#fff']].forEach(([o, c]) => q.addColorStop(o, c));
    g.fillStyle = q; g.fillRect(0, 0, s, s);
  });
  return (sharedTex = { eyes: { wide: eye(0.62, 0.3, -0.6), main: eye(0.68, 0.33, -0.4), tele: eye(0.5, 0.27, -0.8), wide26: eye26(0.46, 0.24), main26: eye26(0.45, 0.2), tele26: eye26(0.38, 0.19), peri26: eye26(0.53, 0.36, 1), aux26: eye26(0.62, 0.26), macro: eye26(0.34, 0.1), wide25u: eye25u('wide'), main25u: eye25u('main'), peri25u: eye25u('peri'), tele25u: eye25u('tele'), laser }, lathe, lensTex, pcb, sheen, sheenDeep, soc: chip('SoC', 'processor'), ram: chip('RAM', 'opslag'), rf: chip('5G', 'modem'), holes, lamp, lampWhite, soft });
}

/** De kleurbewerking van de app maakt donkere kleuren feller; dit rekent dat terug, zodat een afgelezen kleur ook zo op het scherm komt. */
const untone = (hex) => { const q = V(hex), m = Math.min(q.r, q.g, q.b), d = ((m < 0.04 ? Math.sqrt(m / 6.25) : m + 0.04) - m) * 0.42; q.r += d; q.g += d; q.b += d; return `#${q.getHexString()}`; };
/** Glas dat van linksboven naar rechtsonder donkerder wordt, met de kleuren van de productfoto. `art` tekent daar de weerschijn van dat toestel overheen. */
const glowTexture = (list, art, W, H, color, k = OTHER_ART[art]?.k ?? 6) => canvasTexture(art ? Math.round(W * k) : 64, art ? Math.round(H * k) : 128, (g, w, h) => {
  const q = g.createLinearGradient(w * 0.15, 0, w * 0.75, h), c = list.split(' ').map((x) => (color?.mark ? untone(`#${x}`) : `#${x}`));
  [0.1, 0.4, 0.65, 0.9].forEach((o, i) => q.addColorStop(o, c[i])); g.fillStyle = q; g.fillRect(0, 0, w, h);
  if (art) { g.scale(k, k); (OTHER_ART[art] ?? BACK_ART[art])(g, W, H, c, color); }
});

/** Lijnen en vegen licht in de achterkant, in millimeters van achteren gezien. */
const wash = (g, x, y, r, col, sx = 1, turn = 0) => { g.save(); g.translate(x, y); g.rotate(turn); g.scale(sx, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, col); q.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.restore(); };
const slope = (g, pts, from, to, col) => { const q = g.createLinearGradient(...from, ...to); q.addColorStop(0, col); q.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); g.fillStyle = q; g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.fill(); };
const BACK_ART = {
  a56: (g, W, H) => slope(g, [[57, 0], [W, 0], [W, H], [0, H], [0, H - 2]], [44, 30], [60, 160], 'rgba(0,0,0,.055)'),
  a55: (g, W, H, c) => { slope(g, [[0, 91], [46, 50.7], [W, 23], [W, H], [0, H]], [30, 62], [58, 150], parseInt(c[0].slice(1, 3), 16) < 90 ? 'rgba(0,0,0,.36)' : 'rgba(0,0,0,.06)'); slope(g, [[0, H], [W, H], [W, H - 30], [0, H - 30]], [38, H], [38, H - 30], 'rgba(255,255,255,.09)'); },
  a55lilac: (g, W, H, c) => { wash(g, 4, 104, 34, 'rgba(228,240,236,.9)', 0.7, 0.4); wash(g, 0, 132, 32, 'rgba(210,200,250,.9)'); wash(g, 30, 84, 30, 'rgba(230,205,226,.8)', 0.7); wash(g, 64, 26, 26, 'rgba(250,236,240,.8)'); wash(g, 72, 96, 26, 'rgba(222,212,248,.8)'); wash(g, 60, 146, 26, 'rgba(236,222,240,.8)', 1.4); BACK_ART.a55(g, W, H, c); },
  a55lemon: (g, W, H, c) => { wash(g, 0, 126, 26, 'rgba(226,240,196,.9)'); wash(g, 6, 150, 22, 'rgba(240,226,214,.9)'); wash(g, 40, 100, 34, 'rgba(252,238,186,.8)', 0.8); wash(g, 66, 30, 26, 'rgba(255,250,222,.8)'); wash(g, 72, 118, 24, 'rgba(236,244,206,.8)'); BACK_ART.a55(g, W, H, c); },
  // Drie schuine lichtbanen, zoals gepolijst kunststof het licht vangt
  a16: (g, W, H, c) => {
    const lite = parseInt(c[0].slice(1, 3), 16) > 150, k = lite ? 'rgba(255,255,255,.62)' : 'rgba(150,172,206,.36)', beam = (x0, y0, x1, y1, w, a = 1) => { const d = Math.hypot(x1 - x0, y1 - y0); g.save(); g.translate((x0 + x1) / 2, (y0 + y1) / 2); g.rotate(Math.atan2(y1 - y0, x1 - x0)); g.scale(d / 2, w); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, k); q.addColorStop(0.45, k.replace(/[\d.]+\)$/, `${(lite ? 0.3 : 0.17) * a})`)); q.addColorStop(1, k.replace(/[\d.]+\)$/, '0)')); g.globalAlpha = a; g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); };
    beam(0, 46, 26, 122, 3.4); beam(30, 4, 74, 78, 4.6, 0.55); beam(36, 164, 62, 104, 2.6, 0.9); beam(48, 40, 34, 98, 5, 0.3);
  },
};

function batteryTexture(w, h) {
  const k = 9;
  return canvasTexture(Math.round(w * k), Math.round(h * k), (g, W, H) => {
    g.fillStyle = '#1d1f23'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#26292e'; g.fillRect(0, 0, W, 5 * k);
    g.strokeStyle = 'rgba(255,255,255,.13)'; g.lineWidth = 2; g.strokeRect(12, 5 * k + 10, W - 24, H - 5 * k - 22);
    g.save(); g.translate(W / 2, H / 2);
    if (W < H * 0.62) g.rotate(-Math.PI / 2);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(255,255,255,.8)';
    g.font = `600 ${Math.min(W, H) * 0.155}px "Geist Variable", sans-serif`; g.fillText('Li-ion', 0, 0);
    g.restore();
  });
}

/** De S-vormige achtergrond waarmee de S25 uit de doos komt. Getekend in mm van het gewone model. */
function s25Wall(g, width, height, clockAt) {
  g.scale((12 * (width - 3)) / 67.5, (12 * (height - 3)) / 143.9);
  const W = 70.5, H = 146.9; g.translate(-1.5, -1.5);
  const lin = (x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, col]) => q.addColorStop(o, col)); return q; };
  const glow = (x, y, r, col) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); g.fillStyle = q; g.fillRect(0, 0, W, H); };
  g.fillStyle = lin(0, 0, 0, H, [[0, '#dcd6e4'], [0.1, '#cdd0ee'], [0.24, '#a9bcf6'], [0.42, '#8ba8f7'], [0.62, '#7f9ff7'], [0.76, '#a3b3f6'], [0.85, '#dcdcf3'], [0.93, '#fbeee4'], [1, '#eadfe2']]); g.fillRect(0, 0, W, H);
  glow(0, 74, 34, 'rgba(112,152,246,1)'); glow(3, 86, 24, 'rgba(110,151,245,1)'); glow(3, 86, 20, 'rgba(110,151,245,1)'); glow(6, 62, 24, 'rgba(118,157,247,.9)'); glow(W * 0.55, 4, 34, 'rgba(238,222,218,.95)'); glow(W * 0.5, 134, 40, 'rgba(255,241,226,.85)'); glow(W * 0.86, 62, 42, 'rgba(156,166,239,.95)'); glow(W, 102, 34, 'rgba(178,170,242,.6)');
  // Buiten de grote cirkel iets lichter
  g.save(); g.beginPath(); g.rect(0, 0, W, H); g.moveTo(106.45, 73.6); g.arc(35.25, 73.6, 71.2, 0, Math.PI * 2, true); g.clip('evenodd'); g.fillStyle = 'rgba(255,255,255,.26)'; g.fillRect(0, 0, W, H); g.restore();
  const [ax, ay, ar] = [35, 46.3, 20.3], [bx, by, br] = [35.4, 95.5, 25.6];
  const joint = (first) => { // de S-lijn van cirkel naar cirkel
    if (first) g.moveTo(ax + ar * Math.cos(Math.PI * 0.78), ay + ar * Math.sin(Math.PI * 0.78)); else g.lineTo(ax + ar * Math.cos(Math.PI * 0.78), ay + ar * Math.sin(Math.PI * 0.78));
    g.bezierCurveTo(24.4, 64.4, 30.2, 66.8, 35.2, 68.4); g.bezierCurveTo(39.4, 69.6, 43.6, 70.4, bx + br * Math.cos(-Math.PI * 0.27), by + br * Math.sin(-Math.PI * 0.27));
  };
  // Bovenste cirkel
  g.beginPath(); g.arc(ax, ay, ar, 0, 7); g.fillStyle = lin(0, 26, 0, 67, [[0, '#5b86e6'], [0.3, '#7c98ec'], [0.62, '#98a6ee'], [0.88, 'rgba(152,166,238,0)'], [1, 'rgba(152,166,238,0)']]); g.fill();
  // Onderste helft van de S, loopt links over in de achtergrond
  g.beginPath(); joint(true); g.arc(bx, by, br, -Math.PI * 0.27, Math.PI * 1.1); g.bezierCurveTo(8, 84.6, 4, 81, 0, 77.6); g.lineTo(0, 52);
  g.bezierCurveTo(6, 54, 12, 56, ax + ar * Math.cos(Math.PI * 0.78), ay + ar * Math.sin(Math.PI * 0.78)); g.fillStyle = lin(0, 50, 0, 121, [[0, 'rgba(116,155,247,0)'], [0.06, 'rgba(116,155,247,.12)'], [0.26, '#739af6'], [0.62, '#6c93f4'], [1, '#5a82ea']]); g.fill();
  glow(bx, by + 15, 15, 'rgba(150,170,214,.55)');
  g.lineWidth = 0.22; g.strokeStyle = 'rgba(255,255,255,.55)';
  g.strokeStyle = lin(ax + 6, 0, ax + 20, 0, [[0, 'rgba(255,255,255,.55)'], [1, 'rgba(255,255,255,.12)']]); g.beginPath(); g.arc(ax, ay, ar, Math.PI * 0.78, Math.PI * 1.95); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.5)';
  g.beginPath(); joint(true); g.arc(bx, by, br, -Math.PI * 0.27, Math.PI * 0.86); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.moveTo(W, 57.4); g.bezierCurveTo(64, 53.4, 58, 51, 55, 49.8); g.moveTo(0, 77.6); g.bezierCurveTo(4, 81, 8, 84.6, 20, 88.6); g.stroke();
  g.beginPath(); g.arc(35.25, 73.6, 71.2, 0, 7); g.stroke();
  g.fillStyle = 'rgba(22,34,78,.86)'; g.translate(1.5, 1.5); clockAt(g, W - 3, 12.6, 20.6, 8.2);
}

/** De glazen bol op paars en blauw waarmee de A57 uit de doos komt. Getekend in mm. */
function a57Wall(g, W, H, clockAt) {
  g.scale(12, 12); g.translate(-1.5, -1.5);
  const lin = (y0, y1, st) => { const q = g.createLinearGradient(0, y0, 0, y1); st.forEach(([o, col]) => q.addColorStop(o, col)); return q; };
  const glow = (x, y, rad, col, sx = 1) => { g.save(); g.translate(x, y); g.scale(sx, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, rad); q.addColorStop(0, col); q.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); g.fillStyle = q; g.fillRect(-W * 2, -H, W * 4, H * 2); g.restore(); };
  g.fillStyle = lin(0, H, [[0, '#c79cf6'], [0.1, '#b79ff8'], [0.22, '#9ba9fb'], [0.36, '#8fb2fc'], [0.5, '#a3cbfd'], [0.66, '#a9d2fd'], [0.82, '#97bdfd'], [1, '#86aefb']]); g.fillRect(0, 0, W, H);
  glow(0, 66, 34, 'rgba(178,216,255,.9)', 0.8); glow(W, 66, 34, 'rgba(178,216,255,.9)', 0.8); glow(W / 2, 100, 52, 'rgba(196,232,255,.85)'); glow(W / 2, 148, 34, 'rgba(134,170,250,.8)', 1.5);
  const [x, y, rad] = [W / 2, 100.5, 33.2];
  g.save(); g.beginPath(); g.arc(x, y, rad, 0, 7); g.clip();
  g.fillStyle = lin(y - rad, y + rad, [[0, '#eef5fe'], [0.1, '#c4defc'], [0.26, '#7fb8fd'], [0.44, '#5ea6fe'], [0.58, '#6ea2fb'], [0.7, '#9a93f7'], [0.82, '#bd86f8'], [0.93, '#b58cf6'], [1, '#c39cf6']]); g.fillRect(0, 0, W, H);
  // Zijkanten lossen op in de gloed, onderin een roze lichtvlek
  for (const s of [-1, 1]) glow(x + s * rad, y - 3, 19, 'rgba(184,220,255,.95)', 0.7);
  glow(x, y + 17, 17, 'rgba(206,132,250,.75)', 1.6);
  g.restore();
  g.lineWidth = 0.3; g.strokeStyle = lin(y - rad, y + rad, [[0, 'rgba(255,255,255,.95)'], [0.3, 'rgba(255,255,255,0)'], [0.86, 'rgba(255,220,250,0)'], [1, 'rgba(255,214,246,.9)']]); g.beginPath(); g.arc(x, y, rad, 0, 7); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.96)'; g.translate(1.5, 1.5); clockAt(g, W - 3, 17, 34, 15);
}

function screenTexture(ph, color) {
  const [W, H] = ph.size;
  const k = 9;
  const clockAt = (g, w, date, time, size) => {
    const now = new Date();
    g.textAlign = 'center';
    g.font = `500 ${w * 0.05}px "Geist Variable", sans-serif`; g.fillText(now.toLocaleDateString(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' }), w / 2, date);
    g.font = `600 ${size}px "Geist Variable", sans-serif`; g.fillText(now.toLocaleTimeString(LOCALE, { hour: '2-digit', minute: '2-digit' }), w / 2, time);
  };
  if (ph.wall === 's25') return canvasTexture(Math.round((W - 3) * 12), Math.round((H - 3) * 12), (g) => s25Wall(g, W, H, clockAt));
  if (ph.wall === 's25u') return canvasTexture(Math.round((W - 3) * 12), Math.round((H - 3) * 12), (g, w) => {
    g.save(); g.scale(12, 12); g.translate(-1.5, -1.5); s25UltraWall(g, W, H, color.wall); g.restore();
    g.fillStyle = 'rgba(255,255,255,.95)'; clockAt(g, w, 13.4 * 12, 24.4 * 12, 9.4 * 12);
  });
  if (ph.wall === 's26') return canvasTexture(Math.round((W - 3) * 12), Math.round((H - 3) * 12), (g, w, h) => {
    g.save(); g.scale(12, 12); g.translate(-1.5, -1.5); s26Wall(g, W, H, color.wall); g.restore();
    g.fillStyle = /white|mint|pink|blue/.test(color.wall) ? 'rgba(20,34,58,.84)' : 'rgba(255,255,255,.95)'; clockAt(g, w, 21 * 12, 36 * 12, 15 * 12);
  });
  if (samsungWall[ph.wall]) return canvasTexture(Math.round((W - 3) * 12), Math.round((H - 3) * 12), (g, w) => {
    g.save(); g.scale(12, 12); g.translate(-1.5, -1.5); samsungWall[ph.wall](g, W, H, ph.bezel, color.wall); g.restore();
    g.fillStyle = darkClockSamsung(ph.wall, color.wall) ? 'rgba(24,28,44,.82)' : 'rgba(255,255,255,.95)'; clockAt(g, w, 17 * 12, 29 * 12, 11.5 * 12);
  });
  if (ph.wall === 'pixel10' || ph.wall === 'pixel9') return canvasTexture(Math.round((W - 3) * 12), Math.round((H - 3) * 12), (g, w) => {
    g.save(); g.scale(12, 12); g.translate(-1.5, -1.5); (ph.wall === 'pixel9' ? pixel9Wall : pixel10Wall)(g, W, H, color.wall); g.restore();
    // Uren boven minuten, zoals de klok van Google
    const now = new Date(), two = (n) => String(n).padStart(2, '0'); g.fillStyle = (ph.wall === 'pixel9' ? darkClock9 : darkClock)(color.wall) ? 'rgba(24,38,34,.82)' : 'rgba(255,255,255,.93)'; g.textAlign = 'center';
    g.font = `500 ${3.5 * 12}px "Geist Variable", sans-serif`; g.fillText(now.toLocaleDateString(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' }), w / 2, 22 * 12);
    g.font = `300 ${25 * 12}px "Geist Variable", sans-serif`; g.fillText(two(now.getHours()), w / 2, 48 * 12); g.fillText(two(now.getMinutes()), w / 2, 69.5 * 12);
  });
  if (ph.wall === 'iphone') return canvasTexture(Math.round((W - 3) * 12), Math.round((H - 3) * 12), (g, w) => {
    g.save(); g.translate(-18, -18); iphoneWall(g, W * 12, H * 12, ph.design, color.paper); g.restore();
    // Klok van het vergrendelscherm, onder de Dynamic Island
    const now = new Date(), top = ph.design === 'duo' ? 0.62 : 1; g.textAlign = 'center'; g.fillStyle = darkClockApple(ph.design, color.paper) ? 'rgba(24,28,40,.8)' : 'rgba(255,255,255,.94)';
    g.font = `600 ${3.7 * 12}px "Geist Variable", sans-serif`; g.fillText(now.toLocaleDateString(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' }), w / 2, 20.5 * 12 * top);
    g.font = `600 ${16.5 * 12}px "Geist Variable", sans-serif`; g.fillText(now.toLocaleTimeString(LOCALE, { hour: '2-digit', minute: '2-digit' }), w / 2, 36 * 12 * (top === 1 ? 1 : 0.8));
  });
  if (ph.view) { // OnePlus, Xiaomi, Nothing en Fairphone: precies zo groot als het beeld zelf
    const w = ph.view.x1 - ph.view.x0, h = ph.view.y1 - ph.view.y0;
    return canvasTexture(Math.round(w * 12), Math.round(h * 12), (g) => { g.scale(12, 12); const [ink, shadow] = otherWall(g, w, h, color.wall); if (shadow) { g.shadowColor = shadow; g.shadowBlur = 14; } g.fillStyle = ink; clockAt(g, w, 17.4, 29.4, 11.6); });
  }
  if (ph.wall === 'z') { // buitenscherm van de Galaxy Z: precies zo groot als het beeld zelf
    const w = ph.cover.x1 - ph.cover.x0, h = ph.cover.y1 - ph.cover.y0;
    return canvasTexture(Math.round(w * 12), Math.round(h * 12), (g) => {
      g.scale(12, 12); zWall(g, w, h, ph.series, color.wall, 'cover', ph.fold.tall); if (ph.fold.tall) return; // bij de Flip staan de camera's in beeld
      g.fillStyle = darkClockZ(ph.series, color.wall) ? 'rgba(24,28,44,.82)' : 'rgba(255,255,255,.95)'; clockAt(g, w, 18.5, 31.5, 12.5);
    });
  }
  if (ph.wall === 'a57') return canvasTexture(Math.round((W - 3) * 12), Math.round((H - 3) * 12), (g) => a57Wall(g, W, H, clockAt));
  return canvasTexture(Math.round((W - 3) * k), Math.round((H - 3) * k), (g, w, h) => {
    const tint = new THREE.Color(color.back), hsl = {}; tint.getHSL(hsl);
    const hue = hsl.s < 0.06 ? 0.55 : hsl.h, s = hsl.s < 0.06 ? 0.3 : Math.max(0.35, Math.min(0.7, hsl.s + 0.15));
    const col = (dh, sat, l) => `hsl(${((hue + dh + 1) % 1) * 360} ${sat * 100}% ${l * 100}%)`;
    const bg = g.createLinearGradient(0, 0, w * 0.4, h);
    bg.addColorStop(0, col(0.03, s, 0.2)); bg.addColorStop(1, col(-0.05, s, 0.42));
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    // Grote gelaagde bogen als achtergrond
    [[0.62, 0.52], [0.74, 0.62], [0.86, 0.73], [1, 0.84]].forEach(([y, l], i) => {
      const q = g.createLinearGradient(0, h * (y - 0.2), w, h * y);
      q.addColorStop(0, col(i * 0.022, s, l)); q.addColorStop(1, col(-0.05 + i * 0.02, s, l - 0.16));
      g.fillStyle = q; g.beginPath(); g.moveTo(0, h * (y - 0.05));
      g.bezierCurveTo(w * 0.3, h * (y - 0.24), w * 0.62, h * (y + 0.05), w, h * (y - 0.15));
      g.lineTo(w, h); g.lineTo(0, h); g.fill();
    });
    g.fillStyle = 'rgba(255,255,255,.95)'; clockAt(g, w, h * 0.135, h * 0.235, w * 0.25);
    g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.roundRect(w * 0.32, h - 24, w * 0.36, 9, 5); g.fill();
  });
}

/* ---------- Logo's ---------- */

const iconCache = {};
/** De G op de Pixel 10-serie, nagemeten: dikker dan het gewone beeldmerk. Eén breed, midden op 0,0. */
function thickG() {
  if (iconCache.G) return iconCache.G;
  const s = new THREE.Shape(), k = 1 / 14.2, [R, r] = [7.22, 4.33], out = 0.838, inn = 0.876; // hoeken van de schuine snede
  s.absarc(0, 0, R, out, Math.PI * 2 + Math.asin(1.4 / R), false); s.lineTo(-0.02, 1.4); s.lineTo(-0.02, -1.4); s.lineTo(Math.sqrt(r * r - 1.96), -1.4);
  s.absarc(0, 0, r, Math.PI * 2 - Math.asin(1.4 / r), inn, true); s.closePath();
  const g = new THREE.ShapeGeometry(s, 40), p = g.attributes.position, uv = g.attributes.uv; g.scale(k, k, 1);
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) * 0.96 + 0.5, p.getY(i) * 0.96 + 0.5);
  return (iconCache.G = g);
}
/** Het woordmerk van Oppo, 1000 bij 272 punten: vier gelijke ronde letters, de twee p's met een staart. */
function drawOppo(g) {
  g.strokeStyle = '#fff'; g.lineWidth = 34; g.lineCap = 'butt';
  for (let i = 0; i < 4; i++) {
    const x = i * 260 + 17; g.beginPath(); g.roundRect(x, 17, 186, 162, i === 1 || i === 2 ? [30, 78, 78, 78] : 80); g.stroke();
    if (i === 1 || i === 2) { g.beginPath(); g.moveTo(x, 40); g.lineTo(x, 270); g.stroke(); }
  }
}
function logoMesh(logo, mat, color) {
  if (logo.own) {
    if (Array.isArray(color.logo)) { // gepolijst metaal: licht linksboven, donker rechtsonder
      const [hi, lo] = color.logo;
      mat.map = canvasTexture(256, 256, (g, s) => { const q = g.createConicGradient(-0.75, s / 2, s / 2); for (const [o, c] of [[0, lo], [0.4, lo], [0.52, lo], [0.585, hi], [0.8, hi], [0.99, hi], [1, lo]]) q.addColorStop(o, c); g.fillStyle = q; g.fillRect(0, 0, s, s); g.fillStyle = lo; g.fillRect(s * 0.49, s * 0.4, s, s * 0.3); });
    }
    const m = new THREE.Mesh(thickG(), mat); m.scale.set(logo.w, logo.w, 1); m.userData.keepGeo = true; return m;
  }
  if (logo.text || logo.word) { // een woord in de letter van de app, of 'oppo' in zijn eigen ronde letters
    const [cw, ch] = logo.word ? [1000, 272] : [512, 96];
    const tex = canvasTexture(cw, ch, (g, w, h) => { if (logo.word) return drawOppo(g); g.fillStyle = '#fff'; g.font = '600 74px "Geist Variable", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(logo.text, w / 2, h / 2, w - 10); });
    const m = mat.clone(); m.alphaMap = null; m.map = tex; m.transparent = true; m.userData = { ...mat.userData, seeThrough: true }; m.onBeforeCompile = mat.onBeforeCompile; m.customProgramCacheKey = mat.customProgramCacheKey;
    return new THREE.Mesh(new THREE.PlaneGeometry(logo.w, (logo.w * ch) / cw), m);
  }
  if (!iconCache[logo.icon]) {
    const { path } = ICONS[logo.icon];
    const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${path}"/></svg>`);
    const geo = new THREE.ShapeGeometry(data.paths.flatMap((q) => SVGLoader.createShapes(q)), 16);
    geo.computeBoundingBox();
    const b = geo.boundingBox;
    geo.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, 0);
    const k = 1 / (b.max.x - b.min.x);
    geo.scale(k, -k, 1); // SVG telt naar beneden; spiegelen keert de vlakken om
    const ix = geo.index.array;
    for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]];
    geo.computeVertexNormals();
    iconCache[logo.icon] = geo;
  }
  const mesh = new THREE.Mesh(iconCache[logo.icon], mat);
  mesh.scale.set(logo.w, logo.w, 1);
  mesh.userData.keepGeo = true;
  return mesh;
}

/* ---------- Camerabalk van de Pixel 10-serie ---------- */

/** Zwart glas met de lenzen eronder, getekend in mm. */
function paneTexture(q) {
  const w = q.x1 - q.x0, h = q.y1 - q.y0, k = 24;
  return canvasTexture(Math.round(w * k), Math.round(h * k), (g) => {
    g.scale(k, k); g.fillStyle = '#060607'; g.fillRect(0, 0, w, h); g.translate(-q.x0, -q.y0);
    const round = (x, y, r, fill) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = fill; g.fill(); };
    const line = (x, y, r, col, lw) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.strokeStyle = col; g.lineWidth = lw; g.stroke(); };
    const wall = (x, y, r) => { const s = g.createLinearGradient(x - r * 0.7, y + r * 0.7, x + r * 0.7, y - r * 0.7); s.addColorStop(0, '#2b2c2f'); s.addColorStop(0.45, '#141517'); s.addColorStop(1, '#0a0a0b'); return s; };
    const coat = (x, y, r) => { const s = g.createLinearGradient(x - r * 0.7, y + r, x + r * 0.7, y - r); s.addColorStop(0, '#16315e'); s.addColorStop(0.3, '#23246e'); s.addColorStop(0.62, '#1c1236'); s.addColorStop(0.86, '#4b2a72'); s.addColorStop(1, '#7d56a4'); return s; };
    const shine = (x, y, r) => { g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); const s = g.createRadialGradient(x + r * 0.1, y - r * 0.2, 0, x + r * 0.1, y - r * 0.2, r * 0.42); s.addColorStop(0, 'rgba(92,104,255,.95)'); s.addColorStop(0.3, 'rgba(70,64,210,.5)'); s.addColorStop(1, 'rgba(60,50,190,0)'); g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2); round(x - r * 0.3, y + r * 0.36, r * 0.13, 'rgba(96,150,255,.5)'); g.restore(); };
    for (const [kind, x, y, r, p] of q.eyes) {
      if (kind === 'spot') { g.fillStyle = '#232427'; g.fillRect(x - r, y - r, r * 2, r * 2); g.fillStyle = '#35373b'; g.fillRect(x - r * 0.4, y - r * 0.4, r * 0.8, r * 0.8); continue; }
      if (kind === 'peri' || kind === 'tele') { // periscoop: een rechthoekig venster
        const box = (a, b, c, fill, stroke) => { g.beginPath(); g.roundRect(x - a, y - b, a * 2, b * 2, c); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = 0.14; g.stroke(); } };
        box(r + 0.1, r * 1.36, 1.15, '#0c0c0e', 'rgba(255,255,255,.1)'); box(r - 0.45, r * 1.36 - 0.55, 0.9, wall(x, y, r)); box(r - 0.7, r * 1.36 - 0.8, 0.8, '#08080a');
        if (kind === 'peri') { box(p * 0.76, p, 0.62, coat(x, y, p)); g.save(); g.beginPath(); g.roundRect(x - p * 0.76, y - p, p * 1.52, p * 2, 0.62); g.clip(); round(x + p * 0.4, y - p * 0.62, p * 0.42, 'rgba(150,98,214,.4)'); g.restore(); }
        else { round(x, y, p, coat(x, y, p)); shine(x, y, p); }
        continue;
      }
      round(x, y, r + 0.35, '#0b0b0d'); round(x, y, r, wall(x, y, r)); line(x, y, r, 'rgba(255,255,255,.09)', 0.12);
      for (let i = r - 0.4; i > p + 0.35; i -= 0.34) line(x, y, i, 'rgba(255,255,255,.035)', 0.1);
      round(x, y, p + 0.28, '#030304'); round(x, y, p, coat(x, y, p)); shine(x, y, p); line(x, y, p, 'rgba(150,140,220,.22)', 0.09);
    }
    // Lichte baan over het glas
    const s = g.createLinearGradient(q.x0, q.y0, q.x0 + w * 0.5, q.y1); s.addColorStop(0, 'rgba(255,255,255,.035)'); s.addColorStop(0.5, 'rgba(255,255,255,.012)'); s.addColorStop(0.52, 'rgba(255,255,255,0)'); g.fillStyle = s; g.fillRect(q.x0, q.y0, w, h);
  });
}

function buildVisor({ body, panes }, { add, base, M, outside }) {
  let z = base;
  if (body?.band) { // metalen band over de hele breedte, die aan de zijkanten in het frame overgaat; hol, zodat hij niet door het binnenwerk loopt
    const W = body.x1 - body.x0, h = body.y1 - body.y0, up = body.up, y = (body.y0 + body.y1) / 2, r = 3, side = 0.06, low = -2.2;
    const s = new THREE.Shape(), leg = W / 2 - 1.2; s.moveTo(-W / 2 - side, low); s.lineTo(-leg, low); s.lineTo(-leg, -0.05); s.lineTo(leg, -0.05); s.lineTo(leg, low); s.lineTo(W / 2 + side, low); s.lineTo(W / 2 + side, up - r); s.absarc(W / 2 + side - r, up - r, r, 0, Math.PI / 2, false); s.lineTo(-W / 2 - side + r, up); s.absarc(-W / 2 - side + r, up - r, r, Math.PI / 2, Math.PI, false); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: h - 0.3, bevelEnabled: true, bevelThickness: 0.15, bevelSize: 0.15, bevelOffset: -0.15, bevelSegments: 2, curveSegments: 20 });
    g.translate(0, 0, -(h - 0.3) / 2).rotateX(Math.PI / 2); add(g, M.frame, W / 2 + body.x0, y, base);
    const top = new THREE.PlaneGeometry(W - r * 2, h - 0.4); add(top, M.bar, W / 2 + body.x0, y, base + up + 0.006);
    z = base + up;
  } else if (body) {
    const w = body.x1 - body.x0, h = body.y1 - body.y0, x = (body.x0 + body.x1) / 2, y = (body.y0 + body.y1) / 2, o = oval(w, h, body.rx, body.ry), up = body.up, s = 0.5;
    // Schaduw die de balk op het glas werpt
    const pad = 7, k = 8, map = canvasTexture((w + pad * 2) * k, (h + pad * 2) * k, (g) => { g.scale(k, k); g.shadowColor = 'rgba(4,8,24,.62)'; g.shadowBlur = 3.2 * k; g.shadowOffsetY = 1.5 * k; g.fillStyle = '#000'; g.beginPath(); g.roundRect(pad, pad, w, h, Math.min(body.rx, h / 2)); g.fill(); g.globalCompositeOperation = 'destination-out'; g.shadowColor = 'transparent'; g.beginPath(); g.roundRect(pad + 0.6, pad + 0.6, w - 1.2, h - 1.2, Math.min(body.rx, h / 2)); g.fill(); });
    const sh = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 }); sh.userData.seeThrough = true;
    add(new THREE.PlaneGeometry(w + pad * 2, h + pad * 2), sh, x, y, base + 0.03).renderOrder = 1;
    add(sweep(o, [[[0, 0], [0, up - s]], arc(0, up - s, s, up, 6)]), M.frame, x, y, base);
    add(sweep(o, [], { cap: [s, up], w, h }), M.bar, x, y, base);
    z = base + up;
  }
  for (const q of panes) {
    const w = q.x1 - q.x0, h = q.y1 - q.y0, x = (q.x0 + q.x1) / 2, y = (q.y0 + q.y1) / 2, o = oval(w, h, Math.min(q.rx, w / 2));
    if (body) add(sweep(oval(w + 0.36, h + 0.36, q.rx + 0.18), [[[0, 0.012], [0.4, 0.012]]]), q.shine ? M.chamfer : M.seam, x, y, z);
    const mat = outside({ map: paneTexture(q), metalness: 0, roughness: 0.3, specularIntensity: 0.3, clearcoat: 0.22, clearcoatRoughness: 0.03 }, 0.8, true);
    add(sweep(o, [[[0, 0], [0.12, 0.05]]], { cap: [0.12, 0.05], w, h }), mat, x, y, z);
  }
}

/** Vlak met afgeronde hoeken uit punten [x, y, straal]. */
function softShape(pts) {
  const s = new THREE.Shape(), n = pts.length;
  pts.forEach(([x, y, r = 0], i) => {
    const [a, b] = [pts[(i + n - 1) % n], pts[(i + 1) % n]], to = (q) => { const l = Math.hypot(q[0] - x, q[1] - y); return [(q[0] - x) / l, (q[1] - y) / l]; };
    const u = to(a), v = to(b), half = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))) / 2, d = r / Math.tan(half), m = to([x + u[0] + v[0], y + u[1] + v[1]]), k = r / Math.sin(half), cx = x + m[0] * k, cy = y + m[1] * k;
    const p = [x + u[0] * d, y + u[1] * d], q = [x + v[0] * d, y + v[1] * d]; if (i) s.lineTo(...p); else s.moveTo(...p); if (!r) return;
    let t0 = Math.atan2(p[1] - cy, p[0] - cx), t1 = Math.atan2(q[1] - cy, q[0] - cx); if (t1 - t0 > Math.PI) t1 -= Math.PI * 2; if (t0 - t1 > Math.PI) t1 += Math.PI * 2;
    for (let j = 1; j <= 14; j++) { const t = t0 + ((t1 - t0) * j) / 14; s.lineTo(cx + r * Math.cos(t), cy + r * Math.sin(t)); }
  });
  s.closePath(); return s;
}

/** Zachte zwarte rand rond een vouwscherm, met in het midden de losse stukjes die over het scharnier vallen. */
function skinTexture(w, h, { border, screen, tall }) {
  const k = 8; return canvasTexture(Math.round((tall ? h : w) * k), Math.round((tall ? w : h) * k), (g) => {
    g.scale(k, k); if (tall) g.transform(0, 1, 1, 0, 0, 0); g.fillStyle = '#0b0c0d'; g.fillRect(0, 0, w, h);
    const box = (d, r, fill) => { g.beginPath(); g.roundRect(d, d, w - d * 2, h - d * 2, r); g.fillStyle = fill; g.fill(); };
    box(0.35, screen + border - 0.5, '#2a2b2e'); box(border - 1.05, screen + 0.8, '#0a0a0b');
    for (const y of [0, h - border + 0.35]) {
      const q = g.createLinearGradient(w / 2 - 4, 0, w / 2 + 4, 0); q.addColorStop(0, '#26282a'); q.addColorStop(0.4, '#1f2022'); q.addColorStop(0.5, '#0d0e0f'); q.addColorStop(0.6, '#1f2022'); q.addColorStop(1, '#26282a'); g.fillStyle = q; g.fillRect(w / 2 - 4, y, 8, border - 1.3);
      g.fillStyle = '#060607'; for (const s of [-1, 1]) { g.fillRect(w / 2 + s * 4 - 0.07, y, 0.14, border - 1.2); g.fillRect(w / 2 + s * 4.45 - 0.45, y ? h - 0.8 : 0, 0.9, 0.8); }
    }
  });
}

/* ---------- De telefoon ---------- */

export function buildPhone(ph, color, shared) {
  const [W, H, T] = ph.size;
  const T2 = T / 2, B = T2; // B = vlak van de achterkant
  const tex = textures();
  const root = new THREE.Group(), shell = new THREE.Group(), exterior = new THREE.Group(), internals = new THREE.Group();
  root.add(shell, exterior, internals);
  // Een toestel dat open kan klappen bestaat uit twee platen: alles met z < 0 zit dan in de plaat die draait
  const flap = ph.fold?.open ? new THREE.Group() : null, tall = !!ph.fold?.tall, low = flap ?? shell, zone = (z) => (z < 0 ? low : shell);
  const X = (x) => x - W / 2, Y = (y) => H / 2 - y;

  const outside = (params, amount = 1, physical = false) => {
    const m = new (physical ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)(params);
    m.userData.outside = true;
    return heatable(m, shared, amount);
  };
  const inside = (params, amount = 1) => heatable(new THREE.MeshStandardMaterial(params), shared, amount);
  const add = (group, geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); group.add(m); return m; };

  const dark = lum(color.back) < 0.12;
  const gloss = ph.finish === 'gloss', satin = ph.finish === 'satin'; // satin: fluweelmat glas, zonder glimlaag
  /** De kleuren van de iPhones zijn afgelezen onder studiolicht; dit haalt het verschil met het licht in de app eruit. */
  const studio = (x, f = 1.45) => { const q = V(x); return q.setRGB(q.r * f + 0.007, q.g * f + 0.007, q.b * f + 0.007); };
  const metal = ph.apple && ph.unibody ? { metalness: 0.42, roughness: 0.5 } : ph.plastic ? { metalness: 0.08, roughness: 0.5 } : { metalness: satin ? 0.7 : 0.92, roughness: ph.polish ? 0.13 : satin ? 0.5 : 0.34 };
  const M = {
    frame: outside({ color: ph.apple ? studio(color.frame, ph.unibody ? 1.45 : 1.2) : color.frame, ...metal }),
    back: ph.apple && ph.unibody ? outside({ color: studio(color.back), map: tex.sheen, ...metal }) : color.glow ? outside({ color: new THREE.Color(1.17, 1.17, 1.17), map: glowTexture(color.glow, color.art, W, H, ph.deck && { ...color, tones: color.tones && Object.fromEntries(Object.entries(color.tones).map(([k, v]) => [k, Array.isArray(v) ? v.map(untone) : /^#/.test(v) ? untone(v) : v])) }), metalness: 0.05, roughness: gloss ? 0.3 : satin ? 0.66 : 0.5, clearcoat: gloss ? 0.8 : satin ? 0 : 0.2, clearcoatRoughness: gloss ? 0.05 : 0.5 }, 1, true) : outside({ color: ph.apple ? studio(color.back) : color.top ?? color.back, map: color.top && !ph.visor ? tex.sheenDeep : tex.sheen, metalness: ph.unibody ? 0.75 : 0.05, roughness: gloss ? 0.24 : ph.unibody ? 0.42 : 0.46, clearcoat: gloss ? 1 : 0.25, clearcoatRoughness: gloss ? 0.04 : 0.45 }, 1, true),
    island: outside({ color: ph.wall === 's26' || ph.wall === 'z' ? color.top ?? color.back : color.back, metalness: ph.unibody ? 0.75 : 0.05, roughness: gloss ? 0.24 : 0.42, clearcoat: gloss ? 1 : 0.25, clearcoatRoughness: 0.3 }, 1, true),
    islandGloss: outside({ color: color.back, metalness: 0.05, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.03 }, 1, true),
    glass: outside({ color: '#07080a', metalness: 0.1, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.02 }, 0.85, true),
    bar: outside({ color: color.bar ?? color.frame, metalness: 0.35, roughness: 0.5 }, 0.9),
    chamfer: outside({ color: V(color.bar ?? color.frame).lerp(V('#ffffff'), 0.45), metalness: 0.9, roughness: 0.2 }, 0.6),
    antenna: outside(color.band ? { color: studio(color.band), metalness: 0.12, roughness: 0.5 } : { color: V(color.frame).multiplyScalar(ph.antennas ? (dark ? 1.15 : 0.82) : dark ? 1.7 : 0.72), metalness: ph.antennas ? 0.45 : 0.1, roughness: 0.55 }),
    seam: outside({ color: V(color.back).multiplyScalar(0.22), metalness: 0.2, roughness: 0.6 }, 0.5),
    lensSide: outside({ color: color.frame, metalness: 1, roughness: 0.16 }, 0.8),
    lensTop: outside({ color: ph.soft ? '#b7b5b3' : '#b4b5ba', map: tex.lathe, metalness: 0.72, roughness: 0.3 }, 0.5),
    rim: outside({ color: '#8d8c93', metalness: 0.62, roughness: 0.34 }, 0.5),
    ring: outside({ color: color.ring ?? '#8d8c93', metalness: 0.8, roughness: 0.24 }, 0.6),
    rimTint: outside({ color: V(color.back).multiplyScalar(dark ? 1.5 : 0.8), metalness: 0.5, roughness: 0.3 }, 0.7),
    lensGap: outside({ color: '#08090b', metalness: 0.2, roughness: 0.6 }, 0.5),
    logo: ph.apple ? outside({ color: studio(color.logo), metalness: 0.3, roughness: 0.24, clearcoat: 0.8, clearcoatRoughness: 0.06 }, 0.8, true) : ph.logo?.own ? (Array.isArray(color.logo) ? outside({ color: '#ffffff', metalness: 0.25, roughness: 0.22 }, 0.8) : outside({ color: color.logo, metalness: 0.1, roughness: 0.3, clearcoat: ph.finish === 'gloss' ? 0.6 : 0, clearcoatRoughness: 0.05 }, 0.8, true)) : ph.logo?.quiet ? outside({ color: color.top ? V(color.top).multiplyScalar(0.17) : V(color.back).multiplyScalar(0.46), metalness: 0.25, roughness: 0.34 }, 0.8) : ph.logo?.tint ? outside({ color: V(color.back).multiplyScalar(dark ? 1.7 : ph.logo.tint), metalness: 0.1, roughness: 0.3 }, 0.8) : color.mark ? outside({ color: color.mark, metalness: 0.1, roughness: 0.4 }, 0.8) : ph.logo?.mirror ? outside({ color: V(color.back).multiplyScalar(dark ? 0.9 : 0.66), metalness: 1, roughness: 0.14 }, 0.8) : outside({ color: dark ? V(color.back).lerp(V('#ffffff'), 0.42) : V(color.back).multiplyScalar(0.42), metalness: 0.65, roughness: 0.25 }, 0.8),
    black: outside({ color: '#0b0c0e', metalness: 0.2, roughness: 0.45 }, 0.7),
    soot: outside({ color: '#212427', metalness: 0.1, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.25 }, 0.85, true),
    optic: (map) => new THREE.MeshPhysicalMaterial({ map, roughness: 0.3, specularIntensity: 0.3, clearcoat: 0.32, clearcoatRoughness: 0.02 }), // ontspiegeld
    lensRing: new THREE.MeshStandardMaterial({ color: color.frame, metalness: 1, roughness: 0.2 }),
    lensBlack: new THREE.MeshStandardMaterial({ color: '#4a4c52', metalness: 1, roughness: 0.22 }),
    lens: new THREE.MeshPhysicalMaterial({ map: tex.lensTex, roughness: 0.22, metalness: 0, specularIntensity: 0.3, clearcoat: 0.32, clearcoatRoughness: 0.01 }),
    lampWhite: new THREE.MeshStandardMaterial({ map: tex.lampWhite, roughness: 0.35, emissive: '#ffffff', emissiveIntensity: 0.1 }),
    lamp: new THREE.MeshStandardMaterial({ map: tex.lamp, roughness: 0.4, emissive: '#fff1c8', emissiveIntensity: 0.12 }),
  };

  /* Frame */
  const F = ph.fold, G = F?.glass, shift = (list, dx, dy = 0) => list.map((q) => ({ ...q, x: q.x + dx, y: q.y + dy }));
  const body = F ? [F.x1 ?? W, F.y1 ?? H] : null, pane = (G) => shift(outline(G.x1 - G.x0, G.y1 - G.y0, G.r, 2.2, 22), (G.x0 + G.x1 - W) / 2, (H - G.y0 - G.y1) / 2);
  const flip = (list) => list.map((q) => (tall ? { x: q.x, y: -q.y, nx: q.nx, ny: -q.ny } : { x: -q.x, y: q.y, nx: -q.nx, ny: q.ny })).reverse(); // de draaiende plaat, gezien zoals hij open ligt
  const pts = F ? shift(outline(...body, F.r, ph.n, 22), (body[0] - W) / 2, (H - body[1]) / 2) : outline(W, H, ph.r, ph.n, 22);
  const gpts = F ? pane(G) : pts, gpts2 = F?.glass2 ? pane(F.glass2) : gpts; // rand van het glas, per plaat
  const eF = Math.min(ph.edge, T2 - 0.6), e = Math.min(ph.edgeB ?? ph.edge, T2 - 0.6), lip = 0.35;
  const cut = F ? F.gap / 2 : 0, nib = 0.32;
  const profile = (o = 0) => [
    arc(eF, -T2, 0, -T2 + eF, 7).map((_, i, a) => { const t = (i / (a.length - 1)) * (Math.PI / 2); return [eF * (1 - Math.sin(t)) - o, -T2 + eF * (1 - Math.cos(t))]; }),
    ...(F ? [[[-o, -T2 + eF], [-o, -cut - nib]], arc(-o, -cut - nib, nib - o, -cut, 4), arc(-o, cut + nib, nib - o, cut, 4).reverse(), [[-o, cut + nib], [-o, T2 - e]]] : [[[-o, -T2 + eF], [-o, T2 - e]]]),
    arc(-o, T2 - e, e - o, T2 + o, 7),
  ];
  const rebate = [[[0, T2], [0.5, T2 - lip]], [[0.5, T2 - lip], [1.4, T2 - lip]], [[1.4, T2 - lip], [1.4, -T2 + 1.6]]]; // sponning waar het glas in valt
  if (flap) low.add(new THREE.Mesh(sweep(pts, profile().slice(0, 3)), M.frame));
  shell.add(new THREE.Mesh(sweep(pts, [
    ...(flap ? profile().slice(3) : ph.wrap ? profile().slice(0, -1) : profile()),
    ...(F ? [] : rebate.map((q) => q.map(([d, z]) => [d === 1.4 ? 1.9 : d + e, z]))),
    ...(ph.front ? [[[1.9, -T2 + 1.6], [1.9, -T2 + lip]], [[1.9, -T2 + lip], [eF + 0.5, -T2 + lip]], [[eF + 0.5, -T2 + lip], [eF, -T2]]] : []), // gaat van voren open: ook daar een sponning
  ]), M.frame));
  if (ph.wrap) shell.add(new THREE.Mesh(sweep(pts, profile().slice(-1)), outside({ color: color.wrapTone, metalness: 0.05, roughness: satin ? 0.62 : 0.42, clearcoat: satin ? 0 : 0.4, clearcoatRoughness: 0.3 }, 1, true))); // het achterglas loopt om de rand heen
  let seam; const spine = [];
  if (F) {
    // Vouwtoestel, dicht: kier tussen de twee platen, vlakke randen rond het glas en de rug van het scharnier
    seam = new THREE.Mesh(sweep(pts, [[[nib, -cut], [1.6, -cut]], [[1.6, -cut], [1.6, cut]], [[1.6, cut], [nib, cut]]]), M.seam); shell.add(seam);
    if (flap) { // elke plaat krijgt zijn eigen sponning, tot aan de kier
      shell.add(new THREE.Mesh(sweep(gpts, [rebate[0], [[0.5, T2 - lip], [0.8, T2 - lip]], [[0.8, T2 - lip], [0.8, cut + 0.1]]]), M.frame));
      low.add(new THREE.Mesh(sweep(gpts2, [[[0.8, -cut - 0.1], [0.8, lip - T2]], [[0.8, lip - T2], [0.5, lip - T2]], [[0.5, lip - T2], [0, -T2]]]), M.frame));
    } else shell.add(new THREE.Mesh(sweep(gpts, rebate), M.frame));
    const loop = (list, d) => list.map((q) => new THREE.Vector2(q.x - q.nx * d, q.y - q.ny * d)), face = (s) => { const f = new THREE.Shape(loop(pts, e - 0.02)); f.holes.push(new THREE.Path(loop(s < 0 ? gpts2 : gpts, 0).reverse())); return f; };
    for (const s of [1, -1]) { const g = new THREE.ShapeGeometry(face(s)); if (s < 0) { g.rotateY(Math.PI); g.scale(-1, 1, 1); g.index.array.reverse(); } g.translate(0, 0, s * T2); zone(s).add(new THREE.Mesh(g, M.frame)); }
    const satin = flap ? outside({ color: M.frame.color, metalness: 0.62, roughness: 0.42 }) : M.frame; // de rug is mat, de platen glimmen
    const Q = { deep: 5.2, thin: 0.9, r: 2.5, ends: 1.3, ...F.spine }, side = [Q.deep, T - Q.thin, Q.r, (tall ? W : H) / 2 - Q.ends, { n: 2.3, soft: Math.min(1, Q.r), seg: 12 }];
    for (const s of [1, -1]) spine.push(tall ? add(shell, slab(side[1], side[0], ...side.slice(2)).rotateY((s * Math.PI) / 2), satin, 0, Q.deep / 2 - H / 2, 0) : add(shell, slab(...side).rotateX((-s * Math.PI) / 2), satin, W / 2 - Q.deep / 2, 0, 0));
    if (Q.logo) { // SAMSUNG, in de rug geslagen
      const l = logoMesh({ icon: 'samsung', w: Q.logo }, outside({ color: V(color.frame).multiplyScalar(lum(color.frame) < 0.1 ? 1.9 : 0.72), metalness: 0.75, roughness: 0.28 }));
      if (tall) { l.rotation.x = Math.PI / 2; l.position.set(0, -Q.deep / 2 - 0.02, 0); } else { l.rotation.set(0, Math.PI / 2, 0); l.rotateZ(-Math.PI / 2); l.position.set(Q.deep / 2 + 0.02, 0, 0); }
      spine[0].add(l);
    }
  }
  if (ph.seam && !F) exterior.add(new THREE.Mesh(sweep(pts, [[[e - 0.04, T2 + 0.012], [e + ph.seam + 0.3, T2 + 0.012]]]), M.seam));

  // Antennelijnen: smalle stroken die het profiel van het frame volgen (maten vanaf de achterkant)
  const ant = ph.antennas ?? { left: [ph.r + 9, H - ph.r - 9], right: [ph.r + 9, H - ph.r - 9], top: [ph.r + 5, W - ph.r - 5], bottom: [ph.r + 5, W - ph.r - 5] };
  const half = ant.half ?? (ph.antennas ? 0.42 : 0.55);
  const mark = (p, q, nx, ny, only) => (flap ? [[low, 0, 3], [shell, 3, 6]].filter((_, i) => only === undefined || only === i) : [[shell, 0, 9]]).forEach(([group, a, b]) => group.add(new THREE.Mesh(sweep([{ x: p[0], y: p[1], nx, ny }, { x: q[0], y: q[1], nx, ny }], profile(0.012).slice(a, b), { from: 0, to: 0.5 }), M.antenna)));
  for (const y of ant.left) mark([-W / 2, Y(y - half)], [-W / 2, Y(y + half)], -1, 0);
  for (const y of ant.right) mark([W / 2, Y(y + half)], [W / 2, Y(y - half)], 1, 0);
  for (const x of ant.top) mark([X(x + half), H / 2], [X(x - half), H / 2], 0, 1, ant.flap ? 1 : undefined);
  for (const x of ant.flap ?? []) mark([X(x + half), H / 2], [X(x - half), H / 2], 0, 1, 0); // onderkant van een Flip: dichtgeklapt ligt die bovenaan
  for (const x of ant.bottom) mark([X(x - half), -H / 2], [X(x + half), -H / 2], 0, -1);

  // Knoppen. In phones.js gezien vanaf de voorkant, dus hier gespiegeld.
  for (const b of ph.buttons) {
    const s = b.side === 'right' ? -1 : 1;
    if (ph.apple) {
      // Cameraknop: glad vlak in een ondiepe kom. Belschakelaar: een schuifje in een sleuf.
      const top = b.side === 'top', dz = b.z ?? 0, w = b.w;
      const put = (len, wide, up, soft, mat, off = 0) => { const g = slab(wide, len, wide / 2, up + 0.3, { soft, seg: 10 }); if (top) add(shell, g.rotateZ(Math.PI / 2).rotateX(-Math.PI / 2), mat, X(b.x), H / 2 - 0.3, dz); else add(shell, g.rotateY((s * Math.PI) / 2), mat, s * (W / 2 - 0.3), Y(b.y * H) + off, dz); };
      if (b.kind === 'camera') { const deep = outside({ color: V(color.frame).multiplyScalar(0.62), metalness: 0.7, roughness: 0.4 }); put(b.len + (top ? 0 : 1.5), w + 1.1, 0.02, 0.01, deep); put(b.len, w, 0.05, 0.02, outside({ color: V(color.frame).multiplyScalar(0.9), metalness: 0.45, roughness: 0.16 })); continue; }
      put(b.len + 0.26, w + 0.26, 0.02, 0.01, M.seam);
      if (b.kind === 'switch') { put(b.len, w, 0.03, 0.01, M.black); put(b.len * 0.62, w - 0.5, 0.45, 0.25, M.frame, b.len * 0.1); continue; }
      put(b.len, w, 0.5, 0.28, M.frame); continue;
    }
    const up = (b.flush ? 0.12 : b.up ?? 0.55) + (ph.keyIsland?.up ?? 0);
    const w = b.w ?? Math.min(2.7, T - 2.6), dz = b.z ?? 0;
    const rim = slab(w + 0.26, b.len + 0.26, w / 2 + 0.13, 0.02, { soft: 0.01, seg: 8 }); rim.rotateY((s * Math.PI) / 2);
    add(shell, rim, M.seam, s * (W / 2 - 0.005), Y(b.y * H), dz);
    if (b.kind === 'slider') { // schuif van OnePlus: een geribbeld knopje in een donkere sleuf
      add(shell, slab(w, b.len, w / 2, 0.03, { soft: 0.01 }).rotateY((s * Math.PI) / 2), M.black, s * (W / 2), Y(b.y * H), dz); add(shell, slab(w - 0.5, b.len * 0.74, (w - 0.5) / 2, 0.8, { soft: 0.3 }).rotateY((s * Math.PI) / 2), M.frame, s * (W / 2 - 0.2), Y(b.y * H) - b.len * 0.1, dz);
      for (let i = 0; i < 6; i++) add(shell, slab(w - 0.9, 0.22, 0.1, 0.05).rotateY((s * Math.PI) / 2), M.seam, s * (W / 2 + 0.57), Y(b.y * H) - b.len * 0.1 + (i - 2.5) * 0.66, dz);
      continue;
    }
    const g = slab(w, b.len, w / 2, up + 0.3, { soft: 0.3, seg: 8 });
    g.rotateY((s * Math.PI) / 2);
    add(shell, g, b.tint ? outside({ color: b.tint, metalness: 0.05, roughness: 0.5 }) : M.frame, s * (W / 2 - 0.3), Y(b.y * H), dz);
    if (ph.keyIsland && b === ph.buttons[0]) {
      // Verhoogd vlak waar de knoppen op liggen, met een schuin oplopend begin en eind
      const { y: ky = H * 0.31, len = 42, w: kw = T - 2.2, up: ku = 0.4 } = ph.keyIsland;
      const k = slab(kw, len, 2.6, ku + 0.35, { soft: 0.7, seg: 8 }); k.rotateY((s * Math.PI) / 2);
      add(shell, k, M.frame, s * (W / 2 - 0.35), Y(ky), 0);
    }
  }

  // Onderkant: usb-c, luidspreker, microfoon, schroeven
  const pz = ph.ports?.z ?? 0; // bij een vouwtoestel zitten de poorten in de achterste helft
  const bottom = (geo, mat, x) => { geo.rotateX(Math.PI / 2); add(shell, geo, mat, x, -H / 2 - 0.02, pz); };
  const usb = (x = 0) => { bottom(ring(4.6, 4.3, 0.05).scale(1, 0.36, 1), M.frame, x); bottom(slab(9, 3, 1.5, 0.06), M.black, x); bottom(slab(6.6, 0.8, 0.4, 0.1), M.frame, x); };
  /** De dop van de S Pen volgt de ronding van de hoek rechtsonder. */
  const penCap = (cx, w) => {
    const run = pts.filter((q) => q.y < 0 && Math.abs(q.x - cx) < w / 2 + 0.01), pos = [], nor = [], idx = [], edge = [];
    const steps = 24, spot = (x) => { let i = 0; while (i < run.length - 2 && run[i + 1].x < x) i++; const p = run[i], q = run[i + 1], t = Math.min(1, Math.max(0, (x - p.x) / (q.x - p.x || 1))); return { x, y: p.y + (q.y - p.y) * t, nx: p.nx + (q.nx - p.nx) * t, ny: p.ny + (q.ny - p.ny) * t }; };
    const x0 = Math.min(...run.map((q) => q.x)), x1 = Math.max(...run.map((q) => q.x)); if (run.length < 3) return;
    run.sort((p, q) => p.x - q.x);
    const build = (grow, lift, mat) => {
      pos.length = nor.length = idx.length = edge.length = 0;
      for (let i = 0; i <= steps; i++) {
        const u = -1 + (2 * i) / steps, p = spot((x0 + x1) / 2 + (u * (x1 - x0)) / 2), hh = (2.15 + grow) * Math.max(0.02, (1 - Math.abs(u) ** 3.2)) ** (1 / 2.4);
        for (let k = 0; k <= 6; k++) { const v = -1 + k / 3, b = lift * (1 - 0.6 * Math.max(Math.abs(u), Math.abs(v)) ** 4); pos.push(p.x + p.nx * b, p.y + p.ny * b, v * hh); nor.push(p.nx, p.ny, v * 0.35); }
      }
      for (let i = 0; i < steps; i++) for (let k = 0; k < 6; k++) { const n = i * 7 + k; idx.push(n, n + 7, n + 1, n + 1, n + 7, n + 8); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array((pos.length / 3) * 2).fill(0), 2)); g.setIndex([...idx]);
      const m = mat.clone(); m.side = THREE.DoubleSide; m.onBeforeCompile = mat.onBeforeCompile; m.customProgramCacheKey = mat.customProgramCacheKey; m.userData = { ...mat.userData }; add(shell, g, m);
    };
    build(0.16, 0.03, M.seam); build(0, 0.2, M.frame);
  };
  /** Poorten van een Galaxy Z: [kant, plaat, soort, van, tot]. Plaat 0 heeft de camera's, plaat 1 draait. */
  for (const [side, plate, kind, a, b = a] of ph.ports?.at ?? []) {
    const z = ((T2 + cut) / 2) * (plate ? -1 : 1), len = b - a, m = (a + b) / 2, to = plate ? low : shell;
    const put = (geo, mat, d = 0) => (side === 'left' || side === 'right')
      ? add(to, geo.rotateZ(Math.PI / 2).rotateY(((side === 'left' ? -1 : 1) * Math.PI) / 2), mat, (side === 'left' ? -1 : 1) * (W / 2 + 0.015), Y(m + d), z)
      : add(to, geo.rotateX(((side === 'top' ? -1 : 1) * Math.PI) / 2), mat, X(m + d), (side === 'top' ? 1 : -1) * (H / 2 + 0.015), z);
    if (kind === 'usb') { put(ring(4.62, 4.3, 0.05).scale(1, 0.36, 1), M.frame); put(slab(9, 3, 1.5, 0.06), M.black); put(slab(6.6, 0.8, 0.4, 0.1), M.frame); }
    if (kind === 'slot') { put(slab(len + 0.3, 1.5, 0.75, 0.03), M.antenna); put(slab(len, 1.2, 0.6, 0.06), M.black); }
    if (kind === 'hole') put(disc(0.5, 0.04), M.black);
    if (kind === 'sim') { put(sweep(outline(len, 2.7, 1.35, 2, 10), [[[0, 0.03], [0.1, 0.03]]]), M.seam); put(disc(0.45, 0.05), M.black, len / 2 - 1.6); }
    if (kind === 'simB') { put(sweep(outline(len, 2.7, 1.35, 2, 10), [[[0, 0.03], [0.1, 0.03]]]), M.seam); put(disc(0.45, 0.05), M.black, 1.6 - len / 2); }
  }
  if (ph.ports?.at) { /* staat hierboven */ } else if (ph.ports) {
    // Nagemeten: [soort, van, tot] in mm vanaf de linkerkant van de achterkant
    /** iPhone: rij gaatjes, vijfpuntsschroeven, Lightning of usb-c. side -1 = onderkant, 1 = bovenkant. */
    const appleHole = (kind, [a, b, n, half], side) => {
      const at = (geo, mat, x, z) => add(zone(z), geo.rotateX((-side * Math.PI) / 2), mat, X(x), side * (H / 2 + 0.02), z);
      if (kind === 'dots') for (let i = 0; i < n; i++) { const x = a + ((b - a) * i) / (n - 1); at(disc(0.84, 0.02), M.antenna, x, half ?? pz); at(disc(0.7, 0.04), M.black, x, half ?? pz); }
      if (kind === 'screw') { const z = n ?? pz; at(disc(0.84, 0.02), M.black, a, z); at(disc(0.66, 0.035), M.lensRing, a, z); at(new THREE.CircleGeometry(0.34, 5).translate(0, 0, 0.05), M.black, a, z); }
      if (kind === 'usb' || kind === 'light') { const z = n ?? pz, [w, h] = kind === 'usb' ? [8.9, 3.1] : [7.8, 2.6]; at(slab(w + 0.5, h + 0.5, h / 2 + 0.25, 0.03, { soft: 0.01, seg: 14 }), M.lensRing, a, z); at(slab(w, h, h / 2, 0.06, { soft: 0.01, seg: 14 }), M.black, a, z); at(slab(w - 2.2, 0.75, 0.3, 0.1), M.antenna, a, z); }
    };
    for (const q of ph.ports.more ?? []) appleHole(q[0], q.slice(1), 1);
    for (const [kind, a, b = a, ...rest] of ph.ports.bottom) {
      const x = X((a + b) / 2), w = b - a;
      if (ph.apple) { appleHole(kind, [a, b, ...rest], -1); continue; }
      if (kind === 'usb') usb(x);
      if (kind === 'slot') { bottom(slab(w + 0.3, 1.6, 0.8, 0.03), M.antenna, x); bottom(slab(w, 1.3, 0.65, 0.06), M.black, x); }
      if (kind === 'hole') bottom(disc(0.5, 0.04), M.black, x);
      if (kind === 'dots') for (let i = 0, n = rest[0]; i < n; i++) bottom(disc(0.72, 0.04), M.black, X(a + (w * i) / (n - 1)));
      if (kind === 'pen') penCap(x, w);
      if (kind === 'simL') { const g = sweep(outline(w, 3, 1.5, 2, 10), [[[0, 0.03], [0.1, 0.03]]]); bottom(g, M.seam, x); bottom(disc(0.48, 0.05), M.black, X(a + 1.5)); }
      if (kind === 'sim') { const g = sweep(outline(w, 3, 1.5, 2, 10), [[[0, 0.03], [0.1, 0.03]]]); bottom(g, M.seam, x); bottom(disc(0.48, 0.05), M.black, X(b - 1.5)); }
    }
    /** Simlade met het gaatje voor de pin, voor de bovenkant (dir 0) of de rechterkant (dir 1). */
    const simTray = (len, put) => { put(sweep(oval(len, 3.1, 1.55, 1.55, 10), [[[0, 0.03], [0.1, 0.03]]]), M.seam, 0); put(disc(0.48, 0.05), M.black, len / 2 - 1.6); };
    for (const q of ph.ports.top) {
      if (q[0] === 'sim') simTray(q[2] - q[1], (g, mat, dx) => add(shell, g.rotateX(-Math.PI / 2), mat, X((q[1] + q[2]) / 2) - dx, H / 2, 0));
      else { const g = disc(0.45, 0.04); g.rotateX(-Math.PI / 2); add(shell, g, M.black, X(q), H / 2, pz); }
    }
    if (ph.ports.topSlot) { const [a, b] = ph.ports.topSlot; add(shell, slab(b - a, 1.1, 0.55, 0.04).rotateX(-Math.PI / 2), M.black, X((a + b) / 2), H / 2, 0); }
    for (const [, a, b] of ph.ports.right ?? []) simTray(b - a, (g, mat, dx) => add(shell, g.rotateZ(Math.PI / 2).rotateY(Math.PI / 2), mat, W / 2, Y((a + b) / 2) + dx, 0));
  } else {
    usb();
    for (let i = 0; i < 6; i++) bottom(slab(1.3, 1.3, 0.65, 0.05), M.black, -W * 0.17 - i * 2.4);
    for (let i = 0; i < 1; i++) bottom(slab(1.3, 1.3, 0.65, 0.05), M.black, W * 0.17 + i * 2.4);
  }

  /* Voorkant: glas, scherm, camera in het scherm */
  const front = new THREE.Group(); front.rotation[tall ? 'x' : 'y'] = Math.PI; (ph.front ? root : low).add(front);
  if (ph.front) shell.add(exterior); // de iPhone Pro's gaan van voren open: het scherm komt los en de achterkant blijft zitten
  const fi = F ? 0.02 : eF + 0.02;
  const fpts = F ? flip(gpts2) : outline(W, H, ph.r, ph.n, 22);
  const mid = F ? (W - G.x0 - G.x1) / 2 : 0, top0 = F ? G.y0 : 0; // midden en bovenkant van het voorglas
  front.add(new THREE.Mesh(sweep(fpts, [arc(fi, T2 - 0.25, fi + 0.55, T2 + 0.12, 5)], { cap: [fi + 0.55, T2 + 0.12], w: W, h: H }), tall ? M.back : M.glass));
  if (F?.open) M.glass.userData.near = -0.25; // zwart glas iets verder weg in de dieptevolgorde, anders prikt het op de naden door het beeld heen
  const bz = Math.max(ph.bezel, fi + 0.6);
  const screenTex = screenTexture(ph, color);
  const screenMat = heatable(new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }), shared);
  const chin = ph.chin ?? 0; // extra zwarte rand onder het scherm
  // Bij de Duo zijn de hoeken bij het scharnier krapper dan de zwarte rand; het scherm krijgt daarom een eigen omtrek
  const own = F && ph.apple ? flip(shift(outline(G.x1 - G.x0 - bz * 2, G.y1 - G.y0 - bz * 2, G.r.map((q) => Math.max(0.5, q - bz)), 2.2, 22), (G.x0 + G.x1 - W) / 2)) : null;
  /** Buitenscherm van een Galaxy Z: een eigen vlak, bij de Flip FE met een inkeping voor de camera's. */
  const panel = (q, z) => {
    const w = q.x1 - q.x0, h = q.y1 - q.y0, g = new THREE.ShapeGeometry(softShape((q.pts ?? [[q.x0, q.y0, q.r], [q.x1, q.y0, q.r], [q.x1, q.y1, q.r], [q.x0, q.y1, q.r]]).map(([x, y, r]) => [x - (q.x0 + q.x1) / 2, (q.y0 + q.y1) / 2 - y, r])), 14), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) g.attributes.uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
    const m = new THREE.Mesh(g, screenMat); m.position.set((tall ? 1 : -1) * X((q.x0 + q.x1) / 2), Y((q.y0 + q.y1) / 2), z); return m;
  };
  const screen = ph.cover ?? ph.view ? panel(ph.cover ?? ph.view, T2 + 0.15) : new THREE.Mesh(own ? sweep(own, [], { cap: [0, T2 + 0.15], w: W - 3, h: H - 3 }) : sweep(F ? fpts : chin ? outline(W, H - chin, ph.r, ph.n, 22) : fpts, [], { cap: [bz, T2 + 0.15], w: W - 3, h: H - 3 }), screenMat);
  if (!ph.cover && !ph.view) screen.position.y = chin / 2;
  (tall ? exterior : front).add(screen); // bij een Flip ligt het buitenscherm naast de camera's
  const hole = ph.hole, zf = T2 + 0.17, hx = ph.apple || hole?.x === undefined ? mid : hole.x - W / 2; // x van voren gezien, vanaf links
  const pit = new THREE.MeshPhysicalMaterial({ color: '#020203', roughness: 0.15, clearcoat: 1 });
  if (tall) { /* het binnenscherm heeft de camera */ } else if (ph.apple) buildAppleFront(ph, { add, front, pit, M, Y, W, T2, inset: top0 + fi });
  else if (hole.kind === 'drop') { // inkeping die met een vloeiende bocht uit de bovenrand komt
    const g = new THREE.Shape(), { r, y, flare: f = 1.6 } = hole, t = bz - 0.3; g.moveTo(-r - f, Y(t)); g.lineTo(-r - f, Y(bz)); g.bezierCurveTo(-r - f * 0.3, Y(bz), -r, Y(bz + f * 0.5), -r, Y(Math.max(y, bz + f))); g.lineTo(-r, Y(y)); g.absarc(0, Y(y), r, Math.PI, Math.PI * 2, false); g.lineTo(r, Y(Math.max(y, bz + f))); g.bezierCurveTo(r, Y(bz + f * 0.5), r + f * 0.3, Y(bz), r + f, Y(bz)); g.lineTo(r + f, Y(t)); g.closePath();
    add(front, new THREE.ShapeGeometry(g, 24), pit, 0, 0, zf);
  }
  else add(front, disc(hole.r), pit, hx, Y(hole.y), zf);
  if (!ph.apple && !tall) add(front, disc(1.05), M.lens, hx, Y(hole.y), zf + 0.05);
  if (!ph.apple && !tall) add(front, slab(ph.slit ?? 11, 0.5, 0.25, 0.03), M.black, mid, H / 2 - top0 - fi - 0.75, T2 + 0.12);

  /* Achterkant */
  const bi = F ? 0.05 : e + (ph.seam ?? 0.04);
  const backGeo = ph.unibody
    ? sweep(pts, [arc(bi - 0.05, B - 0.3, bi + 0.2, B, 5)], { cap: [bi + 0.2, B], w: W, h: H })
    : sweep(gpts, [arc(bi, B - 0.3, bi + 0.6, B + 0.12, 6)], { cap: [bi + 0.6, B + 0.12], w: W, h: H });
  exterior.add(new THREE.Mesh(backGeo, tall ? M.glass : M.back));
  if (color.window && ph.window) {
    const w = ph.window;
    const mat = outside({ color: studio(color.window), metalness: 0.05, roughness: 0.55, clearcoat: 0.12, clearcoatRoughness: 0.4 }, 1, true);
    // Glasvlak in de aluminium rug, met een haarfijne naad eromheen
    const ww = W - w.x0 * 2, hh = w.y1 - w.y0, y = Y((w.y0 + w.y1) / 2); mat.map = tex.sheen;
    add(exterior, slab(ww + 0.3, hh + 0.3, w.r + 0.15, 0.13, { n: 2.4, soft: 0.05, seg: 20 }), M.seam, 0, y, B - 0.02); add(exterior, slab(ww, hh, w.r, 0.17, { n: 2.4, soft: 0.14, seg: 20 }), mat, 0, y, B - 0.02);
  }
  const face = B + (ph.unibody ? 0.16 : 0.12);

  if (ph.visor) buildVisor(ph.visor, { add: (geo, mat, x, y, z) => add(exterior, geo, mat, X(x), Y(y), z), base: B + 0.1, M, outside });
  if (!ph.apple) for (const i of ph.islands) {
    if (i.mat === 'tint') {
      // Doorzichtig getint glas dat naar de zwarte kern met de lenzen toe donkerder wordt
      const rim = V(color.rim), pill = (g, d) => { g.beginPath(); g.roundRect(d, d, i.w - 2 * d, i.h - 2 * d, i.r - d); };
      const map = canvasTexture(Math.round(i.w * 16), Math.round(i.h * 16), (g) => {
        g.scale(16, 16); g.fillStyle = `#${rim.getHexString()}`; g.fillRect(0, 0, i.w, i.h);
        g.lineWidth = 0.5; g.strokeStyle = 'rgba(255,255,255,.45)'; pill(g, 0.55); g.stroke();
        for (let k = 0; k < 14; k++) { g.fillStyle = 'rgba(8,14,22,.1)'; pill(g, 1 + k * 0.13); g.fill(); }
        g.fillStyle = '#07080a'; pill(g, i.inner); g.fill(); g.lineWidth = 0.14; g.strokeStyle = 'rgba(255,255,255,.12)'; pill(g, i.inner); g.stroke();
      });
      const geo = slab(i.w, i.h, i.r, i.up, { n: 2, soft: 0.4, seg: 28 }), p = geo.attributes.position, uv = geo.attributes.uv;
      for (let k = 0; k < p.count; k++) uv.setXY(k, p.getX(k) / i.w + 0.5, p.getY(k) / i.h + 0.5);
      add(exterior, geo, outside({ map, metalness: 0.05, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.03 }, 0.9, true), X(i.x), Y(i.y), B + 0.06);
      continue;
    }
    const mat = i.mat === 'glass' ? M.glass : i.mat === 'black' ? M.soot : i.mat === 'frame' ? M.frame : i.gloss ? M.islandGloss : M.island;
    if (i.step) { // twee treden: een brede voet met daarop een iets kleinere plaat
      add(exterior, slab(i.w, i.h, i.r, i.up * 0.6, { soft: 0.4, seg: 28 }), mat, X(i.x), Y(i.y), B + 0.06);
      add(exterior, slab(i.w - i.step * 2, i.h - i.step * 2, i.r - i.step, i.up, { soft: 0.35, seg: 28 }), mat, X(i.x), Y(i.y), B + 0.06);
      continue;
    }
    add(exterior, slab(i.w, i.h, i.r, i.up, { n: i.r * 2 >= Math.min(i.w, i.h) - 0.1 ? 2 : ph.n, soft: i.soft ?? Math.min(0.55, i.up * 0.6), seg: 22 }), mat, i.center ? 0 : X(i.x), Y(i.y), B + 0.06);
  }

  if (ph.logo) {
    const l = logoMesh(ph.logo, M.logo, color);
    l.position.set((ph.logo.x ? ph.logo.x - 0.5 : 0) * W, Y(ph.logo.y * H), face + 0.03);
    exterior.add(l);
  }

  if (ph.marks) {
    // CE-teken en afvalbak, zoals op Europese toestellen onder het logo
    const t = canvasTexture(640, 280, (g) => {
      const hollow = (draw, w) => { g.lineWidth = w; g.globalCompositeOperation = 'source-over'; g.stroke(draw); g.lineWidth = w - 7; g.globalCompositeOperation = 'destination-out'; g.stroke(draw); g.globalCompositeOperation = 'source-over'; };
      g.strokeStyle = '#000';
      const C = new Path2D(); C.arc(125, 128, 88, 0.95, 5.33); hollow(C, 32);
      const E = new Path2D(); E.arc(318, 128, 88, 0.95, 5.33); E.moveTo(234, 128); E.lineTo(318, 128); hollow(E, 32);
      g.lineWidth = 4; g.beginPath(); g.moveTo(462, 48); g.lineTo(478, 196); g.lineTo(560, 196); g.lineTo(580, 48); g.closePath(); g.moveTo(448, 48); g.lineTo(594, 48); g.moveTo(430, 14); g.lineTo(612, 208); g.moveTo(612, 14); g.lineTo(430, 208); g.rect(440, 226, 168, 34); g.moveTo(572, 196); g.arc(556, 196, 16, 0, 7); g.stroke();
    });
    const m = outside({ color: V(color.back).multiplyScalar(dark ? 0.35 : 0.5), alphaMap: null, map: t, transparent: true, roughness: 0.5 }); m.userData.seeThrough = true;
    // De tekening is zwart met alpha; de kleur komt uit het materiaal
    m.map = t; add(exterior, new THREE.PlaneGeometry(14.6, 6.4), m, 0.6, Y(ph.logo.y * H + (ph.marks === true ? 13.7 : ph.marks)), face + 0.02);
  }

  const lights = new Lights();
  if (ph.deck) buildDeck(ph, color, {
    add, X, Y, base: face, M, outside, tex, group: exterior, lights, logo: (w) => logoMesh({ icon: 'fairphone', w }, M.logo, color),
    // Metalen stuk van de ronde rand, waar het achterglas niet omheen loopt
    wrap: (side, y0, y1, mat) => { const s = side === 'left' ? -1 : 1, q = [{ x: (s * W) / 2, y: Y(s < 0 ? y0 : y1), nx: s, ny: 0 }, { x: (s * W) / 2, y: Y(s < 0 ? y1 : y0), nx: s, ny: 0 }]; shell.add(new THREE.Mesh(sweep(q, [profile(0.03).at(-1)], { from: 0, to: 0.5 }), mat)); },
  });

  const optics = new THREE.Group(); (ph.inside ? exterior : shell).add(optics); // een nagetekend binnenwerk heeft eigen camera's
  if (ph.apple) buildApple(ph, color, { add, group: exterior, optics, X, Y, B, W, H, M, outside, tex, studio, look: { map: tex.sheen, metalness: 0.05, roughness: gloss ? 0.24 : 0.46, clearcoat: gloss ? 1 : 0.25, clearcoatRoughness: gloss ? 0.04 : 0.45 } });
  /* Lenzen horen bij de camera's zelf en blijven dus staan als het glas eraf gaat */
  for (const l of ph.lenses.filter((q) => q.ring === 'float')) {
    // Galaxy S25: een losse metalen ring die net boven het glas zweeft, met een donker gedraaid bovenvlak
    const x = X(l.x), y = Y(l.y), z = B + 0.12, gap = 0.5, h = 1.5, o = outline(l.r * 2, l.r * 2, l.r, 2, 24), wide = l.r * 0.242;
    const at = (geo, mat) => add(exterior, geo, mat, x, y, z);
    at(new THREE.CylinderGeometry(l.r - 0.62, l.r - 0.62, gap + 0.1, 64, 1, true).rotateX(Math.PI / 2).translate(0, 0, gap / 2), M.lensGap);
    at(sweep(o, [[[1.4, gap], [0.1, gap]], [[0.1, gap], [0, gap + 0.1]], [[0, gap + 0.1], [0, gap + h - 0.16]], arc(0, gap + h - 0.16, 0.16, gap + h, 4)]), M.lensSide);
    at(sweep(o, [[[0.16, gap + h], [0.3, gap + h - 0.02]], [[0.3, gap + h - 0.02], [wide - 0.12, gap + h + 0.1]], arc(wide - 0.12, gap + h + 0.1, wide, gap + h - 0.02, 3).map(([d], i) => [d, gap + h + 0.1 - 0.04 * i]), [[wide, gap + h - 0.02], [wide, gap + h - 0.4]]], { w: l.r * 2, h: l.r * 2 }), M.lensTop);
    at(lensDisc(l.r - wide + 0.02, gap + h - 0.12), M.optic(tex.eyes[l.eye] ?? tex.eyes.main));
    // Zachte schaduw op het glas
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(l.r * 3.1, l.r * 3.1), new THREE.MeshBasicMaterial({ map: tex.soft, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 })); sh.material.userData.seeThrough = true;
    sh.position.set(x + 0.6, y - 0.8, z + 0.02); sh.renderOrder = 1; exterior.add(sh);
  }
  for (const l of ph.lenses.filter((q) => q.ring === 'rim')) {
    // Galaxy S26: een dunne, donkere metalen ring op het eiland, met een vlak stuk zwart glas erin.
    // Oudere toestellen: een bredere ring (wide) met een schuine binnenrand (cone), in de kleur van het toestel
    const x = X(l.x), y = Y(l.y), z = B + 0.12 + l.up, tall = l.high ?? (l.up ? 1.25 : 0.95), gap = 0.14, wide = l.r * (l.wide ?? 0.066), cone = l.r * (l.cone ?? 0), sink = cone ? 0.4 : 0, o = outline(l.r * 2, l.r * 2, l.r, 2, 24);
    const metal = l.black ? M.lensBlack : l.tint ? M.rimTint : color.ring ? M.ring : M.rim, at = (geo, mat) => add(exterior, geo, mat, x, y, z);
    at(new THREE.CylinderGeometry(l.r - 0.35, l.r - 0.35, gap + 0.1, 64, 1, true).rotateX(Math.PI / 2).translate(0, 0, gap / 2), M.lensGap);
    at(sweep(o, [[[0.8, gap], [0.08, gap]], arc(0.08, gap, 0, gap + 0.08, 2), [[0, gap + 0.08], [0, tall - 0.14]], arc(0, tall - 0.14, 0.14, tall, 4), [[0.14, tall], [wide, tall - 0.03]], ...(cone && !l.inlay ? [[[wide, tall - 0.03], [wide + cone, tall - 0.03 - sink]]] : []), [[wide + cone, tall - 0.03 - sink], [wide + cone, tall - 0.3 - sink]]]), metal);
    if (l.inlay) at(sweep(o, [[[wide, tall - 0.03], [wide + cone, tall - 0.03 - sink]]]), M.ring);
    at(lensDisc(l.r - wide - cone + 0.02, tall - 0.1 - sink), M.optic(tex.eyes[l.eye]));
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(l.r * 2.75, l.r * 2.75), new THREE.MeshBasicMaterial({ map: tex.soft, transparent: true, depthWrite: false, opacity: 0.8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 })); sh.material.userData.seeThrough = true;
    sh.position.set(x + 0.3, y - 0.4, z + 0.02); sh.renderOrder = 1; exterior.add(sh);
  }
  for (const l of ph.lenses.filter((q) => !['float', 'rim', 'pane', 'apple', 'deck'].includes(q.ring))) {
    // Zonder eiland staat de ring op het achterglas zelf en loopt hij door tot onderaan
    const alone = !ph.islands.length && l.up > 0, x = X(l.x), y = Y(l.y);
    const z = alone ? B + 0.05 : B + l.up + 0.05, rise = alone ? l.up + 0.4 : l.up > 1.4 ? 0.9 : 1.35;
    add(optics, ring(l.r, l.r - (l.ring === 'black' ? 0.55 : 0.8), rise, 0.3), l.ring === 'black' ? M.lensBlack : M.lensRing, x, y, z);
    add(optics, lensDisc(l.r - 0.5), l.eye ? M.optic(tex.eyes[l.eye]) : M.lens, x, y, z + rise - 0.3);
    if (ph.soft) {
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(l.r * 2.8, l.r * 2.8), new THREE.MeshBasicMaterial({ map: tex.soft, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 })); sh.material.userData.seeThrough = true;
      sh.position.set(x + 0.5, y - 0.7, B + 0.14); sh.renderOrder = 1; exterior.add(sh);
    }
    if (ph.inside) continue;
    add(internals, slab(l.r * 2.05, l.r * 2.05, 1.6, 1, { soft: 0.3 }), inside({ color: '#2b2e34', metalness: 0.7, roughness: 0.4 }), x, y, -T2 + 2.4).scale.z = T - 2.6;
    add(internals, new THREE.CylinderGeometry(l.r * 0.96, l.r * 0.96, l.up + 0.6, 40).rotateX(Math.PI / 2), M.lensBlack, x, y, B - 0.3 + l.up / 2);
  }
  if (ph.visor) for (const d of ph.dots) {
    // Verzonken in de metalen balk: een smal randje met het glas er net onder
    const x = X(d.x), y = Y(d.y), z = B + 0.11 + (d.up || 0);
    if (d.kind !== 'hole') add(exterior, new THREE.RingGeometry(d.r - 0.04, d.r + 0.14, 48), M.seam, x, y, z + 0.012);
    add(exterior, d.kind === 'flash' ? lensDisc(d.r, 0) : disc(d.r), d.kind === 'flash' ? M.lampWhite : d.kind === 'temp' ? outside({ color: '#5d5f64', metalness: 0.3, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05 }, 0.6, true) : M.black, x, y, z + 0.015);
  } else if (!ph.apple) for (const d of ph.dots) {
    const z = B + (d.up || 0) + 0.2;
    const mat = d.kind === 'flash' ? M.lamp : d.kind === 'lidar' ? M.lens : M.black;
    if (d.halo) add(exterior, ring(d.r + d.halo, d.r - 0.1, 0.1, 0.03), M.lensBlack, X(d.x), Y(d.y), z - 0.05);
    add(exterior, disc(d.r), mat, X(d.x), Y(d.y), z);
    if (d.up && !ph.islands.length) add(exterior, ring(d.r + 0.12, d.r - 0.4, d.up + 0.35, 0.2), ph.lenses.some((l) => l.ring === 'black') ? M.lensBlack : M.lensRing, X(d.x), Y(d.y), B + 0.05);
    else if (d.r > 1 && !d.halo) add(exterior, ring(d.r + 0.22, d.r - 0.05, 0.12, 0.05), M.frame, X(d.x), Y(d.y), z - 0.05);
  }

  /* ---------- Binnenwerk ---------- */
  const lay = layoutOf(ph);
  const z0 = -T2 + 1.9;                // bodem van de bak
  const depth = B - 0.5 - z0;          // ruimte tot het achterglas
  const I = {
    tray: inside({ color: '#3b3f46', metalness: 0.75, roughness: 0.46 }),
    pcb: inside({ map: tex.pcb, metalness: 0.15, roughness: 0.55 }),
    can: inside({ color: '#b9bdc4', metalness: 0.9, roughness: 0.32 }),
    plastic: inside({ color: '#202226', roughness: 0.6 }),
    copper: inside({ color: '#d98d55', metalness: 0.95, roughness: 0.3 }, 0.55),
    gold: inside({ color: '#e2b765', metalness: 1, roughness: 0.3 }, 0.5),
    flex: inside({ color: '#c4722f', roughness: 0.45, metalness: 0.2 }, 0.8),
    smd: inside({ color: '#8a8175', metalness: 0.4, roughness: 0.5 }),
  };
  I.tray.name = 'tray'; I.pcb.name = 'print'; // zo herkent explode.js ze
  const inner = new THREE.Group(); internals.add(inner); if (ph.front) inner.rotation.y = Math.PI;
  if (ph.inside) INSIDES[ph.inside][0]({ kind: ph.inside, tone: ph.innerTone ?? color.frame, lenses: ph.lenses, W, H, T, group: inner, inside, tray: (mat, z) => inner.add(new THREE.Mesh(sweep(pts, [], { cap: [1.8, z], w: W, h: H }), mat)) });
  else generic();
  function generic() {
  internals.add(new THREE.Mesh(sweep(pts, [], { cap: [1.8, z0] }), I.tray));

  const put = (r, t, mat, { z = z0, rad = 1, soft = 0.25, n = 2 } = {}) => add(internals, slab(r.w, r.h, rad, t, { soft, n }), mat, X(r.x), Y(r.y), z);

  // Printplaten met onderdeeltjes
  const pcbT = depth * 0.42, zp = z0 + pcbT;
  lay.boards.forEach((b) => {
    if (b.w < 3 || b.h < 3) return;
    const m = put(b, pcbT, I.pcb, { rad: 1.6 });
    const uv = m.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * b.w) / 34, (uv.getY(i) * b.h) / 34);
  });
  const chips = [lay.soc, lay.memory, lay.modem];
  const hits = (x, y, pad) => chips.some((k) => Math.abs(x - k.x) < k.w / 2 + pad && Math.abs(y - k.y) < k.h / 2 + pad);
  const bits = []; let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const b of lay.boards) {
    const count = Math.min(160, Math.round((b.w * b.h) / 5));
    for (let i = 0; i < count; i++) {
      const x = b.x - b.w / 2 + 1.6 + Math.round(rnd() * (b.w - 3.2) / 1.5) * 1.5, y = b.y - b.h / 2 + 1.6 + Math.round(rnd() * (b.h - 3.2) / 1.5) * 1.5;
      if (!hits(x, y, 1.5)) bits.push([x, y, 0.5 + rnd() * 0.7, rnd() > 0.5]);
    }
  }
  const smd = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), I.smd, bits.length);
  const mt = new THREE.Matrix4(), tint = new THREE.Color();
  bits.forEach(([x, y, s, rot], i) => {
    mt.makeScale(rot ? s : s * 1.8, rot ? s * 1.8 : s, 0.5 + s * 0.4).setPosition(X(x), Y(y), zp + 0.25);
    smd.setMatrixAt(i, mt); smd.setColorAt(i, tint.set(['#b0a390', '#3a3c40', '#d8d2c6', '#6d5a45'][i % 4]));
  });
  internals.add(smd);

  // Chips op een metalen voet
  const chipT = Math.min(1.5, depth - pcbT - 0.3);
  const chip = (r, map) => {
    put({ ...r, w: r.w + 2.2, h: r.h + 2.2 }, chipT * 0.45, I.can, { z: zp, rad: 0.8 });
    put(r, chipT, inside({ map, roughness: 0.38, metalness: 0.25 }), { z: zp, rad: 0.7, soft: 0.15 });
  };
  chip(lay.soc, tex.soc); chip(lay.memory, tex.ram); chip(lay.modem, tex.rf);

  // Batterij, met spoel voor draadloos laden
  const batT = depth * 0.84;
  for (const b of [lay.battery, lay.battery2]) {
    if (!b) continue;
    const isMain = b === lay.battery;
    put(b, batT, inside({ map: isMain ? batteryTexture(b.w, b.h) : null, color: isMain ? '#ffffff' : '#1d1f23', roughness: 0.5, metalness: 0.15 }), { rad: 1.8, soft: 0.5 });
    if (isMain) put({ x: b.x, y: b.y - b.h / 2 + 2.6, w: b.w - 3, h: 3.6 }, 0.12, I.gold, { z: z0 + batT, rad: 0.5, soft: 0.05 });
  }
  // Bij een printplaat naast de batterij zit de spoel aan het achterglas en gaat dus mee omhoog
  if (ph.wireless && ph.layout !== 'side') {
    const cy = Y(lay.battery.y), zc = z0 + batT + 0.16;
    const rMax = Math.min(21.5, lay.battery.w / 2 - 6, lay.battery.h / 2 - 7);
    for (let r = rMax - 7.6; r <= rMax; r += 0.95) add(internals, new THREE.RingGeometry(r, r + 0.68, 72), I.copper, 0, cy, zc);
    if (ph.magsafe) {
      const mag = I.can; const R = rMax + 4.2;
      for (let i = 0; i < 18; i++) add(internals, new THREE.RingGeometry(R - 1.5, R + 1.3, 6, 1, (i / 18) * Math.PI * 2, 0.31), mag, 0, cy, zc);
    }
  }

  // Onderkant: hulpprintplaat, laadpoort, luidspreker, trilmotor
  { const m = put(lay.subboard, pcbT, I.pcb, { rad: ph.r - 3 }); const uv = m.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2, uv.getY(i) * 0.6 + 0.3); }
  put(lay.port, depth * 0.72, I.can, { rad: 1.4, soft: 0.6 });
  put({ ...lay.port, y: lay.port.y - 5.6, w: 9, h: 1.8 }, depth * 0.6, I.gold, { rad: 0.3 });
  put(lay.speaker, depth * 0.8, I.plastic, { rad: 1.6, soft: 0.5 });
  add(internals, slab(lay.speaker.w - 5, lay.speaker.h - 6, 1, 0.12), inside({ map: tex.holes, roughness: 0.6 }), X(lay.speaker.x), Y(lay.speaker.y), z0 + depth * 0.8);
  put(lay.motor, depth * 0.78, I.can, { rad: 1.6, soft: 0.5 });

  // Lintkabels van boven naar beneden, met connectoren
  const cable = (x, y0, y1, w, z, mat) => { put({ x, y: (y0 + y1) / 2, w, h: y1 - y0 }, 0.14, mat, { z, rad: 0.4, soft: 0.05 }); for (const y of [y0 + 1, y1 - 1]) put({ x, y, w: w + 2.4, h: 2.8 }, 0.5, I.plastic, { z: z - 0.05, rad: 0.4, soft: 0.1 }); };
  const bat = lay.battery;
  if (ph.layout === 'side') cable(W * 0.61, H * 0.585, H - 21, 2.6, z0 + batT + 0.05, I.flex);
  else { cable(W * 0.14, bat.y - bat.h / 2 - 4, H - 21, 3, z0 + batT + 0.05, I.flex); cable(W * 0.86, bat.y - bat.h / 2 - 4, H - 21, 1.8, z0 + batT + 0.05, I.plastic); }

  // Schroeven
  for (const b of [...lay.boards, lay.subboard]) for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const x = b.x + sx * (b.w / 2 - 2), y = b.y + sy * (b.h / 2 - 2);
    if (!hits(x, y, 1.2)) add(internals, disc(0.95), I.can, X(x), Y(y), zp + 0.75);
  }

  }

  /* Ankerpunten voor de labels en vlakken om op te tikken */
  const anchors = {}, targets = [];
  const tapMat = new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide });
  for (const id of ['battery', 'soc', 'memory', 'modem', 'camera', 'port', 'speaker']) {
    const r = lay[id];
    anchors[id] = { x: X(r.x), y: Y(r.y), z: B - 0.3, w: r.w, h: r.h };
    const t = add(internals, new THREE.PlaneGeometry(Math.max(r.w, 11), Math.max(r.h, 11)), tapMat, X(r.x), Y(r.y), id === 'battery' ? B : B + 0.6);
    t.userData.part = id; targets.push(t);
  }
  let fold = null;
  /** Binnenscherm van een Galaxy Z, met de camera erin. Maten in mm van voren gezien, vanaf de hoek van de telefoon. */
  function innerZ(g, w, h) {
    const O = F.open, { x, y, r: q } = O.hole; g.scale(12, 12); zWall(g, w, h, ph.series, color.wall, 'inner', tall, ph.wide);
    const at = (r, fill) => { g.beginPath(); g.arc(x - O.border, y - O.border, r, 0, 7); g.fillStyle = fill; g.fill(); };
    at(q, '#060708'); at(q * 0.62, '#101318'); at(q * 0.42, '#0a0c12'); g.globalAlpha = 0.6; g.beginPath(); g.arc(x - O.border - q * 0.14, y - O.border - q * 0.14, q * 0.12, 0, 7); g.fillStyle = '#5a6cae'; g.fill(); g.globalAlpha = 1;
  }
  if (flap) {
    // Vel met het binnenscherm, van plaat tot plaat
    const O = F.open, wide = O.hinge * 2, long = tall ? W : H, skin = () => outside({ map: skinTexture(wide - 0.7, long - 0.7, { ...O, tall }), roughness: 0.62, metalness: 0, clearcoat: 0.12, clearcoatRoughness: 0.5 }, 0.85, true);
    const [vw, vh] = (tall ? [long, wide] : [wide, long]).map((q) => q - O.border * 2);
    const view = canvasTexture(Math.round(vw * 12), Math.round(vh * 12), (g, w, h) => { if (ph.cover) innerZ(g, vw, vh); else duoWall(g, w, h, color.paper); }), black = skin(); black.userData.near = 3; // wandjes die precies op hun kant staan prikken anders door het vel heen
    const picture = () => { const m = heatable(new THREE.MeshBasicMaterial({ map: view, toneMapped: false, vertexColors: true }), shared); m.userData.near = 3.3; return m; };
    fold = buildFold({ root, half: flap, spine, seam, W, H, T, cut, spec: { ...O, tall, deep: F.spine?.deep, r: F.r[1] }, skin: [black, black.clone()], picture: [picture(), picture()] });
    for (const m of fold.sheet.children) if (m.material.map === view) { m.userData.part = 'display'; m.userData.inner = true; targets.push(m); }
    // Binnenwerk van de tweede plaat: getekend zoals je er van de schermkant in kijkt
    const under = new THREE.Group(), turned = new THREE.Group(); turned.rotation[tall ? 'x' : 'y'] = Math.PI; under.add(turned); flap.add(under);
    if (O.inside) INSIDES[O.inside][0]({ kind: O.inside, tone: ph.innerTone ?? color.frame, lenses: [], W, H, T, group: turned, inside, tray: (mat, z) => turned.add(new THREE.Mesh(sweep(flip(pts), [], { cap: [1.8, z], w: W, h: H }), mat)) });
    // De platen worden niet even warm: alles in de draaiende plaat krijgt een eigen warmtebeeld
    const twins = new Map(), twin = (m) => { if (!twins.has(m)) { const c = m.clone(); heatable(c, shared.second ?? shared, m.userData.heat); twins.set(m, c); } return twins.get(m); };
    const swap = (o) => { if (o.isMesh && o.material.userData.heat !== undefined) o.material = twin(o.material); };
    flap.traverse(swap); fold.sheet.children.forEach((o, i) => i % 2 && swap(o));
    Object.assign(fold, { lid: front, internals: under, inner: O.inside ? turned : null, lay: O.inside ? INSIDES[O.inside][1](O.inside, [{ x: 0, y: 0, r: 1 }]) : null, holds: O.holds ?? ['port'] });
    if (tall && fold.lay) for (const q of Object.values(fold.lay)) if (q?.y !== undefined) q.y = H - q.y; // open ligt deze plaat ondersteboven
    // Ook in de tweede helft kun je onderdelen aantikken; de batterij ligt onderop
    if (fold.lay) for (const id of ['battery', 'speaker', ...fold.holds].filter((q, i, a) => a.indexOf(q) === i)) {
      const r = fold.lay[id], t = add(flap, new THREE.PlaneGeometry(r.w, r.h), tapMat, X(r.x), Y(r.y), id === 'battery' ? -T2 + 0.4 : -T2 - 0.6);
      Object.assign(t.userData, { part: id, half: true }); targets.push(t);
    }
    fold.set(0);
  }
  { // Wijs één lens aan in plaats van het gat ertussen
    const l = [...ph.lenses].sort((p, q) => p.x - q.x || q.y - p.y)[0];
    anchors.camera.tip = { x: X(l.x), y: Y(l.y), w: l.r * 2 };
  }
  anchors.display = { x: 0, y: H * 0.18, z: -T2 - 0.2, w: W - 4, h: H - 4 };
  screen.userData.part = 'display'; targets.push(screen);

  return {
    root, shell, lid: ph.front ? front : exterior, side: ph.front ? -1 : 1, exterior, internals, inner: ph.inside ? inner : internals, lay, anchors, targets, screen, lights, size: { W, H, T }, fold, bezel: bz, mid,
    dispose() {
      const keep = new Set([...Object.values(sharedTex), ...Object.values(sharedTex.eyes)]);
      root.traverse((o) => {
        if (!o.isMesh) return;
        if (!o.userData.keepGeo) o.geometry.dispose();
        if (o.material.map && !keep.has(o.material.map) && !o.material.map.userData.keep) o.material.map.dispose();
        o.material.dispose();
        if (o.isInstancedMesh) o.dispose();
      });
    },
  };
}
