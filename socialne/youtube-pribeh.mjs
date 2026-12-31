// Týždenná pozvánka na YouTube kanál do príbehu na Instagrame Mesta v číslach (raz týždenne, Karol 29. 12. 2026):
//   node socialne/youtube-pribeh.mjs <dátum> <stred> <vľavo> <vpravo>   →  socialne/pribehy/youtube-<dátum>/{1.jpg,1.mp4,pribeh.json}
// Videá (priečinok v reels/ alebo youtube/) musia byť v deň príbehu už na kanáli. Klikateľný odkaz API Mety do príbehu nedá, preto je v ňom názov kanála.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { natoc, zapis, smie, castice, POHYB } from './pribeh-video.mjs';
const tu = import.meta.dirname, [datum, ...videa] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!/^\d{4}-\d\d-\d\d$/.test(datum ?? '') || videa.length !== 3) throw new Error('Použitie: node socialne/youtube-pribeh.mjs <dátum> <stred> <vľavo> <vpravo>');
const b64 = (f) => fs.readFileSync(path.join(tu, f)).toString('base64');
const obal = (id) => ['reels', 'youtube'].map((d) => `${d}/${id}/obal.jpg`).find((f) => fs.existsSync(path.join(tu, f))) ?? (() => { throw new Error(`${id}: chýba obal.jpg`); })();
const [stred, vlavo, vpravo] = videa.map((v) => `data:image/jpeg;base64,${b64(obal(v))}`);
// Rovnaké poistky ako vyrob.mjs: schválené ani zverejnené sa neprepisuje.
const id = `youtube-${datum}`, dir = path.join(tu, 'pribehy', id), subor = path.join(dir, 'pribeh.json');
smie(subor, id);
const pismo = (s, w) => `@font-face{font-family:SG;src:url(data:font/ttf;base64,${b64(`pisma/SpaceGrotesk_${s}.ttf`)});font-weight:${w}}`;
const hra = '<i><svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L19 12z"/></svg></i>';
const html = `<style>${POHYB}@keyframes ka{50%{transform:translate3d(-334px,30px,-200px) rotateY(16deg) rotateZ(-3deg)}}@keyframes kc{50%{transform:translate3d(334px,78px,-200px) rotateY(-16deg) rotateZ(3deg)}}@keyframes ks{25%{transform:translateY(-14px) rotateY(7deg)}75%{transform:translateY(10px) rotateY(-7deg)}}@keyframes lesk{0%{background-position:160% 0}60%,100%{background-position:-80% 0}}${pismo('500Medium', 500)}${pismo('700Bold', 700)}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:SG;color:#fff;background:#0a0620}
.p{position:absolute;inset:-120px;background:url(${stred}) center/cover;filter:blur(46px) saturate(1.35) brightness(.62)}
.t{position:absolute;inset:0;background:linear-gradient(#0a0620ee 0,#0a062099 24%,#0a062000 46%,#0a062000 62%,#0a0620dd 82%,#0a0620 100%),radial-gradient(760px 520px at 50% 56%,#ff3b5c55,#0000)}
.z{position:absolute;left:64px;top:262px;display:flex;align-items:center;gap:18px;font:700 34px SG}.z svg{width:62px;height:62px}
h1{position:absolute;left:64px;right:64px;top:350px;font:700 90px/1.08 SG;letter-spacing:-3px;text-shadow:0 6px 30px #0008}h1 b{color:#ffd83d}
.s{position:absolute;left:0;right:0;top:606px;height:900px;perspective:1700px}
.k{position:absolute;top:0;left:50%;width:484px;height:860px;margin-left:-242px;border-radius:38px;background-size:cover;box-shadow:0 0 0 7px #fff,0 40px 90px #000b}
.k{animation:ks 8s ease-in-out infinite}.a{animation:ka 8s ease-in-out infinite;transform:translate3d(-318px,54px,-260px) rotateY(24deg) rotateZ(-5deg)}.c{animation:kc 8s ease-in-out infinite;transform:translate3d(318px,54px,-260px) rotateY(-24deg) rotateZ(5deg)}
.k::after{content:"";position:absolute;inset:0;border-radius:38px;background:linear-gradient(125deg,#fff5 0,#fff0 32%),linear-gradient(115deg,#fff0 40%,#fff6 50%,#fff0 60%) 160% 0/220% 100% no-repeat;animation:lesk 4s ease-in-out infinite}.a::before,.c::before{content:"";position:absolute;inset:0;border-radius:38px;background:#0a062055}
i{position:absolute;z-index:2;right:-44px;top:-44px;width:140px;height:140px;border-radius:50%;background:#e8112d;display:grid;place-items:center;box-shadow:0 14px 44px #000a,0 0 0 10px #ffffff3d;animation:pulz 1s ease-in-out infinite}i svg{width:82px;fill:#fff}
.o{position:absolute;left:64px;right:64px;top:1500px;padding:24px 34px;border-radius:34px;background:#fff;color:#14092e;text-align:center;box-shadow:0 24px 60px #000a;animation:pulz 2.667s ease-in-out infinite}.o small{display:block;font:500 34px SG;color:#54486f}.o strong{font:700 60px/1.15 SG;letter-spacing:-1.5px}
</style><div class="p"></div>${castice('svetielka', 40, ['#ffd83d', '#ff7a90', '#fff'])}<div class="t"></div>
<div class="z"><svg viewBox="0 0 62 62"><rect width="62" height="62" rx="12" fill="#c8102e"/><g fill="#fff"><rect x="13" y="34" width="9" height="14" rx="2"/><rect x="26.500" y="24" width="9" height="24" rx="2"/><rect x="40" y="14" width="9" height="34" rx="2"/></g></svg>Mesto v číslach</div>
<h1>Čísla o\u00a0Slovensku, <b>každý deň nové video</b></h1>
<div class="s"><div class="k a" style="background-image:url(${vlavo})"></div><div class="k c" style="background-image:url(${vpravo})"></div><div class="k" style="background-image:url(${stred})">${hra}</div></div>
<div class="o"><small>Vyhľadaj na YouTube</small><strong>Mesto v číslach</strong></div>`;
const { chromium } = createRequire(path.join(execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim(), 'x'))('playwright');
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(html);
await p.evaluate(() => document.fonts.ready);
fs.mkdirSync(dir, { recursive: true });
await p.screenshot({ path: path.join(dir, '1.jpg'), type: 'jpeg', quality: 90 });
await natoc(p, path.join(dir, '1.mp4'), 8);
await b.close();
zapis(subor, { id, datum, schvalene: false, obrazkov: 1, siete: ['ig'], videa, fb: null, ig: null });
