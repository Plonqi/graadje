// achtergrond.cjs map B H : elke achtergrond kiezen in de instellingen, onthouden na opnieuw openen, vanaf schijf zoals in de app
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const [, , S, W, H, dpr = '1'] = process.argv;
let fout = 0; const ok = (n, v, x = '') => { if (!v) { fout++; console.log('FOUT', n, JSON.stringify(x)); } };
(async () => {
  const { GROUNDS } = await import(`file://${ROOT}/src/grounds.js`);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: +dpr, reducedMotion: 'reduce' })).newPage();
  p.on('pageerror', (e) => ok(e.message, false)); p.on('console', (m) => m.type() === 'error' && ok(m.text().slice(0, 200), false));
  await p.goto(`file://${ROOT}/web/index.html`); await p.waitForTimeout(1500);
  // Gemiddelde kleur van de achtergrond, en of hij tot in alle hoeken ligt
  const kleur = () => p.evaluate(() => { const c = document.getElementById('mat'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, s = [0, 0, 0]; let n = 0, vol = true; for (let i = 0; i < d.length; i += 4 * 97) { for (let k = 0; k < 3; k++) s[k] += d[i + k]; n++; vol &&= d[i + 3] === 255; } return { rgb: s.map((v) => v / n), vol, css: getComputedStyle(document.documentElement).getPropertyValue('--ground') }; });
  const bij = (g, k) => { const c = [1, 3, 5].map((i) => parseInt(g.color.slice(i, i + 2), 16)); return k.vol && k.css === g.color && k.rgb.every((v, i) => Math.abs(v - c[i]) < 34); };
  ok('begint met blauw', bij(GROUNDS[0], await kleur()), await kleur());
  for (const g of [...GROUNDS.slice(1), GROUNDS[0]]) {
    await p.click('#open-settings'); await p.waitForTimeout(400); await p.locator('#grounds button', { hasText: g.name }).click(); await p.waitForTimeout(900);
    ok(`${g.id} aangevinkt`, (await p.locator('#grounds [aria-checked=true]').innerText()) === g.name); if (g === GROUNDS[1]) await p.screenshot({ path: `${S}/kiezen-${W}.png` });
    const k = await kleur(); ok(`${g.id} ligt er`, bij(g, k), k); await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    for (const v of ['outside', 'inside']) { await p.click(`[data-view=${v}]`); await p.waitForTimeout(400); await p.screenshot({ path: `${S}/${g.id}-${v}-${W}.png` }); }
    await p.reload(); await p.waitForTimeout(1300); ok(`${g.id} onthouden`, bij(g, await kleur()), await kleur());
  }
  await p.click('#open-settings'); await p.waitForTimeout(400); await p.locator('#grounds [aria-checked=true]').focus(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(900); ok('pijltjestoetsen', bij(GROUNDS[1], await kleur()));
  // Snel achter elkaar kiezen: de laatste wint
  await p.evaluate(() => [...document.querySelectorAll('#grounds button')].slice(1).forEach((q) => q.click())); await p.waitForTimeout(1500); ok('de laatste keuze wint', bij(GROUNDS.at(-1), await kleur()), await kleur());
  await p.keyboard.press('Escape'); await p.waitForTimeout(300); await p.setViewportSize({ width: +H, height: +W }); await p.waitForTimeout(1200); ok('ook na draaien', bij(GROUNDS.at(-1), await kleur()), await kleur()); await p.screenshot({ path: `${S}/gedraaid-${W}.png` });
  console.log(fout ? `${fout} fouten` : 'goed', W, H); await b.close();
})();
