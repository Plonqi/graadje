// lichten.cjs map [breedte hoogte] : de lichten op de rug van de Nothing Phones: de knop, tikken, laden en het ronde schermpje
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const [S, W = 390, H = 844] = process.argv.slice(2); const ok = (n, v, x = '') => console.log(v ? 'goed' : 'FOUT', n, v ? '' : JSON.stringify(x));
(async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: +W, height: +H }, reducedMotion: 'reduce', hasTouch: true, isMobile: true })).newPage(); p.on('pageerror', (e) => ok(e.message, false));
  await p.goto(`file://${ROOT}/web/index.html`); await p.waitForTimeout(1800); const shot = (n) => p.screenshot({ path: `${S}/li-${n}.png` }), key = await p.evaluate(() => Object.keys(localStorage).find((k) => k.includes('graadje')) ?? Object.keys(localStorage)[0]);
  const kies = async (id) => { await p.evaluate(([k, id]) => { localStorage.setItem(k, JSON.stringify({ ...JSON.parse(localStorage.getItem(k) || '{}'), phone: id, view: 'outside' })); }, [key ?? 'graadje', id]); await p.reload(); await p.waitForTimeout(1500); };
  // Hoe licht de rug is: het gemiddelde van de bovenste helft op een schermfoto, van 0 tot 255
  const licht = async () => { const r = (await p.screenshot({ clip: { x: W * 0.2, y: H * 0.15, width: W * 0.6, height: H * 0.3 } })).toString('base64'); return p.evaluate(async (d) => { const i = new Image(); i.src = `data:image/png;base64,${d}`; await i.decode(); const c = new OffscreenCanvas(i.width, i.height).getContext('2d'); c.drawImage(i, 0, 0); const q = c.getImageData(0, 0, i.width, i.height).data; let n = 0; for (let k = 0; k < q.length; k += 4) n += (q[k] + q[k + 1] + q[k + 2]) / 3; return n / (q.length / 4); }, r); };
  for (const id of ['nothing-1', 'nothing-3', 'nothing-4a-pro']) {
    await kies(id); ok(`${id}: knop te zien`, await p.isVisible('#lights')); const aan = await licht(); await shot(`${id}-aan`);
    const [x, y, w] = await p.evaluate(() => { const q = document.getElementById('extra').getBoundingClientRect(); return [q.left, q.right, innerWidth]; }); ok(`${id}: knoppen passen in beeld`, x >= 0 && y <= w, [x, y, w]);
    await p.click('#lights'); await p.waitForTimeout(500); const uit = await licht(); await shot(`${id}-uit`); ok(`${id}: uit is donkerder`, uit < aan - 0.2, [aan, uit]); ok(`${id}: knop staat uit`, await p.getAttribute('#lights', 'aria-pressed') === 'false');
    await p.touchscreen.tap(W * 0.5, H * 0.5); await p.waitForTimeout(700); ok(`${id}: tikken zet ze aan`, await p.getAttribute('#lights', 'aria-pressed') === 'true' && (await licht()) > uit + 0.2, uit);
    if (id !== 'nothing-1') for (const n of [1, 2]) { await p.touchscreen.tap(W * 0.5, H * 0.5); await p.waitForTimeout(600); await shot(`${id}-${n}`); }
  }
  await p.click('[data-view=inside]'); await p.waitForTimeout(300); ok('binnenin geen knop', !(await p.isVisible('#lights'))); await kies('nothing-4a'); await shot('4a'); await kies('s26'); ok('ander merk geen knop', !(await p.isVisible('#lights'))); await b.close(); })();
