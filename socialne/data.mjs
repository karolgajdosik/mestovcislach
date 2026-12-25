// Ukazovatele všetkých obcí pre príspevky – rovnaký výpočet ako na webe (src/lib/ukazovatele-obci.ts).
import { rolldown } from 'rolldown';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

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
  return { obce, kraje, roky: rokyUkazovatelov(), rokObyv: Number(his.roky[p]) };
}
