// Tikt op het 3D-model zelf en kijkt welk onderdeel opengaat (vooraanzicht en achteraanzicht)
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const S = process.argv[2];
const http = require('http'), fs = require('fs'), path = require('path');
const root = `${ROOT}/web`, T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const n = decodeURIComponent(q.url.split('?')[0]), f = path.join(root, n === '/' ? 'index.html' : n); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': T[path.extname(f)] || 'text/plain' }); r.end(d); } }); }).listen(0);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, reducedMotion: 'reduce' })).newPage(); p.on('pageerror', (e) => console.log('FOUT', e.message));
  await p.goto(`http://localhost:${srv.address().port}/`);
  for (const id of ['iphone-14-pro', 'iphone-17-pro', 'iphone-16']) {
    await p.evaluate((i) => localStorage.setItem('graadje', JSON.stringify({ phone: i, view: 'inside' })), id); await p.reload(); await p.waitForTimeout(1300);
    const drops = await p.$$eval('.drop:not(.off)', (l) => l.map((d) => [d.textContent.replace(/.*°/, ''), d.className]));
    const uit = [];
    for (let i = 0; i < drops.length; i++) { await p.evaluate((k) => [...document.querySelectorAll('.drop:not(.off)')][k].click(), i); await p.waitForTimeout(250); const t = await p.evaluate(() => [document.querySelector('.drop[aria-pressed=true], .drop.on, .drop.sel')?.textContent.replace(/.*°/, ''), document.querySelectorAll('.drop:not(.off)').length]); uit.push(`${drops[i][0]}→${t[0]}/${t[1]}`); if (i === 1) await p.screenshot({ path: `${S}/tik-${id}.png` }); }
    console.log(id, uit.join('  '));
  }
  await b.close(); srv.close();
})();
