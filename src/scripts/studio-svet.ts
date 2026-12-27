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
export type Menovka = { el: HTMLElement; bod: T.Vector3; vid: boolean; prio: number };
export type Scena = { S: T.Scene; dole?: number; ziara?: number; prah?: number; fov?: number; ov?: Record<string, unknown>; legenda(): string; ukaz(oblast: boolean): void; stav(co: Zmena): void; celok(): void; klik?(x: number, y: number): void; nad?(x: number, y: number): void; krok(t: number, dt: number): void };
export type Moznosti = { priObci(i: number): void; priOblasti(o: number): void; priCisle(k: string): void; legenda(t: string): void; bez3d(): void; hlavny(o: number, M: Miesto): string | null };
export type Svet = {
  D: Data; S: Stav; V: { w: number; h: number; panel: number; mobil: boolean; cas: { value: number }; hl: [number, number] }; kam: T.PerspectiveCamera; ov: OrbitControls; opt: Moznosti; pokoj: boolean;
  menovka(html: string, tr?: string, klik?: () => void): Menovka; zrusMenovku(m: Menovka | null): void; naPlatno(b: T.Vector3): [number, number, number];
  let(p: T.Vector3, c: T.Vector3, ms?: number): void; podiel(i: number): number | null; nazov(k: string): string; kratky(k: string): string; hlavny(o: number, M: Miesto): string | null; textMiesta(M: Miesto): string;
};
export type Ovladanie = { nastav(s: Stav, co: Zmena): void; mod(m: Mod, oblast?: boolean): void; celok(): void; obrazok(t: { nazov: string; pod: string; velke: string; popis: string; adresa: string }): Promise<Blob | null>; pauza(z: boolean): void; je3d(): boolean; krokuj(s: number): number };

/** 0 až 1 podľa hodnoty, krajné hodnoty orezané, pri šikmých rozdeleniach odmocnina. */
const podielZ = (r: RadObci, i: number) => { const a = r.v[i]; if (a == null) return null; const t = Math.min(1, Math.max(0, (a - r.lo) / (r.hi - r.lo || 1))); return r.sikmy ? Math.sqrt(t) : t; };

