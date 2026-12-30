// Filmy z dát pre Videozónu: 14 príbehov o Slovensku (src/lib/filmy-zoznam.ts) a filmy na mieru – obec, okres, kraj a súboj dvoch miest.
// Čísla sú z /data/studio/*.json (rovnaké ako v Dátovom štúdiu). Film je funkcia času: snimka(t) nakreslí celý obraz na plátno.
import { CISLA, Platno, SLOVENSKO, css, mix, nabeh, orez, von, type Farba, type Ram, type Zaber } from './film-platno';
import type { Film } from '../lib/filmy-zoznam';

export type Veta = { od: number; text: string };
export type Premietanie = { trv: number; vety: Veta[]; snimka: (t: number) => void; zastavky?: { t: number; n: string }[]; rec?: { s: string; kusy: { t: number; od: number; do: number }[] }; otoc?: (dx: number, dy: number) => void; zrus?: () => void };
export type Obec = { n: string; okres: string; kraj: string; u: string; ob: number; la: number; lo: number; mesto: boolean };
type Rad = { roky: string[]; h: (number | null)[][] };

// ---------- údaje ----------
const _s = new Map<string, Promise<any>>();
const json = (u: string) => { let p = _s.get(u); if (!p) { p = fetch(u).then((r) => { if (!r.ok) throw new Error(u); return r.json(); }); p.catch(() => _s.delete(u)); _s.set(u, p); } return p; };
export const nacitajObce = (): Promise<Obec[]> => json('/data/studio/obce.json').then((d) => (d.__obce ??= d.obce.map((r: any[]) => ({ n: r[1], okres: r[2], kraj: d.kraje[r[3]], u: `${r[4]}/`, ob: r[5] ?? 0, la: r[6], lo: r[7], mesto: r[8] === 1 }))));
const oblast = (id: string): Promise<Record<string, (number | null)[]>> => json(`/data/studio/${id}.json`).then((d) => d.h);
const rad = (id: string): Promise<Rad> => json(`/data/studio/vyvoj/${id}.json`);
const VSETKY = ['obyvatelia', 'byvanie', 'vybavenost', 'uzemie', 'klima', 'odpad', 'praca', 'spolocnost'];
const vsetko = () => Promise.all(VSETKY.map(oblast)).then((a) => Object.assign({}, ...a) as Record<string, (number | null)[]>);

export const fmt = (x: number, d = 0) => x.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });
const zn = (x: number, d = 0) => `${x > 0 ? '+' : x < 0 ? '−' : ''}${fmt(Math.abs(x), d)}`;
const sklon = (n: number, a: string, b: string, c: string) => (n === 1 ? a : n > 1 && n < 5 ? b : c);

// ---------- farby ----------
const JANTAR: Farba = [1, 0.74, 0.28], MODRA: Farba = [0.24, 0.84, 1], KORAL: Farba = [1, 0.34, 0.41], ZELENA: Farba = [0.36, 0.92, 0.55], LAD: Farba = [0.62, 0.86, 1], TMAVA: Farba = [0.36, 0.48, 0.72], BIELA: Farba = [1, 1, 1], ORANZ: Farba = [1, 0.5, 0.18];
const TLM = '#a9b9d4', SVETLA = '#eef3fb';

type Bod = { f: Farba; a: number; v: number; h: number; z: number };
type BodFn = (i: number, p: number, o: Bod) => void;
const velkost = (ob: number) => Math.min(8.5, Math.max(1.6, 1.6 + 1.75 * Math.log10(Math.max(1, ob / 350))));
const ziara = (ob: number) => 34 + 30 * Math.log10(Math.max(1.2, ob / 180));

function napln(P: Platno, obce: Obec[], fn: BodFn, p: number, z?: { fn: BodFn; p: number; q: number }) {
  const o: Bod = { f: TMAVA, a: 0.4, v: 2, h: 0, z: 0 }, s: Bod = { ...o };
  for (let i = 0; i < obce.length; i++) {
    const ob = obce[i].ob, zac = (b: Bod) => { b.f = TMAVA; b.a = 0.42; b.v = velkost(ob); b.h = 0; b.z = 0; };
    zac(o); fn(i, p, o);
    if (z && z.q < 1) { zac(s); z.fn(i, z.p, s); const q = z.q; o.f = mix(s.f, o.f, q); o.a = s.a + (o.a - s.a) * q; o.v = s.v + (o.v - s.v) * q; o.h = s.h + (o.h - s.h) * q; o.z = s.z + (o.z - s.z) * q; }
    P.farba.set([o.f[0], o.f[1], o.f[2], o.a], 4 * i); P.tvar.set([o.v, o.h, o.z], 3 * i);
  }
}

// ---------- rozloženie ----------
/** Miesto pre nadpis, mapu a závery na šírku (16 : 9) a na výšku (mobil, sociálne siete). */
function miesta(P: Platno) {
  const { W, H, U, vysoke } = P, L = (vysoke ? 52 : 68) * U;
  return vysoke
    ? { L, sirka: W - 2 * L, hore: H * 0.075, mapa: { x: L * 0.5, y: H * 0.4, w: W - L, h: H * 0.34 } as Ram, mapaZ: { x: L * 0.5, y: H * 0.27, w: W - L, h: H * 0.3 } as Ram, zaverY: H * 0.63, zaverS: W - 2 * L, tit: H * 0.93 }
    : { L, sirka: W * 0.5, hore: 84 * U, mapa: { x: W * 0.17, y: H * 0.17, w: W * 0.8, h: H * 0.72 } as Ram, mapaZ: { x: W * 0.41, y: H * 0.17, w: W * 0.57, h: H * 0.7 } as Ram, zaverY: H * 0.37, zaverS: W * 0.36, tit: H * 0.945 };
}
function titulok(P: Platno, vety: Veta[], t: number) {
  const v = [...vety].reverse().find((x) => t >= x.od); if (!v) return;
  const dl = 1.6 + v.text.length * 0.068, a = Math.min(nabeh(t, v.od, v.od + 0.3), 1 - nabeh(t, v.od + dl, v.od + dl + 0.4)); if (a < 0.02) return;
  const M = miesta(P), px = (P.vysoke ? 35 : 29) * P.U, sirka = P.vysoke ? P.W - 2 * M.L : P.W * 0.66, r = P.riadky(v.text, px, sirka, 600), g = P.g, h = r.length * px * 1.25, w = Math.max(...r.map((x) => g.measureText(x).width));
  const y = M.tit - h + px * 0.9; g.globalAlpha = a * 0.78; g.fillStyle = '#060a15'; g.beginPath(); g.roundRect((P.W - w) / 2 - 20 * P.U, y - px * 1.15, w + 40 * P.U, h + px * 0.55, 14 * P.U); g.fill(); g.globalAlpha = a;
  r.forEach((x, i) => P.text(x, P.W / 2, y + i * px * 1.25, px, { kam: 'center', vaha: 600 })); g.globalAlpha = 1;
}
function znacka(P: Platno, zdroj: string, a = 1) {
  const { g, U, W } = P, M = miesta(P), px = (P.vysoke ? 25 : 23) * U, y = P.vysoke ? P.H * 0.048 : M.hore - 34 * U; g.globalAlpha = a; P.font(px, 700);
  const s = ['mesto', 'v', 'číslach.sk'], w = s.map((x) => g.measureText(x).width); let x = P.vysoke ? M.L : W - M.L - w[0] - w[1] - w[2];
  s.forEach((q, i) => { P.text(q, x, y, px, { vaha: 700, farba: i === 1 ? '#ff3b4e' : SVETLA }); x += w[i]; });
  if (zdroj && !P.vysoke) P.text(`Zdroj: ${zdroj}`, W - M.L, y + 31 * U, 17 * U, { kam: 'right', vaha: 500, farba: '#8297ba' });
  if (zdroj && P.vysoke) P.text(`Zdroj: ${zdroj}`, M.L, P.H - 26 * U, 19 * U, { vaha: 500, farba: '#8297ba', sirka: W - 2 * M.L });
  g.globalAlpha = 1;
}
const jemne = (z: Zaber, t: number, sila = 0.05): Zaber => ({ ...z, azimut: z.azimut + sila * Math.sin(t * 0.22), naklon: z.naklon + sila * 0.4 * Math.sin(t * 0.17 + 1) });

// ---------- príbehy o Slovensku ----------
type Znacka = { i: number; od: number; sub: string; f: Farba; do?: number };
type Pribeh = { bod: BodFn; cislo: (p: number) => [string, string]; bok?: (p: number) => [string, string, Farba][]; znacky?: Znacka[]; zaver: [string, string][]; top?: { i: number; sub: string }[]; topF?: Farba; farba: Farba; prebeh?: (q: number) => number; /** kam sa mapa vráti v závere, aby nezostala prázdna */ spat?: number };

