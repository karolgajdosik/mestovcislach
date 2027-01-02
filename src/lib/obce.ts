// Všetky obce SR (scripts/zber_obce.py → data/obce/): zoznam s krajom a okresom, profily obcí, mapa krajov a okresov.
// Krajské mestá (src/mesta.json, aktivne) majú vlastné bohaté stránky – odkazy na ne vedú tam.
import fs from 'node:fs';
import path from 'node:path';
import { MESTA } from '../mesta';

export type ObecZoznam = { kod: string; nazov: string; kraj: string; okres: string; url: string; obyvatelia: number | null; poloha: [number, number] | null; starosta: string | null };
export type Kandidat = { meno: string; strany: string; hlasy: number; podiel: number; zvoleny: boolean };
export type Obec = {
  kod: string; nazov: string; kraj: string; okres: string; slug: string; kraj_slug: string; okres_slug: string; poloha: [number, number] | null;
  poslancov_volenych: number | null; obyvatelia: Record<string, number>; scitanie: Record<string, Record<string, number>>;
  volby2026: null | { ucast: { zapisani: number; volili: number; ucast_pct: number } | null; starosta: Kandidat[]; kandidatov: number;
    poslanci: { meno: string; strany: string; hlasy: number; obvod_c: number }[]; mandaty: { strany: string; mandaty: number }[]; obvodov: number };
};

