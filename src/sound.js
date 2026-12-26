/*
 * De geluiden van de telefoon: het scharnier van een vouwtoestel, de achterkant die loskomt, en onderdelen die vastklikken.
 * Er zijn geen opnames: elke klik wordt hier uitgerekend uit een kort tikje ruis en een paar tonen die snel uitdoven, zoals echt
 * metaal, glas en kunststof dat doen. Het podium (stage.js) zegt met een seintje wanneer er iets gebeurt.
 */
const vary = (v, by = 0.05) => v * (1 + (Math.random() * 2 - 1) * by);
const noises = new WeakMap();
function noise(ctx) {
  if (!noises.has(ctx)) { const b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; noises.set(ctx, b); }
  return noises.get(ctx);
}

/** Klik: `hit` = [toonhoogte van het tikje, sterkte, duur], `tones` = [[toonhoogte, sterkte, uitdoven in s], ...]. */
function strike(ctx, out, at, { hit, tones, slide = 1 }, level = 1) {
  const [f, g, len] = hit, src = ctx.createBufferSource(), band = ctx.createBiquadFilter(), amp = ctx.createGain();
  src.buffer = noise(ctx); band.type = 'bandpass'; band.frequency.value = vary(f); band.Q.value = 0.8;
  amp.gain.setValueAtTime(g * level, at); amp.gain.exponentialRampToValueAtTime(0.0001, at + len);
  src.connect(band).connect(amp).connect(out); src.start(at, Math.random() * 0.8, len + 0.01);
  const pitch = vary(1, 0.04);
  for (const [hz, loud, fade] of tones) {
    const o = ctx.createOscillator(), a = ctx.createGain(); o.frequency.setValueAtTime(hz * pitch * slide, at); if (slide !== 1) o.frequency.exponentialRampToValueAtTime(hz * pitch, at + 0.03);
    a.gain.setValueAtTime(0, at); a.gain.linearRampToValueAtTime(loud * level, at + 0.0012); a.gain.exponentialRampToValueAtTime(0.0001, at + fade); o.connect(a).connect(out); o.start(at); o.stop(at + fade + 0.01);
  }
}
/** Ruisen of schuiven: `path` = [[tijd van 0 tot 1, toonhoogte, sterkte], ...]. Geeft een functie die het eerder laat ophouden. */
function brush(ctx, out, at, long, path, q = 1.1, level = 2.6) {
  const src = ctx.createBufferSource(), band = ctx.createBiquadFilter(), amp = ctx.createGain();
  src.buffer = noise(ctx); src.loop = true; band.type = 'bandpass'; band.Q.value = q; amp.gain.setValueAtTime(0.0001, at); band.frequency.setValueAtTime(path[0][1], at);
  for (const [t, hz, g] of path) { band.frequency.linearRampToValueAtTime(hz, at + t * long + 0.001); amp.gain.linearRampToValueAtTime(Math.max(0.0001, g * level), at + t * long + 0.001); }
  src.connect(band).connect(amp).connect(out); src.start(at); src.stop(at + long + 0.02);
  return () => { const now = ctx.currentTime; amp.gain.cancelScheduledValues(now); amp.gain.setTargetAtTime(0, now, 0.02); };
}

const SHUT = { hit: [1500, 0.9, 0.02], tones: [[128, 0.75, 0.13], [415, 0.42, 0.07], [930, 0.26, 0.045], [2150, 0.12, 0.022]], slide: 1.35 };
const STOP = { hit: [2100, 0.4, 0.012], tones: [[260, 0.3, 0.07], [720, 0.24, 0.045], [1680, 0.13, 0.025]], slide: 1.15 };
const CLIP = { hit: [4300, 0.6, 0.008], tones: [[1450, 0.24, 0.024], [2850, 0.18, 0.016], [4900, 0.08, 0.01]] };
/** Een vouwtoestel dat dichtvalt: magneten trekken twee harde randen op elkaar. Kort, droog en helder, zonder dreun. */
const SNAP = { hit: [5200, 1.8, 0.007], tones: [[540, 0.24, 0.026], [1320, 0.42, 0.022], [2480, 0.48, 0.017], [3900, 0.32, 0.012], [6100, 0.12, 0.008]] };
const higher = ({ hit: [f, ...rest], tones }, by) => ({ hit: [f * by, ...rest], tones: tones.map(([hz, ...r]) => [hz * by, ...r]) });
/** Wat er klinkt als een onderdeel op zijn plek valt. */
const LAND = {
  cell: { hit: [700, 0.5, 0.03], tones: [[150, 0.6, 0.1], [330, 0.3, 0.06], [780, 0.1, 0.03]], slide: 1.3 },
  board: { hit: [3000, 0.4, 0.01], tones: [[560, 0.26, 0.045], [1240, 0.2, 0.03], [2700, 0.1, 0.018]] },
  part: { hit: [2600, 0.36, 0.01], tones: [[690, 0.22, 0.04], [1580, 0.17, 0.026]] },
  camera: { hit: [3600, 0.42, 0.009], tones: [[880, 0.24, 0.045], [2060, 0.18, 0.034], [3900, 0.08, 0.02]] },
  top: CLIP,
  screw: { hit: [6200, 0.24, 0.005], tones: [[3700, 0.1, 0.04], [5900, 0.07, 0.03]] },
};

