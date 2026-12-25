// gereedschap.cjs map breedte hoogte : gereedschap oppakken, meenemen en terugleggen met aanraken en toetsenbord
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const [S, w = 390, h = 844] = process.argv.slice(2); const ok = (n, v, x = '') => console.log(v ? 'goed' : 'FOUT', n, v ? '' : JSON.stringify(x));
(async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: +w, height: +h }, reducedMotion: 'reduce', hasTouch: true, isMobile: true })).newPage(); p.on('pageerror', (e) => ok(e.message, false));
  await p.goto(`file://${ROOT}/web/index.html`); await p.waitForTimeout(2500); const c = await p.context().newCDPSession(p), shot = (n) => p.screenshot({ path: `${S}/ge-${w}-${n}.png` });
  const T = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const drag = async (x, y, x2, y2) => { await T('touchStart', x, y); for (let i = 1; i < 7; i++) await T('touchMove', x + ((x2 - x) * i) / 6, y + ((y2 - y) * i) / 6); await T('touchEnd'); await p.waitForTimeout(400); };
  const vast = () => p.evaluate(() => [...document.querySelectorAll('#tools button')].map((e) => e.getAttribute('aria-pressed') === 'true')), is = async (n, ...v) => { const nu = await vast(); ok(n, nu.join() === v.join(), nu); };
  // Een stempel van de mat, en waar de graden hangen: draait de telefoon, dan schuiven die
  const mat = () => p.evaluate(() => { const m = document.getElementById('mat'), d = m.getContext('2d').getImageData(0, 0, m.width, m.height).data; let s = 7; for (let i = 0; i < d.length; i += 4) s = (s * 31 + d[i] * 3 + d[i + 1] * 5 + d[i + 2]) | 0; return s; });
  const stand = () => p.evaluate(() => [...document.querySelectorAll('.drop')].map((e) => e.style.transform).join());
  const at = await p.evaluate(() => [...document.querySelectorAll('#tools button')].map((e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));
  const n = at.length, no = Array(n).fill(false), [x, y] = at[0], one = [true, ...no.slice(1)]; ok('gereedschap ligt klaar', n === 2, at); const leeg = await mat(), recht = await stand(); await shot(0);
  await p.touchscreen.tap(x, y); await p.waitForTimeout(400); await is('tik pakt op', ...one); ok('mat eronder is leeg', (await mat()) !== leeg); await shot(1);
  await p.touchscreen.tap(x + 14, y); await p.waitForTimeout(400); await is('nog een tik legt terug', ...no); ok('mat weer precies hetzelfde', (await mat()) === leeg);
  await drag(x, y, w / 2, h / 2); await is('slepen neemt mee', ...one); ok('telefoon draait niet mee', (await stand()) === recht); await shot(2);
  await drag(w / 2, h / 2, w / 2 + 30, h / 2 - 40); await is('verder slepen houdt vast', ...one); await drag(w / 2 + 30, h / 2 - 40, x + 6, y + 6); await is('bij zijn plek loslaten legt terug', ...no); ok('mat weer hetzelfde na slepen', (await mat()) === leeg);
  if (n > 1) { await drag(...at[1], w / 2, h / 2); await is('de andere ook', false, true); await p.touchscreen.tap(x, y); await p.waitForTimeout(400); await is('één tegelijk', true, false); await shot(3); }
  else await p.touchscreen.tap(x, y);
  await p.waitForTimeout(300); ok('terugknop legt terug', await p.evaluate(() => window.graadjeBack())); await p.waitForTimeout(300); await is('niets meer vast', ...no); ok('mat na terugknop', (await mat()) === leeg);
  await p.focus('#tools button'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); await is('toetsenbord pakt op', ...one); await p.click('#open-settings'); await p.waitForTimeout(500); await is('instellingen leggen terug', ...no); await p.evaluate(() => window.graadjeBack()); await p.waitForTimeout(400);
  const px = w / 2 + 50, py = h * 0.62; await drag(px, py, px - 60, py); ok('telefoon draait nog', (await stand()) !== recht);
  await p.evaluate(() => localStorage.setItem('graadje', JSON.stringify({ ground: 'eiken' }))); await p.reload(); await p.waitForTimeout(2500); ok('alleen op de blauwe mat', (await vast()).length === 0); await b.close(); })();
