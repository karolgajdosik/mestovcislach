// Krajina pre 3D prelet: z otvorených máp (OpenFreeMap / OpenStreetMap) a výškového modelu postaví farebné mesto v Three.js.
// Podľa mapy sú pôdorysy a výšky domov, cesty, koľaje, voda, lesy a terén. Strechy, farby fasád, okná, stromy, autá a oblaky sú dokreslené.
// Pohyb áut, oblakov aj svetlo dňa sú čistou funkciou času, preto sa prelet dá posúvať aj nahrať ako film.
import * as T from 'three';
import { citaj, plocha, type Dlazdica } from './mvt';

const Z = 14, N14 = 2 ** Z, OBVOD = 40075016.686, PREV = 1.3;
export type Miesto = { n: string; p: [number, number]; druh?: 'kostol' | 'hrad' | '' };
export type Zdroje = { dlazdica: (z: number, x: number, y: number) => string; vyska: (z: number, x: number, y: number) => string; foto?: (z: number, x: number, y: number) => Promise<Blob | null>; detail?: Record<string, Pamiatka3D> };
export type Kvalita = { textura: number; stromy: number; tien: number; auta: number };
export const KVALITA: Record<'plna' | 'nizka', Kvalita> = { plna: { textura: 1024, stromy: 26000, tien: 4096, auta: 220 }, nizka: { textura: 512, stromy: 8000, tien: 2048, auta: 90 } };

import { Model3D, type Pamiatka3D } from './pamiatka-3d';
const orez = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const nah = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const nah2 = (x: number, y: number) => nah(x * 1.37 + y * 57.31);
const F = (h: number) => new T.Color(h);

/* ---------- deň: 0 = úsvit, 0.3 = poludnie, 0.65 = zlatá hodina, 0.82 = modrá hodina, 1 = noc ---------- */
type Den = { t: number; el: number; az: number; slnko: number; sila: number; hore: number; dole: number; obl: number; zem: number; oblS: number; hmla: number; noc: number; exp: number };
const DNI: Den[] = [
  { t: 0, el: 9, az: 95, slnko: 0xffb27a, sila: 2.03, hore: 0x4f86c6, dole: 0xffc9a3, obl: 0xbcd3f0, zem: 0x8f7f6a, oblS: 1.78, hmla: 0xf3c9ad, noc: 0.12, exp: 1.02 },
  { t: 0.16, el: 26, az: 120, slnko: 0xffe3b8, sila: 2.73, hore: 0x2f7fd6, dole: 0xcfe8f7, obl: 0xc4defa, zem: 0x9c9468, oblS: 2.02, hmla: 0xcfe3ee, noc: 0, exp: 1 },
  { t: 0.42, el: 44, az: 165, slnko: 0xfff3dc, sila: 3.04, hore: 0x2474d2, dole: 0xbfe2f6, obl: 0xc4defa, zem: 0xa09a6c, oblS: 2.09, hmla: 0xc6e0ef, noc: 0, exp: 0.98 },
  { t: 0.66, el: 17, az: 235, slnko: 0xffb765, sila: 2.96, hore: 0x4a78bd, dole: 0xffcf95, obl: 0xb9c6ea, zem: 0x9a7a55, oblS: 1.71, hmla: 0xf6cb9d, noc: 0.05, exp: 1.02 },
  { t: 0.8, el: 5, az: 256, slnko: 0xff7f55, sila: 1.64, hore: 0x33457f, dole: 0xff9c78, obl: 0x8d8fd0, zem: 0x5d4a63, oblS: 1.55, hmla: 0xd68f8f, noc: 0.55, exp: 1.06 },
  { t: 0.9, el: 20, az: 300, slnko: 0x7f9bff, sila: 0.58, hore: 0x101c4a, dole: 0x6a5c9c, obl: 0x5564b4, zem: 0x2a2a52, oblS: 1.47, hmla: 0x4a4a86, noc: 0.92, exp: 1.1 },
  { t: 1, el: 34, az: 320, slnko: 0x8fb0ff, sila: 0.55, hore: 0x070d28, dole: 0x263a78, obl: 0x40529c, zem: 0x1b2146, oblS: 1.4, hmla: 0x1d2b5c, noc: 1, exp: 1.12 },
];
const mixF = (a: number, b: number, q: number) => F(a).lerp(F(b), q);
function den(t: number) {
  let i = 0; while (i < DNI.length - 2 && t > DNI[i + 1].t) i++; const a = DNI[i], b = DNI[i + 1], q0 = orez((t - a.t) / (b.t - a.t)), q = q0 * q0 * (3 - 2 * q0), m = (x: number, y: number) => x + (y - x) * q;
  return { el: m(a.el, b.el), az: m(a.az, b.az), slnko: mixF(a.slnko, b.slnko, q), sila: m(a.sila, b.sila), hore: mixF(a.hore, b.hore, q), dole: mixF(a.dole, b.dole, q), obl: mixF(a.obl, b.obl, q), zem: mixF(a.zem, b.zem, q), oblS: m(a.oblS, b.oblS), hmla: mixF(a.hmla, b.hmla, q), noc: m(a.noc, b.noc), exp: m(a.exp, b.exp) };
}

/* ---------- farby ---------- */
const FASADY = [0xfff1d6, 0xf8dca6, 0xf4c78f, 0xf1b59b, 0xf6e3c8, 0xe9ecd2, 0xc9dfc0, 0xbfd9e6, 0xffffff, 0xf3cfc0, 0xe8c9d6, 0xffe08f].map(F);
const PANELAKY = [0xffffff, 0xf7e9c8, 0xf4d27e, 0xf0a67c, 0x9fcbe0, 0xa9d3a0, 0xf2f2ee].map(F);
const SKRIDLA = [0xe0704e, 0xd45d42, 0xec8a5c, 0xc9563f, 0xdd8560, 0xb9685a, 0xa9786a, 0x8b91a3].map(F);
const PLOCHE = [0xe3dccb, 0xcbd3d6, 0xe8cdb4, 0xb7cbbd, 0xd9c3b2, 0xc3d6a4, 0xe0d5d0].map(F);
/* skutočné mapové podklady: omietky a kameň v tlmených farbách, strechy a zem sú z leteckej snímky */
/** snímka presahuje mapový diel, aby strechy na jeho okraji mali z čoho brať farbu */
const PRESAH = 1 / 32;
const PRESVETLI = 'vec3 presvetli(vec3 c){float l=dot(c,vec3(.25,.65,.1));c.b*=mix(.52,.96,smoothstep(.01,.2,l));c.r*=mix(1.18,1.03,smoothstep(.01,.2,l));c.b=mix(min(c.b,c.g*.7),c.b,smoothstep(.02,.17,l));c=mix(pow(max(c,vec3(0.)),vec3(.56))*.74,c,smoothstep(.0,.42,l));float m=dot(c,vec3(.3,.59,.11));return max(vec3(0.),mix(vec3(m),c,1.04));}';
/** pamiatky, ktoré majú v skutočnosti kupolu */
const KUPOLY = new Set(['Synagóga v Trenčíne']);
const OMIETKY = [0xe6dfd0, 0xd9ccb2, 0xd4d1ca, 0xe2d4a9, 0xcbc3b6, 0xd3b698, 0xebe6dc, 0xc6cacc].map(F);
const POLIA = ['#a9d468', '#8fc95a', '#e8cf6a', '#dcb95c', '#c8d977', '#7dbb55', '#cfa36d', '#b9dc80', '#f0dd7d'];

type Vyska = { d: Float32Array; n: number };
type Tl = { x: number; y: number; d: Dlazdica };

export class Krajina {
  readonly S = new T.Scene(); readonly slnko = new T.DirectionalLight(0xffffff, 3); readonly obl = new T.HemisphereLight(0xffffff, 0x888888, 1);
  noc = 0; exp = 1;
  private lat0 = 0; private m = 1; private tx0 = 0; private ty0 = 0;
  private vys = new Map<string, Vyska>(); private U = { cas: { value: 0 }, noc: { value: 0 }, slnkoV: { value: new T.Vector3(0, 1, 0) }, slnkoF: { value: new T.Color() }, dole: { value: new T.Color() }, hore: { value: new T.Color() } };
  private auta: { o: T.InstancedMesh; sv: T.Points; trasy: { p: Float32Array; d: Float32Array; L: number }[]; k: { r: number; o: number; v: number; s: number }[] } | null = null;
  private vlaky: { o: T.InstancedMesh; trasy: { p: Float32Array; d: Float32Array; L: number }[] } | null = null;
  private oblaky: T.InstancedMesh | null = null; private balony: T.Group[] = []; private vtaky: T.InstancedMesh | null = null;
  private pevne: T.Object3D | null = null;
  private fotky = new Map<string, { c: HTMLCanvasElement; tx: T.CanvasTexture }>();
  /** podrobné modely pamiatok, okolo ktorých kamera obletí */
  readonly detail = new Map<string, Model3D>(); private vyrez = { value: new T.Vector4(0, 0, 0, 0) };
  /** kostoly a hrady s dokreslenou vežou: výška vrcholu pre kameru a popis */
  readonly vrchy = new Map<string, number>();
  constructor(public stred: [number, number], private z: Zdroje, private q: Kvalita) { this.vycentruj(stred); }
  private vycentruj(stred: [number, number]) {
    this.stred = stred; this.lat0 = stred[0]; this.m = (OBVOD * Math.cos((this.lat0 * Math.PI) / 180)) / N14; [this.tx0, this.ty0] = this.dl(stred);
  }
  private dl([la, lo]: [number, number]): [number, number] { const r = (la * Math.PI) / 180; return [((lo + 180) / 360) * N14, ((1 - Math.asinh(Math.tan(r)) / Math.PI) / 2) * N14]; }
  /** zemepisná poloha → metre okolo stredu (x na východ, z na juh) */
  xz(p: [number, number]): [number, number] { const [x, y] = this.dl(p); return [(x - this.tx0) * this.m, (y - this.ty0) * this.m]; }