/** Elk geluid: (ctx, uitgang, tijdstip, gegevens). */
export const SOUNDS = {
  /** Dichtklappen: het scharnier is bijna stil, en dan de klik van de magneten. De randen raken elkaar net niet tegelijk. Een Flip is kleiner en klikt hoger. */
  folding: (c, o, t) => brush(c, o, t, 0.85, [[0, 900, 0], [0.15, 1250, 0.012], [0.55, 1700, 0.02], [0.85, 1100, 0.01], [1, 800, 0]], 1.4),
  shut: (c, o, t, { flip }) => { const snap = higher(SNAP, flip ? 1.2 : 1); strike(c, o, t, snap, 0.78); strike(c, o, t + 0.0055, snap, 0.35); strike(c, o, t + 0.015, CLIP, 0.16); },
  unfolding: (c, o, t) => { strike(c, o, t, CLIP, 0.45); return brush(c, o, t + 0.01, 0.95, [[0, 700, 0], [0.12, 1000, 0.06], [0.5, 1500, 0.075], [1, 1900, 0]], 1.4); },
  open: (c, o, t) => { strike(c, o, t, STOP, 0.85); strike(c, o, t + 0.018, CLIP, 0.35); },
  /** Achterkant eraf: plakrand die loslaat, dan een plopje. Erop: drie klemmetjes snel na elkaar en een doffe tik. */
  off: (c, o, t) => { brush(c, o, t, 0.16, [[0, 1800, 0.02], [0.5, 2900, 0.11], [1, 3900, 0]], 0.9); strike(c, o, t + 0.12, { hit: [1700, 0.3, 0.018], tones: [[620, 0.34, 0.06], [1130, 0.12, 0.035]], slide: 0.55 }); },
  on: (c, o, t) => { [0, 0.024, 0.043].forEach((d, i) => strike(c, o, t + d, CLIP, 0.6 + i * 0.15)); strike(c, o, t + 0.062, STOP, 0.9); },
  /** Uit elkaar: een zucht lucht, en elk onderdeel dat loskomt geeft een zacht tikje. */
  apart: (c, o, t) => brush(c, o, t, 1.05, [[0, 420, 0], [0.22, 950, 0.1], [0.5, 1500, 0.075], [1, 2400, 0]], 0.8),
  gather: (c, o, t) => brush(c, o, t, 1, [[0, 2100, 0], [0.4, 1400, 0.05], [0.85, 800, 0.075], [1, 500, 0]], 0.8),
  loose: (c, o, t, { kind }) => strike(c, o, t, LAND[kind], kind === 'screw' ? 0.6 : 0.26),
  land: (c, o, t, { kind }) => { strike(c, o, t, LAND[kind], 0.85); if (kind === 'top' || kind === 'camera') strike(c, o, t + 0.019, CLIP, 0.4); },
  whole: (c, o, t) => { strike(c, o, t, SHUT, 0.8); strike(c, o, t + 0.014, CLIP, 0.7); },
};
const LONG = new Set(['folding', 'unfolding', 'apart', 'gather']), GAP = { screw: 0.05 };

/** allowed() zegt of er nu geluid mag klinken: aan in de instellingen, en de telefoon staat niet op stil. */
export function makeSound(allowed) {
  let ctx = null, out = null, hush = null, rest = 0, last = {}, next = 0;
  function build() {
    ctx = new (window.AudioContext ?? window.webkitAudioContext)({ latencyHint: 'interactive' });
    const press = ctx.createDynamicsCompressor(); press.threshold.value = -14; press.ratio.value = 5; press.attack.value = 0.002; press.release.value = 0.08;
    out = ctx.createGain(); out.gain.value = 0.78; out.connect(press).connect(ctx.destination);
  }
  function sound(name, data) {
    const now = ctx.currentTime + 0.004, key = `${name}${data.kind ?? ''}`;
    if (data.kind) { // veel onderdelen tegelijk: netjes achter elkaar, en niet te veel
      if (now - (last[key] ?? -1) < (GAP[data.kind] ?? 0.03) || next - now > 0.06) return;
      last[key] = now;
    }
    const at = data.kind ? Math.max(now, next) : now; if (data.kind) next = at + 0.014;
    let to = out; if (data.side && ctx.createStereoPanner) { to = ctx.createStereoPanner(); to.pan.value = Math.max(-0.6, Math.min(0.6, data.side)); to.connect(out); }
    if (LONG.has(name) || name === 'shut') hush?.(); const end = SOUNDS[name](ctx, to, at, data); if (LONG.has(name)) hush = end;
  }
  /** Even niets te horen? Dan gaat het geluid van de telefoon helemaal uit, dat scheelt stroom. */
  const idle = () => { clearTimeout(rest); rest = setTimeout(() => ctx.suspend().catch(() => {}), 2500); };
  document.addEventListener('visibilitychange', () => { if (document.hidden && ctx) { clearTimeout(rest); ctx.suspend().catch(() => {}); } });
  return {
    /** Zet het geluid vast klaar, bijvoorbeeld als een vinger een knop raakt: aanzetten duurt even. */
    wake() { try { if (!allowed()) return; if (!ctx) build(); if (ctx.state !== 'running') ctx.resume().catch(() => {}); idle(); } catch { /* geen geluid op dit toestel */ } },
    play(name, data = {}) {
      if (document.hidden || navigator.userActivation?.hasBeenActive === false || !allowed()) return; // een browser laat pas na een tik geluid toe
      try {
        if (!ctx) build();
        if (ctx.state === 'running') { sound(name, data); idle(); return; }
        const asked = performance.now(); ctx.resume().then(() => { if (performance.now() - asked < 400 && ctx.state === 'running') sound(name, data); idle(); }).catch(() => {}); // te laat? Dan liever stil
      } catch { /* geen geluid op dit toestel */ }
    },
  };
}
