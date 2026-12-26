// Obce, ktoré sa po roku 1993 odčlenili od inej obce. Číslo pôvodnej obce za rok 1993 ich ešte zahŕňa, preto jej
// pokles počtu obyvateľov vyzerá väčší. Oficiálne čísla ŠÚ SR sa nemenia, prepočet sa ukazuje len vedľa nich.
import fs from 'node:fs';
import { historiaInfo } from './obce';

type Subor = { zdroj: { nazov: string; url: string }; obce: Record<string, [string, string, string?]> };
const D = JSON.parse(fs.readFileSync('data/obce/odclenene.json', 'utf8')) as Subor;
export const ODCLENENE_ZDROJ = D.zdroj;

const rad = (kod: string) => (historiaInfo()?.obce?.[kod] ?? []) as (number | null)[];
const prvyRok = () => String(historiaInfo()?.roky?.[0] ?? '');
const pct = (teraz: number, pred: number) => Math.round((1000 * (teraz - pred)) / pred) / 10;

/** Od ktorej obce a v ktorom roku sa obec odčlenila. */
export const odclenenaOd = (kod: string) => { const x = D.obce[kod]; return x ? { od: x[0], rok: x[1].slice(0, 4), nazov: x[2] } : null; };

export type Odclenenie = { kod: string; nove: { kod: string; rok: string }[]; pred: number; teraz: number; spolu: number; zmena: number; zmenaSpolu: number };
/** Pôvodná obec, ktorej prvý rok radu ešte zahŕňa neskôr odčlenené obce (null = netýka sa jej to). */
export function odclenenieObce(kod: string): Odclenenie | null {
  // odčlenenie do konca prvého roka radu (31. 12.) už v jeho čísle nie je
  const nove = Object.entries(D.obce).filter(([, [od, datum]]) => od === kod && datum.slice(0, 4) > prvyRok()).map(([k, [, datum]]) => ({ kod: k, rok: datum.slice(0, 4) })).sort((a, b) => a.rok.localeCompare(b.rok));
  const r = rad(kod), pred = r[0], teraz = r.at(-1);
  if (!nove.length || !pred || !teraz) return null;
  const casti = nove.map((n) => rad(n.kod).at(-1));
  if (casti.some((x) => !x)) return null;
  const spolu = teraz + casti.reduce((s: number, x) => s + x!, 0);
  return { kod, nove, pred, teraz, spolu, zmena: pct(teraz, pred), zmenaSpolu: pct(spolu, pred) };
}
export const vsetkyOdclenenia = () => [...new Set(Object.values(D.obce).map(([od]) => od))].map(odclenenieObce).filter((x): x is Odclenenie => !!x);
