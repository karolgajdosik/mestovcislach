// Mesačná obmena kvízov (src/lib/kviz-mesiac.ts).
//   node scripts/kvizy.mjs poradie          doplní nové otázky do data/kvizy/poradie.json (staré poradie nemení)
//   node scripts/kvizy.mjs kontrola [vypis] overí otázky tohto a budúceho mesiaca; „vypis“ ich uloží ako JSON pre test_kvizy.py
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'rolldown';

const SUBOR = 'data/kvizy/poradie.json';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kvizy-'));
await build({ input: 'src/lib/kviz-vsetky.ts', platform: 'node', logLevel: 'warn', output: { file: path.join(tmp, 'k.mjs'), format: 'esm' } });
const K = await import(pathToFileURL(path.join(tmp, 'k.mjs')).href);
fs.rmSync(tmp, { recursive: true });
const kvizy = K.vsetkyKvizy();
const poradie = fs.existsSync(SUBOR) ? JSON.parse(fs.readFileSync(SUBOR, 'utf-8')) : { kvizy: {} };

const hash = (t) => { let h = 2166136261; for (const c of t) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); return (h ^ (h >>> 13)) >>> 0; };
/** rovnomerne premieša témy a druhy otázok; otázka „v-“ a porovnanie „p-“ o tom istom sú pol kola od seba */
function rozlozene(k, otazky) {
  const skupiny = {};
  for (const o of otazky) (skupiny[`${o.tema}|${/^[vpk]-/.exec(o.id)?.[0] ?? ''}`] ??= []).push(o.id);
  const out = [];
  for (const [s, ids] of Object.entries(skupiny)) {
    const zaciatok = (hash(`${k}|${s}`) % 997) / 997;
    ids.sort((a, b) => hash(`${k}|${a.slice(2)}`) - hash(`${k}|${b.slice(2)}`)).forEach((id, i) => out.push([((i + zaciatok) / ids.length + (id.startsWith('p-') ? 0.5 : 0)) % 1, id]));
  }
  return out.sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1)).map((x) => x[1]);
}

if (process.argv[2] === 'poradie') {
  let nove = 0;
  for (const [k, otazky] of Object.entries(kvizy)) {
    const stare = poradie.kvizy[k] ?? [], mam = new Set(stare), pridat = otazky.filter((o) => !mam.has(o.id));
    nove += pridat.length; poradie.kvizy[k] = [...stare, ...rozlozene(k, pridat)];
  }
  fs.mkdirSync(path.dirname(SUBOR), { recursive: true });
  fs.writeFileSync(SUBOR, `{"kvizy":{\n${Object.entries(poradie.kvizy).map(([k, v]) => `${JSON.stringify(k)}:${JSON.stringify(v)}`).join(',\n')}\n}}\n`);
  console.log(`${Object.keys(kvizy).length} kvízov, nových otázok ${nove}`);
} else {
  const chyby = [], dnes = K.tento(), vypis = {}; let pocet = 0, nahrad = 0;
  for (const [k, otazky] of Object.entries(kvizy)) {
    const podla = new Map(otazky.map((o) => [o.id, o])), ids = poradie.kvizy[k];
    const zle = (t) => chyby.push(`${k}: ${t}`);
    if (podla.size !== otazky.length) zle('dve otázky majú rovnaké id');
    if (!ids) { zle('chýba v data/kvizy/poradie.json, spustite node scripts/kvizy.mjs poradie'); continue; }
    if (new Set(ids).size !== ids.length) zle('poradie má otázku dvakrát');
    const m = [dnes, K.posun(dnes, 1)].map((x) => K.idMesiaca(ids, new Set(podla.keys()), x));
    if (m.some((x) => x.length < K.NA_MESIAC)) zle(`málo otázok na mesiac (${m.map((x) => x.length)})`);
    if (m[1].some((x) => m[0].includes(x))) zle('otázka sa opakuje v dvoch mesiacoch po sebe');
    nahrad += ids.filter((x) => !podla.has(x)).length;
    for (const id of new Set(m.flat())) {
      const o = podla.get(id); pocet++;
      if (/undefined|NaN|null|Infinity/.test(JSON.stringify([o.q, o.moznosti, o.vysvetlenie, o.zdroj ?? '']))) zle(`${id}: v texte chýba údaj`);
      if (!o.vysvetlenie || !o.tema) zle(`${id}: chýba vysvetlenie alebo téma`);
      if ((o.typ ?? 'abc') === 'abc') {
        if (new Set(o.moznosti).size !== o.moznosti.length || o.moznosti.length < 2) zle(`${id}: možnosti ${o.moznosti.join(' | ')}`);
        if (!o.moznosti[o.spravna]) zle(`${id}: chýba správna odpoveď`);
      } else if (o.typ === 'odhad' && !(o.odhad.v >= o.odhad.min && o.odhad.v <= o.odhad.max)) zle(`${id}: hodnota mimo stupnice`);
    }
    vypis[k] = [...new Set(m.flat())].map((id) => { const o = podla.get(id); return { id, q: o.q, spravna: o.moznosti[o.spravna] ?? null, moznosti: o.moznosti, vysvetlenie: o.vysvetlenie }; });
  }
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(vypis));
  console.log(`${Object.keys(kvizy).length} kvízov, ${pocet} otázok na ${dnes} a ${K.posun(dnes, 1)}, bez údaja dnes ${nahrad}`);
  if (chyby.length) { console.error(chyby.slice(0, 40).join('\n')); console.error(`Chýb: ${chyby.length}`); process.exit(1); }
}
