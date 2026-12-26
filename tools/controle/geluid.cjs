// geluid.cjs map : klinkt er iets op het goede moment, en blijft het stil als het hoort? Telt de tikjes die de app klaarzet
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..');
const http = require('http'), fs = require('fs'), path = require('path');
const root = `${ROOT}/web`, T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0] === '/' ? 'index.html' : q.url.split('?')[0]); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': T[path.extname(f)] || 'text/plain' }); r.end(d); } }); }).listen(0);
const ok = (n, v) => console.log(v ? 'goed ' : 'FOUT ', n);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const open = async (phone, native = null) => {
    const c = await b.newContext({ viewport: { width: 300, height: 560 }, deviceScaleFactor: 1 }), p = await c.newPage(); p.on('pageerror', (e) => ok(e.message, false));
    await p.addInitScript(([id, ring]) => {
      if (!localStorage.graadje) localStorage.graadje = JSON.stringify({ phone: id, view: 'inside' });
      window.tikken = 0; const start = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { window.tikken++; return start.apply(this, a); };
      // Wakker worden duurt op een drukke computer soms langer dan 0,4 seconde, en dan zwijgt de app met opzet. Hier staat het geluid daarom al klaar en onthouden we alleen of de app het laat slapen
      const ctx = new window.AudioContext(); ctx.suspend = () => { window.slaapt = true; return Promise.resolve(); }; ctx.resume = () => { window.slaapt = false; return Promise.resolve(); };
      window.AudioContext = function () { return (window.geluid = ctx); };
      if (ring !== null) window.GraadjeNative = { device: () => '{"model":"SM-S931B","maker":"samsung"}', sample: () => '{"battery":{"temp":31,"level":80},"load":0.2,"zones":[]}', history: () => '[]', silent: () => window.stilte ?? ring };
    }, [phone, native]);
    await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForTimeout(2500); return p;
  };
  const heard = async (p, act, ms) => { const n = await p.evaluate(() => window.tikken); await act(); await p.waitForTimeout(ms); return (await p.evaluate(() => window.tikken)) - n; };
  await Promise.all([(async () => {
    const p = await open('s26-ultra'); ok('stil bij het openen', (await p.evaluate(() => window.tikken)) === 0 && !(await p.evaluate(() => !!window.geluid)));
    ok('uit elkaar: tikjes van de onderdelen', (await heard(p, () => p.click('#apart'), 6000)) > 6); ok('in elkaar: klikken', (await heard(p, () => p.click('#apart'), 6000)) > 6);
    ok('achterkant erop', (await heard(p, () => p.click('[data-view=outside]'), 1500)) >= 4); ok('en eraf', (await heard(p, () => p.click('[data-view=inside]'), 2500)) >= 2);
    await p.waitForTimeout(4500); ok('daarna gaat het geluid slapen', await p.evaluate(() => window.slaapt === true));
    await p.click('#open-settings'); await p.waitForTimeout(3500); await p.locator('#sound').evaluate((e) => e.click()); ok('schakelaar staat uit', (await p.getAttribute('#sound', 'aria-checked')) === 'false'); await p.evaluate(() => graadjeBack()); await p.waitForTimeout(4000);
    ok('uitgezet blijft het stil', (await heard(p, () => p.click('#apart'), 3000)) === 0); await p.reload(); await p.waitForTimeout(2500); ok('en dat wordt onthouden', (await heard(p, () => p.click('#apart'), 2500)) === 0);
  })(), (async () => {
    const p = await open('z-fold8'); ok('fold open: tik', (await heard(p, () => p.click('#fold'), 7000)) >= 2); ok('fold dicht: scharnier en tik', (await heard(p, () => p.click('#fold'), 7000)) >= 3);
  })(), (async () => {
    const p = await open('s25', true); ok('telefoon op stil: geen geluid', (await heard(p, () => p.click('#apart'), 2500)) === 0);
    await p.evaluate(() => { window.stilte = false; }); ok('geluid weer aan: wel', (await heard(p, () => p.click('#apart'), 5000)) > 3);
  })()]);
  await b.close(); srv.close();
})();
