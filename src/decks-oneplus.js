/*
 * Camera's van de OnePlussen, in mm afgelezen van productfoto's (3.8 tot 4.2 beeldpunten per mm).
 * Twee soorten lenzen: `turned` heeft een brede ring van gedraaid zwart (12, 13, 13R en de Nords), `flat` is glad zwart glas (15 en 15R).
 */
import { canvasTexture } from './shapes.js';
import { marble } from './backs.js';

const TAU = Math.PI * 2, FONT = '"Geist Variable", sans-serif';
const dot = (g, r, fill, x = 0, y = 0) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = fill; g.fill(); };
const line = (g, r, col, w, x = 0, y = 0) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
const fade = (g, r, x, y, R, stops) => { const q = g.createRadialGradient(x, y, 0, x, y, R); stops.forEach(([o, c]) => q.addColorStop(o, c)); g.save(); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.clip(); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
/** Glansplek als een smal maantje. */
const moon = (g, x, y, a, b, turn, col) => { g.save(); g.translate(x, y); g.rotate(turn); g.beginPath(); g.ellipse(0, 0, a, b, 0, 0, TAU); g.fillStyle = col; g.fill(); g.restore(); };

/** Gedraaid zwart: fijne groeven die op twee plekken het licht vangen. Van straal `from` tot 1. */
function lathe(g, from, sheen, turn = 0) {
  dot(g, 1, '#171718');
  const q = g.createConicGradient(-Math.PI / 2 + turn, 0, 0);
  [[0, 0.35], [0.06, 0.62], [0.13, 0.9], [0.2, 0.45], [0.27, 0.08], [0.4, 0.03], [0.5, 0.18], [0.58, 0.62], [0.65, 0.85], [0.72, 0.4], [0.8, 0.08], [0.92, 0.06], [1, 0.35]].forEach(([o, v]) => q.addColorStop(o, `rgba(206,205,208,${Math.min(1, v * sheen * 1.25)})`));
  dot(g, 0.985, q); for (let r = 0.975; r > from; r -= 0.028) line(g, r, 'rgba(0,0,0,.26)', 0.009);
  line(g, 0.985, 'rgba(255,255,255,.1)', 0.012);
}
const TINT = { teal: ['#0d2226', '#3f8f92', '#c9f3ea'], blue: ['#101632', '#4a68b4', '#dbe6ff'], grey: ['#15161a', '#5c616c', '#f1f3f6'] };
/** Het glaswerk in het midden: een kom met ringen en klein diep glas. `r` is de straal van de kom, `iris` die van het glas. */
function barrel(g, r, iris, tint = 'teal') {
  const [deep, glow, light] = TINT[tint];
  dot(g, r, '#101011'); line(g, r, 'rgba(210,211,216,.3)', 0.014);
  const q = g.createLinearGradient(-r, -r, r, r); q.addColorStop(0, '#262627'); q.addColorStop(0.5, '#3a3a3c'); q.addColorStop(1, '#59595d'); dot(g, iris * 1.5, q); line(g, iris * 1.5, 'rgba(225,227,235,.24)', 0.012);
  dot(g, iris * 1.34, '#1a1a1b'); line(g, iris * 1.18, 'rgba(225,227,235,.12)', 0.012); dot(g, iris, '#040406');
  fade(g, iris, 0.12 * iris, 0.1 * iris, iris, [[0, deep], [0.7, deep], [1, '#030304']]);
  fade(g, iris, 0.34 * iris, 0.42 * iris, iris * 0.62, [[0, glow], [0.5, `${glow}70`], [1, `${glow}00`]]);
  dot(g, iris * 0.36, 'rgba(1,1,3,.72)');
  moon(g, -0.36 * iris, -0.38 * iris, 0.3 * iris, 0.17 * iris, -0.8, light); moon(g, 0.42 * iris, 0.36 * iris, 0.3 * iris, 0.1 * iris, -0.85, `${light}b0`); line(g, iris, 'rgba(0,0,0,.8)', 0.02);
}
/** Flitser uit twee helften: warm met een geel kruis, koel met stralen. */
function led(g, r, turn = 0) {
  g.save(); g.rotate(turn); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.clip(); g.scale(r, r);
  g.fillStyle = '#e6e4e2'; g.fillRect(-1, -1, 2, 2); let q = g.createConicGradient(0, 0.3, 0); for (let i = 0; i <= 12; i++) q.addColorStop(i / 12, i % 2 ? '#f8f8f8' : '#cfced0'); g.fillStyle = q; g.fillRect(0, -1, 1, 2);
  g.fillStyle = '#ece7d8'; g.fillRect(-1, -1, 1, 2); g.fillStyle = '#dfca86'; for (const y of [-0.62, 0.02]) { g.beginPath(); g.roundRect(-0.68, y, 0.54, 0.54, 0.1); g.fill(); }
  g.strokeStyle = 'rgba(255,253,244,.75)'; g.lineWidth = 0.09; for (const y of [-0.35, 0.29]) { g.beginPath(); g.moveTo(-0.78, y - 0.34); g.lineTo(-0.06, y + 0.34); g.moveTo(-0.06, y - 0.34); g.lineTo(-0.78, y + 0.34); g.stroke(); }
  g.fillStyle = 'rgba(120,116,104,.35)'; g.fillRect(-0.02, -1, 0.04, 2); q = g.createRadialGradient(0, 0, 0.6, 0, 0, 1); q.addColorStop(0, 'rgba(90,86,76,0)'); q.addColorStop(1, 'rgba(70,66,58,.5)'); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
}

/** Losse lenzen, getekend met straal 1 om 0,0. */
export const PLUS_EYES = {
  turned(g, { well = 0.54, iris = 0.25, tint, sheen = 0.36, turn }) { lathe(g, well, sheen, turn); dot(g, well, '#030304'); line(g, well, 'rgba(0,0,0,.9)', 0.03); barrel(g, well * 0.88, iris, tint); },
  tele12(g) { // de periscoop van de 12: een vierkant venster met een spiegel
    lathe(g, 0.8, 0.3); const pane = (a, b, r, fill, edge) => { g.beginPath(); g.roundRect(-a, -b, a * 2, b * 2, r); g.fillStyle = fill; g.fill(); if (edge) { g.strokeStyle = edge; g.lineWidth = 0.02; g.stroke(); } };
    pane(0.5, 0.7, 0.18, '#0a0a0b', 'rgba(225,227,235,.42)'); pane(0.42, 0.6, 0.13, '#060607', 'rgba(225,227,235,.16)'); pane(0.33, 0.46, 0.08, '#020204');
    fade(g, 0.4, 0.03, 0.05, 0.4, [[0, '#12265c'], [0.6, '#0a1026'], [1, 'rgba(2,2,4,0)']]); fade(g, 0.4, 0.12, 0.18, 0.2, [[0, '#4d83d8'], [1, 'rgba(40,80,170,0)']]); moon(g, -0.09, -0.1, 0.1, 0.05, -0.7, '#e2ecff'); moon(g, 0.12, 0.17, 0.09, 0.03, -0.7, 'rgba(200,222,255,.8)');
  },
  flash13(g) { lathe(g, 0.54, 0.36); dot(g, 0.54, '#030304'); led(g, 0.36); for (const x of [-0.12, 0.13]) { dot(g, 0.095, '#050506', x, 0.76); line(g, 0.095, 'rgba(200,202,210,.2)', 0.012, x, 0.76); } },
  flash13r(g) { lathe(g, 0.62, 0.36); dot(g, 0.62, '#030304'); led(g, 0.4, Math.PI / 2); },
  flash12(g) { lathe(g, 0.6, 0.4); dot(g, 0.58, '#030304'); dot(g, 0.19, '#2c2d31', -0.3, 0); g.strokeStyle = 'rgba(190,194,204,.45)'; g.lineWidth = 0.03; g.beginPath(); g.moveTo(-0.41, -0.11); g.lineTo(-0.19, 0.11); g.moveTo(-0.19, -0.11); g.lineTo(-0.41, 0.11); g.stroke(); g.save(); g.translate(0.32, 0); led(g, 0.2); g.restore(); },
  led(g) { led(g, 1, -Math.PI / 2); },
};

/** Tekening in mm op een vlak, scherp genoeg om van dichtbij te bekijken. */
const glassSheet = ([x0, y0, x1, y1], draw, k = 34) => canvasTexture(Math.round((x1 - x0) * k), Math.round((y1 - y0) * k), (g) => { g.scale(k, k); g.fillStyle = '#121213'; g.fillRect(0, 0, x1 - x0, y1 - y0); g.translate(-x0, -y0); draw(g); });
const put = (g, x, y, r, draw) => { g.save(); g.translate(x, y); g.scale(r, r); draw(g); g.restore(); };
/** Gladde lens in het zwarte glas van de 15 en 15R. */
const smooth = (iris, tint) => (g) => { fade(g, 1, 0, 0, 1, [[0, '#1b1b1c'], [0.97, '#121213'], [1, '#121213']]); line(g, 0.98, 'rgba(215,217,225,.26)', 0.035); barrel(g, 0.92, iris, tint); };

export const ONEPLUS_DECKS = ({ raise, circ, brushed, markH }) => {
  /** Zwart glas in een donkergrijze ring, verzonken in een dun glimmend randje van het eiland. */
  const window = (k, box, r, z, up, bright, draw) => {
    const [x0, y0, x1, y1] = box, inset = (d) => [x0 + d, y0 + d, x1 - d, y1 - d];
    raise(k, inset(-0.22), r + 0.22, z + 0.16, bright, null, z - 0.1); raise(k, box, r, z + up, k.outside({ color: '#58585c', metalness: 0.6, roughness: 0.4 }, 0.8), null, z - 0.1);
    const face = inset(1.05); raise(k, face, r - 1.05, z + up + 0.05, k.gloss('#060607'), k.panel(glassSheet(face, draw)), z + up - 0.3);
  };
  const isle = (k, c) => k.outside({ color: c, metalness: 0.08, roughness: 0.58 }, 0.8);
  const shine = (k, c) => k.metal(c, 0.24);
  /** Schijf met lenzen: `disc` van de 13 en 13R. */
  const wheel = (k, color, x, y, R, lines) => {
    const dark = !!color.darkDisc, metal = k.metal(color.disc, 0.26);
    k.shade(x, y, R + 0.2);
    k.turn(circ(R, 96), x, y, [[[0, -0.1], [0.12, 0.3], [0.4, 0.75], [0.8, 1.2], [1.1, 1.5]], [[1.1, 1.5], [1.3, 1.66], [1.55, 1.68]], [[1.55, 1.68], [1.68, 1.55]]], metal);
    k.turn(circ(R - 1.65, 96), x, y, [[[0, 1.56], [0.38, 1.46]]], k.metal(dark ? '#0b0b0d' : '#6a6c71', 0.3));
    k.turn(circ(R - 2.03, 96), x, y, [[[0, 1.46], [0.34, 1.7]]], metal, { cap: [0.34, 1.7], w: (R - 2.03) * 2, h: (R - 2.03) * 2, face: k.outside({ map: brushed(dark, lines), color: color.discTone ?? '#ffffff', metalness: 0.3, roughness: 0.46 }, 0.8) });
    return metal;
  };
  return {
    op15(k, color) {
      const bright = shine(k, color.ring);
      k.shade(26.7, 27.6, 21, 1, 1.03); raise(k, [5.2, 4.9, 48.3, 49], 13, 1.9, isle(k, color.isle));
      window(k, [8.7, 7.9, 26.8, 45.9], 9.05, 1.9, 0.75, bright, (g) => {
        put(g, 17.7, 17, 3.45, smooth(0.42, 'grey')); put(g, 17.7, 37, 3.45, smooth(0.6, 'teal'));
        g.beginPath(); g.roundRect(14.4, 25.6, 6.7, 2.6, 1.3); g.fillStyle = '#2f2f31'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.06)'; g.lineWidth = 0.1; g.stroke();
      });
      window(k, [29.7, 8.6, 44.5, 23.4], 7.4, 1.9, 0.75, bright, (g) => put(g, 37.1, 16, 3, smooth(0.42, 'blue')));
      window(k, [29.7, 30.4, 44.5, 45.2], 7.4, 1.9, 0.75, bright, (g) => put(g, 37.1, 37.8, 2.8, (q) => led(q, 1)));
    },
    op15r(k, color) {
      k.shade(21, 27.4, 15.6, 1, 1.36); raise(k, [5.5, 5.4, 36.3, 47.8], 12.6, 1.6, isle(k, color.isle));
      window(k, [8.3, 8, 24.6, 44.8], 8.15, 1.6, 0.8, shine(k, color.isle), (g) => { put(g, 16.45, 16.4, 3.3, smooth(0.54, 'teal')); put(g, 16.45, 36.5, 3.3, smooth(0.38, 'grey')); put(g, 16.45, 26.6, 1.1, (q) => dot(q, 1, '#222224')); });
      k.glass(30.5, 16.6, 2.4, 1.6, { draw: 'led' }, { rim: 0.16, rise: 0.05, mat: shine(k, color.isle) });
    },
    nord5(k, color) {
      k.shade(16, 30.4, 10.8, 1, 2.4); raise(k, [5.6, 3.7, 26.4, 55.1], 10.35, 1.5, isle(k, color.isle));
      window(k, [8, 6.1, 24, 52.8], 7.95, 1.5, 0.35, shine(k, color.isle), (g) => {
        g.fillStyle = '#29292b'; g.fillRect(0, 0, 40, 60);
        put(g, 16, 14, 7.2, (q) => { lathe(q, 0.42, 0.34); barrel(q, 0.44, 0.17, 'grey'); }); put(g, 16, 44.8, 7.2, (q) => { lathe(q, 0.46, 0.34); dot(q, 0.44, '#030304'); led(q, 0.34, Math.PI / 2); }); put(g, 16, 29.4, 7.2, (q) => { lathe(q, 0.55, 0.36); dot(q, 0.55, '#030304'); barrel(q, 0.5, 0.23, 'teal'); });
      });
    },
    nordce5(k, color) {
      k.shade(16.5, 27.4, 10.6, 1, 1.95); raise(k, [6.3, 6, 26.8, 47.2], 10.2, 1.4, isle(k, color.isle));
      window(k, [8.6, 8.3, 24.5, 44.9], 7.9, 1.4, 0.35, shine(k, color.isle), (g) => {
        g.fillStyle = '#232325'; g.fillRect(0, 0, 40, 60);
        for (const [y, iris, tint] of [[16.3, 0.25, 'blue'], [36.9, 0.19, 'grey']]) put(g, 16.5, y, 7.2, (q) => { lathe(q, 0.56, 0.38); dot(q, 0.56, '#030304'); barrel(q, 0.5, iris, tint); });
      });
      k.glass(31.5, 16.2, 1.75, 0.02, { draw: 'led' }, { rim: 0.42, rise: 0.1, mat: k.outside({ color: color.flash ?? color.isle, metalness: 0.2, roughness: 0.4 }, 0.8) });
    },
    op13r(k, color) {
      const metal = wheel(k, color, 29.6, 31.4, 23.3, false);
      for (const [x, y, o] of [[21, 22.9, { draw: 'turned', iris: 0.24, well: 0.56, tint: 'grey' }], [38, 22.9, { draw: 'turned', iris: 0.15, well: 0.62, tint: 'grey' }], [21, 40, { draw: 'turned', iris: 0.27, well: 0.6, tint: 'teal' }], [38, 40, { draw: 'flash13r' }]]) k.glass(x, y, 6.6, 1.7, o, { rim: 0.26, rise: 0.12, mat: metal });
    },
    op13(k, color) {
      const [x, y] = [30.1, 34.2], metal = wheel(k, color, x, y, 26.1, true), band = k.outside({ color: color.disc, metalness: 0.5, roughness: 0.34 }, 0.8);
      for (const [ex, ey, o] of [[20.95, 24.9, { draw: 'turned', iris: 0.27, tint: 'teal' }], [39.25, 24.9, { draw: 'turned', iris: 0.2, tint: 'blue' }], [20.95, 43.3, { draw: 'turned', iris: 0.35, well: 0.6, tint: 'teal' }], [39.25, 43.3, { draw: 'flash13' }]]) k.glass(ex, ey, 7.05, 1.7, o, { rim: 0.24, rise: 0.12, mat: metal });
      k.dot(49, y - 0.1, 0.5, 1.73, '#0c0d0f');
      for (const [a, b] of [[0.7, 4.3], [56, 75.8]]) { k.bar(a, b, y, 1.45, 0.05, k.M.seam); k.bar(a, b, y, 1.1, 0.12, band); } // metalen lijn over de rug
      k.mark(markH(), 65.9, 23.3, 5.6, k.outside({ color: color.hmark ?? color.mark, metalness: 0.1, roughness: 0.35 }, 0.8));
    },
    op12(k, color) {
      const [x, y] = [28.9, 36.95], steel = k.metal(color.disc, 0.16), W = 47.2, green = color.art === 'marble', tone = (v) => `#${[1, 3, 5].map((i) => Math.round(Math.min(255, parseInt(color.disc.slice(i, i + 2), 16) * v)).toString(16).padStart(2, '0')).join('')}`;
      k.slab(1.6, 9.75, 30, 64.15, 0.5, 0.1, k.M.seam);
      k.slab(1.6, 9.95, 30, 63.95, 0.4, 0.14, k.plate(canvasTexture(256, 8, (g) => { const q = g.createLinearGradient(0, 0, 256, 0); [[0, 1.05], [0.07, 0.5], [0.13, 1.12], [0.19, 0.95], [0.3, 0.72], [0.6, 0.92], [1, 0.7]].forEach(([o, v]) => q.addColorStop(o, tone(v))); g.fillStyle = q; g.fillRect(0, 0, 256, 8); }), 0.35, 0.3, 0.3)); k.edge('left', 9.9, 64, steel);
      k.shade(x, y, 27.6); k.turn(circ(27.45, 96), x, y, [[[0, -0.1], [0.1, 0.4], [0.35, 1], [0.75, 1.6], [1.25, 2.15], [1.6, 2.45]], [[1.6, 2.45], [1.75, 2.58], [2.05, 2.6]], [[2.05, 2.6], [2.3, 2.5]]], steel);
      k.turn(circ(25.15, 96), x, y, [[[0, 2.5], [1.5, 2.2]]], k.spun(color.disc), { w: 50.3, h: 50.3 }); // schuine, gedraaide binnenrand
      const ink = color.lite ? 'rgba(90,92,100,.8)' : green ? 'rgba(20,52,50,.6)' : 'rgba(255,255,255,.34)';
      const face = canvasTexture(1180, 1180, (g) => {
        const s = 1180 / W; if (green) { g.scale(s, s); marble(g, W, W, 3); g.setTransform(1, 0, 0, 1, 0, 0); } else { g.drawImage(brushed(!color.lite, false).image, 0, 0, 1180, 1180); if (color.lite) { g.fillStyle = 'rgba(214,215,220,.3)'; g.fillRect(0, 0, 1180, 1180); } for (let i = 0; i < 26000; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.07)'; g.fillRect((i * 7919.7) % 1180, (i * 3571.3 + (i % 97) * 11.7) % 1180, 2, 2); } }
        g.scale(s, s); g.translate(W / 2, W / 2); g.fillStyle = ink; g.font = `500 1.75px ${FONT}`; g.textAlign = 'center';
        for (const [str, mid] of [['F1.6 23mm', -Math.PI / 2 + 0.02], ['F2.2 14mm', 0.02], ['F2.6 70mm', Math.PI / 2]]) [...str].forEach((ch, i) => { const a = mid + (i - (str.length - 1) / 2) * 0.056; g.save(); g.rotate(a + Math.PI / 2); g.fillText(ch, 0, -20.6); g.restore(); });
        g.save(); g.translate(-18.9, 0.1); g.scale(4.6, 4.6); g.fillStyle = green ? '#1f3b3c' : color.lite ? '#8a8d94' : '#7b7d83'; for (const lx of [-0.24, 0.26]) { g.beginPath(); g.moveTo(lx - 0.17, 0.5); g.lineTo(lx + 0.07, 0.5); g.lineTo(lx + 0.33, -0.5); g.lineTo(lx + 0.09, -0.5); g.fill(); } g.fillRect(-0.64, -0.07, 1.08, 0.14); g.restore();
      });
      k.turn(circ(23.65, 96), x, y, [], null, { cap: [0, 2.2], w: W, h: W, face: green ? k.plate(face, 0.15, 0.36, 0.5) : k.plate(face, 0.3, 0.46) });
      for (const [ex, ey, o] of [[19.35, 27.25, { draw: 'turned', well: 0.52, iris: 0.27, tint: 'teal' }], [38.6, 27.25, { draw: 'turned', well: 0.5, iris: 0.22, tint: 'blue', sheen: 0.44 }], [19.35, 46.7, { draw: 'tele12' }], [38.6, 46.7, { draw: 'flash12' }]]) k.glass(ex, ey, 7.2, 2.2, o, { rim: 0.34, rise: 0.3, mat: steel });
      k.glass(8.9, 13.55, 2.2, 0.14, { draw: 'led' }, { rim: 0.3, rise: 0.08, mat: steel });
    },
  };
};
