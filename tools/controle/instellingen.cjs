// instellingen.cjs map a|b : openen, sluiten en focus van de instellingen op de telefoon
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const S = process.argv[2], deel = process.argv[3];
const ok = (n, v, x = '') => console.log(v ? 'goed' : 'FOUT', n, v ? '' : JSON.stringify(x));
(async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: deel === 'b' ? 'reduce' : 'no-preference', hasTouch: true }), p = await c.newPage(); p.on('pageerror', (e) => ok(e.message, false));
  await p.goto(`file://${ROOT}/web/index.html`); await p.waitForTimeout(3000);
  const st = () => p.evaluate(() => { const d = document.getElementById('settings'); return { open: d.open, k: d.className, b: document.body.className, vis: getComputedStyle(document.getElementById('dock')).visibility }; });
  const dicht = async (n) => { for (let i = 0; i < 60; i++) { const s = await st(); if (s.k === 'panel' && s.b === 'liquid') return ok(n, s.vis === 'visible', s); await p.waitForTimeout(100); } ok(n, false, await st()); };
  const openW = async (n) => { for (let i = 0; i < 80; i++) { const v = await p.evaluate(() => { const d = document.getElementById('settings'); return d.open && d.classList.contains('run') && d.style.transform.startsWith('translate'); }); if (v) { await p.waitForTimeout(600); return ok(n, true); } await p.waitForTimeout(100); } ok(n, false, await st()); };
  if (deel === 'a') {
    await p.click('#open-settings'); await openW('gaat open'); const aan = () => p.evaluate(() => document.querySelector('#menu .switch').getAttribute('aria-checked'));
    const voor = await aan(); await p.click('#menu .switch >> nth=0'); ok('schakelaar werkt', (await aan()) !== voor);
    const sl = p.locator('#menu input[type=range]'), q = await sl.boundingBox(); await p.mouse.click(q.x + q.width * 0.8, q.y + q.height / 2); await p.waitForTimeout(100); ok('schuifje werkt', +(await sl.inputValue()) > 48, await sl.inputValue());
    await p.mouse.move(200, 500); await p.mouse.wheel(0, 500); await p.waitForTimeout(300); ok('scrollt', await p.evaluate(() => document.querySelector('#settings #menu').scrollTop > 200)); await p.screenshot({ path: `${S}/b1.png` });
    ok('terugknop', await p.evaluate(() => window.graadjeBack())); await p.waitForTimeout(150); await p.evaluate(() => document.getElementById('open-settings').click()); await openW('weer open tijdens het sluiten');
    ok('begint bovenaan', await p.evaluate(() => document.querySelector('#settings #menu').scrollTop === 0)); await p.mouse.click(195, 2); await dicht('tik ernaast sluit');
    await p.evaluate(() => document.getElementById('open-settings').click()); await p.waitForTimeout(250); await p.evaluate(() => window.graadjeBack()); await dicht('sluiten halverwege');
  } else {
    await p.click('#open-sheet'); await p.waitForTimeout(300); await p.click('#tab-history'); await p.waitForTimeout(200); await p.click('#open-tracks'); await openW('open vanuit Verloop');
    const t = await p.evaluate(() => { const q = document.getElementById('tracks').getBoundingClientRect(), d = document.getElementById('settings').getBoundingClientRect(); return [q.top, q.bottom, d.top, d.bottom, document.scrollingElement.scrollTop, document.body.scrollTop]; }); ok('Wat in beeld', t[0] > t[2] + 40 && t[1] < t[3], t); await p.screenshot({ path: `${S}/b2.png` });
    await p.keyboard.press('Escape'); await p.waitForTimeout(400); ok('paneel Verloop staat er weer', await p.evaluate(() => document.body.classList.contains('sheet-open') && document.activeElement.id === 'open-tracks'), await p.evaluate(() => [document.body.className, document.activeElement.id])); await p.evaluate(() => window.graadjeBack());
    await p.click('#open-settings'); await openW('open'); const sel = p.locator('#scene'); await sel.selectOption({ index: 1 }); await p.waitForTimeout(200); ok('voorbeeld kiezen', true);
    await p.setViewportSize({ width: 844, height: 390 }); await p.waitForTimeout(500); const r = await p.evaluate(() => { const q = document.getElementById('settings').getBoundingClientRect(); return [q.left, q.top, q.width, q.height]; }); ok('draaien van je toestel', r[2] > r[3] && r[2] > 600 && r[1] >= 0 && r[1] + r[3] <= 390, r); await p.screenshot({ path: `${S}/b3.png` });
    await p.keyboard.press('Escape'); await dicht('dicht');
    const f = await p.evaluate(() => new Promise((r) => { let n = 0; const g = WebGL2RenderingContext.prototype.drawElements; WebGL2RenderingContext.prototype.drawElements = function (...a) { n++; return g.apply(this, a); }; document.getElementById('open-settings').click(); setTimeout(() => { n = 0; setTimeout(() => r(n), 6500); }, 1200); })); ok('achter de instellingen wordt niets getekend', f === 0, f);
  }
  await b.close(); })();
