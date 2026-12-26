/* Het scherm dat Android opent als je een widget op je startscherm zet of aanpast (zie WidgetActivity.java). */
import { t, LANG } from './taal.js';
import { readParts } from './heat.js';
import { widgetEditor, el } from './widget.js';

document.documentElement.lang = LANG;
const app = window.GraadjeWidget, read = (text, other) => { try { return JSON.parse(text) ?? other; } catch { return other; } };
const { wide, items, peak } = read(app.read(), { wide: false, items: ['battery'] });
let sample = read(app.sample(), {});
const editor = widgetEditor({ wide, items, now: () => ({ parts: readParts(sample), sample, peak }) });
const done = el('button', { className: 'main', textContent: t('Klaar', 'Done'), onclick: () => app.done(editor.items().join()) });
document.querySelector('main').append(el('h2', { textContent: wide ? t('Wat wil je op deze brede widget?', 'What should this wide widget show?') : t('Wat wil je op deze widget?', 'What should this widget show?') }), editor.node, done);
document.body.onclick = (e) => e.target === document.body && app.close();
setInterval(() => { sample = read(app.sample(), sample); editor.show(); }, 3000);
