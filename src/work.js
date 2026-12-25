/*
 * Wat je in de reparatiemodus met je vinger en het gereedschap doet: vasthouden, slepen, schuiven en wippen.
 * tools.js geeft hier elke aanraking van de werkbank door, ook die van gereedschap dat je erheen sleept.
 * Welke handeling aan de beurt is staat in repair-steps.js; is hij gelukt, dan hoort repair.js het met did().
 * Hier zit ook de temperatuur van de lijm, en wat er over de telefoon heen getekend wordt (lijm, lipjes, de meter).
 */
import { GLUE } from './repair-steps.js';

/** Naam in repair-steps.js naar het plaatje in tools.js. */
export const TOOL_ID = { zuignap: 'zuignap', schroevendraaier: 'schroevendraaier', spudger: 'nylon', pincet: 'pincet', lijmverwarmer: 'fohn', warmtemeter: 'meter', plectrum: 'plectrum', lijmrol: 'lijm' };

const ROOM = 21, HEAT = 14, COOL = 0.03, BINS = 8; // graden, graden per seconde, afkoelen, en in hoeveel stukjes een rand is verdeeld
const HOLD = { knop: 1.2, draai: 0.9, vast: 0.9, klik: 0.7, druk: 1.0 };
/** Hoe je het noemt, en wat je doet als je het vasthoudt. */
export const WORDS = { zuignap: 'de zuignap', schroevendraaier: 'de schroevendraaier', spudger: 'de spudger', pincet: 'het pincet', lijmverwarmer: 'de lijmverwarmer', warmtemeter: 'de warmtemeter', plectrum: 'het plectrum', lijmrol: 'de lijmrol' };
const HOW = {
  knop: 'Houd je vinger op de knop aan de zijkant', zuig: 'Tik onder op de achterkant', trek: 'Veeg vanaf de zuignap omhoog',
  snij: 'Schuif met je vinger langs de gestippelde randen', veeg: 'Veeg langs de gestippelde randen', plak: 'Rol langs de gestippelde randen',
  til: 'Sleep het onderdeel van de telefoon af', leg: 'Sleep het onderdeel terug op de telefoon', draai: 'Houd op een schroefje tot het los is, sleep het dan weg',
  vast: 'Sleep een schroefje in zijn gaatje en houd vast', wip: 'Veeg bij de stekker omhoog', lipje: 'Trek een lipje omhoog', klik: 'Houd op de stekker tot hij klikt', druk: 'Houd op de stip en druk aan',
};
/** Waar op een onderdeel je moet zijn, als deel van zijn breedte en hoogte. */
const SPOTS = { 'coil@stekker': [0.72, 0.25], 'cameras@stekker': [0.82, 0.5], 'cables@boven': [0.5, 0.1], 'cables@onder': [0.5, 0.9], 'battery@links': [0.3, 0.92], 'battery@rechts': [0.7, 0.92] };
const EDGES = { boven: (r) => [r.x0, r.y0, r.x1, r.y0], onder: (r) => [r.x0, r.y1, r.x1, r.y1], links: (r) => [r.x0, r.y0, r.x0, r.y1], rechts: (r) => [r.x1, r.y0, r.x1, r.y1] };
const inside = (p, r, m = 0) => p[0] > r.x0 - m && p[0] < r.x1 + m && p[1] > r.y0 - m && p[1] < r.y1 + m;
const near = (p, q, d) => !!q && Math.hypot(p[0] - q[0], p[1] - q[1]) <= d;
const NS = 'http://www.w3.org/2000/svg';

export class Work {
  constructor({ stage, tools, repair, svg, readout }) {
    Object.assign(this, { stage, tools, repair, svg, readout, temp: ROOM, look: null, cover: {}, down: null, raf: 0, shown: 0, time: 0, flourish: null, posed: null });
  }

  /** Na elke verandering: zet het toestel erbij en houd de klok aan zolang de modus open is. */
  state(now, look) {
    const was = this.look; this.look = look; this.stage.applyRepair(look, now?.back || now?.done);
    if (!now) { this.temp = ROOM; this.cover = {}; this.down = this.flourish = this.posed = null; this.svg.replaceChildren(); this.readout.hidden = true; cancelAnimationFrame(this.raf); this.raf = 0; this.tools.unstick(); return; }
    if (!now.history.length) { this.temp = ROOM; this.tools.unstick(); }
    if (was?.cup && !look.cup) this.tools.unstick();
    this.cover = {};
    if (!this.raf) { let t0 = performance.now(); const run = (t) => { this.tick(Math.min(0.1, (t - t0) / 1000)); t0 = t; if (this.repair.open) this.raf = requestAnimationFrame(run); else this.raf = 0; }; this.raf = requestAnimationFrame(run); }
  }

