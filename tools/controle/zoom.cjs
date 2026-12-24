// zoom.cjs map : inzoomen, schuiven en het oog bovenin
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const S = process.argv[2]; const ok = (n, v, x = '') => console.log(v ? 'goed' : 'FOUT', n, v ? '' : JSON.stringify(x));
(async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', hasTouch: true, isMobile: true })).newPage(); p.on('pageerror', (e) => ok(e.message, false));
  await p.goto(`file://${ROOT}/web/index.html`); await p.waitForTimeout(2500); const c = await p.context().newCDPSession(p), shot = (n) => p.screenshot({ path: `${S}/zo-${n}.png` });
  const T = (type, pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
  const drops = () => p.evaluate(() => [...document.querySelectorAll('.drop:not(.off) span')].map((e) => e.textContent)), los = () => p.evaluate(() => !document.getElementById('unzoom').hidden);
  await shot(0); const alle = (await drops()).length; ok('alle graden', alle >= 7, alle);
  await T('touchStart', [[180, 300]]); await T('touchStart', [[180, 300], [240, 360]]); for (let i = 1; i < 9; i++) await T('touchMove', [[180 - i * 9, 300 - i * 9], [240 + i * 9, 360 + i * 9]]); await T('touchEnd', []); await p.waitForTimeout(500);
  ok('knijpen zoomt in', await los()); const na = await drops(); ok('buiten beeld weg', na.length < alle && na.length > 0, na); ok('pagina zelf zoomt niet', await p.evaluate(() => visualViewport.scale === 1)); await shot(1);
  await T('touchStart', [[200, 300]]); for (let i = 1; i < 9; i++) await T('touchMove', [[200, 300 + i * 30]]); await T('touchEnd', []); await p.waitForTimeout(400); ok('schuiven toont andere delen', (await drops()).join() !== na.join(), await drops()); await shot(2);
  await p.click('#labels'); await p.waitForTimeout(400); ok('graden uit', (await drops()).length === 0); await shot(3);
  await p.click('#open-settings'); await p.waitForTimeout(500); const r = await p.evaluate(() => { const q = document.getElementById('settings').getBoundingClientRect(); return [q.left, q.top, q.width]; }); ok('instellingen passen ook ingezoomd', r[0] >= 0 && r[1] >= 0 && r[2] < 390 && r[2] > 300, r); await p.evaluate(() => { document.querySelector('[aria-label="Graden op de telefoon"]').scrollIntoView(); }); await shot(4);
  const sw = p.locator('#menu [aria-label="Graden op de telefoon"]'); ok('schakelaar volgt', await sw.getAttribute('aria-checked') === 'false'); await p.evaluate(() => window.graadjeBack()); await p.waitForTimeout(300); ok('nog ingezoomd', await los());
  ok('terugknop zoomt uit', await p.evaluate(() => window.graadjeBack()) && !(await los())); await p.waitForTimeout(300); await shot(5);
  await p.reload(); await p.waitForTimeout(2000); ok('onthouden', (await drops()).length === 0 && await p.getAttribute('#labels', 'aria-pressed') === 'false');
  await p.touchscreen.tap(130, 250); await p.waitForTimeout(80); await p.touchscreen.tap(130, 250); await p.waitForTimeout(400); ok('twee keer tikken', await los()); await p.click('#unzoom'); await p.waitForTimeout(300); ok('knop zoomt uit', !(await los()));
  await p.click('#labels'); await p.waitForTimeout(300); ok('graden weer aan', (await drops()).length === alle); await p.click('[data-view=outside]'); ok('geen oog bij buitenkant', !(await p.isVisible('#labels')));
  await p.mouse.move(130, 250); for (let i = 0; i < 12; i++) await p.mouse.wheel(0, -120); await p.waitForTimeout(500); await shot(6); ok('muiswiel', await los()); await b.close(); })();