  /* ---------- výšky ---------- */
  private async nacitajVysku(z: number, x: number, y: number) {
    const k = `${z}/${x}/${y}`; if (this.vys.has(k)) return;
    const b = await fetch(this.z.vyska(z, x, y), { mode: 'cors' }).then((r) => (r.ok ? r.blob() : Promise.reject(new Error('výšky')))), o = await createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }), c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(o, 0, 0); const a = g.getImageData(0, 0, 256, 256).data, d = new Float32Array(65536);
    for (let i = 0; i < 65536; i++) d[i] = a[i * 4] * 256 + a[i * 4 + 1] + a[i * 4 + 2] / 256 - 32768;
    this.vys.set(k, { d, n: 256 });
  }
  private h0 = 0;
  /** výška terénu v metroch scény */
  h(x: number, z: number): number {
    const tx = x / this.m + this.tx0, ty = z / this.m + this.ty0;
    for (const zz of [13, 11]) {
      const s = 2 ** (Z - zz), a = tx / s, b = ty / s, v = this.vys.get(`${zz}/${Math.floor(a)}/${Math.floor(b)}`); if (!v) continue;
      const px = orez((a - Math.floor(a)) * 256 - 0.5, 0, 254.999), py = orez((b - Math.floor(b)) * 256 - 0.5, 0, 254.999), i = Math.floor(px), j = Math.floor(py), u = px - i, w = py - j, d = v.d;
      return ((d[j * 256 + i] * (1 - u) + d[j * 256 + i + 1] * u) * (1 - w) + (d[(j + 1) * 256 + i] * (1 - u) + d[(j + 1) * 256 + i + 1] * u) * w - this.h0) * PREV;
    }
    return 0;
  }

  /* ---------- stavba ---------- */
  async postav(miesta: Miesto[], postup: (q: number) => void = () => {}, nazov = '') {
    const VR = ['landcover', 'landuse', 'park', 'water', 'waterway', 'transportation'];
    const tl = async (z: number, x: number, y: number, v: string[]): Promise<Tl | null> => { try { const r = await fetch(this.z.dlazdica(z, x, y)); if (!r.ok || r.status === 204) return null; return { x, y, d: citaj(new Uint8Array(await r.arrayBuffer()), new Set(v)) }; } catch { return null; } };
    // stred územia obce býva v poli alebo v lese, na mape je pri názve obce jej skutočný stred
    if (nazov) {
      const [x, y] = this.dl(this.stred), a = x / 4, b = y / 4, kde = [[Math.floor(a), Math.floor(b)], [Math.floor(a) + (a % 1 > 0.5 ? 1 : -1), Math.floor(b)], [Math.floor(a), Math.floor(b) + (b % 1 > 0.5 ? 1 : -1)], [Math.floor(a) + (a % 1 > 0.5 ? 1 : -1), Math.floor(b) + (b % 1 > 0.5 ? 1 : -1)]]; let naj = 7000, kam: [number, number] | null = null;
      for (const t of await Promise.all(kde.map(([i, j]) => tl(12, i, j, ['place'])))) for (const p of t?.d.place ?? []) if (p.t === 1 && (p.v['name:sk'] === nazov || p.v.name === nazov)) { const u = (t!.x + p.g[0][0] / 4096) * 4, v = (t!.y + p.g[0][1] / 4096) * 4, d = Math.hypot(u - x, v - y) * this.m; if (d < naj) { naj = d; kam = [(Math.atan(Math.sinh(Math.PI * (1 - (2 * v) / N14))) * 180) / Math.PI, (u / N14) * 360 - 180]; } }
      if (kam) this.vycentruj(kam);
    }
    const blizke = new Set<string>(), polomer = (p: [number, number], r: number) => { const [x, y] = this.dl(p); for (let i = Math.floor(x - r); i <= Math.floor(x + r); i++) for (let j = Math.floor(y - r); j <= Math.floor(y + r); j++) blizke.add(`${i}/${j}`); };
    polomer(this.stred, 1.35); for (const m of miesta) polomer(m.p, 0.85);
    const bl = [...blizke].map((k) => k.split('/').map(Number) as [number, number]);
    const cx = Math.floor(this.tx0 / 4), cy = Math.floor(this.ty0 / 4), dalekoZ12: [number, number][] = []; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) dalekoZ12.push([cx + i, cy + j]);
    const v13 = new Set(bl.map(([x, y]) => `${x >> 1}/${y >> 1}`)), v11 = new Set(dalekoZ12.map(([x, y]) => `${x >> 1}/${y >> 1}`));
    let hotovo = 0; const spolu = bl.length + dalekoZ12.length + v13.size + v11.size, krok = <X,>(p: Promise<X>) => p.finally(() => postup((++hotovo / spolu) * 0.6));
    const [, , T14, T12] = await Promise.all([
      Promise.all([...v13].map((k) => { const [x, y] = k.split('/').map(Number); return krok(this.nacitajVysku(13, x, y).catch(() => {})); })),
      Promise.all([...v11].map((k) => { const [x, y] = k.split('/').map(Number); return krok(this.nacitajVysku(11, x, y).catch(() => {})); })),
      Promise.all(bl.map(([x, y]) => krok(tl(14, x, y, [...VR, 'building', 'poi'])))), Promise.all(dalekoZ12.map(([x, y]) => krok(tl(12, x, y, VR)))),
    ]);
    const t14 = T14.filter((t): t is Tl => !!t); if (!t14.length) throw new Error('mapa');
    this.h0 = this.h(0, 0) / PREV;
    this.svetlo(); this.obloha();
    const pauza = () => new Promise<void>((r) => setTimeout(r)); let k = 0;
    if (this.z.foto && this.z.detail) for (const m of miesta) { const d = this.z.detail[m.n]; if (!d) continue; const D = new Model3D(d, this.xz(d.stred), (x, z) => this.h(x, z)); this.detail.set(m.n, D); }
    if (this.z.foto) await this.nacitajFotky(miesta, t14, T12.filter((t): t is Tl => !!t), postup);
    for (const t of T12) { if (t) this.teren(t, 4, blizke); if (k++ % 4 === 3) await pauza(); } postup(0.68);
    if (!this.z.foto) this.opravMiesta(miesta, t14);
    const siroke = new Set<string>(); polomerSet(this.dl(this.stred), 1.35, siroke); for (const m of miesta) polomerSet(this.dl(m.p), 0.5, siroke);
    const maska: { t: Tl; m: Uint8ClampedArray }[] = [];
    for (const t of t14) { maska.push({ t, m: this.teren(t, 1, null, siroke.has(`${t.x}/${t.y}`))! }); postup(0.68 + (0.14 * maska.length) / t14.length); await pauza(); }
    for (const t of t14) { const ine = new Set<number>(); this.domy(t, miesta, 0, ine); for (const b of ine) this.domy(t, miesta, b); await pauza(); } postup(0.92);
    if (this.z.foto) { this.stromyZFotky(maska, miesta); for (const D of this.detail.values()) await this.postavDetail(D); postup(1); return; }
    this.stromy(maska, miesta); this.doprava(t14); await pauza(); this.nebo(); postup(1);
  }

  /* ---------- skutočné letecké snímky ---------- */
  private async nacitajFotky(miesta: Miesto[], t14: Tl[], t12: Tl[], postup: (q: number) => void) {
    this.opravMiesta(miesta, t14);
    const blob = (z: number, x: number, y: number) => this.z.foto!(z, x, y).then((b) => (b ? createImageBitmap(b) : null)).catch(() => null);
    const praca: (() => Promise<void>)[] = [], ciele = miesta.map((m) => ({ p: this.xz(m.p), r: m.druh === 'hrad' ? 330 : 240 }));
    const priprav = (t: Tl, s: number, z: number, R: number) => {
      const zt = s === 4 ? 12 : 14, n = 2 ** (z - zt), c = document.createElement('canvas'); c.width = c.height = R; const g = c.getContext('2d', { willReadFrequently: true })!, e = s === 1 ? PRESAH : 0, k = R / (n * (1 + 2 * e)), o0 = n * e, l = e ? 1 : 0; g.fillStyle = '#5d6b4c'; g.fillRect(0, 0, R, R);
      for (let j = -l; j < n + l; j++) for (let i = -l; i < n + l; i++) praca.push(async () => { const o = await blob(z, t.x * n + i, t.y * n + j); if (o) g.drawImage(o, (i + o0) * k, (j + o0) * k, k + 0.6, k + 0.6); });
      this.fotky.set(`${s}/${t.x}/${t.y}`, { c, tx: null as any }); return { g, k: k / 2, n: n * 2, o: o0 * 2, z: z + 1 };
    };
    const cx = this.tx0 / 4, cy = this.ty0 / 4, detail: (() => Promise<void>)[] = [];
    for (const t of t12) { const b = Math.hypot(t.x + 0.5 - cx, t.y + 0.5 - cy) < 1.6; priprav(t, 4, b ? 14 : 13, b ? 1024 : 512); }
    for (const t of t14) {
      const x0 = (t.x - this.tx0) * this.m, z0 = (t.y - this.ty0) * this.m, blizko = ciele.some((q) => q.p[0] > x0 - q.r && q.p[0] < x0 + this.m + q.r && q.p[1] > z0 - q.r && q.p[1] < z0 + this.m + q.r), stredne = Math.hypot(x0 + this.m / 2, z0 + this.m / 2) < this.m * 1.3;
      if (!blizko) { priprav(t, 1, stredne ? 17 : 16, stredne ? 2048 : 1024); continue; }
      const D = priprav(t, 1, 17, this.q.textura >= 1024 ? 4096 : 2048), w = this.m / D.n;
      for (let j = 0; j < D.n; j++) for (let i = 0; i < D.n; i++) { const x = x0 + (i + 0.5) * w, y = z0 + (j + 0.5) * w; if (ciele.some((q) => Math.hypot(q.p[0] - x, q.p[1] - y) < q.r)) detail.push(async () => { const o = await blob(D.z, t.x * D.n + i, t.y * D.n + j); if (o) D.g.drawImage(o, (i + D.o) * D.k, (j + D.o) * D.k, D.k + 0.6, D.k + 0.6); }); }
    }
    let h = 0; const spolu = praca.length + detail.length; for (const rad of [praca, detail]) await Promise.all(Array.from({ length: 8 }, async () => { for (let p = rad.shift(); p; p = rad.shift()) { await p(); postup(0.6 + (0.08 * ++h) / spolu); } }));
    for (const f of this.fotky.values()) { f.tx = new T.CanvasTexture(f.c); f.tx.colorSpace = T.SRGBColorSpace; f.tx.anisotropy = 12; }
  }

  /** v ktorých výrezoch bod leží: bit za každú pamiatku. Domy a stromy z výrezov sú osobitne, aby sa dali skryť, keď ich nahradí model. */
  private vyrezy(x: number, z: number) { let b = 0, i = 0; for (const D of this.detail.values()) { if (Math.hypot(x - D.x, z - D.z) < D.R - 1) b |= 1 << i; i++; } return b; }
  private skryvane: { o: T.Object3D; b: number }[] = []; private aktivny: Model3D | null | undefined;
  /** vo svete je naraz len jeden podrobný model, ostatné miesta ukazujú bežné mesto */
  aktivuj(D: Model3D | null) { if (this.aktivny === D) return; this.aktivny = D; let bit = 0, i = 0; for (const M of this.detail.values()) { M.G.visible = M === D; if (M === D) bit = 1 << i; i++; } for (const s of this.skryvane) s.o.visible = !(s.b & bit); this.vyrez.value.set(D?.x ?? 0, D?.z ?? 0, D ? D.R - 1.5 : 0, D ? 1 : 0); }
  /** snímka v najväčšom priblížení (asi 20 cm na bod) len pre výrez pamiatky */
  private async postavDetail(D: Model3D) {
    const pol = D.R + 2, n = Math.min(this.q.textura >= 1024 ? 2048 : 1024, 2 ** Math.ceil(Math.log2((2 * pol) / 0.2))), c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d', { willReadFrequently: true })!, k = 32, a0 = ((D.x - pol) / this.m + this.tx0) * k, b0 = ((D.z - pol) / this.m + this.ty0) * k, sir = ((2 * pol) / this.m) * k, px = n / sir, praca: (() => Promise<void>)[] = [];
    for (let i = Math.floor(a0); i < a0 + sir; i++) for (let j = Math.floor(b0); j < b0 + sir; j++) praca.push(async () => { const o = await this.z.foto!(19, i, j).then((b) => (b ? createImageBitmap(b) : null)).catch(() => null); if (o) g.drawImage(o, (i - a0) * px, (j - b0) * px, px + 0.6, px + 0.6); });
    await Promise.all(Array.from({ length: 6 }, async () => { for (let p = praca.shift(); p; p = praca.shift()) await p(); })); D.postav(c, pol, PRESVETLI); this.S.add(D.G);
  }
  /** Stromy stoja tam, kde ich vidno na snímke, a majú z nej farbu. */
  private stromyZFotky(ts: { t: Tl; m: Uint8ClampedArray }[], miesta: Miesto[]) {
    const zast = [[0, 0], ...miesta.map((m) => this.xz(m.p))], A: number[][] = [], n = 512, k = this.m / n;
    for (const { t, m: les } of ts) {
      const f = this.fotky.get(`1/${t.x}/${t.y}`); if (!f) continue; const x0 = (t.x - this.tx0) * this.m, z0 = (t.y - this.ty0) * this.m, c = document.createElement('canvas'), b = document.createElement('canvas'); c.width = c.height = b.width = b.height = n;
      const g = c.getContext('2d', { willReadFrequently: true })!, w = b.getContext('2d', { willReadFrequently: true })!; g.imageSmoothingQuality = 'high'; const po = (f.c.width * PRESAH) / (1 + 2 * PRESAH), pw = f.c.width / (1 + 2 * PRESAH); g.drawImage(f.c, po, po, pw, pw, 0, 0, n, n); w.scale(n / 4096, n / 4096); w.lineWidth = 14; w.strokeStyle = w.fillStyle = '#fff'; for (const p of t.d.building ?? []) if (p.t === 3) { w.beginPath(); for (const r of p.g) { w.moveTo(r[0], r[1]); for (let i = 2; i < r.length; i += 2) w.lineTo(r[i], r[i + 1]); w.closePath(); } w.fill('evenodd'); w.stroke(); }
      const a = g.getImageData(0, 0, n, n).data, d = w.getImageData(0, 0, n, n).data;
      for (let j = 1; j < n; j += 2) for (let i = 1; i < n; i += 2) {
        const o = (j * n + i) * 4, R = a[o], G = a[o + 1], B = a[o + 2], j0 = 0.3 * R + 0.59 * G + 0.11 * B; if (d[o] || ((G < R * 1.02 || G < B * 1.04 || j0 > 92 || j0 < 26) && !(les[(j >> 1) * 256 + (i >> 1)] > 200 && j0 < 92))) continue;
        const x = x0 + (i + nah2(i, j) * 1.6) * k, z = z0 + (j + nah2(j, i) * 1.6) * k, v = Math.min(...zast.map((q) => Math.hypot(x - q[0], z - q[1]))); if (v > 1500 || nah2(x, z) > (v < 520 ? 1 : 1 - (v - 520) / 1000)) continue; const u = 1 + 0.9 * orez(1 - j0 / 70); A.push([x, z, (R * u) * 0.72 + 34, (G * u) * 0.72 + 28, (B * u) * 0.45 + 12, v, this.vyrezy(x, z)]);
      }
    }
    A.sort((a, b) => a[5] - b[5]); A.length = Math.min(A.length, this.q.stromy); if (!A.length) return;
    const koruna = (r: number, x: number, y: number, z: number) => { const g = new T.IcosahedronGeometry(r * 1.14, 0), p = g.getAttribute('position'), nn = g.getAttribute('normal'); for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), c = p.getZ(i), q = 1 + 0.16 * Math.sin(a * 2.3 + b * 3.1) * Math.sin(c * 2.7 + b * 1.7); p.setXYZ(i, a * q + x, b * q * 0.95 + y, c * q + z); const l = Math.hypot(a, b + r * 0.5, c); const w = 0.35 * (nah2(a * 5, c * 7 + b) - 0.5); nn.setXYZ(i, a / l + w, (b + r * 0.5) / l, c / l - w); } return g; };
    // stromov sú desaťtisíce, preto má každý len pár plôch; podrobné stromy má iba okolie pamiatky
    const cs = [[1.95, 0.1, 5.6, 0.1], [1.75, 1.05, 4.4, 0.8], [1.75, -1.0, 4.4, -0.6]].map(([r, x, y, z]) => koruna(r, x, y, z)), P = new Float32Array(cs.reduce((s, g) => s + g.getAttribute('position').array.length, 0)), N = new Float32Array(P.length), C = new Float32Array(P.length); let i0 = 0;
    for (const g of cs) { const p = g.getAttribute('position').array; P.set(p, i0); N.set(g.getAttribute('normal').array, i0); i0 += p.length; } for (let i = 0; i < P.length; i += 3) C.fill((0.5 + 0.42 * orez((P[i + 1] - 2.8) / 4.4)) * (0.72 + 0.5 * nah2(P[i] * 3.1, P[i + 2] * 2.7 + P[i + 1])), i, i + 3);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('color', new T.BufferAttribute(C, 3));
    const mt = new T.MeshLambertMaterial({ vertexColors: true }), d = new T.Object3D(), f = new T.Color(); const casti = new Map<string, number[][]>(); for (const a of A) { const k = `${a[6]}/${Math.floor(a[0] / 700)}/${Math.floor(a[1] / 700)}`; casti.get(k)?.push(a) ?? casti.set(k, [a]); }
    for (const V of casti.values()) { const b = V[0][6], o = new T.InstancedMesh(g, mt, V.length); V.forEach(([x, z, R, G, B], i) => { const q = nah2(x, z), s = 0.75 + q * 0.6; d.position.set(x, this.h(x, z) - 1.2, z); d.rotation.set(0, q * 40, 0); d.scale.set(s, s * (0.85 + nah(q * 71) * 0.5), s); d.updateMatrix(); o.setMatrixAt(i, d.matrix); const j = 1.12 + nah(q * 9) * 0.22; o.setColorAt(i, f.setRGB(Math.min(1, (R * j) / 255), Math.min(1, (G * j) / 255), Math.min(1, (B * j) / 255), T.SRGBColorSpace)); });
      o.castShadow = this.q.stromy > 10000; o.receiveShadow = true; o.computeBoundingSphere(); this.S.add(o); if (b) this.skryvane.push({ o, b }); }
  }

  /** Wikidata má pri časti pamiatok polohu vedľa. Keď je na mape v okolí objekt s rovnakým menom, platí poloha z mapy. */
  private opravMiesta(miesta: Miesto[], ts: Tl[]) {
    const V = /^(kostol|chram|katedral|bazilik|konkatedral|kaplnk|kaplick|farsk|rimsk|grecko|svat|sv|hrad|zamok|kastiel|nazov|mest|star|nov)/;
    const slova = (n: string) => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\([^)]*\)| v [a-z ]+$/g, '').split(/[^a-z]+/).filter((x) => x.length > 2 && !V.test(x)).map((x) => x.slice(0, 5));
    const B: { s: string[]; p: [number, number]; k: boolean; h: boolean; z: boolean }[] = [];
    for (const t of ts) for (const b of t.d.poi ?? []) if (b.t === 1 && /place_of_worship|castle|attraction|monument|museum/.test(String(b.v.class))) { const n = String(b.v['name:sk'] ?? b.v.name ?? ''); B.push({ s: slova(n), p: [t.x + b.g[0][0] / 4096, t.y + b.g[0][1] / 4096], k: b.v.class === 'place_of_worship', h: b.v.class === 'castle', z: /synag/i.test(n) }); }
    for (const m of miesta) {
      const s = slova(m.n), [x, y] = this.dl(m.p), z = /synag/i.test(m.n), dl = (b: { p: [number, number] }) => Math.hypot(b.p[0] - x, b.p[1] - y) * this.m; if (!s.length) continue;
      const naj = B.filter((b) => (m.druh === 'kostol' ? b.k && !b.z : m.druh === 'hrad' ? b.h : z ? b.z : !b.k) && b.s.length && (s.length <= b.s.length ? s.every((w) => b.s.includes(w)) : b.s.every((w) => s.includes(w)))).sort((a, b) => dl(a) - dl(b))[0];
      if (naj && dl(naj) > 45 && dl(naj) < 1200) m.p = [(Math.atan(Math.sinh(Math.PI * (1 - (2 * naj.p[1]) / N14))) * 180) / Math.PI, (naj.p[0] / N14) * 360 - 180];
    }
  }

  private svetlo() {
    const s = this.slnko; s.castShadow = true; s.shadow.mapSize.set(this.q.tien, this.q.tien); s.shadow.bias = -0.0004; s.shadow.normalBias = 1.2; this.S.add(s, s.target, this.obl); s.layers.enable(1); this.obl.layers.enable(1); this.S.fog = new T.Fog(0xffffff, 2500, 15000);
  }
  private obloha() {
    const m = new T.Mesh(new T.SphereGeometry(16000, 48, 24), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: { hore: this.U.hore, dole: this.U.dole, noc: this.U.noc, s: this.U.slnkoV, sf: this.U.slnkoF, cas: this.U.cas },
      vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 p;uniform vec3 hore,dole,s,sf;uniform float noc,cas;float hh(vec3 q){return fract(sin(dot(q,vec3(12.9898,78.233,37.719)))*43758.5453);}
      void main(){vec3 d=normalize(p);vec3 c=mix(dole,hore,pow(clamp(d.y*1.7+.02,0.,1.),.55));float q=max(dot(d,s),0.);c+=sf*(pow(q,900.)*6.*(1.-noc)+pow(q,60.)*.35+pow(q,8.)*.16)*(1.-noc*.7);
      if(noc>.5){vec3 g=floor(d*170.);float r=hh(g);vec3 f=fract(d*170.)-.5;c+=vec3(.8,.9,1.)*step(.9965,r)*smoothstep(.32,.05,length(f))*(noc-.5)*2.4*smoothstep(.02,.25,d.y)*(.7+.3*sin(cas*2.+r*900.));}
      gl_FragColor=vec4(c,1.);}` })); m.renderOrder = -10; m.frustumCulled = false; m.name = 'obloha'; this.S.add(m);
  }

  /** Kus terénu s namaľovanou mapou. s = koľko dlaždíc úrovne 14 má na šírku (1 blízko, 4 v diaľke). Vráti masku pre stromy. */
  private teren(t: Tl, s: number, vynechaj: Set<string> | null, jemne = true): Uint8ClampedArray | null {
    const R = s === 1 ? (jemne ? this.q.textura : this.q.textura / 2) : 512, { mapa, svit, maska } = this.maluj(t, s, R), n = s === 1 ? (jemne ? 72 : 48) : 64, x0 = (t.x * s - this.tx0) * this.m, z0 = (t.y * s - this.ty0) * this.m, w = this.m * s;
    const e0 = s === 1 && this.fotky.has(`1/${t.x}/${t.y}`) ? PRESAH : 0, p: number[] = [], u: number[] = [], ix: number[] = [], ok = (n + 1) * (n + 1);
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const x = x0 + (w * i) / n, z = z0 + (w * j) / n; p.push(x, this.h(x, z), z); u.push((i / n + e0) / (1 + 2 * e0), 1 - (j / n + e0) / (1 + 2 * e0)); }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { if (vynechaj && vynechaj.has(`${t.x * 4 + Math.floor((i * 4) / n)}/${t.y * 4 + Math.floor((j * 4) / n)}`)) continue; const a = j * (n + 1) + i, b = a + n + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); }
    // lem nadol zakryje škáry medzi kusmi s rôznou hustotou
    const lem = (a: number[]) => { let pr = -1; for (const i of a) { const k = p.length / 3; p.push(p[i * 3], p[i * 3 + 1] - 45, p[i * 3 + 2]); u.push(u[i * 2], u[i * 2 + 1]); if (pr >= 0) ix.push(pr, k - 1, i, i, k - 1, k, i, k - 1, pr, k, k - 1, i); pr = i; } };
    if (s === 1) { const r = Array.from({ length: n + 1 }, (_, i) => i); lem(r); lem(r.map((i) => n * (n + 1) + i)); lem(r.map((i) => i * (n + 1))); lem(r.map((i) => i * (n + 1) + n)); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setIndex(ix);
    const nn = new Float32Array(p.length), e = w / n; for (let i = 0; i < p.length / 3; i++) { const q = i < ok ? i : i, x = p[q * 3], z = p[q * 3 + 2], a = this.h(x - e, z) - this.h(x + e, z), b = this.h(x, z - e) - this.h(x, z + e), l = Math.hypot(a, 2 * e, b); nn[i * 3] = a / l; nn[i * 3 + 1] = (2 * e) / l; nn[i * 3 + 2] = b / l; if (this.fotky.size) { const y = nn[i * 3 + 1] + 1.6, m = Math.hypot(nn[i * 3], y, nn[i * 3 + 2]); nn[i * 3] /= m; nn[i * 3 + 1] = y / m; nn[i * 3 + 2] /= m; } } g.setAttribute('normal', new T.BufferAttribute(nn, 3));
    const tx = this.fotky.get(`${s}/${t.x}/${t.y}`)?.tx ?? new T.CanvasTexture(mapa); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8; const sv = new T.CanvasTexture(svit); sv.anisotropy = 4;
    const mt = new T.MeshLambertMaterial({ map: tx }), U = this.U;
    mt.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { svit: { value: sv }, vyrez: this.vyrez, cas: U.cas, noc: U.noc, slV: U.slnkoV, slF: U.slnkoF, dole: U.dole, hore: U.hore });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;uniform sampler2D svit;uniform float cas,noc;uniform vec3 slV,slF,dole,hore;
        float hv(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float sv(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hv(i),hv(i+vec2(1.,0.)),f.x),mix(hv(i+vec2(0.,1.)),hv(i+1.),f.x),f.y);}float vl(vec2 p){return sv(p*.09+vec2(cas*.35,cas*.2))*.9+sv(p*.23-vec2(cas*.5,-cas*.3))*.5;}`)
        .replace('#include <fog_fragment>', `vec3 mm=texture2D(svit,(vMapUv-.5)*${(1 + 2 * e0).toFixed(5)}+.5).rgb;
        if(mm.g>.02){vec3 V=normalize(cameraPosition-vW);float e=1.5,a=vl(vW.xz),dx=vl(vW.xz+vec2(e,0.))-a,dz=vl(vW.xz+vec2(0.,e))-a;vec3 nw=normalize(vec3(-dx*.5,1.,-dz*.5));vec3 r=reflect(-V,nw);float fr=.12+.88*pow(1.-clamp(dot(nw,V),0.,1.),4.);
          vec3 ob=mix(dole,hore,clamp(r.y*1.4,0.,1.));vec3 vo=mix(gl_FragColor.rgb*.75,ob,clamp(fr,0.,.85))+slF*pow(max(dot(r,slV),0.),160.)*1.6*(1.-noc*.6);gl_FragColor.rgb=mix(gl_FragColor.rgb,vo,clamp(mm.g*1.2,0.,1.));}
        gl_FragColor.rgb+=(vec3(1.,.55,.2)*min(mm.r,.75)*mix(.55,1.,mm.r)*.95+vec3(1.,.66,.36)*mm.b*.13)*noc*(1.-mm.g);\n#include <fog_fragment>`);
    };
    if (this.fotky.size) { const z = mt.onBeforeCompile; mt.customProgramCacheKey = () => `zemFoto${e0}`; mt.onBeforeCompile = (sh, r) => { z.call(mt, sh, r); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\n${PRESVETLI}`).replace('#include <map_fragment>', `#include <map_fragment>\nif(vyrez.w>.5&&distance(vW.xz,vyrez.xy)<vyrez.z)discard;\ndiffuseColor.rgb=presvetli(diffuseColor.rgb);{float lz=dot(diffuseColor.rgb,vec3(.3,.59,.11));vec3 z=mix(diffuseColor.rgb,vec3(1.02,1.06,.62)*lz*1.05,(1.-smoothstep(.1,.3,lz))*.85);diffuseColor.rgb=mix(z,diffuseColor.rgb,smoothstep(.02,.2,texture2D(svit,(vMapUv-.5)*${(1 + 2 * e0).toFixed(5)}+.5).g));}`).replace('uniform sampler2D svit;', 'uniform sampler2D svit;uniform vec4 vyrez;'); }; }
    const o = new T.Mesh(g, mt); o.receiveShadow = true; this.S.add(o); return maska;
  }

  private maluj(t: Tl, s: number, R: number) {
    const c = document.createElement('canvas'); c.width = c.height = R; const g = c.getContext('2d')!, k = R / 4096, mp = (4096 / this.m) / s; // mp = jednotiek dlaždice na meter
    const cesta = (gg: CanvasRenderingContext2D, r: number[][], zavri: boolean) => { gg.beginPath(); for (const a of r) { gg.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) gg.lineTo(a[i], a[i + 1]); if (zavri) gg.closePath(); } };
    const plochy = (v: string, f: (p: any) => string | null) => { for (const p of t.d[v] ?? []) { if (p.t !== 3) continue; const x = f(p.v); if (x) { cesta(g, p.g, true); g.fillStyle = x; g.fill(); } } };
    g.scale(k, k); g.lineJoin = g.lineCap = 'round'; g.fillStyle = '#9fcf66'; g.fillRect(-9, -9, 4114, 4114);
    // lúky: jemné škvrny, polia: pásy rôznych plodín (poloha v metroch, aby nadväzovali medzi dlaždicami)
    const X0 = t.x * s * this.m, Y0 = t.y * s * this.m, W = this.m * s, zaplata = (bw: number, bh: number, uh: number, farba: (a: number, b: number) => string | null) => {
      g.save(); g.scale(mp, mp); g.translate(-X0, -Y0); const co = Math.cos(uh), si = Math.sin(uh), rohy = [[X0, Y0], [X0 + W, Y0], [X0, Y0 + W], [X0 + W, Y0 + W]].map(([x, y]) => [x * co + y * si, -x * si + y * co]); g.rotate(uh);
      const a0 = Math.floor(Math.min(...rohy.map((r) => r[0])) / bw), a1 = Math.ceil(Math.max(...rohy.map((r) => r[0])) / bw), b0 = Math.floor(Math.min(...rohy.map((r) => r[1])) / bh), b1 = Math.ceil(Math.max(...rohy.map((r) => r[1])) / bh);
      for (let a = a0; a < a1; a++) for (let b = b0; b < b1; b++) { const f = farba(a, b); if (f) { g.fillStyle = f; g.fillRect(a * bw + (b & 1) * bw * 0.4, b * bh, bw + 1, bh + 1); } } g.restore();
    };
    zaplata(90, 60, 0.4, (a, b) => { const q = nah2(a, b); return q < 0.3 ? 'rgba(130,195,85,.35)' : q > 0.75 ? 'rgba(205,222,120,.3)' : null; });
    const LC: Record<string, string> = { wood: '#5fa152', wetland: '#86bf86', rock: '#c9c4b8', sand: '#f0dfa8', ice: '#f4fbff', grass: '#97d164' };
    const pole = (t.d.landcover ?? []).filter((p) => p.t === 3 && p.v.class === 'farmland');
    if (pole.length) { g.save(); g.beginPath(); for (const p of pole) for (const a of p.g) { g.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); } g.clip(); zaplata(420, 130, 0.32, (a, b) => POLIA[Math.floor(nah2(a + 9, b) * POLIA.length)]); if (s === 1) zaplata(14, 130, 0.32, (a, b) => (a & 1 && nah2(Math.floor(a / 30) + 9, b) > 0.4 ? 'rgba(90,110,30,.09)' : null)); g.restore(); }
    plochy('landuse', (v) => ({ residential: '#c5dc94', suburb: '#c5dc94', quarter: '#c5dc94', neighbourhood: '#c5dc94', commercial: '#ecd9bd', retail: '#f3d3b8', industrial: '#d5d3da', railway: '#cfc6bd', school: '#f1dfa3', university: '#f1dfa3', college: '#f1dfa3', kindergarten: '#f7d9a0', hospital: '#f6cfc9', cemetery: '#9ec98a', stadium: '#8fd46b', pitch: '#74c95d', playground: '#f3cf8c', quarry: '#cfc3ae' } as Record<string, string>)[v.class] ?? null);
    plochy('landcover', (v) => (v.class === 'farmland' ? null : LC[v.class] ?? null));
    plochy('park', (v) => (s === 1 && !/protected|national|nature|landscape/i.test(String(v.class)) ? '#86cc62' : null));
    if (s === 1) for (const p of t.d.landcover ?? []) if (p.v.class === 'wood') { cesta(g, p.g, true); g.strokeStyle = 'rgba(70,130,60,.35)'; g.lineWidth = 9 * mp; g.stroke(); }
    // maska svetla: R lampy pri cestách, G voda, B zástavba
    const c2 = document.createElement('canvas'); c2.width = c2.height = R / 2; const q = c2.getContext('2d')!; q.scale(k / 2, k / 2); q.lineJoin = q.lineCap = 'round'; q.fillStyle = '#000'; q.fillRect(0, 0, 4096, 4096); q.globalCompositeOperation = 'lighter';
    for (const p of t.d.landuse ?? []) if (p.t === 3 && /residential|commercial|retail|industrial/.test(String(p.v.class))) { cesta(q, p.g, true); q.fillStyle = 'rgba(0,0,150,1)'; q.fill(); }
    for (const p of t.d.water ?? []) if (p.t === 3) { for (const [gg, f] of [[g, '#3fa9dd'], [q, '#0f0']] as const) { cesta(gg, p.g, true); gg.fillStyle = f; gg.fill(); } cesta(g, p.g, true); g.strokeStyle = '#a8dcef'; g.lineWidth = 3 * mp; g.stroke(); }
    for (const p of t.d.waterway ?? []) if (p.t === 2 && !p.v.brunnel) { const w = ({ river: 12, canal: 9, stream: 3 } as Record<string, number>)[String(p.v.class)] ?? 2.5; for (const [gg, f] of [[g, '#4db2e2'], [q, '#0f0']] as const) { cesta(gg, p.g, false); gg.strokeStyle = f; gg.lineWidth = w * mp; gg.stroke(); } }
    // cesty od najmenších po najväčšie
    const SIR: Record<string, [number, string, number]> = { motorway: [20, '#ffd27a', 1], trunk: [15, '#ffd98c', 1], primary: [13, '#ffe4a3', 1], secondary: [11, '#fff0c4', 0.95], tertiary: [9, '#fff8e3', 0.85], minor: [7, '#fbf5ea', 0.62], service: [4.4, '#f3ecdf', 0.25], track: [3, '#dcc79a', 0], path: [2.4, '#efe0b9', 0.1], pedestrian: [6, '#f7ead6', 0.5] };
    const por = Object.keys(SIR).reverse(), ce = (t.d.transportation ?? []).filter((p) => p.t === 2 && p.v.brunnel !== 'tunnel').map((p) => ({ p, c: String(p.v.class) })).filter((p) => SIR[p.c] && (s === 1 || por.indexOf(p.c) > 5)).sort((a, b) => por.indexOf(a.c) - por.indexOf(b.c)), zv = s === 1 ? 1 : 1.7;
    for (const p of t.d.transportation ?? []) if (p.t === 3) { cesta(g, p.g, true); g.fillStyle = '#f7ecd9'; g.fill(); }
    if (s === 1) for (const { p, c: cl } of ce) if (cl !== 'track' && cl !== 'path') { cesta(g, p.g, false); g.strokeStyle = 'rgba(120,105,80,.42)'; g.lineWidth = (SIR[cl][0] + 2.6) * mp; g.stroke(); }
    for (const { p, c: cl } of ce) { cesta(g, p.g, false); g.strokeStyle = SIR[cl][1]; g.lineWidth = SIR[cl][0] * mp * zv; g.stroke(); if (SIR[cl][2] > 0.8 && s === 1) { g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 0.7 * mp; g.setLineDash([7 * mp, 8 * mp]); g.stroke(); g.setLineDash([]); } }
    for (const { p, c: cl } of ce) { const z = SIR[cl][2]; if (!z) continue; for (const [w, a] of [[26, 0.1], [13, 0.16], [5, 0.3]]) { cesta(q, p.g, false); q.strokeStyle = `rgba(255,0,0,${a * z})`; q.lineWidth = (w + SIR[cl][0] * 0.6) * mp * (s === 1 ? 1 : 1.5); q.stroke(); } }
    for (const p of t.d.transportation ?? []) if (p.t === 2 && p.v.class === 'rail' && p.v.brunnel !== 'tunnel' && (s === 1 || p.v.subclass === 'rail')) { cesta(g, p.g, false); g.strokeStyle = '#a99a8c'; g.lineWidth = 5 * mp * zv; g.stroke(); if (s === 1) { g.strokeStyle = '#5d5a62'; g.lineWidth = 2.2 * mp; g.setLineDash([1.6 * mp, 1.8 * mp]); g.stroke(); g.setLineDash([]); } }
    let maska: Uint8ClampedArray | null = null;
    if (s === 1) {
      const c3 = document.createElement('canvas'); c3.width = c3.height = 256; const w = c3.getContext('2d', { willReadFrequently: true })!; w.scale(1 / 16, 1 / 16); w.lineJoin = 'round'; const vypln = (v: string, f: (p: any) => number) => { for (const p of t.d[v] ?? []) { const a = p.t === 3 ? f(p.v) : -1; if (a >= 0) { cesta(w, p.g, true); w.fillStyle = `rgb(${a},0,0)`; w.fill(); } } };
      w.fillStyle = 'rgb(9,0,0)'; w.fillRect(0, 0, 4096, 4096); vypln('landuse', (v) => (/residential|suburb|quarter|neigh/.test(v.class) ? 48 : /cemetery/.test(v.class) ? 95 : /industrial|commercial|retail|railway/.test(v.class) ? 12 : /pitch|stadium/.test(v.class) ? 0 : 40)); vypln('landcover', (v) => ({ wood: 255, farmland: 2, wetland: 70, grass: 32 } as Record<string, number>)[v.class] ?? 0); vypln('park', (v) => (/protected|national|nature|landscape/i.test(String(v.class)) ? -1 : 105)); vypln('water', () => 0); vypln('building', () => 0);
      w.strokeStyle = '#000'; for (const { p, c: cl } of ce) { cesta(w, p.g, false); w.lineWidth = (SIR[cl][0] + 5) * mp; w.stroke(); } for (const p of t.d.transportation ?? []) if (p.t === 2 && p.v.class === 'rail') { cesta(w, p.g, false); w.lineWidth = 12 * mp; w.stroke(); }
      const a = w.getImageData(0, 0, 256, 256).data; maska = new Uint8ClampedArray(65536); for (let i = 0; i < 65536; i++) maska[i] = a[i * 4];
    }
    return { mapa: c, svit: c2, maska };
  }

  /* ---------- domy ---------- */
  private matDomu: T.MeshLambertMaterial | null = null;
  private material() {
    if (this.matDomu) return this.matDomu; const U = this.U, m = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { noc: U.noc, dole: U.dole });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 okno;attribute float pam;varying vec4 vO;varying float vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=okno;vP=pam;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vO;varying float vP;uniform float noc;uniform vec3 dole;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat svetO=0.;vec3 farO=vec3(0.);')
        .replace('#include <color_fragment>', `#include <color_fragment>
        if(vO.w>0.&&vO.y>0.4&&vO.y<vO.z-.5){vec2 g=vec2(vO.x/2.7,(vO.y-.4)/3.),c=floor(g),f=fract(g),w=fwidth(g);float bl=1.-smoothstep(.35,.9,max(w.x,w.y));
          vec2 a=smoothstep(vec2(.24,.24)-w,vec2(.24,.24)+w,f)*(1.-smoothstep(vec2(.76,.8)-w,vec2(.76,.8)+w,f));float ok=mix(.3,a.x*a.y,bl);float r=hs(c+floor(vO.w*97.));
          diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.30,.42,.56),dole*.75,.35),ok*.82);float sv=mix(.42,step(.56,r),bl);svetO=ok*sv;farO=mix(vec3(1.,.66,.30),vec3(1.,.86,.62),fract(r*7.));}`)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=farO*svetO*noc*1.7+diffuseColor.rgb*vP*(.10+noc*vec3(.95,.66,.34));');
    };
    return (this.matDomu = m);
  }
  /** steny ako pri kreslenom meste, strechy z leteckej snímky */
  private materialFoto(tx: T.Texture) {
    const m = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), z = this.material().onBeforeCompile; m.customProgramCacheKey = () => 'foto';
    m.onBeforeCompile = (sh, r) => {
      z.call(m, sh, r); sh.uniforms.fotoT = { value: tx };
      sh.vertexShader = sh.vertexShader.replace('attribute float pam;', 'attribute float pam;attribute vec3 foto;varying vec3 vF;').replace('vP=pam;', 'vP=pam*.0;vF=foto;');
      sh.fragmentShader = sh.fragmentShader.replace('varying float vP;', 'varying float vP;varying vec3 vF;uniform sampler2D fotoT;' + PRESVETLI + '\n').replace('if(vO.w>0.', 'if(vF.z>.5)diffuseColor.rgb=presvetli(texture2D(fotoT,vF.xy).rgb);else diffuseColor.rgb*=mix(.72,1.,smoothstep(0.,5.,vO.z>0.?vO.y:5.));\n        if(vO.w>0.').replace('vec2(.24,.24)-w,vec2(.24,.24)+w', 'vec2(.31,.2)-w,vec2(.31,.2)+w').replace('vec2(.76,.8)-w,vec2(.76,.8)+w', 'vec2(.69,.76)-w,vec2(.69,.76)+w').replace('mix(vec3(.30,.42,.56),dole*.75,.35),ok*.82)', 'mix(vec3(.07,.085,.1),dole*.62,.08+.5*pow(hs(c+floor(vO.w*61.)),3.)),ok*.9)').replace('#include <emissivemap_fragment>', `if(vF.z<.2&&vO.z>0.){float py=fwidth(vO.y)+.02;diffuseColor.rgb*=1.-.34*(1.-smoothstep(.5,.5+py,vO.y));diffuseColor.rgb*=1.+.16*smoothstep(vO.z-.55-py,vO.z-.55,vO.y)-.22*smoothstep(vO.z-.62-py,vO.z-.62,vO.y)*(1.-smoothstep(vO.z-.55-py,vO.z-.55,vO.y));diffuseColor.rgb*=.93+.12*hs(floor(vec2(vO.x*1.3,vO.y*1.1)));}\n#include <emissivemap_fragment>`).replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif(vF.z>.2)normal=normalize(vNormal);');
    };
    return m;
  }
  private domy(t: Tl, miesta: Miesto[], bit = 0, ine?: Set<number>) {
    const foto = this.fotky.get(`1/${t.x}/${t.y}`);
    const P: number[] = [], C: number[] = [], O: number[] = [], Q: number[] = [], M = this.m / 4096, x0 = (t.x - this.tx0) * this.m, z0 = (t.y - this.ty0) * this.m, sv = new T.Color(), bezFoto: number[] = []; let znak = 0, kupola = false;
    const tri = (a: number[], b: number[], c: number[], f: T.Color, o?: number[][]) => { if (kupola) bezFoto.push(P.length, P.length + 3, P.length + 6); P.push(...a, ...b, ...c); Q.push(znak, znak, znak); for (let i = 0; i < 3; i++) { C.push(f.r, f.g, f.b); O.push(...(o ? o[i] : [0, 0, 0, 0])); } };
    const stena = (a: [number, number], b: [number, number], y0: number, y1: number, od: number, f: T.Color, se: number) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), h = y1 - od, d0 = y0 - od, u0 = (L % 2.7) / -2 + 2.7 * 40, A = [a[0], y0, a[1]], B = [b[0], y0, b[1]], A1 = [a[0], y1, a[1]], B1 = [b[0], y1, b[1]], sq = L < 2 ? 0 : se, o = (u: number, v: number) => [u0 + u, v, h, sq]; tri(A, B, B1, f, [o(0, d0), o(L, d0), o(L, h)]); tri(A, B1, A1, f, [o(0, d0), o(L, h), o(0, h)]); };
    const veza = (x: number, z: number, w: number, od: number, h: number, sp: number, uhol: number, st: T.Color, str: T.Color, hrany = 4) => {
      const b: [number, number][] = Array.from({ length: hrany }, (_, i) => { const a = uhol + ((i + 0.5) / hrany) * Math.PI * 2, r = w / 2 / Math.cos(Math.PI / hrany); return [x + Math.cos(a) * r, z + Math.sin(a) * r]; }), s: [number, number][] = b.map(([p, q]) => [x + (p - x) * 1.14, z + (q - z) * 1.14]);
      for (let i = 0; i < hrany; i++) { const j = (i + 1) % hrany; stena(b[i], b[j], od - 6, od + h, od, st, hrany === 4 ? 0.35 : 0); kupola = true; tri([s[i][0], od + h, s[i][1]], [s[j][0], od + h, s[j][1]], [x, od + h + sp, z], str); kupola = false; }
      const zl = F(0xffc94d); tri([x - 0.35, od + h + sp - 0.6, z], [x + 0.35, od + h + sp - 0.6, z], [x, od + h + sp + 3, z], zl); return od + h + sp;
    };
    // kostoly podľa bodov mapy a zoznamu pamiatok
    const kost: [number, number][] = (t.d.poi ?? []).filter((p) => p.t === 1 && p.v.class === 'place_of_worship').map((p) => [x0 + p.g[0][0] * M, z0 + p.g[0][1] * M]), mm = miesta.map((m) => ({ m, p: this.xz(m.p) })), hrady = mm.filter((q) => q.m.druh === 'hrad').map((q) => q.p);
    const vnutri = (r: [number, number][], x: number, z: number) => { let v = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > z !== r[j][1] > z && x < ((r[j][0] - r[i][0]) * (z - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) v = !v; return v; };
    // veže, ktoré má mapa ako samostatné budovy; kostolu pri nich druhú nedokresľovať
    const vysoke = (t.d.building ?? []).filter((b) => b.t === 3 && Number(b.v.render_height ?? 0) > 32 && b.g[0] && Math.abs(plocha(b.g[0])) * M * M < 420).map((b) => [x0 + b.g[0][0] * M, z0 + b.g[0][1] * M]);
    for (const b of t.d.building ?? []) {
      if (b.t !== 3 || b.v.hide_3d) continue;
      // jeden prvok môže mať viac budov; každý vonkajší kruh a jeho diery
      const kruhy: { v: number[]; d: number[][] }[] = []; for (const r of b.g) { const a = plocha(r); if (Math.abs(a) < 20) continue; if (a > 0 || !kruhy.length) kruhy.push({ v: r, d: [] }); else kruhy.at(-1)!.d.push(r); }
      for (const kr of kruhy) {
        const naHrane = kr.v.some((q) => q <= 0 || q >= 4096); if (naHrane && kr.v.every((_, i) => i % 2 || kr.v[i] < 0 || kr.v[i] > 4096)) continue;
        const pre = (r: number[]) => { const o: [number, number][] = []; for (let i = 0; i < r.length; i += 2) { const x = x0 + r[i] * M, z = z0 + r[i + 1] * M, l = o.at(-1); if (!l || Math.hypot(x - l[0], z - l[1]) > 0.35) o.push([x, z]); } if (o.length > 2 && Math.hypot(o[0][0] - o.at(-1)![0], o[0][1] - o.at(-1)![1]) < 0.35) o.pop(); return o; };
        let r = rovne(pre(kr.v)); if (r.length < 3) continue; const A = Math.abs(obsah(r)); if (A < 12) continue;
        const cx = r.reduce((a, q) => a + q[0], 0) / r.length, cz = r.reduce((a, q) => a + q[1], 0) / r.length, se = nah2(Math.round(cx), Math.round(cz)) * 0.98 + 0.01, vs = r.map(([x, z]) => this.h(x, z)), od = Math.max(...vs) * 0.6 + Math.min(...vs) * 0.4, spod = Math.min(...vs) - 2;
        const os = obdlznik(r), sir = Math.min(os.a, os.b), dlz = Math.max(os.a, os.b), hrana = A / (os.a * os.b), pam = mm.find((q) => vnutri(r, q.p[0], q.p[1])) ?? mm.find((q) => q.m.druh && A > 60 && Math.hypot(q.p[0] - cx, q.p[1] - cz) < 28), kostol0 = pam?.m.druh === 'kostol' || (!pam && kost.some((q) => vnutri(r, q[0], q[1]))), hrad = pam?.m.druh === 'hrad', obvod = r.reduce((a, q, i) => a + Math.hypot(q[0] - r[(i + 1) % r.length][0], q[1] - r[(i + 1) % r.length][1]), 0), mur = (2 * A) / obvod < 5.6 && obvod > 70 && hrady.some((q) => Math.hypot(q[0] - cx, q[1] - cz) < 380), kostol = kostol0 && !mur;
        const b0 = this.vyrezy(cx, cz); if (b0 !== bit) { ine?.add(b0); continue; }
        znak = pam ? 1 : 0; let H = Number(b.v.render_height ?? 5); const od0 = Number(b.v.render_min_height ?? 0), neznama = H === 5; if (neznama) H = A > 900 ? 9 : A > 320 ? 7.5 + se * 3 : 5.4 + se * 2; if (kostol && neznama) H = 11 + sir * 0.35; if (hrad && neznama) H = 13;
        if (mur) H = Math.min(H, 7); const velky = H > 15 || A > 900, fas = foto ? (mur ? F(0xb3a68e) : kostol ? F(0xe9e3d3) : OMIETKY[Math.floor(se * 991) % OMIETKY.length].clone()) : mur ? F(0xe6d3ad) : b.v.colour && !kostol && CSS.supports('color', String(b.v.colour)) ? sv.set(String(b.v.colour)).lerp(F(0xffffff), 0.2).clone() : kostol ? F([0xfff6e0, 0xf9e3b0, 0xffffff][Math.floor(se * 3)]) : hrad ? F(0xfff4dd) : velky ? PANELAKY[Math.floor(se * 991) % PANELAKY.length] : FASADY[Math.floor(se * 991) % FASADY.length], str = kostol ? F(se > 0.45 ? 0xb8452f : 0x5aa58d) : SKRIDLA[Math.floor(se * 577) % (hrad ? 4 : SKRIDLA.length)];
        const sedl = !mur && !naHrane && !kr.d.length && hrana > 0.82 && sir < 17 && A < 620 && H < 15 && os.a > 3, stan = !mur && !sedl && !naHrane && (H < 24 || hrad || kostol) && A < 3200 && sir > 5 && (kostol || hrad || se > 0.22) && !(A > 700 && !kostol && !hrad && neznama && se < 0.6);
        const priHrade = !!foto && (hrad || hrady.some((q) => Math.hypot(q[0] - cx, q[1] - cz) < 190)), vyskaS = sedl ? Math.min(kostol ? sir * 0.75 : sir * 0.42, kostol ? 11 : 5.5) : stan ? Math.min(kostol ? 7 : hrad ? 7 : 4.2, sir * 0.3) : 0, rims = od + (neznama ? H : Math.max(H * 0.62, H - vyskaS)), y0 = od0 > 0 ? od + od0 : spod;
        if (sedl) r = os.r; const n = r.length, seO = kostol || mur || priHrade ? 0 : se; if (priHrade && !mur) fas.copy(F([0xd2c8b4, 0xc4b89f, 0xdad2c2][Math.floor(se * 3)]));
        for (const q of [r, ...kr.d.map((d) => rovne(pre(d)))]) for (let i = 0; i < q.length; i++) stena(q[i], q[(i + 1) % q.length], y0, rims, od, fas, seO);
        if (sedl) {
          // sedlová strecha: hrebeň po dlhšej osi, presah 0,5 m
          const dl = os.a >= os.b, [e, f] = dl ? [os.u, os.v] : [os.v, os.u], L = dlz / 2, S = sir / 2, pr = 0.55, bod = (a: number, c: number, y: number) => [os.x + e[0] * a + f[0] * c, y, os.z + e[1] * a + f[1] * c], h1 = rims + vyskaS, sk = (vyskaS / S) * pr;
          for (const k of [-1, 1]) { const a = bod(-L - pr, k * (S + pr), rims - sk), c = bod(L + pr, k * (S + pr), rims - sk), d = bod(L + pr, 0, h1), g = bod(-L - pr, 0, h1); tri(a, c, d, str); tri(a, d, g, str); tri(bod(k * L, -S, rims), bod(k * L, S, rims), bod(k * L, 0, h1), fas); }
          if (!foto && !kostol && se > 0.35) { const a = bod((se - 0.5) * L, S * 0.4, 0), w = 0.45, y1 = h1 + 0.7, f2 = F(0xa35a45), R4: [number, number][] = [[a[0] - w, a[2] - w], [a[0] + w, a[2] - w], [a[0] + w, a[2] + w], [a[0] - w, a[2] + w]]; for (let i = 0; i < 4; i++) stena(R4[i], R4[(i + 1) % 4], rims, y1, rims, f2, 0); tri([R4[0][0], y1, R4[0][1]], [R4[1][0], y1, R4[1][1]], [R4[2][0], y1, R4[2][1]], f2); tri([R4[0][0], y1, R4[0][1]], [R4[2][0], y1, R4[2][1]], [R4[3][0], y1, R4[3][1]], f2); }
        } else {
          let vrch = r, yv = rims, plo = mur ? F(0xd2bd94) : A < 700 && H < 16 && se > 0.3 ? str : PLOCHE[Math.floor(se * 313) % PLOCHE.length];
          if (stan) { const d = Math.min(sir * 0.3, 5.5), v = dovnutra(r, d); if (v) { yv = rims + vyskaS; for (let i = 0; i < n; i++) { const j = (i + 1) % n; tri([r[i][0], rims, r[i][1]], [r[j][0], rims, r[j][1]], [v[j][0], yv, v[j][1]], str); tri([r[i][0], rims, r[i][1]], [v[j][0], yv, v[j][1]], [v[i][0], yv, v[i][1]], str); } vrch = v; plo = str; } }
          const di = kr.d.map((d) => rovne(pre(d))).filter((d) => d.length > 2), v2 = (q: [number, number][]) => q.map(([x, z]) => new T.Vector2(x, z)), vs2 = [...vrch, ...di.flat()]; for (const [a, c, d] of T.ShapeUtils.triangulateShape(v2(vrch), di.map(v2))) if (vs2[a] && vs2[c] && vs2[d]) tri([vs2[a][0], yv, vs2[a][1]], [vs2[d][0], yv, vs2[d][1]], [vs2[c][0], yv, vs2[c][1]], plo);
          if (!foto && yv === rims && A > 260 && H > 12) { const w = 3.2, f2 = F(0xe8e8e4), R4: [number, number][] = [[cx - w, cz - w], [cx + w, cz - w], [cx + w, cz + w], [cx - w, cz + w]]; if (R4.every((q) => vnutri(r, q[0], q[1]))) { for (let i = 0; i < 4; i++) stena(R4[i], R4[(i + 1) % 4], yv, yv + 2.8, yv, f2, 0); tri([R4[0][0], yv + 2.8, R4[0][1]], [R4[1][0], yv + 2.8, R4[1][1]], [R4[2][0], yv + 2.8, R4[2][1]], f2); tri([R4[0][0], yv + 2.8, R4[0][1]], [R4[2][0], yv + 2.8, R4[2][1]], [R4[3][0], yv + 2.8, R4[3][1]], f2); } }
        }
        let top = rims + vyskaS;
        if (kostol && A > 45 && !vysoke.some((q) => Math.hypot(q[0] - cx, q[1] - cz) < dlz * 0.5 + 22)) { // veža na západnom konci dlhšej osi
          const e = os.a >= os.b ? os.u : os.v, sm = e[0] > 0 ? -1 : 1, w = orez(sir * 0.42, 3, 9), px = os.x + e[0] * sm * (dlz / 2 - w * 0.55), pz = os.z + e[1] * sm * (dlz / 2 - w * 0.55), hv = Math.max(H * 1.15, 9 + w * 2.6); top = veza(px, pz, w, od, hv, w * 1.7, Math.atan2(e[1], e[0]), fas, foto ? F(se > 0.45 ? 0x5d7f72 : 0x6b4a3c) : se > 0.45 ? F(0x4f9c86) : F(0xa83c2c)); }
        if (!foto && hrad && !mur && hrana > 0.7 && A > 700) for (const q of os.r) top = Math.max(top, veza(os.x + (q[0] - os.x) * 0.93, os.z + (q[1] - os.z) * 0.93, 8, od, rims - od + 3, 8, Math.atan2(os.u[1], os.u[0]), fas, str));
        if (foto && pam && KUPOLY.has(pam.m.n)) { // kupola na nízkom tambure
          const R0 = sir * 0.31, M0 = F(0x8fb9a6), B0 = F(0xe4d9c0), y1 = rims + 3.2, kr0 = (a: number, b: number): number[] => [os.x + Math.cos(a) * Math.cos(b) * R0, y1 + Math.sin(b) * R0 * 0.92, os.z + Math.sin(a) * Math.cos(b) * R0], p2: (i: number) => [number, number] = (i) => [os.x + Math.cos((i / 20) * 6.2832) * R0, os.z + Math.sin((i / 20) * 6.2832) * R0]; kupola = true;
          for (let i = 0; i < 20; i++) { stena(p2(i), p2(i + 1), rims - 1, y1, rims, B0, 0); for (let j = 0; j < 7; j++) { const a = (i / 20) * 6.2832, b = ((i + 1) / 20) * 6.2832, c = (j / 7) * 1.5708, e = ((j + 1) / 7) * 1.5708; tri(kr0(a, c), kr0(b, c), kr0(b, e), M0); if (j < 6) tri(kr0(a, c), kr0(b, e), kr0(a, e), M0); } } kupola = false; top = Math.max(top, y1 + R0);
        }
        if (pam) this.vrchy.set(pam.m.n, Math.max(top, this.vrchy.get(pam.m.n) ?? -1e9));
      }
    }
    if (!P.length) return; const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setAttribute('okno', new T.Float32BufferAttribute(O, 4)); g.setAttribute('pam', new T.Float32BufferAttribute(Q, 1));
    // normály vždy von: steny podľa poradia bodov, strechy nahor
    g.computeVertexNormals(); const N = g.getAttribute('normal') as T.BufferAttribute; for (let i = 0; i < N.count; i += 3) if (N.getY(i) < -0.01) for (let k = 0; k < 3; k++) N.setXYZ(i + k, -N.getX(i + k), -N.getY(i + k), -N.getZ(i + k));
    if (foto) { const a = new Float32Array(P.length); for (let i = 0; i < P.length; i += 3) { a[i] = ((P[i] - x0) / this.m + PRESAH) / (1 + 2 * PRESAH); a[i + 1] = 1 - ((P[i + 2] - z0) / this.m + PRESAH) / (1 + 2 * PRESAH); const st = N.getY(i / 3) > 0.12; a[i + 2] = st ? 1 : 0; if (st) { const x = N.getX(i / 3) * 0.45, y = N.getY(i / 3) + 0.7, z = N.getZ(i / 3) * 0.45, l = Math.hypot(x, y, z); N.setXYZ(i / 3, x / l, y / l, z / l); } } for (const i of bezFoto) a[i + 2] = 0.3; g.setAttribute('foto', new T.BufferAttribute(a, 3)); }
    const o = new T.Mesh(g, foto ? this.materialFoto(foto.tx) : this.material()); o.castShadow = o.receiveShadow = true; this.S.add(o); if (bit) this.skryvane.push({ o, b: bit }); // pod podrobným modelom sa budovy z mapy schovajú
  }

  /* ---------- stromy ---------- */
  private stromy(ms: { t: Tl; m: Uint8ClampedArray }[], miesta: Miesto[]) {
    const zast = [[0, 0], ...miesta.map((m) => this.xz(m.p))], bl = (x: number, z: number) => { let d = 1e9; for (const q of zast) d = Math.min(d, Math.hypot(x - q[0], z - q[1])); return d < 650 ? 1 : Math.max(0.12, 1 - (d - 650) / 1100); };
    const L: number[][] = [], I: number[][] = [], kr = 2, d = new T.Object3D(); let vaha = 0;
    for (const { t, m } of ms) { const x0 = (t.x - this.tx0) * this.m, z0 = (t.y - this.ty0) * this.m; for (let j = 0; j < 256; j += 8) for (let i = 0; i < 256; i += 8) { const a = m[j * 256 + i]; if (a) vaha += (a / 255) * bl(x0 + (i / 256) * this.m, z0 + (j / 256) * this.m) * 16; } } const f = Math.min(1, this.q.stromy / Math.max(1, vaha));
    for (const { t, m } of ms) {
      const x0 = (t.x - this.tx0) * this.m, z0 = (t.y - this.ty0) * this.m, K: [number, number, number][] = []; for (let j = 0; j < 256; j += kr) for (let i = 0; i < 256; i += kr) { const a = m[j * 256 + i]; if (!a) continue; const q = nah2(t.x * 256 + i, t.y * 256 + j); if (q > (a / 255) * f) continue; if (nah(q * 53) > bl(x0 + (i / 256) * this.m, z0 + (j / 256) * this.m)) continue; const x = x0 + ((i + nah(q * 91) * kr) / 256) * this.m, z = z0 + ((j + nah(q * 37) * kr) / 256) * this.m; if (m[Math.min(255, Math.floor(((z - z0) / this.m) * 256)) * 256 + Math.min(255, Math.floor(((x - x0) / this.m) * 256))] === 0) continue; K.push([x, z, a]); }
      for (const [x, z, a] of K) { const y = this.h(x, z), q = nah2(x, z), les = a > 200, ihl = les ? y / PREV + this.h0 > 520 ? q > 0.25 : q > 0.72 : q > 0.86, s = (les ? 1.15 : 0.72) * (0.75 + nah(q * 13) * 0.6); (ihl ? I : L).push([x, y, z, s, q]); }
    }
    const kmen = (h: number) => new T.CylinderGeometry(0.35, 0.5, h, 5).translate(0, h / 2, 0), zafarbi = (g: T.BufferGeometry, c: number) => { const n = g.getAttribute('position').count, f = F(c), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([f.r, f.g, f.b], i * 3); g.setAttribute('color', new T.BufferAttribute(a, 3)); return g; };
    const spoj = (gs: T.BufferGeometry[]) => { const o = new T.BufferGeometry(), ng = gs.map((g) => (g.index ? g.toNonIndexed() : g)); for (const [k, n] of [['position', 3], ['normal', 3], ['color', 3]] as const) { const a = ng.map((g) => g.getAttribute(k).array as Float32Array), v = new Float32Array(a.reduce((s, x) => s + x.length, 0)); let i = 0; for (const x of a) { v.set(x, i); i += x.length; } o.setAttribute(k, new T.BufferAttribute(v, n)); } return o; };
    const list = spoj([zafarbi(kmen(4), 0x8a6242), zafarbi(new T.IcosahedronGeometry(3.6, 1).scale(1, 1.12, 1).translate(0, 7, 0), 0xffffff), zafarbi(new T.IcosahedronGeometry(2.4, 0).translate(1.9, 5.6, 0.8), 0xe6e6e6)]), ihl = spoj([zafarbi(kmen(2.5), 0x7a5638), zafarbi(new T.ConeGeometry(3.3, 7, 7).translate(0, 5.6, 0), 0xe2e2e2), zafarbi(new T.ConeGeometry(2.4, 6, 7).translate(0, 9.6, 0), 0xffffff)]);
    const LF = [0x5fb04a, 0x79c653, 0x4d9c48, 0x93cf5a, 0x6cb84d, 0xa9cf4f, 0x57a552, 0x86c957, 0xc3d455, 0xf2c14e, 0xf09a4a].map(F), IF = [0x2f7d56, 0x3b8f5c, 0x28704f, 0x4a9a63].map(F);
    for (const [A, g, fs] of [[L, list, LF], [I, ihl, IF]] as const) { if (!A.length) continue; const o = new T.InstancedMesh(g, new T.MeshLambertMaterial({ vertexColors: true }), A.length); A.forEach(([x, y, z, s, q], i) => { d.position.set(x, y - 0.4, z); d.rotation.set(0, q * 6.3, 0); d.scale.set(s, s * (0.85 + nah(q * 71) * 0.4), s); d.updateMatrix(); o.setMatrixAt(i, d.matrix); const k = nah(q * 17); o.setColorAt(i, fs[Math.floor((fs.length > 5 ? k ** 1.35 : k) * fs.length)]); }); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; this.S.add(o); }
  }

  /* ---------- doprava ---------- */
  private doprava(ts: Tl[]) {
    const C: { p: Float32Array; d: Float32Array; L: number; v: number }[] = [], K: number[][] = [], M = this.m / 4096;
    const trasa = (b: number[]) => { const n = b.length / 2, p = new Float32Array(n * 3), d = new Float32Array(n); for (let i = 0; i < n; i++) { p[i * 3] = b[i * 2]; p[i * 3 + 2] = b[i * 2 + 1]; p[i * 3 + 1] = this.h(b[i * 2], b[i * 2 + 1]); if (i) d[i] = d[i - 1] + Math.hypot(b[i * 2] - b[i * 2 - 2], b[i * 2 + 1] - b[i * 2 - 1]); } return { p, d, L: d[n - 1] }; };
    const husto = (b: number[]) => { const o: number[] = [b[0], b[1]]; for (let i = 2; i < b.length; i += 2) { const L = Math.hypot(b[i] - b[i - 2], b[i + 1] - b[i - 1]), n = Math.max(1, Math.round(L / 25)); for (let k = 1; k <= n; k++) o.push(b[i - 2] + ((b[i] - b[i - 2]) * k) / n, b[i - 1] + ((b[i + 1] - b[i - 1]) * k) / n); } return o; };
    // mosty: rovná mostovka medzi brehmi, zábradlie a piliere; autá idú po nej
    const mp: number[] = [], mc: number[] = [], stvorec = (a: number[], b: number[], c: number[], d: number[], f: T.Color) => { mp.push(...a, ...b, ...c, ...a, ...c, ...d); for (let i = 0; i < 6; i++) mc.push(f.r, f.g, f.b); };
    const most = (s: { p: Float32Array; d: Float32Array; L: number }, w: number, fb: number, fv: number) => {
      const n = s.d.length, q = s.p; if (n < 2 || s.L < 18) return; const ya = q[1], yb = q[(n - 1) * 3 + 1]; for (let i = 0; i < n; i++) q[i * 3 + 1] = Math.max(q[i * 3 + 1], ya + ((yb - ya) * s.d[i]) / s.L + Math.sin((Math.PI * s.d[i]) / s.L) * Math.min(3.5, s.L / 60)) + 1.1;
      const B = F(fb), V = F(fv), kr = (i: number) => { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), dx = q[b * 3] - q[a * 3], dz = q[b * 3 + 2] - q[a * 3 + 2], l = Math.hypot(dx, dz) || 1; return [q[i * 3], q[i * 3 + 1], q[i * 3 + 2], (-dz / l) * (w / 2), (dx / l) * (w / 2)]; };
      for (let i = 0; i < n - 1; i++) { const [x, y, z, u, v] = kr(i), [X, Y, Z, U, W] = kr(i + 1); stvorec([x - u, y, z - v], [x + u, y, z + v], [X + U, Y, Z + W], [X - U, Y, Z - W], V); for (const k of [-1, 1]) stvorec([x + u * k, y - 1.8, z + v * k], [X + U * k, Y - 1.8, Z + W * k], [X + U * k, Y + 0.9, Z + W * k], [x + u * k, y + 0.9, z + v * k], B); }
      for (let m = 24; m < s.L - 12; m += 38) { let i = 0; while (i < n - 2 && s.d[i + 1] < m) i++; const [x, y, z, u, v] = kr(i), pod = this.h(x, z) - 8; if (y - pod < 10) continue; for (const [a, b, c, d] of [[-0.6, -1.2, 0.6, -1.2], [0.6, -1.2, 0.6, 1.2], [0.6, 1.2, -0.6, 1.2], [-0.6, 1.2, -0.6, -1.2]]) { const l = Math.hypot(u, v), e = [u / l, v / l], P2 = (g: number, h: number): [number, number] => [x + u * g + e[1] * h, z + v * g - e[0] * h], A = P2(a, b), C2 = P2(c, d); stvorec([A[0], pod, A[1]], [C2[0], pod, C2[1]], [C2[0], y - 1, C2[1]], [A[0], y - 1, A[1]], B); } }
    };
    for (const t of ts) { const x0 = (t.x - this.tx0) * this.m, z0 = (t.y - this.ty0) * this.m; for (const p of t.d.transportation ?? []) { if (p.t !== 2 || p.v.brunnel === 'tunnel') continue; const c = String(p.v.class), v = ({ motorway: 30, trunk: 24, primary: 15, secondary: 14, tertiary: 12, minor: 9 } as Record<string, number>)[c]; const kus = (a: number[]) => { const b: number[] = []; for (let i = 0; i < a.length; i += 2) b.push(x0 + a[i] * M, z0 + a[i + 1] * M); return b; }; if (v) for (const a of p.g) { const b = kus(a), mo = p.v.brunnel === 'bridge', s = trasa(husto(b)); if (mo) most(s, v > 20 ? 22 : v > 13 ? 16 : v > 10 ? 12 : 8, 0xf1efe8, 0x8d93a3); if (s.L > (c === 'minor' ? 220 : 90)) C.push({ ...s, v }); } else if (c === 'rail' && p.v.subclass === 'rail' && !p.v.service) for (const a of p.g) { const b = kus(a); if (p.v.brunnel === 'bridge') most(trasa(husto(b)), 9, 0xc9ced8, 0x5d6478); K.push(b); } } }
    if (mp.length) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(mp, 3)); g.setAttribute('color', new T.Float32BufferAttribute(mc, 3)); g.computeVertexNormals(); const N = g.getAttribute('normal') as T.BufferAttribute; for (let i = 0; i < N.count; i++) if (N.getY(i) < -0.5) N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i)); const o = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })); o.castShadow = o.receiveShadow = true; this.S.add(o); }
    const vaha = C.map((c) => c.L * (c.v > 10 ? 1 : 0.12)), sum = vaha.reduce((a, b) => a + b, 0), k: { r: number; o: number; v: number; s: number }[] = [];
    if (sum > 0) { const n = Math.round(Math.min(this.q.auta, sum / 85)); for (let i = 0; i < n; i++) { let q = ((i + nah(i)) / n) * sum, r = 0; while (r < C.length - 1 && q > vaha[r]) q -= vaha[r++]; k.push({ r, o: nah(i * 3.3) * C[r].L, v: C[r].v * (0.8 + nah(i * 7.7) * 0.4), s: nah(i * 5.1) > 0.5 ? 1 : -1 }); } }
    if (k.length) {
      const g = new T.BoxGeometry(4.8, 1.3, 2.3).translate(0, 1.1, 0), g2 = new T.BoxGeometry(2.6, 1, 2).translate(-0.3, 2.1, 0), sp = new T.BufferGeometry(); for (const n of ['position', 'normal'] as const) { const a = g.toNonIndexed().getAttribute(n).array as Float32Array, b = g2.toNonIndexed().getAttribute(n).array as Float32Array, v = new Float32Array(a.length + b.length); v.set(a); v.set(b, a.length); sp.setAttribute(n, new T.BufferAttribute(v, 3)); }
      const o = new T.InstancedMesh(sp, new T.MeshLambertMaterial({}), k.length), fa = [0xff4d4d, 0xffffff, 0x2f86ff, 0xffc531, 0x27314a, 0x2fc48d, 0xf2f2f2, 0xff8a3d].map(F); k.forEach((_, i) => o.setColorAt(i, fa[Math.floor(nah(i * 9.1) * fa.length)])); o.castShadow = true; o.frustumCulled = false; this.S.add(o);
      const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(new Float32Array(k.length * 6), 3)); const sc = new Float32Array(k.length * 6); k.forEach((_, i) => { sc.set([1.6, 1.4, 1.0, 1.7, 0.16, 0.1], i * 6); }); sg.setAttribute('color', new T.BufferAttribute(sc, 3));
      const sv = new T.Points(sg, new T.PointsMaterial({ size: 7, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, map: bodka(), sizeAttenuation: true })); sv.frustumCulled = false; this.S.add(sv); this.auta = { o, sv, trasy: C, k };
    }
    // koľaje pospájané cez hranice dlaždíc, po najdlhšej trati ide vlak
    const spoj: number[][] = []; const zas = K.filter((a) => a.length > 2).map((a) => a.slice()); while (zas.length) { let a = zas.pop()!, zmena = true; while (zmena) { zmena = false; for (let i = 0; i < zas.length; i++) { const b = zas[i], bl = (x: number, y: number, u: number, w: number) => Math.hypot(x - u, y - w) < 6, ak = [a.at(-2)!, a.at(-1)!], az = [a[0], a[1]]; const obr = (q: number[]) => { const o: number[] = []; for (let j = q.length - 2; j >= 0; j -= 2) o.push(q[j], q[j + 1]); return o; };
      if (bl(ak[0], ak[1], b[0], b[1])) a = a.concat(b.slice(2)); else if (bl(ak[0], ak[1], b.at(-2)!, b.at(-1)!)) a = a.concat(obr(b).slice(2)); else if (bl(az[0], az[1], b.at(-2)!, b.at(-1)!)) a = b.concat(a.slice(2)); else if (bl(az[0], az[1], b[0], b[1])) a = obr(b).concat(a.slice(2)); else continue; zas.splice(i, 1); zmena = true; break; } } spoj.push(a); }
    const tr = spoj.map((a) => trasa(husto(a))).filter((a) => a.L > 900).sort((a, b) => b.L - a.L).slice(0, 2);
    if (tr.length) { const o = new T.InstancedMesh(new T.BoxGeometry(23, 3.4, 3).translate(0, 2.6, 0), new T.MeshLambertMaterial({}), tr.length * 6); for (let i = 0; i < tr.length * 6; i++) o.setColorAt(i, F(i % 6 === 0 ? 0xe5342f : i % 2 ? 0xf5f6f8 : 0x2f6fd6)); o.castShadow = true; o.frustumCulled = false; this.S.add(o); this.vlaky = { o, trasy: tr }; }
  }
  private naTrase(t: { p: Float32Array; d: Float32Array; L: number }, s: number, von: number[]) { let a = 0, b = t.d.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (t.d[m] <= s) a = m; else b = m; } const q = orez((s - t.d[a]) / Math.max(0.01, t.d[b] - t.d[a])), p = t.p; for (let i = 0; i < 3; i++) von[i] = p[a * 3 + i] + (p[b * 3 + i] - p[a * 3 + i]) * q; von[3] = p[b * 3] - p[a * 3]; von[4] = p[b * 3 + 2] - p[a * 3 + 2]; const l = Math.hypot(von[3], von[4]) || 1; von[3] /= l; von[4] /= l; }

  /* ---------- obloha: oblaky, balóny, vtáky ---------- */
  private nebo() {
    const d = new T.Object3D(), K: number[][] = []; for (let i = 0; i < 26; i++) { const a = nah(i + 0.5) * 6.28, r = 900 + nah(i * 3.1) * 5200, x = Math.cos(a) * r, z = Math.sin(a) * r, y = 780 + nah(i * 7) * 420, s = 60 + nah(i * 11) * 80; for (let k = 0; k < 7; k++) K.push([x + (k - 3) * s * 0.62, y + nah(i * 9 + k) * s * 0.35, z + (nah(i * 5 + k) - 0.5) * s * 0.9, s * (0.95 - Math.abs(k - 3) * 0.18)]); }
    const o = new T.InstancedMesh(new T.IcosahedronGeometry(1, 2), new T.MeshLambertMaterial({ color: 0xffffff, emissive: 0x9fb4d8, emissiveIntensity: 0.32, transparent: true, opacity: 0.93 }), K.length); K.forEach(([x, y, z, s], i) => { d.position.set(x, y, z); d.scale.set(s, s * 0.52, s * 0.8); d.updateMatrix(); o.setMatrixAt(i, d.matrix); }); o.frustumCulled = false; this.S.add(o); this.oblaky = o;
    const FB = [[0xff5a4e, 0xffd04a], [0x2f9bff, 0xffffff], [0x9b5cff, 0xff9ad1]];
    FB.forEach(([a, b], i) => { const g = new T.SphereGeometry(16, 24, 18), n = g.getAttribute('position').count, c = new Float32Array(n * 3), p = g.getAttribute('position'), A = F(a), B = F(b); for (let k = 0; k < n; k++) { const y = p.getY(k); if (y < 0) { const q = 1 + y / 28; p.setX(k, p.getX(k) * q); p.setZ(k, p.getZ(k) * q); p.setY(k, y * 1.35); } const u = Math.floor((Math.atan2(p.getZ(k), p.getX(k)) / 6.2832 + 0.5) * 24) % 24, f = (u >> 1) & 1 ? A : B; c.set([f.r, f.g, f.b], k * 3); } g.setAttribute('color', new T.BufferAttribute(c, 3)); g.computeVertexNormals(); const gr = new T.Group(), ba = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, emissive: 0xff8a3a, emissiveIntensity: 0 })), ko = new T.Mesh(new T.BoxGeometry(5, 4, 5).translate(0, -28, 0), new T.MeshLambertMaterial({ color: 0x9a6a3c })); gr.add(ba, ko); gr.userData = { i }; this.S.add(gr); this.balony.push(gr); });
    const vg = new T.BufferGeometry(); vg.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, -2.6, 0.9, -0.6, -0.4, 0, 1, 0, 0, 0, 0.4, 0, 1, 2.6, 0.9, -0.6], 3)); vg.computeVertexNormals(); const v = new T.InstancedMesh(vg, new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide }), 26); v.frustumCulled = false; this.S.add(v); this.vtaky = v;
  }

  /** Nastaví svetlo dňa (0 až 1), pohyb a tiene okolo miesta, na ktoré kamera pozerá. */
  krok(t: number, d: number, ciel: T.Vector3, vzd: number, oko: T.Vector3) {
    const D = den(orez(d)), U = this.U, el = (D.el * Math.PI) / 180, az = (D.az * Math.PI) / 180, s = new T.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)), ro = orez(vzd * 0.95, 260, 2400); // rozsah tieňov
    this.S.getObjectByName('obloha')?.position.copy(oko);
    this.noc = D.noc; this.exp = D.exp; U.cas.value = t; U.noc.value = D.noc; U.slnkoV.value.copy(s); U.slnkoF.value.copy(D.slnko); U.hore.value.copy(D.hore); U.dole.value.copy(D.dole);
    this.slnko.color.copy(D.slnko); this.slnko.intensity = D.sila; this.obl.color.copy(D.obl); this.obl.groundColor.copy(D.zem); this.obl.intensity = D.oblS; const f = this.S.fog as T.Fog; f.color.copy(D.hmla); f.near = 1400 + vzd * 0.8; f.far = 13500;
    const kr = (ro * 2) / this.slnko.shadow.mapSize.x * 8, c = this.slnko.shadow.camera; this.slnko.target.position.set(Math.round(ciel.x / kr) * kr, ciel.y, Math.round(ciel.z / kr) * kr); this.slnko.position.copy(this.slnko.target.position).addScaledVector(s, 3500); if (c.right !== ro) { c.left = c.bottom = -ro; c.right = c.top = ro; c.near = 100; c.far = 7500; c.updateProjectionMatrix(); }
    const o = new T.Object3D(), b: number[] = [];
    if (this.auta) { const A = this.auta, sp = A.sv.geometry.getAttribute('position') as T.BufferAttribute; A.k.forEach((k, i) => { const r = A.trasy[k.r], q = (((k.o + t * k.v) % r.L) + r.L) % r.L, x = k.s > 0 ? q : r.L - q; this.naTrase(r, x, b); const ux = b[3] * k.s, uz = b[4] * k.s, px = b[0] - uz * 2.4, pz = b[2] + ux * 2.4; o.position.set(px, b[1] + 0.3, pz); o.rotation.set(0, Math.atan2(-uz, ux), 0); const v = orez(Math.min(q, r.L - q) / 12, 0.02) * 1.15; o.scale.setScalar(v); o.updateMatrix(); A.o.setMatrixAt(i, o.matrix); sp.setXYZ(i * 2, px + ux * 3, b[1] + 1.8, pz + uz * 3); sp.setXYZ(i * 2 + 1, px - ux * 3, b[1] + 1.8, pz - uz * 3); }); A.o.instanceMatrix.needsUpdate = sp.needsUpdate = true; (A.sv.material as T.PointsMaterial).opacity = D.noc; A.sv.visible = D.noc > 0.03; }
    if (this.vlaky) { const V = this.vlaky; V.trasy.forEach((r, j) => { const L = r.L + 400; for (let i = 0; i < 6; i++) { const q = ((t * 19 + j * 700 + L * 0.35) % L) - i * 24.5, viz = q > 0 && q < r.L; this.naTrase(r, orez(q, 0, r.L), b); o.position.set(b[0], b[1] + 0.5, b[2]); o.rotation.set(0, Math.atan2(-b[4], b[3]), 0); o.scale.setScalar(viz ? 1.15 : 0.001); o.updateMatrix(); V.o.setMatrixAt(j * 6 + i, o.matrix); } }); V.o.instanceMatrix.needsUpdate = true; }
    if (this.oblaky) { this.oblaky.position.x = ((t * 9) % 3000) - 600; const m = this.oblaky.material as T.MeshLambertMaterial; m.emissive.copy(D.dole).lerp(D.obl, 0.5); m.emissiveIntensity = 0.42 - 0.3 * D.noc; m.opacity = 0.93 - 0.55 * D.noc; }
    this.balony.forEach((g, i) => { const a = i * 2.1 + 0.7 + t * 0.006, r = 620 + i * 260; g.position.set(Math.cos(a) * r, 210 + i * 55 + Math.sin(t * 0.25 + i) * 9 + this.h(0, 0), Math.sin(a) * r); g.rotation.y = t * 0.05 + i; ((g.children[0] as T.Mesh).material as T.MeshLambertMaterial).emissiveIntensity = D.noc * (0.35 + 0.25 * Math.sin(t * 1.7 + i * 2)); });
    if (this.vtaky) { for (let i = 0; i < 26; i++) { const a = t * 0.12 + i * 0.035 + (i % 2) * 0.03, r = 380 + (i % 7) * 9, kr2 = Math.sin(t * 8 + i); o.position.set(ciel.x * 0.6 + Math.cos(a) * r, 150 + (i % 5) * 6 + Math.sin(a * 3) * 14, ciel.z * 0.6 + Math.sin(a) * r); o.rotation.set(0, -a, 0); o.scale.set(1.1, 0.4 + kr2 * 1.6, 1.1); o.updateMatrix(); this.vtaky.setMatrixAt(i, o.matrix); } this.vtaky.instanceMatrix.needsUpdate = true; this.vtaky.visible = D.noc < 0.6; }
  }
  /** rozlož = pamiatka je zdvihnutá, pod ňou ostáva terén mesta */
  zdvihni(D: Model3D, q: number, mier: number, zdvih: number) { D.nastav(q, mier, zdvih); this.vyrez.value.w = q > 0.001 ? 0 : 1; D.U.hore.value.copy(this.U.hore.value); D.U.dole.value.copy(this.U.dole.value); }
  zrus() { this.S.traverse((o: any) => { o.geometry?.dispose?.(); if (o.material) { o.material.map?.dispose?.(); o.material.dispose?.(); } }); this.S.clear(); }
}

