// Mesačná obmena kvízov: každý kalendárny mesiac má kvíz 30 otázok, hra z nich vyberie 10 (src/scripts/kviz-hra.ts).
// Poradie otázok je natrvalo v data/kvizy/poradie.json (scripts/kvizy.mjs), takže nový údaj nerozhádže rozohraný mesiac.
// Stránka nesie minulý, tento a budúci mesiac a prepne ich prehliadač podľa dátumu. Netreba pri tom nič spúšťať.
import { citaj } from './adresa';
import type { Otazka } from './kviz-typy';

export const NA_MESIAC = 30;
export const PRVY = '2027-01';
const cislo = (m: string) => Number(m.slice(0, 4)) * 12 + Number(m.slice(5)) - 1;
const mesiac = (n: number) => `${Math.floor(n / 12)}-${String((n % 12) + 1).padStart(2, '0')}`;
export const posun = (m: string, o: number) => mesiac(cislo(m) + o);
/** dnešný mesiac v Bratislave, najskôr však prvý mesiac obmeny */
export const tento = (d = new Date()) => { const m = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Bratislava', year: 'numeric', month: '2-digit' }).format(d); return m < PRVY ? PRVY : m; };

let _p: Record<string, string[]> | null = null;
const poradie = (k: string) => (_p ??= citaj('data', 'kvizy', 'poradie.json')?.kvizy ?? {})![k] as string[] | undefined;

/** id otázok na mesiac; ktorá otázka dnes nemá platný údaj, tú nahradí náhradná z mesiacov, ktoré sú najďalej */
export function idMesiaca(ids: string[], platne: Set<string>, m: string): string[] {
  const L = ids.length; if (!L) return [];
  const od = ((cislo(m) - cislo(PRVY)) * NA_MESIAC) % L, okno = Array.from({ length: Math.min(NA_MESIAC, L) }, (_, i) => ids[(od + i) % L]);
  const von = okno.filter((x) => platne.has(x)), vedla = new Set(okno);
  for (let i = 0; i < NA_MESIAC; i++) { vedla.add(ids[(od + NA_MESIAC + i) % L]); vedla.add(ids[(((od - 1 - i) % L) + L) % L]); }
  const nahrady = [...Array.from({ length: L }, (_, i) => ids[(od + Math.floor(L / 2) + i) % L]).filter((x) => !vedla.has(x)), ...vedla];
  for (const x of nahrady) { if (von.length >= Math.min(NA_MESIAC, platne.size)) break; if (platne.has(x) && !von.includes(x)) von.push(x); }
  return von;
}

export type MesiaceKvizu = { otazky: Otazka[]; mesiace: Record<string, string[]>; spolu: number };
/** otázky troch mesiacov pre stránku kvízu */
export function mesacne(kluc: string, vsetky: Otazka[], dnes = tento()): MesiaceKvizu {
  const platne = new Set(vsetky.map((x) => x.id)), ids = poradie(kluc) ?? vsetky.map((x) => x.id), mesiace: Record<string, string[]> = {};
  for (const m of [posun(dnes, -1), dnes, posun(dnes, 1)]) if (m >= PRVY) mesiace[m] = idMesiaca(ids, platne, m);
  const treba = new Set(Object.values(mesiace).flat());
  return { otazky: vsetky.filter((x) => treba.has(x.id)), mesiace, spolu: vsetky.length };
}