function mapovyFilm(P: Platno, obce: Obec[], F: Film, S: Pribeh): Premietanie {
  const TI = 4.4, TZ = F.trv - 7, vety = F.vety.map(([od, , text]) => ({ od, text }));
  return { trv: F.trv, vety, snimka(t) {
    const M = miesta(P), { U, g } = P, q = orez((t - TI) / (TZ - TI)), p = S.prebeh ? S.prebeh(q) : q, kz = nabeh(t, TZ - 0.2, TZ + 1.6), ku = nabeh(t, 1.2, TI + 0.8);
    P.pozadie(); P.jas = 0.75 + 0.25 * ku; napln(P, obce, S.bod, S.spat == null ? p : p + (S.spat - p) * nabeh(t, TZ, TZ + 2.4));
    const z0 = P.zaber(SLOVENSKO, { ...M.mapa, x: M.mapa.x - M.mapa.w * 0.14, w: M.mapa.w * 1.28, y: P.H * (P.vysoke ? 0.42 : 0.4) }, 0.46, -0.34), z1 = P.zaber(SLOVENSKO, M.mapa, 0.94), z2 = P.zaber(SLOVENSKO, M.mapaZ, 0.86, 0.12);
    P.mapa(jemne(P.medzi(P.medzi(z0, z1, ku), z2, kz), t));
    if (!P.vysoke) P.zavoj(1 - 0.5 * kz);
    // úvod: otázka
    const au = Math.min(nabeh(t, 0.1, 0.8), 1 - nabeh(t, TI - 0.7, TI)), am = Math.min(nabeh(t, TI - 0.1, TI + 0.6), 1 - nabeh(t, TZ - 0.4, TZ + 0.2)), az = nabeh(t, TZ + 0.5, TZ + 1.2);
    if (au > 0.01) {
      g.globalAlpha = au; const y = P.vysoke ? P.H * 0.13 : P.H * 0.17, px = (P.vysoke ? 84 : 88) * U, dy = (1 - von((t - 0.1) / 0.9)) * 26 * U;
      P.text(F.tema, M.L, y - 8 * U + dy, 30 * U, { vaha: 600, farba: css(S.farba) });
      P.odsek(F.nazov, M.L, y + px * 0.98 + dy, px, { vaha: 700, sirka: P.vysoke ? P.W - 2 * M.L : P.W * 0.6, vyska: 1.03 }); g.globalAlpha = 1;
    }
    const popisy: Parameters<Platno['popisy']>[0] = [];
    if (am > 0.01) {
      const [c, pod] = S.cislo(p); g.globalAlpha = am;
      const y0 = P.vysoke ? P.H * 0.1 : M.hore, px = (P.vysoke ? 168 : 158) * U; P.text(F.nazov, M.L, y0, (P.vysoke ? 38 : 32) * U, { vaha: 600, farba: SVETLA, sirka: P.vysoke ? M.sirka : P.W * 0.48 });
      P.text(c, M.L - 5 * U, y0 + px * 0.95, px, { vaha: 700, pismo: CISLA, farba: css(mix(S.farba, BIELA, 0.12)), sirka: M.sirka });
      const vy = P.odsek(pod, M.L, y0 + px * 0.95 + 46 * U, (P.vysoke ? 33 : 28) * U, { vaha: 500, farba: '#c9d6ec', sirka: P.vysoke ? M.sirka : P.W * 0.36, vyska: 1.2 });
      (S.bok?.(p) ?? []).forEach(([a, b, f], i) => { const y = y0 + px * 0.95 + 62 * U + vy + i * 46 * U; const w = P.text(a, M.L, y, 38 * U, { vaha: 700, pismo: CISLA, farba: css(f) }); P.text(b, M.L + w + 14 * U, y, 26 * U, { vaha: 500, farba: TLM }); });
      g.globalAlpha = 1;
      for (const z of [...(S.znacky ?? [])].reverse()) if (p >= z.od) popisy.push({ i: z.i, n: obce[z.i].n, sub: z.sub, a: am * Math.min(nabeh(p, z.od, z.od + 0.025), 1 - nabeh(p, (z.do ?? 2) - 0.03, z.do ?? 2)), f: z.f });
    }
    if (az > 0.01) {
      (S.top ?? []).forEach((z, k) => popisy.push({ i: z.i, n: obce[z.i].n, sub: z.sub, a: nabeh(t, TZ + 1 + k * 0.3, TZ + 1.5 + k * 0.3), f: S.topF ?? S.farba }));
      const dve = P.vysoke, y0 = M.zaverY, px = (P.vysoke ? 74 : 78) * U; g.globalAlpha = az;
      P.odsek(F.nazov, M.L, P.vysoke ? P.H * 0.1 : M.hore + 40 * U, (P.vysoke ? 56 : 50) * U, { vaha: 700, sirka: P.vysoke ? P.W - 2 * M.L : P.W * 0.4, vyska: 1.06 }); g.globalAlpha = 1;
      S.zaver.forEach(([a, b], k) => { const q2 = nabeh(t, TZ + 0.9 + k * 0.45, TZ + 1.5 + k * 0.45), y = y0 + k * (dve ? 118 : 158) * U + (1 - q2) * 18 * U; g.globalAlpha = q2; P.text(a, M.L, y, px, { vaha: 700, pismo: CISLA, farba: css(mix(S.farba, BIELA, 0.12)), sirka: M.zaverS }); P.odsek(b, M.L, y + 36 * U, 27 * U, { vaha: 500, farba: '#c9d6ec', sirka: M.zaverS, vyska: 1.15 }); g.globalAlpha = 1; });
    }
    const zakaz: Ram[] = P.vysoke ? [{ x: 0, y: 0, w: P.W, h: P.H * (am > 0.01 ? 0.33 : 0.18) }, { x: 0, y: M.zaverY - 80 * U, w: P.W, h: P.H }] : am > 0.01 ? [{ x: 0, y: 0, w: P.W * 0.38, h: P.H * 0.36 }, { x: P.W * 0.66, y: 0, w: P.W, h: 90 * U }, { x: 0, y: P.H * 0.88, w: P.W, h: P.H }] : [{ x: 0, y: 0, w: P.W * 0.41, h: P.H }, { x: P.W * 0.66, y: 0, w: P.W, h: 90 * U }, { x: 0, y: P.H * 0.88, w: P.W, h: P.H }];
    P.popisy(popisy, zakaz.map((r) => (P.vysoke && r.y > 0 && am > 0.01 ? { ...r, y: P.H * 0.86 } : r)));
    znacka(P, t > TZ ? `${F.zdroj} · Hlas: umelá inteligencia` : F.zdroj, nabeh(t, 0.4, 1)); titulok(P, vety, t);
  } };
}

/** Hladina stúpa od min po max; obec svieti, kým jej hodnota nie je pod hladinou (alebo naopak). */
function hladina(obce: Obec[], h: (number | null)[], o: { od: number; po: number; prah: number; f1: Farba; f2: Farba; nad: string; jedn: string; des?: number; mocnina?: number; zaver: [string, string][]; sub: (v: number) => string; farba?: Farba; minOb?: number; stlp?: number; top?: number }): Pribeh {
  const { od, po } = o, hl = (p: number) => od + (po - od) * p ** (o.mocnina ?? 1), roz = po - od;
  const top = obce.map((_, i) => i).filter((i) => h[i] != null && obce[i].ob >= (o.minOb ?? 0)).sort((a, b) => h[b]! - h[a]!).slice(0, o.top ?? 4);
  return {
    farba: o.farba ?? o.f2, topF: o.f2, spat: 0.3, prebeh: (q) => nabeh(q, 0, 1) * 0.35 + q * 0.65,
    bod(i, p, b) {
      const v = h[i]; if (v == null) { b.a = 0.12; return; }
      const nad = nabeh(v, hl(p) - roz * 0.012, hl(p) + roz * 0.004), f = mix(o.f1, o.f2, orez((v - od) / (o.prah - od)));
      b.f = mix(TMAVA, f, nad); b.a = 0.22 + 0.78 * nad; b.h = nad * orez((v - od) / roz) ** 1.4 * (o.stlp ?? 0.34); b.z = nad * ziara(obce[i].ob) * 0.8; b.v = velkost(obce[i].ob) * (0.75 + 0.35 * nad);
    },
    cislo: (p) => [`${fmt(hl(p), o.des ?? 0)}${o.jedn}`, o.nad],
    bok: (p) => { const x = hl(p); let n = 0; for (const v of h) if (v != null && v >= x - 1e-9) n++; return [[fmt(n), sklon(n, 'obec', 'obce', 'obcí'), o.f2]]; },
    top: top.map((i) => ({ i, sub: o.sub(h[i]!) })), zaver: o.zaver,
  };
}
/** Stĺpy vyrastú vlnou zo západu na východ. */
function vlna(obce: Obec[], h: (number | null)[], o: { max: number; f1: Farba; f2: Farba; mocnina?: number; pocitaj: (v: number) => boolean; pod: string; sub: (v: number) => string; zaver: [string, string][]; vyska?: number; top?: number; skryNulu?: boolean }): Pribeh {
  const x = obce.map((b) => (b.lo - 16.8) / 5.8), top = obce.map((_, i) => i).filter((i) => h[i] != null).sort((a, b) => h[b]! - h[a]!).slice(0, o.top ?? 5);
  return {
    farba: o.f2,
    bod(i, p, b) {
      const v = h[i]; if (v == null) { b.a = 0.15; return; }
      const q = von((p * 1.18 - x[i]) / 0.16), s = orez(v / o.max) ** (o.mocnina ?? 1); if (o.skryNulu && !v) { b.a = 0.2; return; }
      b.f = mix(TMAVA, mix(o.f1, o.f2, s), q); b.a = 0.25 + 0.7 * q * (0.35 + 0.65 * s); b.h = q * s * (o.vyska ?? 0.4); b.z = q * s * ziara(obce[i].ob); b.v = velkost(obce[i].ob) * 0.9;
    },
    cislo: (p) => { let n = 0; for (let i = 0; i < h.length; i++) if (h[i] != null && x[i] <= p * 1.18 - 0.04 && o.pocitaj(h[i]!)) n++; return [fmt(n), o.pod]; },
    top: top.map((i) => ({ i, sub: o.sub(h[i]!) })), zaver: o.zaver,
  };
}
/** Farby sa menia rok po roku podľa hodnôt radu. */
const roka = (p: number, n: number) => { const x = orez(p, 0, 0.9999) * (n - 1), k = Math.floor(x); return { k, q: nabeh(x - k, 0.25, 0.9), x }; };

