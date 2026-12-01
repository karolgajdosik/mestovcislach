// Údaje pre 3D model (Dátové štúdio, kvíz Uhádni obec, Videozóna): zoznam obcí, oblasti, hodnoty a percentily.
// Všetko z /data/studio/obce.json, /data/studio/<oblasť>.json a /data/studio/vyvoj/<rad>.json – žiadne súbory na obec.
import type { Ukaz3D, Model3D } from './studio3d';

export type Pole = { k: string; n: string; j: string; d: number; z?: string; opis?: string };
export type Oblast = { id: string; n: string; polia: Pole[] };
export type Obec = { kod: string; n: string; okres: string; kraj: string; u: string; mesto: boolean; h: Record<string, number | null> };
export type Data = { OBLASTI: Oblast[]; OBCE: Obec[]; KRAJE: string[] };

// počty, ktoré prirodzene rastú s veľkosťou obce – pri prepočte sa porovnávajú na 1 000 obyvateľov
export const POCTY = new Set(['uoz', 'zml', 'ms', 'zs', 'ziaci', 'ss', 'vseob', 'zubar', 'lekarne', 'posta', 'potr', 'jedlo', 'ihr', 'sport', 'zast', 'bankom', 'nabij', 'vlaky', 'chran', 'zosuv', 'pam', 'lozka', 'ubyt', 'kand']);
const VYSLEDKY_STRAN = /^(n23|ep24|p24)/;
// časové rady s ročnými hodnotami priamo pre ukazovateľ (kľúč = id radu)
export const RADY = ['obyv', 'tri', 'kg', 'kgz', 'bio', 'firmy', 'zivn', 'nezisk', 'nar', 'zom', 'prir', 'mig', 'dan', 'trans', 'vysl', 'maj', 'zav', 'uver', 'hot', 'lozka', 'lozkap', 'ubyt', 'vyuz'];

let _data: Promise<Data> | null = null;
export function nacitajData(): Promise<Data> {
  _data ??= (async () => {
    const d: { kraje: string[]; oblasti: Oblast[]; obce: (string | number | null)[][] } = await fetch('/data/studio/obce.json').then((r) => { if (!r.ok) throw new Error('obce'); return r.json(); });
    const OBCE: Obec[] = d.obce.map((r) => ({ kod: String(r[0]), n: String(r[1]), okres: String(r[2]), kraj: d.kraje[Number(r[3])] ?? '', u: String(r[4]), mesto: r[8] === 1, h: { obyv: typeof r[5] === 'number' ? r[5] : null } }));
    await Promise.all(d.oblasti.map((o) => fetch(`/data/studio/${o.id}.json`).then((r) => r.json()).then((x: { h: Record<string, (number | null)[]> }) => {
      for (const [k, arr] of Object.entries(x.h)) arr.forEach((v, i) => { if (OBCE[i]) OBCE[i].h[k] = v; });
    })));
    return { OBLASTI: d.oblasti, OBCE, KRAJE: d.kraje };
  })();
  _data.catch(() => (_data = null));
  return _data;
}

export const formatuj = (p: { j: string; d: number }, v: number | null | undefined) => {
  if (v == null || !Number.isFinite(v)) return '–';
  const t = v.toLocaleString('sk-SK', { maximumFractionDigits: p.d, minimumFractionDigits: p.d, useGrouping: p.j !== 'rok' });
  return t + (p.j && p.j !== 'rok' ? (p.j === '%' ? ' %' : ` ${p.j}`) : '');
};
const cislo = (v: number) => v.toLocaleString('sk-SK', { maximumFractionDigits: Math.abs(v) < 10 ? 2 : 1 });
const median = (a: number[]) => { if (!a.length) return null; const b = [...a].sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };

function percentilZ(a: number[], v: number) {
  let lo = 0, hi = a.length; while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] < v) lo = m + 1; else hi = m; }
  let hi2 = lo; while (hi2 < a.length && a[hi2] === v) hi2++;
  return Math.round((100 * (lo + hi2)) / 2 / a.length);
}

// hodnota obce pre porovnanie (pri prepočte počtov na 1 000 obyvateľov)
const hodnota = (o: Obec, k: string, prep: boolean) => { const v = o.h[k]; if (v == null || !Number.isFinite(v)) return null; if (prep && POCTY.has(k)) { const n = o.h.obyv; return n ? (v / n) * 1000 : null; } return v; };

// ---------- jednotky porovnania: obce, okresy, kraje ----------
export type Jednotka = { typ: 'obec' | 'okres' | 'kraj'; n: string; obce: number[] };
const _zoradene = new Map<string, number[]>();
function hodnotaJednotky(D: Data, j: Jednotka, k: string, prep: boolean): number | null {
  if (j.typ === 'obec') return hodnota(D.OBCE[j.obce[0]], k, prep);
  return median(j.obce.map((i) => hodnota(D.OBCE[i], k, prep)).filter((x): x is number => x != null));
}
export function jednotky(D: Data, typ: Jednotka['typ']): Jednotka[] {
  if (typ === 'obec') return D.OBCE.map((o, i) => ({ typ, n: o.n, obce: [i] }));
  const m = new Map<string, number[]>();
  D.OBCE.forEach((o, i) => { const n = typ === 'okres' ? o.okres : o.kraj; (m.get(n) ?? m.set(n, []).get(n)!).push(i); });
  return [...m].map(([n, obce]) => ({ typ, n, obce }));
}
function rozdelenie(D: Data, typ: Jednotka['typ'], k: string, prep: boolean) {
  const kl = `${typ}|${k}|${prep ? 1 : 0}`;
  let a = _zoradene.get(kl);
  if (!a) { a = jednotky(D, typ).map((j) => hodnotaJednotky(D, j, k, prep)).filter((x): x is number => x != null).sort((x, y) => x - y); _zoradene.set(kl, a); }
  return a;
}
export const SLOVO = { obec: 'obcí', okres: 'okresov', kraj: 'krajov' } as const;