export async function vytvorSvet(host: HTMLElement, D: Data, S0: Stav, opt: Moznosti, mod0: Mod, oblast0: boolean): Promise<Ovladanie> {
  const relief = await nacitajRelief();
  const platno = host.querySelector('canvas')!, menEl = host.querySelector<HTMLElement>('.ds-menovky')!, hlEl = host.querySelector<HTMLElement>('.ds-hlava')!;
  const pokoj = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-slabozraky');
  const polia = new Map(D.OBLASTI.flatMap((o) => o.polia.map((p) => [p.k, p] as const)));
  const V: Svet['V'] = { w: 1, h: 1, panel: 0, mobil: host.clientWidth <= 860, cas: { value: 0 }, hl: [0, 0] };
  let R: T.WebGLRenderer | null = null;
  try { R = new T.WebGLRenderer({ canvas: platno, antialias: false }); } catch { /* bez WebGL: plochá mapa */ }
  let S = S0, mod: Mod = mod0, bezi = true;

  // ---------- popisky ----------
  const menovky = new Set<Menovka>();
  const kam = new T.PerspectiveCamera(38, 1, 0.1, 400), ov = new OrbitControls(kam, platno);
  ov.enableDamping = true; ov.enablePan = false; ov.zoomSpeed = 0.6; ov.autoRotateSpeed = 0.35; platno.style.touchAction = 'pan-y';
  const v3 = new T.Vector3();
  let let_: { p0: T.Vector3; c0: T.Vector3; p1: T.Vector3; c1: T.Vector3; t: number; ms: number } | null = null;
  const E: Svet = {
    D, V, kam, ov, opt, pokoj, get S() { return S; },
    menovka(html, tr = '', klik) { const el = document.createElement('div'); el.className = 'ds-mn ' + tr; el.dataset.m = mod; el.innerHTML = html; el.hidden = true; if (klik) { el.classList.add('kl'); el.addEventListener('click', klik); } menEl.append(el); const m = { el, bod: new T.Vector3(), vid: true, prio: 0 }; menovky.add(m); return m; },
    zrusMenovku(m) { if (m) { m.el.remove(); menovky.delete(m); } },
    naPlatno(b) { v3.copy(b).project(kam); return [(v3.x * 0.5 + 0.5) * V.w, (0.5 - v3.y * 0.5) * V.h, v3.z]; },
    let(p, c, ms = 1600) { let_ = { p0: kam.position.clone(), c0: ov.target.clone(), p1: p.clone(), c1: c.clone(), t: 0, ms: pokoj ? 1 : ms }; },
    podiel: (i) => podielZ(S.rad, i), nazov: (k) => (polia.get(k)?.n ?? k).replace(/ \(.*\)/, ''),
    kratky: (k) => POPIS[k] ?? (polia.get(k)?.n ?? k).replace(/ \(.*\)/, ''), hlavny: opt.hlavny, textMiesta: (M) => S.rad.miesto?.(M) ?? M.t(S.k),
  };
  function popisky() {
    const zab: number[][] = [];
    for (const m of [...menovky].sort((a, b) => b.prio - a.prio)) {
      if (!m.vid) { m.el.hidden = true; continue; }
      const [x, y, z] = E.naPlatno(m.bod), pr = V.w - V.panel; if (z > 1 || x < -40 || x > V.w + 40 || (x > pr && m.prio < 9)) { m.el.hidden = true; continue; }
      m.el.hidden = false; const w = m.el.offsetWidth, h = m.el.offsetHeight, X = Math.min(Math.max(x, w / 2 + 8), pr - w / 2 - 8);
      const Y = Math.min(V.h - 8, m.prio >= 9 && X - w / 2 < V.hl[0] ? Math.max(y, V.hl[1] + h + 6) : Math.max(y, h + 8)), r = [X - w / 2, Y - h, X + w / 2, Y];
      if ((m.prio < 9 && zab.some((q) => r[0] < q[2] + 4 && r[2] > q[0] - 4 && r[1] < q[3] + 2 && r[3] > q[1] - 2)) || (m.prio < 9 && r[0] < V.hl[0] && r[1] < V.hl[1])) { m.el.hidden = true; continue; }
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
    const mob = w <= 860, W = w - (mob ? 32 : 470), H = h - (mob ? 190 : 230), kx = 0.66, s = Math.min(W / (5.8 * kx), H / 1.95), x0 = 16 + (W - 5.75 * kx * s) / 2, y0 = (mob ? 130 : 170) + (H - 1.9 * s) / 2, X = (lo: number) => x0 + (lo - 16.82) * kx * s, Y = (la: number) => y0 + (49.62 - la) * s;
    const cesta = (a: number[]) => { g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(X(a[i]), Y(a[i + 1])); };
    cesta(relief.hranica); g.fillStyle = '#13233f'; g.fill(); g.strokeStyle = '#9cc8ff'; g.lineWidth = 1.5; g.stroke(); g.strokeStyle = '#5f86bf66'; g.lineWidth = 1; relief.okresy.forEach((a) => { cesta(a); g.stroke(); });
    body2d = D.OBCE.map((o) => (o.lat == null || o.lon == null ? [-99, -99] : [X(o.lon), Y(o.lat)]));
    g.fillStyle = FARBY[S.o]; body2d.forEach(([x, y], i) => { const p = E.podiel(i); if (p == null) return; g.globalAlpha = 0.25 + p * 0.75; g.beginPath(); g.arc(x, y, 1 + p * (mob ? 2.4 : 4), 0, 7); g.fill(); }); g.globalAlpha = 1;
    for (const [M, f] of [[S.A, '#ff4d5e'], [S.B, '#ffb52e']] as const) { if (!M || M.lat == null || M.lon == null) continue; const x = X(M.lon), y = Y(M.lat), t = `${M.n}: ${E.textMiesta(M)}`; g.strokeStyle = f; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 9, 0, 7); g.stroke(); g.font = '700 15px "Space Grotesk Variable",sans-serif'; const tw = g.measureText(t).width + 20, tx = Math.min(Math.max(x - tw / 2, 6), (mob ? w : w - 430) - tw - 6); g.fillStyle = f; g.beginPath(); g.roundRect(tx, y - 44, tw, 28, 8); g.fill(); g.fillStyle = f === '#ff4d5e' ? '#fff' : '#181000'; g.fillText(t, tx + 10, y - 25); }
  }

  // ---------- vykresľovanie ----------
  let comp: EffectComposer | null = null, bloom!: UnrealBloomPass, rp!: RenderPass, scena: Scena | null = null, bezZiary = false;
  const sceny: Partial<Record<Mod, Scena>> = {};
  // pomalá grafika (firemný počítač, starší telefón): najprv nižšie rozlíšenie, potom bez žiary
  let slabe = 0, pomale = 0, okno = 0;
  function velkost() {
    V.w = host.clientWidth; V.h = host.clientHeight; V.mobil = V.w <= 860; if (!V.w || !V.h) return;
    if (plocha) { kresli2d(); return; } if (!scena || !R || !comp) return;
    const h = hlEl.getBoundingClientRect(), r = host.getBoundingClientRect(); V.hl = [h.right - r.left, h.bottom - r.top];
    R.setPixelRatio(Math.min(devicePixelRatio, V.mobil ? 1.6 : 1.75) * [1, 0.7, 0.5][slabe]); bloom.enabled = slabe < 2; R.setSize(V.w, V.h, false); comp.setPixelRatio(R.getPixelRatio()); comp.setSize(V.w, V.h);
    kam.aspect = V.w / V.h; V.panel = V.mobil ? 0 : V.w <= 1080 ? 360 : 420;
    // panel zakrýva pravý okraj, stred scény sa posunie doľava
    kam.setViewOffset(V.w, V.h, V.panel ? V.panel / 2 - 5 : 0, V.mobil ? -V.h * (scena.dole ?? 0.06) : 0, V.w, V.h); kam.updateProjectionMatrix();
  }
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
    if (let_) { let_.t = Math.min(1, let_.t + (dt * 1000) / let_.ms); const e = let_.t < 0.5 ? 4 * let_.t ** 3 : 1 - (-2 * let_.t + 2) ** 3 / 2; kam.position.lerpVectors(let_.p0, let_.p1, e); ov.target.lerpVectors(let_.c0, let_.c1, e); if (let_.t >= 1) let_ = null; }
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
    Object.assign(ov, { minDistance: 3, maxDistance: 90, maxPolarAngle: 1.45, minPolarAngle: 0.15, autoRotate: false, ...scena.ov }); velkost(); scena.ukaz(oblast); legenda();
  }

  if (R) {
    R.info.autoReset = false;
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
    comp = new EffectComposer(R, new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 })); rp = new RenderPass(new T.Scene(), kam); bloom = new UnrealBloomPass(new T.Vector2(256, 256), 0.6, 0.5, 0.8); const vyst = new OutputPass(); [rp, bloom, vyst].forEach((p) => comp!.addPass(p));
    // jediný chybný bod (NaN) by žiara rozliala po celom obraze a scéna by zmizla, preto sa farby pred žiarou aj na výstupe orežú
    for (const m of [bloom.materialHighPassFilter, vyst.material]) m.fragmentShader = m.fragmentShader.replace('void main()', 'float c1(highp float x){return (x>0.&&x<200.)?min(x,60.):0.;} vec4 cisty(vec4 c){return vec4(c1(c.r),c1(c.g),c1(c.b),1.);} void main()').replace('texture2D( tDiffuse, vUv )', 'cisty(texture2D( tDiffuse, vUv ))');
    let dole: [number, number] | null = null; const rel = (e: PointerEvent): [number, number] => { const r = platno.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    platno.addEventListener('pointerdown', (e) => { dole = [e.clientX, e.clientY]; let_ = null; ov.autoRotate = false; });
    platno.addEventListener('pointerup', (e) => { if (dole && Math.hypot(e.clientX - dole[0], e.clientY - dole[1]) < 7) scena?.klik?.(...rel(e)); dole = null; });
    let mys = 0; platno.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || e.buttons || mys) return; const b = rel(e); mys = requestAnimationFrame(() => { mys = 0; scena?.nad?.(...b); }); });
    // koliesko posúva stránku, približuje až s Ctrl alebo po kliknutí do scény
    platno.addEventListener('wheel', (e) => { if (!e.ctrlKey && document.activeElement !== platno) e.stopImmediatePropagation(); }, { capture: true });
    platno.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: 10 }[e.key]; if (d) { e.preventDefault(); opt.priOblasti((S.o + d) % D.OBLASTI.length); } });
    platno.addEventListener('webglcontextlost', (e) => { e.preventDefault(); naPlochu(); });
    new IntersectionObserver((z) => { vidno = z.at(-1)!.isIntersecting; if (vidno) spusti(); }).observe(host);
  } else naPlochu();
  new ResizeObserver(velkost).observe(host);
  prepni(mod, oblast0); spusti();

  return {
    nastav(s, co) { S = s; if (plocha) kresli2d(); else scena?.stav(co); legenda(); },
    mod: (m, oblast = false) => prepni(m, oblast), celok() { scena?.celok(); legenda(); }, je3d: () => !plocha,
    pauza(z) { bezi = !z && !plocha; if (bezi) { velkost(); spusti(); } else if (plocha && !z) kresli2d(); },
    krokuj(s) { bezi = false; for (let i = 0; i < s * 30; i++) snimka(1 / 30, false); snimka(0.001); return R?.info.render.calls ?? 0; },
    async obrazok(t) {
      const W = 1200, H = 630, c = document.createElement('canvas'), g = c.getContext('2d')!; c.width = W; c.height = H; g.fillStyle = '#070b16'; g.fillRect(0, 0, W, H);
      if (!plocha && R && comp && scena) { // scéna sa pre obrázok nakreslí nanovo v jeho rozmere, bez miesta pre panel a so stredom vpravo od textu
        R.setPixelRatio(1); R.setSize(W, H, false); comp.setPixelRatio(1); comp.setSize(W, H); kam.aspect = W / H; kam.setViewOffset(W, H, -190, 0, W, H); kam.updateProjectionMatrix();
        kresli(); g.drawImage(platno, 0, 0, W, H); velkost(); kresli();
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