const PRIBEHY: Record<string, (obce: Obec[]) => Promise<Pribeh>> = {
  async vznik(obce) {
    const h = (await oblast('uzemie')).zmienka, uz = [[0, 826], [0.07, 1000], [0.17, 1150], [0.36, 1250], [0.6, 1350], [0.78, 1500], [0.92, 1750], [1, 1990]];
    const rok = (p: number) => { for (let k = 1; k < uz.length; k++) if (p <= uz[k][0]) return uz[k - 1][1] + ((uz[k][1] - uz[k - 1][1]) * (p - uz[k - 1][0])) / (uz[k][0] - uz[k - 1][0]); return 1990; };
    const kedy = (r: number) => { for (let k = 1; k < uz.length; k++) if (r <= uz[k][1]) return uz[k - 1][0] + ((uz[k][0] - uz[k - 1][0]) * (r - uz[k - 1][1])) / (uz[k][1] - uz[k - 1][1]); return 1; };
    const zaz = h.map((r) => (r == null ? 9 : kedy(r))), roky = h.filter((r): r is number => r != null), st = (a: number) => roky.filter((r) => r > a && r <= a + 100).length;
    const i = (n: string) => obce.findIndex((o) => o.n === n && o.mesto), zoz = ['Nitra', 'Bratislava', 'Trnava', 'Košice', 'Bardejov', 'Banská Bystrica', 'Kežmarok', 'Svit'].map(i).filter((k) => k >= 0 && h[k] != null).sort((a, b) => h[a]! - h[b]!);
    const naj = zoz[0], svit = zoz[zoz.length - 1];
    return {
      farba: JANTAR,
      bod(k, p, b) { const q = nabeh(p, zaz[k], zaz[k] + 0.012), bl = q * (1 - nabeh(p, zaz[k], zaz[k] + 0.07)); b.f = mix(mix(TMAVA, JANTAR, q), BIELA, bl * 0.7); b.a = 0.1 + 0.9 * q; b.v = velkost(obce[k].ob) * (0.7 + 0.3 * q + bl * 1.3); b.z = q * ziara(obce[k].ob) * (1 + bl); },
      cislo: (p) => [String(Math.round(rok(p))), 'rok prvej písomnej zmienky'],
      bok: (p) => { const n = roky.filter((r) => r <= rok(p)).length; return [[fmt(n), sklon(n, 'obec už svieti', 'obce už svietia', 'obcí už svieti'), JANTAR]]; },
      znacky: zoz.map((k, j) => ({ i: k, od: zaz[k], sub: String(h[k]), f: JANTAR, do: j < zoz.length - 1 ? zaz[k] + 0.3 : 2 })),
      top: [naj, i('Bratislava'), svit].map((k) => ({ i: k, sub: String(h[k]) })),
      zaver: [[String(h[naj]), `${obce[naj].n}, najstaršia písomná zmienka`], [fmt(st(1200)), 'obcí sa prvý raz spomína v 13. storočí'], [fmt(st(1300)), 'obcí pribudlo v listinách v 14. storočí']],
    };
  },
  async polovica(obce) {
    const por = obce.map((_, i) => i).sort((a, b) => obce[b].ob - obce[a].ob), spolu = obce.reduce((a, o) => a + o.ob, 0), kum: number[] = []; let s = 0; for (const i of por) kum.push((s += obce[i].ob) / spolu);
    const N = kum.findIndex((x) => x >= 0.4995) + 1, miesto = new Int32Array(obce.length); por.forEach((i, k) => { miesto[i] = k; });
    const kolko = (p: number) => Math.min(N, Math.max(1, Math.round(N ** (0.12 + 0.88 * orez(p / 0.74))) - (p < 0.02 ? 1 : 0)));
    return {
      farba: JANTAR,
      bod(i, p, b) { const k = miesto[i], n = N ** (0.12 + 0.88 * orez(p / 0.74)), q = k < N ? nabeh(n, k, k + 1 + k * 0.05) : 0, d = k >= N ? nabeh(p, 0.78 + 0.16 * (k / obce.length), 0.86 + 0.16 * (k / obce.length)) : 0;
        if (k < N) { b.f = mix(TMAVA, JANTAR, q); b.a = 0.2 + 0.8 * q; b.h = q * orez(obce[i].ob / 240000) ** 0.6 * 0.36; b.z = q * ziara(obce[i].ob) * 1.2; b.v *= 0.9 + 0.5 * q; } else { b.f = mix(TMAVA, MODRA, d); b.a = 0.2 + 0.55 * d; b.z = d * 26; } },
      cislo: (p) => [`${fmt(kum[kolko(p) - 1] * 100, p > 0.72 ? 0 : 1)} %`, 'obyvateľov Slovenska'],
      bok: (p) => [[fmt(kolko(p)), sklon(kolko(p), 'najväčšia obec', 'najväčšie obce', 'najväčších obcí'), JANTAR], ...(p > 0.8 ? [[fmt(obce.length - N), 'obcí má druhú polovicu', MODRA] as [string, string, Farba]] : [])],
      znacky: por.slice(0, 5).map((i, k) => ({ i, od: 0.02 + k * 0.07, sub: fmt(obce[i].ob), f: JANTAR, do: 0.75 })),
      zaver: [[fmt(N), 'najväčších obcí má spolu polovicu obyvateľov'], [fmt(obce.length - N), 'ostatných obcí má druhú polovicu'], [fmt(spolu), 'ľudí s trvalým pobytom na Slovensku']],
      top: por.slice(0, 4).map((i) => ({ i, sub: fmt(obce[i].ob) })),
    };
  },
  async rast(obce) {
    const r = await rad('obyv'), z = r.roky.indexOf('2015'), roky = r.roky.slice(z), H = r.h.map((a) => a.slice(z)), zm = (i: number, k: number) => { const a = H[i]?.[0], b = H[i]?.[k]; return a && b != null ? b / a - 1 : null; };
    const n = roky.length, pocet = (k: number) => { let a = 0, b = 0; for (let i = 0; i < H.length; i++) { const v = zm(i, k); if (v == null) continue; if (v > 0) a++; else if (v < 0) b++; } return [a, b]; }, P2 = roky.map((_, k) => pocet(k));
    const top = obce.map((_, i) => i).filter((i) => zm(i, n - 1) != null).sort((a, b) => zm(b, n - 1)! - zm(a, n - 1)!).slice(0, 4);
    return {
      farba: MODRA,
      bod(i, p, b) { const { k, q } = roka(p, n), a = zm(i, k), c = zm(i, k + 1); if (a == null || c == null) return; const v = a + (c - a) * q, s = orez(Math.abs(v) / 0.16) ** 0.6; b.f = mix([0.55, 0.62, 0.78], v >= 0 ? MODRA : KORAL, orez(s * 1.5)); b.a = 0.3 + 0.7 * s; b.h = v > 0.03 ? orez(v / 2.4) ** 0.75 * 0.62 : 0; b.z = s * ziara(obce[i].ob) * 1.1; b.v *= 0.8 + 0.5 * s; },
      cislo: (p) => [roky[Math.round(roka(p, n).x)], 'v porovnaní s rokom 2015'],
      bok: (p) => { const k = Math.round(roka(p, n).x); return k ? [[fmt(P2[k][0]), 'obcí má viac ľudí', MODRA], [fmt(P2[k][1]), 'obcí má menej ľudí', KORAL]] : []; },
      znacky: top.slice(0, 2).map((i, k) => ({ i, od: 0.45 + k * 0.12, sub: `+${fmt(zm(i, n - 1)! * 100)} %`, f: MODRA })).map((x) => ({ ...x, od: 0.9 })),
      top: top.map((i) => ({ i, sub: `+${fmt(zm(i, n - 1)! * 100)} %` })),
      zaver: [[fmt(P2[n - 1][0]), 'obcí má viac ľudí ako pred desiatimi rokmi'], [fmt(P2[n - 1][1]), 'obcí má menej ľudí'], [`${zn(zm(top[0], n - 1)! * 100)} %`, `${obce[top[0]].n}, najrýchlejší rast`]],
    };
  },
  async vyska(obce) {
    const h = (await oblast('uzemie')).vys, por = obce.map((_, i) => i).filter((i) => h[i] != null).sort((a, b) => h[a]! - h[b]!), min = h[por[0]]!, max = h[por[por.length - 1]]!, hl = (p: number) => min + (max - min) * p ** 1.7, kedy = (v: number) => ((v - min) / (max - min)) ** (1 / 1.7);
    const i = (n: string) => obce.findIndex((o) => o.n === n && o.mesto), zoz = [por[0], ...['Bratislava', 'Košice', 'Žilina', 'Poprad'].map(i), por[por.length - 1]];
    return {
      farba: ZELENA,
      bod(k, p, b) { const v = h[k]; if (v == null) return; const x = hl(p), q = nabeh(x, v - 1, v + 9), cerst = q * (1 - nabeh(x, v, v + 60 + v * 0.2)), f = v < 350 ? mix(ZELENA, JANTAR, orez((v - min) / 256)) : mix(JANTAR, LAD, orez((v - 350) / 450)); b.f = mix(mix(TMAVA, f, q), BIELA, cerst * 0.6); b.a = 0.14 + 0.7 * q + 0.16 * cerst; b.v *= 0.75 + 0.25 * q + cerst * 0.8; b.z = q * ziara(obce[k].ob) * (0.55 + cerst); },
      cislo: (p) => [`${fmt(hl(p))} m`, 'nad morom'],
      bok: (p) => { const x = hl(p); let n = 0; for (const v of h) if (v != null && v <= x) n++; return [[fmt(n), sklon(n, 'obec leží', 'obce ležia', 'obcí leží') + ' do tejto výšky', JANTAR]]; },
      znacky: zoz.map((k, j) => ({ i: k, od: Math.min(0.985, kedy(h[k]!)), sub: `${fmt(h[k]!)} m`, f: j < 2 ? ZELENA : j > 3 ? LAD : JANTAR, do: j < zoz.length - 1 ? kedy(h[k]!) + 0.42 : 2 })),
      top: [...por.slice(-3).reverse(), por[0]].map((k) => ({ i: k, sub: `${fmt(h[k]!)} m` })), topF: LAD,
      zaver: [[`${fmt(max)} m`, `${obce[por[por.length - 1]].n}, najvyššie položená obec`], [`${fmt(min)} m`, `${obce[por[0]].n}, najnižšie položená obec`], [`${fmt(h[por[por.length >> 1]]!)} m`, 'v tejto výške alebo nižšie leží polovica obcí']],
    };
  },
  async horucavy(obce) {
    const h = (await oblast('klima')).trop, s = h.filter((x): x is number => x != null).sort((a, b) => a - b), max = s[s.length - 1], i = h.indexOf(max);
    return hladina(obce, h, { od: 0, po: max, prah: max, f1: [0.4, 0.66, 1], f2: ORANZ, farba: ORANZ, nad: 'aspoň toľko tropických dní za rok má ešte', jedn: '', sub: (v) => `${fmt(v)} dní`, zaver: [[`${fmt(max)} dní`, `${obce[i].n}, najviac na Slovensku`], [`${fmt(s[s.length >> 1])} dní`, 'má obec uprostred rebríčka'], [fmt(s.filter((x) => x < 5).length), 'obcí má menej ako päť tropických dní']], top: 3 });
  },
  async mraz(obce) {
    const h = (await oblast('klima')).mraz, s = h.filter((x): x is number => x != null).sort((a, b) => a - b), max = s[s.length - 1], i = h.indexOf(max), j = h.indexOf(s[0]);
    return hladina(obce, h, { od: s[0], po: max, prah: max, f1: [0.42, 0.52, 0.9], f2: LAD, nad: 'aspoň toľko dní s mrazom za rok má ešte', jedn: '', sub: (v) => `${fmt(v)} dní`, zaver: [[`${fmt(max)} dní`, `${obce[i].n}, najviac na Slovensku`], [`${fmt(s[0])} dní`, `${obce[j].n}, najmenej`], [fmt(s.filter((x) => x >= 120).length), 'obcí má mráz aspoň štyri mesiace v roku']], top: 4 });
  },
  async lesy(obce) {
    const h = (await oblast('uzemie')).les, a = h.filter((x): x is number => x != null), i = h.indexOf(Math.max(...a));
    return vlna(obce, h, { max: 100, f1: [0.2, 0.42, 0.42], f2: ZELENA, mocnina: 1.5, vyska: 0.3, pocitaj: (v) => v > 50, pod: 'obcí má les na viac ako polovici územia', sub: (v) => `${fmt(v)} %`, top: 4, zaver: [[fmt(a.filter((x) => x > 50).length), 'obcí má les na viac ako polovici územia'], [`${fmt(h[i]!, 1)} %`, `${obce[i].n}, najviac lesa`], [fmt(a.filter((x) => x < 1).length), 'obcí nemá takmer žiadny les']] });
  },
  async vlaky(obce) {
    const h = (await oblast('vybavenost')).vlaky, i = h.indexOf(Math.max(...h.map((x) => x ?? 0))), s = h.filter((x) => (x ?? 0) > 0).length;
    return vlna(obce, h, { max: h[i]!, f1: [0.3, 0.6, 1], f2: MODRA, mocnina: 0.72, vyska: 0.55, skryNulu: true, pocitaj: (v) => v > 0, pod: 'obcí má zastávku, kde stojí vlak', sub: (v) => `${fmt(v)} vlakov`, top: 5, zaver: [[fmt(s), `z ${fmt(obce.length)} obcí má vlakovú zastávku`], [fmt(h[i]!), `vlakov denne zastaví v meste ${obce[i].n}`], [fmt(h.filter((x) => (x ?? 0) >= 100).length), 'obcí má aspoň sto vlakov denne']] });
  },
  async cyklotrasy(obce) {
    const h = (await oblast('vybavenost')).cyklo, por = obce.map((_, i) => i).sort((a, b) => (h[b] ?? 0) - (h[a] ?? 0));
    return vlna(obce, h, { max: 330, f1: [0.35, 0.55, 0.4], f2: [0.75, 0.95, 0.35], mocnina: 0.6, vyska: 0.5, skryNulu: true, pocitaj: (v) => v > 0, pod: 'obcami vedie cyklotrasa', sub: (v) => `${fmt(v)} km`, top: 5, zaver: [[`${fmt(h[por[0]]!)} km`, `${obce[por[0]].n}, najviac na Slovensku`], [`${fmt(h[por[1]]!)} km`, obce[por[1]].n], [fmt(h.filter((x) => (x ?? 0) > 0).length), `z ${fmt(obce.length)} obcí má na svojom území cyklotrasu`]] });
  },
  async triedenie(obce) {
    const r = await rad('tri'), n = r.roky.length, poc = r.roky.map((_, k) => r.h.filter((a) => a?.[k] != null && a[k]! >= 50).length);
    return {
      farba: ZELENA,
      bod(i, p, b) { const { k, q } = roka(p, n), a = r.h[i]?.[k], c = r.h[i]?.[k + 1]; if (a == null || c == null) { b.a = 0.15; return; } const v = a + (c - a) * q, s = nabeh(v, 44, 54); b.f = mix([0.62, 0.42, 0.34], ZELENA, s); b.a = 0.3 + 0.6 * s; b.h = s * orez((v - 40) / 60) * 0.16; b.z = s * ziara(obce[i].ob) * 0.8; b.v *= 0.8 + 0.3 * s; },
      cislo: (p) => [r.roky[Math.round(roka(p, n).x)], 'obce, ktoré vytriedia aspoň polovicu odpadu'],
      bok: (p) => [[fmt(poc[Math.round(roka(p, n).x)]), 'obcí triedi aspoň polovicu', ZELENA]],
      zaver: [[fmt(poc[n - 1]), `obcí vytriedilo v roku ${r.roky[n - 1]} aspoň polovicu odpadu`], [fmt(poc[0]), `ich bolo v roku ${r.roky[0]}`], [`${zn(poc[n - 1] - poc[0])}`, `obcí za ${n - 1} ${sklon(n - 1, 'rok', 'roky', 'rokov')}`]],
    };
  },
  async vek(obce) {
    const h = (await oblast('obyvatelia')).vek, s = h.filter((x): x is number => x != null).sort((a, b) => a - b), max = s[s.length - 1], i = h.indexOf(max);
    return hladina(obce, h, { od: 34, po: max, prah: 52, f1: JANTAR, f2: [0.78, 0.56, 1], des: 1, nad: 'rokov, taký alebo vyšší priemerný vek má', jedn: '', sub: (v) => `${fmt(v, 1)} roka`, top: 4, zaver: [[`${fmt(max, 1)} roka`, `${obce[i].n}, najvyšší priemerný vek`], [`${fmt(s[s.length >> 1], 1)} roka`, 'má obec uprostred rebríčka'], [fmt(s.filter((x) => x >= 50).length), 'obcí má priemerný vek aspoň 50 rokov']] });
  },
  async narodeni(obce) {
    const [a, b2] = await Promise.all([rad('nar'), rad('zom')]), n = a.roky.length, d = (i: number, k: number) => { const x = a.h[i]?.[k], y = b2.h[i]?.[k]; return x == null || y == null ? null : x - y; };
    // každá obec má kĺzavý priemer troch rokov, aby malé dediny neblikali; počty na obrazovke sú za jednotlivé roky
    const hl = (i: number, k: number) => { let s = 0, m = 0; for (let j = Math.max(0, k - 1); j <= Math.min(n - 1, k + 1); j++) { const v = d(i, j); if (v != null) { s += v; m++; } } return m ? s / m : null; };
    const vyh = obce.map((_, i) => a.roky.map((_, k) => hl(i, k))), poc = a.roky.map((_, k) => { let x = 0, y = 0; for (let i = 0; i < obce.length; i++) { const v = d(i, k); if (v == null) continue; if (v > 0) x++; else if (v < 0) y++; } return [x, y]; });
    const najh = poc.reduce((m, x, k) => (x[1] > poc[m][1] ? k : m), 0);
    return {
      farba: MODRA,
      bod(i, p, b) { const { k, q } = roka(p, n), u = vyh[i][k], c = vyh[i][k + 1]; if (u == null || c == null) return; const v = u + (c - u) * q, s = orez(Math.abs(v) / 12) ** 0.6; b.f = mix([0.55, 0.62, 0.78], v >= 0 ? MODRA : KORAL, orez(s * 1.6)); b.a = 0.3 + 0.65 * s; b.z = s * ziara(obce[i].ob); b.v *= 0.85 + 0.4 * s; },
      cislo: (p) => [a.roky[Math.round(roka(p, n).x)], 'narodení a zomretí v obciach'],
      bok: (p) => { const k = Math.round(roka(p, n).x); return [[fmt(poc[k][0]), 'obcí s väčším počtom narodených', MODRA], [fmt(poc[k][1]), 'obcí s väčším počtom zomretých', KORAL]]; },
      zaver: [[fmt(poc[n - 1][0]), `obcí malo v roku ${a.roky[n - 1]} viac narodených ako zomretých`], [fmt(poc[0][0]), `ich bolo v roku ${a.roky[0]}`], [fmt(poc[najh][1]), `obcí s prevahou zomretých v roku ${a.roky[najh]}, najviac za desať rokov`]],
    };
  },
  async volby(obce) {
    const h = (await oblast('volby')).uc, s = h.filter((x): x is number => x != null).sort((a, b) => a - b), velke = obce.map((_, i) => i).filter((i) => obce[i].ob >= 20000 && h[i] != null), pr = velke.reduce((a, i) => a + h[i]!, 0) / velke.length, male = obce.map((_, i) => i).filter((i) => obce[i].ob < 200 && h[i] != null), pm = male.reduce((a, i) => a + h[i]!, 0) / male.length;
    return hladina(obce, h, { od: 30, po: 90, prah: 90, f1: [0.4, 0.55, 1], f2: JANTAR, nad: 'účasť aspoň takú vysokú mala', jedn: ' %', sub: (v) => `${fmt(v, 1)} %`, minOb: 100, top: 4, zaver: [[`${fmt(s[s.length >> 1], 1)} %`, 'bola účasť v obci uprostred rebríčka'], [`${fmt(pm, 1)} %`, 'priemer obcí do 200 obyvateľov'], [`${fmt(pr, 1)} %`, 'priemer miest nad 20-tisíc obyvateľov']] });
  },
};

