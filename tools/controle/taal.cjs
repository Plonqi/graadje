// taal.cjs map B H : loopt de app door in het Engels, zoekt naar achtergebleven Nederlands, en wisselt van taal en terug
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const [, , S, W, H] = process.argv;
const ok = (n, v, x = '') => console.log(v ? 'goed' : 'FOUT', n, v ? '' : JSON.stringify(x));
const NL = /\b(de|het|een|van|niet|zijn|wordt|worden|je|jouw|met|voor|naar|dit|dat|bij|uit|kleur|batterij|scherm|geen|alles|nog|meten|gemeten|geschat|telefoon|onderdelen|warmte|binnenin|koel|te heet|laagst|hoogst|klein|breed|elke|wijzig|klaar|sluiten|instellingen|toestel|versie|kijken|zondag|maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag)\b/i;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const open = async (locale, init) => { const c = await b.newContext({ locale, viewport: { width: +W, height: +H }, reducedMotion: 'reduce' }), p = await c.newPage(); p.setDefaultTimeout(20000); p.on('pageerror', (e) => ok(e.message, false)); p.on('console', (m) => m.type() === 'error' && ok(m.text().slice(0, 200), false)); if (init) await p.addInitScript(init); await p.goto(`file://${ROOT}/web/index.html`); await p.waitForTimeout(1500); return p; };
  /** Alle tekst en namen voor de schermlezer, ook van wat nu verborgen is. */
  const look = async (p, n, own = []) => {
    const all = await p.evaluate(() => { const out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.data.trim() && w.currentNode.parentNode.tagName !== 'SCRIPT') out.push(w.currentNode.data.trim()); for (const e of document.querySelectorAll('[aria-label], [placeholder], [title], [aria-valuetext]')) out.push(...['aria-label', 'placeholder', 'title', 'aria-valuetext'].map((a) => e.getAttribute(a)).filter(Boolean)); return out; });
    const bad = all.filter((s) => NL.test(s) && !own.some((o) => s.includes(o))); ok(`${n}: geen Nederlands in ${all.length} teksten`, !bad.length, bad);
    const wide = await p.evaluate(() => [...document.querySelectorAll('button, .seg button, h2, h3, .row, .status, .name')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && !e.closest('.status, .name') && e.scrollWidth > e.clientWidth + 1; }).map((e) => `${e.id || e.className} ${e.textContent}`)); ok(`${n}: alles past`, !wide.length, wide);
    await p.screenshot({ path: `${S}/taal-${W}-${n}.png` });
  };
  const V = require('../../uitgave/versie.json'), old = V.new ? [] : V.nieuw.map((s) => s.slice(0, 30)); // tot 2.13 was er alleen Nederlandse tekst bij een versie
  const door = async () => { const p = await open('de-DE');
  ok('zonder Nederlands op de telefoon Engels', (await p.getAttribute('html', 'lang')) === 'en');
  await look(p, 'inside', old);
  await p.locator('.drop', { hasText: 'Battery' }).click(); await p.waitForTimeout(300); await look(p, 'druppel', old); await p.keyboard.press('Escape');
  await p.click('[data-view=heat]'); await p.waitForTimeout(400); await p.evaluate(() => document.getElementById('flip').click()); /* op een smal scherm is die knop er niet */ await p.waitForTimeout(500); await look(p, 'heat', old);
  await p.click('[data-view=outside]'); await p.waitForTimeout(500); await look(p, 'outside', old);
  await p.click('#open-info'); await p.waitForTimeout(300); await look(p, 'info', old); await p.evaluate(() => graadjeBack()); await p.waitForTimeout(200);
  await p.click('#open-sheet'); for (const s of ['parts', 'history', 'device']) { await p.click(`#tab-${s}`); await p.waitForTimeout(250); if (s === 'history') await p.click('summary'); await look(p, s, old); }
  await p.evaluate(() => graadjeBack()); await p.click('#open-picker'); await p.waitForTimeout(300); await look(p, 'picker', old); await p.fill('#search', 'zzz'); await look(p, 'niets', old); await p.evaluate(() => graadjeBack()); await p.waitForTimeout(200);
  await p.click('#open-settings'); await p.waitForTimeout(500); await p.click('#menu .switch >> nth=0'); await look(p, 'settings', old);
  const goto = (k) => p.evaluate((q) => [...document.querySelectorAll('#menu .card')].find((c) => c.querySelector('h3').textContent === q).scrollIntoView({ block: 'center' }), k);
  for (const k of ['Widgets', 'Measuring when the app is closed', 'Language']) { await goto(k); await p.waitForTimeout(200); await p.screenshot({ path: `${S}/taal-${W}-${k.split(' ')[0]}.png` }); }

  // Wisselen: je keuzes blijven, de instellingen staan meteen weer open, en het blijft zo
  await p.click('#menu button:has-text("Nederlands")'); await p.waitForTimeout(2500);
  ok('nu Nederlands', (await p.getAttribute('html', 'lang')) === 'nl' && (await p.textContent('#settings-title')) === 'Instellingen');
  ok('instellingen staan weer open bij Taal', await p.evaluate(() => { const c = [...document.querySelectorAll('#menu .card')].find((x) => x.querySelector('h3').textContent === 'Taal').getBoundingClientRect(); return document.getElementById('settings').open && c.top > 0 && c.bottom < innerHeight; })); await p.screenshot({ path: `${S}/taal-${W}-nl.png` });
  ok('weergave bewaard', (await p.getAttribute('[data-view=outside]', 'aria-checked')) === 'true');
  await p.reload(); await p.waitForTimeout(1500); ok('blijft Nederlands, instellingen dicht', (await p.getAttribute('html', 'lang')) === 'nl' && !(await p.evaluate(() => document.getElementById('settings').open)));
  await p.context().close(); };

  // In de Android-app beslist Java
  const app = async () => { const p = await open('nl-NL', () => {
    window.st = { alert: true, limit: 42, min: 30, max: 55, live: true, allowed: false, canPin: false, track: ['battery', 'soc'], widgets: [{ id: 1, wide: true, items: ['battery', 'peak'] }], update: { auto: true, current: '1.5', latest: '1.6', ready: true, notes: '- Nice', at: Date.now() - 9e8, state: 'goed', samsung: true } };
    window.GraadjeNative = { language: () => sessionStorage.getItem('lang') ?? 'en', setLanguage: (x) => sessionStorage.setItem('lang', x), device: () => JSON.stringify({ model: 'SM-A366B' }), sample: () => JSON.stringify({ battery: { temp: 31.4, level: 80 }, load: 0.2, brightness: 0.4, zones: [] }), history: () => '[]', copy() {}, settings: () => JSON.stringify(st), save() {} };
  });
  ok('app volgt Java', (await p.getAttribute('html', 'lang')) === 'en'); await p.click('#open-settings'); await p.waitForTimeout(400);
  for (const u of [{}, { install: 'laden', percent: 40 }, { install: 'gestopt' }, { install: 'fout' }, { install: 'wacht' }, { install: 'toestemming' }, { ready: false }, { ready: false, state: 'fout' }, { ready: false, state: 'bezig', auto: false }]) { await p.evaluate((q) => { Object.assign(st.update, { install: '' }, q); graadjeSettings(); }, u); await p.waitForTimeout(100); await look(p, `app-${Object.values(u).join('-') || 'klaar'}`, old); }
  await p.click('.placed button'); await look(p, 'app-widget', old); await p.click('#menu button:has-text("Nederlands")'); await p.waitForTimeout(2000); ok('app wisselt', (await p.getAttribute('html', 'lang')) === 'nl'); await p.context().close(); };

  const widget = async () => { const p = await open('nl-NL'); await p.addInitScript(() => { window.GraadjeWidget = { language: () => 'en', read: () => '{"wide":true,"items":["battery","peak"]}', sample: () => '{"battery":{"temp":31.4}}' }; }); await p.goto(`file://${ROOT}/web/widget.html`); await p.waitForTimeout(500); await look(p, 'widgetkiezer'); };
  await Promise.all([door(), app(), widget()]);
  await b.close();
})();
