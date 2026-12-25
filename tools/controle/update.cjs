// update.cjs map : het blok met de update in de instellingen; leest de versie uit uitgave/versie.json
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const S = process.argv[2]; const V = JSON.parse(require('fs').readFileSync(`${ROOT}/uitgave/versie.json`)), NU = V.versie;
(async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const init = (first) => { window.calls = []; window.st = { alert: false, limit: 42, min: 30, max: 55, live: false, allowed: true, canPin: true, track: ['battery'], widgets: [], update: first };
    window.GraadjeNative = { device: () => JSON.stringify({ model: 'SM-S931B', manufacturer: 'samsung' }), sample: () => JSON.stringify({ battery: { temp: 31.4, level: 80 }, load: 0.2, brightness: 0.4, zones: [] }), history: () => '[]', copy() {}, settings: () => JSON.stringify(st), save: (x) => { calls.push(x); const p = JSON.parse(x); if ('autoUpdate' in p) st.update.auto = p.autoUpdate; }, checkUpdate: () => { calls.push('kijk'); st.update.state = 'bezig'; }, openUpdate: () => calls.push('open'), installUpdate: () => calls.push('zet') }; };
  const none = { auto: true, current: '1.5', latest: '', ready: false, notes: '', at: 0, state: '' }, ready = { auto: true, current: '1.5', latest: '1.6', ready: true, notes: 'Nieuw in deze versie:\n- Een groter lettertype\n- Meer telefoons', at: Date.now() - 6e5, state: 'goed' };
  const go = async (w, h, u) => { const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, reducedMotion: 'reduce' }), p = await c.newPage(); p.on('pageerror', (e) => console.log('FOUT', e.message)); await p.addInitScript(init, u); await p.goto(`file://${ROOT}/web/index.html`); await p.waitForTimeout(1500); return p; };
  const down = (p) => p.evaluate(() => { document.getElementById('settings').scrollTop = 1e5; });
  const ok = (n, v, x = '') => console.log(v ? 'goed' : 'FOUT', n, x);
  const see = (p) => p.evaluate(() => { const c = [...document.querySelectorAll('#menu .card')].find((x) => x.querySelector('h3').textContent === 'Updates'), v = (q) => [...c.querySelectorAll(q)].filter((e) => !e.closest('[hidden]')).map((e) => e.textContent); return { h: v('h4'), p: v('p'), b: v('.body button'), first: c.classList.contains('first'), wide: c.scrollWidth > c.clientWidth }; });
  const mine = V.nieuw[0];
  await Promise.all([[390, 844], [320, 568], [844, 390]].map(async ([w, h]) => {
    const p = await go(w, h, { ...none, current: NU }), n = `${w}x${h}`; await p.click('#open-settings'); await p.waitForTimeout(300);
    const put = async (s) => { await p.evaluate((s) => { Object.assign(st.update, s); graadjeSettings(); }, s); await p.waitForTimeout(150); return see(p); };
    let v = await see(p); ok(`${n} nog niet gekeken`, v.h[0] === `Nieuw in versie ${NU}` && v.p[0].includes(mine) && !v.b.includes('Downloaden') && !v.wide);
    v = await put({ state: 'goed', latest: '2.0', at: Date.now() }); ok(`${n} bijgewerkt`, v.h[0] === `Nieuw in versie ${NU}` && v.p[1].startsWith(`Je hebt de nieuwste versie: ${NU}.`) && !v.first, JSON.stringify(v.p[1])); await down(p); await p.waitForTimeout(200); await p.screenshot({ path: `${S}/u-${w}.png` });
    v = await put({ latest: NU, ready: true, notes: '- Iets moois' }); ok(`${n} update klaar`, v.h[0] === `Versie ${NU} staat klaar` && v.p[0] === '- Iets moois' && v.b[0] === 'Bijwerken' && v.first && !v.wide);
    await p.click('text=Bijwerken'); ok(`${n} bijwerken`, (await p.evaluate(() => calls)).includes('zet'));
    v = await put({ install: 'laden', percent: 40 }); ok(`${n} bezig met laden`, v.b[0] === 'Downloaden… 40%');
    v = await put({ install: 'gestopt', samsung: true }); ok(`${n} gestopt`, v.b[0] === 'Opnieuw proberen' && v.b[1] === 'Via de browser' && v.p.some((t) => t.includes('Automatische blokkering even uit')) && !v.wide); await down(p); await p.waitForTimeout(200); await p.screenshot({ path: `${S}/i-${w}.png` });
    await p.click('text=Via de browser'); ok(`${n} browser`, (await p.evaluate(() => calls)).includes('open'));
    await put({ install: '', samsung: false });
    v = await put({ notes: '' }); ok(`${n} zonder tekst`, v.h[0] === `Versie ${NU} staat klaar` && !v.p[0].startsWith('-'));
    // Nu kijken vindt een update: je komt vanzelf bij het blok bovenaan
    await put({ latest: '', ready: false, state: 'goed' }); await p.click('button:has-text("Nu kijken")'); const laag = await p.evaluate(() => Math.max(menu.scrollTop, menu.closest('dialog').scrollTop));
    await put({ latest: '2.0', ready: true, state: 'goed' }); await p.waitForFunction(() => Math.max(menu.scrollTop, menu.closest('dialog').scrollTop) === 0, null, { timeout: 15000 }).catch(() => {}); const hoog = await p.evaluate(() => Math.max(menu.scrollTop, menu.closest('dialog').scrollTop)); ok(`${n} naar boven`, laag > 0 && hoog === 0, `${laag} -> ${hoog}`);
    v = await put({ latest: '2.0', ready: false, state: 'fout' }); ok(`${n} geen internet`, v.p[1].startsWith('Kijken lukte niet') && v.p[0].includes(mine)); await p.context().close();
  }));
  await b.close(); })();