/** Preteky miest: pásy podľa počtu obyvateľov rok po roku. */
async function preteky(P: Platno, obce: Obec[], F: Film): Promise<Premietanie> {
  const r = await rad('obyv'), n = r.roky.length, N = 10, zaber = obce.map((_, i) => i).filter((i) => obce[i].ob > 30000), TI = 4.4, TZ = F.trv - 5, vety = F.vety.map(([od, , text]) => ({ od, text }));
  const hod = (i: number, x: number) => { const k = Math.min(n - 2, Math.floor(x)), a = r.h[i]?.[k] ?? 0, b = r.h[i]?.[k + 1] ?? a; return a + (b - a) * (x - k); };
  const FA: Farba[] = [KORAL, MODRA, JANTAR, ZELENA, [0.78, 0.56, 1], ORANZ, [1, 0.55, 0.8], [0.75, 0.95, 0.35], LAD, [0.95, 0.85, 0.55], [0.6, 0.75, 0.95]], poradie0 = [...zaber].sort((a, b) => hod(b, 0) - hod(a, 0)), farba = new Map(poradie0.map((i, k) => [i, FA[k % FA.length]]));
  // poradie v každom roku; medzi rokmi sa pásy posúvajú plynulo
  const miesto = r.roky.map((_, k) => new Map([...zaber].sort((a, b) => (r.h[b]?.[k] ?? 0) - (r.h[a]?.[k] ?? 0)).map((i, j) => [i, j])));
  return { trv: F.trv, vety, snimka(t) {
    const M = miesta(P), { g, U, W, H } = P, x = orez((t - TI) / (TZ - TI), 0, 0.99999) * (n - 1), k = Math.min(n - 2, Math.floor(x)), q = nabeh(x - k, 0.1, 0.9), au = Math.min(nabeh(t, 0.1, 0.8), 1 - nabeh(t, TI - 0.7, TI)), am = nabeh(t, TI - 0.2, TI + 0.7);
    P.pozadie(); P.jas = 0.7;
    napln(P, obce, (i, _p, b) => { const f = farba.get(i); b.a = 0.18; if (f) { b.f = f; b.a = 1; b.v = 8; b.h = orez(hod(i, x) / 480000) ** 0.6 * 0.4; b.z = ziara(obce[i].ob) * 1.2; } }, 0);
    const z0 = P.zaber(SLOVENSKO, { ...M.mapa, y: H * (P.vysoke ? 0.42 : 0.38) }, 0.5, -0.3), z1 = P.zaber(SLOVENSKO, P.vysoke ? { x: M.L * 0.6, y: H * 0.07, w: W * 0.56, h: H * 0.2 } : { x: W * 0.52, y: H * 0.36, w: W * 0.46, h: H * 0.5 }, 0.9, 0.1);
    P.mapa(jemne(P.medzi(z0, z1, nabeh(t, 1.4, TI + 0.6)), t), 1 - 0.45 * am);
    if (au > 0.01) { g.globalAlpha = au; const y = P.vysoke ? H * 0.13 : H * 0.17, px = (P.vysoke ? 84 : 88) * U; P.text(F.tema, M.L, y - 8 * U, 30 * U, { farba: css(JANTAR) }); P.odsek(F.nazov, M.L, y + px * 0.98, px, { vaha: 700, sirka: P.vysoke ? W - 2 * M.L : W * 0.6, vyska: 1.03 }); }
    if (am > 0.01) {
      const y0 = P.vysoke ? H * 0.3 : H * 0.17, vr = P.vysoke ? (H * 0.56) / N : (H * 0.7) / N, L = M.L + 205 * U, sir = (P.vysoke ? W - M.L - L - 150 * U : W * 0.62 - L), max = Math.max(...zaber.map((i) => hod(i, x)));
      g.globalAlpha = am; if (!P.vysoke) P.text(F.nazov, M.L, M.hore, 40 * U, { vaha: 700, sirka: W * 0.55 });
      P.text(r.roky[Math.round(x)], W - M.L, P.vysoke ? H * 0.27 : H * 0.36, (P.vysoke ? 150 : 170) * U, { kam: 'right', vaha: 700, pismo: CISLA, farba: css(mix(JANTAR, BIELA, 0.12)) });
      for (const i of [...zaber].sort((a, b) => miesto[k].get(b)! - miesto[k].get(a)!)) {
        const m = miesto[k].get(i)! + (miesto[k + 1].get(i)! - miesto[k].get(i)!) * q, a = am * (1 - nabeh(m, N - 1, N - 0.4)); if (a < 0.02) continue;
        const y = y0 + m * vr, v = hod(i, x), w = Math.max(10 * U, sir * orez(v / max) ** 0.62 * von((t - TI + 0.2) / 1.2)), f = farba.get(i)!, h = vr * 0.68;
        g.globalAlpha = a; const gr = g.createLinearGradient(L, 0, L + w, 0); gr.addColorStop(0, css(f, 0.28)); gr.addColorStop(1, css(f, 0.95)); g.fillStyle = gr; g.beginPath(); g.roundRect(L, y, w, h, h * 0.3); g.fill();
        P.text(obce[i].n, L - 16 * U, y + h * 0.68, 25 * U, { kam: 'right', vaha: 600, sirka: 200 * U }); P.text(fmt(v), L + w + 14 * U, y + h * 0.7, 27 * U, { vaha: 700, pismo: CISLA, farba: css(mix(f, BIELA, 0.3)) });
      }
      P.text('Dĺžka pásov je zmenšená, aby bolo vidno aj menšie mestá.', M.L, y0 + N * vr + 22 * U, 18 * U, { vaha: 500, farba: '#8297ba' });
    }
    g.globalAlpha = 1; znacka(P, t > TZ ? `${F.zdroj} Hlas: umelá inteligencia.` : P.vysoke || t > TI ? F.zdroj : '', nabeh(t, 0.4, 1)); titulok(P, vety, t);
  } };
}

