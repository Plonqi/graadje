/*
 * Instellingen op het scherm van de telefoon. Het toestel draait zijn scherm naar je toe en komt dichterbij
 * (zie present() in stage.js); hier zit het paneel precies op dat scherm: het volgt de vier hoeken in 3D, heeft
 * dezelfde ronde hoeken en laat de camera in het scherm vrij.
 */

/** Matrix die een vlak van w bij h px op vier hoekpunten legt (linksboven, rechtsboven, rechtsonder, linksonder). */
export function quad(w, h, [a, b, c, d]) {
  const sx = a.x - b.x + c.x - d.x, sy = a.y - b.y + c.y - d.y, ux = b.x - c.x, uy = b.y - c.y, vx = d.x - c.x, vy = d.y - c.y;
  const det = ux * vy - vx * uy || 1e-9, g = (sx * vy - vx * sy) / det, k = (ux * sy - sx * uy) / det;
  const m = [b.x - a.x + g * b.x, b.y - a.y + g * b.y, g, d.x - a.x + k * d.x, d.y - a.y + k * d.y, k];
  return [m[0] / w, m[1] / w, 0, m[2] / w, m[3] / h, m[4] / h, 0, m[5] / h, 0, 0, 1, 0, a.x, a.y, 0, 1];
}

const round = (cx, cy, rx, ry = rx, n = 40) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });

/** Omtrek van wat er in het scherm zit (camera, inkeping), in mm vanuit het midden en van voren gezien. */
export function cutouts(ph, bezel, mid = 0) {
  const q = ph.hole, [W, H] = ph.size, Y = (y) => H / 2 - y; if (!q) return [];
  if (q.kind === 'drop') { // druppel aan de bovenrand
    const r = q.r + 0.7, y = bezel + 1.9, a = Math.asin(0.7 / r), n = 24;
    return [[[-3.2, Y(bezel - 1)], [-3.2, Y(bezel + 1.2)], ...Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI + a - ((Math.PI + 2 * a) * i) / n; return [r * Math.cos(t), Y(y + r * Math.sin(t))]; }), [3.2, Y(bezel + 1.2)], [3.2, Y(bezel - 1)]]];
  }
  if (q.kind === 'island') { const r = q.h / 2, s = q.w / 2 - r; return [round(0, 0, r).map(([x, y]) => [x + (x >= 0 ? s : -s), y + Y(q.cy)])]; }
  if (q.kind === 'notch') {
    const w = q.w / 2, r = 3.1, arc = (cx, cy, from) => Array.from({ length: 9 }, (_, i) => { const t = from + (i / 8) * (Math.PI / 2); return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; });
    return [[[-w, Y(ph.bezel - 1)], ...arc(-w + r, Y(q.y1) + r, Math.PI), ...arc(w - r, Y(q.y1) + r, Math.PI * 1.5), [w, Y(ph.bezel - 1)]]];
  }
  return [round(ph.apple ? W / 2 - q.x : q.x === undefined ? mid : q.x - W / 2, Y(q.y), q.r)];
}

/** Camera in het binnenscherm van een vouwtoestel, in mm vanuit het midden en van voren gezien. */
export function innerHole({ size: [W, H], fold: { tall, open } }) {
  const q = open.hole, [w, h] = tall ? [W, open.hinge * 2] : [open.hinge * 2, H]; return q ? [round(q.x - w / 2, h / 2 - q.y, q.r)] : [];
}

