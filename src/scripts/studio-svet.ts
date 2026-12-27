// Dátové štúdio: jadro spoločné pre pohľady „Mesto“ (studio-svet-mesto.ts) a „Mapa“ (studio-svet-mapa.ts).
// Stará sa o vykresľovanie, kameru, popisky v HTML nad scénou a o to, aby človek vždy niečo videl:
// plný obraz → pri prázdnom obraze kreslenie bez žiary → plochá mapa v 2D (bez WebGL, výpadok grafiky).
import * as T from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import type { Data } from './studio-data';
import { mapa, nacitajRelief } from './studio-svet-mapa';
import { mesto } from './studio-svet-mesto';

export const FARBY = ['#ff8a5c', '#b98cff', '#ffd166', '#5fe3a1', '#4fa8ff', '#ff6fae', '#8fdc4b', '#6fd3ff', '#ffa94d', '#aebbd6', '#3fd6c6'];
export const esc = (t: string) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Vybrané miesto (obec, okres, kraj): h = hodnota, p = percentil 0 – 100, t = text s jednotkou. */
export type Miesto = { n: string; cisteN: string; kod: string; typ: 'obec' | 'okres' | 'kraj'; obce: number[]; lat: number | null; lon: number | null; h: (k: string) => number | null; p: (k: string) => number | null; t: (k: string) => string };
/** Hodnoty vybraného ukazovateľa všetkých obcí na mapu (lo, hi = okraje stupnice, t = text obce). */
export type RadObci = { v: (number | null)[]; lo: number; hi: number; sikmy: boolean; t: (i: number) => string; miesto?: (M: Miesto) => string };
export type Stav = { A: Miesto; B: Miesto | null; o: number; k: string; sos: Set<string> | null; rad: RadObci };
export type Zmena = 'miesto' | 'oblast' | 'cislo' | 'rok';
export type Mod = 'mesto' | 'mapa';
/** stred = popisok stojí mimo kruhu so stredom v tomto bode (nezakrýva scénu), pod = rovno pod ním. */
export type Menovka = { el: HTMLElement; bod: T.Vector3; vid: boolean; prio: number; stred?: T.Vector3; pod?: boolean };
type Obd = { l: number; t: number; r: number; b: number };
/** Záber: čo má byť celé vidieť (body), odkiaľ sa pozerá a koľko miesta okolo nechať popiskom. vedla = priblížený záber stojí vždy vedľa čísla, nie za ním. */
export type Zaber = { body: T.Vector3[]; ciel: T.Vector3; az: number; el: [number, number]; okraj?: Partial<Obd>; vedla?: boolean };
export type Scena = { S: T.Scene; ziara?: number; prah?: number; fov?: number; ov?: Record<string, unknown>; legenda(): string; ukaz(oblast: boolean): void; stav(co: Zmena): void; celok(): void; klik?(x: number, y: number): void; nad?(x: number, y: number): void; krok(t: number, dt: number): void };
export type Moznosti = { priObci(i: number): void; priOblasti(o: number): void; priCisle(k: string): void; legenda(t: string): void; bez3d(): void; hlavny(o: number, M: Miesto): string | null };
export type Svet = {
  D: Data; S: Stav; V: { w: number; h: number; mobil: boolean; cas: { value: number }; r: Obd }; kam: T.PerspectiveCamera; ov: OrbitControls; opt: Moznosti; pokoj: boolean;
  menovka(html: string, tr?: string, klik?: () => void): Menovka; zrusMenovku(m: Menovka | null): void; naPlatno(b: T.Vector3): [number, number, number];
  zaber(z: Zaber, ms?: number, blizko?: boolean): void; podiel(i: number): number | null; nazov(k: string): string; kratky(k: string): string; hlavny(o: number, M: Miesto): string | null; textMiesta(M: Miesto): string;
};
export type Ovladanie = { nastav(s: Stav, co: Zmena): void; mod(m: Mod, oblast?: boolean): void; celok(): void; obrazok(t: { nazov: string; pod: string; velke: string; popis: string; adresa: string }): Promise<Blob | null>; pauza(z: boolean): void; je3d(): boolean; krokuj(s: number): number; stavZaberu(): unknown };

