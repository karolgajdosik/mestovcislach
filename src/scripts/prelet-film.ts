// 3D prelet ako film pre Kino (kino.ts): kamera obletí obec, zastaví sa pri pamiatkach a cestou prejde z rána do noci.
// Všetko je funkciou času, preto sa dá posúvať, zastaviť aj stiahnuť ako video. Obraz mesta kreslí prelet-svet.ts, texty idú do 2D plátna.
import { PISMO, type Platno } from './film-platno';
import type { Premietanie } from './filmy';
import { Svet, type Kamera } from './prelet-svet';
import type { Miesto, Zdroje } from './krajina';
import type { Model3D } from './pamiatka-3d';
/** detail pamiatky: o koľko metrov sa zdvihne a dráha obletu [podiel času, vzdialenosť, sklon] pre výrez s polomerom 160 m; menšie výrezy sa zväčšia viac, aby zaplnili rovnaký kus obrazu */
const ZDVIH = 70, mierka = (D: Model3D) => 384 / D.R, OBLET = [[0, 310, 0.5], [0.13, 235, 0.42], [0.3, 158, 0.3], [0.45, 130, 0.22], [0.6, 150, 0.36], [0.76, 138, 0.2], [0.9, 225, 0.36], [1, 310, 0.5]];

export type PamiatkaF = { n: string; p: [number, number]; t: string; f?: { u: string; a: string; l: string } };
export type UdajePreletu = { nazov: string; stred: [number, number]; km2?: number | null; titulky: [string, string][]; pamiatky?: PamiatkaF[]; url: string; hlas?: Hlas };
/** nahovorené zastávky: [od, do, titulok] v zvukovom súbore (socialne/hlas_prelety.py) */
export type Hlas = { s: string; z: Record<string, [number, number, string, [number, string][]?]> };
export const nacitajHlas = async (u: string): Promise<Hlas | undefined> => { try { const r = await fetch('/data/prelety-hlasy.json'); return r.ok ? (await r.json())[u] : undefined; } catch { return undefined; } };
type Zastavka = { zac: number; let: number; stoj: number; k: Kamera; nadpis: string; text: string; foto?: HTMLImageElement; kredit?: string; pam?: string; uvod?: boolean; koniec?: boolean; hl?: string; det?: Model3D; sk?: number[]; ot?: (x: number) => number; vety?: [number, string][] };

const orez = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), plyn = (x: number) => { const q = orez(x); return q * q * q * (q * (q * 6 - 15) + 10); };
const druh = (n: string): Miesto['druh'] => (/kostol|katedrál|bazilik|chrám|\bdóm\b|kaplnk|kaplick/i.test(n) ? 'kostol' : /\bhrad\b|zámok|zámoč|kaštieľ/i.test(n) ? 'hrad' : '');
const cisty = (n: string) => { const s = n.replace(/\s*\([^()]*\)$/, ''); return s[0].toUpperCase() + s.slice(1); };
/** vyhladí sklony kamery dookola, aby sa počas obletu menili pomaly */
const hladke = (s: number[]) => { const n = s.length; return s.map((_, i) => [1, 2, 3, 2, 1].reduce((a, w, j) => a + w * s[(i + j - 2 + n) % n], 0) / 9); };
/** otočka, ktorá sa pri čelnej strane pamiatky spomalí; a = o koľko je čelo pootočené od začiatku */
const otacanie = (a: number) => {
  const s = orez((((a / 6.283185) % 1) + 1) % 1, 0.12, 0.88), x1 = 0.06 + 0.42 * (s - 0.06), x2 = 0.94 - 0.42 * (0.94 - s), N = 240, p = (x: number) => (x < x1 ? ((s - 0.06) * x) / x1 : x < x2 ? s - 0.06 + (0.12 * (x - x1)) / (x2 - x1) : s + 0.06 + ((0.94 - s) * (x - x2)) / (1 - x2));
  const v = Array.from({ length: N + 1 }, (_, i) => { const x = i / N, w = Math.min(0.16, x, 1 - x); let r = 0; for (let j = -12; j <= 12; j++) r += p(orez(x + (w * j) / 12)); return r / 25; });
  return (x: number) => { const e = orez(x), f = (e - (Math.sin(2 * Math.PI * e) / (2 * Math.PI)) * 0.8) * N, i = Math.min(N - 1, Math.floor(f)); return v[i] + (v[i + 1] - v[i]) * (f - i); };
};
const kratko = (t: string) => { const v = t.replace(/\s+/g, ' ').trim().match(/[^.!?]+(?:\.(?=\s*[a-z0-9])[^.!?]*)*[.!?]/g) ?? [t]; let o = v[0].trim(); if (o.length > 215) o = o.slice(0, 210).replace(/[\s,;–-]+\S*$/, '') + '…'; return o; };
const ZDROJ = 'Mapa: OpenFreeMap © OpenMapTiles, údaje © prispievatelia OpenStreetMap. Terén: Terrain Tiles. Strechy, farby a stromy sú dokreslené.';
const ZDROJ_FOTO = 'Letecké snímky: © GKÚ Bratislava, NLC (Freemap Slovakia). Budovy: © prispievatelia OpenStreetMap, OpenFreeMap. Terén: Terrain Tiles. Steny, okná, skaly a stromy sú dokreslené.';

