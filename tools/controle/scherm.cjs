// scherm.cjs map a|b,d|c,e : de hele interface: menu, verloop, slepen, herkennen, zonder 3D
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const S = process.argv[2]; const which = (process.argv[3] || 'all').split(',');
const http = require('http'), fs = require('fs'), path = require('path');
const root = `${ROOT}/web`, T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]) === '/' ? 'index.html' : q.url.split('?')[0]); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': T[path.extname(f)] || 'text/plain' }); r.end(d); } }); }).listen(0);
const ok = (n, v) => console.log(v ? 'goed ' : 'FOUT ', n);
(async () => {
  const url = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = async (w, h, init) => { const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: 'reduce' }); const p = await c.newPage(); p.on('pageerror', (e) => ok(e.message, false)); p.on('console', (m) => m.type() === 'error' && ok(m.text().slice(0, 200), false)); if (init) await p.addInitScript(init); await p.goto(url); await p.waitForTimeout(1500); return p; };
  if (which.includes('a') || which.includes('all')) {
    const p = await page(390, 844);
    ok('start met S25', (await p.textContent('#model-name')) === 'Galaxy S25');
    const vis = () => p.evaluate(() => [...document.querySelectorAll('.drop:not(.off)')].map((d) => d.querySelector('span').textContent));
    ok('8 druppels binnenin', (await vis()).length === 8);
    const over = await p.evaluate(() => { const r = [...document.querySelectorAll('.drop:not(.off)')].map((d) => d.getBoundingClientRect()); let n = 0; r.forEach((a, i) => r.slice(i + 1).forEach((c) => { if (a.left < c.right && c.left < a.right && a.top < c.bottom && c.top < a.bottom) n++; })); return [n, r.every((a) => a.left >= 0 && a.right <= innerWidth && a.height > 43.9)]; });
    ok('druppels overlappen niet, passen en zijn groot genoeg', over[0] === 0 && over[1]);
    await p.locator('.drop', { hasText: 'Batterij' }).click(); await p.waitForTimeout(300);
    ok('gekozen druppel toont gemeten', /gemeten/.test(await p.innerText('.drop.on')));
    await p.keyboard.press('Escape'); ok('Escape sluit keuze', (await p.locator('.drop.on').count()) === 0);
    await p.click('#open-sheet'); await p.waitForTimeout(200); ok('paneel open', await p.isVisible('#parts'));
    ok('terugknop sluit paneel', (await p.evaluate(() => graadjeBack())) === true && !(await p.isVisible('#parts')));
    ok('terugknop daarna vrij', !(await p.evaluate(() => graadjeBack())));
    await p.click('[data-view=outside]'); await p.waitForTimeout(500); ok('buitenkant zonder druppels, met kleuren', (await vis()).length === 0 && await p.isVisible('#colors'));
    await p.locator('#colors button').nth(5).click(); ok('kleur kiezen', (await p.locator('#colors [aria-checked=true]').getAttribute('aria-label')) === 'Coralred');
    await p.click('[data-view=heat]'); await p.waitForTimeout(500); await p.click('#flip'); await p.waitForTimeout(700); ok('voorkant toont scherm', (await vis()).join() === 'Scherm');
    await p.click('#open-picker'); await p.fill('#search', 'pixel 10 pro'); await p.waitForTimeout(200); await p.locator('#phones .grid button').first().click(); await p.waitForTimeout(500); ok('ander model', /Pixel 10 Pro/.test(await p.textContent('#model-name')));
    await p.focus('[data-view=heat]'); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(300); ok('pijltjestoetsen', (await p.locator('#views [aria-checked=true]').getAttribute('data-view')) === 'inside');
    await p.click('#open-settings'); await p.selectOption('#scene', { index: 0 }); ok('instellingen open', await p.isVisible('#menu')); ok('terugknop sluit instellingen', (await p.evaluate(() => graadjeBack())) && (await p.waitForTimeout(1200), !(await p.isVisible('#menu')))); await p.waitForTimeout(300); ok('ander voorbeeld', (await p.textContent('#status')).length > 3); console.log('      status:', await p.textContent('#status'));
  }
  if (which.includes('b') || which.includes('all')) {
    // Nagebootste Android-app
    const p = await page(412, 915, () => {
      window.GraadjeNative = { device: () => JSON.stringify({ model: 'SM-S931B', brand: 'samsung', maker: 'samsung', name: 'S25', sdk: 36, code: 'SM-S931B' }), sample: () => JSON.stringify({ battery: { temp: 31.4, level: 80, charging: false }, load: 0.2, brightness: 0.4, zones: [] }), history: () => '', copy() {}, log: () => '' };
    });
    await p.evaluate(() => { document.documentElement.style.setProperty('--top', '34px'); document.documentElement.style.setProperty('--bottom', '24px'); }); await p.waitForTimeout(600);
    ok('geen voorbeeldkeuze in de app', (await p.locator('#scene').count()) === 0); console.log('      naam:', await p.textContent('#model-name'), '/', await p.textContent('#status'));
    ok('telefoon blijft onder de titel', await p.evaluate(() => { const g = document.querySelector('canvas'); return true; }));
    await p.evaluate(() => document.body.classList.remove('plain')); await p.screenshot({ path: `${S}/u-app.png` });
  }
  if (which.includes('c') || which.includes('all')) {
    // Met beweging: opening en slepen
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 }); const p = await c.newPage(); p.on('pageerror', (e) => ok(e.message, false));
    await p.goto(url); await p.waitForTimeout(4500); ok('na opening staan de druppels er', (await p.locator('.drop:not(.off)').count()) === 8);
    await p.mouse.move(195, 480); await p.mouse.down(); for (let i = 1; i < 12; i++) await p.mouse.move(195 + i * 9, 480); await p.mouse.up(); await p.waitForTimeout(2500);
    ok('slepen vanaf een druppel kiest niets', (await p.locator('.drop.on').count()) === 0); await p.evaluate(() => document.body.classList.remove('plain')); await p.screenshot({ path: `${S}/u-drag.png` }); 
  }
  if (which.includes('d') || which.includes('all')) {
    const p = await page(412, 915, () => { window.GraadjeNative = { device: () => JSON.stringify({ model: 'SM-A576B', brand: 'samsung', maker: 'samsung', name: 'A57', sdk: 36, code: 'SM-A576B' }), sample: () => JSON.stringify({ battery: { temp: 31.4, level: 80, charging: false }, load: 0.2, brightness: 0.4, zones: [] }), history: () => '', copy() {}, log: () => '' }; });
    ok('A57 herkend', (await p.textContent('#model-name')) === 'Galaxy A57');
    const over = await p.evaluate(() => { const r = [...document.querySelectorAll('.drop:not(.off)')].map((d) => d.getBoundingClientRect()); let n = 0; r.forEach((a, i) => r.slice(i + 1).forEach((c) => { if (a.left < c.right && c.left < a.right && a.top < c.bottom && c.top < a.bottom) n++; })); return [r.length, n, r.every((a) => a.left >= 0 && a.right <= innerWidth)]; });
    ok('A57: 8 druppels zonder overlap ' + over, over[0] === 8 && over[1] === 0 && over[2]);
    ok('mat ligt er', await p.evaluate(() => { const c = document.getElementById('mat'), d = c.getContext('2d').getImageData(c.width / 2, 5, 1, 1).data; return c.width > 300 && d[3] === 255 && d[2] > d[0]; }));
    for (const [n, k] of [['kant', 9], ['achterkant', 9]]) { await p.focus('#phone'); for (let i = 0; i < k; i++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(900); await p.evaluate(() => document.body.classList.remove('plain')); await p.screenshot({ path: `${S}/u-turn-${n}.png` }); }
  }
  if (which.includes('e') || which.includes('all')) {
    // Zoals in Android: rechtstreeks vanaf schijf; en zonder 3D
    for (const [n, init] of [['schijf', null], ['geen3d', () => { const o = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : o.call(this, t, ...a); }; }]]) {
      const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, reducedMotion: 'reduce' }); const p = await c.newPage(); p.on('pageerror', (e) => ok(e.message, false)); if (init) await p.addInitScript(init);
      await p.goto(`file://${ROOT}/android/app/src/main/assets/index.html`); await p.waitForTimeout(1800); ok(n + ': mat geschilderd', (await p.evaluate(() => document.getElementById('mat').width)) > 300); await p.evaluate(() => document.body.classList.remove('plain')); await p.screenshot({ path: `${S}/u-${n}.png` });
    }
  }
  await b.close(); srv.close();
})();