export async function pribeh(P: Platno, F: Film): Promise<Premietanie> {
  const obce = await nacitajObce();
  return F.id === 'preteky' ? preteky(P, obce, F) : mapovyFilm(P, obce, F, await PRIBEHY[F.id](obce));
}

// ---------- filmy na mieru: scény po štyroch sekundách ----------
type Scena = { zaber: () => Zaber; bod: BodFn; kresli: (u: number, a: number) => void; popisy?: () => { i: number; sub?: string; f: Farba }[]; uzemie?: ['kraj' | 'okres', string]; veta: string; /** bez stmavenia pod textom */ svetla?: boolean };
const DL = 4;
function zoScen(P: Platno, obce: Obec[], sc: Scena[], zdroj: string): Premietanie {
  const vety = sc.map((s, i) => ({ od: i * DL + 0.25, text: s.veta }));
  return { trv: sc.length * DL, vety, snimka(t) {
    const k = Math.min(sc.length - 1, Math.floor(t / DL)), u = t - k * DL, s = sc[k], z = sc[Math.max(0, k - 1)], q = k ? nabeh(u, 0, 1.3) : 1, a = Math.min(nabeh(u, 0.1, 0.55), k === sc.length - 1 ? 1 : 1 - nabeh(u, DL - 0.35, DL)), M = miesta(P);
    P.pozadie(); P.jas = 0.95; napln(P, obce, s.bod, u, k ? { fn: z.bod, p: DL, q } : undefined);
    P.mapa(jemne(k ? P.medzi(z.zaber(), s.zaber(), q) : s.zaber(), t, 0.07));
    if (s.uzemie) P.uzemie(...s.uzemie, k && z.uzemie?.[1] === s.uzemie[1] ? 1 : nabeh(u, 0.4, 1.4));
    // pod textom mapa stmavne, aby sa dal čítať
    const g = P.g; if (!s.svetla) { const pr = P.vysoke ? g.createLinearGradient(0, 0, 0, P.H * 0.56) : g.createLinearGradient(0, 0, P.W * 0.56, 0); pr.addColorStop(0, 'rgba(6,10,21,.94)'); pr.addColorStop(0.72, 'rgba(6,10,21,.78)'); pr.addColorStop(1, 'rgba(6,10,21,0)'); g.fillStyle = pr; g.fillRect(0, 0, P.vysoke ? P.W : P.W * 0.56, P.vysoke ? P.H * 0.56 : P.H); }
    P.popisy((s.popisy?.() ?? []).map((x, j) => ({ ...x, n: obce[x.i].n, a: a * nabeh(u, 0.6 + j * 0.16, 1 + j * 0.16) })), P.vysoke ? [{ x: 0, y: 0, w: P.W, h: P.H * (s.svetla ? 0.3 : 0.47) }] : [{ x: 0, y: 0, w: P.W * (s.svetla ? 0.4 : 0.47), h: P.H * (s.svetla ? 0.24 : 1) }, { x: P.W * 0.66, y: 0, w: P.W, h: 90 * P.U }, { x: 0, y: P.H * 0.9, w: P.W, h: P.H }]);
    g.globalAlpha = a; g.save(); g.translate(0, (1 - nabeh(u, 0.1, 0.6)) * 16 * P.U); s.kresli(u, a); g.restore(); g.globalAlpha = 1;
    znacka(P, k === sc.length - 1 || k === 0 ? '' : zdroj); void M;
  } };
}
/** stĺpec s textom vľavo (na šírku) alebo hore (na výšku) */
const stlpec = (P: Platno) => { const M = miesta(P); return P.vysoke ? { x: M.L, y: P.H * 0.12, w: P.W - 2 * M.L } : { x: M.L, y: P.H * 0.25, w: P.W * 0.42 }; };
const pravo = (P: Platno): Ram => (P.vysoke ? { x: P.W * 0.06, y: P.H * 0.5, w: P.W * 0.88, h: P.H * 0.4 } : { x: P.W * 0.5, y: P.H * 0.16, w: P.W * 0.46, h: P.H * 0.7 });

function velkeCislo(P: Platno, nadpis: string, hodnota: number, des: number, jedn: string, pod: string, u: number, f: Farba) {
  const S = stlpec(P), U = P.U, px = 150 * U;
  P.text(nadpis, S.x, S.y, 36 * U, { vaha: 600, sirka: S.w });
  P.text(`${fmt(hodnota * von(u / 1.3), des)}${jedn}`, S.x - 4 * U, S.y + px * 0.98, px, { vaha: 700, pismo: CISLA, farba: css(mix(f, BIELA, 0.12)), sirka: S.w });
  P.odsek(pod, S.x, S.y + px * 0.98 + 48 * U, 29 * U, { vaha: 500, farba: '#c9d6ec', sirka: S.w, vyska: 1.22 });
  return S.y + px * 0.98 + 48 * U;
}
function graf(P: Platno, y: number, v: number[], od: string, po: string, u: number, f: Farba) {
  const S = stlpec(P), { g, U } = P, w = S.w * 0.92, h = (P.vysoke ? 120 : 150) * U, mn = Math.min(...v), mx = Math.max(...v), r = mx - mn || 1, X = (i: number) => S.x + (w * i) / (v.length - 1), Y = (x: number) => y + h - (h * (x - mn)) / r, kon = nabeh(u, 0.5, 2.6) * (v.length - 1);
  const cesta = () => { g.beginPath(); g.moveTo(X(0), Y(v[0])); for (let i = 1; i <= Math.floor(kon); i++) g.lineTo(X(i), Y(v[i])); const i = Math.floor(kon); if (i < v.length - 1) g.lineTo(X(kon), Y(v[i] + (v[i + 1] - v[i]) * (kon - i))); };
  cesta(); g.lineTo(X(kon), y + h); g.lineTo(X(0), y + h); g.closePath(); const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, css(f, 0.32)); gr.addColorStop(1, css(f, 0)); g.fillStyle = gr; g.fill();
  cesta(); g.strokeStyle = css(f); g.lineWidth = 4.5 * U; g.lineJoin = 'round'; g.stroke();
  P.text(od, S.x, y + h + 32 * U, 22 * U, { vaha: 500, farba: TLM }); P.text(po, S.x + w, y + h + 32 * U, 22 * U, { vaha: 500, farba: TLM, kam: 'right' });
}
function dlazdice(P: Platno, nadpis: string, d: [string, string, Farba][], u: number) {
  const S = stlpec(P), { g, U } = P, sw = (S.w - 22 * U) / 2, vh = 168 * U, a0 = g.globalAlpha; P.text(nadpis, S.x, S.y - 6 * U, 40 * U, { vaha: 700, sirka: S.w });
  d.slice(0, 4).forEach(([a, b, f], i) => { const x = S.x + (i % 2) * (sw + 22 * U), y = S.y + 34 * U + Math.floor(i / 2) * (vh + 18 * U), q = nabeh(u, 0.25 + i * 0.2, 0.7 + i * 0.2); g.globalAlpha = a0 * q; g.fillStyle = 'rgba(18,30,58,.82)'; g.beginPath(); g.roundRect(x, y, sw, vh, 20 * U); g.fill(); P.text(a, x + 24 * U, y + 76 * U, 58 * U, { vaha: 700, pismo: CISLA, farba: css(mix(f, BIELA, 0.15)), sirka: sw - 48 * U }); P.odsek(b, x + 24 * U, y + 112 * U, 24 * U, { vaha: 500, farba: '#c9d6ec', sirka: sw - 44 * U, vyska: 1.15 }); });
  g.globalAlpha = a0;
}
function outro(P: Platno, meno: string, url: string, u: number) {
  const S = stlpec(P), U = P.U, px = 92 * U; const h = P.odsek(meno, S.x, S.y + px, px, { vaha: 700, sirka: S.w, vyska: 1.03 });
  P.odsek('Všetky čísla nájdete na', S.x, S.y + px + h - 20 * U, 32 * U, { vaha: 500, farba: '#c9d6ec', sirka: S.w }); P.text(`mestovcislach.sk${url}`, S.x, S.y + px + h + 30 * U, 36 * U, { vaha: 700, farba: '#ffbd3d', sirka: S.w }); void u;
}

