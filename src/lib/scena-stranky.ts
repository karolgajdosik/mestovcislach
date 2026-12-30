// Čísla pre 3D hlavičku podstránok (ScenaStranky.astro): téma = rad hodnôt pre domy alebo stĺpce mincí a jedna veta s hlavným číslom.
import type { TemaMesta } from './scena-mesto';

export const cs = (n: number, d = 0) => n.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });
export const mil = (n: number) => (Math.abs(n) >= 1e6 ? `${(n / 1e6).toLocaleString('sk-SK', { maximumFractionDigits: Math.abs(n) >= 1e8 ? 0 : 1 })} mil. €` : `${cs(Math.round(n))} €`);
/** 1 dom, 2 domy, 5 domov */
export const tvar = (n: number, a: string, b: string, c: string) => `${cs(n)} ${n === 1 ? a : n > 1 && n < 5 ? b : c}`;
type O = { velke: string; veta: string; popis: string; /** zvýraznený dom, predvolene posledný */ ja?: number; /** menovka na každom k-tom dome (počítané od zvýrazneného) */ k?: number };

/** Rad hodnôt: [popis, hodnota, text hodnoty]. Prázdne a záporné hodnoty sa vynechajú; pri menej než troch téma nevznikne. */
export function tema(n: string, farba: string, rad: [string, number | null | undefined, string][], o: O): TemaMesta[] {
  const ja0 = o.ja ?? rad.length - 1, d = rad.map((x, i) => ({ x, i })).filter(({ x }) => typeof x[1] === 'number' && isFinite(x[1]) && x[1] >= 0) as { x: [string, number, string]; i: number }[];
  if (d.length < 3 || !d.some(({ x }) => x[1] > 0)) return [];
  const v = d.length > 11 ? (ja0 < 0 || d.findIndex((q) => q.i === ja0) < 11 ? d.slice(0, 11) : [...d.slice(0, 10), d.find((q) => q.i === ja0)!]) : d, ja = v.findIndex((q) => q.i === ja0), k = o.k ?? 1;
  return [{ id: n, n, farba, velke: o.velke, veta: o.veta, popis: o.popis, ulica: { c: farba, ja, d: v.map(({ x }) => [x[0], x[1], x[2]]), zn: v.map((_, i) => i).filter((i) => (Math.max(0, ja) - i) % k === 0) } }];
}
/** Vývoj po rokoch, posledných najviac 11 rokov; menovky na každom druhom. */
export function temaRokov(n: string, farba: string, roky: Record<string, number | null | undefined> | undefined, txt: (v: number) => string, o: { velke?: string; veta: (rok: string, v: number) => string; popis: string }): TemaMesta[] {
  const r = Object.entries(roky ?? {}).filter((x): x is [string, number] => typeof x[1] === 'number').sort(([a], [b]) => a.localeCompare(b)).slice(-11), p = r.at(-1); if (!p) return [];
  return tema(n, farba, r.map(([y, v]) => [y, v, txt(v)]), { velke: o.velke ?? txt(p[1]), veta: o.veta(p[0], p[1]), popis: o.popis, k: r.length > 6 ? 2 : 1 });
}
/** Výrez mapy na skupinu obcí (kraj, okres); poloha = [šírka, dĺžka] v ľubovoľnom poradí. */
export function vyrez(body: [number, number][]) {
  const la = body.map((x) => Math.max(...x)), lo = body.map((x) => Math.min(...x)), a = Math.min(...la), b = Math.max(...la), c = Math.min(...lo), d = Math.max(...lo);
  return { lat: (a + b) / 2, lon: (c + d) / 2, d: Math.max((d - c) * 0.66, b - a, 0.14) * 12.5 };
}
export const TEMY_MAPY: [string, string][] = [['Kde žijú ľudia', '#ff8a5c'], ['Kde je ťažké nájsť prácu', '#ff5d6c'], ['Kde sú najstarší', '#b98cff'], ['Kde je najviac lesa', '#5fe3a1'], ['Kde triedia odpad', '#ffc14d'], ['Kde chodia voliť', '#6fd3ff']];
