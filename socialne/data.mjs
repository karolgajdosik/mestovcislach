// Ukazovatele všetkých obcí pre príspevky – rovnaký výpočet ako na webe (src/lib/ukazovatele-obci.ts).
import { rolldown } from 'rolldown';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

/** Ďalšie údaje obcí, ktoré nie sú v ukazovateľoch: lesy, vlaky, cyklotrasy, lôžka, narodení a zomretí. */
export function doplnky(koren, obce) {
  const json = (f) => JSON.parse(fs.readFileSync(path.join(koren, 'data/obce', f), 'utf8'));
  const uz = json('uzemie.json'), vl = json('vlaky.json'), tr = json('trasy.json'), tu = json('turizmus.json'), po = json('pohyb.json');
  const rokLozok = Object.values(tu.obce).flatMap((o) => Object.keys(o)).sort().pop(), den = (d) => d.split('-').reverse().map(Number).join('. ');
  const sucet = (i) => po.roky.map((r) => Object.values(po.obce).reduce((s, o) => s + (o.rad[r]?.[i] ?? 0), 0));
  return {
    obce: obce.map((o) => ({ ...o, les: uz.obce[o.kod]?.p.les ?? null, ha: uz.obce[o.kod]?.ha ?? 0, vlak: Boolean(vl.obce[o.kod]?.length), cyklo: tr.obce[o.kod]?.[0] ?? null, lozka: tu.obce[o.kod]?.[rokLozok]?.lozok ?? null })),
    rokUzemia: uz.rok, denVlaky: den(vl.den), denTrasy: den(tr.datum), rokLozok, rokyPohyb: po.roky, narodeni: sucet(0), zomreli: sucet(1),
  };
}

export async function nacitaj(koren) {
  process.chdir(koren); // webové moduly čítajú data/ podľa pracovného priečinka
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'socialne-'));
  const b = await rolldown({ input: path.join(koren, 'src/lib/ukazovatele-obci.ts'), platform: 'node', logLevel: 'silent' });
  await b.write({ file: path.join(dir, 'u.mjs'), format: 'esm' });
  await b.close();
  const { ukazovatele, rokyUkazovatelov } = await import(pathToFileURL(path.join(dir, 'u.mjs')));
  // Počet obyvateľov a zmena za 10 rokov z historia.json (ŠÚ SR om7101rr) – má novší rok než krajské súbory.
  const his = JSON.parse(fs.readFileSync(path.join(koren, 'data/obce/historia.json'), 'utf8'));
  const p = his.roky.length - 1, bezRoka = [];
  const obce = ukazovatele().map(({ o, kraj, h }) => {
    const rad = his.obce[o.kod], teraz = rad?.[p], pred = rad?.[p - 10];
    if (!teraz) bezRoka.push(o.nazov);
    return { kod: o.kod, n: o.nazov, okr: o.okres, kraj, p: o.poloha ?? null, ...h, obyv: teraz ?? h.obyv, z10: teraz && pred ? Math.round((1000 * (teraz - pred)) / pred) / 10 : null };
  });
  if (!obce.length) throw new Error('Nenačítala sa žiadna obec');
  // Pár obcí v historia.json chýba (dve k 12/2026): počet majú z krajského súboru, zmena za 10 rokov sa im nepočíta.
  if (bezRoka.length > 5) throw new Error(`Chýba počet obyvateľov: ${bezRoka.join(', ')}`);
  const mapa = JSON.parse(fs.readFileSync(path.join(koren, 'data/obce/mapa.json'), 'utf8'));
  const kraje = mapa.kraje.map((k) => ({ n: k.nazov, r: (k.geom.type === 'Polygon' ? [k.geom.coordinates] : k.geom.coordinates).map((p) => p[0]) }));
  fs.rmSync(dir, { recursive: true, force: true });
  return { ...doplnky(koren, obce), kraje, roky: rokyUkazovatelov(), rokObyv: Number(his.roky[p]) };
}
