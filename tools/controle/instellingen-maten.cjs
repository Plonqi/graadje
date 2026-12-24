// instellingen-maten.cjs map B H id,id+open : past het menu op het scherm van elk toestel?
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const [, , S, W, H, lijst, dpr = '1'] = process.argv;
const http = require('http'), fs = require('fs'), path = require('path');
const root = `${ROOT}/web`, T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const n = decodeURIComponent(q.url.split('?')[0]), f = path.join(root, n === '/' ? 'index.html' : n); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': T[path.extname(f)] || 'text/plain' }); r.end(d); } }); }).listen(0);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: +dpr, reducedMotion: 'reduce' })).newPage(); let fout = 0; const ok = (n, v, x = '') => { if (!v) { fout++; console.log('FOUT', n, x); } };
  p.on('pageerror', (e) => ok(e.message, false)); p.on('console', (m) => m.type() === 'error' && ok(m.text().slice(0, 200), false)); fs.mkdirSync(`${S}/e`, { recursive: true });
  for (const wat of lijst.split(',')) {
    const [id, open] = wat.split('+'); await p.goto(`http://localhost:${srv.address().port}/`); await p.evaluate((i) => localStorage.setItem('graadje', JSON.stringify({ phone: i, view: 'inside' })), id); await p.reload(); await p.waitForTimeout(700);
    if (open) { await p.click('#fold'); await p.waitForTimeout(250); }
    await p.click('#open-settings'); await p.waitForTimeout(500); await p.screenshot({ path: `${S}/${W}-${wat}.png` });
    const m = await p.evaluate(() => { const d = document.getElementById('settings'), q = d.getBoundingClientRect(), l = d.querySelector('#menu'), x = document.getElementById('close-settings').getBoundingClientRect(), wijd = [...d.querySelectorAll('#menu *')].filter((e) => { const r = e.getBoundingClientRect(), c = e.closest('.card').getBoundingClientRect(); return r.width && (r.right > c.right + 1 || r.left < c.left - 1); }).map((e) => e.className || e.tagName); const hit = document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2); return { w: q.width, h: q.height, l: q.left, t: q.top, b: q.bottom, scroll: l.scrollHeight - l.clientHeight, breed: l.scrollWidth - l.clientWidth, x: !!hit?.closest('#close-settings'), wijd: [...new Set(wijd)], op: d.open, vast: d.className }; });
    ok(`${wat} sluitknop raakbaar`, m.x); ok(`${wat} niets steekt uit`, m.breed <= 0 && !m.wijd.length, JSON.stringify(m)); ok(`${wat} in beeld`, m.l >= 0 && m.t >= 0 && m.l + m.w <= +W, JSON.stringify(m));
    await p.keyboard.press('Escape'); await p.waitForTimeout(200); const na = await p.evaluate(() => [document.getElementById('settings').className, document.body.className, document.activeElement.id].join('|')); ok(`${wat} na sluiten`, na === 'panel|liquid|open-settings', na);
    if (process.argv[7]) console.log(wat, Math.round(m.w), Math.round(m.h));
  }
  console.log(W, H, lijst.split(',').length, 'toestellen', fout, 'fouten'); await b.close(); srv.close();
})();