/** Ukazovatele jednej jednotky (obec / okres / kraj), voliteľne s druhou na porovnanie (obrysy veží). */
export function ukazovatele(D: Data, j: Jednotka, prep: boolean, j2?: Jednotka | null): Ukaz3D[] {
  const u: Ukaz3D[] = [];
  D.OBLASTI.forEach((ob, oi) => ob.polia.forEach((p) => {
    if (VYSLEDKY_STRAN.test(p.k)) return;
    const v = hodnotaJednotky(D, j, p.k, prep); if (v == null) return;
    const a = rozdelenie(D, j.typ, p.k, prep); if (a.length < (j.typ === 'obec' ? 50 : 5)) return;
    const naObyv = prep && POCTY.has(p.k);
    const surova = j.typ === 'obec' ? D.OBCE[j.obce[0]].h[p.k] : null;
    const zobraz = (x: number, sur: number | null) => (naObyv ? cislo(x) : j.typ === 'obec' ? formatuj(p, sur) : formatuj(p, x));
    const x: Ukaz3D = {
      k: p.k, obl: oi, n: naObyv ? `${p.n} na 1 000 obyv.` : j.typ === 'obec' ? p.n : `${p.n} (medián obcí)`, j: p.j,
      v: zobraz(v, surova), p: percentilZ(a, v), pocet: a.length, opis: p.opis, z: p.z,
      pozn: naObyv && j.typ === 'obec' ? `spolu ${formatuj(p, surova)}` : undefined,
    };
    if (j2) { const v2 = hodnotaJednotky(D, j2, p.k, prep); if (v2 != null) { x.p2 = percentilZ(a, v2); x.v2 = zobraz(v2, j2.typ === 'obec' ? D.OBCE[j2.obce[0]].h[p.k] : null); } }
    u.push(x);
  }));
  return u;
}

export function model(D: Data, j: Jednotka, prep: boolean, j2?: Jednotka | null): Model3D {
  const o = j.typ === 'obec' ? D.OBCE[j.obce[0]] : null;
  const podnazov = o ? `okres ${o.okres}` : j.typ === 'okres' ? `${j.obce.length} obcí · medián obcí okresu` : `${j.obce.length} obcí · medián obcí kraja`;
  const nazov = j.typ === 'okres' ? `okres ${j.n}` : j.n;
  return {
    nazov, podnazov, url: o?.u, oblasti: D.OBLASTI.map((x) => x.n), u: ukazovatele(D, j, prep, j2), slovo: SLOVO[j.typ],
    nazov2: j2 ? (j2.typ === 'okres' ? `okres ${j2.n}` : j2.n) : undefined,
  };
}

// ---------- vývoj v čase ----------
type Rad = { id: string; n: string; j: string; d: number; z: string; roky: string[]; h: (number | null)[][] };
let _rady: Promise<Rad[]> | null = null;
export function nacitajRady(): Promise<Rad[]> {
  _rady ??= Promise.all(RADY.map((id) => fetch(`/data/studio/vyvoj/${id}.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null))).then((a) => a.filter(Boolean) as Rad[]);
  _rady.catch(() => (_rady = null));
  return _rady;
}
/** Roky, ktoré má aspoň polovica radov. */
export function rokyVyvoja(rady: Rad[]) {
  const c = new Map<string, number>();
  for (const r of rady) for (const y of r.roky) if (/^\d{4}$/.test(y)) c.set(y, (c.get(y) ?? 0) + 1);
  return [...c].filter(([, n]) => n >= rady.length / 2).map(([y]) => y).sort();
}
/** Ukazovatele jednotky v danom roku (len časové rady). Rad bez údaja v roku = plochá veža „–“. */
export function ukazovateleRok(D: Data, rady: Rad[], j: Jednotka, rok: string, j2?: Jednotka | null): Ukaz3D[] {
  const obl = new Map<string, number>(); D.OBLASTI.forEach((o, oi) => o.polia.forEach((p) => obl.set(p.k, oi)));
  return rady.map((r) => {
    const yi = r.roky.indexOf(rok);
    const hod = (jj: Jednotka) => { if (yi < 0) return null; const a = jj.obce.map((i) => r.h[i]?.[yi]).filter((x): x is number => x != null && Number.isFinite(x)); return jj.typ === 'obec' ? (a[0] ?? null) : median(a); };
    let roz: number[] = [];
    if (yi >= 0) roz = jednotky(D, j.typ).map(hod).filter((x): x is number => x != null).sort((a, b) => a - b);
    const v = hod(j), v2 = j2 ? hod(j2) : null;
    const x: Ukaz3D = { k: r.id, obl: obl.get(r.id) ?? 0, n: r.n, j: r.j, v: formatuj(r, v), p: v == null || !roz.length ? 0 : percentilZ(roz, v), pocet: roz.length, z: r.z };
    if (j2) { x.p2 = v2 == null || !roz.length ? 0 : percentilZ(roz, v2); x.v2 = formatuj(r, v2); }
    return x;
  });
}