  /** Waar je voor dit ding van de handeling moet zijn, in px. */
  spot(item, does) {
    const { stage } = this;
    if (item === 'power') return stage.phonePoint(0.02, 0.445); // aan de linkerkant: we kijken op de achterkant
    if (does === 'zuig') return stage.phonePoint(0.5, 0.8);
    if (does === 'druk') return item.startsWith('back') ? stage.phonePoint(0.5, item.endsWith('boven') ? 0.2 : 0.8) : stage.partPoint(item);
    if (SPOTS[item]) return stage.partPoint(item.split('@')[0], ...SPOTS[item]);
    if (does === 'vast') { const h = stage.homeSpot(item); return h && [h.x, h.y]; }
    return stage.partPoint(item);
  }
  /** Hoeveel px een mm van de telefoon nu is, en welke kant op het scherm "omhoog" op de telefoon is. */
  get frame() {
    const a = this.stage.phonePoint(0.5, 0.6), b = this.stage.phonePoint(0.5, 0.4), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return { k: d / (0.2 * this.stage.size.H), up: [(b[0] - a[0]) / d, (b[1] - a[1]) / d], angle: Math.atan2(b[0] - a[0], a[1] - b[1]) };
  }
  /** Ligt dit punt op de telefoon (`m` px eromheen telt mee)? */
  onPhone(x, y, m = 10) { const p = this.stage.toPhone(x, y), { W, H } = this.stage.size, e = m / this.frame.k; return p.x > -e && p.x < W + e && p.y > -e && p.y < H + e; }
  /** Valt hier iets te doen? Zo niet, dan draai je de werkbank. */
  touches(x, y) {
    const act = this.repair.now?.act; if (this.onPhone(x, y, 16)) return true;
    if (this.tools.stuckAt && near([x, y], this.tools.stuckAt, 48)) return true;
    return !!act && (!!this.stage.partAt(x, y) || this.left.some((item) => !item.includes('@') && near([x, y], this.spot(item, act.do), 30)));
  }
  /** Wat er nog moet van de handeling die aan de beurt is. */
  get left() { const n = this.repair.now; return n?.act ? n.act.items.filter((q) => !n.did.includes(q)) : []; }
  did(item) {
    const tool = this.repair.now?.act?.tool, d = this.down; this.down = null;
    if (tool && d) this.flourish = { tool: TOOL_ID[tool], does: d.does, at: d.at, t: 0.45 }; // even nog bewegen: gelukt
    return this.repair.did(item);
  }
  wrong(tool) { this.repair.say(`Pak eerst de ${tool}`); this.tools.hint(TOOL_ID[tool]); }

  /** Een aanraking van de werkbank. `tool`: wat je in je hand hebt (naam uit tools.js); `pts`: de punt ervan en je vinger. */
  pointer(phase, tool, pts) {
    if (!this.repair.open) return;
    const p = pts[pts.length - 1];
    if (phase === 'down') { this.flourish = null; this.down = { tool, pts, start: p, at: p, hold: null, drag: null, t: 0 }; this.begin(); return; }
    const d = this.down; if (!d) return;
    d.pts = pts; d.at = p; d.tool = tool;
    if (phase === 'move') this.move(); else this.end(phase === 'cancel');
  }

