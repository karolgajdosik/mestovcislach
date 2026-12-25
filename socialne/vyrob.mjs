// Vyrobí príspevky: node socialne/vyrob.mjs [téma …]  →  socialne/prispevky/<téma>/{1,2,3}.jpg + prispevok.json
// Už zverejnené alebo schválené príspevky neprepíše. Potrebuje `npm ci` a Playwright s Chromium.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { nacitaj } from './data.mjs';
import { TEMY } from './temy.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const tu = import.meta.dirname, koren = path.dirname(tu);
const D = await nacitaj(koren);
const posledny = (f, g) => Object.values(JSON.parse(fs.readFileSync(path.join(koren, 'data/obce', f), 'utf8')).obce).map(g).sort().pop();
D.rokOdpad = posledny('odpad.json', (o) => Object.keys(o).sort().pop());
D.rokVek = posledny('pohyb.json', (o) => o.vek_rok ?? '');

const chcem = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(TEMY);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
p.on('pageerror', (e) => { console.error(e.message); process.exitCode = 1; });
await p.goto(pathToFileURL(path.join(tu, 'karusel.html')).href);
await p.evaluate((d) => { window.D = d; }, D);
for (const id of chcem) {
  const dir = path.join(tu, 'prispevky', id), subor = path.join(dir, 'prispevok.json');
  const stary = fs.existsSync(subor) ? JSON.parse(fs.readFileSync(subor, 'utf8')) : null;
  if (stary && (stary.schvalene || stary.fb || stary.ig)) { console.log(id, '– schválené alebo zverejnené, nechávam'); continue; }
  const t = TEMY[id](D);
  if (t.kontrola === false || JSON.stringify(t).match(/undefined|null|NaN/)) throw new Error(`${id}: dáta nesedia s textom príspevku`);
  fs.mkdirSync(dir, { recursive: true });
  for (const [i, s] of t.snimky.entries()) {
    const zle = await p.evaluate(([x, konc]) => window.kresli(x, window.D, konc), [s, i === t.snimky.length - 1]);
    if (zle) { console.error(`${id}/${i + 1}: text presahuje obrázok`); process.exitCode = 1; }
    await p.screenshot({ path: path.join(dir, `${i + 1}.jpg`), type: 'jpeg', quality: 92 });
  }
  fs.writeFileSync(subor, JSON.stringify({ id, datum: stary?.datum ?? null, schvalene: false, text: t.text, tagy: t.tagy, popisy: t.popisy, fb: null, ig: null }, null, 2) + '\n');
  console.log(id, 'hotovo');
}
await b.close();
