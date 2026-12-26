// weetjes.cjs map B H [id,id] : opent het infomenu per toestel; past alles, blijft de telefoon in beeld, en gaat het weer netjes dicht?
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const [, , S, W, H, ids = 's26-ultra,iphone-17-pro-max,z-fold8,z-flip7'] = process.argv;
const ok = (n, v, x = '') => console.log(v ? 'goed' : 'FOUT', n, v ? '' : JSON.stringify(x));
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: +W, height: +H }, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(15000);
  p.on('pageerror', (e) => ok(e.message, false)); p.on('console', (m) => m.type() === 'error' && ok(m.text().slice(0, 200), false));
  await p.goto(`file://${ROOT}/web/index.html`); await p.waitForTimeout(1200);
  for (const [n, id] of ids.split(',').entries()) {
    await p.evaluate(([phone, view]) => localStorage.setItem('graadje', JSON.stringify({ phone, view })), [id, n % 2 ? 'outside' : 'inside']); await p.reload(); await p.waitForTimeout(1300);
    if (id === 'standaard') { ok('standaardtelefoon heeft geen infoknop', !(await p.isVisible('#open-info'))); continue; }
    const clash = await p.evaluate(() => { const a = document.getElementById('open-info').getBoundingClientRect(); return [...document.querySelectorAll('.drop:not(.off), #top > :not(#open-info)')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && a.left < r.right && r.left < a.right && a.top < r.bottom && r.top < a.bottom; }).map((e) => e.textContent.trim() || e.id); });
    ok(`${id}: niets ligt over de infoknop`, !clash.length, clash); await p.screenshot({ path: `${S}/weetjes-${W}-${id}-dicht.png` });
    await p.click('#open-info'); await p.waitForTimeout(700); await p.screenshot({ path: `${S}/weetjes-${W}-${id}.png` });
    const q = await p.evaluate(() => { const d = document.getElementById('info'), r = d.getBoundingClientRect(); return { open: d.open, name: document.getElementById('info-title').textContent === document.getElementById('model-name').textContent, tales: d.querySelectorAll('.tales li').length, inside: r.top >= 0 && r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight, wide: d.scrollWidth <= d.clientWidth, dots: [...d.querySelectorAll('.among i')].every((i) => parseFloat(i.style.left) >= 0 && parseFloat(i.style.left) <= 100) }; });
    ok(`${id}: menu open, compleet en binnen beeld`, q.open && q.name && q.tales === 3 && q.inside && q.wide && q.dots, q);
    ok(`${id}: terugknop sluit`, (await p.evaluate(() => graadjeBack())) && !(await p.evaluate(() => document.getElementById('info').open)));
    await p.waitForTimeout(300); ok(`${id}: knoppen terug`, await p.isVisible('#dock nav') && (await p.evaluate(() => document.activeElement.id)) === 'open-info');
  }
  await b.close();
})();
