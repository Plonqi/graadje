/*
 * Het infomenu: waar een toestel om bekend staat, een paar feitjes, en hoe dik, zwaar en
 * vol het is vergeleken met alle andere toestellen in Graadje. De teksten staan in facts.js.
 */
import { t, LANG, LOCALE } from './taal.js';
import { FACTS } from './facts.js';
import { PHONES } from './phones.js';
import { el } from './widget.js';

const own = LANG === 'en' ? 1 : 0;
const digits = (v, n = 0) => v.toLocaleString(LOCALE, { maximumFractionDigits: n });
const thick = (id) => PHONES.find((p) => p.id === id).size[2];
/** Naam, waarde bij een toestel en hoe je die schrijft. Een vouwtoestel telt dichtgeklapt. */
const SCALES = [
  [(p) => (p.fold ? t('Dikte, dichtgeklapt', 'Thickness, folded') : t('Dikte', 'Thickness')), thick, (v) => `${digits(v, 1)} mm`],
  [() => t('Gewicht', 'Weight'), (id) => FACTS[id].gram, (v) => t(`${digits(v)} gram`, `${digits(v)} grams`)],
  [() => t('Batterij', 'Battery'), (id) => FACTS[id].mah, (v) => `${digits(v)} mAh`],
];

export const hasStory = (phone) => phone.id in FACTS;

function scale(phone, [name, value, write]) {
  const all = Object.keys(FACTS).map(value), low = Math.min(...all), high = Math.max(...all), at = (v) => ((v - low) / (high - low)) * 100, mine = value(phone.id);
  const row = el('span', { className: 'among' }); row.setAttribute('aria-hidden', 'true');
  row.innerHTML = `<svg viewBox="0 0 100 18" preserveAspectRatio="none"><path d="${[...new Set(all)].map((v) => `M${at(v).toFixed(2)} 5V13`).join('')}"/></svg>`;
  const dot = el('i'); dot.style.left = `${at(mine)}%`; row.append(dot);
  return el('div', { className: 'scale' }, el('dt', { textContent: name(phone) }), el('dd', { textContent: write(mine) }), row);
}

/** Zet het verhaal van dit toestel in `box`. */
export function tellStory(box, phone) {
  const { since, known, tales } = FACTS[phone.id], [year, month] = since.split('-');
  const when = new Date(year, month - 1, 15).toLocaleDateString(LOCALE, { month: 'long', year: 'numeric' });
  box.replaceChildren(
    el('p', { className: 'known' }, el('small', { textContent: t('Hier staat hij om bekend', 'Claim to fame') }), known[own]),
    el('ul', { className: 'tales' }, ...tales.map((both, i) => { const [head, text] = both[own], li = el('li', {}, el('b', { textContent: head }), text); li.style.setProperty('--n', i); return li; })),
    el('dl', { className: 'scales' }, ...SCALES.map((s) => scale(phone, s))),
    el('p', { className: 'hint', textContent: t(`Aangekondigd in ${when}. Elk streepje is een andere telefoon in Graadje.`, `Announced in ${when}. Each line is another phone in Graadje.`) }),
  );
}