/** 0 až 1 podľa hodnoty, krajné hodnoty orezané, pri šikmých rozdeleniach odmocnina. */
const podielZ = (r: RadObci, i: number) => { const a = r.v[i]; if (a == null) return null; const t = Math.min(1, Math.max(0, (a - r.lo) / (r.hi - r.lo || 1))); return r.sikmy ? Math.sqrt(t) : t; };

export async function vytvorSvet(host: HTMLElement, D: Data, S0: Stav, opt: Moznosti, mod0: Mod, oblast0: boolean): Promise<Ovladanie> {
  const relief = await nacitajRelief();
  const platno = host.querySelector('canvas')!, menEl = host.querySelector<HTMLElement>('.ds-menovky')!, hlEl = host.querySelector<HTMLElement>('.ds-hlava')!, udEl = host.parentElement!.querySelector<HTMLElement>('.ds-udaj')!, leEl = host.querySelector<HTMLElement>('.ds-legenda')!;
  const pokoj = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-slabozraky');
  const polia = new Map(D.OBLASTI.flatMap((o) => o.polia.map((p) => [p.k, p] as const)));
  const V: Svet['V'] = { w: 1, h: 1, mobil: host.clientWidth <= 860, cas: { value: 0 }, r: { l: 0, t: 0, r: 1, b: 1 } };
  let R: T.WebGLRenderer | null = null;
  try { R = new T.WebGLRenderer({ canvas: platno, antialias: false }); } catch { /* bez WebGL: plochá mapa */ }
  let S = S0, mod: Mod = mod0, bezi = true;

  // ---------- popisky ----------
  const menovky = new Set<Menovka>();
  const kam = new T.PerspectiveCamera(38, 1, 0.1, 400), ov = new OrbitControls(kam, platno);
  ov.enableDamping = true; ov.enablePan = false; ov.zoomSpeed = 0.6; ov.autoRotateSpeed = 0.35; platno.style.touchAction = 'pan-y';
  const v3 = new T.Vector3();
  let let_: { p0: T.Vector3; c0: T.Vector3; o0: T.Vector2; p1: T.Vector3; c1: T.Vector3; o1: T.Vector2; t: number; ms: number } | null = null;

  // ---------- záber: scéna sa vždy zmestí do voľnej plochy medzi hlavičkou, číslom a okrajmi ----------
  const posun = new T.Vector2(); let zab_: Zaber | null = null, rucne = false, prekazky: Obd[] = [];
  function volnaPlocha() {
    const h = host.getBoundingClientRect(), obd = (e: HTMLElement): Obd => { const q = e.getBoundingClientRect(); return { l: q.left - h.left, t: q.top - h.top, r: q.right - h.left, b: q.bottom - h.top }; }, m = V.mobil ? 8 : 16;
    V.r = { l: m, t: V.mobil ? obd(hlEl).b + 8 : 14, r: V.w - m, b: V.h - (V.mobil ? 8 : 12) };
    prekazky = [...(V.mobil ? [] : ([...hlEl.children].filter((e) => !e.classList.contains('ds-hladaj')) as HTMLElement[])), udEl, leEl].filter((e) => e.offsetWidth && e.textContent).map(obd).filter((q) => q.t < V.h - 4);
  }
  /** Najväčší záber, pri ktorom sú všetky body vo voľnej ploche a mimo prekážok (názov, tlačidlá, číslo a legenda v rohoch). */
  function najdiZaber(z: Zaber, W: number, H: number, r0: Obd, prek: Obd[]) {
    const s = H / 2 / Math.tan((kam.fov * Math.PI) / 360), o = z.okraj ?? {}, n = z.body.length, a = new Float32Array(n), b = new Float32Array(n), c = new Float32Array(n), d = new T.Vector3(), p = new T.Vector3(), h = new T.Vector3(), q = new T.Vector3();
    let naj = { sk: -1, D: 60, x: 0, y: 0, d: new T.Vector3(0, 0.6, 0.8) };
    for (let e = 0; e <= 6; e++) {
      const el = ((z.el[0] + ((z.el[1] - z.el[0]) * e) / 6) * Math.PI) / 180; d.set(Math.sin(z.az) * Math.cos(el), Math.sin(el), Math.cos(z.az) * Math.cos(el)); p.set(Math.cos(z.az), 0, -Math.sin(z.az)); h.crossVectors(d, p); let blizko = 0;
      for (let i = 0; i < n; i++) { q.copy(z.body[i]).sub(z.ciel); a[i] = q.dot(p); b[i] = q.dot(h); c[i] = q.dot(d); blizko = Math.max(blizko, c[i]); }
      for (let v = 0; v < 3 ** prek.length; v++) {
        if (z.vedla && prek.some((k, i) => { const j = Math.floor(v / 3 ** i) % 3; return k.t + k.b > H && k.l + k.r < W ? j !== 2 : j === 2; })) continue;
        const r = { l: r0.l + (o.l ?? 0), t: r0.t + (o.t ?? 0), r: r0.r - (o.r ?? 0), b: r0.b - (o.b ?? 0) }, volne: Obd[] = [];
        prek.forEach((k, i) => { const j = Math.floor(v / 3 ** i) % 3; if (j === 0) volne.push(k); else if (j === 1) { if (k.t + k.b < H) r.t = Math.max(r.t, k.b + 8 + (o.t ?? 0)); else r.b = Math.min(r.b, k.t - 8 - (o.b ?? 0)); } else if (k.l + k.r < W) r.l = Math.max(r.l, k.r + 14 + (o.l ?? 0)); else r.r = Math.min(r.r, k.l - 14 - (o.r ?? 0)); });
        const rw = r.r - r.l, rh = r.b - r.t; if (rw < 60 || rh < 60) continue;
        let lo = blizko + 1, hi = blizko + 400, x0 = 0, x1 = 0, y0 = 0, y1 = 0; const meraj = (D: number) => { x0 = y0 = 1e9; x1 = y1 = -1e9; for (let i = 0; i < n; i++) { const k = s / (D - c[i]), x = a[i] * k, y = -b[i] * k; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } };
        for (let i = 0; i < 18; i++) { const D = (lo + hi) / 2; meraj(D); if (x1 - x0 <= rw && y1 - y0 <= rh) hi = D; else lo = D; } meraj(hi);
        const sk = (x1 - x0) * (y1 - y0); if (sk <= naj.sk) continue; const X = (r.l + r.r - x0 - x1) / 2, Y = (r.t + r.b - y0 - y1) / 2; let ok = true;
        for (let i = 0; ok && i < n; i++) { const k = s / (hi - c[i]), x = X + a[i] * k, y = Y - b[i] * k; ok = !volne.some((u) => x > u.l - 10 && x < u.r + 10 && y > u.t - 10 - (o.b ?? 0) * 0.5 && y < u.b + 10 + (o.t ?? 0)); }
        if (ok) naj = { sk, D: hi, x: W / 2 - X, y: H / 2 - Y, d: d.clone() };
      }
    }
    return { p: z.ciel.clone().addScaledVector(naj.d, naj.D), c: z.ciel.clone(), o: new T.Vector2(naj.x, naj.y) };
  }
  function naZaber(ms: number) {
    if (!zab_) return; if (ov.autoRotate) zab_.az = Math.atan2(kam.position.x - ov.target.x, kam.position.z - ov.target.z);
    const n = najdiZaber(zab_, V.w, V.h, V.r, prekazky); if (let_ && ms < 1) { let_.p1 = n.p; let_.c1 = n.c; let_.o1 = n.o; return; }
    let_ = { p0: kam.position.clone(), c0: ov.target.clone(), o0: posun.clone(), p1: n.p, c1: n.c, o1: n.o, t: 0, ms: pokoj ? 1 : Math.max(1, ms) };
  }
  const pohol = (z: boolean) => { rucne = z; host.classList.toggle('ds-blizko', z); };
  const E: Svet = {
    D, V, kam, ov, opt, pokoj, get S() { return S; },
    menovka(html, tr = '', klik) { const el = document.createElement('div'); el.className = 'ds-mn ' + tr; el.dataset.m = mod; el.innerHTML = html; el.hidden = true; if (klik) { el.classList.add('kl'); el.addEventListener('click', klik); } menEl.append(el); const m = { el, bod: new T.Vector3(), vid: true, prio: 0 }; menovky.add(m); return m; },
    zrusMenovku(m) { if (m) { m.el.remove(); menovky.delete(m); } },
    naPlatno(b) { v3.copy(b).project(kam); return [(v3.x * 0.5 + 0.5) * V.w, (0.5 - v3.y * 0.5) * V.h, v3.z]; },
    zaber(z, ms = 1600, blizko = false) { zab_ = z; rucne = false; host.classList.toggle('ds-blizko', blizko); let_ = null; volnaPlocha(); naZaber(ms); },
    podiel: (i) => podielZ(S.rad, i), nazov: (k) => (polia.get(k)?.n ?? k).replace(/ \(.*\)/, ''),
    kratky: (k) => POPIS[k] ?? (polia.get(k)?.n ?? k).replace(/ \(.*\)/, ''), hlavny: opt.hlavny, textMiesta: (M) => S.rad.miesto?.(M) ?? M.t(S.k),
  };
  const hr = (q: number[], r: number[]) => r[0] < q[2] + 4 && r[2] > q[0] - 4 && r[1] < q[3] + 2 && r[3] > q[1] - 2;
  function popisky() {
    const zab: number[][] = prekazky.map((q) => [q.l, q.t, q.r, q.b]), v = V.r;
    for (const m of [...menovky].sort((a, b) => b.prio - a.prio)) {
      if (!m.vid) { m.el.hidden = true; continue; }
      let [x, y, z] = E.naPlatno(m.bod); if (z > 1 || x < -40 || x > V.w + 40) { m.el.hidden = true; continue; }
      m.el.hidden = false; const w = m.el.offsetWidth, h = m.el.offsetHeight, hl = m.prio >= 9;
      if (m.stred && m.pod) { x = E.naPlatno(m.stred)[0]; y += h + 6; } else if (m.stred) { // popisok pri okraji kruhu: posunie sa od stredu von o svoju veľkosť
        const [cx, cy] = E.naPlatno(m.stred), sk = Math.max(0.3, Math.sin(Math.PI / 2 - ov.getPolarAngle())), a = x - cx, b = (y - cy) / sk, d = Math.hypot(a, b) || 1; x += (a / d) * (w / 2 + 8); y += (b / d) * (h / 2 + 6) + h / 2;
      }
      let X = Math.min(Math.max(x, v.l + w / 2), v.r - w / 2); const Y = Math.min(Math.max(y, v.t + h), V.h - 6);
      if (!hl && (Math.abs(Y - y) > 10 || (m.stred && Math.abs(X - x) > 10))) { m.el.hidden = true; continue; }
      let r = [X - w / 2, Y - h, X + w / 2, Y]; const q = zab.find((o) => hr(o, r));
      if (q) { if (!hl) { m.el.hidden = true; continue; } const vp = q[2] + 6 + w / 2, vl = q[0] - 6 - w / 2; X = (X >= (q[0] + q[2]) / 2 && vp + w / 2 < v.r) || vl - w / 2 < v.l ? vp : vl; r = [X - w / 2, Y - h, X + w / 2, Y]; }
      zab.push(r); m.el.style.transform = `translate(${r[0].toFixed(1)}px,${r[1].toFixed(1)}px)`;
    }
  }
  const legenda = () => opt.legenda(plocha ? `Každý bod je jedna obec, svetlejší a väčší bod = vyššia hodnota: ${E.nazov(S.k).toLowerCase()}. 3D sa v tomto prehliadači nedá zobraziť.` : (scena?.legenda() ?? ''));

  // ---------- plochá mapa bez WebGL ----------
  let plocha: CanvasRenderingContext2D | null = null;
  function naPlochu() {
    if (plocha) return; bezi = false; R?.dispose(); R = null;
    const c = document.createElement('canvas'); c.className = 'ds-plocha'; c.tabIndex = 0; c.setAttribute('aria-label', 'Mapa obcí podľa vybraného čísla. Rovnaké čísla sú v zozname.'); platno.replaceWith(c); menEl.hidden = true; plocha = c.getContext('2d')!;
    c.addEventListener('click', (e) => { const b = c.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let n = -1, d = 300; body2d.forEach(([a, q], i) => { const w = (a - x) ** 2 + (q - y) ** 2; if (w < d) { d = w; n = i; } }); if (n >= 0) opt.priObci(n); });
    kresli2d(); opt.bez3d(); legenda();
  }
  let body2d: [number, number][] = [];
  function kresli2d() {
    if (!plocha) return; const g = plocha, c = g.canvas, d = Math.min(devicePixelRatio, 2), w = host.clientWidth, h = host.clientHeight; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    const mob = w <= 860, le = prekazky.length ? Math.max(V.r.l, ...prekazky.filter((q) => q.l + q.r < w).map((q) => q.r + 14)) : V.r.l, W = V.r.r - le, hd = Math.max(V.r.t, ...prekazky.filter((q) => q.t + q.b < h).map((q) => q.b + 8)), H = V.r.b - hd - 24, kx = 0.66, s = Math.min(W / (5.8 * kx), H / 1.95), x0 = le + (W - 5.75 * kx * s) / 2, y0 = hd + 4 + (H - 1.9 * s) / 2, X = (lo: number) => x0 + (lo - 16.82) * kx * s, Y = (la: number) => y0 + (49.62 - la) * s;
    const cesta = (a: number[]) => { g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(X(a[i]), Y(a[i + 1])); };
    cesta(relief.hranica); g.fillStyle = '#13233f'; g.fill(); g.strokeStyle = '#9cc8ff'; g.lineWidth = 1.5; g.stroke(); g.strokeStyle = '#5f86bf66'; g.lineWidth = 1; relief.okresy.forEach((a) => { cesta(a); g.stroke(); });
    body2d = D.OBCE.map((o) => (o.lat == null || o.lon == null ? [-99, -99] : [X(o.lon), Y(o.lat)]));
    g.fillStyle = FARBY[S.o]; body2d.forEach(([x, y], i) => { const p = E.podiel(i); if (p == null) return; g.globalAlpha = 0.25 + p * 0.75; g.beginPath(); g.arc(x, y, 1 + p * (mob ? 2.4 : 4), 0, 7); g.fill(); }); g.globalAlpha = 1;
    let pred: number[] | null = null;
    for (const [M, f] of [[S.A, '#ff4d5e'], [S.B, '#ffb52e']] as const) { if (!M || M.lat == null || M.lon == null) continue; const x = X(M.lon), y = Y(M.lat), t = `${M.n}: ${E.textMiesta(M)}`; g.strokeStyle = f; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 9, 0, 7); g.stroke(); g.font = '700 15px "Space Grotesk Variable",sans-serif'; const tw = g.measureText(t).width + 20, tx = Math.min(Math.max(x - tw / 2, 6), w - tw - 6); const ty = pred && tx < pred[2] + 4 && tx + tw > pred[0] - 4 && Math.abs(y - 44 - pred[1]) < 32 ? y + 16 : y - 44; pred = [tx, ty, tx + tw]; g.fillStyle = f; g.beginPath(); g.roundRect(tx, ty, tw, 28, 8); g.fill(); g.fillStyle = f === '#ff4d5e' ? '#fff' : '#181000'; g.fillText(t, tx + 10, ty + 19); }
  }

  // ---------- vykresľovanie ----------
  let comp: EffectComposer | null = null, bloom!: UnrealBloomPass, rp!: RenderPass, scena: Scena | null = null, bezZiary = false;
  const sceny: Partial<Record<Mod, Scena>> = {};
  // pomalá grafika (firemný počítač, starší telefón): najprv nižšie rozlíšenie, potom bez žiary
  let slabe = 0, pomale = 0, okno = 0;
  const vyrez = () => { kam.setViewOffset(V.w, V.h, posun.x, posun.y, V.w, V.h); kam.updateProjectionMatrix(); };
  function velkost() {
    V.w = host.clientWidth; V.h = host.clientHeight; V.mobil = V.w <= 860; if (!V.w || !V.h) return; volnaPlocha();
    if (plocha) { kresli2d(); return; } if (!scena || !R || !comp) return;
    R.setPixelRatio(Math.min(devicePixelRatio, V.mobil ? 1.6 : 1.75) * [1, 0.7, 0.5][slabe]); bloom.enabled = slabe < 2; R.setSize(V.w, V.h, false); comp.setPixelRatio(R.getPixelRatio()); comp.setSize(V.w, V.h);
    kam.aspect = V.w / V.h; if (!rucne && zab_) { const bol = !!let_; naZaber(0); if (!bol && let_) { kam.position.copy(let_!.p1); ov.target.copy(let_!.c1); posun.copy(let_!.o1); let_ = null; } } vyrez();
  }
  /** Zmenil sa text okolo scény (iné číslo, porovnanie): záber sa plynule prispôsobí. */
  function okolie() { if (!V.w || !host.clientWidth) return; const pred = JSON.stringify([V.r, prekazky]); volnaPlocha(); if (plocha) kresli2d(); else if (!rucne && JSON.stringify([V.r, prekazky]) !== pred) naZaber(let_ ? 0 : 600); }
  const mini = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; mini.canvas.width = 24; mini.canvas.height = 14;
  let zle = 0, dalsia = 0, snimok = 0;
  /** Naozaj sa niečo nakreslilo? Prázdny obraz: najprv jednoduchšie kreslenie, potom plochá mapa. */
  function kontrola() {
    if (++snimok < dalsia) return; dalsia = snimok + (snimok < 200 ? 12 : 240);
    mini.clearRect(0, 0, 24, 14); mini.drawImage(platno, 0, 0, 24, 14); const d = mini.getImageData(0, 0, 24, 14).data; let lo = 255, hi = 0, diery = 0;
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 200) diery++; const j = (d[i] + d[i + 1] + d[i + 2]) / 3; lo = Math.min(lo, j); hi = Math.max(hi, j); }
    if (diery > 100 || hi - lo < 4) { if (++zle >= 2) { zle = snimok = dalsia = 0; if (bezZiary) naPlochu(); else bezZiary = true; } } else zle = 0;
  }
  function kresli() { if (!R || !scena) return; R.info.reset(); if (bezZiary) R.render(scena.S, kam); else comp!.render(); }
  function snimka(dt: number, obraz = true) {
    if (!scena || !R) return; V.cas.value += dt;
    if (let_) { let_.t = Math.min(1, let_.t + (dt * 1000) / let_.ms); const e = let_.t < 0.5 ? 4 * let_.t ** 3 : 1 - (-2 * let_.t + 2) ** 3 / 2; kam.position.lerpVectors(let_.p0, let_.p1, e); ov.target.lerpVectors(let_.c0, let_.c1, e); posun.lerpVectors(let_.o0, let_.o1, e); vyrez(); if (let_.t >= 1) let_ = null; }
    ov.update(dt); kam.updateMatrixWorld(); scena.krok(V.cas.value, dt); if (obraz) { kresli(); popisky(); kontrola(); }
  }
  let last = 0, vidno = true, raf = 0;
  function slucka(t: number) {
    raf = 0; if (!bezi || !vidno || !R) return; raf = requestAnimationFrame(slucka); const ms = t - last; last = t; if (document.hidden) return;
    okno++; if (ms > 42) pomale++; if (okno >= 24) { if (pomale > 16 && slabe < 2) { slabe++; velkost(); } okno = pomale = 0; }
    snimka(Math.min(0.05, ms / 1000));
  }
  const spusti = () => { if (!raf && R) { last = performance.now(); okno = pomale = 0; raf = requestAnimationFrame(slucka); } };
  function prepni(m: Mod, oblast: boolean) {
    mod = m; if (!R) { kresli2d(); legenda(); return; }
    for (const x of menovky) x.vid = false; let_ = null; scena = sceny[m] ??= (m === 'mesto' ? mesto : mapa)(E); for (const x of menovky) if (x.el.dataset.m === m) x.vid = true;
    rp.scene = scena.S; bloom.strength = scena.ziara ?? 0.6; bloom.threshold = scena.prah ?? 0.75; bloom.radius = 0.55; kam.fov = scena.fov ?? 38; snimok = dalsia = zle = 0;
    Object.assign(ov, { minDistance: 3, maxDistance: 90, maxPolarAngle: 1.45, minPolarAngle: 0.15, autoRotate: false, ...scena.ov }); zab_ = null; velkost(); legenda(); scena.ukaz(oblast);
  }

  const posunute = () => pohol(true);
  if (R) {
    R.info.autoReset = false;
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
    comp = new EffectComposer(R, new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 })); rp = new RenderPass(new T.Scene(), kam); bloom = new UnrealBloomPass(new T.Vector2(256, 256), 0.6, 0.5, 0.8); const vyst = new OutputPass(); [rp, bloom, vyst].forEach((p) => comp!.addPass(p));
    // jediný chybný bod (NaN) by žiara rozliala po celom obraze a scéna by zmizla, preto sa farby pred žiarou aj na výstupe orežú
    for (const m of [bloom.materialHighPassFilter, vyst.material]) m.fragmentShader = m.fragmentShader.replace('void main()', 'float c1(highp float x){return (x>0.&&x<200.)?min(x,60.):0.;} vec4 cisty(vec4 c){return vec4(c1(c.r),c1(c.g),c1(c.b),1.);} void main()').replace('texture2D( tDiffuse, vUv )', 'cisty(texture2D( tDiffuse, vUv ))');
    let dole: [number, number] | null = null; const rel = (e: PointerEvent): [number, number] => { const r = platno.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    platno.addEventListener('pointerdown', (e) => { dole = [e.clientX, e.clientY]; if (let_) { let_ = null; pohol(true); } ov.autoRotate = false; }); ov.addEventListener('start', () => { ov.addEventListener('change', posunute); }); ov.addEventListener('end', () => ov.removeEventListener('change', posunute));
    platno.addEventListener('pointerup', (e) => { if (dole && Math.hypot(e.clientX - dole[0], e.clientY - dole[1]) < 7) scena?.klik?.(...rel(e)); dole = null; });
    let mys = 0; platno.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || e.buttons || mys) return; const b = rel(e); mys = requestAnimationFrame(() => { mys = 0; scena?.nad?.(...b); }); });
    // koliesko posúva stránku, približuje až s Ctrl alebo po kliknutí do scény
    platno.addEventListener('wheel', (e) => { if (!e.ctrlKey && document.activeElement !== platno) e.stopImmediatePropagation(); }, { capture: true });
    platno.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: 10 }[e.key]; if (d) { e.preventDefault(); opt.priOblasti((S.o + d) % D.OBLASTI.length); } });
    platno.addEventListener('webglcontextlost', (e) => { e.preventDefault(); naPlochu(); });
    new IntersectionObserver((z) => { vidno = z.at(-1)!.isIntersecting; if (vidno) spusti(); }).observe(host);
  } else naPlochu();
  new ResizeObserver(velkost).observe(host); const roOk = new ResizeObserver(okolie); [hlEl, ...hlEl.children, udEl, leEl].forEach((e) => roOk.observe(e));
  prepni(mod, oblast0); spusti();

  return {
    nastav(s, co) { S = s; if (plocha) kresli2d(); else { legenda(); scena?.stav(co); } },
    mod: (m, oblast = false) => prepni(m, oblast), celok() { scena?.celok(); legenda(); }, je3d: () => !plocha,
    pauza(z) { bezi = !z && !plocha; if (bezi) { velkost(); spusti(); } else if (plocha && !z) kresli2d(); },
    krokuj(s) { bezi = false; for (let i = 0; i < s * 30; i++) snimka(1 / 30, false); snimka(0.001); return R?.info.render.calls ?? 0; }, stavZaberu: () => ({ r: V.r, prekazky, rucne, posun, zab: zab_?.vedla, w: V.w, h: V.h }),
    async obrazok(t) {
      const W = 1200, H = 630, c = document.createElement('canvas'), g = c.getContext('2d')!; c.width = W; c.height = H; g.fillStyle = '#070b16'; g.fillRect(0, 0, W, H);
      if (!plocha && R && comp && scena) { // scéna sa pre obrázok nakreslí nanovo v jeho rozmere, so stredom vpravo od textu
        const kp = kam.position.clone(), kc = ov.target.clone(), n = zab_ && !rucne ? najdiZaber({ ...zab_, okraj: {} }, W, H, { l: 470, t: 24, r: W - 20, b: H - 20 }, []) : { p: kp, c: kc, o: new T.Vector2(-190, 0) };
        R.setPixelRatio(1); R.setSize(W, H, false); comp.setPixelRatio(1); comp.setSize(W, H); kam.position.copy(n.p); kam.lookAt(n.c); kam.aspect = W / H; kam.setViewOffset(W, H, n.o.x, n.o.y, W, H); kam.updateProjectionMatrix(); kam.updateMatrixWorld();
        kresli(); g.drawImage(platno, 0, 0, W, H); kam.position.copy(kp); kam.lookAt(kc); velkost(); kresli();
      } else if (plocha) { const z = plocha.canvas, sk = Math.max(W / z.width, H / z.height); g.drawImage(z, (W - z.width * sk) / 2, (H - z.height * sk) / 2, z.width * sk, z.height * sk); }
      const gr = g.createLinearGradient(0, 0, 620, 0); gr.addColorStop(0, '#070b16f2'); gr.addColorStop(1, '#070b1600'); g.fillStyle = gr; g.fillRect(0, 0, 620, H);
      const F = getComputedStyle(document.body).fontFamily, p = (s: string, v: number, w: number, f: string, x: string, max = 470) => { g.fillStyle = f; g.font = `${w} ${v}px ${F}`; g.fillText(x, 48, Number(s), max); };
      p('120', t.nazov.length > 14 ? 58 : 76, 700, '#fff', t.nazov); t.pod.split('\n').forEach((x, i) => p(String(160 + i * 34), 24, i ? 700 : 400, i ? '#ffb52e' : '#a9b6cc', x)); p('390', 104, 700, FARBY[S.o], t.velke); const sl = t.popis.split(' '), r = ['']; for (const x of sl) { if ((r.at(-1) + x).length > 34) r.push(''); r[r.length - 1] += x + ' '; } r.slice(0, 3).forEach((x, i) => p(String(440 + i * 38), 29, 500, '#eef3fb', x.trim())); p('592', 21, 500, '#a9b6cc', t.adresa);
      return new Promise((ok) => c.toBlob((b) => ok(b), 'image/png'));
    },
  };
}

/** Kratšie popisy hlavných čísel nad štvrťami. */
const POPIS: Record<string, string> = { obyv: 'Obyvatelia', vs: 'Vysokoškoláci', firmy: 'Firmy na 1 000 ľudí', inv: 'Investície na osobu', m2: 'Priemerný byt', jedlo: 'Reštaurácie a kaviarne', les: 'Lesy', tep: 'Priemerná teplota', tri: 'Triedený odpad', uc: 'Volebná účasť 2026', lozka: 'Turistické lôžka' };