  /** Wat begint hier? */
  begin() {
    const d = this.down, act = this.repair.now?.act; if (!act) return;
    const does = act.do, left = this.left, need = act.tool && TOOL_ID[act.tool], right = !need || d.tool === need;
    this.repair.say();
    const hit = (dist) => { for (const item of left) { const q = this.spot(item, does); for (const p of d.pts) if (near(p, q, dist)) return item; } return null; };
    const part = () => { for (const [x, y] of d.pts) { const id = this.stage.partAt(x, y); if (id) return id; } return null; };
    let item = null;
    if (does === 'knop') item = hit(34);
    else if (does === 'klik' || does === 'druk') item = hit(34);
    else if (does === 'wip' || does === 'lipje') item = hit(30);
    else if (does === 'trek') item = this.tools.stuckAt && d.pts.some((p) => near(p, this.tools.stuckAt, 48)) ? 'back' : null;
    else if (does === 'til' || does === 'leg' || does === 'draai' || does === 'vast') {
      const id = part(); item = left.includes(id) ? id : null;
      if (!item && does === 'til' && left.includes('back') && this.tools.stuckAt && d.pts.some((p) => near(p, this.tools.stuckAt, 48))) item = 'back';
      if (!item && id && (does === 'til' || does === 'leg')) this.stage.nudge(left);
    }
    if (!item) return;
    if (!right) { this.wrong(act.tool); return; }
    d.item = item; d.does = does;
    if (does === 'draai' && this.stage.phone.loose.find(item).free >= 1) d.free = true;
    else if (HOLD[does] && does !== 'vast') d.hold = { t: 0, at: this.spot(item, does) };
  }

  move() {
    const d = this.down, act = this.repair.now?.act; if (!act) return;
    const does = act.do, need = act.tool && TOOL_ID[act.tool];
    if (does === 'snij' || does === 'veeg' || does === 'plak') return this.slide(act, need);
    // Gereedschap dat je er zelf heen sleept, begint pas als het er is
    if (!d.item && d.tool && need) this.begin();
    if (!d.item) return;
    const far = Math.hypot(d.at[0] - d.start[0], d.at[1] - d.start[1]);
    if (d.does === 'wip') { if (far > 22) this.did(d.item); return; }
    if (d.does === 'lipje' || d.does === 'trek') {
      const { up } = this.frame; d.pull = Math.max(0, (d.at[0] - d.start[0]) * up[0] + (d.at[1] - d.start[1]) * up[1]); // omhoog langs de telefoon, hoe hij ook ligt
      if (d.pull > 56) this.did(d.item);
      return;
    }
    if (d.does === 'til' || d.does === 'leg' || d.does === 'vast' || (d.does === 'draai' && d.free)) {
      if (!d.drag && far < 9 && !d.free) return;
      d.drag = d.item; this.stage.dragPart(d.item, d.at[0], d.at[1]);
    }
    if (d.hold && d.hold.at && !d.pts.some((p) => near(p, d.hold.at, 40))) d.hold.t = 0;
  }

  /** Langs de randen: elke rand is in stukjes verdeeld, en bijna allemaal aanraken is genoeg. */
  slide(act, need) {
    const d = this.down, left = this.left, { k } = this.frame, { W, H } = this.stage.size;
    for (const item of left) {
      const where = item.split('@')[1], flat = where === 'boven' || where === 'onder';
      for (const p of d.pts) {
        const q = this.stage.toPhone(p[0], p[1]), off = Math.abs(flat ? q.y - (where === 'boven' ? 0 : H) : q.x - (where === 'links' ? 0 : W)) * k, f = flat ? q.fx : q.fy;
        if (off > 26 || f < -0.08 || f > 1.08) continue;
        if (d.tool !== need) return this.wrong(act.tool);
        if (act.do === 'snij' && this.temp < GLUE.stick) return this.repair.say('De lijm is weer koud: verwarm hem eerst');
        d.edge = where;
        const seen = (this.cover[item] ??= new Set()), bin = Math.min(BINS - 1, Math.max(0, Math.floor(f * BINS))), prev = d.last?.[item];
        for (let i = Math.min(bin, prev ?? bin); i <= Math.max(bin, prev ?? bin); i++) seen.add(i);
        (d.last ??= {})[item] = bin;
        if (seen.size >= BINS - 1) { this.repair.did(item); return; }
        break;
      }
    }
  }