/** Verejná adresa dlaždíc OpenFreeMap sa mení s každým vydaním máp, preto sa číta z popisu zdroja. */
export async function verejneZdroje(): Promise<Zdroje> {
  const s: string = (await fetch('https://tiles.openfreemap.org/planet').then((r) => (r.ok ? r.json() : Promise.reject(new Error('mapa'))))).tiles[0];
  return { dlazdica: (z, x, y) => s.replace('{z}', String(z)).replace('{x}', String(x)).replace('{y}', String(y)), vyska: (z, x, y) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png` };
}

export type FilmPreletu = Premietanie & { zastavky: { t: number; n: string }[]; svet: Svet; miesta: Miesto[]; kamera(t: number): Kamera; zrus(): void };
export async function filmPreletu(P: Platno, d: UdajePreletu, zdroje: Zdroje, kvalita: 'plna' | 'nizka' = 'plna', postup: (q: number) => void = () => {}): Promise<FilmPreletu> {
  const km = (p: [number, number]) => Math.hypot((p[0] - d.stred[0]) * 111.2, (p[1] - d.stred[1]) * 73.4), pam = (d.pamiatky ?? []).filter((p) => km(p.p) < 5.5).slice(0, 6);
  const c = document.createElement('canvas'), S = new Svet(c, d.stred, zdroje, kvalita), miesta: Miesto[] = pam.map((p) => ({ n: p.n, p: p.p, druh: druh(p.n) }));
  const [fotky] = await Promise.all([
    Promise.all(pam.map((p) => (p.f ? new Promise<HTMLImageElement | undefined>((ok) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.referrerPolicy = 'no-referrer'; i.onload = () => ok(i); i.onerror = () => ok(undefined); i.src = p.f!.u; setTimeout(() => ok(i.complete && i.naturalWidth ? i : undefined), 6000); }) : undefined))),
    S.postav(miesta, postup, d.nazov),
  ]);
  const siroko = orez(Math.sqrt(d.km2 && d.km2 > 0 ? d.km2 : 12) * 330, 1250, 2700), Z: Zastavka[] = []; let t = 0;
  // zastávka počká, kým komentátor dohovorí; začne hovoriť, keď sa kamera k miestu blíži
  const nabeh = (z: { let: number }) => (z.let ? z.let * 0.68 : 0.9), rec: { t: number; od: number; do: number }[] = [];
  const cielD = (D: Model3D, q: number) => { const [x, y, z] = D.ciel; return D.bodPri([x, z], y, q, mierka(D), ZDVIH); };
  const pridaj = (z: Omit<Zastavka, 'zac'>) => { const h = z.hl ? d.hlas?.z[z.hl] : undefined; if (h) { const L = h[1] - h[0]; z.stoj = Math.max(z.stoj, nabeh(z) + L + (z.koniec ? 2.2 : 0.9) - z.let); rec.push({ t: t + nabeh(z), od: h[0], do: h[1] }); if (!z.uvod && !z.koniec && z.hl !== 'cisla') z.text = h[2]; if (z.det) z.vety = (h[3] ?? []).map(([o, v]) => [nabeh(z) - z.let + o - h[0], v]); } if (z.det?.d.celo !== undefined) z.ot = otacanie(z.det.d.celo - (0.5 + (t + z.let) * 0.062)); Z.push({ zac: t, ...z }); t += z.let + z.stoj; };
  const tit = d.titulky.slice(1, -1);
  pridaj({ let: 0, stoj: 7.5, k: { x: 0, z: 0, vzd: siroko, vyska: 0.42, uhol: 0 }, nadpis: d.nazov, text: d.titulky[0]?.[1] ?? '', uvod: true, hl: 'uvod' });
  if (pam.length) {
    if (tit[0]) pridaj({ let: 4, stoj: 3.5, k: { x: 0, z: 0, vzd: siroko * 0.52, vyska: 0.5, uhol: 0 }, nadpis: tit[0][0], text: tit[0][1], hl: 'cisla' });
    // poradie zastávok podľa vzdialenosti, aby kamera nelietala tam a späť
    const zv = pam.map((_, i) => i), por: number[] = []; let x = 0, z = 0; while (zv.length) { zv.sort((a, b) => { const A = S.K.xz(miesta[a].p), B = S.K.xz(miesta[b].p); return Math.hypot(A[0] - x, A[1] - z) - Math.hypot(B[0] - x, B[1] - z); }); const i = zv.shift()!; [x, z] = S.K.xz(miesta[i].p); por.push(i); }
    let px = 0, pz = 0; const detail = (n: string) => { const D = S.K.detail.get(n); if (!D) return {}; const [x, y, z] = cielD(D, 0); return { det: D, sk: hladke(D.sklony(135 * D.me * (D.d.kam ?? 1))), stoj: D.d.cas ?? 15, k: { x, y, z, vzd: OBLET[0][1] * D.me * (D.d.kam ?? 1), vyska: OBLET[0][2], uhol: 0 } }; };
    for (const i of por) { const p = pam[i], [x, z] = S.K.xz(miesta[i].p), h = S.K.h(x, z), v = S.K.vrchy.get(p.n), vys = v ? v - h : 14, dr = miesta[i].druh; pridaj({ let: orez(2.6 + Math.hypot(x - px, z - pz) / 900, 3.2, 6), stoj: 7, k: { x, z, y: h + vys * 0.45, vzd: (dr === 'hrad' ? 330 : /\bmost\b/i.test(p.n) ? 420 : 215) + vys * 2.2, vyska: 0.46, uhol: 0 }, nadpis: cisty(p.n), text: kratko(p.t), ...detail(p.n), foto: fotky[i], kredit: p.f ? `Foto: ${p.f.a || 'Wikimedia Commons'}${p.f.l ? `, ${p.f.l}` : ''}` : '', pam: p.n, hl: p.n }); px = x; pz = z; }
  } else tit.slice(0, 4).forEach(([a, b], i) => { const u = 0.9 + i * 2.1, r = siroko * 0.13; pridaj({ let: 4.2, stoj: 4.4, k: { x: Math.sin(u) * r, z: Math.cos(u) * r, vzd: siroko * [0.46, 0.3, 0.38, 0.27][i], vyska: [0.5, 0.42, 0.6, 0.4][i], uhol: 0 }, nadpis: a, text: b }); });
  pridaj({ let: 5.5, stoj: 7, k: { x: 0, z: 0, vzd: siroko * 0.82, vyska: 0.4, uhol: 0 }, nadpis: d.nazov, text: `mestovcislach.sk${d.url}`, koniec: true, hl: 'koniec' });
  const trv = t, noc = Z.at(-1)!.zac, zlata = Math.max(noc * 0.62, 6);
  // svetlo dňa: ráno, poludnie, západ slnka pri posledných zastávkach a noc na konci
  const den = (t: number) => zdroje.foto ? 0.2 + 0.42 * orez(t / trv) : (t < zlata ? 0.05 + (t / zlata) * 0.5 : t < noc ? 0.55 + ((t - zlata) / (noc - zlata)) * 0.27 : 0.82 + orez((t - noc) / 6) * 0.18);
  const na = (z: Zastavka, u: number): Kamera => ({ ...z.k, vzd: z.k.vzd * (z.det ? 1 : 1 - 0.1 * orez(u / z.stoj)) });
  const zvacs = (z: Zastavka, u: number) => (z.det ? plyn((u - 0.2) / 3.6) * (1 - plyn((u - z.stoj + 3.4) / 3.4)) : 0);
  const oblet = (z: Zastavka, u: number, uhol: number): Kamera => {
    const q = zvacs(z, u), x = orez(u / z.stoj), i = Math.max(0, OBLET.findIndex((b) => b[0] >= x) - 1), P0 = OBLET[Math.max(0, i - 1)], A = OBLET[i], B = OBLET[i + 1], P1 = OBLET[Math.min(OBLET.length - 1, i + 2)], L = B[0] - A[0], w = (x - A[0]) / L, w2 = w * w, w3 = w2 * w;
    const kr = (n: number) => { const ma = i ? ((B[n] - P0[n]) / (B[0] - P0[0])) * L : 0, mb = i + 2 < OBLET.length ? ((P1[n] - A[n]) / (P1[0] - A[0])) * L : 0; return (2 * w3 - 3 * w2 + 1) * A[n] + (w3 - 2 * w2 + w) * ma + (3 * w2 - 2 * w3) * B[n] + (w3 - w2) * mb; };
    const D = z.det!, [a, b, c] = cielD(D, q); const ug = uhol + 2 * Math.PI * (z.ot ? z.ot(x) : x - (Math.sin(2 * Math.PI * x) / (2 * Math.PI)) * 0.55), sk = z.sk!, n = sk.length, f = (((ug / (2 * Math.PI)) % 1) + 1) % 1 * n, f0 = Math.floor(f), f1 = f - f0, mn = sk[f0 % n] + (sk[(f0 + 1) % n] - sk[f0 % n]) * f1 * f1 * (3 - 2 * f1);
    return { x: a, y: b, z: c, vzd: kr(1) * D.me * (D.d.kam ?? 1) * (1 + (mierka(D) - 1) * q), vyska: Math.log(Math.exp(kr(2) * 9) + Math.exp(mn * 9)) / 9, uhol: ug };
  };
  // pootočenie ťahaním: pripočíta sa k dráhe kamery a pri hraní sa pomaly vráti
  const ruka = { a: 0, b: 0, t: -1 };
  const kamera = (t: number): Kamera => { const k = draha(t); return { ...k, uhol: k.uhol + ruka.a, vyska: orez(k.vyska + ruka.b, 0.16, 1.25) }; };
  const draha = (t: number): Kamera => {
    let i = Z.length - 1; while (i && t < Z[i].zac) i--; const z = Z[i], u = t - z.zac - z.let, uhol = 0.5 + t * 0.062, sir = P.vysoke ? (P.H > P.W * 1.7 ? 1.5 : 1.35) : 1;
    if (z.det && u >= 0) { const k = oblet(z, u, uhol); return { ...k, vzd: k.vzd * sir }; }
    if (u >= 0 || !i) { const k = na(z, u); if (z.uvod) { const q = 1 - plyn(t / 6.5); k.vzd *= 1 + q * 0.75; k.vyska += q * 0.24; } return { ...k, vzd: k.vzd * sir, uhol }; }
    const p = Z[i - 1], a = p.det ? oblet(p, p.stoj, uhol) : na(p, 1e9), b = z.det ? oblet(z, 0, uhol) : na(z, 0), q = plyn((t - z.zac) / z.let), m = (x: number, y: number) => x + (y - x) * q, dl = Math.hypot(a.x - b.x, a.z - b.z), ya = a.y ?? S.K.h(a.x, a.z) + 10, yb = b.y ?? S.K.h(b.x, b.z) + 10;
    return { x: m(a.x, b.x), z: m(a.z, b.z), y: m(ya, yb), vzd: (Math.exp(m(Math.log(a.vzd), Math.log(b.vzd))) + Math.sin(Math.PI * q) * Math.min(900, dl * 0.32)) * sir, vyska: m(a.vyska, b.vyska) + Math.sin(Math.PI * q) * 0.07, uhol };
  };

  /* ---------- texty ---------- */
  const { g } = P, pismo = (px: number, v: number) => { g.font = `${v} ${px}px ${PISMO}`; g.letterSpacing = px > 30 ? `${-px * 0.025}px` : '0px'; };
  const riadky = (s: string, w: number) => { const o: string[] = []; let r = ''; for (const x of s.split(' ')) { const k = r ? `${r} ${x}` : x; if (g.measureText(k).width > w && r) { o.push(r); r = x; } else r = k; } if (r) o.push(r); return o; };
  const zaobl = (x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  function karta(z: Zastavka, a: number) {
    const U = P.U, M = 44 * U, vys = P.vysoke, fw = z.foto ? (vys ? 250 : 236) * U : 0, W = Math.min(P.W - 2 * M, (vys ? 812 : z.foto ? 860 : 640) * U), tw = W - (fw ? fw + 26 * U : 0) - 56 * U;
    pismo((vys ? 42 : 38) * U, 700); const n = riadky(z.nadpis, tw).slice(0, 2); pismo((vys ? 27 : 23) * U, 450); const r = z.text ? riadky(z.text, tw).slice(0, 5) : [], ln = (vys ? 46 : 42) * U, lr = (vys ? 36 : 31) * U;
    const obs = n.length * ln + r.length * lr + (r.length ? 10 * U : 0), H = Math.max(obs + 50 * U, fw ? fw * 0.74 + 32 * U : 0), x = M, y = P.H - H - (vys ? 250 : 46) * U + (1 - a) * 26 * U;
    g.save(); g.globalAlpha = a; g.shadowColor = 'rgba(5,10,28,.45)'; g.shadowBlur = 34 * U; g.shadowOffsetY = 10 * U; zaobl(x, y, W, H, 24 * U); g.fillStyle = 'rgba(9,17,42,.84)'; g.fill(); g.shadowColor = 'transparent'; g.fillStyle = '#ffbd3d'; zaobl(x, y + 24 * U, 5 * U, H - 48 * U, 3 * U); g.fill();
    let tx = x + 30 * U; if (z.foto) { const f = z.foto, h = H - 32 * U, s = Math.max(fw / f.naturalWidth, h / f.naturalHeight), sw = fw / s, sh = h / s; g.save(); zaobl(x + 16 * U, y + 16 * U, fw, h, 14 * U); g.clip(); g.drawImage(f, (f.naturalWidth - sw) / 2, (f.naturalHeight - sh) * 0.35, sw, sh, x + 16 * U, y + 16 * U, fw, h); g.restore(); tx = x + 16 * U + fw + 26 * U; }
    let yy = y + (H - obs) / 2; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; pismo((vys ? 42 : 38) * U, 700); g.fillStyle = '#fff'; for (const s of n) { g.fillText(s, tx, yy + ln * 0.78); yy += ln; } yy += 10 * U; pismo((vys ? 27 : 23) * U, 450); g.fillStyle = '#d5e0f3'; for (const s of r) { g.fillText(s, tx, yy + lr * 0.74); yy += lr; }
    if (z.foto && z.kredit) { pismo(14 * U, 450); g.fillStyle = 'rgba(255,255,255,.8)'; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 5 * U; g.fillText(z.kredit, x + 18 * U, y + H + 22 * U); }
    g.restore();
  }
  function titul(z: Zastavka, a: number, u: number) {
    const U = P.U, M = 60 * U, vys = P.vysoke; let px = (vys ? 128 : 132) * U; pismo(px, 700); while (g.measureText(z.nadpis).width > P.W - 2 * M && px > 40 * U) { px *= 0.94; pismo(px, 700); }
    const y = vys ? P.H * 0.2 : P.H * 0.36, gr = g.createLinearGradient(0, 0, 0, P.H * 0.62); g.save(); g.globalAlpha = a; gr.addColorStop(0, 'rgba(6,14,40,.62)'); gr.addColorStop(1, 'rgba(6,14,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, P.W, P.H * 0.62);
    g.textAlign = 'left'; g.shadowColor = 'rgba(4,10,30,.5)'; g.shadowBlur = 26 * U; g.fillStyle = '#ffcf6b'; pismo(32 * U, 600); g.fillText(z.koniec ? 'Dobrú noc,' : '3D prelet', M, y - px * 0.92); g.fillStyle = '#fff'; pismo(px, 700); g.fillText(z.nadpis, M - px * 0.04, y + (1 - orez(u / 1.2)) * 14 * U); pismo(34 * U, 500); g.fillStyle = '#e3ecfb'; g.fillText(z.text, M, y + 58 * U); g.restore();
  }
  function pin(z: Zastavka, a: number) {
    const [x, zz] = [z.k.x, z.k.z], h = S.K.h(x, zz), top = S.K.vrchy.get(z.pam!) ?? h + 12, A = S.naPlatno(x, top + 3, zz), B = S.naPlatno(x, top + 3 + z.k.vzd * 0.085, zz); if (!A || !B) return; stitok(z.nadpis, A, B, a);
  }
  function stitok(nadpis: string, A: [number, number], B: [number, number], a: number) {
    const U = P.U; g.save(); g.globalAlpha = a; g.strokeStyle = '#ffcf5a'; g.lineWidth = 3 * U; g.lineCap = 'round'; g.shadowColor = 'rgba(255,180,40,.9)'; g.shadowBlur = 14 * U; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.stroke();
    pismo(24 * U, 700); const w = g.measureText(nadpis).width + 34 * U, hh = 42 * U, lx = orez(B[0] - w / 2, 10 * U, P.W - w - 10 * U); zaobl(lx, B[1] - hh, w, hh, 21 * U); g.fillStyle = '#ffcf5a'; g.fill(); g.shadowColor = 'transparent'; g.fillStyle = '#1b1405'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(nadpis, lx + 17 * U, B[1] - hh / 2 + 1 * U); g.restore();
  }
  /** pomenuje časť pamiatky, o ktorej sa práve hovorí */
  function popisy(z: Zastavka, u: number) {
    const v = z.vety ?? [], i = v.findLastIndex((x) => u >= x[0]); if (i < 0) return; const od = v[i][0], po = v[i + 1]?.[0] ?? z.stoj - 3, a = orez((u - od) / 0.45) * orez((po - u) / 0.35); if (a <= 0) return;
    for (const p of z.det!.d.popisy) { if (!v[i][1].includes(p.n)) continue; const A = S.naPlatno(...z.det!.bodS(p.p, p.y)), B = S.naPlatno(...z.det!.bodS(p.p, p.y + 9 * z.det!.me)); if (A && B) stitok(p.n, A, B, a); }
  }
  const zdrojT = (zdroje.foto ? ZDROJ_FOTO : ZDROJ) + (d.hlas ? ' Hlas: umelá inteligencia.' : '');
  const HOD = ['Ráno', 'Poludnie', 'Podvečer', 'Súmrak', 'Noc'];
  // kam v obraze patrí cieľ; medzi zastávkami sa mení plynulo, inak by obraz poskočil
  const miestoV = (z: Zastavka): [number, number] => (P.vysoke ? [0, z.pam ? -0.07 : 0] : z.det ? [0.07, -0.04] : z.pam ? [0.09, -0.05] : [0, 0]);
  const posun = (i: number, u: number): [number, number] => { const z = Z[i], b = miestoV(z); if (u >= 0 || !i) return b; const a = miestoV(Z[i - 1]), q = plyn((u + z.let) / z.let); return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; };
  const snimka = (t: number) => {
    const dt = t - ruka.t; ruka.t = t; if (dt > 0 && dt < 0.5) { const q = Math.exp(-dt * 0.35); ruka.a *= q; ruka.b *= q; }
    const kv = Math.min(1, P.kvalita), w = Math.round(P.W * kv), h = Math.round(P.H * kv); if (S.W !== w || S.H !== h) S.rozmer(w, h);
    let i = Z.length - 1; while (i && t < Z[i].zac) i--; const z = Z[i], u = t - z.zac - z.let, D = den(t), kon = z.stoj, a = orez((u + 0.9) / 0.7) * (z.koniec ? 1 : orez((kon - u) / 0.5)), karta_ = z.uvod || z.koniec ? 0 : a;
    // podrobný model sa vymení za ďalší v polovici letu, keď je kamera ďaleko
    const zd = i && u < -z.let / 2 ? Z[i - 1] : z, zM = zd.det ? zd : Z.find((x) => x.det && x.zac > t && !zd.pam);
    S.snimka(t, D, kamera(t), posun(i, u), zM?.det ? { n: zM.pam!, q: zM === z && u > 0 ? zvacs(z, u) : 0, mier: mierka(zM.det), vys: ZDVIH } : undefined);
    g.globalAlpha = 1; g.drawImage(c, 0, 0, P.W, P.H); const U = P.U;
    if (z.det) { const v = z.vety ?? [], i = Math.max(0, v.findLastIndex((x) => u >= x[0])); popisy(z, u); if (karta_ > 0.01) karta({ ...z, foto: undefined, text: v[i]?.[1] ?? z.text }, karta_); } else { if (z.pam && a > 0.01) pin(z, a); if (karta_ > 0.01) karta(z, karta_); } if ((z.uvod || z.koniec) && a > 0.01) titul(z, z.uvod ? orez(t / 0.8 + 0.4) * orez((kon - u) / 0.6) : a, u);
    // značka webu, denná doba a zdroj
    g.save(); g.textBaseline = 'alphabetic'; g.textAlign = 'right'; g.shadowColor = 'rgba(0,8,30,.75)'; g.shadowBlur = 9 * U; pismo(23 * U, 700); const R = P.W - 40 * U, y = (P.vysoke ? 70 : 52) * U; g.fillStyle = '#fff'; g.fillText('číslach.sk', R, y); const w1 = g.measureText('číslach.sk').width; g.fillStyle = '#ff7a78'; g.fillText('v', R - w1, y); const w2 = g.measureText('v').width; g.fillStyle = '#fff'; g.fillText('mesto', R - w1 - w2, y);
    pismo(18 * U, 600); g.fillStyle = '#ffe2a0'; g.fillText(HOD[D < 0.2 ? 0 : D < 0.55 ? 1 : D < 0.75 ? 2 : D < 0.88 ? 3 : 4], R, y + 28 * U); g.textAlign = P.vysoke ? 'left' : 'right'; pismo(13.5 * U, 500); g.fillStyle = 'rgba(255,255,255,.85)'; const zr = P.vysoke ? riadky(zdrojT, P.W - 80 * U) : [zdrojT]; zr.forEach((s, k) => g.fillText(s, P.vysoke ? 40 * U : R, P.H - (zr.length - k) * 18 * U + (P.vysoke ? -120 * U : 0))); g.restore();
  };
  return { trv, vety: [], miesta, snimka, kamera, rec: d.hlas && rec.length ? { s: d.hlas.s, kusy: rec } : undefined, otoc: (dx, dy) => { ruka.a -= dx * 0.006; ruka.b = orez(ruka.b + dy * 0.004, -0.4, 0.8); }, svet: S, zastavky: Z.map((z) => ({ t: z.zac + (z.uvod ? 0 : z.let * 0.6), n: z.koniec ? 'Noc' : z.nadpis })), zrus: () => S.zrus() };
}
