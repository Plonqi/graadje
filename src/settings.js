/* Het instellingenmenu: waarschuwen bij hitte, widgets, meten als de app dicht is, en updates. */
import mine from '../uitgave/versie.json';
import { partById, levelOf, rampCss, stateOf } from './heat.js';
import { DEFAULTS, INFO, TRACKS } from './info.js';
import { widgetEditor, el } from './widget.js';

const battery = partById('battery');
const names = (items) => { const s = items.map((id) => INFO.find((x) => x.id === id)?.name ?? '').join(' en ').toLowerCase(); return s[0].toUpperCase() + s.slice(1); };
const heatAt = (t) => rampCss(levelOf(battery, t));

export const toggle = (label, onclick) => { const b = el('button', { className: 'switch', onclick }, el('i')); b.setAttribute('role', 'switch'); b.setAttribute('aria-label', label); return b; };
function choice(label, options, onpick) {
  const box = el('div', { className: 'seg small' }, ...options.map(([value, name]) => { const b = el('button', { textContent: name, onclick: () => onpick(value) }); b.setAttribute('role', 'radio'); return b; }));
  box.setAttribute('role', 'radiogroup'); box.setAttribute('aria-label', label);
  return { box, set: (now) => options.forEach(([value], i) => { const b = box.children[i]; b.setAttribute('aria-checked', value === now); b.tabIndex = value === now ? 0 : -1; }) };
}