const vzd = (a: Obec, b: Obec) => Math.hypot((a.lo - b.lo) * 0.66, a.la - b.la);
const poradie = (h: (number | null)[], v: number) => h.filter((x) => x != null && x > v).length + 1;
/** koľko percent obcí má nižšiu hodnotu */
const podiel = (h: (number | null)[], v: number) => { let a = 0, n = 0; for (const x of h) if (x != null) { n++; if (x < v) a++; } return Math.floor((100 * a) / n); };

// ukazovatele, v ktorých môže obec vynikať: [kľúč, vyššia hodnota je „viac“, text, jednotka, desatiny, veta pri nízkej hodnote]
const VYNIKA: [string, string, string, number, string?][] = [
  ['les', 'územia pokrýva les', ' %', 0], ['vys', 'nad morom', ' m', 0], ['turist', 'turistických trás', ' km', 0], ['cyklo', 'cyklotrás', ' km', 0], ['pam', 'pamiatkových objektov', '', 0], ['trop', 'tropických dní za rok', '', 0], ['mraz', 'dní s mrazom za rok', '', 0], ['zr', 'zrážok za rok', ' mm', 0],
  ['rozl', 'rozloha obce', ' km²', 0], ['vin', 'územia sú vinice', ' %', 1], ['vodp', 'územia je voda', ' %', 1], ['ttp', 'územia sú lúky a pasienky', ' %', 0], ['orna', 'územia je orná pôda', ' %', 0], ['vlaky', 'vlakov v pracovný deň', '', 0], ['tri', 'odpadu sa vytriedi', ' %', 0], ['deti', 'obyvateľov sú deti do 14 rokov', ' %', 0],
  ['vs', 'ľudí má vysokú školu', ' %', 0], ['nove', 'domov postavili alebo obnovili od roku 2001', ' %', 0], ['m2', 'priemerná plocha bytu', ' m²', 0], ['zivn', 'živnostníkov na tisíc ľudí', '', 0], ['ihr', 'detských ihrísk', '', 0], ['sport', 'športovísk', '', 0], ['z10', 'obyvateľov za desať rokov', ' %', 0], ['zmienka', 'rok prvej písomnej zmienky', '', 0, 'starsia'],
];

export async function filmObce(P: Platno, i: number): Promise<Premietanie> {
  const [obce, H, ro] = await Promise.all([nacitajObce(), vsetko(), rad('obyv')]), o = obce[i], v = (k: string) => H[k]?.[i] ?? null;
  const sus = obce.map((_, k) => k).filter((k) => k !== i).sort((a, b) => vzd(obce[a], o) - vzd(obce[b], o)).slice(0, 6), blizko = new Set(sus), body = [i, ...sus].map((k) => [obce[k].lo, obce[k].la] as [number, number]);
  const cely = () => P.zaber(SLOVENSKO, P.vysoke ? pravo(P) : { x: P.W * 0.39, y: P.H * 0.18, w: P.W * 0.59, h: P.H * 0.68 }, 0.9), okolie = (az = 0.2, na = 0.85) => P.zaber(body, pravo(P), na, az, 1.15), okres = () => P.zaber(obce.filter((x) => x.okres === o.okres).map((x) => [x.lo, x.la]), pravo(P), 0.86, -0.15, 1.3);
  const maxS = Math.max(o.ob, ...sus.map((k) => obce[k].ob)), svetlo: BodFn = (k, u, b) => { b.a = 0.5; b.f = [0.62, 0.66, 0.8]; b.z = 12; if (k === i) { const q = von(u / 1.4); b.f = JANTAR; b.a = 1; b.v = 9; b.h = 0.42 * q; b.z = 120 * q; } };
  const susedia: BodFn = (k, _u, b) => { b.a = 0.4; if (k === i || blizko.has(k)) { b.f = k === i ? JANTAR : MODRA; b.a = 1; b.v = 7; b.h = 0.012 + 0.085 * (obce[k].ob / maxS) ** 0.6; b.z = 46; } };
  const naj = VYNIKA.map(([k, text, jedn, des, nizka]) => { const x = v(k); if (x == null || (k === 'z10' && x < 5) || (k !== 'z10' && k !== 'zmienka' && x <= 0)) return null; const p = podiel(H[k], x), s = nizka ? 100 - p - 1 : p; return { k, s, x, t: k === 'zmienka' ? String(x) : `${k === 'z10' ? '+' : ''}${fmt(x, des)}${jedn}`, text, veta: nizka ? `staršia ako ${s} % obcí` : `viac ako ${s} % obcí` }; }).filter((x) => x != null).sort((a, b) => b!.s - a!.s).slice(0, 3) as { k: string; s: number; t: string; text: string; veta: string }[];
  const r = (ro.h[i] ?? []).map((x, k) => [ro.roky[k], x] as const).filter((x): x is [string, number] => x[1] != null), z10 = v('z10'), rank = poradie(obce.map((x) => x.ob), o.ob);
  const pr: [string, string, Farba][] = [], zi: [string, string, Farba][] = [], daj = (kam: typeof pr, k: string, jedn: string, des: number, text: string, f: Farba, bez0 = false) => { const x = v(k); if (x != null && !(bez0 && !x)) kam.push([k === 'zmienka' ? String(x) : `${fmt(x, des)}${jedn}`, text, f]); };
  daj(pr, 'vys', ' m', 0, 'nadmorská výška', ZELENA); daj(pr, 'les', ' %', 0, 'územia pokrýva les', ZELENA); daj(pr, 'tep', ' °C', 1, 'priemerná teplota za rok', ORANZ); daj(pr, 'trop', '', 0, 'tropických dní za rok', ORANZ);
  daj(zi, 'zmienka', '', 0, 'prvá písomná zmienka', JANTAR); daj(zi, 'vek', '', 1, 'priemerný vek v rokoch', MODRA); daj(zi, 'vlaky', '', 0, 'vlakov v pracovný deň', MODRA, true); daj(zi, 'cyklo', ' km', 0, 'cyklotrás', ZELENA, true); daj(zi, 'tri', ' %', 0, 'odpadu sa vytriedi', ZELENA); daj(zi, 'pam', '', 0, 'pamiatkových objektov', JANTAR, true); daj(zi, 'rozl', ' km²', 0, 'rozloha', MODRA);
  const sc: Scena[] = [
    { zaber: cely, bod: svetlo, veta: `${o.n}. Okres ${o.okres}, ${o.kraj}.`, kresli: () => { const S = stlpec(P), U = P.U, px = (P.vysoke ? 104 : 116) * U; P.text(o.mesto ? 'Mesto v číslach' : 'Obec v číslach', S.x, S.y, 34 * U, { farba: '#ffbd3d' }); const h = P.odsek(o.n, S.x, S.y + px, px, { vaha: 700, sirka: P.vysoke ? S.w : P.W * 0.46, vyska: 1 }); P.text(`okres ${o.okres} · ${o.kraj}`, S.x, S.y + h + 48 * U, 32 * U, { vaha: 500, farba: '#c9d6ec', sirka: S.w }); } },
    { zaber: () => okolie(0.2), bod: (k, u, b) => { susedia(k, u, b); if (k !== i) { b.h = 0; b.a = 0.45; } else { b.h = 0.1; b.z = 70; } }, veta: `Obyvatelia: ${fmt(o.ob)}. Podľa veľkosti ${fmt(rank)}. z ${fmt(obce.length)} obcí.`, kresli: (u) => { const y = velkeCislo(P, 'Obyvatelia', o.ob, 0, '', `${rank === 1 ? 'najväčšia' : `${fmt(rank)}. najväčšia`} z ${fmt(obce.length)} obcí`, u, JANTAR); if (r.length > 4) graf(P, y + 40 * P.U, r.map((x) => x[1]), r[0][0], r[r.length - 1][0], u, JANTAR); } },
    { zaber: () => okolie(-0.25, 0.78), bod: susedia, popisy: () => [i, ...sus].map((k) => ({ i: k, sub: fmt(obce[k].ob), f: k === i ? JANTAR : MODRA })), veta: z10 == null ? 'Najbližší susedia.' : `Zmena za desať rokov: ${zn(z10, 1)} %.`, kresli: (u) => { const S = stlpec(P); if (z10 == null) { P.text('Najbližší susedia', S.x, S.y, 40 * P.U, { vaha: 700 }); return; } const f = z10 >= 0 ? MODRA : KORAL; P.text('Zmena počtu ľudí za 10 rokov', S.x, S.y, 36 * P.U, { sirka: S.w }); P.text(`${zn(z10 * von(u / 1.3), 1)} %`, S.x, S.y + 145 * P.U, 150 * P.U, { vaha: 700, pismo: CISLA, farba: css(mix(f, BIELA, 0.12)), sirka: S.w }); const bl = sus.map((k) => H.z10[k]).filter((x): x is number => x != null), kl = bl.filter((x) => x < z10).length; P.odsek(`Spomedzi šiestich najbližších obcí ${kl === 1 ? 'dopadla horšie jedna' : `${kl > 1 && kl < 5 ? 'dopadli' : 'dopadlo'} horšie ${['žiadna', 'jedna', 'dve', 'tri', 'štyri', 'päť', 'šesť'][kl]}`}. Stĺpy ukazujú počet ľudí.`.replace('dopadlo horšie žiadna', 'nedopadla horšie žiadna'), S.x, S.y + 195 * P.U, 28 * P.U, { vaha: 500, farba: '#c9d6ec', sirka: S.w, vyska: 1.25 }); } },
    ...(naj.length ? [{ zaber: () => okres(), bod: ((k, u, b) => { const h = H[naj[0].k][k]; b.a = 0.3; if (h != null && naj[0].k !== 'zmienka') { const q = podielRychlo(H[naj[0].k])(h); b.f = mix(TMAVA, MODRA, q); b.a = 0.3 + 0.5 * q; b.z = 26 * q; } if (k === i) { svetlo(k, 9, b); b.h = 0.12; b.z = 60; } }) as BodFn, veta: `V čom vyniká: ${naj[0].text}, ${naj[0].t}.`, kresli: (u: number) => { const S = stlpec(P), { g, U } = P, a0 = g.globalAlpha; P.text('V čom vyniká', S.x, S.y - 6 * U, 40 * U, { vaha: 700 }); naj.forEach((x, k) => { const y = S.y + 78 * U + k * 158 * U, q = nabeh(u, 0.25 + k * 0.3, 0.8 + k * 0.3); g.globalAlpha = a0 * q; const w = P.text(x.t, S.x, y, 62 * U, { vaha: 700, pismo: CISLA, farba: '#ffcd66', sirka: S.w * 0.55 }); P.odsek(x.text, S.x + w + 18 * U, y - 20 * U, 25 * U, { vaha: 500, farba: '#dfe9fb', sirka: S.w - w - 18 * U, vyska: 1.1 }); const by = y + 24 * U; g.fillStyle = '#1b2a4b'; g.beginPath(); g.roundRect(S.x, by, S.w, 14 * U, 7 * U); g.fill(); g.fillStyle = '#ffbd3d'; g.beginPath(); g.roundRect(S.x, by, Math.max(14 * U, (S.w * x.s * von((u - 0.4 - k * 0.3) / 1.1)) / 100), 14 * U, 7 * U); g.fill(); P.text(x.veta, S.x, by + 44 * U, 23 * U, { vaha: 500, farba: TLM }); }); g.globalAlpha = a0; } } as Scena] : []),
    { zaber: () => okolie(0.45, 0.72), bod: (k, u, b) => { susedia(k, u, b); if (k !== i) b.h = 0; b.f = k === i ? ZELENA : b.f; }, veta: 'Krajina a počasie.', kresli: (u) => dlazdice(P, 'Krajina a počasie', pr, u) },
    { zaber: () => okolie(-0.1, 0.8), bod: (k, u, b) => { susedia(k, u, b); if (k !== i) b.h = 0; }, veta: 'Život v obci.', kresli: (u) => dlazdice(P, o.mesto ? 'Život v meste' : 'Život v obci', zi, u) },
    { zaber: cely, bod: svetlo, veta: 'Všetky čísla nájdete na našom webe.', kresli: (u) => outro(P, o.n, o.u, u) },
  ];
  return zoScen(P, obce, sc, 'ŠÚ SR, ÚGKK SR, Open-Meteo, ŽSR, OpenStreetMap, Wikidata');
}
const _pr = new WeakMap<object, (v: number) => number>();
/** percentil 0 až 1 z usporiadaného poľa (pre celú mapu naraz) */
function podielRychlo(h: (number | null)[]) { let f = _pr.get(h); if (!f) { const a = h.filter((x): x is number => x != null).sort((x, y) => x - y); f = (v) => { let lo = 0, hi = a.length; while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] < v) lo = m + 1; else hi = m; } return lo / a.length; }; _pr.set(h, f); } return f; }

