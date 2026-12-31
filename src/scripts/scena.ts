// Jadro 3D scén na stránkach (profil poslanca, stránka mesta, úvod): vykresľovanie, kamera, menovky nad scénou.
// Všetko dôležité je v HTML stránky, scéna je len obraz k nemu: bez WebGL, pri výpadku grafiky alebo prázdnom obraze
// ostane na jej mieste obrázok (.sc-zaloha). Three.js sa sťahuje až po načítaní stránky a len keď je scéna blízko.
import * as T from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

export type Menovka = { e: HTMLElement; bod: T.Vector3; prio: number; w: number; h: number };
export type Scena = {
  S: T.Scene; ziara: number; prah: number; svetlo: number; fov: number; posun: number; ov?: Record<string, number>;
  /** popisky smú stáť aj pod textom vľavo (text scénu nezakrýva) */
  volno?: boolean;
  /** mapa: približovanie kolieskom a tlačidlami; priblizenie = po zmene (1 = celý záber) */
  lupa?: boolean; priblizenie?(z: number): void;
  kamera(prva: boolean): void; klik?(x: number, y: number): void; krok(t: number, dt: number): void;
};
export type Jadro = {
  host: HTMLElement; V: { w: number; h: number; mobil: boolean }; pokoj: boolean;
  menovka(html: string, trieda?: string): Menovka; zrus(m: Menovka | null): void;
  let3(p: T.Vector3, c: T.Vector3, ms?: number): void; skok(p: T.Vector3, c: T.Vector3): void;
  naPlatno(p: T.Vector3): [number, number, number]; luc(x: number, y: number, co: T.Object3D[]): T.Intersection | undefined;
};
export const esc = (t: string) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const std = (c: number, o: T.MeshStandardMaterialParameters = {}) => new T.MeshStandardMaterial({ color: c, roughness: 0.65, ...o });
/** Svietiaci materiál (lampy, okná, lemy). */
export const svet = (c: number, i: number) => new T.MeshStandardMaterial({ color: 0x0a0f1c, emissive: c, emissiveIntensity: i });
/** Veľa rovnakých telies jedným volaním; každé = poloha, mierka, otočenie okolo zvislej osi. */
export function kopie(g: T.BufferGeometry, m: T.Material, kde: { p: [number, number, number]; s?: [number, number, number]; r?: number }[], tien = true) {
  const o = new T.InstancedMesh(g, m, kde.length), d = new T.Object3D();
  kde.forEach((k, i) => { d.position.set(...k.p); d.scale.set(...(k.s ?? [1, 1, 1])); d.rotation.set(0, k.r ?? 0, 0); d.updateMatrix(); o.setMatrixAt(i, d.matrix); });
  o.castShadow = tien; o.receiveShadow = true; o.frustumCulled = false; return o;
}