export function settingsMenu({ root, source, now, onTrack, onUpdate, sight = [], extra = [] }) {
  let S = source.settings();
  const save = (patch, tell = patch) => { S = { ...S, ...patch }; source.save(tell); refresh(); };

  /* Waarschuwen */
  const onOff = toggle('Waarschuwing bij hitte', () => { const alert = !S.alert; save({ alert }); if (alert && !S.allowed) source.askNotifications(); });
  const degrees = el('output'), state = el('small');
  const slider = el('input', { type: 'range', step: 1, oninput: () => paint(+slider.value), onchange: () => save({ limit: +slider.value }) });
  slider.setAttribute('aria-label', 'Waarschuw vanaf dit aantal graden');
  const step = (d) => { const b = el('button', { className: 'round step', textContent: d < 0 ? '−' : '+', onclick: () => save({ limit: Math.min(S.max, Math.max(S.min, S.limit + d)) }) }); b.setAttribute('aria-label', d < 0 ? 'Een graad lager' : 'Een graad hoger'); return b; };
  function paint(t) {
    degrees.textContent = `${t}°`; degrees.style.setProperty('--heat', heatAt(t)); slider.value = t; slider.setAttribute('aria-valuetext', `${t} graden`);
    const at = stateOf(levelOf(battery, t)).id;
    state.textContent = at === 'hot' ? 'Dit is al te heet voor een batterij' : at === 'warm' ? 'Warm, maar nog niet te heet' : 'Ook bij gewoon gebruik, dus vaak een melding';
  }
  const blocked = el('div', { className: 'notice' }, el('p', { textContent: 'Android houdt de meldingen van Graadje nog tegen.' }), el('button', { className: 'main', textContent: 'Meldingen toestaan', onclick: () => source.askNotifications() }));
  const tryIt = el('button', { className: 'soft', textContent: 'Probeer de melding', onclick: () => source.testAlert() });
  const alertBody = el('div', { className: 'body' }, el('div', { className: 'limit' }, step(-1), el('div', {}, degrees, state), step(1)), slider,
    el('p', { textContent: `Je krijgt één melding als je batterij zo warm wordt, met een tip. Pas als hij is afgekoeld, kan er een nieuwe komen. Een batterij is warm vanaf ${battery.warm}° en te heet vanaf ${battery.hot}°.` }), blocked, tryIt);

  /* Widgets */
  let wide = false; const chosen = { false: [...DEFAULTS.false], true: [...DEFAULTS.true] };
  const size = choice('Formaat', [[false, 'Klein'], [true, 'Breed']], (v) => { wide = v; build(); });
  const holder = el('div'), note = el('p', { className: 'note' }), placed = el('div', { className: 'placed' });
  const pin = el('button', { className: 'main', textContent: 'Zet op startscherm', onclick: () => { note.textContent = source.pin(wide, chosen[wide]) || ''; note.hidden = !note.textContent; } });
  let editor, editing = null, edit = null, listKey = '';
  function build() {
    editor = widgetEditor({ wide, items: chosen[wide], now, onChange: (items) => { chosen[wide] = items; } });
    holder.replaceChildren(editor.node); size.set(wide); note.hidden = true;
  }
  function list() {
    const key = JSON.stringify([S.widgets, editing]); if (key === listKey) return; listKey = key; edit = null;
    placed.replaceChildren(...(S.widgets.length ? [el('h3', { textContent: 'Op je startscherm' })] : []), ...S.widgets.map((w) => {
      const open = editing === w.id, b = el('button', { onclick: () => { editing = open ? null : w.id; list(); } }, el('span', {}, el('b', { textContent: w.wide ? 'Breed' : 'Klein' }), el('small', { textContent: names(w.items) })), el('em', { textContent: open ? 'Klaar' : 'Wijzig' }));
      b.setAttribute('aria-expanded', open);
      if (open) edit = widgetEditor({ wide: w.wide, items: w.items, now, preview: false, onChange: (items) => { w.items = items; source.setWidget(w.id, items); b.querySelector('small').textContent = names(items); } });
      return el('div', {}, b, ...(open ? [edit.node] : []));
    }));
  }

  /* Meten als de app dicht is */
  const often = choice('Hoe vaak meten', [[false, 'Elke 5 min'], [true, 'Elke minuut']], (live) => save({ live }));
  const why = el('p'), what = el('p');
  const chips = TRACKS.map(({ id, name }) => el('button', { textContent: name, onclick: () => { save({ track: TRACKS.map((x) => x.id).filter((x) => S.track.includes(x) !== (x === id)) }); onTrack?.(); } }));
  const tracks = el('div', { id: 'tracks', className: 'chips' }, ...chips); tracks.setAttribute('role', 'group'); tracks.setAttribute('aria-label', 'Wat Graadje bijhoudt');

  /* Updates */
  const auto = toggle('Zelf naar updates kijken op wifi', () => { const on = !(S.update?.auto ?? true); save({ update: { ...S.update, auto: on } }, { autoUpdate: on }); });
  const news = el('h4'), notes = el('p', { className: 'news' }), found = el('p');
  const get = el('button', { className: 'main', onclick: () => source.installUpdate() });
  const browser = el('button', { className: 'soft', textContent: 'Via de browser', onclick: () => source.openUpdate() });
  const tip = el('div', { className: 'notice' }, el('p', { textContent: 'Tip: zet Automatische blokkering even uit, anders houdt je telefoon de update tegen. Dat doe je bij Instellingen > Beveiliging en privacy. Zet hem daarna weer aan.' }));
  const look = el('button', { className: 'soft', textContent: 'Nu kijken', onclick: () => { const no = source.checkUpdate(); if (no) { found.textContent = no; return; } asked = true; S = { ...S, update: { ...S.update, state: 'bezig' } }; refresh(); } });
  let asked = false; // zelf op Nu kijken gedrukt: dan brengen we je naar de update toe
  function updates() {
    const u = S.update ?? { auto: true }, day = u.at && new Date(u.at), today = day && day.toDateString() === new Date().toDateString();
    const when = day ? ` Laatst gekeken: ${today ? 'vandaag' : day.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' })} om ${day.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' })}.` : '';
    auto.setAttribute('aria-checked', u.auto); about.textContent = u.auto ? 'Open je de app op wifi, dan kijkt Graadje één keer per dag of er een nieuwe versie is. Je metingen blijven op je telefoon.' : 'Graadje gaat nu alleen het internet op als je op Nu kijken drukt.';
    const step = u.ready ? u.install ?? '' : '';
    get.hidden = !u.ready; get.disabled = step === 'laden';
    get.textContent = step === 'laden' ? `Downloaden… ${u.percent}%` : step === 'fout' || step === 'gestopt' ? 'Opnieuw proberen' : 'Bijwerken';
    browser.hidden = !(step === 'fout' || step === 'gestopt'); tip.hidden = !(u.ready && u.samsung); news.textContent = u.ready ? `Versie ${u.latest} staat klaar` : `Nieuw in versie ${mine.versie}`;
    notes.textContent = u.ready ? u.notes ?? '' : mine.nieuw.map((line) => `- ${line}`).join('\n'); notes.hidden = !notes.textContent;
    look.disabled = u.state === 'bezig'; look.textContent = look.disabled ? 'Even kijken…' : 'Nu kijken';
    found.textContent = step === 'toestemming' ? 'Zet de schakelaar aan om Graadje updates te laten installeren, en ga dan terug.'
      : step === 'wacht' ? 'Android vraagt nu of je wilt bijwerken. Daarna sluit de app; open hem gewoon opnieuw.'
      : step === 'gestopt' ? 'Er is niets geïnstalleerd. Probeer het gerust opnieuw.'
      : step === 'fout' ? 'Bijwerken lukte niet. Probeer het opnieuw, of haal de update via de browser.'
      : u.state === 'fout' ? 'Kijken lukte niet. Heb je internet? Probeer het dan straks opnieuw.'
      : u.ready ? `Je hebt nu versie ${u.current}. Je instellingen en metingen blijven bewaard.`
        : u.state === 'goed' ? `Je hebt de nieuwste versie: ${u.current}.${when}` : u.current ? `Je hebt versie ${u.current}.${when}` : '';
    found.hidden = !found.textContent; auto.closest('.card').classList.toggle('first', !!u.ready); onUpdate?.(!!u.ready);
    if (asked && u.state !== 'bezig') {
      asked = false;
      // Het blok staat nu bovenaan; op de telefoon in beeld schuift #menu, anders het hele venster
      if (u.ready) for (const box of [root, root.closest('dialog')]) box?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
  const about = el('p');

  const card = (title, side, ...kids) => el('section', { className: 'card' }, el('div', { className: 'row' }, el('h3', { textContent: title }), side), ...kids);
  root.replaceChildren(
    card('Waarschuwing bij hitte', onOff, alertBody),
    ...sight,
    card('Widgets', size.box, el('div', { className: 'body' }, holder, S.canPin === false ? el('p', { textContent: 'Houd je startscherm ingedrukt, kies Widgets en zoek Graadje. Je kiest daarna wat erop komt.' }) : pin, note, placed)),
    card('Meten als de app dicht is', '', el('div', { className: 'body' }, el('h4', { textContent: 'Hoe vaak' }), often.box, why, el('h4', { textContent: 'Wat' }), tracks, what)),
    card('Updates', auto, el('div', { className: 'body' }, news, notes, tip, get, found, browser, look, about)), ...extra);

  function refresh() {
    onOff.setAttribute('aria-checked', S.alert); alertBody.hidden = !S.alert; blocked.hidden = S.allowed; tryIt.hidden = !S.allowed;
    slider.min = S.min; slider.max = S.max;
    slider.style.setProperty('--track', `linear-gradient(90deg, ${Array.from({ length: 6 }, (_, i) => heatAt(S.min + ((S.max - S.min) * i) / 5)).join(', ')})`);
    paint(S.limit); often.set(S.live);
    why.textContent = `${S.live ? 'Een waarschuwing en je widgets lopen hooguit een paar minuten achter. Dit kost iets meer batterij.' : 'Zuinig. Een waarschuwing en je widgets kunnen 5 minuten achterlopen.'} Ligt je telefoon lang stil, dan stelt Android het meten soms wat langer uit.`;
    chips.forEach((b, i) => b.setAttribute('aria-pressed', S.track.includes(TRACKS[i].id)));
    what.textContent = S.track.length ? `Wat je aantikt, zie je terug bij Verloop. ${S.track.some((x) => partById(x) && x !== 'battery') ? 'Van de meeste onderdelen is dat een schatting. ' : ''}De waarschuwing en je widgets meten altijd zelf wat ze nodig hebben.`
      : S.alert || S.widgets.length ? 'Er komt niets bij in Verloop. Graadje meet nu alleen voor je waarschuwing en widgets.' : 'Alles staat uit. Graadje meet nu niets als de app dicht is.';
    updates(); list();
  }
  build(); refresh();
  return {
    /** Opnieuw ophalen: na een keuze in een Android-venster, of als er een widget bij kwam. */
    reload() { S = source.settings(); refresh(); },
    show() { editor.show(); edit?.show(); },
    get now() { return S; },
  };
}