export async function filmUzemia(P: Platno, typ: 'kraj' | 'okres', nazov: string): Promise<Premietanie> {
  const [obce, H, ro] = await Promise.all([nacitajObce(), vsetko(), rad('obyv')]), idx = obce.map((_, i) => i).filter((i) => obce[i][typ] === nazov); if (!idx.length) throw new Error(nazov);
  const je = new Set(idx), S1 = (k: string) => idx.reduce((a, i) => a + (H[k][i] ?? 0), 0), spolu = idx.reduce((a, i) => a + obce[i].ob, 0), meno = typ === 'kraj' ? nazov : `Okres ${nazov}`, naj = (k: string, sm = -1, n = 5) => idx.filter((i) => H[k][i] != null).sort((a, b) => sm * (H[k][a]! - H[k][b]!)).slice(0, n);
  const vsetkyU = new Map<string, number>(); for (const o of obce) vsetkyU.set(o[typ], (vsetkyU.get(o[typ]) ?? 0) + o.ob); const rank = [...vsetkyU.values()].filter((x) => x > spolu).length + 1;
  const velke = [...idx].sort((a, b) => obce[b].ob - obce[a].ob).slice(0, 5), rastu = naj('z10'), roky = ro.roky, vyvoj = roky.map((_, k) => idx.reduce((a, i) => a + (ro.h[i]?.[k] ?? 0), 0)), les = idx.reduce((a, i) => a + ((H.les[i] ?? 0) * (H.rozl[i] ?? 0)) / 100, 0), vys = naj('vys'), niz = naj('vys', 1, 1)[0], star = naj('zmienka', 1, 1)[0], trop = naj('trop', -1, 1)[0], podiely = S1('rozl');
  const body = idx.map((i) => [obce[i].lo, obce[i].la] as [number, number]), blizko = (az: number, na = 0.8) => P.zaber(body, pravo(P), na, az, 1.1), cely = () => P.zaber(SLOVENSKO, P.vysoke ? pravo(P) : { x: P.W * 0.39, y: P.H * 0.18, w: P.W * 0.59, h: P.H * 0.68 }, 0.9);
  const zaklad: BodFn = (i, _u, b) => { b.a = 0.2; if (je.has(i)) { b.f = JANTAR; b.a = 0.9; b.z = ziara(obce[i].ob) * 0.9; } }, stlpy = (set: number[], h: (i: number) => number, f: Farba): BodFn => (i, u, b) => { zaklad(i, u, b); if (je.has(i)) { b.a = 0.4; b.z *= 0.4; } if (set.includes(i)) { b.f = f; b.a = 1; b.v = 8; b.h = h(i) * von(u / 1.2) * (typ === 'kraj' ? 0.22 : 0.075); b.z = typ === 'kraj' ? 80 : 50; } };
  const u3 = idx.map((i) => obce[i].u.split('/').filter(Boolean)).find((x) => x.length === 3), url = u3 ? (typ === 'kraj' ? `/${u3[0]}/` : `/${u3[0]}/${u3[1]}/`) : obce[velke[0]].u, m0 = Math.max(...velke.map((i) => obce[i].ob)), m1 = Math.max(...rastu.map((i) => Math.max(0.1, H.z10[i]!)));
  const zoz = (nadpis: string, a: [string, string][], u: number, f: Farba) => { const S = stlpec(P), { g, U } = P, a0 = g.globalAlpha; P.text(nadpis, S.x, S.y - 6 * U, 40 * U, { vaha: 700, sirka: S.w }); a.forEach(([n, x], k) => { const y = S.y + 66 * U + k * 74 * U; g.globalAlpha = a0 * nabeh(u, 0.25 + k * 0.18, 0.7 + k * 0.18); P.text(`${k + 1}`, S.x, y, 30 * U, { pismo: CISLA, vaha: 700, farba: TLM }); P.text(n, S.x + 44 * U, y, 34 * U, { sirka: S.w * 0.58 }); P.text(x, S.x + S.w, y, 38 * U, { kam: 'right', vaha: 700, pismo: CISLA, farba: css(mix(f, BIELA, 0.15)) }); g.fillStyle = 'rgba(120,150,205,.22)'; g.fillRect(S.x, y + 22 * U, S.w, 1.5 * U); }); g.globalAlpha = a0; };
  const Z: ['kraj' | 'okres', string] = [typ, nazov];
  return zoScen(P, obce, [
    { zaber: cely, bod: zaklad, uzemie: Z, veta: `${meno} v číslach.`, kresli: () => { const S = stlpec(P), U = P.U, px = (P.vysoke ? 100 : 108) * U; P.text(typ === 'kraj' ? 'Kraj v číslach' : 'Okres v číslach', S.x, S.y, 34 * U, { farba: '#ffbd3d' }); const h = P.odsek(typ === 'kraj' ? nazov : nazov, S.x, S.y + px, px, { vaha: 700, sirka: P.vysoke ? S.w : P.W * 0.44, vyska: 1 }); P.text(`${fmt(idx.length)} ${sklon(idx.length, 'obec', 'obce', 'obcí')}${typ === 'okres' ? ` · ${obce[idx[0]].kraj}` : ''}`, S.x, S.y + h + 48 * U, 32 * U, { vaha: 500, farba: '#c9d6ec' }); } },
    { zaber: () => blizko(0.2), bod: zaklad, uzemie: Z, veta: `Žije tu ${fmt(spolu)} ľudí.`, kresli: (u) => { const y = velkeCislo(P, 'Obyvatelia', spolu, 0, '', `${rank}. ${typ === 'kraj' ? 'najľudnatejší z 8 krajov' : 'najľudnatejší okres'}`, u, JANTAR); graf(P, y + 40 * P.U, vyvoj, roky[0], roky[roky.length - 1], u, JANTAR); } },
    { zaber: () => blizko(-0.2, 0.72), bod: stlpy(velke, (i) => (obce[i].ob / m0) ** 0.6, JANTAR), uzemie: Z, popisy: () => velke.map((i) => ({ i, sub: fmt(obce[i].ob), f: JANTAR })), veta: `Najviac ľudí má ${obce[velke[0]].n}.`, kresli: (u) => zoz('Najväčšie obce', velke.map((i) => [obce[i].n, fmt(obce[i].ob)]), u, JANTAR) },
    { zaber: () => blizko(0.25, 0.72), bod: stlpy(rastu, (i) => orez(H.z10[i]! / m1), MODRA), uzemie: Z, popisy: () => rastu.map((i) => ({ i, sub: `${zn(H.z10[i]!, 0)} %`, f: MODRA })), veta: `Najrýchlejšie rastie ${obce[rastu[0]].n}.`, kresli: (u) => zoz('Najrýchlejší rast za 10 rokov', rastu.map((i) => [obce[i].n, `${zn(H.z10[i]!, 0)} %`]), u, MODRA) },
    { zaber: () => blizko(-0.35, 0.7), bod: (i, u, b) => { zaklad(i, u, b); if (je.has(i)) { b.f = mix(ZELENA, LAD, orez(((H.vys[i] ?? 0) - 200) / 600)); b.h = orez((H.vys[i] ?? 0) / 1100) * (typ === 'kraj' ? 0.16 : 0.06); } }, uzemie: Z, popisy: () => [vys[0], niz].map((i) => ({ i, sub: `${fmt(H.vys[i]!)} m`, f: ZELENA })), veta: 'Krajina.', kresli: (u) => dlazdice(P, 'Krajina', [[`${fmt(podiely)} km²`, 'rozloha', ZELENA], [`${fmt((100 * les) / podiely)} %`, 'územia pokrýva les', ZELENA], [`${fmt(H.vys[vys[0]]!)} m`, `${obce[vys[0]].n}, najvyššia obec`, LAD], [`${fmt(H.trop[trop]!)}`, `tropických dní, ${obce[trop].n}`, ORANZ]], u) },
    { zaber: () => blizko(0.1), bod: stlpy([star], () => 1, JANTAR), uzemie: Z, popisy: () => [{ i: star, sub: String(H.zmienka[star]), f: JANTAR }], veta: `Najstaršia písomná zmienka: ${obce[star].n}, rok ${H.zmienka[star]}.`, kresli: (u) => dlazdice(P, 'Zaujímavosti', [[String(H.zmienka[star]), `${obce[star].n}, najstaršia zmienka`, JANTAR], [fmt(S1('pam')), 'pamiatkových objektov', JANTAR], [fmt(idx.filter((i) => (H.vlaky[i] ?? 0) > 0).length), 'obcí s vlakovou zastávkou', MODRA], [fmt(idx.filter((i) => H.z10[i] != null && H.z10[i]! > 0).length), `z ${fmt(idx.length)} obcí za desať rokov narástlo`, MODRA]], u) },
    { zaber: cely, bod: zaklad, uzemie: Z, veta: 'Všetky čísla nájdete na našom webe.', kresli: (u) => outro(P, meno, url, u) },
  ], 'ŠÚ SR, ÚGKK SR, Open-Meteo, ŽSR, Wikidata, vlastný výpočet');
}

