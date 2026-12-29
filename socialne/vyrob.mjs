// Vyrobí príspevky: node socialne/vyrob.mjs [doplatky|fakticka] [téma …]  →  socialne/prispevky[-web]/<téma>/{1,2,3}.jpg + prispevok.json
// Príbehy: node socialne/vyrob.mjs [doplatky|fakticka] pribehy [téma …]  →  socialne/pribehy[-web]/<téma>/{1,2}.jpg + pribeh.json
// --znova prekreslí obrázky schválených, ešte nezverejnených (nový vzhľad); text musí ostať rovnaký, inak skončí chybou.
// Už zverejnené alebo schválené príspevky neprepíše. Potrebuje `npm ci` a Playwright s Chromium.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const tu = import.meta.dirname, koren = path.dirname(tu);
const web = ['doplatky', 'fakticka'].includes(process.argv[2]) ? process.argv[2] : 'mesto', pripona = web === 'mesto' ? '' : `-${web}`;
const { nacitaj } = await import(`./data${pripona}.mjs`), { TEMY } = await import(`./temy${pripona}.mjs`);
const D = await nacitaj(koren);
const posledny = (f, g) => Object.values(JSON.parse(fs.readFileSync(path.join(koren, 'data/obce', f), 'utf8')).obce).map(g).sort().pop();
if (web === 'mesto') D.rokOdpad = posledny('odpad.json', (o) => Object.keys(o).sort().pop());
if (web === 'mesto') D.rokVek = posledny('pohyb.json', (o) => o.vek_rok ?? '');

const znova = process.argv.includes('--znova');
let zadane = process.argv.slice(web === 'mesto' ? 2 : 3).filter((a) => a !== '--znova');
const pribehy = zadane[0] === 'pribehy', temy = pribehy ? (await import('./temy-pribehy.mjs')).PRIBEHY[web] : TEMY;
if (pribehy) zadane = zadane.slice(1);
const chcem = zadane.length ? zadane : Object.keys(temy);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: pribehy ? 1920 : 1350 } });
p.on('pageerror', (e) => { console.error(e.message); process.exitCode = 1; });
await p.goto(pathToFileURL(path.join(tu, 'karusel.html')).href);
await p.evaluate((d) => { window.D = d; }, JSON.parse(JSON.stringify(D)));
for (const id of chcem) {
  const dir = path.join(tu, `${pribehy ? 'pribehy' : 'prispevky'}${pripona}`, id), subor = path.join(dir, pribehy ? 'pribeh.json' : 'prispevok.json');
  const stary = fs.existsSync(subor) ? JSON.parse(fs.readFileSync(subor, 'utf8')) : null;
  if (stary && (stary.fb || stary.ig || (stary.schvalene && (!znova || stary.spoluautori)))) { console.log(id, '– schválené alebo zverejnené, nechávam'); continue; }
  const t = temy[id](D);
  if (t.kontrola === false || JSON.stringify(t).match(/undefined|null|NaN/)) throw new Error(`${id}: dáta nesedia s textom príspevku`);
  if (stary?.schvalene && !pribehy && stary.text !== t.text) throw new Error(`${id}: text sa zmenil, treba nový súhlas`);
  fs.mkdirSync(dir, { recursive: true });
  for (const [i, s] of t.snimky.entries()) {
    const zle = await p.evaluate(([x, konc, w]) => window.kresli(x, window.D, konc, w), [s, i === t.snimky.length - 1, web]);
    if (zle) { console.error(`${id}/${i + 1}: text presahuje obrázok`); process.exitCode = 1; }
    await p.screenshot({ path: path.join(dir, `${i + 1}.jpg`), type: 'jpeg', quality: 92 });
  }
  if (stary?.schvalene && !pribehy) fs.writeFileSync(subor, JSON.stringify({ ...stary, popisy: t.popisy }, null, 2) + '\n');
  if (stary?.schvalene) { console.log(id, 'prekreslené'); continue; }
  fs.writeFileSync(subor, JSON.stringify({ id, datum: stary?.datum ?? null, schvalene: false, ...(pribehy ? { obrazkov: t.snimky.length } : { ...(t.vykanie && { vykanie: true }), text: t.text, tagy: t.tagy, popisy: t.popisy, ...(stary?.anketa && { anketa: stary.anketa }), ...(stary?.fb_odkaz && { fb_odkaz: true }), ...(stary?.spoluautori && { spoluautori: stary.spoluautori }) }), fb: null, ig: null }, null, 2) + '\n');
  console.log(id, 'hotovo');
}
await b.close();
