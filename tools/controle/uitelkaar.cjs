// uitelkaar.cjs map breedte hoogte toestellen : laat elk toestel uit elkaar zweven en weer in elkaar klikken, zoals de gebruiker dat doet
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const [S, w = 390, h = 844, list = 's26-ultra,iphone-17-pro'] = process.argv.slice(2);
const http = require('http'), fs = require('fs'), path = require('path');
const root = `${ROOT}/web`, T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0] === '/' ? 'index.html' : q.url.split('?')[0]); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': T[path.extname(f)] || 'text/plain' }); r.end(d); } }); }).listen(0);
const ok = (n, v) => console.log(v ? 'goed ' : 'FOUT ', n);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const item of list.split(',')) {
    const [id, open] = item.split('+'), c = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, reducedMotion: 'reduce' }), p = await c.newPage(); p.on('pageerror', (e) => ok(`${item}: ${e.message}`, false));
    await p.addInitScript((id) => { if (!localStorage.graadje) localStorage.graadje = JSON.stringify({ phone: id, view: 'inside' }); }, id);
    await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForTimeout(1500); if (open) { await p.click('#fold'); await p.waitForTimeout(400); }
    const spots = () => p.evaluate(() => [...document.querySelectorAll('.drop:not(.off)')].map((d) => { const r = d.getBoundingClientRect(); return [r.x, r.y, r.right, r.bottom].map(Math.round); })), before = await spots();
    await p.click('#apart'); await p.waitForTimeout(500); const loose = await spots();
    ok(`${item}: knop zegt In elkaar`, (await p.textContent('#apart-label')) === 'In elkaar' && (await p.getAttribute('#apart', 'aria-pressed')) === 'true');
    ok(`${item}: graden gaan mee en blijven in beeld`, loose.length === before.length && String(loose) !== String(before) && loose.every(([x, y, r, u]) => x >= 0 && r <= +w && y >= 0 && u <= +h));
    await p.screenshot({ path: `${S}/los-${item}-${w}.png` });
    await p.click('#apart'); await p.waitForTimeout(500); ok(`${item}: weer precies in elkaar`, String(await spots()) === String(before));
    await p.click('#apart'); await p.waitForTimeout(200); ok(`${item}: terugknop klikt hem in elkaar`, (await p.evaluate(() => graadjeBack())) && (await p.textContent('#apart-label')) === 'Uit elkaar' && !(await p.evaluate(() => graadjeBack())));
    await p.click('#apart'); await p.waitForTimeout(200); await p.click('[data-view=heat]'); await p.waitForTimeout(300); ok(`${item}: bij Warmte is de knop weg`, !(await p.isVisible('#apart'))); await p.click('[data-view=inside]'); await p.waitForTimeout(300);
    ok(`${item}: terug bij Binnenin zit alles in elkaar`, (await p.textContent('#apart-label')) === 'Uit elkaar' && String(await spots()) === String(before));
    await c.close();
  }
  if (list.includes('s26-ultra')) { // met beweging: zweeft, valt daarna stil, en klikt eerst dicht als de instellingen opengaan
    const c = await b.newContext({ viewport: { width: 300, height: 560 }, deviceScaleFactor: 1 }), p = await c.newPage(); p.on('pageerror', (e) => ok(e.message, false));
    await p.addInitScript(() => { window.beelden = 0; const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (f) => raf((t) => { window.beelden++; f(t); }); });
    await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForTimeout(3000); await p.click('#apart'); await p.waitForTimeout(700); await p.screenshot({ path: `${S}/onderweg.png` });
    let still = false; for (let i = 0; i < 40 && !still; i++) { await p.waitForTimeout(1500); const n = await p.evaluate(() => window.beelden); await p.waitForTimeout(700); still = (await p.evaluate(() => window.beelden)) === n; }
    ok('valt vanzelf stil', still);
    await p.click('#open-settings'); await p.waitForTimeout(6000); ok('instellingen gaan open', await p.isVisible('#menu')); ok('en alles zit weer in elkaar', (await p.textContent('#apart-label')) === 'Uit elkaar'); await c.close();
  }
  await b.close(); srv.close();
})();
