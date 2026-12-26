// intro.cjs map [B H id] : speelt de intro af, met een foto per stap, en kijkt of daarna alles is zoals het was
const { chromium } = require('./hulp.cjs').kaal, ROOT = require('path').resolve(__dirname, '../..'), [, , S, W = 390, H = 844, id = 's25'] = process.argv;
const ok = (n, v) => console.log(v ? 'goed ' : 'FOUT ', n);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const open = async (calm, prefs = {}) => {
    const p = await (await b.newContext({ viewport: { width: +W, height: +H }, reducedMotion: calm ? 'reduce' : 'no-preference' })).newPage();
    p.on('pageerror', (e) => ok(e.message, false)); p.on('console', (m) => m.type() === 'error' && ok(m.text().slice(0, 200), false));
    await p.goto(`file://${ROOT}/web/index.html`); await p.evaluate((q) => { localStorage.setItem('graadje', q); localStorage.setItem('intro-gezien', '0'); }, JSON.stringify({ phone: id, ...prefs })); await p.reload(); await p.waitForTimeout(1200); return p;
  };
  const shot = (p, n) => p.screenshot({ path: `${S}/intro-${id}-${W}-${n}.png` }), saved = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('graadje')));
  const step = (p) => p.evaluate(() => +document.getElementById('intro').dataset.step), away = (p) => p.evaluate(() => document.getElementById('intro').hidden);
  const fits = (p) => p.evaluate(() => {
    const c = document.querySelector('.card-intro').getBoundingClientRect(), r = [...document.querySelectorAll('.drop:not(.off)')].map((d) => d.getBoundingClientRect()), hit = (a, q) => a.left < q.right - 1 && q.left < a.right - 1 && a.top < q.bottom - 1 && q.top < a.bottom - 1;
    return { n: r.length, vrij: r.every((a, i) => !hit(a, c) && a.left >= 0 && a.right <= innerWidth && a.top >= 0 && !r.slice(i + 1).some((q) => hit(a, q))), tekst: [...document.querySelectorAll('.slide')].every((s) => s.scrollWidth <= s.clientWidth + 1), kaart: c.left >= 0 && c.right <= innerWidth && c.bottom <= innerHeight && c.top > 0 };
  });

  // Zonder beweging: elke stap staat er meteen
  let p = await open(true, { view: 'heat', labels: false });
  ok('intro begint vanzelf', !(await away(p)) && (await step(p)) === 0); ok('knoppen zijn weg', !(await p.isVisible('#open-settings')));
  const eerst = await saved(p); await shot(p, 'stil-1');
  for (let i = 1; i < 4; i++) {
    await p.click('#intro .main'); await p.waitForTimeout(700); ok(`stap ${i + 1}`, (await step(p)) === i); await shot(p, `stil-${i + 1}`);
    const f = await fits(p); ok('kaart en tekst passen', f.kaart && f.tekst); if (i === 1) ok(`8 graden, los van elkaar en van de kaart ${JSON.stringify(f)}`, f.n === 8 && f.vrij);
  }
  ok('terugknop gaat een stap terug', (await p.evaluate(() => graadjeBack())) && (await step(p)) === 2);
  await p.click('#intro .main'); await p.click('#intro .main'); await p.waitForTimeout(700);
  ok('intro is klaar, knoppen terug', (await away(p)) && (await p.isVisible('#open-settings')));
  ok('eigen keuzes bewaard', JSON.stringify(await saved(p)) === JSON.stringify(eerst) && (await p.getAttribute('#views [data-view=heat]', 'aria-checked')) === 'true' && (await p.locator('.drop:not(.off)').count()) === 0);
  await p.waitForTimeout(500); await p.reload(); await p.waitForTimeout(1200); ok('komt niet vanzelf terug', await away(p));
  await p.click('#open-settings'); await p.waitForTimeout(600); await p.click('#replay'); await p.waitForTimeout(1200);
  ok('opnieuw vanuit Instellingen', !(await away(p)) && (await step(p)) === 0 && !(await p.isVisible('#menu')));
  await p.keyboard.press('Escape'); await p.waitForTimeout(500); ok('Escape slaat over', await away(p));
  await p.context().close();

  // Met beweging: snel doortikken en alles laten uitspelen
  p = await open(false); await p.waitForSelector('#intro'); await p.waitForTimeout(3500); await shot(p, 'a');
  await p.mouse.click(+W / 2, 200); await p.waitForTimeout(6000); ok('tik ernaast gaat verder', (await step(p)) === 1); ok('graden zijn opgekomen', (await fits(p)).n === 8); await shot(p, 'b');
  await p.click('#intro .main'); await p.waitForTimeout(300); await p.click('#intro .main'); await p.waitForTimeout(300); await p.click('#intro .main'); await p.waitForTimeout(6000);
  ok('snel doortikken komt goed uit', (await away(p)) && (await p.locator('.drop:not(.off)').count()) === 8 && !/touring|arriving|popping/.test(await p.evaluate(() => document.body.className))); await shot(p, 'c');
  await b.close();
})();