  end(cancel) {
    const d = this.down; this.down = null; if (!d) return;
    const act = this.repair.now?.act; if (!act) return;
    if (act.do === 'zuig' && !cancel) {
      const at = d.pts.find((p) => this.onPhone(p[0], p[1], 0) && this.stage.toPhone(p[0], p[1]).fy > 0.5);
      if (at) { if (d.tool !== 'zuignap') return this.wrong('zuignap'); this.down = null; this.tools.stick('zuignap', () => { const [x, y] = this.stage.phonePoint(0.5, 0.8); return [x, y - (this.look?.peel ? 9 : 0)]; }); this.repair.did('back'); }
      return;
    }
    if (!d.item) return;
    if (d.drag) {
      const on = this.onPhone(d.at[0], d.at[1], -6), off = !this.onPhone(d.at[0], d.at[1], 4) || d.at[0] > this.stage.canvas.clientWidth - 18; // tegen de rand van het scherm is ook ernaast
      if (!cancel && d.does === 'til' && off) return void this.did(d.item);
      if (!cancel && d.does === 'draai' && off) return void this.did(d.item);
      if (!cancel && d.does === 'leg' && on) return void this.did(d.item);
      this.stage.dropPart(d.item);
      if (d.does === 'vast') this.repair.say('Zet hem in zijn gaatje en houd vast');
      else if (!cancel) this.repair.say(d.does === 'leg' ? 'Leg hem op de telefoon' : 'Sleep hem van de telefoon op de mat');
    } else if (d.does === 'draai' && !d.free) this.repair.say(d.done ? 'Sleep het schroefje naar de mat' : 'Houd vast tot het schroefje los is');
  }

  tick(dt) {
    this.time += dt;
    const d = this.down, act = this.repair.now?.act, on = (m) => d.pts.find((p) => this.onPhone(p[0], p[1], m));
    const meter = d?.tool === 'meter' && !!on(12), heating = d?.tool === 'fohn' && !!on(24);
    if (heating) this.temp += HEAT * dt * Math.max(0, 1 - this.temp / 170); else this.temp += (ROOM - this.temp) * COOL * dt;
    if (heating) this.repair.say(this.temp > 112 ? 'Veel te heet: haal de lijmverwarmer weg' : 'Aan het verwarmen: meet straks met de warmtemeter');
    if (meter) {
      this.shown = 1.6; const t = Math.round(this.temp), good = t >= GLUE.min && t <= GLUE.max;
      this.readout.textContent = `${t} °C`; this.readout.dataset.is = good ? 'goed' : t < GLUE.min ? 'koud' : 'heet';
      const p = d.pts[d.pts.length - 1]; this.readout.style.translate = `${Math.round(p[0])}px ${Math.round(p[1] - 70)}px`;
      if (act?.do === 'warm') { d.aim = (d.aim ?? 0) + dt; if (d.aim > 0.6) { if (good) { this.repair.did('back'); d.aim = 0; } else this.repair.say(t < GLUE.min ? `${t} °C: nog te koud, verwarm langer` : `${t} °C: te heet, wacht even`); } }
    } else this.shown -= dt;
    this.readout.hidden = this.shown <= 0;
    // Vasthouden
    if (d?.item && act) {
      const h = d.does === 'vast' ? (d.drag && d.pts.some((p) => near(p, this.spot(d.item, 'vast'), 30)) ? (d.hold ??= { t: 0 }) : (d.hold = null)) : d.hold;
      if (h && !d.done) {
        h.t += dt; const f = Math.min(1, h.t / HOLD[d.does]);
        if (d.does === 'draai') this.stage.unscrew(d.item, f);
        if (f >= 1) {
          if (d.does === 'draai') { d.done = true; d.free = true; d.hold = null; this.repair.say('Los: sleep het schroefje naar de mat'); }
          else this.did(d.item);
        }
      }
    }
    this.move3d(dt); this.paint();
    if (!d) { this.quiet = (this.quiet ?? 0) + dt; if (this.quiet > 2.2) this.repair.say(); this.repair.refresh(); } else this.quiet = 0; // een bericht blijft even staan
  }