export async function spustiScenu(host: HTMLElement, tvorba: (J: Jadro) => Scena | Promise<Scena>): Promise<Jadro | null> {
  const platno = host.querySelector<HTMLCanvasElement>('canvas')!, menEl = host.querySelector<HTMLElement>('.sc-menovky')!;
  const bez3d = () => { host.classList.remove('sc-3d'); host.classList.add('sc-bez3d'); };
  let R: T.WebGLRenderer;
  try { R = new T.WebGLRenderer({ canvas: platno, antialias: false, powerPreference: 'high-performance' }); } catch { bez3d(); return null; }
  const pokoj = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-slabozraky');
  const V = { w: 1, h: 1, mobil: innerWidth <= 760 }, M = new Set<Menovka>(), pom = new T.Vector3();
  const cam = new T.PerspectiveCamera(36, 1, 0.1, 400), ov = new OrbitControls(cam, platno);
  Object.assign(ov, { enableDamping: true, enablePan: false, enableZoom: false }); platno.style.touchAction = 'pan-y';
  let doma = { p: new T.Vector3(), c: new T.Vector3() }, z = 1, hybe = false; // základný záber, priblíženie, práve ho mení používateľ
  let let_: { p0: T.Vector3; c0: T.Vector3; p1: T.Vector3; c1: T.Vector3; t: number; ms: number } | null = null, cas = pokoj ? 8 : 0, zive = 0, scena!: Scena, koniec = false;
  const J: Jadro = {
    host, V, pokoj,
    menovka(html, trieda = '') { const e = document.createElement('div'); e.className = trieda; e.innerHTML = html; e.style.visibility = 'hidden'; menEl.append(e); const m = { e, bod: new T.Vector3(), prio: trieda ? 9 : 1, w: 0, h: 0 }; M.add(m); return m; },
    zrus(m) { if (m) { m.e.remove(); M.delete(m); } },
    let3(p, c, ms = 1500) { let_ = { p0: cam.position.clone(), c0: ov.target.clone(), p1: p, c1: c, t: 0, ms: pokoj ? 1 : ms }; zive = 90; if (!hybe) { doma = { p: p.clone(), c: c.clone() }; if (z !== 1) { z = 1; poLupe(); } } },
    skok(p, c) { cam.position.copy(p); ov.target.copy(c); let_ = null; },
    naPlatno(p) { pom.copy(p).project(cam); return [((pom.x + 1) / 2) * V.w, ((1 - pom.y) / 2) * V.h, pom.z]; },
    luc(x, y, co) { const r = new T.Raycaster(); r.setFromCamera(new T.Vector2((x / V.w) * 2 - 1, 1 - (y / V.h) * 2), cam); return r.intersectObjects(co, true)[0]; },
  };
  const textW = () => (V.w > 1900 ? 500 : Math.min(440, V.w * 0.44));
  // ---- priblíženie mapy: k miestu pod kurzorom, pri oddialení späť na celý záber ----
  let lupaEl: HTMLElement | null = null, casLupy = 0; const zMax = () => Math.min(7, Math.max(2.2, doma.p.distanceTo(doma.c) / 5));
  function poLupe() { lupaEl?.querySelectorAll('button').forEach((b, i) => (b.disabled = i ? z <= 1 : z >= zMax())); clearTimeout(casLupy); casLupy = window.setTimeout(() => scena.priblizenie?.(z), 260); }
  function lupa(f: number, x = V.mobil ? V.w / 2 : (V.w + textW()) / 2, y = V.h / 2) {
    const z1 = Math.min(zMax(), Math.max(1, z * f)); if (Math.abs(z1 - z) < 0.001) return;
    const p = (let_?.p1 ?? cam.position).clone(), c = (let_?.c1 ?? ov.target).clone(), k = z / z1, smer = p.clone().sub(c).multiplyScalar(k);
    if (z1 > z) {
      const luc = new T.Raycaster(), bod = new T.Vector3(); luc.setFromCamera(new T.Vector2((x / V.w) * 2 - 1, 1 - (y / V.h) * 2), cam);
      if (luc.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), -c.y), bod) && bod.distanceTo(doma.c) < doma.p.distanceTo(doma.c)) c.lerp(bod, 1 - k);
    } else c.lerpVectors(doma.c, c, z > 1 ? (z1 - 1) / (z - 1) : 0);
    z = z1 < 1.02 ? 1 : z1; hybe = true; J.let3(c.clone().add(smer), c, 320); hybe = false; poLupe();
  }
  function popisky() {
    const pol: number[][] = [], vl = V.mobil || scena.volno ? 0 : textW() - 10;
    for (const m of [...M].sort((a, b) => b.prio - a.prio)) {
      const [x, y, z] = J.naPlatno(m.bod); m.w ||= m.e.offsetWidth; m.h ||= m.e.offsetHeight;
      const l = Math.min(V.w - m.w - 6, Math.max(6, x - m.w / 2)), t = y - m.h - 4;
      const ok = z < 1 && t > 2 && t < V.h - 20 && x > vl && x < V.w && (l > vl || !vl) && !pol.some((p) => l < p[0] + p[2] + 4 && l + m.w + 4 > p[0] && t < p[1] + p[3] + 3 && t + m.h + 3 > p[1]);
      m.e.style.visibility = ok ? 'visible' : 'hidden'; if (ok) { m.e.style.transform = `translate(${l.toFixed(1)}px,${t.toFixed(1)}px)`; pol.push([l, t, m.w, m.h]); }
    }
  }
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.shadowMap.autoUpdate = false; R.toneMapping = T.ACESFilmicToneMapping;
  const comp = new EffectComposer(R, new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 })), rp = new RenderPass(new T.Scene(), cam), bloom = new UnrealBloomPass(new T.Vector2(256, 256), 0.5, 0.5, 0.8), vyst = new OutputPass();
  [rp, bloom, vyst].forEach((p) => comp.addPass(p));
  // jediný chybný bod (NaN) by žiara rozliala po celom obraze, preto sa farby pred ňou aj na výstupe orežú
  for (const m of [bloom.materialHighPassFilter, vyst.material]) m.fragmentShader = m.fragmentShader.replace('void main()', 'float c1(highp float x){return (x>0.&&x<200.)?min(x,60.):0.;} vec4 cisty(vec4 c){return vec4(c1(c.r),c1(c.g),c1(c.b),1.);} void main()').replace('texture2D( tDiffuse, vUv )', 'cisty(texture2D( tDiffuse, vUv ))');

  // pomalá grafika: najprv nižšie rozlíšenie, potom bez žiary
  let slabe = 0, pomale = 0, okno = 0, postavena = false;
  function velkost() {
    const r = platno.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || koniec) return; const bolo = V.mobil, pomer = V.w / V.h; V.w = r.width; V.h = r.height; V.mobil = innerWidth <= 760;
    R.setPixelRatio(Math.min(devicePixelRatio, V.mobil ? 1.6 : 1.75) * [1, 0.7, 0.5][slabe]); R.setSize(V.w, V.h, false); comp.setPixelRatio(R.getPixelRatio()); comp.setSize(V.w, V.h); bloom.enabled = slabe < 2;
    cam.aspect = V.w / V.h; cam.setViewOffset(V.w, V.h, V.mobil ? 0 : -V.w * scena.posun * Math.min(1, 1400 / V.w) * (V.w > 1900 ? 1.2 : 1), 0, V.w, V.h); cam.updateProjectionMatrix(); zive = 90;
    if (bolo !== V.mobil || (postavena && !let_ && Math.abs(pomer / (V.w / V.h) - 1) > 0.12)) scena.kamera(false);
  }
  const mini = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; mini.canvas.width = 24; mini.canvas.height = 14;
  let zle = 0, snimok = 0, bezZiary = false;
  /** Naozaj sa niečo nakreslilo? Prázdny obraz: najprv jednoduchšie kreslenie, potom obrázok. */
  function kontrola() {
    if (++snimok > 240 ? snimok % 300 : snimok % 15) return;
    mini.clearRect(0, 0, 24, 14); mini.drawImage(platno, 0, 0, 24, 14); const d = mini.getImageData(0, 0, 24, 14).data; let lo = 255, hi = 0;
    for (let i = 0; i < d.length; i += 4) { const j = (d[i] + d[i + 1] + d[i + 2]) / 3; lo = Math.min(lo, j); hi = Math.max(hi, j); }
    if (hi - lo >= 4) { zle = 0; return; } if (++zle >= 2) { zle = 0; if (bezZiary) skonci(); else bezZiary = true; }
  }
  function skonci() { if (koniec) return; koniec = true; bez3d(); M.forEach((m) => m.e.remove()); R.dispose(); }
  let kolko = 0;
  function snimka(dt: number, obraz = true) {
    if (!pokoj) cas += dt;
    if (let_) { let_.t = Math.min(1, let_.t + (dt * 1000) / let_.ms); const e = 1 - (1 - let_.t) ** 3; cam.position.lerpVectors(let_.p0, let_.p1, e); ov.target.lerpVectors(let_.c0, let_.c1, e); if (let_.t >= 1) let_ = null; }
    ov.update(dt); cam.updateMatrixWorld(); scena.krok(cas, pokoj ? 9 : dt); if (!obraz) return;
    if (kolko++ % 3 === 0) R.shadowMap.needsUpdate = true;
    if (bezZiary) R.render(scena.S, cam); else comp.render(); popisky(); kontrola();
  }
  let last = 0, vidno = true, raf = 0, parna = false;
  function slucka(t: number) {
    raf = 0; if (!vidno || koniec) return; raf = requestAnimationFrame(slucka); if (document.hidden || document.documentElement.classList.contains('pz-otvorene')) { last = t; return; }
    // v pokoji stačí polovica snímok (batéria), pri pohybe kamery a ťahaní plná rýchlosť; bez pohybu sa kreslí len po zmene
    if (zive > 0) zive--; else if (pokoj) { last = t; return; } else { parna = !parna; if (parna) return; }
    const ms = t - last; last = t; okno++; if (ms > (zive > 0 ? 42 : 60)) pomale++; if (okno >= 24) { if (pomale > 16 && slabe < 2) { slabe++; velkost(); } okno = pomale = 0; }
    snimka(Math.min(0.05, Math.max(0, ms / 1000))); // čas snímky môže byť starší než „last“, záporný krok by kameru odhodil
  }
  const spusti = () => { if (!raf && !koniec) { last = performance.now(); okno = pomale = 0; raf = requestAnimationFrame(slucka); } };
  try { scena = await tvorba(J); } catch (e) { console.error(e); skonci(); return null; }
  rp.scene = scena.S; bloom.strength = scena.ziara; bloom.threshold = scena.prah; R.toneMappingExposure = scena.svetlo; cam.fov = scena.fov; Object.assign(ov, { maxPolarAngle: 1.5, minPolarAngle: 0.2, ...scena.ov });
  velkost(); scena.kamera(true); postavena = true; snimka(0.02);
  new ResizeObserver(velkost).observe(platno);
  const xy = (e: MouseEvent): [number, number] => { const r = platno.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  let dole: [number, number] | null = null;
  if (scena.lupa) {
    lupaEl = document.createElement('div'); lupaEl.className = 'sc-lupa'; lupaEl.innerHTML = '<button type="button" aria-label="Priblížiť mapu">+</button><button type="button" aria-label="Oddialiť mapu">−</button>'; platno.parentElement!.append(lupaEl);
    lupaEl.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => lupa(i ? 1 / 1.6 : 1.6))); poLupe();
    // koliesko: hore približuje, dole oddiali na celý záber a potom posúva stránku. Rozbehnuté posúvanie stránky mapa nepreruší.
    let mys = false, posuv = 0; addEventListener('scroll', () => { posuv = performance.now(); mys = false; }, { passive: true });
    platno.addEventListener('pointermove', (e) => { if (performance.now() - posuv > 250) mys = e.pointerType === 'mouse'; });
    platno.addEventListener('pointerleave', () => (mys = false));
    let doraz = 0; // po úplnom oddialení chvíľu počká, aby tá istá otočka stránku neodsunula
    platno.addEventListener('wheel', (e) => {
      if (!e.ctrlKey && (!mys || Math.abs(e.deltaX) > Math.abs(e.deltaY))) return;
      if (e.deltaY > 0 && z <= 1 && !e.ctrlKey) { if (performance.now() - doraz < 450) { doraz = performance.now(); e.preventDefault(); } return; }
      e.preventDefault(); const d = Math.max(-120, Math.min(120, e.deltaY * (e.deltaMode ? 33 : 1) * (e.ctrlKey && Math.abs(e.deltaY) < 30 ? 6 : 1))); lupa(Math.exp(-d * 0.0026), ...xy(e)); if (z <= 1) doraz = performance.now();
    }, { passive: false });
  }
  platno.addEventListener('pointerdown', (e) => { dole = [e.clientX, e.clientY]; let_ = null; zive = 240; });
  platno.addEventListener('pointermove', () => { if (dole) zive = 120; });
  platno.addEventListener('pointerup', (e) => { if (dole && Math.hypot(e.clientX - dole[0], e.clientY - dole[1]) < 7) scena.klik?.(...xy(e)); dole = null; });
  platno.addEventListener('pointercancel', () => (dole = null));
  platno.addEventListener('webglcontextlost', (e) => { e.preventDefault(); skonci(); });
  new IntersectionObserver((z) => { vidno = z.at(-1)!.isIntersecting; if (vidno) spusti(); }).observe(platno);
  host.classList.add('sc-3d'); spusti();
  // skúšky: posunutie času bez čakania
  (host as any).rychlo = (s: number) => { for (let i = 0; i < s * 20; i++) snimka(1 / 20, false); snimka(0.001); };
  return J;
}
