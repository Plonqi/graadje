// Bundelt de app naar web/ en kopieert die naar de Android-app.
import { build } from 'esbuild';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
await mkdir(`${root}/web/fonts`, { recursive: true });
await cp(`${root}/node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2`, `${root}/web/fonts/geist.woff2`);
await build({
  entryPoints: { app: `${root}/src/main.js`, widget: `${root}/src/widget-page.js` }, outdir: `${root}/web`,
  bundle: true, minify: true, format: 'iife', target: ['chrome80', 'safari15'], loader: { '.webp': 'dataurl' }, charset: 'utf8', legalComments: 'eof',
});
// De andere achtergronden: elke foto als los script dat zichzelf aanmeldt bij src/mat.js, plus een plaatje voor het menu
await rm(`${root}/web/mat`, { recursive: true, force: true }); await mkdir(`${root}/web/mat`);
for (const name of await readdir(`${root}/src/mat`)) {
  const photo = name.match(/^(\w+-(?:staand|liggend|staal|nylon))\.webp$/)?.[1], small = name.match(/^menu-(\w+\.webp)$/)?.[1];
  if (photo) await writeFile(`${root}/web/mat/${photo}.js`, `graadjeFoto('${photo}','data:image/webp;base64,${await readFile(`${root}/src/mat/${name}`, 'base64')}')\n`);
  if (small) await cp(`${root}/src/mat/${name}`, `${root}/web/mat/${small}`);
}
const assets = `${root}/android/app/src/main/assets`;
await rm(assets, { recursive: true, force: true });
await cp(`${root}/web`, assets, { recursive: true });
console.log('Klaar: web/ en android/app/src/main/assets/');
