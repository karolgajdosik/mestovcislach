// Nočný test webu: v mobilnom prehliadači preklikne hlavné funkcie, otvorí dôležité stránky a každú noc iných 24 z mapy webu.
//   node tests/e2e.mjs                               (živý web)
//   BASE=http://localhost:4321 node tests/e2e.mjs    (lokálna kópia)
// Pri chybe skončí kódom 1, workflow testy.yml potom zlyhá a príde e-mail.
import { chromium, devices } from 'playwright';

const BASE = (process.env.BASE || 'https://mestovcislach.sk').replace(/\/$/, ''), MAPA = '/sitemap.xml';
const STRANKY = ['/', '/bratislava/', '/bratislava/doprava/', '/bratislava/volby/', '/bratislava/mapa/', '/kosice/', '/presov/', '/presov/odchody/', '/mapa-obci/',
  '/rebricky/', '/kviz/', '/suboj/', '/hadaj-obec/', '/videozona/', '/volby-2026/', '/dodavatelia/', '/stav-dat/', '/presovsky-kraj/levoca/levoca/'];
const cislo = (t) => Number((t || '').replace(/[^\d]/g, ''));
const FUNKCIE = [
  ['Hľadanie obce', async (p) => {
    await p.goto(BASE + '/');
    await p.locator('#hladanie-otvor').click();
    await p.fill('#hladanie-vstup', 'Levoča');
    await p.locator('#hladanie-vysledky a[href*="/levoca/"]').first().waitFor();
  }],
  ['Dátové štúdio: výber obce', async (p) => {
    await p.goto(BASE + '/datove-studio/');
    await p.locator('#ds-zmen').click();
    await p.fill('#s3-q', 'Levoča');
    await p.locator('#s3-navrhy [role="option"]').first().click();
    await p.waitForFunction(() => document.getElementById('ds-nazov').textContent.includes('Levoča'));
  }],
  // chyby, ktoré sa už raz stali (31. 12. 2026)
  ['MHD Prešov má bežný počet liniek', async (p) => {
    await stranka(p, '/presov/zivot/');
    const n = cislo((await p.evaluate(() => document.body.innerText)).match(/(\d+) liniek/)?.[1]);
    over(n >= 45, `len ${n} liniek, pravdepodobne prázdninový deň`);
    return `${n} liniek`;
  }],
  ['Pamiatky Levoče podľa registra', async (p) => {
    await stranka(p, '/presovsky-kraj/levoca/levoca/');
    const n = cislo((await p.locator('#pamiatky b').first().textContent()));
    over(n >= 380, `Levoča má ${n} pamiatok, register 398`);
    return `Levoča ${n}`;
  }],
];

const GH = !!process.env.GITHUB_ACTIONS;
const vysledky = [];
const over = (c, sprava) => { if (!c) throw new Error(sprava); };

const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices['Pixel 7'], locale: 'sk-SK', timezoneId: 'Europe/Bratislava', serviceWorkers: 'block' });
// testy sa nemajú započítať do návštevnosti ani míňať AI
await ctx.route(/cloudflareinsights\.com|\/cdn-cgi\/rum|\/api\/(kviz|nenajdene|asistent|nahlasit)/, (r) => r.abort());
ctx.setDefaultTimeout(20000);

/** Jedna kontrola vo vlastnej karte. Pri chybe ju raz zopakuje, aby krátky výpadok siete neposlal falošný poplach. */
async function kontrola(nazov, fn) {
  for (let pokus = 1; ; pokus++) {
    const p = await ctx.newPage(), chyby = [];
    p.on('pageerror', (e) => chyby.push(`chyba skriptu: ${e.message}`));
    p.on('response', (r) => { const u = r.url(); if (u.startsWith(BASE) && r.status() >= 400 && !/\/api\/|\/cdn-cgi\//.test(u)) chyby.push(`HTTP ${r.status()} ${u.replace(BASE, '')}`); });
    try {
      const info = await fn(p);
      over(!chyby.length, [...new Set(chyby)].slice(0, 3).join(' | '));
      vysledky.push({ nazov, ok: true });
      console.log(`OK    ${nazov}${info ? ` – ${info}` : ''}`);
      return;
    } catch (e) {
      const text = String(e?.message || e).split('\n')[0];
      if (pokus < 2) continue;
      vysledky.push({ nazov, ok: false });
      console.log(`CHYBA ${nazov} – ${text}`);
      if (GH) console.log(`::error title=${nazov}::${text.slice(0, 300)}`);
      await p.screenshot({ path: `test-chyba-${vysledky.length}.png` }).catch(() => {});
      return;
    } finally { await p.close(); }
  }
}

/** Stránka sa otvorí, má nadpis a obsah, nič netrčí do strany a v texte nie je pokazená hodnota. */
async function stranka(p, cesta) {
  const r = await p.goto(BASE + cesta, { waitUntil: 'load' });
  over(r.status() === 200, `HTTP ${r.status()}`);
  await p.waitForTimeout(700);
  const o = await p.evaluate((base) => ({
    h: document.querySelector('h1')?.innerText.trim(), n: document.body.innerText.length, sirka: document.documentElement.scrollWidth - innerWidth,
    zle: document.body.innerText.match(/.{0,25}(\bundefined\b|\bNaN\b|\[object Object\]|\bInfinity\b).{0,25}/)?.[0],
    obr: [...document.images].find((i) => i.complete && !i.naturalWidth && i.src.startsWith(base))?.src,
  }), BASE);
  over(o.h, 'chýba nadpis');
  over(o.n > 400, `takmer prázdna stránka (${o.n} znakov)`);
  over(!o.zle, `pokazená hodnota „${o.zle}“`);
  over(!o.obr, `nenačítaný obrázok ${o.obr}`);
  over(o.sirka <= 1, `stránka presahuje šírku mobilu o ${o.sirka} px`);
}

/** Každú noc iných n stránok z mapy webu, takže sa postupne prejde celý web. */
async function zMapy(n) {
  const text = async (u) => { const r = await fetch(u); over(r.ok, `${u}: HTTP ${r.status}`); return r.text(); };
  const adresy = (x) => [...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  let a = adresy(await text(BASE + MAPA));
  if (a[0]?.endsWith('.xml')) a = (await Promise.all(a.map(async (u) => adresy(await text(u))))).flat();
  over(a.length > n, `mapa webu má len ${a.length} adries`);
  const den = Math.floor(Date.now() / 864e5);
  return Array.from({ length: n }, (_, i) => new URL(a[(den * 7919 + i * Math.floor(a.length / n)) % a.length]).pathname);
}

async function naraz(ulohy, kolko = 4) {
  const rad = [...ulohy];
  await Promise.all(Array.from({ length: kolko }, async () => { while (rad.length) await rad.shift()(); }));
}

const nahodne = await zMapy(24).catch((e) => { vysledky.push({ nazov: 'Mapa webu', ok: false }); console.log('CHYBA Mapa webu –', e.message); return []; });
await naraz([...FUNKCIE.map(([n, f]) => () => kontrola(n, f)), ...new Set([...STRANKY, ...nahodne])].map((x) => (typeof x === 'string' ? () => kontrola(x, (p) => stranka(p, x)) : x)));
await browser.close();
const zle = vysledky.filter((r) => !r.ok);
const suhrn = `${vysledky.length - zle.length}/${vysledky.length} kontrol v poriadku`;
console.log(`\n${suhrn}`);
if (GH) console.log(`::notice title=Nočný test::${suhrn}${zle.length ? ' – chyby: ' + zle.map((b) => b.nazov).join(', ') : ''}`);
process.exit(zle.length ? 1 : 0);
