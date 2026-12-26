/* Het instellingenmenu: waarschuwen bij hitte, widgets, meten als de app dicht is, en updates. */
import { t, LOCALE } from './taal.js';
import mine from '../uitgave/versie.json';
import { partById, levelOf, rampCss, stateOf } from './heat.js';
import { DEFAULTS, INFO, TRACKS } from './info.js';
import { widgetEditor, el } from './widget.js';

const battery = partById('battery');
const names = (items) => { const s = items.map((id) => INFO.find((x) => x.id === id)?.name ?? '').join(t(' en ', ' and ')).toLowerCase(); return s[0].toUpperCase() + s.slice(1); };
const heatAt = (temp) => rampCss(levelOf(battery, temp));

export const toggle = (label, onclick) => { const b = el('button', { className: 'switch', onclick }, el('i')); b.setAttribute('role', 'switch'); b.setAttribute('aria-label', label); return b; };
export function choice(label, options, onpick) {
  const box = el('div', { className: 'seg small' }, ...options.map(([value, name]) => { const b = el('button', { textContent: name, onclick: () => onpick(value) }); b.setAttribute('role', 'radio'); return b; }));
  box.setAttribute('role', 'radiogroup'); box.setAttribute('aria-label', label);
  return { box, set: (now) => options.forEach(([value], i) => { const b = box.children[i]; b.setAttribute('aria-checked', value === now); b.tabIndex = value === now ? 0 : -1; }) };
}