  /** Het gereedschap beweegt terwijl je ermee bezig bent. */
  move3d(dt) {
    const d = this.down, t = this.time, f = this.flourish, wave = (speed, by) => Math.sin(t * speed) * by;
    let tool = null, pose = null;
    const use = (id, at, does, held) => {
      const [x, y] = at;
      if (id === 'fohn') return { x: x + wave(5, 9), y: y + 34 + wave(7, 3), turn: -0.5 + wave(5, 0.07) };
      if (id === 'meter') return { x: x + 24 + wave(2, 1), y: y + 44, turn: -0.45 };
      if (id === 'schroevendraaier') return { x, y, turn: 0.55, squeeze: held ? 1 + wave(30, 0.14) : 1 }; // de ribbels van het handvat draaien voorbij
      if (id === 'nylon') return { x: x + wave(16, 2), y, turn: 0.7 + wave(13, 0.22) }; // wippen
      if (id === 'pincet') return { x, y, turn: 0.5 + wave(9, 0.03), squeeze: held ? 0.72 : 0.86 + wave(14, 0.14) };
      if (id === 'plectrum') return { x, y, turn: ({ boven: 3.14, onder: 0, links: 1.57, rechts: -1.57 }[this.down?.edge] ?? 0) + wave(18, 0.22) };
      if (id === 'lijm') return { x, y, turn: (x + y) / 14 }; // hij rolt mee
      return null;
    };
    if (d?.tool && d.tool !== 'zuignap') {
      const at = d.pts[d.pts.length - 1], spot = d.item && (d.does === 'draai' || d.does === 'vast') && !d.drag ? this.spot(d.item, d.does) : null;
      const busy = this.onPhone(at[0], at[1], 30) || !!d.item;
      if (busy) { tool = d.tool; pose = use(d.tool, spot ?? (d.drag && d.does !== 'vast' ? at : at), d.does, !!d.hold || !!d.drag); }
    }
    if (f) { f.t -= dt; if (f.t <= 0) this.flourish = null; else if (!pose && this.tools.hand === f.tool) { tool = f.tool; pose = use(f.tool, f.at, f.does, false); } }
    if (this.tools.stuckAt) this.tools.pose('zuignap', null);
    if (this.posed && this.posed !== tool) this.tools.pose(this.posed, null);
    this.posed = pose ? tool : null; if (pose) this.tools.pose(tool, pose);
  }

