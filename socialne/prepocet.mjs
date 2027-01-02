// Prepočíta čísla schválených a ešte nevydaných kusov z dnešných údajov a porovná ich s tým, čo má ísť von.
// node socialne/prepocet.mjs [web/druh/id …] [--dni=7] [--json]   druh = prispevky | reels | pribehy; bez výberu všetky kusy
// Vedľa repozitára (alebo v DOPLATKY_REPO a FAKTICKA_REPO) musia byť doplatkyliekov a faktickapoznamka. Keď sa údaje nedajú načítať, kus dostane stav „neoverené“, nie „nesedí“.
// Stavy: sedi · datum (zmenil sa len dátum zdroja) · starsie (údaje sú novšie, ale kus má svoj starší dátum uvedený) · nesedi (pri tom istom dátume je iné číslo) · neoverene · pevne (text bez výpočtu)
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const tu = import.meta.dirname, koren = path.dirname(tu), WEBY = ['mesto', 'doplatky', 'fakticka'];
const DRUHY = { prispevky: 'prispevok.json', reels: 'reel.json', pribehy: 'pribeh.json' };
const DEN = /\b(\d{1,2})\. ?(\d{1,2})\. ?(20\d\d)\b/g;
const holy = (t) => t.replace(/\s*Hlas: umelá inteligencia\.?/g, '').replace(/\s+/g, ' ').trim();
const dni = (t) => [...t.matchAll(DEN)].map(([, d, m, r]) => `${r}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`);

/** Porovná uložený text s nanovo počítaným. Staršie číslo je v poriadku len vtedy, keď kus priznáva starší dátum údajov. */
export function porovnaj(bolo, je, kontrola = true) {
  const a = holy(bolo ?? ''), b = holy(je ?? ''), novsie = dni(b).some((d, i) => d > (dni(a)[i] ?? d));
  if (/undefined|NaN|null/.test(b)) return { stav: 'neoverene', preco: 'výpočet vrátil prázdnu hodnotu' };
  if (a === b && kontrola !== false) return { stav: 'sedi' };
  // Kus uvádza zoznam, ktorý v údajoch (ešte alebo už) nie je: čísla zo staršieho zoznamu ho potvrdiť nemôžu
  const starsi = dni(b).findIndex((d, i) => d < (dni(a)[i] ?? d));
  if (starsi >= 0) return { stav: 'neoverene', preco: `kus uvádza údaje z ${dni(a)[starsi]}, k dispozícii sú len staršie z ${dni(b)[starsi]}` };
  if (a.replace(DEN, '#') === b.replace(DEN, '#') && kontrola !== false) return { stav: 'datum' };
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const z = Math.max(0, i - 30), ukaz = a === b ? { preco: 'číslo alebo scéna v obraze nesedí s údajmi (poistka kontrola)' } : { bolo: a.slice(z, i + 50), je: b.slice(z, i + 50) };
  return { stav: novsie ? 'starsie' : 'nesedi', ...ukaz };
}

/** Úryvky z cisla.mjs, ktoré v texte chýbajú. */
export const chybaju = (text, uryvky) => uryvky.filter((u) => ![u].flat().some((x) => holy(text).includes(holy(x)))).map((u) => [u].flat()[0]);

