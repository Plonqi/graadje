// wisselen.cjs map B H : wisselen van toestel, kleur en weergave terwijl de iPhone Duo open is
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const S = process.argv[2], W = +process.argv[3], H = +process.argv[4], tag = `${W}`;
const http = require('http'), fs = require('fs'), path = require('path');
const root = `${ROOT}/web`, T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const n = decodeURIComponent(q.url.split('?')[0]), f = path.join(root, n === '/' ? 'index.html' : n); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': T[path.extname(f)] || 'text/plain' }); r.end(d); } }); }).listen(0);
let fout = 0; const ok = (n, v, x = '') => { if (!v) { fout++; console.log('FOUT ', n, x); } };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, reducedMotion: 'reduce' }); const p = await c.newPage();
  p.on('pageerror', (e) => ok(e.message, false)); p.on('console', (m) => m.type() === 'error' && ok(m.text().slice(0, 200), false));
  await p.goto(`http://localhost:${srv.address().port}/`); await p.evaluate((k) => localStorage.setItem('graadje', JSON.stringify({ phone: 'iphone-duo', view: 'inside', color: { 'iphone-duo': k } })), +(process.argv[5] || 0)); await p.reload(); await p.waitForTimeout(1300);

  const kies = async (naam) => { await p.click('#model-name'); await p.waitForTimeout(300); await p.fill('#search', naam); await p.waitForTimeout(300); await p.evaluate((n) => [...document.querySelectorAll('#picker button')].find((e) => e.textContent.trim().startsWith(n)).click(), naam); await p.waitForTimeout(900); };
  const knop = () => p.evaluate(() => { const f = document.getElementById('fold'); return f.closest('[hidden]') ? 'weg' : f.textContent.trim(); });
  const tik = async (x, y, foto) => { await p.mouse.click(x, y); await p.waitForTimeout(450); const t = await p.evaluate(() => [...document.querySelectorAll('.drop')].filter((d) => /\b(on|sel|big|open|picked)\b/.test(d.className) || d.getAttribute('aria-pressed') === 'true' || d.getAttribute('aria-expanded') === 'true').map((d) => d.querySelector('span').textContent).join() || 'niets'); if (foto) await p.screenshot({ path: `${S}/${foto}.png` }); await p.keyboard.press('Escape'); await p.waitForTimeout(250); return t; };
  ok('begin', (await knop()) === 'Openklappen'); await p.click('#fold'); await p.waitForTimeout(400);
  const wil = async (n, x, y, w, foto) => { const t = await tik(x, y, foto); ok(n, t === w, t); };
  await wil('batterij links', 70, 420, 'Batterij', 'tik1'); await wil('batterij rechts', 310, 350, 'Batterij', 'tik2'); await wil('bovenste luidspreker', 295, 285, 'Luidspreker', 'tik3'); await wil('ernaast', 200, 620, 'niets');
  await p.mouse.click(310, 350); await p.waitForTimeout(400); await p.click('#fold'); await p.waitForTimeout(500); await p.screenshot({ path: `${S}/tik4.png` }); /* dicht met keuze */ await p.click('#fold'); await p.waitForTimeout(500); await p.screenshot({ path: `${S}/tik5.png` }); await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  await kies('Galaxy S25 Ultra'); ok('S25 Ultra zonder knop', (await knop()) === 'weg', await knop()); await p.screenshot({ path: `${S}/wissel1.png` });
  await kies('iPhone Duo'); ok('Duo begint weer dicht', (await knop()) === 'Openklappen', await knop()); await p.screenshot({ path: `${S}/wissel2.png` });
  await kies('Pixel 10 Pro Fold'); ok('Pixel Fold zonder knop', (await knop()) === 'weg');
  ok('tekst Pixel Fold', (await p.evaluate(() => document.getElementById('how').textContent)).includes('dichtgeklapt'));
  console.log(tag, fout, 'fouten'); await b.close(); srv.close();
})();
