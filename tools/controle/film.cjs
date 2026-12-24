// film.cjs map B H id [weergave] [kleur] [open] : filmt het openen en sluiten van de instellingen
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const [, , S, W, H, id, view = 'inside', kleur = '0', open = '0'] = process.argv;
const http = require('http'), fs = require('fs'), path = require('path');
const root = `${ROOT}/web`, T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const n = decodeURIComponent(q.url.split('?')[0]), f = path.join(root, n === '/' ? 'index.html' : n); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': T[path.extname(f)] || 'text/plain' }); r.end(d); } }); }).listen(0);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: 1 })).newPage(); let fout = 0;
  p.on('pageerror', (e) => { fout++; console.log(e.message); }); p.on('console', (m) => m.type() === 'error' && console.log(m.text().slice(0, 200)));
  await p.addInitScript(() => { // eigen klok: elk beeld precies 1/60 s, zodat de foto's kloppen op een trage machine
    let t = 1000, q = []; window.requestAnimationFrame = (f) => { q.push(f); return q.length; }; performance.now = () => t;
    window.stap = (n) => { for (let i = 0; i < n; i++) { t += 16.67; const r = q; q = []; for (const f of r) f(t); } for (const a of document.getAnimations()) { a.pause(); a.currentTime = (a.currentTime ?? 0) + n * 16.67; } };
  });
  await p.goto(`http://localhost:${srv.address().port}/`); await p.evaluate(([i, v, k]) => localStorage.setItem('graadje', JSON.stringify({ phone: i, view: v, color: { [i]: +k } })), [id, view, kleur]); await p.reload(); await p.waitForTimeout(1500);
  const stap = (n) => p.evaluate((n) => window.stap(n), n), foto = async (n) => p.screenshot({ path: `${S}/${id}-${n}.png`, animations: 'allow' });
  await stap(90); if (open === '1') { await p.evaluate(() => document.getElementById('fold').click()); await stap(200); }
  await foto('0'); await p.evaluate(() => document.getElementById('open-settings').click());
  let i = 1; for (const n of [8,8,8,8,10,14,50]) { await stap(n); await foto(i++); }
  await p.evaluate(() => document.getElementById('close-settings').click()); await p.waitForTimeout(30);
  for (const n of [8,20,14,12,90]) { await stap(n); await foto(i++); }
  console.log(id, fout, 'fouten', await p.evaluate(() => [document.getElementById('settings').className, document.body.className, document.activeElement.id].join(' | '))); await b.close(); srv.close();
})();
