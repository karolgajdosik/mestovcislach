// `--nad="Nová appka"` zmení malý riadok v tlačidle, `--nahlad` uloží len 1.jpg, `--id=<názov>` iný priečinok (napr. druhá upútavka na to isté video).
// Upútavka na kreslené video do príbehu (1080 × 1920):
//   THREE_DIR=… node socialne/uputavka-pribeh.mjs <web> <dátum príbehu> <id videa> <sekunda záberu 0> "<kedy>" "<riadok>" ["<riadok>" …]
//   →  socialne/pribehy[-web]/uputavka-<id>/{1.jpg,1.mp4,pribeh.json}, neschválené. Obraz sú prvé sekundy scény videa v pohybe, pod nimi hudba (pribeh-video.mjs).
//   Hlas nemusí byť nahovorený, stačí `cas.json` s dĺžkami; keď chýba, doplní sa náhradný (postavy vtedy nehovoria). Trvá asi 5 minút.
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module';
import { natoc, zapis, smie, POHYB } from './pribeh-video.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'), tu = import.meta.dirname, [web, datum, video, cas, kedy, ...riadky] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const W = { mesto: ['Mesto v číslach', '#ffd23e', '#1b1300'], doplatky: ['Doplatky liekov', '#3df5b0', '#06251b'], fakticka: ['Faktická poznámka', '#8ab4ff', '#0b1430'] }[web];
if (!W || !/^\d{4}-\d\d-\d\d$/.test(datum ?? '') || !riadky.length) throw new Error('Použitie je v hlavičke súboru');
const id = process.argv.find((a) => a.startsWith('--id='))?.slice(5) ?? `uputavka-${video}`, dir = path.join(tu, web === 'mesto' ? 'pribehy' : `pribehy-${web}`, id), subor = path.join(dir, 'pribeh.json');
smie(subor, id);
const nad = process.argv.find((a) => a.startsWith('--nad='))?.slice(6) ?? 'Nové video'; // malý riadok v tlačidle
const k = path.join(tu, 'kreslene'), KDE = { '/three/': process.env.THREE_DIR ?? path.join(tu, '../node_modules/three'), '/s/': k, '/p/': path.join(tu, 'pisma'), '/v/': path.join(process.env.KRESLENE ?? '/tmp/kreslene', video) };
const TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const sv = http.createServer((q, r) => { try { const u = q.url.split('?')[0], x = Object.keys(KDE).find((y) => u.startsWith(y)), f = path.join(KDE[x], u.slice(x.length)), d = fs.readFileSync(f); r.setHeader('content-type', TYP[path.extname(f)] ?? 'application/octet-stream'); r.end(d); } catch { r.statusCode = 404; r.end(); } });
const V = KDE['/v/'], DL = 7, FPS = 30; if (!fs.existsSync(`${V}/cas.json`)) { fs.mkdirSync(V, { recursive: true }); fs.writeFileSync(`${V}/cas.json`, JSON.stringify({ dl: 60, zac: Array.from({ length: 12 }, (_, i) => i * 5), kon: Array.from({ length: 12 }, (_, i) => i * 5 + 4), env: Array(1800).fill(0) })); }
await new Promise((ok) => sv.listen(0, ok));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', (e) => { console.error(e.stack); process.exitCode = 1; });
await p.goto(`http://localhost:${sv.address().port}/s/scena.html?id=${video}`); await p.waitForFunction('window.ok', null, { timeout: 90000 });
const obr = await p.evaluate(([t, d]) => window.pozadie(0, t, d)[0], [+cas, DL]), pismo = (s, w) => `@font-face{font-family:SG;src:url(data:font/ttf;base64,${fs.readFileSync(path.join(tu, `pisma/SpaceGrotesk_${s}.ttf`)).toString('base64')});font-weight:${w}}`;
// Scénu kreslia tri stránky naraz, texty a pohyb sa nad ňou skladajú v štvrtej.
const stranky = [p, ...await Promise.all([1, 2].map(async () => { const x = await b.newPage(); await x.goto(p.url()); await x.waitForFunction('window.ok', null, { timeout: 90000 }); return x; }))], N = DL * FPS, zabery = Array(N); let dalsi = 0;
if (!process.argv.includes('--nahlad')) await Promise.all(stranky.map(async (x) => { while (dalsi < N) { const i = dalsi++; zabery[i] = await x.evaluate(([t, d]) => window.pozadie(0, t, d, t)[0], [i / FPS, DL]); } }));
const o = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await o.setContent(`<style>${POHYB}${pismo('500Medium', 500)}${pismo('700Bold', 700)}*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:SG;color:#fff}.o{position:absolute;inset:0;width:1080px;height:1920px}
.t{position:absolute;inset:0;background:linear-gradient(#050a24e6 0,#050a24b0 26%,#050a2400 44%,#050a2400 66%,#050a24d9 84%,#050a24 100%)}.w{position:absolute;left:64px;top:262px;font:700 38px SG;color:${W[1]}}
h1{position:absolute;left:64px;right:50px;top:330px;font:700 104px/1.06 SG;letter-spacing:-3px;text-shadow:0 6px 34px #000c}
.k{position:absolute;left:64px;right:64px;top:1440px;padding:26px 38px;border-radius:38px;background:${W[1]};color:${W[2]};display:flex;align-items:center;gap:32px;box-shadow:0 26px 70px #000a;animation:pulz 2.333s ease-in-out infinite}
.k i{--v:${W[1]};animation:vlna 1.75s ease-out infinite;flex:none;width:112px;height:112px;border-radius:50%;background:${W[2]};display:grid;place-items:center}.k svg{width:62px;fill:${W[1]}}.k small{display:block;font:500 36px SG}.k strong{font:700 62px/1.1 SG;letter-spacing:-2px}</style>
<img class="o" src="${obr}"><div class="t"></div><div class="w">${W[0]}</div><h1>${riadky.join('<br>')}</h1><div class="k"><i><svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L19 12z"/></svg></i><div><small>${nad}</small><strong>${kedy}</strong></div></div>`);
await o.evaluate(() => document.fonts.ready); fs.mkdirSync(dir, { recursive: true });
await o.screenshot({ path: path.join(dir, '1.jpg'), type: 'jpeg', quality: 91 });
if (!process.argv.includes('--nahlad')) {
  await natoc(o, path.join(dir, '1.mp4'), DL, { pred: (t) => o.evaluate(async (u) => { const e = document.querySelector('.o'); e.src = u; await e.decode(); }, zabery[Math.round(t * FPS)]) });
  zapis(subor, { id, datum, schvalene: false, obrazkov: 1, fb: null, ig: null });
}
await b.close(); sv.close(); console.log(dir);
