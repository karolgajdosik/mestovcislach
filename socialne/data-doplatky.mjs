// Dáta pre príspevky Doplatky liekov: z repozitára doplatkyliekov (vedľajší priečinok alebo DOPLATKY_REPO).
// Predtým v ňom treba spustiť `python3 scripts/build_pages.py` (index doplatkov sa počíta pri výrobe stránok).
import fs from 'node:fs';
import path from 'node:path';
import { nacitaj as nacitajObce } from './data.mjs';

const KRUZ = Math.PI / 180;
const km = (a, b) => 6371 * KRUZ * Math.hypot((b[1] - a[1]) * Math.cos(((a[0] + b[0]) / 2) * KRUZ), b[0] - a[0]);
const den = (iso) => iso.split('-').reverse().map(Number).join('. ');

export async function nacitaj(koren) {
  const repo = process.env.DOPLATKY_REPO ?? path.join(path.dirname(koren), 'doplatkyliekov');
  const citaj = (f) => fs.readFileSync(path.join(repo, f), 'utf8'), json = (f) => JSON.parse(citaj(f));
  const { obce, kraje } = await nacitajObce(koren);
  const reg = json('data/lekarne_reg.json');
  // Lekárne, ich pobočky a nemocničné lekárne s výdajom verejnosti; výdajne pomôcok nie.
  const lekarne = Object.values(reg.lekarne).filter((l) => /lekáreň|pobočka/i.test(l.d));
  const body = lekarne.filter((l) => l.g).map((l) => l.g);
  const full = json('data/full.json'), skupiny = full.groups.map((g) => g.i.map((x) => x.dop).filter((d) => d != null)), balenia = skupiny.flat();
  const rozdiely = skupiny.filter((s) => s.length > 1).map((s) => Math.max(...s) - Math.min(...s));
  const prvy = Object.values(json('data/history/2025-01.json')).map((x) => x[2]).filter((d) => d != null);
  const priemer = (a) => a.reduce((s, x) => s + x, 0) / a.length;
  const kosik = citaj('site/data/index-doplatkov.csv').trim().split('\n').pop().split(';');
  const mzda = Number(citaj('scripts/build_pages.py').match(/^ {4}2027: ([\d.]+),/m)[1]);
  return {
    kraje, obce: obce.filter((o) => o.p).map((o) => ({ ...o, km: Math.min(...body.map((b) => km(o.p, b))) })),
    lekarni: lekarne.length, lekarneDen: den(reg.datum), zoznamDen: den(full.platnostIso), novyRok: json('data/novy_rok.json'),
    balenia: full.groups.reduce((s, g) => s + g.i.length, 0), bezDoplatku: balenia.filter((d) => d === 0).length, priemer: priemer(balenia), priemer2025: priemer(prvy),
    skupin: rozdiely.length, rozdielAspon: (eur) => rozdiely.filter((r) => r >= eur - 1e-9).length, kosik,
    limitDochodok: mzda * 0.6, limitPrijem: mzda * 1.8,
  };
}
