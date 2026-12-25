// reparatie.cjs map breedte hoogte : opent de reparatiemodus, loopt alle stappen door en sluit weer
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const [S, W, H] = [process.argv[2], +process.argv[3], +process.argv[4]];
const http = require('http'), fs = require('fs'), path = require('path');
const root = `${ROOT}/web`, T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const n = decodeURIComponent(q.url.split('?')[0]), f = path.join(root, n === '/' ? 'index.html' : n); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': T[path.extname(f)] || 'text/plain' }); r.end(d); } }); }).listen(0);
const ok = (n, v) => console.log(v ? 'goed ' : 'FOUT ', n);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: +process.argv[5] || 1, reducedMotion: 'reduce' })).newPage(); p.on('pageerror', (e) => ok(e.message, false));
  const start = async (id) => { await p.evaluate((i) => localStorage.setItem('graadje', JSON.stringify({ phone: i, view: 'inside' })), id); await p.reload(); await p.waitForTimeout(1500); };
  const shot = (n) => p.screenshot({ path: `${S}/reparatie-${W}x${H}-${n}.png` });
  const fits = () => p.evaluate(() => ['repair-name', 'repair-close', 'repair-card', 'repair-reset'].every((id) => { const e = document.getElementById(id), r = e.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2; return r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && e.scrollWidth <= e.clientWidth && (e.tagName !== 'BUTTON' || (r.height >= 44 && e.contains(document.elementFromPoint(x, y)))); }));
  const count = () => p.textContent('#repair-count');
  const next = async () => { await p.evaluate(() => document.getElementById('repair-next').click()); await p.waitForTimeout(150); }; // de knop voor het toetsenbord; met de vinger doe je alles zelf
  await p.goto(`http://localhost:${srv.address().port}/`);
  await start('s25'); ok('geen knop bij een toestel zonder stappen', !(await p.isVisible('#open-repair')));
  await start('s26'); ok('knop bij de S26', await p.isVisible('#open-repair')); await shot('knop');
  const look = () => p.evaluate(() => [document.querySelectorAll('.drop:not(.off)').length, document.querySelector('.drop:not(.off)').style.transform, getComputedStyle(document.getElementById('top')).visibility].join());
  const before = await look();
  await p.click('#open-repair'); await p.waitForTimeout(500);
  ok('modus open op stap 1', /^Stap 1 van/.test(await count())); ok('gewone knoppen zijn weg', !(await p.isVisible('#top')) && !(await p.isVisible('#views')) && !(await p.isVisible('.drop')));
  ok('alles past en is aan te tikken', await fits()); ok('opnieuw nog uit', await p.isDisabled('#repair-reset')); ok('geen knop om het voor je te doen', await p.evaluate(() => document.getElementById('repair-next').getBoundingClientRect().width <= 1)); await shot('stap1');
  if (W === 390 && H === 844) { // op het toestel zelf: tikken, en gereedschap erop slepen
    const [X, Y] = [280, 300], tool = (i) => p.evaluate((k) => { const r = document.querySelectorAll('#tools button')[k].getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, i);
    const drag = async (i) => { const [x, y] = await tool(i); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move((x + X) / 2, (y + Y) / 2, { steps: 3 }); await p.mouse.move(X, Y, { steps: 3 }); await p.mouse.up(); await p.waitForTimeout(400); };
    ok('vier stuks gereedschap op de werkbank', (await p.locator('#tools button').count()) === 4);
    await p.mouse.click(X, Y); await p.waitForTimeout(400); ok('zonder gereedschap gebeurt er niets', /^Stap 1 van/.test(await count()) && /Pak eerst de zuignap/.test(await p.textContent('#repair-tool')));
    await drag(0); ok('het pincet doet niets op de achterkant', /^Stap 1 van/.test(await count())); await p.evaluate(() => graadjeBack()); await p.waitForTimeout(300); ok('terugknop legt eerst het pincet terug', await p.isVisible('#repair-card'));
    await p.mouse.click(...await tool(3)); await p.waitForTimeout(500); await p.mouse.click(X, Y); await p.waitForTimeout(500); ok('met de zuignap in de hand trekt een tik de achterkant los', /^Stap 2 van/.test(await count()));
    await p.click('#repair-reset'); await p.waitForTimeout(400); await p.evaluate(() => graadjeBack()); await p.waitForTimeout(400);
    await drag(3); ok('de zuignap erheen slepen kan ook', /^Stap 2 van/.test(await count())); await p.waitForTimeout(700); await p.click('#repair-reset'); await p.waitForTimeout(300); await p.evaluate(() => graadjeBack()); await p.waitForTimeout(300);
  }
  const n = await p.locator('#repair-dots i').count();
  await next(); ok('verder naar stap 2', n < 2 || /^Stap 2 van/.test(await count()));
  await p.click('#repair-reset'); ok('opnieuw zet alles terug', /^Stap 1 van/.test(await count()));
  for (let i = 0; i < n; i++) { ok(`stap ${i + 1} past`, await fits()); if (/^Batterij eruit/.test(await p.textContent('#repair-title'))) ok('batterij met je vingers', (await p.textContent('#repair-tool')) === 'Met je vingers'); await next(); }
  await p.waitForTimeout(300); ok('elf stappen', n === 11); ok('klaar', (await p.textContent('#repair-next')) === 'Klaar' && await fits()); await shot('klaar');
  await p.click('#repair-reset'); ok('opnieuw begint bij stap 1', /^Stap 1 van/.test(await count()));
  await p.click('#repair-close'); await p.waitForTimeout(500); ok('op de mat ligt weer het gewone gereedschap', (await p.locator('#tools button').count()) <= 2); ok('sluiten zet alles terug zoals het was', !(await p.isVisible('#repair-card')) && (await look()) === before);
  await p.click('#open-repair'); ok('terugknop van Android sluit de modus', (await p.evaluate(() => graadjeBack())) && !(await p.isVisible('#repair-card')));
  await p.click('#open-repair'); await p.keyboard.press('Escape'); ok('Escape sluit de modus', !(await p.isVisible('#repair-card')));
  await b.close(); srv.close();
})();
