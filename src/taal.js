/*
 * Nederlands of Engels. Zonder keuze volgt Graadje de taal van je telefoon: Nederlands als die op Nederlands staat, anders Engels.
 * In de Android-app beslist Lang.java, zodat de meldingen en widgets dezelfde taal spreken. Elke tekst staat
 * in beide talen op één plek: t('Batterij', 'Battery') in de code, en data-en naast het Nederlands in index.html.
 */
const KEY = 'graadje-taal', BACK = 'graadje-taal-net', page = typeof document !== 'undefined';
const app = page ? window.GraadjeNative ?? window.GraadjeWidget : null;

function find() {
  if (globalThis.graadjeTaal) return globalThis.graadjeTaal; // de tests kiezen zelf
  if (!page) return 'nl';
  if (app?.language) return app.language();
  let chosen = null; try { chosen = localStorage.getItem(KEY); } catch { /* geen opslag */ }
  return chosen ?? (/^nl\b/i.test(navigator.language) ? 'nl' : 'en');
}
export const LANG = find() === 'en' ? 'en' : 'nl';
/** Voor datums, tijden en komma's. */
export const LOCALE = LANG === 'en' ? 'en-GB' : 'nl-NL';
export const t = (nl, en) => (LANG === 'en' ? en : nl);

/** Zet de vaste teksten van de pagina om. */
export function translatePage() {
  document.documentElement.lang = LANG; if (LANG === 'nl') return;
  for (const e of document.querySelectorAll('[data-en]')) [...e.childNodes].filter((n) => n.nodeType === 3 && n.data.trim()).pop().data = e.dataset.en;
  for (const e of document.querySelectorAll('[data-en-label]')) e.setAttribute('aria-label', e.dataset.enLabel);
  for (const e of document.querySelectorAll('[data-en-hint]')) e.placeholder = e.dataset.enHint;
}

/** Andere taal: bewaar hem en begin de pagina opnieuw. */
export function setLanguage(lang) {
  if (lang === LANG) return;
  if (app?.setLanguage) app.setLanguage(lang); else try { localStorage.setItem(KEY, lang); } catch { return; } // zonder opslag kwam de oude taal terug
  try { sessionStorage.setItem(BACK, '1'); } catch { /* dan zie je de opening nog eens */ }
  location.reload();
}
/** Is de pagina net opnieuw begonnen door een andere taal? Antwoordt maar één keer ja. */
export function justSwitched() {
  try { const yes = sessionStorage.getItem(BACK) === '1'; sessionStorage.removeItem(BACK); return yes; } catch { return false; }
}