  /** Lijm, lipjes, wijzers en wat het gereedschap doet, over de telefoon en de mat heen. */
  paint() {
    const out = [], add = (tag, at, text) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (text) e.textContent = text; out.push(e); };
    const n = this.repair.now, look = this.look, act = n?.act; if (!n || !look || this.stage.bench < 0.98) return this.svg.replaceChildren();
    const { up, angle, k } = this.frame, { W, H } = this.stage.size, d = this.down, t = this.time;
    const line = (where, cls, from = 0, to = 1) => {
      const flat = where === 'boven' || where === 'onder', in_ = 5 / k, at = (f) => (flat ? this.stage.phonePoint(0.04 + 0.92 * f, where === 'boven' ? in_ / H : 1 - in_ / H) : this.stage.phonePoint(where === 'links' ? in_ / W : 1 - in_ / W, 0.03 + 0.94 * f));
      const a = at(from), b = at(to); add('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: cls });
    };
    const open = look.out.includes('back');
    for (const where of ['boven', 'onder', 'links', 'rechts']) {
      if (open && !look.clean.includes(where)) line(where, 'old');
      if (open && look.glue.includes(where)) line(where, 'new');
      if (look.cut.includes(where) && !open) line(where, 'cut');
      if (act && ['snij', 'veeg', 'plak'].includes(act.do) && this.left.includes(`back@${where}`)) line(where, 'guide'); // hier nog langs
      for (const i of this.cover[`back@${where}`] ?? []) line(where, act?.do === 'plak' ? 'new' : 'cut', i / BINS, (i + 1) / BINS);
    }
    // De lipjes van de batterij zitten onderaan, zolang de batterij erin zit
    if (!look.out.includes('battery') && look.out.includes('cables')) for (const side of ['links', 'rechts']) {
      const q = this.spot(`battery@${side}`), long = look.tabs.includes(side) ? 34 : 13 + (d?.item === `battery@${side}` ? Math.min(34, d.pull ?? 0) : 0);
      if (q) add('rect', { x: q[0] - 9, y: q[1] - long + 8, width: 18, height: long, rx: 4, class: 'tab', transform: `rotate(${(angle * 180) / Math.PI} ${q[0]} ${q[1]})` });
    }
    // Ringen op de plek waar je moet zijn, en een pijl als je moet vegen
    if (act && ['knop', 'klik', 'druk', 'wip', 'lipje', 'zuig', 'trek'].includes(act.do)) for (const item of this.left) {
      const q = act.do === 'trek' ? this.tools.stuckAt : this.spot(item, act.do); if (!q) continue;
      add('circle', { cx: q[0], cy: q[1], r: act.do === 'trek' ? 34 : 17, class: 'aim' });
      if (['wip', 'lipje', 'trek'].includes(act.do)) { const s = act.do === 'trek' ? 40 : 22, a = [q[0] + up[0] * s, q[1] + up[1] * s], b = [q[0] + up[0] * (s + 30), q[1] + up[1] * (s + 30)], side = [-up[1], up[0]]; add('path', { d: `M${a}L${b}M${b[0] - up[0] * 9 + side[0] * 8},${b[1] - up[1] * 9 + side[1] * 8}L${b}L${b[0] - up[0] * 9 - side[0] * 8},${b[1] - up[1] * 9 - side[1] * 8}`, class: 'arrow' }); }
    }
    const h = d?.hold;
    if (h?.t && d.item) {
      const q = this.spot(d.item, d.does), f = Math.min(1, h.t / HOLD[d.does]);
      if (q) add('circle', { cx: q[0], cy: q[1], r: 24, class: 'turn', pathLength: 100, 'stroke-dasharray': `${f * 100} 100`, transform: `rotate(-90 ${q[0]} ${q[1]})` });
      if (q && (d.does === 'draai' || d.does === 'vast')) add('path', { d: `M${q[0] - 12},${q[1]}a12,12 0 1 1 12,12m-5,-5l5,5l-5,5`, class: 'spin', transform: `rotate(${(t * (d.does === 'draai' ? -420 : 420)) % 360} ${q[0]} ${q[1]})` });
    }
    // Wat er uit het gereedschap komt
    if (d && this.posed === d.tool) {
      const [x, y] = d.pts[d.pts.length - 1];
      if (d.tool === 'fohn') { add('circle', { cx: x, cy: y, r: 30 + Math.sin(t * 9) * 4, class: 'heat' }); for (let i = 0; i < 5; i++) { const q = (t * 1.6 + i / 5) % 1, a = -2.1 + i * 0.26; add('circle', { cx: x + Math.cos(a) * q * 46, cy: y + Math.sin(a) * q * 46, r: 3 + q * 7, class: 'air', opacity: (1 - q) * 0.8 }); } }
      if (d.tool === 'meter') { add('line', { x1: x + 16, y1: y + 30, x2: x, y2: y, class: 'laser' }); add('circle', { cx: x, cy: y, r: 3.5 + Math.sin(t * 12), class: 'dot' }); }
    }
    // Het gereedschap dat je nodig hebt licht op, met zijn naam erbij
    const want = act?.do === 'warm' ? (this.temp < GLUE.min ? 'lijmverwarmer' : 'warmtemeter') : act?.tool;
    for (const tool of this.tools.list) {
      const id = tool.spot.id, held = this.tools.hand === id && !d, wanted = want && TOOL_ID[want] === id && !held && !d; if (!held && !wanted) continue; // de kaart noemt hem al bij naam
      const at = tool.up && !tool.home ? tool : tool.spot, len = tool.spot.len, wide = tool.spot.wide;
      add('ellipse', { cx: at.x, cy: at.y, rx: wide ? len * 0.7 : 17, ry: wide ? len * 0.7 : len * 0.56, class: held ? 'held' : 'want', transform: `rotate(${(at.turn * 180) / Math.PI} ${at.x} ${at.y})` });
      add('text', { x: Math.max(34, at.x), y: at.y - (wide ? len * 0.7 : len * 0.56) - 6, class: 'name' }, held ? 'Vast' : 'Pak deze');
    }
    this.svg.replaceChildren(...out);
  }
  /** Wat je nu moet doen, in twee stapjes als er gereedschap bij hoort. */
  how() {
    const act = this.repair.now?.act; if (!act) return null;
    if (act.do === 'warm') return this.temp < GLUE.min ? (this.tools.hand === 'fohn' ? 'Houd je vinger op de telefoon en verwarm' : 'Tik op de lijmverwarmer op de mat') : (this.tools.hand === 'meter' ? 'Houd je vinger op de telefoon en meet' : 'Warm. Tik nu op de warmtemeter');
    return act.tool && this.tools.hand !== TOOL_ID[act.tool] ? `Tik op ${WORDS[act.tool]} op de mat` : HOW[act.do];
  }
}
