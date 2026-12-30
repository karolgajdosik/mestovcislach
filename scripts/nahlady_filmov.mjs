// Obrázky filmov pre Videozónu (public/videozona/<id>.jpg, titulný obrázok kina a obrázok na zdieľanie). Obraz počíta ten istý kód ako web.
// Spustiť pri bežiacom `npx astro dev --port 4400`: node scripts/nahlady_filmov.mjs [id …]   (bez id všetky; potrebuje playwright)
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const CAS = { vznik: 18, polovica: 20, rast: 19, preteky: 20, vyska: 16, horucavy: 11, mraz: 11, lesy: 16, vlaky: 16, cyklotrasy: 16, triedenie: 16, vek: 9, narodeni: 18, volby: 12 };
const chcem = process.argv.slice(2);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage();
await p.route('**/@vite/client*', (r) => r.abort());
await p.goto('http://localhost:4400/podmienky-pouzivania/');
await p.addScriptTag({ type: 'module', content: 'window.__ok=1' });
const obrazky = await p.evaluate(async ([cas, chcem]) => {
  const { Platno } = await import('/src/scripts/film-platno.ts'), F = await import('/src/scripts/filmy.ts'), { FILMY } = await import('/src/lib/filmy-zoznam.ts'), obce = await F.nacitajObce(), out = {};
  const c = document.createElement('canvas'); c.width = 1600; c.height = 900;
  const P = await Platno.vytvor(c, obce.map((o) => [o.lo, o.la])), bezTextu = ['text', 'popisy', 'zavoj', 'odsek'], ulozene = bezTextu.map((k) => P[k]);
  const zmensi = (w, h, sx = 0, sy = 0, sw = c.width, sh = c.height, q = 0.82) => { const k = document.createElement('canvas'); k.width = w; k.height = h; const g = k.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, sx, sy, sw, sh, 0, 0, w, h); return k.toDataURL('image/jpeg', q); };
  for (const f of FILMY) {
    if (chcem.length && !chcem.includes(f.id)) continue;
    // bez textu, výrez okolo mapy
    P.text = () => 0; P.popisy = () => {}; P.zavoj = () => {}; P.odsek = () => 0;
    const film = await F.pribeh(P, { ...f, vety: [] }); film.snimka(cas[f.id]);
    out[`${f.id}.jpg`] = f.id === 'preteky' ? zmensi(480, 270) : zmensi(480, 270, 230, 118, 1300, 731);
    bezTextu.forEach((k, i) => { P[k] = ulozene[i]; });
  }
  if (!chcem.length || chcem.includes('kino')) {
    const v = FILMY[0], f = await F.pribeh(P, v); f.snimka(13.4); out['kino.jpg'] = zmensi(1280, 720);
    P.rozmer(1200, 630); (await F.pribeh(P, { ...v, nazov: 'Videozóna', vety: [] })).snimka(16); out['og.jpg'] = zmensi(1200, 630);
    P.rozmer(1080, 1350); (await F.pribeh(P, v)).snimka(13.4); out['kino-mobil.jpg'] = zmensi(800, 1000);
  }
  return out;
}, [CAS, chcem]);
for (const [n, d] of Object.entries(obrazky)) writeFileSync(new URL(`../public/videozona/${n}`, import.meta.url), Buffer.from(d.split(',')[1], 'base64'));
console.log(Object.keys(obrazky).length, 'obrázkov');
await b.close();