function polomerSet([x, y]: [number, number], r: number, s: Set<string>) { for (let i = Math.floor(x - r); i <= Math.floor(x + r); i++) for (let j = Math.floor(y - r); j <= Math.floor(y + r); j++) s.add(`${i}/${j}`); }
const obsah = (r: [number, number][]) => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return s / 2; };
/** vynechá body, ktoré ležia na priamke */
function rovne(r: [number, number][]) { return r.length < 5 ? r : r.filter((b, i) => { const a = r[(i + r.length - 1) % r.length], c = r[(i + 1) % r.length]; return Math.abs((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])) > 0.12 * Math.hypot(c[0] - a[0], c[1] - a[1]); }); }
/** najmenší natočený obdĺžnik okolo pôdorysu */
function obdlznik(r: [number, number][]) {
  let naj: { A: number; u: [number, number]; m: number[] } | null = null;
  for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 1.5 && naj) continue; const u: [number, number] = [(q[0] - p[0]) / (l || 1), (q[1] - p[1]) / (l || 1)]; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (const [x, z] of r) { const a = x * u[0] + z * u[1], b = -x * u[1] + z * u[0]; a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); } const A = (a1 - a0) * (b1 - b0); if (!naj || A < naj.A) naj = { A, u, m: [a0, a1, b0, b1] }; }
  const { u, m: [a0, a1, b0, b1] } = naj!, v: [number, number] = [-u[1], u[0]], b = (a: number, c: number): [number, number] => [u[0] * a + v[0] * c, u[1] * a + v[1] * c], [x, z] = b((a0 + a1) / 2, (b0 + b1) / 2);
  return { x, z, u, v, a: a1 - a0, b: b1 - b0, r: [b(a0, b0), b(a1, b0), b(a1, b1), b(a0, b1)] };
}
/** pôdorys zmenšený dovnútra; null, keď by sa skrížil */
function dovnutra(r: [number, number][], d: number): [number, number][] | null {
  const n = r.length, sm = obsah(r) > 0 ? 1 : -1;
  for (const k of [1, 0.6, 0.35]) {
    const o = r.map((b, i): [number, number] => { const a = r[(i + n - 1) % n], c = r[(i + 1) % n], n1 = norm(a, b, sm), n2 = norm(b, c, sm), x = n1[0] + n2[0], z = n1[1] + n2[1], q = Math.max(0.35, (x * x + z * z) / 2); return [b[0] + (x / q) * d * k, b[1] + (z / q) * d * k]; });
    if (obsah(o) * sm > 0 && o.every((p, i) => { const q = o[(i + 1) % n], a = r[i], b = r[(i + 1) % n]; return (q[0] - p[0]) * (b[0] - a[0]) + (q[1] - p[1]) * (b[1] - a[1]) > 0; })) return o;
  }
  return null;
}
const norm = (a: [number, number], b: [number, number], s: number): [number, number] => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(-(b[1] - a[1]) / l) * s, ((b[0] - a[0]) / l) * s]; };
let bod_: T.Texture | null = null;
function bodka() { if (bod_) return bod_; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')!, r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(0.25, 'rgba(255,255,255,.7)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return (bod_ = new T.CanvasTexture(c)); }