/** Zet het instellingenvenster op de telefoon. Geeft { open, seat } terug. */
export function phoneScreen({ dialog, stage, opener, hide, status }) {
  const app = dialog.querySelector('.app'), wall = dialog.querySelector('.wall'), bar = dialog.querySelector('.bar'), list = dialog.querySelector('#menu');
  let shape = '', from = null, on = false, goal = null, clock = 0;

  function lay(s) {
    if (s.key === shape) return; shape = s.key;
    const P = (pts) => `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`;
    Object.assign(dialog.style, { width: `${s.w}px`, height: `${s.h}px`, clipPath: `path(evenodd, "${P(s.ring)}${s.cuts.map(P).join('')}")` });
    // Ruimte voor de camera: rechtop zit die in de statusbalk, op zijn kant naast de inhoud
    const boxes = s.cuts.map((c) => { const xs = c.map((q) => q[0]), ys = c.map((q) => q[1]); return { l: Math.min(...xs), r: Math.max(...xs), t: Math.max(0, Math.min(...ys)), b: Math.max(...ys) }; });
    const top = s.roll ? [] : boxes, corner = top.find((b) => b.l > s.w * 0.6), side = s.roll ? Math.max(0, ...boxes.map((b) => b.r)) : 0;
    const deep = Math.max(24, ...top.map((b) => b.b)), at = top.length ? Math.max(9, (top[0].t + top[0].b) / 2) : 13;
    for (const [k, v] of Object.entries({ bar: deep + 4, row: at * 2, left: side, right: corner ? s.w - corner.l : 0, round: s.round, cut: s.below })) dialog.style.setProperty(`--${k}`, `${v.toFixed(1)}px`);
    dialog.classList.toggle('slim', s.w < 300);
    // De achtergrond van het toestel, zo wazig dat alleen de kleur overblijft
    const small = document.createElement('canvas'), g = small.getContext('2d'); [small.width, small.height] = s.roll ? [80, 40] : [40, 80];
    g.filter = 'blur(5px) saturate(1.5)'; // hier vervagen, niet in css: dat zou bij elk beeld van de animatie opnieuw moeten
    if (s.roll) { g.translate(0, 40); g.rotate(-Math.PI / 2); } g.drawImage(s.picture, -8, -8, 56, 96);
    try { wall.style.backgroundImage = `url(${small.toDataURL()})`; } catch { /* dan blijft het wit */ }
  }

  /** Elk beeld: leg het paneel op het scherm van de telefoon. */
  function seat() {
    if (!dialog.classList.contains('on-phone')) return;
    if (stage.waiting) { dialog.style.visibility = 'hidden'; return; }
    const s = stage.screen(); if (!s) return;
    if (!on && s.at <= (stage.borrowed ? 0.04 : 0)) { hide(false, false); dialog.classList.remove('on-phone', 'run', 'icon', 'still', 'slim'); dialog.style.cssText = ''; shape = ''; if (document.activeElement === document.body || dialog.contains(document.activeElement)) from?.focus({ preventScroll: true }); from = null; return; }
    lay(s);
    if (goal) { let y = 0; for (let e = goal; e && e !== list; e = e.offsetParent) y += e.offsetTop; list.scrollTop = y - (list.clientHeight - goal.offsetHeight) / 2; goal = null; }
    const still = s.at >= 1, [a] = s.corners;
    dialog.style.transform = still ? `translate(${Math.round(a.x)}px, ${Math.round(a.y)}px)` : `matrix3d(${quad(s.w, s.h, s.corners).map((v) => +v.toFixed(7)).join()})`;
    dialog.style.visibility = s.facing ? '' : 'hidden';
    dialog.classList.toggle('still', still); // pas dan krijgt de tekst zijn volle scherpte
    dialog.classList.toggle('icon', s.at > 0.55); dialog.classList.toggle('run', on && s.at > 0.84);
    if (!on && s.at < 0.4) hide(false, s.at > 0.04); // eerst de knoppen terug, de temperaturen pas als hij weer ligt
  }

  dialog.addEventListener('close', () => { on = false; clearInterval(clock); app.inert = true; stage.present(false); });
  return {
    seat,
    /** Opent de instellingen; met `to` staat dat onderdeel meteen in beeld. */
    open(to) {
      from = opener(); on = true; app.inert = false; hide(true, true); status(bar); clearInterval(clock); clock = setInterval(() => status(bar), 10000);
      dialog.classList.add('on-phone'); if (!dialog.open) dialog.showModal();
      list.scrollTop = 0; goal = to ?? null; stage.present(true);
    },
  };
}
