// Vyrobí príspevky: node socialne/vyrob.mjs [doplatky|fakticka] [téma …]  →  socialne/prispevky[-web]/<téma>/{1,2,3}.jpg + prispevok.json
// Príbehy: node socialne/vyrob.mjs [doplatky|fakticka] pribehy [téma …]  →  socialne/pribehy[-web]/<téma>/{1,2}.{jpg,mp4} + pribeh.json
// --znova prekreslí obrázky schválených, ešte nezverejnených (nový vzhľad); text musí ostať rovnaký, inak skončí chybou.
// Už zverejnené alebo schválené príspevky neprepíše. Potrebuje `npm ci` a Playwright s Chromium.
import { odtlacokObrazu } from './prepocet.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { natoc, castice, POHYB } from './pribeh-video.mjs';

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
    if (pribehy) {
      await p.evaluate(([css, bodky]) => {
        const e = document.querySelector('.s');
        e.insertAdjacentHTML('afterbegin', `<style>${css}
          @keyframes svetlo{to{transform:rotate(360deg)}}@keyframes vyber{0%,30%,100%{transform:none;border-color:#ffffff4d}12%{transform:scale(1.045);border-color:#fff}}@keyframes vznes{50%{translate:0 -26px;scale:1.03}}@keyframes sipka{50%{transform:translateX(18px)}}
          .svetlo{left:-660px;top:-240px;width:2400px;height:2400px;background:radial-gradient(500px 420px at 72% 34%,#ffffff2e,#0000),radial-gradient(600px 460px at 26% 70%,#ffffff1f,#0000);animation:svetlo 8s linear infinite}
          .o{animation:vyber 3.5s ease-in-out infinite}.d{animation:vznes 3.5s ease-in-out infinite}.sip{animation:sipka 1.75s ease-in-out infinite}</style><div class="svetlo"></div>${bodky}`);
        document.querySelectorAll('.o').forEach((o, k) => { o.style.animationDelay = `${0.3 + k * 0.8}s`; });
      }, [POHYB, i ? castice('konfety', 46, ['#ffd23e', '#ff6a78', '#3df5b0', '#8ab4ff', '#fff']) : castice('svetielka', 34)]);
      await natoc(p, path.join(dir, `${i + 1}.mp4`), 7, { poradie: i ? 1 : 0 });
    }
  }
  if (stary?.schvalene && !pribehy) fs.writeFileSync(subor, JSON.stringify({ ...stary, popisy: t.popisy, obraz: odtlacokObrazu(t.snimky) }, null, 2) + '\n');
  if (stary?.schvalene && pribehy) fs.writeFileSync(subor, JSON.stringify({ ...stary, video: true }, null, 2) + '\n');
  if (stary?.schvalene) { console.log(id, 'prekreslené'); continue; }
  fs.writeFileSync(subor, JSON.stringify({ id, datum: stary?.datum ?? null, schvalene: false, ...(pribehy ? { obrazkov: t.snimky.length, video: true } : { ...(t.vykanie && { vykanie: true }), text: t.text, tagy: t.tagy, popisy: t.popisy, obraz: odtlacokObrazu(t.snimky), ...(stary?.anketa && { anketa: stary.anketa }), ...(stary?.fb_odkaz && { fb_odkaz: true }), ...(stary?.spoluautori && { spoluautori: stary.spoluautori }) }), fb: null, ig: null }, null, 2) + '\n');
  console.log(id, 'hotovo');
}
await b.close();
