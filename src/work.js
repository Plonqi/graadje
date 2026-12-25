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
/** Waar op een onderdeel je moet zijn, als deel van zijn breedte en hoogte. */
const SPOTS = { 'coil@stekker': [0.72, 0.25], 'cameras@stekker': [0.82, 0.5], 'cables@boven': [0.5, 0.1], 'cables@onder': [0.5, 0.9], 'battery@links': [0.3, 0.92], 'battery@rechts': [0.7, 0.92] };
const EDGES = { boven: (r) => [r.x0, r.y0, r.x1, r.y0], onder: (r) => [r.x0, r.y1, r.x1, r.y1], links: (r) => [r.x0, r.y0, r.x0, r.y1], rechts: (r) => [r.x1, r.y0, r.x1, r.y1] };
const inside = (p, r, m = 0) => p[0] > r.x0 - m && p[0] < r.x1 + m && p[1] > r.y0 - m && p[1] < r.y1 + m;
const near = (p, q, d) => !!q && Math.hypot(p[0] - q[0], p[1] - q[1]) <= d;
const NS = 'http://www.w3.org/2000/svg';

export class Work {
  constructor({ stage, tools, repair, svg, readout }) {
    Object.assign(this, { stage, tools, repair, svg, readout, temp: ROOM, look: null, cover: {}, down: null, raf: 0, shown: 0 });
  }

  /** Na elke verandering: zet het toestel erbij en houd de klok aan zolang de modus open is. */
  state(now, look) {
    const was = this.look; this.look = look; this.stage.applyRepair(look, now?.back || now?.done);
    if (!now) { this.temp = ROOM; this.cover = {}; this.down = null; this.svg.replaceChildren(); this.readout.hidden = true; cancelAnimationFrame(this.raf); this.raf = 0; this.tools.unstick(); return; }
    if (!now.history.length) { this.temp = ROOM; this.tools.unstick(); }
    if (was?.cup && !look.cup) this.tools.unstick();
    this.cover = {};
    if (!this.raf) { let t0 = performance.now(); const run = (t) => { this.tick(Math.min(0.1, (t - t0) / 1000)); t0 = t; if (this.repair.open) this.raf = requestAnimationFrame(run); else this.raf = 0; }; this.raf = requestAnimationFrame(run); }
  }

  /** Waar je voor dit ding van de handeling moet zijn, in px. */
  spot(item, does) {
    const { stage } = this, mid = (r, fx = 0.5, fy = 0.5) => r && [r.x0 + (r.x1 - r.x0) * fx, r.y0 + (r.y1 - r.y0) * fy];
    if (item === 'power') return mid(stage.outline(), 0.02, 0.445); // aan de linkerkant: we kijken op de achterkant
    if (does === 'zuig') return mid(stage.outline(), 0.5, 0.8);
    if (does === 'druk') return item.startsWith('back') ? mid(stage.outline(), 0.5, item.endsWith('boven') ? 0.2 : 0.8) : mid(stage.partBox(item));
    if (SPOTS[item]) return mid(stage.partBox(item.split('@')[0]), ...SPOTS[item]);
    if (does === 'vast') { const h = stage.homeSpot(item); return h && [h.x, h.y]; }
    return mid(stage.partBox(item));
  }
  /** Wat er nog moet van de handeling die aan de beurt is. */
  get left() { const n = this.repair.now; return n?.act ? n.act.items.filter((q) => !n.did.includes(q)) : []; }
  did(item) { this.down = null; this.held = null; return this.repair.did(item); }
  wrong(tool) { this.repair.say(`Pak eerst de ${tool}`); this.tools.hint(TOOL_ID[tool]); }

