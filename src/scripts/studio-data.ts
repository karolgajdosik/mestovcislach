// Údaje pre 3D model (Dátové štúdio, kvíz Uhádni obec, Videozóna): zoznam obcí, oblasti, hodnoty a percentily.
// Všetko z /data/studio/obce.json, /data/studio/<oblasť>.json a /data/studio/vyvoj/<rad>.json – žiadne súbory na obec.
import type { Ukaz3D, Model3D } from './studio3d';

export type Pole = { k: string; n: string; j: string; d: number; z?: string; opis?: string };
export type Oblast = { id: string; n: string; polia: Pole[] };
export type Obec = { kod: string; n: string; okres: string; kraj: string; u: string; mesto: boolean; lat: number | null; lon: number | null; h: Record<string, number | null>; pozn?: Record<string, string> };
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
    const OBCE: Obec[] = d.obce.map((r) => ({ kod: String(r[0]), n: String(r[1]), okres: String(r[2]), kraj: d.kraje[Number(r[3])] ?? '', u: String(r[4]), mesto: r[8] === 1, lat: typeof r[6] === 'number' ? r[6] : null, lon: typeof r[7] === 'number' ? r[7] : null, h: { obyv: typeof r[5] === 'number' ? r[5] : null } }));
    await Promise.all(d.oblasti.map((o) => fetch(`/data/studio/${o.id}.json`).then((r) => r.json()).then((x: { h: Record<string, (number | null)[]>; pozn?: Record<string, Record<string, string>> }) => {
      for (const [k, arr] of Object.entries(x.h)) arr.forEach((v, i) => { if (OBCE[i]) OBCE[i].h[k] = v; });
      for (const [k, m] of Object.entries(x.pozn ?? {})) for (const [i, t] of Object.entries(m)) { const o = OBCE[Number(i)]; if (o) (o.pozn ??= {})[k] = t; }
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
      pozn: j.typ !== 'obec' ? undefined : naObyv ? `spolu ${formatuj(p, surova)}` : D.OBCE[j.obce[0]].pozn?.[p.k],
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

// ---------- vylepšenia štúdia (2. 12. 2026): hodnota miesta, vek údaja, podobné miesta, oproti okoliu, rebríček ----------
export const hodnotaMiesta = (D: Data, j: Jednotka, k: string, prep: boolean) => hodnotaJednotky(D, j, k, prep);
export const naObyvatela = (k: string, prep: boolean) => prep && POCTY.has(k);
const polia = (D: Data) => new Map(D.OBLASTI.flatMap((o) => o.polia.map((p) => [p.k, p] as const)));
/** Zobrazenie hodnoty miesta (pri prepočte číslo na 1 000 obyvateľov bez jednotky – ako v modeli). */
export function zobrazHodnotu(D: Data, k: string, v: number | null, prep: boolean) {
  if (v == null) return '–';
  const p = polia(D).get(k); if (!p) return cislo(v);
  return naObyvatela(k, prep) ? cislo(v) : formatuj(p, v);
}

/** Vek údaja zo zápisu zdroja: posledný rok v texte („ŠÚ SR, 2015 – 2025“ → 2025). Bez roka = priebežne aktualizovaný register. */
export type Cerstvost = 'nove' | 'stredne' | 'stare' | 'priebezne';
export function vekUdaja(z?: string, teraz = new Date().getFullYear()): { rok: number | null; c: Cerstvost; text: string } {
  const roky = [...(z ?? '').matchAll(/(?:19|20)\d{2}/g)].map((m) => Number(m[0]));
  if (!roky.length) return { rok: null, c: 'priebezne', text: /posledný rok/.test(z ?? '') ? 'posledný dostupný rok' : 'priebežne aktualizované' };
  const rok = Math.max(...roky), vek = teraz - rok;
  return { rok, c: vek <= 1 ? 'nove' : vek <= 3 ? 'stredne' : 'stare', text: `údaj z roku ${rok}` };
}
export const CERSTVOST: Record<Cerstvost, { n: string; f: string }> = {
  nove: { n: 'tento alebo minulý rok', f: '#6ee7a8' },
  stredne: { n: '2 – 3 roky', f: '#ffd166' },
  stare: { n: 'staršie (napr. sčítanie 2021)', f: '#ff8a5c' },
  priebezne: { n: 'priebežne / posledný dostupný', f: '#38d9f5' },
};

// kľúče, z ktorých sa počíta podobnosť: rovnaké ako v modeli, bez volieb (podobnosť nemá byť o tom, ako kto volí)
function klucePodobnosti(D: Data) {
  return D.OBLASTI.filter((o) => o.id !== 'volby').flatMap((o) => o.polia.map((p) => p.k)).filter((k) => !VYSLEDKY_STRAN.test(k));
}
const _vektory = new Map<string, { j: Jednotka[]; v: (number | null)[][] }>();
function vektory(D: Data, typ: Jednotka['typ'], prep: boolean) {
  const kl = `${typ}|${prep ? 1 : 0}`;
  let x = _vektory.get(kl);
  if (!x) {
    const js = jednotky(D, typ), K = klucePodobnosti(D).filter((k) => rozdelenie(D, typ, k, prep).length >= (typ === 'obec' ? 50 : 5));
    const v = js.map((j) => K.map((k) => { const h = hodnotaJednotky(D, j, k, prep); return h == null ? null : percentilZ(rozdelenie(D, typ, k, prep), h); }));
    x = { j: js, v }; _vektory.set(kl, x);
  }
  return x;
}
/** Najpodobnejšie miesta rovnakého typu: priemerný rozdiel percentilov cez spoločné ukazovatele (bez volieb). */
export function podobne(D: Data, j: Jednotka, prep: boolean, n = 5): { j: Jednotka; zhoda: number }[] {
  const { j: js, v } = vektory(D, j.typ, prep);
  const kluc = (x: Jednotka) => `${x.typ}|${x.n}|${x.obce[0]}`;
  const ia = js.findIndex((x) => kluc(x) === kluc(j)); if (ia < 0) return [];
  const a = v[ia], maA = a.filter((x) => x != null).length;
  const vysl: { j: Jednotka; zhoda: number }[] = [];
  v.forEach((b, ib) => {
    if (ib === ia) return;
    let s = 0, c = 0;
    for (let i = 0; i < a.length; i++) { const x = a[i], y = b[i]; if (x != null && y != null) { s += Math.abs(x - y); c++; } }
    if (c < Math.max(5, maA * 0.6)) return;
    vysl.push({ j: js[ib], zhoda: Math.round(100 - s / c) });
  });
  return vysl.sort((x, y) => y.zhoda - x.zhoda).slice(0, n);
}

/** Celok, s ktorým sa miesto porovnáva: obec → jej okres, okres → jeho kraj, kraj → celé Slovensko (mediány obcí). */
// Okres s 1 – 2 obcami (Bratislava, Košice) nemá s kým porovnávať → obec sa porovná so svojím krajom.
export function nadradeny(D: Data, j: Jednotka): { j: Jednotka; nazov: string; skupina: Jednotka[]; vSkupine: string; ref: string } {
  const o = D.OBCE[j.obce[0]];
  const obce = (x: Jednotka): Jednotka[] => x.obce.map((i) => ({ typ: 'obec', n: D.OBCE[i].n, obce: [i] }));
  if (j.typ === 'obec') {
    const ok = jednotky(D, 'okres').find((x) => x.n === o.okres)!;
    if (ok.obce.length >= 3) return { j: ok, nazov: `okres ${o.okres}`, skupina: obce(ok), vSkupine: `v okrese ${o.okres}`, ref: `mediánu obcí v okrese ${o.okres}` };
    const kr = jednotky(D, 'kraj').find((x) => x.n === o.kraj)!;
    return { j: kr, nazov: o.kraj, skupina: obce(kr), vSkupine: `v kraji (${o.kraj})`, ref: `mediánu obcí kraja (${o.kraj})` };
  }
  if (j.typ === 'okres') { const kr = jednotky(D, 'kraj').find((x) => x.n === o.kraj)!; return { j: kr, nazov: o.kraj, skupina: jednotky(D, 'okres').filter((x) => D.OBCE[x.obce[0]].kraj === o.kraj), vSkupine: `v kraji (${o.kraj})`, ref: `mediánu obcí kraja (${o.kraj})` }; }
  return { j: { typ: 'kraj', n: 'Slovensko', obce: D.OBCE.map((_, i) => i) }, nazov: 'Slovensko', skupina: jednotky(D, 'kraj'), vSkupine: 'medzi krajmi', ref: 'mediánu obcí Slovenska' };
}

/** Kde je miesto najviac nad / pod mediánom svojho okolia (rozdiel percentilov). Neutrálne – nehodnotí, či je to dobre. */
export function oprotiOkoliu(D: Data, j: Jednotka, prep: boolean, u: Ukaz3D[], n = 3) {
  const nad = nadradeny(D, j);
  const riadky = u.flatMap((x) => {
    const r = hodnotaJednotky(D, nad.j, x.k, prep); if (r == null) return [];
    if (r === 0 && POCTY.has(x.k)) return []; // „0,7 zubárov vs 0“ – v menších obciach zariadenie nebýva, nič to nehovorí
    const pr = percentilZ(rozdelenie(D, j.typ, x.k, prep), r), d = x.p - pr;
    return Math.abs(d) < 8 ? [] : [{ x, d, vRef: zobrazHodnotu(D, x.k, r, prep) }];
  });
  // rovnaký údaj pod dvoma menami (napr. lôžka a lôžka na 1 000 obyv.) len raz
  const videne = new Set<string>();
  riadky.splice(0, riadky.length, ...riadky.filter((r) => { const kl = `${r.d}|${r.x.n.split(' ')[0]}`; if (videne.has(kl)) return false; videne.add(kl); return true; }));
  return {
    nazov: nad.nazov, ref: nad.ref,
    nad: riadky.filter((r) => r.d > 0).sort((a, b) => b.d - a.d).slice(0, n),
    pod: riadky.filter((r) => r.d < 0).sort((a, b) => a.d - b.d).slice(0, n),
  };
}

/** Poradie miesta v jeho skupine (obec v okrese, okres v kraji, kraj medzi krajmi), 1. = najvyššia hodnota. */
export function rebricek(D: Data, j: Jednotka, k: string, prep: boolean) {
  const nad = nadradeny(D, j);
  const kod = (x: Jednotka) => (x.typ === 'obec' ? D.OBCE[x.obce[0]].kod : `${x.typ}:${x.n}`);
  const meno = (x: Jednotka) => (x.typ === 'okres' ? `okres ${x.n}` : x.n);
  const zoz = nad.skupina.map((x) => ({ x, h: hodnotaJednotky(D, x, k, prep) })).filter((r): r is { x: Jednotka; h: number } => r.h != null).sort((a, b) => b.h - a.h);
  const ja = zoz.findIndex((r) => kod(r.x) === kod(j)); if (ja < 0 || zoz.length < 2) return null;
  const od = Math.max(0, Math.min(ja - 2, zoz.length - 5));
  return {
    vSkupine: nad.vSkupine, poradie: ja + 1, pocet: zoz.length, vsetkych: nad.skupina.length,
    okolie: zoz.slice(od, od + 5).map((r, i) => ({ poradie: od + i + 1, n: meno(r.x), kod: kod(r.x), v: zobrazHodnotu(D, k, r.h, prep), ja: od + i === ja })),
  };
}

// ---------- vylepšenia štúdia 2 (4. 12. 2026): pohľady podľa situácie, susedia, rebríček, karta na tlač ----------
/** Pohľady podľa životnej situácie – ktoré ukazovatele sú pre koho dôležité (ostatné veže sa skryjú). */
export const SOSOVKY: Record<string, { n: string; opis: string; k: string[] }> = {
  rodiny: { n: 'Pre rodiny', opis: 'škôlky, školy, lekári, ihriská, bývanie, doprava, ovzdušie', k: ['deti', 'domd', 'nar', 'z10', 'ms', 'zs', 'ziaci', 'vseob', 'zubar', 'lekarne', 'ihr', 'sport', 'potr', 'byty', 'm2', 'izby', 'nove', 'najom', 'kanal', 'vodovod', 'zast', 'vlaky', 'nez', 'pm25', 'no2'] },
  seniori: { n: 'Pre seniorov', opis: 'lekári, lekárne, pošta, obchody, doprava, klíma, ovzdušie', k: ['sen', 'star', 'vek', 'jedn', 'doch', 'vseob', 'zubar', 'lekarne', 'posta', 'potr', 'jedlo', 'bankom', 'zast', 'vlaky', 'kanal', 'plyn', 'teplaren', 'tep', 'trop', 'mraz', 'snez', 'pm10', 'pm25', 'no2', 'hus'] },
  podnikatelia: { n: 'Pre podnikateľov', opis: 'firmy, živnostníci, ľudia na trhu práce, peniaze obce, doprava', k: ['obyv', 'z10', 'mig', 'vs', 'sm', 'akt', 'nez', 'nezr', 'uoz', 'firmy', 'zivn', 'firmyz', 'nezisk', 'dan', 'inv', 'invp', 'zml', 'zmlo', 'nfp', 'zast', 'vlaky', 'nabij', 'zastr', 'lozka'] },
  turisti: { n: 'Pre turistov', opis: 'ubytovanie, pamiatky, príroda, trasy, počasie', k: ['lozka', 'lozkap', 'ubyt', 'vyuz', 'pam', 'zmienka', 'chran', 'les', 'vin', 'vodp', 'vys', 'turist', 'cyklo', 'jedlo', 'nabij', 'vlaky', 'tep', 'leto', 'trop', 'snez', 'zr'] },
};
export const sosovka = (u: Ukaz3D[], l: string) => (SOSOVKY[l] ? u.filter((x) => SOSOVKY[l].k.includes(x.k)) : u);

/** Hlavné čísla na karte na tlač (keď nie je zvolený pohľad podľa situácie). */
export const KARTA = ['obyv', 'z10', 'vek', 'deti', 'sen', 'vs', 'nez', 'firmy', 'vyd', 'inv', 'dan', 'zav', 'byty', 'm2', 'kanal', 'ms', 'zs', 'vseob', 'lekarne', 'zast', 'kg', 'tri', 'les', 'pm25', 'uc'];

/** Percentil miesta (vyššie ako koľko % miest rovnakého typu), null bez údaja. */
export function percentilMiesta(D: Data, j: Jednotka, k: string, prep: boolean) {
  const h = hodnotaJednotky(D, j, k, prep); if (h == null) return null;
  const a = rozdelenie(D, j.typ, k, prep); return a.length ? percentilZ(a, h) : null;
}

/** Stred miesta (obec = jej poloha, okres/kraj = priemer polôh obcí). */
export function stred(D: Data, j: Jednotka): [number, number] | null {
  const b = j.obce.map((i) => D.OBCE[i]).filter((o) => o.lat != null && o.lon != null);
  if (!b.length) return null;
  return [b.reduce((s, o) => s + o.lat!, 0) / b.length, b.reduce((s, o) => s + o.lon!, 0) / b.length];
}
/** Najbližší susedia rovnakého typu s posunom v km (x na východ, y na sever). Prvý je miesto samo. */
export function susedia(D: Data, j: Jednotka, n = j.typ === 'obec' ? 14 : j.typ === 'okres' ? 10 : 7) {
  const s0 = stred(D, j); if (!s0) return [];
  const kmX = 111.32 * Math.cos((s0[0] * Math.PI) / 180), kmY = 110.57;
  const kluc = (x: Jednotka) => `${x.typ}|${x.n}|${x.obce[0]}`;
  return jednotky(D, j.typ).flatMap((x) => { const s = stred(D, x); if (!s) return []; const dx = (s[1] - s0[1]) * kmX, dy = (s[0] - s0[0]) * kmY; return [{ j: x, dx, dy, km: Math.hypot(dx, dy), ja: kluc(x) === kluc(j) }]; })
    .sort((a, b) => (b.ja ? 1 : 0) - (a.ja ? 1 : 0) || a.km - b.km).slice(0, n + 1);
}
