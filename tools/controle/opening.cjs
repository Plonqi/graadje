// opening.cjs map [deel a|b|c|d] [B H] : de openingsanimatie, op een eigen klok. a = duur en keuzes, b = terugkomen, c = overslaan en zonder beweging of 3D, d = nieuwe mensen
// opening.cjs map film B H id [weergave] [om de hoeveel beelden een foto] : maakt er foto's van
const { chromium } = require('./hulp.cjs').kaal, ROOT = require('path').resolve(__dirname, '../..'), [, , S, deel = 'a', W = 390, H = 844, id = 's25', view = 'inside', om = '10'] = process.argv;
const ok = (n, v) => console.log(v ? 'goed ' : 'FOUT ', n);
const klok = () => { // elk beeld precies 1/60 s, ook voor css
  let t = 1000, q = [], skew = 0; const seen = new WeakMap(), now = Date.now; window.requestAnimationFrame = (f) => { q.push(f); return q.length; }; performance.now = () => t; Date.now = () => now() + skew;
  const hold = () => { for (const a of document.getAnimations()) if (!seen.has(a)) { a.pause(); a.currentTime = 0; seen.set(a, 0); } };
  window.stap = async (n) => { for (let i = 0; i < n; i++) {
    t += 1000 / 60; hold(); for (const a of document.getAnimations()) { const at = seen.get(a) + 1000 / 60; seen.set(a, at); if (at >= a.effect.getComputedTiming().endTime) a.finish(); else a.currentTime = at; }
    const r = q; q = []; for (const f of r) f(t); hold(); await new Promise((k) => setTimeout(k)); } };
  new MutationObserver((_, o) => { if (document.querySelector('#opening i:last-child')) { hold(); o.disconnect(); } }).observe(document, { childList: true, subtree: true });
  window.weg = (ms) => { let h = true; Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); document.dispatchEvent(new Event('visibilitychange')); skew += ms; h = false; document.dispatchEvent(new Event('visibilitychange')); };
};
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const open = async (prefs, calm) => {
    const p = await (await b.newContext({ viewport: { width: +W, height: +H }, reducedMotion: calm ? 'reduce' : 'no-preference' })).newPage();
    p.on('pageerror', (e) => ok(e.message, false)); p.on('console', (m) => m.type() === 'error' && ok(m.text().slice(0, 200), false));
    if (prefs) { await p.goto(`file://${ROOT}/web/style.css`); await p.evaluate((q) => localStorage.setItem('graadje', q), JSON.stringify({ phone: id, ...prefs })); }
    if (!calm) await p.addInitScript(klok); await p.goto(`file://${ROOT}/web/index.html`); await p.waitForTimeout(1100); return p;
  };
  const stap = (p, n) => p.evaluate((n) => window.stap(n), n), bezig = (p) => p.evaluate(() => /opening|arriving|popping/.test(document.body.className));
  const graden = (p) => p.locator('.drop:not(.off)').count(), keuzes = (p) => p.evaluate(() => { const q = JSON.parse(localStorage.getItem('graadje')); return [q.view, q.labels].join(); });
  const klaar = async (p) => { let n = 0; while (n < 260 && await bezig(p)) { await stap(p, 5); n += 5; } return n / 60; };
  if (deel === 'film') {
    const p = await open({ view }); await klaar(p); await p.evaluate(() => weg(6 * 60e3)); // de tweede keer begint hij precies op beeld 0
    for (let i = 0, n = 0; i < 190; i += +om, n++) { await p.screenshot({ path: `${S}/open-${id}-${view}-${W}-${String(n).padStart(3, '0')}.png`, animations: 'allow' }); await stap(p, +om); }
  } else if (deel === 'a') {
    for (const [view, labels, n] of [['inside', true, 8], ['heat', false, 0], ['outside', true, 0]]) {
      const p = await open({ view, labels }); ok(`${view}: logo staat er, knoppen nog niet`, await p.isVisible('#opening .logo') && !(await p.isVisible('#open-settings')));
      const s = await klaar(p); ok(`${view}: klaar in ${s.toFixed(1)} s`, s > 1.5 && s <= 3); await stap(p, 40);
      ok(`${view}: keuzes en graden kloppen`, (await keuzes(p)) === `${view},${labels}` && (await graden(p)) === n && await p.isVisible('#open-settings') && !(await p.isVisible('#opening')));
      await p.screenshot({ path: `${S}/opening-${view}.png` }); await p.context().close();
    }
  } else if (deel === 'c') {
    for (const [hoe, doe, na] of [['tik', (p) => p.mouse.click(200, 300), 20], ['toets', (p) => p.keyboard.press('Enter'), 80], ['terugknop', (p) => p.evaluate(() => graadjeBack()), 66]]) {
      const p = await open({ view: 'inside' }); await stap(p, na); await doe(p); await stap(p, 2);
      ok(`${hoe} slaat over`, !(await bezig(p)) && (await graden(p)) === 8 && !(await p.isVisible('#opening'))); await stap(p, 60); ok(`${hoe}: blijft goed`, (await graden(p)) === 8 && await p.isVisible('#open-settings')); await p.context().close();
    }
  } else if (deel === 'b') {
    let p = await open({ view: 'inside' }); await klaar(p); ok('geen stappen voor wie Graadje al had', !(await p.isVisible('#intro')));
    await p.evaluate(() => weg(60e3)); ok('na een minuut weg: niets', !(await bezig(p)));
    await p.evaluate(() => weg(6 * 60e3)); ok('na zes minuten weg: opnieuw', (await bezig(p)) && await p.isVisible('#opening')); const s = await klaar(p); ok(`opnieuw klaar in ${s.toFixed(1)} s`, s > 1.5 && s <= 3); await stap(p, 40); ok('graden weer terug', (await graden(p)) === 8);
    await p.click('#open-settings'); await stap(p, 90); await p.evaluate(() => weg(6 * 60e3)); ok('niet met de instellingen open', !(await bezig(p))); await p.context().close();
  } else if (deel === 'd') {
    let p = await open(null); ok('nieuw: eerst het logo', await p.isVisible('#opening .logo')); let n = 0; while (n++ < 40 && !(await p.isVisible('#intro'))) await stap(p, 5); await stap(p, 60); ok('nieuw: dan de stappen', await p.isVisible('.card-intro') && !(await p.isVisible('#opening')));
    await p.waitForTimeout(400); await p.reload(); await p.waitForTimeout(1100); await stap(p, 150); ok('nieuw en niet afgemaakt: stappen komen terug', await p.isVisible('#intro')); await p.context().close();
  }
  if (deel === 'c') {
    let p = await open({ view: 'inside' }, true); ok('zonder beweging meteen de app', !(await bezig(p)) && (await graden(p)) === 8 && await p.isVisible('#open-settings')); await p.context().close();
    p = await (await b.newContext({ viewport: { width: +W, height: +H } })).newPage(); p.on('pageerror', (e) => ok(e.message, false)); await p.addInitScript(() => { const o = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : o.call(this, t, ...a); }; });
    await p.goto(`file://${ROOT}/web/index.html`); ok('zonder 3D: logo', await p.isVisible('#opening')); await p.waitForTimeout(3500); ok('zonder 3D: daarna de app', !(await bezig(p)) && await p.isVisible('#open-settings')); await p.context().close();
  }
  await b.close();
})();