export function settingsMenu({ root, source, now, onTrack, onUpdate, sight = [], extra = [] }) {
  let S = source.settings();
  const save = (patch, tell = patch) => { S = { ...S, ...patch }; source.save(tell); refresh(); };

  /* Waarschuwen */
  const onOff = toggle(t('Waarschuwing bij hitte', 'Heat alert'), () => { const alert = !S.alert; save({ alert }); if (alert && !S.allowed) source.askNotifications(); });
  const degrees = el('output'), state = el('small');
  const slider = el('input', { type: 'range', step: 1, oninput: () => paint(+slider.value), onchange: () => save({ limit: +slider.value }) });
  slider.setAttribute('aria-label', t('Waarschuw vanaf dit aantal graden', 'Alert from this temperature'));
  const step = (d) => { const b = el('button', { className: 'round step', textContent: d < 0 ? '−' : '+', onclick: () => save({ limit: Math.min(S.max, Math.max(S.min, S.limit + d)) }) }); b.setAttribute('aria-label', d < 0 ? t('Een graad lager', 'One degree lower') : t('Een graad hoger', 'One degree higher')); return b; };
  function paint(temp) {
    degrees.textContent = `${temp}°`; degrees.style.setProperty('--heat', heatAt(temp)); slider.value = temp; slider.setAttribute('aria-valuetext', `${temp} ${t('graden', 'degrees')}`);
    const at = stateOf(levelOf(battery, temp)).id;
    state.textContent = at === 'hot' ? t('Dit is al te heet voor een batterij', 'This is already too hot for a battery') : at === 'warm' ? t('Warm, maar nog niet te heet', 'Warm, but not too hot yet') : t('Ook bij gewoon gebruik, dus vaak een melding', 'Happens in normal use too, so expect frequent alerts');
  }
  const blocked = el('div', { className: 'notice' }, el('p', { textContent: t('Android houdt de meldingen van Graadje nog tegen.', 'Android is still blocking notifications from Graadje.') }), el('button', { className: 'main', textContent: t('Meldingen toestaan', 'Allow notifications'), onclick: () => source.askNotifications() }));
  const tryIt = el('button', { className: 'soft', textContent: t('Probeer de melding', 'Try the alert'), onclick: () => source.testAlert() });
  const alertBody = el('div', { className: 'body' }, el('div', { className: 'limit' }, step(-1), el('div', {}, degrees, state), step(1)), slider,
    el('p', { textContent: t(`Je krijgt één melding als je batterij zo warm wordt, met een tip. Pas als hij is afgekoeld, kan er een nieuwe komen. Een batterij is warm vanaf ${battery.warm}° en te heet vanaf ${battery.hot}°.`, `You get one alert when your battery gets this warm, with a tip. A new one can only come after it has cooled down. A battery is warm from ${battery.warm}° and too hot from ${battery.hot}°.`) }), blocked, tryIt);

  /* Widgets */
  let wide = false; const chosen = { false: [...DEFAULTS.false], true: [...DEFAULTS.true] };
  const size = choice(t('Formaat', 'Size'), [[false, t('Klein', 'Small')], [true, t('Breed', 'Wide')]], (v) => { wide = v; build(); });
  const holder = el('div'), note = el('p', { className: 'note' }), placed = el('div', { className: 'placed' });
  const pin = el('button', { className: 'main', textContent: t('Zet op startscherm', 'Add to home screen'), onclick: () => { note.textContent = source.pin(wide, chosen[wide]) || ''; note.hidden = !note.textContent; } });
  let editor, editing = null, edit = null, listKey = '';
  function build() {
    editor = widgetEditor({ wide, items: chosen[wide], now, onChange: (items) => { chosen[wide] = items; } });
    holder.replaceChildren(editor.node); size.set(wide); note.hidden = true;
  }
  function list() {
    const key = JSON.stringify([S.widgets, editing]); if (key === listKey) return; listKey = key; edit = null;
    placed.replaceChildren(...(S.widgets.length ? [el('h3', { textContent: t('Op je startscherm', 'On your home screen') })] : []), ...S.widgets.map((w) => {
      const open = editing === w.id, b = el('button', { onclick: () => { editing = open ? null : w.id; list(); } }, el('span', {}, el('b', { textContent: w.wide ? t('Breed', 'Wide') : t('Klein', 'Small') }), el('small', { textContent: names(w.items) })), el('em', { textContent: open ? t('Klaar', 'Done') : t('Wijzig', 'Edit') }));
      b.setAttribute('aria-expanded', open);
      if (open) edit = widgetEditor({ wide: w.wide, items: w.items, now, preview: false, onChange: (items) => { w.items = items; source.setWidget(w.id, items); b.querySelector('small').textContent = names(items); } });
      return el('div', {}, b, ...(open ? [edit.node] : []));
    }));
  }

  /* Meten als de app dicht is */
  const often = choice(t('Hoe vaak meten', 'How often to measure'), [[false, t('Elke 5 min', 'Every 5 min')], [true, t('Elke minuut', 'Every minute')]], (live) => save({ live }));
  const why = el('p'), what = el('p');
  const chips = TRACKS.map(({ id, name }) => el('button', { textContent: name, onclick: () => { save({ track: TRACKS.map((x) => x.id).filter((x) => S.track.includes(x) !== (x === id)) }); onTrack?.(); } }));
  const tracks = el('div', { id: 'tracks', className: 'chips' }, ...chips); tracks.setAttribute('role', 'group'); tracks.setAttribute('aria-label', t('Wat Graadje bijhoudt', 'What Graadje tracks'));

  /* Updates */
  const auto = toggle(t('Zelf naar updates kijken op wifi', 'Check for updates on Wi-Fi'), () => { const on = !(S.update?.auto ?? true); save({ update: { ...S.update, auto: on } }, { autoUpdate: on }); });
  const news = el('h4'), notes = el('p', { className: 'news' }), found = el('p');
  const get = el('button', { className: 'main', onclick: () => source.installUpdate() });
  const browser = el('button', { className: 'soft', textContent: t('Via de browser', 'Use the browser'), onclick: () => source.openUpdate() });
  const tip = el('div', { className: 'notice' }, el('p', { textContent: t('Tip: zet Automatische blokkering even uit, anders houdt je telefoon de update tegen. Dat doe je bij Instellingen > Beveiliging en privacy. Zet hem daarna weer aan.', 'Tip: turn off Auto Blocker for a moment, or your phone will block the update. You’ll find it in Settings > Security and privacy. Turn it back on afterwards.') }));
  const look = el('button', { className: 'soft', textContent: t('Nu kijken', 'Check now'), onclick: () => { const no = source.checkUpdate(); if (no) { found.textContent = no; return; } asked = true; S = { ...S, update: { ...S.update, state: 'bezig' } }; refresh(); } });
  let asked = false; // zelf op Nu kijken gedrukt: dan brengen we je naar de update toe
  function updates() {
    const u = S.update ?? { auto: true }, day = u.at && new Date(u.at), today = day && day.toDateString() === new Date().toDateString();
    const when = day ? ` ${t('Laatst gekeken', 'Last checked')}: ${today ? t('vandaag', 'today') : day.toLocaleDateString(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' })} ${t('om', 'at')} ${day.toLocaleTimeString(LOCALE, { hour: '2-digit', minute: '2-digit' })}.` : '';
    auto.setAttribute('aria-checked', u.auto); about.textContent = u.auto ? t('Open je de app op wifi, dan kijkt Graadje één keer per dag of er een nieuwe versie is. Je metingen blijven op je telefoon.', 'When you open the app on Wi-Fi, Graadje checks once a day for a new version. Your readings stay on your phone.') : t('Graadje gaat nu alleen het internet op als je op Nu kijken drukt.', 'Graadje now only goes online when you tap Check now.');
    const step = u.ready ? u.install ?? '' : '';
    get.hidden = !u.ready; get.disabled = step === 'laden';
    get.textContent = step === 'laden' ? `Downloaden… ${u.percent}%` : step === 'fout' || step === 'gestopt' ? t('Opnieuw proberen', 'Try again') : t('Bijwerken', 'Update');
    browser.hidden = !(step === 'fout' || step === 'gestopt'); tip.hidden = !(u.ready && u.samsung); news.textContent = u.ready ? t(`Versie ${u.latest} staat klaar`, `Version ${u.latest} is ready`) : t(`Nieuw in versie ${mine.versie}`, `New in version ${mine.versie}`);
    notes.textContent = u.ready ? u.notes ?? '' : (t(mine.nieuw, mine.new) ?? mine.nieuw).map((line) => `- ${line}`).join('\n'); notes.hidden = !notes.textContent;
    look.disabled = u.state === 'bezig'; look.textContent = look.disabled ? t('Even kijken…', 'Checking…') : t('Nu kijken', 'Check now');
    found.textContent = step === 'toestemming' ? t('Zet de schakelaar aan om Graadje updates te laten installeren, en ga dan terug.', 'Turn on the switch to let Graadje install updates, then go back.')
      : step === 'wacht' ? t('Android vraagt nu of je wilt bijwerken. Daarna sluit de app; open hem gewoon opnieuw.', 'Android will now ask if you want to update. The app then closes; just open it again.')
      : step === 'gestopt' ? t('Er is niets geïnstalleerd. Probeer het gerust opnieuw.', 'Nothing was installed. Feel free to try again.')
      : step === 'fout' ? t('Bijwerken lukte niet. Probeer het opnieuw, of haal de update via de browser.', 'The update didn’t work. Try again, or get it through the browser.')
      : u.state === 'fout' ? t('Kijken lukte niet. Heb je internet? Probeer het dan straks opnieuw.', 'Couldn’t check. If you’re online, try again later.')
      : u.ready ? t(`Je hebt nu versie ${u.current}. Je instellingen en metingen blijven bewaard.`, `You now have version ${u.current}. Your settings and readings are kept.`)
        : u.state === 'goed' ? `${t('Je hebt de nieuwste versie', 'You have the latest version')}: ${u.current}.${when}` : u.current ? `${t('Je hebt versie', 'You have version')} ${u.current}.${when}` : '';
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
    card(t('Waarschuwing bij hitte', 'Heat alert'), onOff, alertBody),
    ...sight,
    card('Widgets', size.box, el('div', { className: 'body' }, holder, S.canPin === false ? el('p', { textContent: t('Houd je startscherm ingedrukt, kies Widgets en zoek Graadje. Je kiest daarna wat erop komt.', 'Press and hold your home screen, choose Widgets and find Graadje. Then pick what it shows.') }) : pin, note, placed)),
    card(t('Meten als de app dicht is', 'Measuring when the app is closed'), '', el('div', { className: 'body' }, el('h4', { textContent: t('Hoe vaak', 'How often') }), often.box, why, el('h4', { textContent: t('Wat', 'What') }), tracks, what)),
    card('Updates', auto, el('div', { className: 'body' }, news, notes, tip, get, found, browser, look, about)), ...extra);

  function refresh() {
    onOff.setAttribute('aria-checked', S.alert); alertBody.hidden = !S.alert; blocked.hidden = S.allowed; tryIt.hidden = !S.allowed;
    slider.min = S.min; slider.max = S.max;
    slider.style.setProperty('--track', `linear-gradient(90deg, ${Array.from({ length: 6 }, (_, i) => heatAt(S.min + ((S.max - S.min) * i) / 5)).join(', ')})`);
    paint(S.limit); often.set(S.live);
    why.textContent = `${S.live ? t('Een waarschuwing en je widgets lopen hooguit een paar minuten achter. Dit kost iets meer batterij.', 'Alerts and widgets are at most a few minutes behind. This uses a little more battery.') : t('Zuinig. Een waarschuwing en je widgets kunnen 5 minuten achterlopen.', 'Saves battery. Alerts and widgets can be 5 minutes behind.')} ${t('Ligt je telefoon lang stil, dan stelt Android het meten soms wat langer uit.', 'If your phone lies still for a long time, Android may delay measuring a bit more.')}`;
    chips.forEach((b, i) => b.setAttribute('aria-pressed', S.track.includes(TRACKS[i].id)));
    what.textContent = S.track.length ? `${t('Wat je aantikt, zie je terug bij Verloop.', 'What you tap here shows up in History.')} ${S.track.some((x) => partById(x) && x !== 'battery') ? t('Van de meeste onderdelen is dat een schatting. ', 'For most parts this is an estimate. ') : ''}${t('De waarschuwing en je widgets meten altijd zelf wat ze nodig hebben.', 'The alert and your widgets always measure what they need themselves.')}`
      : S.alert || S.widgets.length ? t('Er komt niets bij in Verloop. Graadje meet nu alleen voor je waarschuwing en widgets.', 'Nothing is added to History. Graadje now only measures for your alert and widgets.') : t('Alles staat uit. Graadje meet nu niets als de app dicht is.', 'Everything is off. Graadje doesn’t measure while the app is closed.');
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
