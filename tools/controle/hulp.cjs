// Vindt Playwright, ook als het alleen op het systeem staat (zoals in een cloudsessie van Claude Code).
let playwright; try { playwright = require('playwright'); } catch { playwright = require('/opt/node22/lib/node_modules/playwright'); }
// In Nederlandse browsers, want de controles zoeken op Nederlandse tekst; taal.cjs vraagt zelf om Engels
const start = async (o) => { const b = await playwright.chromium.launch(o), nieuw = b.newContext.bind(b); b.newContext = (q) => nieuw({ locale: 'nl-NL', ...q }); return b; };
exports.kaal = { chromium: { launch: start } }; // voor intro.cjs: een browser waarin de intro nog moet komen
// De andere controles beginnen bij de app zelf, alsof de opening en de intro al zijn geweest. Schrijf hier niets in de opslag:
// doet een script dat al tijdens het laden, dan raakt Chromium bij herladen soms kwijt wat de app bewaarde
exports.playwright = { chromium: { async launch(o) {
  const b = await start(o), context = b.newContext.bind(b);
  b.newContext = async (q) => { const c = await context(q); await c.addInitScript(() => { window.graadjeStil = true; const get = Storage.prototype.getItem; Storage.prototype.getItem = function (k) { return k === 'intro-gezien' ? '1' : get.call(this, k); }; }); return c; };
  return b;
} } };
