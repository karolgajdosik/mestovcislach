// Titulné obrázky videí do mriežky: node socialne/vyrob-titulky.mjs [web/téma …]  →  obal.jpg a "titulka": true v reel.json
// Zoznam je v titulky.json: scena = súbor z grafika/, text = [prvý riadok, druhý farebný], vyrez = [vľavo, vpravo, hore, dole] miesto v scéne,
// ktoré má byť vidieť zblízka, otaznik = [x, y, polomer] v scéne prekryje to, čo by prezradilo odpoveď, zakry = nad výrezom je tma. Už zverejnené nechá tak.
// Instagram v mriežke ukáže len stred 3 : 4, preto je všetko podstatné medzi 240. a 1680. bodom výšky.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const tu = import.meta.dirname, zoznam = JSON.parse(fs.readFileSync(path.join(tu, 'titulky.json'), 'utf8'));
const FARBY = { mesto: ['#ffcf4a', '#4a0d18'], doplatky: ['#5dffb0', '#0a7f55'], fakticka: ['#ffcf4a', '#2f5fd6'] };
const HORE = 690, DOLE = 1640, data = (f, typ) => `data:${typ};base64,${fs.readFileSync(path.join(tu, f)).toString('base64')}`;

const chcem = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(zoznam);
const b = await chromium.launch(), pismo = data('pisma/SpaceGrotesk_700Bold.ttf', 'font/ttf');
const jeden = async (p, kluc) => {
  const [web, id] = kluc.split('/'), t = zoznam[kluc], dir = path.join(tu, web === 'mesto' ? 'reels' : `reels-${web}`, id), subor = path.join(dir, 'reel.json');
  if (!t) throw new Error(`${kluc}: nie je v titulky.json`);
  const reel = JSON.parse(fs.readFileSync(subor, 'utf8'));
  if (reel.fb || reel.ig || reel.yt || reel.spoluautori) { console.log(kluc, '– zverejnené alebo dohodnuté, nechávam'); return; }
  const [x0, x1, y0, y1] = t.vyrez, z = Math.max(1, Math.min(2.1, 1050 / (x1 - x0), (DOLE - HORE) / (y1 - y0)));
  const vlavo = Math.min(0, Math.max(1080 - 1080 * z, 540 - (x0 + x1) / 2 * z)), hore = t.zakry ? 920 - y0 * z : Math.max(1920 - 1920 * z, (HORE + DOLE) / 2 - (y0 + y1) / 2 * z);
  const [svetla, tmava] = FARBY[web], o = t.otaznik;
  await p.setContent(`<style>@font-face{font-family:SG;src:url(${pismo})}body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#05070e;position:relative;font:700 150px/1 SG}
    img,i,h1,b{position:absolute}img{left:${vlavo}px;top:${hore}px;width:${1080 * z}px}i{inset:0;background:linear-gradient(#05070e 24%,${t.zakry ? '#05070e 45%,#05070e00 48%' : '#05070ed0 32%,#05070e00 43%'}),linear-gradient(0deg,${tmava}88,#0000 38%)}
    h1{left:66px;top:290px;margin:0;color:#fff;font-size:inherit;letter-spacing:-.03em;text-shadow:0 6px 28px #000c}h1 span{display:block;width:max-content;max-width:950px}h1 span+span{color:${svetla}}
    b{translate:-50% -50%;border-radius:50%;background:${svetla};color:#06101c;display:grid;place-items:center;box-shadow:0 0 60px #000a}</style>
    <img src="${data(`grafika/${t.scena}.jpg`, 'image/jpeg')}"><i></i>${o ? `<b style="left:${vlavo + o[0] * z}px;top:${hore + o[1] * z}px;width:${2 * o[2] * z}px;height:${2 * o[2] * z}px;font-size:${1.5 * o[2] * z}px">?</b>` : ''}<h1>${t.text.map((r) => `<span>${r}</span>`).join('')}</h1>`);
  // Najväčšie písmo, pri ktorom sa slová nelámu a nadpis má najviac tri riadky.
  const velkost = await p.evaluate(async () => { await document.fonts.ready; await document.querySelector('img').decode(); const h = document.querySelector('h1');
    for (let v = 156; v >= 90; v -= 2) { document.body.style.fontSize = `${v}px`; if (h.offsetHeight <= 3 * v + 4 && h.offsetHeight <= 440 && [...h.children].every((e) => e.scrollWidth <= 950)) return v; } return 0; });
  if (!velkost) throw new Error(`${kluc}: titulok sa nezmestí`);
  await p.screenshot({ path: path.join(dir, 'obal.jpg'), type: 'jpeg', quality: 90 });
  if (!reel.titulka) { const { fb, ig, ...ostatne } = reel; fs.writeFileSync(subor, JSON.stringify({ ...ostatne, titulka: true, fb, ig }, null, 2) + '\n'); }
};
const rad = [...chcem];
await Promise.all([1, 2, 3].map(async () => { const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); for (let k; (k = rad.shift());) await jeden(p, k); }));
await b.close();
console.log('hotovo', chcem.length);
