// vouwen.cjs map B H kleur id : klapt een toestel open en dicht in alle weergaven en controleert de labels
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const S = process.argv[2], W = +process.argv[3], H = +process.argv[4], tag = `${W}`;
const http = require('http'), fs = require('fs'), path = require('path');
const root = `${ROOT}/web`, T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const n = decodeURIComponent(q.url.split('?')[0]), f = path.join(root, n === '/' ? 'index.html' : n); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': T[path.extname(f)] || 'text/plain' }); r.end(d); } }); }).listen(0);
let fout = 0; const ok = (n, v, x = '') => { if (!v) { fout++; console.log('FOUT ', n, x); } };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, reducedMotion: 'reduce' }); const p = await c.newPage();
  p.on('pageerror', (e) => ok(e.message, false)); p.on('console', (m) => m.type() === 'error' && ok(m.text().slice(0, 200), false));
  await p.goto(`http://localhost:${srv.address().port}/`); await p.evaluate((k) => localStorage.setItem('graadje', JSON.stringify({ phone: k[1], view: 'inside', color: { [k[1]]: k[0] } })), [+(process.argv[5] || 0), process.argv[6]]); await p.reload(); await p.waitForTimeout(1300);
  const info = async (w, wil) => {
    const q = await p.evaluate(() => { const r = [...document.querySelectorAll('.drop:not(.off)')].map((d) => ({ n: d.querySelector('span').textContent, b: d.getBoundingClientRect() })), over = []; r.forEach((a, i) => r.slice(i + 1).forEach((c) => { if (a.b.left < c.b.right && c.b.left < a.b.right && a.b.top < c.b.bottom && c.b.top < a.b.bottom) over.push(`${a.n}/${c.n}`); })); const dock = [...document.querySelectorAll('#views, #open-sheet, #colors, #fold')].filter((e) => !e.closest('[hidden]')).map((e) => e.getBoundingClientRect()), dk = r.filter((a) => dock.some((d) => a.b.left < d.right && d.left < a.b.right && a.b.top < d.bottom && d.top < a.b.bottom)).map((a) => a.n); return { n: r.length, over, dk, buiten: r.filter((a) => a.b.left < 0 || a.b.right > innerWidth || a.b.top < 0 || a.b.bottom > innerHeight).map((a) => a.n), knop: document.getElementById('fold-label').textContent }; });
    ok(`${w}: aantal`, q.n === wil, q.n); ok(`${w}: overlap`, !q.over.length, q.over); ok(`${w}: buiten beeld`, !q.buiten.length, q.buiten); ok(`${w}: onder de knoppen`, !q.dk.length, q.dk); await p.screenshot({ path: `${S}/${process.argv[6]}-${tag}-${w}.png` }); return q;
  };
  await info('dicht-binnen', 8); await p.click('#fold'); await p.waitForTimeout(500); ok('knop', (await info('open-binnen', 8)).knop === 'Dichtklappen');
  await p.click('[data-view=heat]'); await p.waitForTimeout(400); await info('open-warmte', 8); await p.click('#flip'); await p.waitForTimeout(400); await info('open-warmte-voor', 1);
  await p.click('[data-view=outside]'); await p.waitForTimeout(400); await info('open-buiten-voor', 0); await p.click('#flip'); await p.waitForTimeout(400); await info('open-buiten-achter', 0);
  await p.click('#fold'); await p.waitForTimeout(400); ok('dicht', (await info('dicht-buiten', 0)).knop === 'Openklappen'); await p.click('#fold'); await p.waitForTimeout(400); await info('weer-open', 0);
  await p.click('#colors button:nth-child(2)'); await p.waitForTimeout(700); ok('open na kleur', (await info('open-nacht', 0)).knop === 'Dichtklappen');
  console.log(process.argv[6], tag, fout, 'fouten'); await b.close(); srv.close();
})();
