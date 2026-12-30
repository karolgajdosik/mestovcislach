// Upútavka na kreslené video do príbehu (1080 × 1920):
//   THREE_DIR=… node socialne/uputavka-pribeh.mjs <web> <dátum príbehu> <id videa> <sekunda záberu 0> "<kedy>" "<riadok>" ["<riadok>" …]
//   →  socialne/pribehy[-web]/uputavka-<id>/{1.jpg,pribeh.json}, neschválené. Obraz je zo scény videa, hlas musí byť nahovorený (kreslene/vyrob.py <id> hlas).
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'), tu = import.meta.dirname, [web, datum, video, cas, kedy, ...riadky] = process.argv.slice(2);
const W = { mesto: ['Mesto v číslach', '#ffd23e', '#1b1300'], doplatky: ['Doplatky liekov', '#3df5b0', '#06251b'], fakticka: ['Faktická poznámka', '#8ab4ff', '#0b1430'] }[web];
if (!W || !/^\d{4}-\d\d-\d\d$/.test(datum ?? '') || !riadky.length) throw new Error('Použitie je v hlavičke súboru');
const id = `uputavka-${video}`, dir = path.join(tu, web === 'mesto' ? 'pribehy' : `pribehy-${web}`, id), subor = path.join(dir, 'pribeh.json');
if (fs.existsSync(subor)) { const s = JSON.parse(fs.readFileSync(subor, 'utf8')); if (s.schvalene || s.fb || s.ig) throw new Error(`${id}: už schválené alebo zverejnené`); }
const k = path.join(tu, 'kreslene'), KDE = { '/three/': process.env.THREE_DIR ?? path.join(tu, '../node_modules/three'), '/s/': k, '/p/': path.join(tu, 'pisma'), '/v/': path.join(process.env.KRESLENE ?? '/tmp/kreslene', video) };
const TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const sv = http.createServer((q, r) => { try { const u = q.url.split('?')[0], x = Object.keys(KDE).find((y) => u.startsWith(y)), f = path.join(KDE[x], u.slice(x.length)), d = fs.readFileSync(f); r.setHeader('content-type', TYP[path.extname(f)] ?? 'application/octet-stream'); r.end(d); } catch { r.statusCode = 404; r.end(); } });
await new Promise((ok) => sv.listen(0, ok));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', (e) => { console.error(e.stack); process.exitCode = 1; });
await p.goto(`http://localhost:${sv.address().port}/s/scena.html?id=${video}`); await p.waitForFunction('window.ok', null, { timeout: 90000 });
const obr = await p.evaluate((t) => window.pozadie(0, t)[0], +cas), pismo = (s, w) => `@font-face{font-family:SG;src:url(data:font/ttf;base64,${fs.readFileSync(path.join(tu, `pisma/SpaceGrotesk_${s}.ttf`)).toString('base64')});font-weight:${w}}`;
await p.setContent(`<style>${pismo('500Medium', 500)}${pismo('700Bold', 700)}*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:SG;color:#fff;background:url(${obr}) center/cover}
.t{position:absolute;inset:0;background:linear-gradient(#050a24e6 0,#050a24b0 26%,#050a2400 44%,#050a2400 66%,#050a24d9 84%,#050a24 100%)}.w{position:absolute;left:64px;top:262px;font:700 38px SG;color:${W[1]}}
h1{position:absolute;left:64px;right:50px;top:330px;font:700 104px/1.06 SG;letter-spacing:-3px;text-shadow:0 6px 34px #000c}
.k{position:absolute;left:64px;right:64px;top:1440px;padding:26px 38px;border-radius:38px;background:${W[1]};color:${W[2]};display:flex;align-items:center;gap:32px;box-shadow:0 26px 70px #000a}
.k i{flex:none;width:112px;height:112px;border-radius:50%;background:${W[2]};display:grid;place-items:center}.k svg{width:62px;fill:${W[1]}}.k small{display:block;font:500 36px SG}.k strong{font:700 62px/1.1 SG;letter-spacing:-2px}</style>
<div class="t"></div><div class="w">${W[0]}</div><h1>${riadky.join('<br>')}</h1><div class="k"><i><svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L19 12z"/></svg></i><div><small>Nové video</small><strong>${kedy}</strong></div></div>`);
await p.evaluate(() => document.fonts.ready); fs.mkdirSync(dir, { recursive: true });
await p.screenshot({ path: path.join(dir, '1.jpg'), type: 'jpeg', quality: 91 }); await b.close(); sv.close();
fs.writeFileSync(subor, JSON.stringify({ id, datum, schvalene: false, obrazkov: 1, fb: null, ig: null }, null, 2) + '\n'); console.log(dir);
