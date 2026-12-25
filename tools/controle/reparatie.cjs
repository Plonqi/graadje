// reparatie.cjs map breedte hoogte : opent de reparatiemodus, haalt de telefoon zelf helemaal uit elkaar en zet hem weer in elkaar
const { chromium } = require('./hulp.cjs').playwright, ROOT = require('path').resolve(__dirname, '../..'); const [S, W, H] = [process.argv[2], +process.argv[3], +process.argv[4]];
const http = require('http'), fs = require('fs'), path = require('path');
const root = `${ROOT}/web`, T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const n = decodeURIComponent(q.url.split('?')[0]), f = path.join(root, n === '/' ? 'index.html' : n); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': T[path.extname(f)] || 'text/plain' }); r.end(d); } }); }).listen(0);
const ok = (n, v) => console.log(v ? 'goed ' : 'FOUT ', n);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const o = await require(`${ROOT}/node_modules/esbuild`).build({ entryPoints: [`${ROOT}/src/main.js`], bundle: true, write: false, format: 'iife', charset: 'utf8', loader: { '.webp': 'dataurl' }, plugins: [{ name: 'haak', setup(x) { x.onLoad({ filter: /src\/main\.js$/ }, () => ({ contents: fs.readFileSync(`${ROOT}/src/main.js`, 'utf8') + '\nObject.assign(window,{stage,tools,work,repair});', resolveDir: `${ROOT}/src` })); } }] }); // zodat we erbij kunnen
  const p = await (await b.newContext({ hasTouch: true, viewport: { width: W, height: H }, deviceScaleFactor: +process.argv[5] || 1, reducedMotion: 'reduce' })).newPage(); p.on('pageerror', (e) => ok(e.message, false));
  await p.route('**/app.js', (r) => r.fulfill({ body: o.outputFiles[0].text, contentType: 'text/javascript' }));
  const start = async (id) => { await p.evaluate((i) => localStorage.setItem('graadje', JSON.stringify({ phone: i, view: 'inside' })), id); await p.reload(); await p.waitForTimeout(1500); };
  const shot = (n) => p.screenshot({ path: `${S}/reparatie-${W}x${H}-${n}.png` });
  const fits = () => p.evaluate(() => ['repair-name', 'repair-close', 'repair-card', 'repair-reset'].every((id) => { const e = document.getElementById(id), r = e.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2; return r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && e.scrollWidth <= e.clientWidth && (e.tagName !== 'BUTTON' || (r.height >= 44 && e.contains(document.elementFromPoint(x, y)))); }));
  const count = () => p.textContent('#repair-count');
  const next = async () => { await p.evaluate(() => document.getElementById('repair-next').click()); await p.waitForTimeout(150); }; // de knop voor het toetsenbord; met de vinger doe je alles zelf
  await p.goto(`http://localhost:${srv.address().port}/`);
  await start('s25'); ok('geen knop bij een toestel zonder stappen', !(await p.isVisible('#open-repair')));
  await start('s26'); ok('knop bij de S26', await p.isVisible('#open-repair')); await shot('knop');
  const look = () => p.evaluate(() => [document.querySelectorAll('.drop:not(.off)').length, document.querySelector('.drop:not(.off)').style.transform, getComputedStyle(document.getElementById('top')).visibility].join());
  const before = await look();
  await p.click('#open-repair'); await p.waitForTimeout(500);
  ok('modus open op stap 1', /^Stap 1 van/.test(await count())); ok('gewone knoppen zijn weg', !(await p.isVisible('#top')) && !(await p.isVisible('#views')) && !(await p.isVisible('.drop')));
  ok('alles past en is aan te tikken', await fits()); ok('opnieuw nog uit', await p.isDisabled('#repair-reset')); ok('geen knop om het voor je te doen', await p.evaluate(() => document.getElementById('repair-next').getBoundingClientRect().width <= 1)); await shot('stap1');
  // Vanaf hier zetten we de klok zelf, anders duurt tekenen op de computer te lang
  const w = W, h = H;
 // de klok zelf zetten: anders duurt tekenen op de computer te lang
 await p.evaluate(()=>{ window.requestAnimationFrame=()=>1; cancelAnimationFrame(stage.raf); stage.raf=0; stage.run=()=>{}; window.step=(s,draw)=>{ for(let i=0;i<Math.ceil(s*20);i++){ stage.tick(0.05); if(repair.open) work.tick(0.05); stage.pivot.updateMatrixWorld(true); } stage.fresh=true; stage.draw(); }; });
 const later=(s)=>p.evaluate((s)=>step(s),s);
 await p.waitForTimeout(1500); await later(3); await p.waitForTimeout(300); await later(1);
 const off=()=>p.evaluate(()=>{const r=stage.canvas.parentElement.getBoundingClientRect();return [r.left,r.top]});
 const [ox,oy]=await off();
 const mouse={ async down(q){await p.mouse.move(q[0]+ox,q[1]+oy); await p.mouse.down(); await later(.05)}, async move(q){await p.mouse.move(q[0]+ox,q[1]+oy,{steps:2}); await later(.05)}, async up(){await p.mouse.up(); await later(.1)} };
 const info=()=>p.evaluate(()=>{const n=repair.now;return n&&n.act?{do:n.act.do,tool:n.act.tool??null,left:n.act.items.filter(q=>!n.did.includes(q)),back:n.back,at:n.at,step:n.step,say:document.getElementById('repair-tool').textContent}:null});
 const hand=()=>p.evaluate(()=>tools.hand);
 const toolPos=(id)=>p.evaluate((id)=>{const t=tools.list.find(t=>t.spot.id===id);return t?[t.spot.x,t.spot.y]:null},id);
 const pickUp=async(id)=>{ if(await hand()===id) return; const q=await toolPos(id); if(!q) throw new Error('geen '+id); if(q[0]<0||q[1]<0||q[0]>w||q[1]>h) throw new Error(`${id} buiten beeld ${q.map(Math.round)}`); await mouse.down(q); await mouse.up(); await later(.8); if(await hand()!==id) throw new Error('niet gepakt '+id); };
 const spot=(item,does)=>p.evaluate(([i,d])=>work.spot(i,d),[item,does]);
 const onPart=(id)=>p.evaluate((id)=>{const c=work.spot(id,'x');for(let d=0;d<200;d+=3)for(let a=0;a<6.28;a+=d?4/d:7){const x=c[0]+Math.cos(a)*d,y=c[1]+Math.sin(a)*d;if(stage.partAt(x,y)===id&&(!tools.hit(x,y)||work.onPhone(x,y))&&x>2&&y>2&&x<innerWidth-2&&y<innerHeight-2)return [x,y]}return null},id);
 const outline=()=>p.evaluate(()=>{const q=[[0,0],[1,0],[1,1],[0,1]].map(([a,b])=>stage.phonePoint(a,b)),x=q.map(c=>c[0]),y=q.map(c=>c[1]);return {x0:Math.min(...x),x1:Math.max(...x),y0:Math.min(...y),y1:Math.max(...y)}});
 const away=async()=>{const r=await outline(); return [w-6,(r.y0+r.y1)/2];};
 const ID={spudger:'nylon',lijmverwarmer:'fohn',warmtemeter:'meter',lijmrol:'lijm'};
 let n=0, last='', stuck=0; const seen=new Set();
 while(n<400){
  const a=await info(); if(!a) break;
  if(n>50 && !a.back && a.at===0) break;
  const key=a.do+a.left.join()+a.at+a.back; if(key===last){ if(++stuck>2){ ok(`vast bij ${a.do} ${a.left}`, false); break; } } else stuck=0; last=key;
  n++; const item=a.left[0], tool=a.tool&&(ID[a.tool]??a.tool);
  try{
  if(tool && a.do!=='warm' && !seen.has(a.do) && ['snij','draai','wip'].includes(a.do)){ seen.add(a.do); await p.evaluate(()=>{ for(const t of tools.list) if(t.up&&!t.stuck) tools.back(t); }); await later(1); const q=a.do==='snij'?await (async()=>{const r=await outline();return [(r.x0+r.x1)/2,r.y1]})():await onPart(item)??await spot(item,a.do); await mouse.down(q); await mouse.move([q[0]+40,q[1]]); await later(1.2); await mouse.up(); await later(.3); ok(`${a.do} gaat niet zonder ${a.tool}`, (await info()).left.length===a.left.length); }
  if(a.do==='zuig' && !seen.has('zuig')){ seen.add('zuig'); const from=await toolPos('zuignap'), to=await spot(item,'zuig'); await mouse.down(from); await mouse.move([(from[0]+to[0])/2,(from[1]+to[1])/2]); await mouse.move(to); await mouse.up(); await later(.6); ok('de zuignap erheen slepen kan ook', (await info()).do==='trek'); continue; }
  if(tool && a.do!=='warm') await pickUp(tool);
  if(a.do==='warm'){ if(!seen.has('warm')){ seen.add('warm'); await pickUp('meter'); const r=await outline(), c=[(r.x0+r.x1)/2,(r.y0+r.y1)/2]; await mouse.down(c); await later(.9); ok('koud is niet genoeg', /nog te koud/.test(await p.textContent('#repair-tool')) && (await info()).do==='warm'); await mouse.up(); } await pickUp('fohn'); const r=await outline(), c=[(r.x0+r.x1)/2,(r.y0+r.y1)/2]; await mouse.down(c); await later(6.3); await mouse.up(); await pickUp('meter'); await mouse.down(c); await later(.3); await later(.5); await mouse.up(); }
  else if(['knop','klik','druk'].includes(a.do)){ const q=await spot(item,a.do); await mouse.down(q); await later(1.5); await mouse.up(); }
  else if(a.do==='zuig'){ const q=await spot(item,a.do); await mouse.down(q); await mouse.up(); await later(.3); }
  else if(['trek','lipje','wip'].includes(a.do)){ const q=a.do==='trek'?await p.evaluate(()=>tools.stuckAt):await spot(item,a.do); await mouse.down(q); await mouse.move([q[0],q[1]-30]); await mouse.move([q[0],q[1]-70]); await mouse.up(); }
  else if(['snij','veeg','plak'].includes(a.do)){ const r=await outline(); const E={boven:[[r.x0,r.y0],[r.x1,r.y0]],onder:[[r.x0,r.y1],[r.x1,r.y1]],links:[[r.x0,r.y0],[r.x0,r.y1]],rechts:[[r.x1,r.y0],[r.x1,r.y1]]}[item.split('@')[1]];
    if(a.do==='snij' && await p.evaluate(()=>work.temp)<60){ console.log('opnieuw warm'); await pickUp('fohn'); const c=[(r.x0+r.x1)/2,(r.y0+r.y1)/2]; await mouse.down(c); await later(4); await mouse.up(); await pickUp(tool); }
    await mouse.down(E[0]); for(let i=1;i<=10;i++) await mouse.move([E[0][0]+(E[1][0]-E[0][0])*i/10,E[0][1]+(E[1][1]-E[0][1])*i/10]); await mouse.up(); }
  else if(a.do==='til'||a.do==='leg'){ await later(1.2); const q=await onPart(item); if(!q) throw new Error('niet aan te raken '+item); const to=a.do==='til'?await away():await (async()=>{const r=await outline();return [(r.x0+r.x1)/2,(r.y0+r.y1)/2]})(); await mouse.down(q); await mouse.move([(q[0]+to[0])/2,(q[1]+to[1])/2]); await mouse.move(to); await mouse.up(); await later(1); }
  else if(a.do==='draai'){ const q=await onPart(item); if(!q) throw new Error('niet aan te raken '+item); await mouse.down(q); await later(1.1); const to=await away(); await mouse.move(to); await mouse.up(); await later(.4); }
  else if(a.do==='vast'){ await later(.6); const q=await onPart(item); if(!q) throw new Error('niet aan te raken '+item); await mouse.down(q); await mouse.move([q[0]+12,q[1]]); const to=await spot(item,'vast'); await mouse.move(to); await later(1.1); await mouse.up(); await later(.2); }
  } catch(e){ ok(`${e.message} bij ${a.do}`, false); break; }
 }
  ok('helemaal uit elkaar en weer in elkaar', n > 90 && (await p.evaluate(() => repair.now.at === 0 && stage.phone.loose.home && !stage.loose.some((q) => q.out))));
  // Draaien en zoomen met de vingers, en daarna klopt het aanraken nog
  await later(2); const finger = await p.context().newCDPSession(p), touch = async (type, pts) => { await finger.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x: x + ox, y: y + oy, id })) }); await later(.05); };
  const view = () => p.evaluate(() => ({ spin: stage.seen.spin, zoom: stage.zoom }));
  const cx = W * 0.5, cy = H * 0.3; await touch('touchStart', [[cx - 40, cy]]); await touch('touchStart', [[cx - 40, cy], [cx + 40, cy]]);
  for (let i = 1; i <= 6; i++) { const a = i * 0.12, d = 40 + i * 8; await touch('touchMove', [[cx - d * Math.cos(a), cy - d * Math.sin(a)], [cx + d * Math.cos(a), cy + d * Math.sin(a)]]); }
  await touch('touchEnd', []); await later(1); const after = await view(); ok('twee vingers zoomen en draaien', after.zoom > 1.3 && after.spin > 0.4);
  await p.evaluate(() => stage.straight()); await later(1); ok('recht zet alles terug', (await view()).spin === 0 && (await view()).zoom === 1);
  await p.click('#view-turn'); await p.click('#view-turn'); await later(1); ok('de draaiknop draait', Math.abs((await view()).spin - Math.PI / 2) < 0.01);
  { const q = await spot('power', 'knop'); await mouse.down(q); await later(1.5); await mouse.up(); ok('gedraaid werkt de aan-uitknop ook', (await info()).do === 'warm'); }
  await shot('gedraaid'); await p.click('#view-straight'); await later(.5);
  ok('knoppen om te kijken zijn te raken', await p.evaluate(() => ['view-in', 'view-out', 'view-turn', 'view-straight'].every((id) => { const e = document.getElementById(id), r = e.getBoundingClientRect(); return r.left >= 0 && r.top >= 0 && e.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); })));
  await p.evaluate(() => { document.getElementById('repair-next').click(); step(3); });
  await p.click('#repair-reset'); await later(3); ok('opnieuw begint bij stap 1', /^Stap 1 van/.test(await count()) && (await p.evaluate(() => stage.phone.loose.home))); await shot('klaar');
  await p.click('#repair-close'); await later(4); ok('sluiten haalt alles weg', !(await p.isVisible('#repair-card')) && (await p.locator('#tools button').count()) <= 2);
  await p.click('#open-repair'); ok('terugknop van Android sluit de modus', (await p.evaluate(() => graadjeBack())) && !(await p.isVisible('#repair-card')));
  await p.click('#open-repair'); await p.keyboard.press('Escape'); ok('Escape sluit de modus', !(await p.isVisible('#repair-card')));
  await b.close(); srv.close();
})();
