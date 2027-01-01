// Živé prelety obcí (3D v prehliadači, src/scripts/prelet-zivy): pamiatky s textom z úradného registra, veže podľa leteckej snímky, časy viet hlasu.
import fs from 'node:fs';
import path from 'node:path';
import type { DataPreletu, Zastavka } from '../scripts/prelet-zivy/os';
const json = <T,>(...c: string[]): T | null => { try { return JSON.parse(fs.readFileSync(path.join(process.cwd(), ...c), 'utf8')); } catch { return null; } };
type Zaznam = { n: string; p: [number, number]; q: string; d: string; t: string; ruina?: 1; drevo?: 1 };
const TEXTY = json<{ obce: Record<string, Zaznam[]> }>('data', 'prelety-obce.json')?.obce ?? {};
const VEZE = json<Record<string, { p?: [number, number]; v?: [number, number]; f?: number; r?: 1 }>>('data', 'prelety-veze.json') ?? {};
/** stred zástavby (bod miesta z OpenStreetMap); poloha obce v zozname je ťažisko katastra, často v lese */
const STRED = json<Record<string, [number, number]>>('data', 'prelety-stred.json') ?? {};
/** vlastné kópie leteckých snímok (scripts/letecke), idú aj mimo Slovenska: adresa obce → číslo úložiska */
const KOPIE = new Map(Object.entries(json<Record<string, string[]>>('data', 'prelety-kopie.json') ?? {}).flatMap(([n, a]) => a.map((u) => [u, +n] as const)));
const DRUH: Record<string, Zastavka['d']> = { KOSTOL: 'kostol', KATEDRÁLA: 'kostol', HRAD: 'hrad', KAŠTIEĽ: 'kastiel' };
const HLAS = new Map<string, [number, number][] | null>();
const hlas = (kod: string) => { if (!HLAS.has(kod)) HLAS.set(kod, fs.existsSync(path.join(process.cwd(), 'public', 'hlas', 'obce', `${kod}.m4a`)) ? json<{ vety: [number, number][] }>('data', 'prelety-hlas', `${kod}.json`)?.vety ?? null : null); return HLAS.get(kod)!; };

/** Údaje preletu pre obec, mesto alebo mestskú časť. Bez opísanej pamiatky je to krátky let bez hlasu. */
export function preletObce(o: { kod?: string | null; nazov: string; pod: string; url: string; poloha?: [number, number] | null }): DataPreletu | null {
  if (!o.poloha) return null; const Z = (o.kod && TEXTY[o.kod]) || [], h = o.kod && Z.length ? hlas(o.kod) : null, ma = h && h.length === Z.length + 1;
  return { n: o.nazov, pod: o.pod, u: o.url, ...(KOPIE.has(o.url) && { o: KOPIE.get(o.url) }), s: (o.kod && STRED[o.kod]) || o.poloha, z: Z.map((z) => { const v = VEZE[`${o.kod}/${z.q}`]; return { n: z.n, t: z.t, p: v?.p ?? z.p, d: DRUH[z.d] ?? '', ...(v?.v && !z.ruina && { v: v.v, f: v.f }), ...((z.ruina || v?.r) && { r: 1 as const }), ...(z.drevo && { w: 1 as const }) }; }), ...(ma && { k: o.kod!, h }) };
}
export const pocetSHlasom = () => Object.keys(TEXTY).filter((k) => TEXTY[k].length && hlas(k)).length;