/** Odtlačok všetkého, čo sa v obraze dá prečítať (bez dátumov a rozloženia). Zapíše sa pri vykreslení, takže odhalí obraz so starým číslom aj pri opravenom texte. */
export function odtlacokObrazu(o) {
  const t = [], chod = (x) => { if (typeof x === 'string') { if (/\d/.test(x) && !/^#|^[a-z0-9]+(-[a-z0-9]+)+$/i.test(x)) t.push(holy(x.replace(/<[^>]*>/g, ' ')).replace(DEN, '#')); } else if (x && typeof x === 'object') Object.entries(x).forEach(([k, v]) => (k === 'cislo' && typeof v === 'number' ? t.push(String(v)) : chod(v))); };
  chod(o);
  return crypto.createHash('sha1').update(t.join('|')).digest('hex').slice(0, 10);
}

// Overené rozdiely medzi hlasom a textom: súčet dvoch riadkov (7 + 14) a číslo, ktoré je v texte slovom.
const HLAS_OVERENE = { 'mesto/kedy-vznikli-domy': ['21'], 'mesto/susedia-vysokych-tatier': ['27'] };

/** Čísla, ktoré hlas povie, ale v texte kusu nie sú. Zaokrúhlené a malé čísla si hlas môže povedať po svojom. */
export function hlasNavyse(vety, text) {
  const cisla = (t) => (t.replace(/(\d)[\s\u00a0](?=\d{3}(?!\d))/g, '$1').match(/\d+(?:,\d+)?/g) ?? []), n = (c) => Number(c.replace(',', '.'));
  // „88 tisíc“ pri 88 123, „5 miliónov 409 tisíc“ pri 5 409 407, „41 centov“ pri 0,41, „28“ pri 27,6
  const smie = new Set(cisla(text).flatMap((c) => { const v = n(c), t = v % 1e6; return [v, Math.floor(v), Math.round(v), Math.floor(t / 1e3), Math.round(t / 1e3), v % 1e3, Math.round((v % 1) * 100)]; }));
  return vety.flatMap((x) => cisla(x.at(-1))).filter((c) => n(c) > 20 && n(c) % 10 !== 0 && !smie.has(n(c)));
}

const subor = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
async function udaje(web) {
  const pr = web === 'mesto' ? '' : `-${web}`, D = await (await import(`./data${pr}.mjs`)).nacitaj(koren);
  if (web === 'mesto') {
    const posledny = (f, g) => Object.values(subor(path.join(koren, 'data/obce', f)).obce).map(g).sort().pop();
    D.rokOdpad = posledny('odpad.json', (o) => Object.keys(o).sort().pop()); D.rokVek = posledny('pohyb.json', (o) => o.vek_rok ?? '');
  }
  return { D, T: { prispevky: (await import(`./temy${pr}.mjs`)).TEMY, reels: Object.fromEntries(Object.entries((await import('./temy-reels.mjs')).REELS).filter(([k]) => k.startsWith(`${web}/`)).map(([k, v]) => [k.slice(web.length + 1), v])), pribehy: (await import('./temy-pribehy.mjs')).PRIBEHY[web] ?? {} } };
}

export async function prepocitaj({ kusy = [], doDna = null } = {}) {
  const HLASY = subor(path.join(tu, 'hlasy.json')), pribeh = (id) => path.join(tu, 'kreslene/pribehy', `${id}.json`);
  const vysledky = [], C = await import('./cisla.mjs'), citaj = (d) => (f) => subor(path.join(d, f));
  const repo = process.env.DOPLATKY_REPO ?? path.join(path.dirname(koren), 'doplatkyliekov');
  let m, d;
  for (const web of WEBY) {
    const pr = web === 'mesto' ? '' : `-${web}`, zoznam = [];
    for (const [druh, meno] of Object.entries(DRUHY)) for (const id of fs.readdirSync(path.join(tu, druh + pr)).sort()) {
      const f = path.join(tu, druh + pr, id, meno), kluc = `${web}/${druh}/${id}`;
      if (!fs.existsSync(f) || (kusy.length && !kusy.includes(kluc))) continue;
      const p = subor(f), hotove = (p.siete ?? ['fb', 'ig']).every((s) => p[s]);
      if (!kusy.length && (hotove || p.schvalene !== true || (doDna && !(p.datum && p.datum <= doDna)))) continue;
      zoznam.push({ kluc, web, druh, id, p });
    }
    if (!zoznam.length) continue;
    let u, chyba;
    try { u = await udaje(web); } catch (e) { chyba = e.message.split('\n')[0]; }
    for (const { kluc, druh, id, p } of zoznam) {
      const zapis = (x) => vysledky.push({ kluc, datum: p.datum ?? null, cas: druh === 'reels' ? p.cas ?? '15:23' : '9:23', partner: Boolean(p.spoluautori), ...x });
      try {
        const vety = druh !== 'reels' ? [] : p.kreslene ? (fs.existsSync(pribeh(id)) ? subor(pribeh(id)).vety.map((v) => ['', v[1]]) : []) : (HLASY[`reels${pr}/${id}`] ?? []).map((v) => ['', v[2]]);
        const navyse = hlasNavyse(vety, p.text ?? '').filter((c) => !HLAS_OVERENE[`${web}/${id}`]?.includes(c));
        if (navyse.length) { zapis({ stav: 'nesedi', preco: `hlas hovorí číslo, ktoré v texte nie je: ${navyse.join(', ')}` }); continue; }
        const vypocet = druh === 'reels' && C.CISLA[`${web}/${id}`];
        if (vypocet) {
          m ??= C.mesto(citaj(path.join(koren, 'data/obce'))); if (web === 'doplatky') d ??= C.lieky(citaj(path.join(repo, 'data')));
          const zle = chybaju(p.text, vypocet(m, d, citaj(path.join(process.env.FAKTICKA_REPO ?? path.join(path.dirname(koren), 'faktickapoznamka'), 'data'))));
          zapis(zle.length ? { stav: 'nesedi', preco: `v texte chýba: ${zle.join(' · ')}` } : { stav: 'sedi' });
          continue;
        }
        const t = chyba ? null : u.T[druh][id];
        if (chyba) zapis({ stav: 'neoverene', preco: chyba });
        else if (!t || !t.length) zapis({ stav: 'pevne' });
        else {
          const x = t(u.D);
          if (p.obraz && x.kontrola !== false && p.obraz !== odtlacokObrazu(x.obraz ?? x.snimky)) { const q = p.text == null ? { stav: 'sedi' } : porovnaj(p.text, x.text); zapis(q.stav === 'sedi' || q.stav === 'datum' ? { stav: 'nesedi', preco: 'v obraze je iné číslo než dnes v údajoch, treba ho prekresliť' } : q); continue; } zapis(p.text == null ? { stav: x.kontrola === false ? 'nesedi' : 'sedi' } : porovnaj(p.text, x.text, x.kontrola)); }
      } catch (e) { zapis({ stav: 'neoverene', preco: e.message.split('\n')[0] }); }
    }
  }
  return vysledky.sort((a, b) => (a.datum ?? '9').localeCompare(b.datum ?? '9') || a.kluc.localeCompare(b.kluc));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const a = process.argv.slice(2), n = Number(a.find((x) => x.startsWith('--dni='))?.slice(6)), v = await prepocitaj({ kusy: a.filter((x) => !x.startsWith('--')), doDna: n ? new Date(Date.now() + n * 864e5).toISOString().slice(0, 10) : null });
  if (a.includes('--json')) console.log(JSON.stringify(v));
  else {
    for (const x of v.filter((q) => !['sedi', 'pevne', 'datum'].includes(q.stav))) console.log(x.stav.toUpperCase().padEnd(10), x.datum ?? 'zásoba    ', x.kluc, x.preco ?? `„${x.bolo}“ → „${x.je}“`);
    console.log(Object.entries(Object.groupBy(v, (q) => q.stav)).map(([k, q]) => `${k} ${q.length}`).join(', '));
  }
}
