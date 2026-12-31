// Príbeh „Čo máme zlepšiť?“ (1080 × 1920, jeden obrázok na web) z hotových 3D scén v grafika/:
//   node socialne/podnety-pribeh.mjs <web> <dátum príbehu>  →  socialne/pribehy[-web]/podnety-<rok>/{1.jpg,1.mp4,pribeh.json}, neschválené.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
import { natoc, zapis, smie, castice, POHYB } from './pribeh-video.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'), tu = import.meta.dirname, [web, datum] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
// posun = kde v obraze začína scéna; tabula = prekrytie nápisu, ktorý je v scéne
const W = {
  mesto: { meno: 'Mesto v číslach', f: '#ffd23e', t: '#1b1300', obr: 'f1-star', cast: ['svetielka', 34, ['#ffe08a', '#fff3c9']], posun: 100, tabula: [338, 1281, 404, 128], pod: 'Chýba na webe údaj o tvojej obci alebo tam niečo nesedí?', adresa: 'mestovcislach.sk/podnet' },
  doplatky: { meno: 'Doplatky liekov', f: '#3df5b0', t: '#06251b', obr: 'j-lek-2', cast: ['sneh', 70], posun: 330, pod: 'Chýba ti na webe niečo o\u00a0liekoch a\u00a0lekárňach alebo tam niečo nesedí?', adresa: 'doplatkyliekov.sk/podnet' },
  fakticka: { meno: 'Faktická poznámka', f: '#8ab4ff', t: '#0b1430', obr: 'f3-dak1', cast: ['svetielka', 34, ['#8ab4ff', '#d5e3ff']], posun: 330, pod: 'Chýba vám na webe niečo o\u00a0parlamente alebo tam niečo nesedí?', adresa: 'faktickapoznamka.sk/podnet' },
}[web];
if (!W || !/^\d{4}-\d\d-\d\d$/.test(datum ?? '')) throw new Error('Použitie je v hlavičke súboru');
const id = `podnety-${datum.slice(0, 4)}`, dir = path.join(tu, web === 'mesto' ? 'pribehy' : `pribehy-${web}`, id), subor = path.join(dir, 'pribeh.json');
smie(subor, id);
const b64 = (f) => fs.readFileSync(path.join(tu, f)).toString('base64'), pismo = (s, w) => `@font-face{font-family:SG;src:url(data:font/ttf;base64,${b64(`pisma/SpaceGrotesk_${s}.ttf`)});font-weight:${w}}`;
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(`<style>${POHYB}${pismo('500Medium', 500)}${pismo('700Bold', 700)}*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:SG;color:#fff;background:linear-gradient(#0a1128 0,#0b142c 40%,#0a0f1e 100%)}
.sc{position:absolute;inset:0;transform-origin:50% 58%;animation:blizi 8s linear both}.s{position:absolute;left:0;top:${W.posun}px;width:1080px;${W.posun > 200 ? '-webkit-mask:linear-gradient(#0000 0,#000 16%,#000 84%,#0000 100%)' : ''}}
.t{position:absolute;inset:0;background:linear-gradient(#050a24d9 0,#050a24a6 26%,#050a2400 38%,#050a2400 66%,#050a24b3 84%,#050a24 100%)}.w{position:absolute;left:64px;top:262px;font:700 38px SG;color:${W.f}}
h1{position:absolute;left:64px;top:322px;font:700 116px/1.1 SG;letter-spacing:-5px;white-space:nowrap;text-shadow:0 6px 34px #000c}
p{position:absolute;left:64px;width:860px;top:474px;font:500 42px/1.3 SG;color:#dfe6f7;text-shadow:0 3px 18px #000d}
.b{position:absolute;display:grid;place-items:center;border-radius:12px;background:linear-gradient(#f4f1ea,#ddd9d0);color:#23262e;font:700 50px SG;letter-spacing:-1px}
.k{position:absolute;left:64px;right:64px;top:1462px;padding:26px 38px;border-radius:38px;background:${W.f};color:${W.t};display:flex;align-items:center;gap:32px;box-shadow:0 26px 70px #000a;animation:pulz 2.667s ease-in-out infinite}
.k i{flex:none;width:112px;height:112px;border-radius:50%;background:${W.t};display:grid;place-items:center;--v:${W.f};animation:vlna 2s ease-out infinite}.k svg{width:60px;fill:none;stroke:${W.f};stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round}.k strong{display:block;font:700 54px/1.1 SG;letter-spacing:-1.5px}.k small{display:block;font:500 37px/1.3 SG}</style>
<div class="sc"><img class="s" src="data:image/jpeg;base64,${b64(`grafika/${W.obr}.jpg`)}">${W.tabula ? `<div class="b" style="left:${W.tabula[0]}px;top:${W.tabula[1]}px;width:${W.tabula[2]}px;height:${W.tabula[3]}px">Čo zlepšiť?</div>` : ''}</div>${castice(...W.cast)}<div class="t"></div>
<div class="w">${W.meno}</div><h1>Čo máme zlepšiť?</h1><p>${W.pod}</p><div class="k"><i><svg viewBox="0 0 24 24"><path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M8.500 10.500h7"/></svg></i><div><strong>${web === 'fakticka' ? 'Odpovedzte' : 'Odpovedz'} na príbeh</strong><small>alebo ${W.adresa}</small></div></div>`);
await p.evaluate(() => document.fonts.ready); fs.mkdirSync(dir, { recursive: true });
await p.screenshot({ path: path.join(dir, '1.jpg'), type: 'jpeg', quality: 91 });
await natoc(p, path.join(dir, '1.mp4'), 8); await b.close(); zapis(subor, { id, datum, schvalene: false, obrazkov: 1, fb: null, ig: null }); console.log(dir);
