/*
 * Vloeibaar glas. Elk glazen vlak krijgt een eigen verplaatsingskaart die de
 * achtergrond langs de rand naar binnen trekt, zoals een bolle rand van glas
 * dat doet. Dat werkt in Chromium, dus ook in de Android-app. Andere browsers
 * krijgen matglas zonder breking (zie .glass in style.css).
 */
const NS = 'http://www.w3.org/2000/svg';
const refracts = /Chrom(e|ium)\/\d/.test(navigator.userAgent) && window.CSS?.supports?.('backdrop-filter', 'url(#x)')
  && !matchMedia('(prefers-reduced-transparency: reduce)').matches;
const maps = new Map();
let defs = null, count = 0;

/** Rood = horizontaal, groen = verticaal; 128 is geen verplaatsing. */
function lensMap(w, h, r, bezel) {
  const key = `${w}x${h}r${r}b${bezel}`;
  if (maps.has(key)) return maps.get(key);
  const cv = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const g = cv.getContext('2d'), img = g.createImageData(w, h), d = img.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const px = x + 0.5 - w / 2, py = y + 0.5 - h / 2, sx = Math.sign(px), sy = Math.sign(py);
    const qx = Math.abs(px) - (w / 2 - r), qy = Math.abs(py) - (h / 2 - r);
    let depth, nx = 0, ny = 0;
    if (qx > 0 && qy > 0) { const l = Math.hypot(qx, qy) || 1; depth = r - l; nx = (qx / l) * sx; ny = (qy / l) * sy; }
    else if (qx > qy) { depth = r - qx; nx = sx; } else { depth = r - qy; ny = sy; }
    const t = Math.min(1, Math.max(0, depth / bezel)), bend = (1 - t) ** 2.2;
    const i = (y * w + x) * 4;
    d[i] = 128 - nx * bend * 127; d[i + 1] = 128 - ny * bend * 127; d[i + 2] = 128; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const url = cv.toDataURL();
  if (maps.size > 60) maps.delete(maps.keys().next().value);
  maps.set(key, url);
  return url;
}

/**
 * Maakt van een element een stuk glas.
 *  bezel  breedte van de bolle rand in px
 *  bend   hoe ver de rand de achtergrond verschuift in px
 *  blur   matheid van het glas
 */
export function glass(el, { bezel = 14, bend = 16, blur = 2 } = {}) {
  el.classList.add('glass');
  if (!refracts) return;
  if (!defs) {
    defs = document.createElementNS(NS, 'svg');
    defs.setAttribute('aria-hidden', 'true'); defs.style.cssText = 'position:absolute;width:0;height:0';
    document.body.prepend(defs);
  }
  const id = `glas${++count}`, f = document.createElementNS(NS, 'filter');
  const make = (name, attrs) => { const n = document.createElementNS(NS, name); for (const k in attrs) n.setAttribute(k, attrs[k]); f.append(n); return n; };
  f.id = id;
  for (const [k, v] of Object.entries({ x: 0, y: 0, width: '100%', height: '100%', 'color-interpolation-filters': 'sRGB' })) f.setAttribute(k, v);
  make('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: blur, result: 'soft' });
  const image = make('feImage', { x: 0, y: 0, preserveAspectRatio: 'none', result: 'map' });
  make('feDisplacementMap', { in: 'soft', in2: 'map', scale: bend * 2, xChannelSelector: 'R', yChannelSelector: 'G' });
  defs.append(f);
  let last = '';
  const fit = () => {
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
    if (w < 4 || h < 4 || last === `${w}x${h}`) return;
    last = `${w}x${h}`;
    const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
    image.setAttribute('width', w); image.setAttribute('height', h);
    image.setAttribute('href', lensMap(w, h, r, Math.min(bezel, w / 2, h / 2)));
    el.style.backdropFilter = `url(#${id}) saturate(1.35)`;
  };
  new ResizeObserver(fit).observe(el, { box: 'border-box' });
  fit();
}