const citaj = (...p: string[]) => {
  const f = path.join(process.cwd(), ...p);
  try { return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf-8')) : null; } catch { return null; }
};
export const slugify = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

let _z: ObecZoznam[] | null = null;
/** Roky počtu obyvateľov, ktoré už má historia.json (ŠÚ SR om7101rr), ale krajské súbory ešte nie – aby bol posledný rok všade rovnaký. */
const novsieRoky = (kod: string, od: string): [string, number][] => {
  const h = historiaInfo(), rad = h?.obce?.[kod] as (number | null)[] | undefined;
  return rad ? (h.roky as string[]).map((r, i) => [r, rad[i]] as [string, number]).filter(([r, v]) => r > od && v != null) : [];
};
export const zoznam = (): ObecZoznam[] => (_z ??= (citaj('data', 'obce', 'zoznam.json')?.obce ?? []).map((o: ObecZoznam) => {
  const n = o.obyvatelia != null ? novsieRoky(o.kod, '').pop() : undefined;
  return n ? { ...o, obyvatelia: n[1] } : o;
}));
const _k = new Map<string, Obec[]>();
export const obceKraja = (ks: string): Obec[] => {
  if (!_k.has(ks)) _k.set(ks, (citaj('data', 'obce', `${ks}.json`)?.obce ?? []).map((o: Obec) => {
    const od = posledne(o.obyvatelia)?.[0];
    return od ? { ...o, obyvatelia: { ...o.obyvatelia, ...Object.fromEntries(novsieRoky(o.kod, od)) } } : o;
  }));
  return _k.get(ks)!;
};
let _m: any;
export const mapaSR = () => (_m ??= citaj('data', 'obce', 'mapa.json'));

/** krajské mesto s vlastnými stránkami → jeho adresa (inak null) */
export const webMesta = (nazov: string) => {
  const m = MESTA.find((x) => x.aktivne && x.nazov === nazov);
  return m ? `/${m.slug}` : null;
};
export const odkaz = (o: { nazov: string; url: string }) => webMesta(o.nazov) ?? o.url;
export const posledne = (rad: Record<string, number>): [string, number] | null => {
  const r = Object.keys(rad ?? {}).sort();
  return r.length ? [r[r.length - 1], rad[r[r.length - 1]]] : null;
};
export const zmena10 = (rad: Record<string, number>): number | null => {
  const p = posledne(rad);
  if (!p) return null;
  const pred = rad[String(Number(p[0]) - 10)];
  return pred ? Math.round((1000 * (p[1] - pred)) / pred) / 10 : null;
};

export type Kraj = { nazov: string; slug: string; obyvatelia: number; obci: number; okresy: Okres[] };
export type Okres = { nazov: string; slug: string; kraj: string; kraj_slug: string; obyvatelia: number; obci: number; obce: ObecZoznam[] };
let _kraje: Kraj[] | null = null;
export function kraje(): Kraj[] {
  if (_kraje) return _kraje;
  const k = new Map<string, Kraj>();
  for (const o of zoznam()) {
    const [, ks, os] = o.url.split('/');
    const kr = k.get(ks) ?? { nazov: o.kraj, slug: ks, obyvatelia: 0, obci: 0, okresy: [] };
    k.set(ks, kr);
    let ok = kr.okresy.find((x) => x.slug === os);
    if (!ok) { ok = { nazov: o.okres, slug: os, kraj: o.kraj, kraj_slug: ks, obyvatelia: 0, obci: 0, obce: [] }; kr.okresy.push(ok); }
    ok.obce.push(o); ok.obci++; ok.obyvatelia += o.obyvatelia ?? 0;
    kr.obci++; kr.obyvatelia += o.obyvatelia ?? 0;
  }
  const PORADIE = ['bratislavsky-kraj', 'trnavsky-kraj', 'trenciansky-kraj', 'nitriansky-kraj', 'zilinsky-kraj', 'banskobystricky-kraj', 'presovsky-kraj', 'kosicky-kraj'];
  _kraje = [...k.values()].sort((a, b) => PORADIE.indexOf(a.slug) - PORADIE.indexOf(b.slug));
  for (const kr of _kraje) kr.okresy.sort((a, b) => a.nazov.localeCompare(b.nazov, 'sk'));
  return _kraje;
}

/** vzdialenosť v km */
export const km = (a: [number, number], b: [number, number]) => {
  const r = Math.PI / 180, dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
};

// ---- SVG mapa (jednoduchá projekcia – Slovensko je malé) ----
const LON0 = 16.8, LON1 = 22.6, LAT0 = 47.7, LAT1 = 49.65, KX = Math.cos((48.7 * Math.PI) / 180);
export const SIRKA = 1000, VYSKA = Math.round((SIRKA * (LAT1 - LAT0)) / ((LON1 - LON0) * KX));
export const bod = (lon: number, lat: number): [number, number] => [Math.round(((lon - LON0) / (LON1 - LON0)) * SIRKA * 10) / 10, Math.round(((LAT1 - lat) / (LAT1 - LAT0)) * VYSKA * 10) / 10];
export function cesta(geom: any): string {
  const kruh = (r: number[][]) => r.map(([lon, lat], i) => `${i ? 'L' : 'M'}${bod(lon, lat).join(',')}`).join('') + 'Z';
  const poly = (p: number[][][]) => p.map(kruh).join('');
  if (!geom) return '';
  return geom.type === 'Polygon' ? poly(geom.coordinates) : geom.type === 'MultiPolygon' ? geom.coordinates.map(poly).join('') : '';
}
/** okresy kraja – podľa toho, kde leží väčšina obcí okresu */
export function okresyMapy(): { nazov: string; slug: string; kraj_slug: string; d: string }[] {
  const m = mapaSR();
  if (!m) return [];
  const okresy = kraje().flatMap((k) => k.okresy);
  return (m.okresy ?? []).map((x: any) => {
    const n = String(x.nazov).replace(/^okres\s+/i, '');
    const n2 = n.replace(/\s+[IV]+$/, ''); // Bratislava I – V, Košice I – IV = jedno mesto
    const ok = okresy.find((o) => o.nazov === n) ?? okresy.find((o) => slugify(o.nazov) === slugify(n)) ?? okresy.find((o) => o.nazov === n2);
    return ok ? { nazov: ok.nazov, slug: ok.slug, kraj_slug: ok.kraj_slug, d: cesta(x.geom) } : null;
  }).filter(Boolean);
}
export function krajeMapy(): { nazov: string; slug: string; d: string }[] {
  const m = mapaSR();
  return (m?.kraje ?? []).map((x: any) => ({ nazov: x.nazov, slug: slugify(x.nazov), d: cesta(x.geom) }));
}

/** obce s podstránkami (poslanci, kvíz) – od 5 000 obyvateľov */
export const VACSIE_OD = 5000;
export const jeVacsia = (o: Obec) => (posledne(o.obyvatelia)?.[1] ?? 0) >= VACSIE_OD;
export const urlObce = (o: Obec) => `/${o.kraj_slug}/${o.okres_slug}/${o.slug}`;
export const idPoslanca = (meno: string) => meno.split(/[\s,]+/).filter((s) => s && !s.includes('.') && !/^(PhD|MBA|LL|MPH|MPA|DiS|CSc|ArtD|MSc|et)$/i.test(s)).join(' ')
  .normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/** id poslancov v poradí zoznamu; menovci dostanú -2, -3 … */
export const idsPoslancov = (poslanci: { meno: string }[]) => {
  const v = new Map<string, number>();
  return poslanci.map((p) => { const id = idPoslanca(p.meno); const c = (v.get(id) ?? 0) + 1; v.set(id, c); return c > 1 ? `${id}-${c}` : id; });
};
export const vacsieObce = () => kraje().flatMap((k) => obceKraja(k.slug)).filter((o) => jeVacsia(o) && !webMesta(o.nazov));

export type OtazkaObce = { q: string; moznosti: string[]; spravna: number; vysv: string };
/** Kvíz o obci – otázky z údajov obce a jej okresu (zamiešanie odpovedí v prehliadači). */
export function kvizObce(o: Obec): OtazkaObce[] {
  const out: OtazkaObce[] = [];
  const fmt = (n: number) => n.toLocaleString('sk-SK');
  const des = (n: number) => n.toLocaleString('sk-SK', { maximumFractionDigits: 1 });
  const p = posledne(o.obyvatelia);
  const okres = obceKraja(o.kraj_slug).filter((x) => x.okres_slug === o.okres_slug);
  const zaokr = (n: number) => { const r = n >= 20000 ? 1000 : n >= 5000 ? 100 : 10; return Math.round(n / r) * r; };
  const varianty = (v: number, k: number[], f: (x: number) => string) => {
    const m = [v, ...k.map((x) => v * x)].map(f);
    return [...new Set(m)].length === m.length ? m : null;
  };
  if (p) {
    const m = varianty(p[1], [0.6, 1.45, 2.1], (x) => fmt(zaokr(x)));
    if (m) out.push({ q: `Koľko obyvateľov má ${o.nazov}?`, moznosti: m, spravna: 0, vysv: `K 31. 12. ${p[0]} tu žilo ${fmt(p[1])} obyvateľov.` });
  }
  const z = zmena10(o.obyvatelia);
  if (z != null) {
    const mozn = ['Vzrástol o viac ako 5 %', 'Vzrástol o 0 – 5 %', 'Klesol o 0 – 5 %', 'Klesol o viac ako 5 %'];
    const sp = z > 5 ? 0 : z >= 0 ? 1 : z > -5 ? 2 : 3;
    out.push({ q: `Ako sa tu za posledných 10 rokov zmenil počet obyvateľov?`, moznosti: mozn, spravna: sp, vysv: `Zmena za 10 rokov: ${z > 0 ? '+' : ''}${des(z)} %.` });
  }
  const sc = o.scitanie;
  const podiel = (t: string, f: (k: string) => boolean) => sc?.[t]?.Spolu ? (100 * Object.entries(sc[t]).filter(([k]) => k !== 'Spolu' && f(k)).reduce((a, [, x]) => a + x, 0)) / sc[t].Spolu : null;
  const sen = podiel('vek', (k) => k === '65 rokov alebo viac');
  if (sen != null) {
    const m = varianty(sen, [0.55, 1.6, 2.2], (x) => `${Math.round(x)} %`);
    if (m) out.push({ q: `Koľko percent obyvateľov tu má 65 a viac rokov?`, moznosti: m, spravna: 0, vysv: `Podľa sčítania 2021 je to ${des(sen)} %.` });
  }
  const vs = podiel('vzdelanie', (k) => /vysokoškolsk/i.test(k));
  if (vs != null && vs > 2) {
    const m = varianty(vs, [0.5, 1.7, 2.5], (x) => `${Math.round(x)} %`);
    if (m) out.push({ q: `Koľko percent obyvateľov tu má vysokoškolské vzdelanie?`, moznosti: m, spravna: 0, vysv: `Podľa sčítania 2021 je to ${des(vs)} %.` });
  }
  const v = o.volby2026;
  const bt = (m: string) => m.split(/[\s,]+/).filter((s) => s && !s.includes('.') && !/^(PhD|MBA|DBA|LL|MPH|MPA|DiS|CSc|ArtD|MSc)$/i.test(s)).join(' ');
  if (v && v.starosta.length >= 2) {
    const k = v.starosta.slice(0, 4);
    out.push({ q: `Kto tu vyhral voľby na čelo samosprávy v roku 2026?`, moznosti: k.map((x) => bt(x.meno)), spravna: Math.max(0, k.findIndex((x) => x.zvoleny)),
      vysv: `${bt(k.find((x) => x.zvoleny)?.meno ?? k[0].meno)}, zisk ${des(k.find((x) => x.zvoleny)?.podiel ?? k[0].podiel)} % hlasov.` });
  }
  if (v?.ucast) {
    const m = varianty(v.ucast.ucast_pct, [0.6, 1.35, 1.7], (x) => `${Math.round(Math.min(x, 95))} %`);
    if (m) out.push({ q: `Aká tu bola účasť v komunálnych voľbách 2026?`, moznosti: m, spravna: 0, vysv: `Voliť prišlo ${des(v.ucast.ucast_pct)} % voličov.` });
  }
  if (v && v.poslanci.length >= 5) {
    const n = v.poslanci.length;
    out.push({ q: `Koľko poslancov má miestne zastupiteľstvo?`, moznosti: [n, n + 6, Math.max(3, n - 4), n + 12].map(String), spravna: 0, vysv: `V komunálnych voľbách 2026 sa volilo ${n} poslancov.` });
  }
  const vac = okres.filter((x) => posledne(x.obyvatelia)).sort((a, b) => posledne(b.obyvatelia)![1] - posledne(a.obyvatelia)![1]).slice(0, 4);
  if (vac.length === 4) out.push({ q: `Ktorá obec je najväčšia v okrese ${o.okres}?`, moznosti: vac.map((x) => x.nazov), spravna: 0, vysv: `${vac[0].nazov} má ${fmt(posledne(vac[0].obyvatelia)![1])} obyvateľov.` });
  if (o.poloha) {
    const bl = okres.filter((x) => x.kod !== o.kod && x.poloha).map((x) => ({ x, d: km(o.poloha!, x.poloha!) })).sort((a, b) => a.d - b.d);
    if (bl.length >= 8) out.push({ q: `Ktorá obec leží najbližšie k obci ${o.nazov}?`, moznosti: [bl[0], bl[3], bl[5], bl[7]].map((y) => y.x.nazov), spravna: 0, vysv: `${bl[0].x.nazov} je vzdušnou čiarou ${des(bl[0].d)} km.` });
  }
  return out;
}

// Zmluvy z CRZ (scripts/zber_zmluvy_obce.py) a zámery EIA/SEA (scripts/zber_eia_obce.py) – podľa kódu obce.
export type ZmluvyObce = { roky: Record<string, [number, number]>; fo: [number, number]; partneri: [string, number, number][]; najvacsie: [string, string, number, string, string][]; nfp?: [number, number]; nfp_zoz?: [string, string, number, string, string][]; podozrive?: number };
export type EiaObce = { spolu: number; aktivne: number; zamery: [string, string, string, string, string, string, boolean][] };
let _zm: { od: string; do: string; obce: Record<string, ZmluvyObce> } | null | undefined;
let _eia: { web: string; obce: Record<string, EiaObce> } | null | undefined;
export const zmluvyInfo = () => (_zm === undefined ? (_zm = citaj('data', 'obce', 'zmluvy.json')) : _zm);
export const zmluvyObce = (kod: string): ZmluvyObce | null => zmluvyInfo()?.obce?.[kod] ?? null;
// Nadlimitné verejné obstarávania z vestníka EÚ TED (scripts/zber_obce_obstaravanie.py).
export type Zakazka = [string, string, number | null, number | null, string[], string];
export type ObstaravanieObce = { n: number; suma: number; jedna: number; zoz: Zakazka[] };
let _obst: { od: string; obce: Record<string, ObstaravanieObce> } | null | undefined;
export const obstaravanieInfo = () => (_obst === undefined ? (_obst = citaj('data', 'obce', 'obstaravanie.json')) : _obst);
export const obstaravanieObce = (kod: string): ObstaravanieObce | null => obstaravanieInfo()?.obce?.[kod] ?? null;
// Eurofondy podľa miesta realizácie z Kohesio (scripts/zber_obce_eurofondy.py).
export type EuProjekt = [string, string, string | null, number, number, number | null, number | null, string];
export type EurofondyObce = { n: number; eu: number; spolu: number; obdobia: Record<string, [number, number]>; obec: [number, number]; zoz: EuProjekt[] };
let _euf: { obce: Record<string, EurofondyObce> } | null | undefined;
export const eurofondyObce = (kod: string): EurofondyObce | null => (_euf === undefined ? (_euf = citaj('data', 'obce', 'eurofondy.json')) : _euf)?.obce?.[kod] ?? null;
export const eiaWeb = () => (_eia === undefined ? (_eia = citaj('data', 'obce', 'eia.json')) : _eia)?.web ?? 'https://www.enviroportal.sk/eia/detail/';
export const eiaObce = (kod: string): EiaObce | null => { eiaWeb(); return _eia?.obce?.[kod] ?? null; };
export const KAT_EIA: Record<string, string> = { plan: 'plán / koncepcia', odpady: 'odpady', doprava: 'doprava', energia: 'energetika', priemysel: 'priemysel a sklady', byvanie: 'bývanie a ubytovanie', voda: 'voda', obcianska: 'občianska vybavenosť', ine: 'iné' };

// Hospodárenie obcí z Registra účtovných závierok (scripts/zber_hospodarenie_obce.py).
export type HospRok = Partial<Record<'naklady' | 'vynosy' | 'danove_vynosy' | 'transfery_prijate' | 'vysledok' | 'osobne_naklady' | 'majetok' | 'zavazky' | 'bankove_uvery' | 'financne_ucty', number>>;
let _hosp: { obce: Record<string, { roky?: Record<string, HospRok> }> } | null | undefined;
export const hospodarenieObce = (kod: string): Record<string, HospRok> | null => {
  if (_hosp === undefined) _hosp = citaj('data', 'obce', 'hospodarenie.json');
  const r = _hosp?.obce?.[kod]?.roky;
  return r && Object.keys(r).length ? r : null;
};
/** Medián hodnoty na obyvateľa v obciach okresu (rovnaký rok). */
export const medianOkresu = (obce: Obec[], rok: string, f: (h: HospRok) => number | undefined): number | null => {
  const hodnoty = obce.map((o) => {
    const h = hospodarenieObce(o.kod)?.[rok];
    const ob = posledne(o.obyvatelia)?.[1];
    const v = h ? f(h) : undefined;
    return v != null && ob ? v / ob : null;
  }).filter((x): x is number => x != null).sort((a, b) => a - b);
  if (hodnoty.length < 3) return null;
  const m = Math.floor(hodnoty.length / 2);
  return hodnoty.length % 2 ? hodnoty[m] : (hodnoty[m - 1] + hodnoty[m]) / 2;
};
/** Veľkostné skupiny obcí podľa počtu obyvateľov – na porovnanie s podobnými obcami v celej SR. */
export const SKUPINY_VELKOSTI: [number, number, string][] = [
  [0, 500, 'do 500 obyvateľov'], [500, 1000, '500 – 999 obyvateľov'], [1000, 2000, '1 000 – 1 999 obyvateľov'],
  [2000, 5000, '2 000 – 4 999 obyvateľov'], [5000, 10000, '5 000 – 9 999 obyvateľov'], [10000, 20000, '10 000 – 19 999 obyvateľov'],
  [20000, Infinity, '20 000 a viac obyvateľov'],
];
export const skupinaVelkosti = (obyv: number) => SKUPINY_VELKOSTI.findIndex(([a, b]) => obyv >= a && obyv < b);
const _medSk = new Map<string, number | null>();
/** Medián hodnoty na obyvateľa v obciach SR rovnakej veľkostnej skupiny (rovnaký rok); cache pre všetky stránky. */
export const medianPodobnych = (skupina: number, rok: string, kluc: keyof HospRok | 'cisty_dlh'): number | null => {
  const id = `${skupina}|${rok}|${kluc}`;
  if (_medSk.has(id)) return _medSk.get(id)!;
  const hodnoty: number[] = [];
  for (const z of zoznam()) {
    if (!z.obyvatelia || skupinaVelkosti(z.obyvatelia) !== skupina) continue;
    const h = hospodarenieObce(z.kod)?.[rok];
    const v = h ? (kluc === 'cisty_dlh' ? cistyDlh(h) : h[kluc]) : undefined;
    if (v != null) hodnoty.push(v / z.obyvatelia);
  }
  hodnoty.sort((a, b) => a - b);
  const m = Math.floor(hodnoty.length / 2);
  const r = hodnoty.length < 10 ? null : hodnoty.length % 2 ? hodnoty[m] : (hodnoty[m - 1] + hodnoty[m]) / 2;
  _medSk.set(id, r);
  return r;
};
/** Bankové úvery mínus peniaze na účtoch; záporné = obec má viac rezerv ako úverov. */
export const cistyDlh = (h: HospRok): number | undefined =>
  h.bankove_uvery != null && h.financne_ucty != null ? h.bankove_uvery - h.financne_ucty : undefined;

// Nezamestnanosť (ÚPSVaR), komunálny odpad (ŠÚ SR), školy (MŠVVaM) – scripts/zber_obce_temy.py.
export type NezamObce = { uoz: number; disp: number; opv: number; abs: number; pdu: number | null; rad: Record<string, number> };
export type OdpadRok = { t: number; triedene: number; bio: number; kg?: number; kg_zmes?: number };
export type SkolyObce = { typy: Record<string, [number, number]>; zoznam: [string, string, number | null][] };
let _nez: { mesiac: string; sr: number; okresy: Record<string, number>; obce: Record<string, NezamObce> } | null | undefined;
let _odp: { rok: string; sr: { triedene: number; kg_zmes: number }; okresy: Record<string, { triedene: number | null; kg_zmes: number | null }>; obce: Record<string, Record<string, OdpadRok>> } | null | undefined;
let _sk: { typy: Record<string, string>; obce: Record<string, SkolyObce>; historia?: Record<string, Record<string, [number, number]>> } | null | undefined;
export const nezamInfo = () => (_nez === undefined ? (_nez = citaj('data', 'obce', 'nezamestnanost.json')) : _nez);
export const odpadInfo = () => (_odp === undefined ? (_odp = citaj('data', 'obce', 'odpad.json')) : _odp);
export const skolyInfo = () => (_sk === undefined ? (_sk = citaj('data', 'obce', 'skoly.json')) : _sk);

// Voľby, pohyb obyvateľstva, bývanie, firmy, služby, turizmus, vlaky (zber_obce_volby.py, zber_obce_statdata.py, zber_obce_vlaky.py).
type Volba = { nazov: string; strany: string[]; sr: { ucast: number; s: [number, number][] }; okresy: Record<string, number>; obce: Record<string, [number, [number, number][]]> };
let _vol: { volby: Record<string, Volba>; ucast?: Record<string, { nazov: string; sr: number; okresy: Record<string, number>; obce: Record<string, number> }> } | null | undefined;
let _poh: { roky: string[]; okresy: Record<string, { vek?: number }>; obce: Record<string, { rad?: Record<string, [number, number, number, number]>; vek?: number; vek_rok?: string; vek10?: number; starnutie?: number }> } | null | undefined;
let _byv: { okresy: Record<string, Record<string, number | null>>; obce: Record<string, Record<string, any>> } | null | undefined;
let _fir: { roky: string[]; obce: Record<string, Record<string, [number, number, number, number]>> } | null | undefined;
let _slu: { roky: Record<string, string | null>; obce: Record<string, { zdravie?: Record<string, number>; posta?: number; kniznica?: [number, number] }> } | null | undefined;
let _tur: { obce: Record<string, Record<string, { zariadeni?: number; lozok?: number; vyuzitie?: number; trzby?: number }>> } | null | undefined;
let _vla: { den: string; obce: Record<string, [string, number][]> } | null | undefined;
let _oby: { okresy: { vzd: Record<string, Record<string, number>> }; obce: Record<string, { vzd?: Record<string, number>; vzd_n?: number; jaz?: [string, number][] }> } | null | undefined;
let _uze: { rok: string; okresy: Record<string, Record<string, number>>; obce: Record<string, { ha: number; p: Record<string, number>; zast?: [string, number, number] }> } | null | undefined;
let _chr: { obce: Record<string, { np?: string[]; op?: string[]; chko?: string[]; chvu?: string[]; uev?: string[]; mchu?: string[]; stromy?: number }> } | null | undefined;
let _soc: { stav: string; obce: Record<string, Record<string, [number, number]>> } | null | undefined;
let _okr: { mzda: Record<string, Record<string, number>>; byty: Record<string, Record<string, [number, number]>>; krim?: Record<string, Record<string, number>>; krim_rok?: string } | null | undefined;
export const obyvateliaInfo = () => (_oby === undefined ? (_oby = citaj('data', 'obce', 'obyvatelia.json')) : _oby);
export const uzemieInfo = () => (_uze === undefined ? (_uze = citaj('data', 'obce', 'uzemie.json')) : _uze);
/** Stupeň urbanizácie (Eurostat, DEGURBA): kódy obcí a mestských častí Bratislavy a Košíc */
let _urb: { zdroj: string; rok: number; obce: Record<string, 1 | 2 | 3>; casti: Record<string, 1 | 2 | 3> } | null | undefined;
export const urbanizaciaInfo = () => (_urb === undefined ? (_urb = citaj('data', 'obce', 'urbanizacia.json')) : _urb);
export const stupenUrbanizacie = (kod?: string | null) => (kod ? urbanizaciaInfo()?.obce?.[kod] ?? urbanizaciaInfo()?.casti?.[kod] ?? null : null);
export const URBANIZACIA: Record<1 | 2 | 3, { n: string; popis: string }> = {
  1: { n: 'mesto', popis: 'aspoň polovica obyvateľov žije v husto osídlenom mestskom centre s najmenej 50 000 ľuďmi' },
  2: { n: 'menšie mesto alebo predmestie', popis: 'osídlenie je hustejšie ako na vidieku, ale väčšina ľudí nežije vo veľkom mestskom centre' },
  3: { n: 'vidiecka oblasť', popis: 'viac ako polovica obyvateľov žije v riedko osídlenom území' },
};
export const chraneneInfo = () => (_chr === undefined ? (_chr = citaj('data', 'obce', 'chranene.json')) : _chr);
export const socialneInfo = () => (_soc === undefined ? (_soc = citaj('data', 'obce', 'socialne.json')) : _soc);
export const okresyInfo = () => (_okr === undefined ? (_okr = citaj('data', 'obce', 'okresy.json')) : _okr);
let _vek: { rok: string; skupiny: string[]; obce: Record<string, { m: number[]; z: number[] }> } | null | undefined;
let _mes: { mesiac: string; obce: Record<string, number> } | null | undefined;
let _so2: { obce: Record<string, { dom?: { n: number; jedn: number; velke: number; priem: number; deti?: number }; byty?: { izby?: number; m2?: number; vlastne?: number; najom?: number; druzstvo?: number; energia?: Record<string, number | null> }; ekon?: Record<string, number>; cudzinci?: [number, number, number] }> } | null | undefined;
let _kul: { rok: string; rok_voda: string; obce: Record<string, Record<string, number>>; voda: Record<string, number> } | null | undefined;
let _wik: { obce: Record<string, [number | null, number | null]> } | null | undefined;
let _osm: { kategorie: string[]; datum: string; obce: Record<string, number[]> } | null | undefined;
export const vekInfo = () => (_vek === undefined ? (_vek = citaj('data', 'obce', 'vek.json')) : _vek);
export const mesacneInfo = () => (_mes === undefined ? (_mes = citaj('data', 'obce', 'mesacne.json')) : _mes);
export const sodb2Info = () => (_so2 === undefined ? (_so2 = citaj('data', 'obce', 'sodb2.json')) : _so2);
export const kulturaInfo = () => (_kul === undefined ? (_kul = citaj('data', 'obce', 'kultura.json')) : _kul);
export const wikiInfo = () => (_wik === undefined ? (_wik = citaj('data', 'obce', 'wiki.json')) : _wik);
export const osmInfo = () => (_osm === undefined ? (_osm = citaj('data', 'obce', 'osm.json')) : _osm);
let _roz: { rok: number; obce: Record<string, { rok: number; vy?: Record<string, number> }> } | null | undefined;
export type T9Skola = { nazov: string; ulica: string; mat?: [number, number]; sjl?: [number, number]; mjl?: [number, number] };
let _t9: { rok: number; sr: Record<string, number>; obce: Record<string, T9Skola[]> } | null | undefined;
let _pam: { obce: Record<string, { n: number; unesco?: number; top: string[] }> } | null | undefined;
let _tra: { obce: Record<string, [number, number]> } | null | undefined;
let _his: { od: string; roky: string[]; obce: Record<string, (number | null)[]> } | null | undefined;
let _st22: { obce: Record<string, [string, string, number, number, number][]> } | null | undefined;
/** LPIS (PPA): k = hektáre podľa kultúry, vym = orná pôda so známou plodinou (ha), p = hektáre plodín; okresy a sr.p v %. */
export type Poda = { k: Record<string, number>; vym?: number; p?: Record<string, number> };
let _pod: { rok: number; plodiny: Record<string, string>; zdroj: { nazov: string; diely: string; uzivanie: string }; sr: { k: Record<string, number>; vym: number; p: Record<string, number> }; okresy: Record<string, Record<string, number>>; obce: Record<string, Poda> } | null | undefined;
let _kli: { obdobie: string; hotovo: boolean; sr: number[] | null; obce: Record<string, number[]> } | null | undefined;
let _geo: { obce: Record<string, { n?: number; ha?: number; akt?: number; radon?: string }> } | null | undefined;
export type ObrCommons = { u: string; a: string; l: string; lu: string; s: string };
let _obr: { obce: Record<string, { erb?: ObrCommons; foto?: ObrCommons; partneri?: string[] }> } | null | undefined;
let _mat: { rok: number; sr: Record<string, number>; obce: Record<string, ({ typ: string; ulica: string } & Partial<Record<'sjl' | 'mjl' | 'anj' | 'mat', [number, number]>>)[]> } | null | undefined;
let _mc: Record<string, { meta: any; casti: Record<string, any> }> | null | undefined;
let _ovz: { rok: number; max_km: number; obce: Record<string, Record<'pm10' | 'pm25' | 'no2', [number, number, string, string]>> } | null | undefined;
export const ovzdusieInfo = () => (_ovz === undefined ? (_ovz = citaj('data', 'obce', 'ovzdusie.json')) : _ovz);
let _pb: any;
export const pamiatkyBodyInfo = () => (_pb === undefined ? (_pb = citaj('data', 'obce', 'pamiatky-body.json')) : _pb);
export type PamiatkaPreletu = { n: string; p: [number, number]; t: string; q: string; f?: { u: string; a: string; l: string; s: string }; w?: string };
/** Významné pamiatky pre 3D prelet: z obce (kódu ŠÚ SR), prípadne zlúčené z viacerých kódov (mesto z mestských častí) – najviac 6. */
export function pamiatkyPreletu(...kody: string[]): PamiatkaPreletu[] {
  const zoz = kody.map((k) => (pamiatkyBodyInfo()?.obce?.[k] ?? []) as PamiatkaPreletu[]);
  const out: PamiatkaPreletu[] = [];
  for (let i = 0; out.length < 6 && zoz.some((z) => z[i]); i++) for (const z of zoz) if (z[i] && out.length < 6 && !out.some((x) => x.q === z[i].q)) out.push(z[i]);
  return out;
}
/** Kódy mestských častí mesta (ŠÚ SR) z data/mesta/{slug}.json. */
const _kc = new Map<string, Record<string, string>>();
export function kodyCasti(slug: string): Record<string, string> {
  if (_kc.has(slug)) return _kc.get(slug)!;
  const d = citaj('data', 'mesta', `${slug}.json`) as any;
  const zoz = d?.komunalne?.['2026']?.mestske_casti ?? [];
  const out: Record<string, string> = {};
  for (const c of (Array.isArray(zoz) ? zoz : Object.values(zoz)) as any[]) if (c?.kod && c?.nazov) out[String(c.nazov)] = String(c.kod);
  _kc.set(slug, out);
  return out;
}
export const obrazkyInfo = () => (_obr === undefined ? (_obr = citaj('data', 'obce', 'obrazky.json')) : _obr);
export const maturitaInfo = () => (_mat === undefined ? (_mat = citaj('data', 'obce', 'maturita.json')) : _mat);
export const mcInfo = () => (_mc === undefined ? (_mc = citaj('data', 'obce', 'mc.json')) : _mc);
export const historiaInfo = () => (_his === undefined ? (_his = citaj('data', 'obce', 'historia.json')) : _his);
export const starosta22Info = () => (_st22 === undefined ? (_st22 = citaj('data', 'obce', 'starosta2022.json')) : _st22);
export const podaInfo = () => (_pod === undefined ? (_pod = citaj('data', 'obce', 'poda.json')) : _pod);
export const klimaInfo = () => (_kli === undefined ? (_kli = citaj('data', 'obce', 'klima.json')) : _kli);
export const geologiaInfo = () => (_geo === undefined ? (_geo = citaj('data', 'obce', 'geologia.json')) : _geo);
export const rozpocetInfo = () => (_roz === undefined ? (_roz = citaj('data', 'obce', 'rozpocet.json')) : _roz);
export const t9Info = () => (_t9 === undefined ? (_t9 = citaj('data', 'obce', 't9.json')) : _t9);
export const pamiatkyInfo = () => (_pam === undefined ? (_pam = citaj('data', 'obce', 'pamiatky.json')) : _pam);
export const trasyInfo = () => (_tra === undefined ? (_tra = citaj('data', 'obce', 'trasy.json')) : _tra);
export const volbyInfo = () => (_vol === undefined ? (_vol = citaj('data', 'obce', 'volby.json')) : _vol);
export const pohybInfo = () => (_poh === undefined ? (_poh = citaj('data', 'obce', 'pohyb.json')) : _poh);
export const byvanieInfo = () => (_byv === undefined ? (_byv = citaj('data', 'obce', 'byvanie.json')) : _byv);
export const firmyInfo = () => (_fir === undefined ? (_fir = citaj('data', 'obce', 'firmy.json')) : _fir);
export const sluzbyInfo = () => (_slu === undefined ? (_slu = citaj('data', 'obce', 'sluzby.json')) : _slu);
export const turizmusInfo = () => (_tur === undefined ? (_tur = citaj('data', 'obce', 'turizmus.json')) : _tur);
export const vlakyInfo = () => (_vla === undefined ? (_vla = citaj('data', 'obce', 'vlaky.json')) : _vla);
/** adresy obcí, ktoré majú vlastný kvíz (rovnaké pravidlo ako [obec]/kviz.astro) */
let _sKv: Set<string> | null = null;
export const obceSKvizom = () => (_sKv ??= new Set(vacsieObce().filter((o) => kvizObce(o).length >= 5).map(urlObce)));

/** obce so štatútom mesta (141 miest SR) – data/obce/mesta-statut.json */
let _mesta: Set<string> | null = null;
export function jeMesto(kod: string): boolean {
  if (!_mesta) {
    const f = path.join(process.cwd(), 'data', 'obce', 'mesta-statut.json');
    _mesta = new Set(fs.existsSync(f) ? (JSON.parse(fs.readFileSync(f, 'utf-8')).kody as string[]) : []);
  }
  return _mesta.has(kod);
}
