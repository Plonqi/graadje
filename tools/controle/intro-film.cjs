// intro-film.cjs map B H id [stap] [schaal] [om de hoeveel beelden een foto] : filmt de intro met een eigen klok, zodat de foto's kloppen op een trage machine
const { chromium } = require('./hulp.cjs').kaal, ROOT = require('path').resolve(__dirname, '../..'), [, , S, W, H, id, deel = '0', schaal = '1', om = '15'] = process.argv;
// Doorspoelen gaat in grotere stappen. Draai er hooguit drie tegelijk.
const LANG = [130, 170, 200, 440, 120]; // beelden van 1/60 s per stap; 4 = het einde
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: +schaal })).newPage(); p.on('pageerror', (e) => console.log('FOUT', e.message));
  await p.addInitScript(() => {
    let t = 1000, q = []; const seen = new WeakMap(); window.requestAnimationFrame = (f) => { q.push(f); return q.length; }; performance.now = () => t;
    const hold = () => { for (const a of document.getAnimations()) if (!seen.has(a)) { a.pause(); a.currentTime = 0; seen.set(a, 0); } };
    window.stap = async (n, dt = 1000 / 60) => { for (let i = 0; i < n; i++) {
      t += dt; hold(); for (const a of document.getAnimations()) { const at = seen.get(a) + dt; seen.set(a, at); if (at >= a.effect.getComputedTiming().endTime) a.finish(); else a.currentTime = at; }
      const r = q; q = []; for (const f of r) f(t); hold(); await new Promise((k) => setTimeout(k)); } };
  });
  await p.goto(`file://${ROOT}/web/index.html`); await p.evaluate((i) => { localStorage.setItem('graadje', JSON.stringify({ phone: i })); localStorage.setItem('intro-gezien', '0'); }, id); await p.reload(); await p.waitForTimeout(1500); await p.evaluate(async () => { for (let i = 0; i < 60 && document.getElementById('intro').hidden; i++) await window.stap(2, 50); });
  const stap = (n, dt) => p.evaluate(([n, dt]) => window.stap(n, dt), [n, dt]);
  for (let i = 0; i < +deel; i++) { await stap(Math.ceil(LANG[i] / 3), 50); await p.evaluate(() => document.querySelector('#intro .main').click()); }
  for (let i = 0, n = 0; i < LANG[deel]; i += +om, n++) { await stap(+om); await p.screenshot({ path: `${S}/${id}-${deel}-${String(n).padStart(3, '0')}.png`, animations: 'allow' }); }
  await b.close();
})();