const DUEL: [string, string, string, number][] = [['ob', 'Obyvatelia', '', 0], ['z10', 'Zmena za 10 rokov', ' %', 1], ['vek', 'Priemerný vek', ' r.', 1], ['vs', 'Ľudia s vysokou školou', ' %', 1], ['vys', 'Nadmorská výška', ' m', 0], ['les', 'Lesy', ' %', 1], ['trop', 'Tropické dni za rok', '', 0], ['tri', 'Vytriedený odpad', ' %', 0], ['cyklo', 'Cyklotrasy', ' km', 0], ['vlaky', 'Vlaky v pracovný deň', '', 0], ['ihr', 'Detské ihriská', '', 0], ['rozl', 'Rozloha', ' km²', 0]];
export async function filmSuboja(P: Platno, a: number, b: number): Promise<Premietanie> {
  const [obce, H] = await Promise.all([nacitajObce(), vsetko()]), A = obce[a], B = obce[b], hod = (k: string, i: number) => (k === 'ob' ? obce[i].ob : H[k][i] ?? null);
  const d = DUEL.map(([k, n, j, de]) => ({ k, n, j, de, x: hod(k, a), y: hod(k, b) })).filter((q): q is typeof q & { x: number; y: number } => q.x != null && q.y != null && !(q.x === 0 && q.y === 0)), po = 4, S: (typeof d)[] = []; for (let i = 0; i < d.length; i += po) S.push(d.slice(i, i + po));
  const body: [number, number][] = [[A.lo, A.la], [B.lo, B.la]], cely = () => P.zaber(SLOVENSKO, P.vysoke ? pravo(P) : { x: P.W * 0.05, y: P.H * 0.3, w: P.W * 0.9, h: P.H * 0.62 }, 0.85), spolu = () => P.zaber(body, P.vysoke ? pravo(P) : { x: P.W * 0.2, y: P.H * 0.32, w: P.W * 0.6, h: P.H * 0.5 }, 0.7, 0.2, 0.9);
  const bod: BodFn = (i, u, o) => { o.a = 0.28; if (i === a || i === b) { const q = von(u / 1.2); o.f = i === a ? JANTAR : MODRA; o.a = 1; o.v = 9; o.h = 0.4 * q; o.z = 130; } };
  const viac = (x: (typeof d)[number]) => (Math.abs(x.x - x.y) < 1e-9 ? 0 : x.x > x.y ? 1 : -1), pa = d.filter((x) => viac(x) > 0).length, pb = d.filter((x) => viac(x) < 0).length;
  const mena = (y: number, px: number) => { const { W, U } = P, L = miesta(P).L; P.text(A.n, L, y, px, { vaha: 700, farba: '#ffcd66', sirka: W * 0.4 }); P.text(B.n, W - L, y, px, { vaha: 700, farba: '#7fe6fb', kam: 'right', sirka: W * 0.4 }); void U; };
  const tma = () => { const g = P.g, a0 = g.globalAlpha; g.globalAlpha = a0 * 0.74; g.fillStyle = '#060a15'; g.fillRect(0, 0, P.W, P.H); g.globalAlpha = a0; };
  return zoScen(P, obce, [
    { svetla: true, zaber: cely, bod, popisy: () => [{ i: a, sub: `okres ${A.okres}`, f: JANTAR }, { i: b, sub: `okres ${B.okres}`, f: MODRA }], veta: `${A.n} proti ${B.n}.`, kresli: () => { const { U, W } = P, L = miesta(P).L, px = (P.vysoke ? 92 : 100) * U, y = P.vysoke ? P.H * 0.185 : P.H * 0.17; P.text('Súboj v číslach', L, y - px * 0.95, 32 * U, { farba: '#c9d6ec' }); if (P.vysoke) { P.text(A.n, L, y + 10 * U, px, { vaha: 700, farba: '#ffcd66', sirka: W - 2 * L }); P.text(B.n, L, y + px * 1.15, px, { vaha: 700, farba: '#7fe6fb', sirka: W - 2 * L }); } else { const w = P.text(A.n, L, y + 10 * U, px, { vaha: 700, farba: '#ffcd66', sirka: W * 0.42 }); P.text(B.n, L + w + 60 * U, y + 10 * U, px, { vaha: 700, farba: '#7fe6fb', sirka: W * 0.42 }); } } },
    ...S.map((casti): Scena => ({ svetla: true, zaber: spolu, bod, veta: casti.map((x) => x.n).join(', ') + '.', kresli: (u) => {
      tma(); const { g, U, W, H } = P, L = miesta(P).L, a0 = g.globalAlpha, y0 = P.vysoke ? H * 0.16 : H * 0.17, kr = P.vysoke ? H * 0.17 : H * 0.18, st = W / 2, sir = W / 2 - L - 16 * U; mena(y0, (P.vysoke ? 52 : 62) * U);
      casti.forEach((x, k) => { const y = y0 + (P.vysoke ? 80 : 74) * U + k * kr, q = nabeh(u, 0.15 + k * 0.2, 0.6 + k * 0.2), r = von((u - 0.3 - k * 0.2) / 1.1), m = Math.max(Math.abs(x.x), Math.abs(x.y)) || 1; g.globalAlpha = a0 * q; P.text(x.n, st, y, 27 * U, { kam: 'center', vaha: 600, farba: '#dfe9fb' });
        for (const [v, f, sm] of [[x.x, JANTAR, -1], [x.y, MODRA, 1]] as const) { const w = Math.max(6 * U, (sir * Math.abs(v)) / m) * r, naj = sm < 0 ? viac(x) > 0 : viac(x) < 0, x0 = st + sm * 16 * U; g.fillStyle = 'rgba(120,150,205,.13)'; g.beginPath(); g.roundRect(sm < 0 ? st - 16 * U - sir : st + 16 * U, y + 20 * U, sir, 30 * U, 10 * U); g.fill(); g.fillStyle = css(v < 0 ? KORAL : f, naj ? 0.95 : 0.42); g.beginPath(); g.roundRect(sm < 0 ? x0 - w : x0, y + 20 * U, w, 30 * U, 10 * U); g.fill(); P.text(`${x.k === 'z10' ? zn(v * r, x.de) : fmt(v * r, x.de)}${x.j}`, sm < 0 ? L : W - L, y + 4 * U, 42 * U, { kam: sm < 0 ? 'left' : 'right', vaha: 700, pismo: CISLA, farba: naj ? css(mix(f, BIELA, 0.2)) : TLM }); }
      }); g.globalAlpha = a0;
    } })),
    { svetla: true, zaber: cely, bod, veta: 'Porovnajte si ďalšie dve miesta na našom webe.', kresli: () => { const { U, W, H } = P, L = miesta(P).L, y = P.vysoke ? H * 0.16 : H * 0.2; mena(y, (P.vysoke ? 56 : 68) * U); P.text(`${pa}×`, L, y + 120 * U, 112 * U, { vaha: 700, pismo: CISLA, farba: '#ffcd66' }); P.text(`${pb}×`, W - L, y + 120 * U, 112 * U, { vaha: 700, pismo: CISLA, farba: '#7fe6fb', kam: 'right' }); P.text(`vyššie číslo z ${d.length} porovnaní`, W / 2, y + 100 * U, 30 * U, { kam: 'center', vaha: 500, farba: '#c9d6ec' }); } },
  ], 'ŠÚ SR, ÚGKK SR, Open-Meteo, ŽSR, OpenStreetMap');
}