  /** Een aanraking van de werkbank. `tool`: wat je in je hand hebt (naam uit tools.js); `pts`: de punt ervan en je vinger. */
  pointer(phase, tool, pts) {
    if (!this.repair.open) return;
    const p = pts[pts.length - 1];
    if (phase === 'down') { this.down = { tool, pts, start: p, at: p, hold: null, drag: null, t: 0 }; this.begin(); return; }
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
    else if (does === 'trek') item = hit(0) ?? (this.tools.stuckAt && d.pts.some((p) => near(p, this.tools.stuckAt, 48)) ? 'back' : null);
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
      d.pull = Math.max(0, d.start[1] - d.at[1]);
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
    const d = this.down, r = this.stage.outline(), left = this.left;
    for (const item of left) {
      const where = item.split('@')[1], [x0, y0, x1, y1] = EDGES[where](r), flat = y0 === y1;
      for (const p of d.pts) {
        const off = Math.abs(flat ? p[1] - y0 : p[0] - x0), f = flat ? (p[0] - x0) / (x1 - x0) : (p[1] - y0) / (y1 - y0);
        if (off > 26 || f < -0.08 || f > 1.08) continue;
        if (d.tool !== need) return this.wrong(act.tool);
        if (act.do === 'snij' && this.temp < GLUE.stick) return this.repair.say('De lijm is weer koud: verwarm hem eerst');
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
      const r = this.stage.outline(), at = d.pts.find((p) => inside(p, { ...r, y0: (r.y0 + r.y1) / 2 }));
      if (at) { if (d.tool !== 'zuignap') return this.wrong('zuignap'); this.tools.stick('zuignap', () => { const o = this.stage.outline(); return [(o.x0 + o.x1) / 2, o.y0 + (o.y1 - o.y0) * 0.8 - (this.look?.peel ? 9 : 0)]; }); this.did('back'); }
      return;
    }
    if (!d.item) return;
    if (d.drag) {
      const r = this.stage.outline(), on = inside(d.at, r, -6), off = !inside(d.at, r, 4) || d.at[0] > this.stage.canvas.clientWidth - 18; // tegen de rand van het scherm is ook ernaast
      if (!cancel && d.does === 'til' && off) return void this.did(d.item);
      if (!cancel && d.does === 'draai' && off) return void this.did(d.item);
      if (!cancel && d.does === 'leg' && on) return void this.did(d.item);
      this.stage.dropPart(d.item);
      if (d.does === 'vast') this.repair.say('Zet hem in zijn gaatje en houd vast');
      else if (!cancel) this.repair.say(d.does === 'leg' ? 'Leg hem op de telefoon' : 'Sleep hem van de telefoon op de mat');
    } else if (d.does === 'draai' && !d.free) this.repair.say(d.done ? 'Sleep het schroefje naar de mat' : 'Houd vast tot het schroefje los is');
  }

  tick(dt) {
    const d = this.down, act = this.repair.now?.act, meter = d?.tool === 'meter' && d.pts.some((p) => inside(p, this.stage.outline(), 12));
    const heating = d?.tool === 'fohn' && d.pts.some((p) => inside(p, this.stage.outline(), 24));
    if (heating) this.temp += HEAT * dt * Math.max(0, 1 - this.temp / 170); else this.temp += (ROOM - this.temp) * COOL * dt;
    if (heating) this.repair.say(this.temp > 112 ? 'Veel te heet: haal de lijmverwarmer weg' : 'Aan het verwarmen: meet met de warmtemeter');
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
          if (d.does === 'draai') { d.done = true; d.free = true; d.hold = null; this.repair.say('Sleep het schroefje naar de mat'); }
          else this.did(d.item);
        }
      }
    }
    this.paint();
  }

  /** Lijm, lipjes, ringen en de voortgang van het vasthouden, over de telefoon heen. */
  paint() {
    const out = [], add = (tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); out.push(e); };
    const n = this.repair.now, look = this.look, act = n?.act; if (!n || !look || this.stage.bench < 0.98) return this.svg.replaceChildren();
    const r = this.stage.outline(), line = (where, cls, from = 0, to = 1) => { const [x0, y0, x1, y1] = EDGES[where](r), inx = where === 'links' ? 5 : where === 'rechts' ? -5 : 0, iny = where === 'boven' ? 5 : where === 'onder' ? -5 : 0, at = (f) => [x0 + (x1 - x0) * (0.04 + 0.92 * f) + inx, y0 + (y1 - y0) * (0.03 + 0.94 * f) + iny]; const a = at(from), b = at(to); add('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: cls }); };
    const open = look.out.includes('back'), covered = (where) => this.cover[`back@${where}`];
    for (const where in EDGES) {
      if (open && !look.clean.includes(where)) line(where, 'old');
      if (open && look.glue.includes(where)) line(where, 'new');
      if (look.cut.includes(where) && !open) line(where, 'cut');
      for (const i of covered(where) ?? []) line(where, act?.do === 'veeg' ? 'cut' : act?.do === 'plak' ? 'new' : 'cut', i / BINS, (i + 1) / BINS);
    }
    // De lipjes van de batterij zitten onderaan, zolang de batterij erin zit
    if (!look.out.includes('battery') && look.out.includes('cables')) for (const side of ['links', 'rechts']) {
      const q = this.spot(`battery@${side}`), d = this.down, long = look.tabs.includes(side) ? 34 : 13 + (d?.item === `battery@${side}` ? Math.min(34, d.pull ?? 0) : 0);
      if (q) add('rect', { x: q[0] - 9, y: q[1] - long + 8, width: 18, height: long, rx: 4, class: 'tab' });
    }
    if (act && ['knop', 'klik', 'druk', 'wip', 'lipje', 'zuig'].includes(act.do)) for (const item of this.left) { const q = this.spot(item, act.do); if (q) add('circle', { cx: q[0], cy: q[1], r: 17, class: 'aim' }); }
    const d = this.down, h = d?.hold;
    if (h?.t && d.item) { const q = this.spot(d.item, d.does), f = Math.min(1, h.t / HOLD[d.does]); if (q) add('circle', { cx: q[0], cy: q[1], r: 24, class: 'turn', pathLength: 100, 'stroke-dasharray': `${f * 100} 100`, transform: `rotate(-90 ${q[0]} ${q[1]})` }); }
    this.svg.replaceChildren(...out);
  }
}
