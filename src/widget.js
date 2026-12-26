/* Kiezen wat er op een widget staat, met een voorbeeld ernaast. In de app en bij het plaatsen op het startscherm. */
import { t } from './taal.js';
import { INFO, infoOf } from './info.js';

export const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

/** now() geeft { parts, sample, peak }. */
export function widgetEditor({ wide, items, now, onChange, preview = true }) {
  const slots = [...items], cells = slots.map(() => ({ dot: el('i'), value: document.createTextNode('–'), label: el('span') }));
  const pill = el('div', { className: `widget${wide ? ' wide' : ''}` }, ...cells.map((c) => el('div', {}, el('b', {}, c.dot, c.value), c.label)));
  const picks = slots.map((id, i) => {
    const list = el('select', { onchange: () => { slots[i] = list.value; show(); onChange?.([...slots]); } }, ...INFO.map((x) => el('option', { value: x.id, textContent: x.name, selected: x.id === id })));
    return el('label', { className: 'pick' }, el('span', { textContent: wide ? [t('Links', 'Left'), t('Rechts', 'Right')][i] : t('Laat zien', 'Show') }), list,
      Object.assign(el('i', { className: 'chevron' }), { ariaHidden: 'true' }));
  });
  const node = el('div', { className: 'editor' }, ...(preview ? [el('div', { className: 'home' }, el('div', { className: `cells${wide ? ' wide' : ''}` }, pill))] : []), el('div', { className: 'picks' }, ...picks));
  function show() {
    const { parts, sample, peak } = now();
    slots.forEach((id, i) => {
      const { value, label, color } = infoOf(id, parts, sample, peak), c = cells[i];
      c.value.data = value; c.label.textContent = label; c.dot.hidden = !color; if (color) c.dot.style.background = `rgb(${color.join(' ')})`;
    });
  }
  show();
  return { node, show, items: () => [...slots] };
}
