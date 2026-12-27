// Dátové štúdio, pohľad „Mesto“: mestečko, ktoré postavili údaje miesta. Každá štvrť je oblasť, každá vec v nej jedno číslo.
// Vybral majiteľ 27. 12. 2026 (návrh „Mesto a Mapa spolu“). Jadro (kamera, popisky, kreslenie) je v studio-svet.ts.
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { FARBY, esc, type Menovka, type Miesto, type Scena, type Svet } from './studio-svet';
import { obloha } from './studio-svet-mapa';

const semeno = (t: string) => { let h = 7; for (const c of t) h = (Math.imul(h, 31) + c.charCodeAt(0)) | 0; return h; };
const rng = (s: number) => () => { s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) | 0; return ((s ^ (s >>> 14)) >>> 0) / 4294967296; };
const mc = new Map<string, T.MeshStandardMaterial>(), mat = (f: string, o: T.MeshStandardMaterialParameters = {}): T.MeshStandardMaterial => { const k = f + JSON.stringify(o); let m = mc.get(k); if (!m) mc.set(k, (m = new T.MeshStandardMaterial({ color: f, roughness: 0.75, metalness: 0.05, ...o }))); return m; };
const svieti = (f: string, i = 1.6) => mat('#0a0f1c', { emissive: f, emissiveIntensity: i });
const BOX = new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), VAL = new T.CylinderGeometry(1, 1, 1, 24).translate(0, 0.5, 0), KUZ = new T.ConeGeometry(1, 1, 9).translate(0, 0.5, 0), GULA = new T.SphereGeometry(1, 18, 12), STRECHA = (() => { const s = new T.Shape([new T.Vector2(-0.5, 0), new T.Vector2(0.5, 0), new T.Vector2(0, 0.5)]); return new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -0.5); })();
const kus = (g: T.BufferGeometry, m: T.Material, sx: number, sy: number, sz: number, x = 0, y = 0, z = 0) => { const a = new T.Mesh(g, m); a.scale.set(sx, sy, sz); a.position.set(x, y, z); a.castShadow = a.receiveShadow = true; return a; };
const wt = new Map<string, T.MeshStandardMaterial>();
function okna(st: number, rad_: number, lit: number, f: string, sten: string) {
  const k = [st, rad_, Math.round(lit * 20), f, sten].join(); let m = wt.get(k); if (m) return m;
  const r = rng(st * 31 + rad_ * 7 + Math.round(lit * 20)), mk = () => { const c = document.createElement('canvas'); c.width = st * 16; c.height = rad_ * 20; return [c, c.getContext('2d')!] as const; }, [a, x] = mk(), [b, y] = mk();
  x.fillStyle = sten; x.fillRect(0, 0, a.width, a.height); y.fillStyle = '#000'; y.fillRect(0, 0, b.width, b.height);
  for (let j = 0; j < rad_; j++) for (let i = 0; i < st; i++) { const z = r() < lit, w = [i * 16 + 4, j * 20 + 5, 8, 10]; x.fillStyle = z ? f : '#0b1324'; x.fillRect(w[0], w[1], w[2], w[3]); if (z) { y.globalAlpha = 0.55 + r() * 0.45; y.fillStyle = f; y.fillRect(w[0], w[1], w[2], w[3]); y.globalAlpha = 1; } }
  const t = (c: HTMLCanvasElement) => { const q = new T.CanvasTexture(c); q.colorSpace = T.SRGBColorSpace; q.magFilter = T.LinearFilter; q.anisotropy = 4; return q; };
  m = new T.MeshStandardMaterial({ map: t(a), emissiveMap: t(b), emissive: 0xffffff, emissiveIntensity: 0.6, roughness: 0.6 }); wt.set(k, m); return m;
}
function dom(w: number, h: number, d: number, st: number, rad_: number, lit: number, f = '#ffd89a', sten = '#3a4a6e') { const s = okna(st, rad_, lit, f, sten), t = mat('#2a3654'); const m = new T.Mesh(BOX, [s, s, t, t, s, s]); m.scale.set(w, h, d); m.castShadow = m.receiveShadow = true; return m; }
function rodinny(s: number, f: string, sv: number) { const g = new T.Group(); g.add(kus(BOX, mat('#d9c9b4'), 0.6 * s, 0.38 * s, 0.7 * s)); const r = kus(STRECHA, mat(f), 0.74 * s, 0.62 * s, 0.82 * s, 0, 0.38 * s); g.add(r); for (const x of [-0.15, 0.15]) g.add(kus(BOX, svieti('#ffc66b', sv), 0.13 * s, 0.13 * s, 0.02, x * s, 0.13 * s, 0.35 * s)); return g; }
function strom(r: () => number, listn: boolean) { const g = new T.Group(), v = 0.45 + r() * 0.4; g.add(kus(VAL, mat('#5b3f2c'), 0.035, v * 0.35, 0.035)); if (listn) { const k = kus(GULA, mat('#4f9a4c', { roughness: 0.95 }), 0.2, v * 0.36, 0.2, 0, v * 0.6); g.add(k); } else for (let i = 0; i < 3; i++) g.add(kus(KUZ, mat(['#1f6b48', '#27805a', '#33946a'][i], { roughness: 0.95 }), 0.23 - i * 0.055, v * 0.5, 0.23 - i * 0.055, 0, v * (0.2 + i * 0.24))); return g; }
function platno(w: number, h: number, kresli: (x: CanvasRenderingContext2D, w: number, h: number) => void) { const c = document.createElement('canvas'); c.width = w; c.height = h; kresli(c.getContext('2d')!, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
const napis = (t: string, f: string) => new T.MeshBasicMaterial({ transparent: true, side: T.DoubleSide, map: platno(512, 128, (x, w, h) => { x.fillStyle = '#0a1020'; x.fillRect(0, 0, w, h); x.strokeStyle = f; x.lineWidth = 10; x.strokeRect(7, 7, w - 14, h - 14); x.fillStyle = f; x.font = '700 74px "Space Grotesk Variable",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2 + 5, w - 50); }) });


type Prvok = { k: string; g: T.Group; y: number };
type Stvrt = { o: number; g: T.Group; ok: T.Mesh; pr: Prvok[] };
type Mestecko = ReturnType<typeof postav>;

// spoločné materiály pre zlúčené diely: farba je vo vrcholoch
const spol = new Map<string, T.Material>();
/** Zlúči nehybné diely skupiny podľa materiálu. userData.dyn = samostatne sa hýbe, zlučuje sa zvlášť. */
function zluc(koren: T.Object3D) {
  koren.updateWorldMatrix(true, true);
  const inv = koren.matrixWorld.clone().invert(), vedra = new Map<string, { m: T.Material; g: T.BufferGeometry[] }>(), prec: T.Mesh[] = [];
  let ud: Record<string, unknown> = {};
  const vloz = (geo: T.BufferGeometry, m: T.Material, mx: T.Matrix4) => {
    const sm = m as T.MeshStandardMaterial, std = sm.isMeshStandardMaterial && !sm.map && !sm.transparent && !(sm as T.MeshPhysicalMaterial).isMeshPhysicalMaterial;
    const ziari = std && sm.emissive.getHex() !== 0, neon = ziari && sm.color.getHexString() === '0a0f1c';
    let kl = m.uuid, cm: T.Material = m, f: T.Color | null = null;
    if (neon) { kl = 'neon'; f = sm.emissive.clone().multiplyScalar(sm.emissiveIntensity); cm = spol.get(kl) ?? new T.MeshBasicMaterial({ vertexColors: true }); }
    else if (std && !ziari) { kl = `std|${sm.roughness}|${sm.metalness}`; f = sm.color; cm = spol.get(kl) ?? new T.MeshStandardMaterial({ vertexColors: true, roughness: sm.roughness, metalness: sm.metalness }); }
    if (f) spol.set(kl, cm);
    const g = new T.BufferGeometry(); for (const a of ['position', 'normal', 'uv']) if (geo.attributes[a] && (a !== 'uv' || !f)) g.setAttribute(a, geo.attributes[a].clone());
    const n = g.attributes.position.count; g.setIndex(geo.index ? Array.from(geo.index.array) : Array.from({ length: n }, (_, i) => i)); g.applyMatrix4(mx);
    if (f) { const c = new Float32Array(n * 3); for (let i = 0; i < n; i++) f.toArray(c, i * 3); g.setAttribute('color', new T.BufferAttribute(c, 3)); }
    let v = vedra.get(kl); if (!v) vedra.set(kl, (v = { m: cm, g: [] })); v.g.push(g);
  };
  const prejdi = (n: T.Object3D) => { for (const c of n.children) {
    if (c.userData.dyn) { zluc(c); continue; }
    const me = c as T.Mesh; if (me.isMesh) {
      ud = { ...ud, ...me.userData }; const mx = inv.clone().multiply(me.matrixWorld), geo = me.geometry;
      if (Array.isArray(me.material)) { for (const gr of geo.groups) { const cast = geo.clone(); cast.setIndex(Array.from(geo.index!.array.slice(gr.start, gr.start + gr.count))); vloz(cast, me.material[gr.materialIndex!], mx); } } else vloz(geo, me.material, mx);
      prec.push(me);
    }
    prejdi(c);
  } };
  if ((koren as T.Mesh).isMesh) return;
  prejdi(koren); prec.forEach((m) => m.removeFromParent());
  for (const { m, g } of vedra.values()) { const q = new T.Mesh(mergeGeometries(g), m); q.castShadow = q.receiveShadow = true; q.userData = { ...ud }; g.forEach((x) => x.dispose()); koren.add(q); }
}

/** Mestečko obce i. Vráti skupinu, štvrte s prvkami {k, g, y} a pohyblivé časti. */
function postav(M: Miesto, farbaObce: string, sos: Set<string> | null) {
  const G = new T.Group(), hyb: ((t: number) => void)[] = [], r = rng(semeno(M.kod)), st: Stvrt[] = [], P = (k: string) => (M.p(k) ?? 0) / 100, H = (k: string): number => (sos && !sos.has(k) ? null : M.h(k)) as number, ma = (k: string) => H(k) != null, U = (Math.PI * 2) / 11;
  G.add(kus(new T.CylinderGeometry(11.5, 10.4, 1.1, 88), mat('#141f38'), 1, 1, 1, 0, -0.62), kus(new T.TorusGeometry(11.5, 0.045, 8, 160).rotateX(Math.PI / 2), svieti('#6fa8ff', 1.7), 1, 1, 1, 0, -0.07));
  // námestie s menom obce a okružná cesta
  const cesta = kus(new T.RingGeometry(3.35, 4.25, 72).rotateX(-Math.PI / 2), mat('#232c40'), 1, 1, 1, 0, -0.055); G.add(cesta, kus(VAL, mat('#33415f'), 3.3, 0.14, 3.3, 0, -0.07));
  for (let q = 0; q < 24; q++) { const a = (q / 24) * Math.PI * 2, z = kus(BOX, svieti('#c9d8f5', 0.7), 0.05, 0.012, 0.32, Math.sin(a) * 3.8, -0.05, Math.cos(a) * 3.8); z.rotation.y = a + Math.PI / 2; G.add(z); }
  G.add(kus(VAL, mat('#4b5b80'), 0.13, 2.9, 0.13), kus(VAL, svieti(farbaObce, 1.1), 1.9, 0.05, 1.9, 0, 0.08), kus(VAL, mat('#33415f'), 1.8, 0.06, 1.8, 0, 0.09));
  const nz = M.n, op = Math.max(1, Math.floor(26 / (nz.length + 3))), tab = new T.Mesh(new T.CylinderGeometry(1.95, 1.95, 1.05, 64, 1, true), new T.MeshBasicMaterial({ side: T.DoubleSide, transparent: true, alphaTest: 0.05, map: platno(2048, 176, (x, w, h) => { x.fillStyle = '#0b1224'; x.fillRect(0, 0, w, h); x.fillStyle = farbaObce; x.fillRect(0, 0, w, 9); x.fillRect(0, h - 9, w, 9); x.fillStyle = '#fff'; x.font = '700 112px "Space Grotesk Variable",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let q = 0; q < op; q++) x.fillText(nz, (w * (q + 0.5)) / op, h / 2 + 6, w / op - 30); }) }));
  tab.position.y = 2.5; tab.userData.dyn = true; G.add(tab); hyb.push((t) => (tab.rotation.y = t * 0.22)); for (const y of [1.97, 3.03]) G.add(kus(new T.TorusGeometry(1.95, 0.03, 6, 64).rotateX(Math.PI / 2), svieti(farbaObce, 2), 1, 1, 1, 0, y));
  // autá na okruhu
  const na = 6 + Math.round(P('obyv') * 12); for (let q = 0; q < na; q++) { const a = new T.Group(), f = ['#e8edf7', '#ff5d6c', '#4fa8ff', '#ffd166'][q % 4], s = q % 2 ? 1 : -1, R_ = q % 2 ? 3.58 : 4.03, f0 = (q / na) * 6.28, w = 0.16 + r() * 0.05; a.add(kus(BOX, mat(f), 0.15, 0.09, 0.32), kus(BOX, mat('#1a2235'), 0.13, 0.07, 0.16, 0, 0.09), kus(BOX, svieti('#fff3cf', 3), 0.12, 0.03, 0.02, 0, 0.035, 0.16), kus(BOX, svieti('#ff2d3f', 2.4), 0.12, 0.03, 0.02, 0, 0.035, -0.16)); a.userData.dyn = true; G.add(a); hyb.push((t) => { const u = f0 + s * t * w; a.position.set(Math.sin(u) * R_, -0.05, Math.cos(u) * R_); a.rotation.y = u + (s > 0 ? Math.PI / 2 : -Math.PI / 2); }); }
  // vlak okolo ostrova, len ak obcou nejaký ide
  if (H('vlaky') > 0) { G.add(kus(new T.TorusGeometry(11.0, 0.03, 4, 140).rotateX(Math.PI / 2), mat('#8ea1c4'), 1, 1, 1, 0, -0.04), kus(new T.TorusGeometry(11.2, 0.03, 4, 140).rotateX(Math.PI / 2), mat('#8ea1c4'), 1, 1, 1, 0, -0.04)); for (let q = 0; q < 5; q++) { const a = new T.Group(); a.add(kus(BOX, mat(q ? '#d6deee' : '#ff4d5e'), 0.26, 0.3, 0.78), kus(BOX, svieti('#ffe2a0', 1.3), 0.28, 0.09, 0.62, 0, 0.14)); a.userData.dyn = true; G.add(a); hyb.push((t) => { const u = t * 0.13 - q * 0.078; a.position.set(Math.sin(u) * 11.1, -0.02, Math.cos(u) * 11.1); a.rotation.y = u + Math.PI / 2; }); } }

  const tvar = (() => { const s = new T.Shape(), a = U / 2 - 0.022; s.absarc(0, 0, 10.7, Math.PI / 2 - a, Math.PI / 2 + a, false); s.absarc(0, 0, 4.45, Math.PI / 2 + a, Math.PI / 2 - a, true); return new T.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2, curveSegments: 16 }).rotateX(Math.PI / 2).translate(0, 0.1, 0); })();
  const okraj = (() => { const p = [], a = U / 2 - 0.018; for (let q = 0; q <= 16; q++) { const u = -a + (2 * a * q) / 16; p.push(new T.Vector3(Math.sin(u) * 10.72, 0, Math.cos(u) * 10.72)); } for (let q = 16; q >= 0; q--) { const u = -a + (2 * a * q) / 16; p.push(new T.Vector3(Math.sin(u) * 4.42, 0, Math.cos(u) * 4.42)); } return new T.TubeGeometry(new T.CatmullRomCurve3(p, true, 'catmullrom', 0.01), 90, 0.028, 5, true); })();
  const ZEM = ['#33405c', '#3a3a63', '#3d4358', '#2f4a4c', '#37476a', '#46395a', '#2f6040', '#33557a', '#46433f', '#3c4660', '#2d5557'];
  for (let o = 0; o < 11; o++) {
    const g = new T.Group(); g.rotation.y = o * U; const f = FARBY[o]; g.add(kus(tvar, mat(ZEM[o]), 1, 1, 1)); g.children[0].userData.o = o;
    const ok = kus(okraj, new T.MeshStandardMaterial({ color: '#0a0f1c', emissive: f, emissiveIntensity: 0.9 }), 1, 1, 1, 0, 0.13); ok.castShadow = false; ok.userData.dyn = true; g.add(ok); G.add(g);
    const pr: Prvok[] = [], daj = (k: string, x: number, z: number, y: number, ...m: T.Object3D[]) => { if (!ma(k)) return null; const q = new T.Group(); q.position.set(x, 0.14, z); q.add(...m); g.add(q); q.traverse((a) => { a.userData.k = k; }); q.userData.dyn = true; pr.push({ k, g: q, y }); return q; };
    st.push({ o, g, ok, pr });
    if (o === 0) { // ľudia na námestí: deti nižšie a žlté, seniori strieborní
      const n = Math.round(16 + P('obyv') * 54), nd = Math.round((n * (H('deti') ?? 15)) / 100), ns = Math.round((n * (H('sen') ?? 17)) / 100), tel = [[], [], []];
      const skup = (k, poc, x0, z0, dx, dz, s, f_) => { const q = new T.Group(); for (let e = 0; e < poc; e++) { const p = new T.Group(), a = r() * 6.28, m = Math.sqrt(r()); p.add(kus(new T.CapsuleGeometry(0.075, 0.2, 4, 8).translate(0, 0.18, 0), mat(f_[e % f_.length]), s, s, s), kus(GULA, mat('#f0c8a0'), 0.07 * s, 0.07 * s, 0.07 * s, 0, 0.43 * s)); p.position.set(Math.cos(a) * m * dx, 0, Math.sin(a) * m * dz); p.userData.dyn = true; q.add(p); const w = r() * 9, b = p.position.clone(); hyb.push((t) => { p.position.x = b.x + Math.sin(t * 0.5 + w) * 0.12; p.position.z = b.z + Math.cos(t * 0.4 + w) * 0.12; p.position.y = Math.abs(Math.sin(t * 3.2 + w)) * 0.035; }); } return daj(k, x0, z0, 1.1, q); };
      skup('deti', Math.max(2, nd), -1.45, 9.2, 0.8, 0.8, 0.75, ['#ffd166', '#ffe08f']); skup('sen', Math.max(2, ns), 1.45, 9.2, 0.8, 0.8, 1, ['#cdd6e8', '#aab6d0']); skup('obyv', n - nd - ns, 0, 7.4, 1.5, 1.05, 1.05, ['#ff8a5c', '#ff6f61', '#5cb8ff', '#8fdc4b']);
      const vz = 0.5 + P('z10') * 1.6; daj('z10', 0, 5.4, vz + 0.6, kus(BOX, mat('#e9edf6'), 0.5, vz, 0.5), kus(KUZ, svieti((H('z10') ?? 0) >= 0 ? '#5fe3a1' : '#ff6f7c', 1.3), 0.5, 0.5, 0.5, 0, (H('z10') ?? 0) >= 0 ? vz : vz)); if (pr.at(-1)?.k === 'z10' && H('z10') < 0) { const s = pr.at(-1)!.g.children[1]; s.rotation.x = Math.PI; s.position.y = vz + 0.5; }
    } else if (o === 1) { // škola s hodinovou vežou, veža rastie s podielom vysokoškolákov
      const h = 1 + P('vs') * 2.6, sk = []; sk.push(dom(2.6, 1, 1.1, 9, 3, 0.75, '#ffe1a6', '#6d5f8f')); const s2 = kus(STRECHA, mat('#7f4f6a'), 1.3, 0.8, 2.8, 0, 1); s2.rotation.y = Math.PI / 2; sk.push(s2); for (let q = -2; q <= 2; q++) sk.push(kus(VAL, mat('#ece6f5'), 0.07, 0.85, 0.07, q * 0.27, 0, 0.78)); sk.push(kus(BOX, mat('#ece6f5'), 1.4, 0.1, 0.42, 0, 0.85, 0.72)); daj('sm', 0, 7.3, 1.75, ...sk);
      daj('vs', 0, 5.7, h + 1.05, dom(0.8, h, 0.8, 3, 7, 0.6, '#ffe1a6', '#7a6ba6'), kus(KUZ, mat('#b98cff'), 0.62, 0.9, 0.62, 0, h), kus(new T.CylinderGeometry(0.27, 0.27, 0.04, 24).rotateX(Math.PI / 2), svieti('#fff4d6', 1.2), 1, 1, 1, 0, h - 0.4, 0.42));
      const kn = new T.Group(); for (let q = 0; q < 1 + Math.round(P('zakl') * 4); q++) { const b = kus(BOX, mat(['#ff6fae', '#4fa8ff', '#ffd166', '#5fe3a1', '#b98cff'][q]), 0.85, 0.17, 0.6, 0, q * 0.18); b.rotation.y = q * 0.3; kn.add(b); } daj('zakl', -1.5, 9.3, 1.25, kn); daj('jedn', 1.5, 9.3, 1.1, rodinny(1.15, '#b98cff', P('jedn') * 2.4 + 0.2));
    } else if (o === 2) { // práca: veže firiem a továreň s dymom
      for (const [k, x, z, s] of [['firmy', -0.75, 5.9, 1], ['zivn', 0.75, 6.2, 0.8], ['nezisk', -1.6, 8.4, 0.62]]) { const h = 0.6 + P(k) * 3.4 * s; daj(k, x, z, h + 0.45, dom(0.9 * s + 0.15, h, 0.9 * s + 0.15, 4, Math.max(3, Math.round(h * 4)), 0.3 + P(k) * 0.6, '#ffe49a', '#3c4d75'), kus(BOX, svieti(f, 1.8), 0.95 * s + 0.15, 0.05, 0.95 * s + 0.15, 0, h), kus(BOX, mat('#2a3654'), 0.9 * s + 0.15, 0.06, 0.9 * s + 0.15, 0, h + 0.01)); }
      const to = [kus(BOX, mat('#8a5b4c'), 1.9, 0.62, 1.1)]; for (let q = 0; q < 3; q++) to.push(kus(STRECHA, mat('#5d6d90'), 0.63, 0.55, 1.1, -0.63 + q * 0.63, 0.62)); for (const x of [-0.6, 0]) { to.push(kus(VAL, mat('#c9634f'), 0.1, 1.5, 0.12, x, 0, -0.35), kus(VAL, mat('#eef1f8'), 0.105, 0.16, 0.125, x, 1.2, -0.35)); } to.push(kus(BOX, svieti('#ffcf6b', 1.3), 1.5, 0.14, 0.02, 0, 0.24, 0.56)); const tv = daj('akt', 0.75, 9.0, 1.9, ...to);
      if (tv) for (let q = 0; q < 10; q++) { const d = new T.Mesh(GULA, new T.MeshStandardMaterial({ color: '#b8c4de', transparent: true, depthWrite: false })); tv.add(d); d.userData.k = 'akt'; d.userData.dyn = true; hyb.push((t) => { const u = (t * 0.22 + q / 10) % 1; d.position.set((q % 2 ? -0.6 : 0) + u * 0.7, 1.55 + u * 1.5, -0.35); d.scale.setScalar(0.08 + u * 0.25); d.material.opacity = 0.5 * (1 - u); }); }
    } else if (o === 3) { // peniaze: stĺpce mincí
      const zl = mat('#ffc94d', { metalness: 0.75, roughness: 0.28, emissive: '#7a4a00', emissiveIntensity: 0.35 }), zh = mat('#c98f1d', { metalness: 0.75, roughness: 0.35 }), geo = new T.CylinderGeometry(0.5, 0.5, 0.13, 26);
      [['vyd', -0.75, 6], ['inv', 0.75, 6], ['dan', 0, 7.5], ['trans', 1.6, 7.8], ['hot', -1.55, 7.8], ['uver', -0.75, 9.3], ['maj', 0.8, 9.3]].forEach(([k, x, z]) => { const n = H(k) ? 1 + Math.round(P(k) * 17) : 0, q = new T.Group(); for (let e = 0; e < n; e++) q.add(kus(geo, e % 2 ? zl : zh, 1, 1, 1, (r() - 0.5) * 0.09, 0.07 + e * 0.14, (r() - 0.5) * 0.09)); daj(k, x, z, n * 0.14 + 0.35, q); });
    } else if (o === 4) { // bývanie: paneláky podľa diaľkového kúrenia, domčeky podľa plochy bytu
      const np = Math.min(4, Math.ceil((H('teplaren') ?? 0) / 16)); if (np) { const q = new T.Group(); for (let e = 0; e < np; e++) { const p = dom(1.15, 1.7 + (e % 2) * 0.7, 0.55, 7, 9 + (e % 2) * 3, 0.55, ['#ffd89a', '#ffe9c4'][e % 2], ['#6b83b4', '#b0708a', '#6f9a94', '#a98b62'][e]); p.position.set(-0.65 + (e % 2) * 1.35, 0, (e >> 1) * 1.1); q.add(p); } daj('teplaren', 0, 5.7, 2.75, q); }
      const v = 0.75 + P('m2') * 0.75, q = new T.Group(); [[-0.6, 0], [0.65, 0.2], [0, 1.25]].forEach(([x, z], e) => { const h = rodinny(v, ['#d9534f', '#4fa8ff', '#c77b3b'][e], 1.6); h.position.set(x, 0, z); h.rotation.y = (r() - 0.5) * 0.6; q.add(h); }); daj('m2', -1.15, 8.3, 1.4, q);
      const kan = 0.25 + P('kanal') * 1.3; daj('kanal', 1.45, 9.4, kan + 0.55, kus(VAL, mat('#7d8db0'), 0.33, kan, 0.33), kus(GULA, mat('#4fa8ff', { metalness: 0.3 }), 0.5, 0.36, 0.5, 0, kan + 0.1));
    } else if (o === 5) { // služby: ulica s neónmi
      [['vseob', 'LEKÁR', '#ff6f7c', -0.75, 5.9], ['lekarne', 'LEKÁREŇ', '#5fe3a1', 0.8, 6.0], ['potr', 'POTRAVINY', '#ffd166', -1.35, 7.8], ['jedlo', 'KAVIAREŇ', '#ff6fae', 0.25, 7.9], ['zs', 'ŠKOLA', '#4fa8ff', 1.7, 8.3], ['ihr', '', '#ffa94d', 0.2, 9.7]].forEach(([k, t, c, x, z]) => {
        if (k === 'ihr') { if (H(k) > 0) daj(k, x, z, 0.95, kus(BOX, mat('#ff6fae'), 0.06, 0.7, 0.06, -0.45), kus(BOX, mat('#ff6fae'), 0.06, 0.7, 0.06, 0.05), kus(BOX, mat('#ffd166'), 0.6, 0.06, 0.06, -0.2, 0.68), (() => { const s = kus(BOX, mat('#4fa8ff'), 0.3, 0.05, 1.0, 0.55, 0.28); s.rotation.x = 0.55; return s; })(), kus(BOX, mat('#eef3fb'), 0.24, 0.04, 0.12, -0.2, 0.2)); return; }
        const zad = !H(k), h = zad ? 0.42 : 0.7 + P(k) * 1.7, q = daj(k, x, z, h + 0.85, dom(1.15, h, 0.85, 5, Math.max(2, Math.round(h * 3)), zad ? 0 : 0.65, '#ffe6b8', zad ? '#2a3350' : '#59486f')); if (!q || zad) return; const n = new T.Mesh(new T.PlaneGeometry(1.15, 0.29), napis(t, c)); n.position.set(0, h + 0.18, 0.44); q.add(n); q.add(kus(BOX, svieti(c, 1.4), 1.2, 0.05, 0.3, 0, 0.42, 0.55)); });
    } else if (o === 6) { // príroda: počet stromov = lesy, polia = orná pôda, jazero = vodné plochy
      const les = H('les') ?? 0, q = new T.Group(), n = Math.round(les * 0.75), kop = 0.3 + P('vys') * 1.7; daj('vys', 0, 5.75, kop + 0.45, kus(new T.SphereGeometry(1, 24, 10, 0, 6.3, 0, 1.57), mat('#3b7a4c', { roughness: 1 }), 1.25, kop, 0.95));
      for (let e = 0; e < n; e++) { const s = strom(r, e % 4 === 0), z = r() * 2.4, w = 0.75 + z * 0.24; s.position.set((r() - 0.5) * 2 * w - 0.25, 0, z); s.scale.setScalar(1.05); q.add(s); } if (n) daj('les', -0.35, 6.75, 1.35, q);
      if (H('orna') > 0) { const p = new T.Group(), w = 0.5 + (H('orna') / 100) * 1.5; for (let e = 0; e < 8; e++) p.add(kus(BOX, mat(e % 2 ? '#c9a14a' : '#8d6a35'), w, 0.07, 0.15, 0, 0, -0.55 + e * 0.15)); daj('orna', 1.45, 9.4, 0.65, p); }
      if (H('vodp') > 0) { const R_ = 0.3 + Math.min(1, Math.sqrt(H('vodp') / 12)) * 0.85; daj('vodp', -1.4 + R_ * 0.1, 9.45, 0.6, kus(VAL, mat('#2f8fd8', { roughness: 0.08, metalness: 0.45, emissive: '#0d4a86', emissiveIntensity: 0.8 }), R_, 0.05, R_ * 0.72)); }
    } else if (o === 7) { // klíma: teplomer, mrak s dažďom, sneh
      const tv = H('tep') ?? 9, y = 0.5 + Math.max(0, Math.min(1, (tv - 3) / 9)) * 2.3; daj('tep', -0.8, 6.4, 3.75, kus(VAL, new T.MeshPhysicalMaterial({ color: '#cfe4ff', transparent: true, opacity: 0.28, roughness: 0.1, depthWrite: false }), 0.27, 3.2, 0.27, 0, 0.35), kus(VAL, svieti('#ff4d5e', 1.5), 0.14, y, 0.14, 0, 0.4), kus(GULA, svieti('#ff4d5e', 1.5), 0.42, 0.42, 0.42, 0, 0.42));
      const m = new T.Group(), mm = mat('#dbe6f7', { roughness: 1 }); [[0, 0, 0.55], [0.6, -0.08, 0.42], [-0.6, -0.1, 0.4], [0.25, 0.28, 0.42]].forEach(([x, yy, s]) => m.add(kus(GULA, mm, s * 1.2, s * 0.85, s, x, 2.7 + yy))); const kv = Math.round(8 + P('zr') * 60), km = svieti('#6fd3ff', 1.4); for (let c = 0; c < 9; c++) { const d = new T.Group(), w = c / 9 + r() * 0.05; for (let e = c; e < kv; e += 9) { const q = kus(BOX, km, 0.018, 0.2, 0.018, (r() - 0.5) * 1.7, 0, (r() - 0.5) * 0.7); q.castShadow = false; d.add(q); } d.userData.dyn = true; m.add(d); hyb.push((t) => (d.position.y = 2.2 * (1 - ((t * 0.85 + w) % 1)))); } daj('zr', 0.95, 7.0, 3.5, m);
      const s = new T.Group(), v = 0.35 + P('snez') * 0.75; s.add(kus(GULA, mat('#f3f8ff'), v * 0.5, v * 0.5, v * 0.5, 0, v * 0.4), kus(GULA, mat('#f3f8ff'), v * 0.36, v * 0.36, v * 0.36, 0, v * 1.12), kus(GULA, mat('#f3f8ff'), v * 0.25, v * 0.25, v * 0.25, 0, v * 1.62), kus(new T.ConeGeometry(0.05, 0.3, 8).rotateX(Math.PI / 2), mat('#ff8a3c'), v, v, v, 0, v * 1.62, v * 0.35)); for (const x of [-0.08, 0.08]) s.add(kus(GULA, mat('#0a1020'), v * 0.035, v * 0.035, v * 0.035, x * v, v * 1.7, v * 0.23)); daj('snez', -0.9, 9.2, v * 1.9 + 0.35, s);
      const sn = new T.Group(), v2 = 0.3 + P('leto') * 0.35; sn.add(kus(GULA, svieti('#ffc94d', 1.6), v2, v2, v2)); for (let e = 0; e < 8; e++) { const a = (e / 8) * 6.28, l = kus(BOX, svieti('#ffc94d', 1.6), 0.07, 0.22, 0.07, Math.sin(a) * (v2 + 0.12), Math.cos(a) * (v2 + 0.12)); l.rotation.z = -a; sn.add(l); } sn.position.y = 0.95; sn.userData.dyn = true; hyb.push((t) => (sn.rotation.z = t * 0.25)); daj('leto', 1.2, 9.3, 1.85, sn);
    } else if (o === 8) { // odpad: priehľadný kontajner naplnený podielom triedeného, vedľa farebné nádoby
      const h = ((H('tri') ?? 0) / 100) * 1.9, q = [kus(BOX, new T.MeshPhysicalMaterial({ color: '#cfe4ff', transparent: true, opacity: 0.2, roughness: 0.1, depthWrite: false }), 1.7, 1.9, 1.3, 0, 0.08)]; const nk = Math.round(h * 62); for (let e = 0; e < nk; e++) { const b = kus(BOX, mat(['#ffd23f', '#3f8cff', '#36c275', '#ff7a45'][e % 4]), 0.24, 0.22, 0.24, (r() - 0.5) * 1.35, 0.1 + (e / Math.max(1, nk)) * h, (r() - 0.5) * 0.95); b.rotation.set(r() * 0.5, r() * 3, r() * 0.5); q.push(b); } for (const x of [-0.85, 0.85]) for (const z of [-0.65, 0.65]) q.push(kus(BOX, mat('#e9eef7'), 0.07, 2.0, 0.07, x, 0, z)); daj('tri', 0, 6.3, 2.4, ...q);
      [['kg', '#3f8cff', -1.45, 8.6], ['kgz', '#4b5670', 0, 8.9], ['bio', '#9a6a3a', 1.45, 8.6]].forEach(([k, c, x, z]) => { const s = 0.55 + P(k) * 0.75; daj(k, x, z, s + 0.55, kus(BOX, mat(c), 0.8 * s, s, 0.7 * s), kus(BOX, mat(c, { roughness: 0.4 }), 0.88 * s, 0.1, 0.78 * s, 0, s), kus(BOX, mat('#eef3fb'), 0.36 * s, 0.24 * s, 0.02, 0, s * 0.45, 0.36 * s)); });
    } else if (o === 9) { // voľby: priehľadné urny naplnené lístkami podľa účasti
      [['uc', 0, 6.6, 1.35], ['ucn23', -1.35, 8.9, 0.9], ['ucp24', 0.1, 9.2, 0.9], ['ucep24', 1.5, 8.9, 0.9]].forEach(([k, x, z, s]) => { if (!ma(k)) return; const h = (H(k) / 100) * 1.25 * s, q = [kus(BOX, new T.MeshPhysicalMaterial({ color: '#dbe7ff', transparent: true, opacity: 0.2, roughness: 0.1, depthWrite: false }), 1.1 * s, 1.25 * s, 0.8 * s, 0, 0.05), kus(BOX, mat('#e9eef7'), 1.16 * s, 0.08, 0.86 * s, 0, 1.28 * s), kus(BOX, mat('#0a1020'), 0.5 * s, 0.03, 0.07 * s, 0, 1.28 * s + 0.07), kus(BOX, mat('#e9eef7'), 1.16 * s, 0.07, 0.86 * s)]; const n = Math.round(h * 26); for (let e = 0; e < n; e++) { const l = kus(BOX, mat(e % 3 ? '#ffffff' : '#c3d2f2'), 0.42 * s, 0.03, 0.3 * s, (r() - 0.5) * 0.5 * s, 0.09 + (e / n) * h, (r() - 0.5) * 0.35 * s); l.rotation.set((r() - 0.5) * 0.35, r() * 3, (r() - 0.5) * 0.35); q.push(l); } const u = daj(k, x, z, 1.3 * s + 0.75, ...q); if (k === 'uc') { const l = kus(BOX, mat('#ffffff'), 0.4, 0.025, 0.28); u.add(l); l.userData.k = k; l.userData.dyn = true; hyb.push((t) => { const c = (t * 0.35) % 1; l.position.set(0, 2.7 - c * 1.1, 0); l.rotation.x = c * 1.57; l.visible = c < 0.95; }); } });
    } else { // turizmus: vyhliadkové koleso so svetlami, stany podľa zariadení, hrad
      if (ma('lozkap')) { const R_ = 0.75 + P('lozkap') * 0.75, k = new T.Group(), kf = svieti(f, 1.7); k.add(kus(new T.TorusGeometry(R_, 0.035, 6, 48), kf, 1, 1, 1), kus(new T.TorusGeometry(R_ * 0.72, 0.02, 6, 40), kf, 1, 1, 1)); for (let e = 0; e < 10; e++) { const a = (e / 10) * 6.28; const l = kus(BOX, mat('#dbe6f7'), 0.03, R_, 0.03); l.rotation.z = a; k.add(l, kus(GULA, svieti(['#ff6fae', '#ffd166', '#6fd3ff'][e % 3], 1.6), 0.12, 0.12, 0.12, Math.sin(a) * R_, Math.cos(a) * R_)); } k.position.y = R_ + 0.35; k.userData.dyn = true; hyb.push((t) => (k.rotation.z = t * 0.3)); const n1 = kus(BOX, mat('#dbe6f7'), 0.08, R_ + 0.4, 0.08, -0.35, 0, 0.12), n2 = kus(BOX, mat('#dbe6f7'), 0.08, R_ + 0.4, 0.08, 0.35, 0, 0.12); n1.rotation.z = -0.3; n2.rotation.z = 0.3; daj('lozkap', 0.55, 6.3, 2 * R_ + 0.85, k, n1, n2); }
      if (H('ubyt') > 0) { const q = new T.Group(); for (let e = 0; e < 1 + Math.round(P('ubyt') * 4); e++) { const s = kus(new T.ConeGeometry(0.42, 0.62, 4).translate(0, 0.31, 0), mat(['#ffa94d', '#3fd6c6', '#ff6fae'][e % 3], { emissive: ['#ffa94d', '#3fd6c6', '#ff6fae'][e % 3], emissiveIntensity: 0.25 }), 1, 1, 1, -1 + (e % 3) * 1, 0, Math.floor(e / 3) * 0.9); s.rotation.y = 0.78; q.add(s); } daj('ubyt', 0, 8.7, 1.05, q); }
      const hr = [], hm = mat('#97a3bd'); const hv = 0.7 + P('pam') * 0.9; hr.push(kus(BOX, hm, 1.2, hv * 0.7, 0.8), kus(VAL, hm, 0.27, hv * 1.25, 0.27, -0.6), kus(VAL, hm, 0.27, hv, 0.27, 0.6), kus(KUZ, mat('#c9534f'), 0.36, 0.55, 0.36, -0.6, hv * 1.25), kus(KUZ, mat('#c9534f'), 0.36, 0.45, 0.36, 0.6, hv), kus(BOX, svieti('#ffcf6b', 1.5), 0.24, 0.32, 0.03, 0, 0, 0.41)); daj('pam', -1.0, 5.9, hv * 1.25 + 0.95, ...hr);
    }
  }
  // nehybné časti sa zlúčia podľa materiálu: z vyše 900 kreslení na snímku ostane asi 200
  zluc(G);
  return { G, st, hyb, zrus() { G.traverse((a) => { if (a.isMesh && ![BOX, VAL, KUZ, GULA, STRECHA].includes(a.geometry)) a.geometry.dispose(); }); } };
}


export function mesto(E: Svet): Scena {
  const V = E.V, SC = new T.Scene(); obloha(SC, 0x040716, 0x12234d); SC.fog = new T.Fog(0x0c1631, 90, 240);
  SC.add(new T.HemisphereLight(0xb5ccff, 0x1a2036, 1.2)); const sl = new T.DirectionalLight(0xffe6c4, 2.7); sl.position.set(-13, 20, 12); sl.castShadow = true; sl.shadow.mapSize.set(V.mobil ? 1024 : 2048, V.mobil ? 1024 : 2048); Object.assign(sl.shadow.camera, { left: -14, right: 40, top: 16, bottom: -16, near: 1, far: 80 }); sl.shadow.bias = -0.0006; sl.shadow.normalBias = 0.03; sl.shadow.autoUpdate = false; SC.add(sl, sl.target);
  const v = new T.DirectionalLight(0x5f8cff, 1.4); v.position.set(14, 7, -14); SC.add(v);
  const more = new T.Mesh(new T.CircleGeometry(120, 64).rotateX(-Math.PI / 2), new T.ShaderMaterial({ transparent: true, uniforms: { t: V.cas }, vertexShader: 'varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 p;uniform float t;void main(){float d=length(p);float v=sin(d*2.2-t*1.1)*.5+.5;vec3 c=mix(vec3(.006,.013,.04),vec3(.015,.05,.15),exp(-max(0.,d-11.)*.09));c+=vec3(.02,.06,.14)*pow(clamp(v,.0001,1.),14.)*exp(-max(0.,d-11.)*.13);gl_FragColor=vec4(c,1.-smoothstep(60.,118.,d));}' })); more.position.y = -1.15; SC.add(more);
  const VZ = 27; let A: Mestecko | null = null, B: Mestecko | null = null, most: T.Group | null = null, t0 = 0, men: (Menovka & { src: T.Object3D; dy: number; vz?: number; pred?: number })[] = [], kA = '', kB = '', akt = false;
  const zruz = (c: Mestecko | null) => { if (c) { SC.remove(c.G); c.zrus(); } };
  function prestav() {
    const s = E.S, l = s.sos ? [...s.sos].join() : '', na = s.A.kod + l, nb = s.B ? s.B.kod + l : '';
    if (kA !== na) { zruz(A); A = postav(s.A, '#ff5d6c', s.sos); kA = na; SC.add(A.G); t0 = V.cas.value; }
    if (kB !== nb) { zruz(B); B = null; kB = nb; if (most) SC.remove(most); most = null; if (s.B) { B = postav(s.B, '#ffb52e', s.sos); B.G.position.x = VZ; SC.add(B.G); most = new T.Group(); for (let i = 0; i < 9; i++) { most.add(kus(BOX, mat('#3a4a6e'), 0.42, 0.1, 1.1, 11.7 + i * 0.45, -0.3)); for (const z of [-0.55, 0.55]) most.add(kus(BOX, svieti('#cfe0ff', 1.4), 0.4, 0.04, 0.04, 11.7 + i * 0.45, 0.05, z)); } SC.add(most); t0 = V.cas.value; } }
    popis();
  }
  function popis() {
    men.forEach(E.zrusMenovku); men = []; const S = E.S;
    // porovnanie: pod každým mestečkom jeho meno a vybrané číslo
    if (B && S.B) { for (const [x, M, t] of [[0, S.A, 'ja'], [VZ, S.B, 'on2']] as const) { const m = E.menovka(`${esc(M.n)}<b>${esc(M.t(S.k))}</b>`, t + ' vel'); m.prio = 10; m.stred = new T.Vector3(x, -0.6, 0); m.pod = true; men.push(Object.assign(m, { src: SC, dy: -0.6, pred: x })); } return; }
    if (!A) return; const M = S.A;
    for (const s of A.st) {
      const z = s.o === S.o, pridaj = (m: Menovka, src: T.Object3D, dy: number, prio: number, vz?: number) => { m.prio = prio; men.push(Object.assign(m, { src, dy, vz })); };
      if (z && akt) for (const p of s.pr) pridaj(E.menovka(`${esc(E.nazov(p.k))}<b>${esc(M.t(p.k))}</b>`, p.k === S.k ? 'akt' : '', () => E.opt.priCisle(p.k)), p.g, p.y, p.k === S.k ? 9 : 6);
      else if (!akt && !z) { const k = E.hlavny(s.o, M); if (k) { const m = E.menovka(`${esc(E.kratky(k))}<b>${esc(M.t(k).replace('na 1 000 obyv.', ''))}</b>`, '', () => { akt = true; E.opt.priOblasti(s.o); }); m.stred = new T.Vector3(0, 0, 0); pridaj(m, s.g, 0, 4, 12.1); } }
    }
  }
  const U = (Math.PI * 2) / 11, n2 = new T.Vector3(), sm = new T.Vector3();
  const kruh = (x: number, r: number, y: number, n = 28) => Array.from({ length: n }, (_, i) => new T.Vector3(x + Math.sin((i / n) * 6.2832) * r, y, Math.cos((i / n) * 6.2832) * r));
  /** Najvyššia vec v mestečku (alebo v jednej štvrti), aby ju záber neodrezal. */
  const vyska = (c: Mestecko, o?: number) => Math.max(2.4, ...c.st.filter((s) => o == null || s.o === o).flatMap((s) => s.pr.map((p) => p.y - 0.5)));
  function obe(ms?: number) { E.ov.autoRotate = false; E.zaber({ body: [...kruh(0, 12.2, -0.6), ...kruh(VZ, 12.2, -0.6), ...kruh(0, 8.4, vyska(A!)), ...kruh(VZ, 8.4, vyska(B!))], ciel: new T.Vector3(VZ / 2, 0.4, 0), az: 0, el: [25, 58], okraj: { b: V.mobil ? 50 : 60 } }, ms); }
  function celok(ms?: number) { akt = false; popis(); if (B) { obe(ms); return; } E.ov.autoRotate = false; E.zaber({ body: [...kruh(0, 12.2, -0.6), ...kruh(0, 8.4, vyska(A!))], ciel: new T.Vector3(0, 0.4, 0), az: 0.12, el: [27, 52], okraj: V.mobil ? { b: 40 } : { l: 130, r: 130, b: 40 } }, ms); E.ov.autoRotate = !E.pokoj; }
  function kStvrti(ms?: number) {
    akt = true; popis(); if (B) { obe(ms); return; } E.ov.autoRotate = false; const a = E.S.o * U, h = vyska(A!, E.S.o), body: T.Vector3[] = [];
    for (const [r, y] of [[3.6, 0], [11.6, 0], [5.5, h], [9.2, h * 0.8]]) for (const d of [-0.5, -0.2, 0.2, 0.5]) body.push(new T.Vector3(Math.sin(a + d * U) * r, y, Math.cos(a + d * U) * r));
    E.zaber({ body, ciel: new T.Vector3(Math.sin(a) * 7.3, 0.8, Math.cos(a) * 7.3), az: a, el: [24, 36], vedla: true, okraj: V.mobil ? { t: 44, l: 16, r: 16 } : { t: 46, l: 50, r: 50, b: 6 } }, ms, true);
  }
  const luc = new T.Raycaster(); let prvy = true;
  return {
    S: SC, ziara: 0.42, prah: 1.05, fov: 32, ov: { minDistance: 7, maxDistance: 140, maxPolarAngle: 1.42 },
    legenda: () => (akt || E.S.B ? '' : V.w < 1000 ? 'Kliknite na štvrť.' : 'Mestečko je postavené z údajov: stromov je toľko, koľko je lesa, urna je plná podľa účasti. Kliknite na štvrť.'),
    ukaz(oblast) { prestav(); if (prvy) { E.kam.position.set(16, 34, 44); E.ov.target.set(0, 0, 0); } if (oblast) kStvrti(prvy ? 2400 : 1); else celok(prvy ? 2400 : 1); prvy = false; },
    stav(co) { prestav(); if (co === 'miesto') celok(); else if (co === 'oblast' || !akt) kStvrti(); else popis(); }, celok: () => celok(),
    klik(x, y) { luc.setFromCamera(new T.Vector2((x / V.w) * 2 - 1, 1 - (y / V.h) * 2), E.kam); const h = luc.intersectObjects([A?.G, B?.G].filter((g): g is T.Group => !!g), true)[0]; if (!h) return; const k = h.object.userData.k as string | undefined; let o = h.object.userData.o as number | undefined; if (k) o = [...A!.st, ...(B?.st ?? [])].find((s) => s.pr.some((p) => p.k === k))?.o; if (o == null) return; if (akt && E.S.o === o && k) E.opt.priCisle(k); else { akt = true; E.opt.priOblasti(o); } },
    krok(t) {
      const T_ = E.pokoj ? 99 : t - t0; let rastie = false;
      for (const c of [A, B]) { if (!c) continue;
        // pri porovnaní sa obe mestečká otočia vybranou štvrťou dopredu
        const cr = B ? -E.S.o * U : 0, dr = Math.atan2(Math.sin(cr - c.G.rotation.y), Math.cos(cr - c.G.rotation.y)); if (Math.abs(dr) > 0.001) { c.G.rotation.y += dr * (E.pokoj ? 1 : 0.07); rastie = true; }
        c.hyb.forEach((f) => f(E.pokoj ? 1 : t)); for (const s of c.st) { const on = akt && E.S.o === s.o, ty = on ? 0.55 : 0; s.g.position.y += (ty - s.g.position.y) * (E.pokoj ? 1 : 0.1); if (Math.abs(ty - s.g.position.y) > 0.01) rastie = true; (s.ok.material as T.MeshStandardMaterial).emissiveIntensity = on ? 2.6 : akt ? 0.35 : 0.9; s.pr.forEach((p, i) => { const q = Math.min(1, Math.max(0, (T_ - 0.25 - s.o * 0.07 - i * 0.06) / 0.7)); if (q < 1) rastie = true; const e = 1 + 2.4 * (q - 1) ** 3 + 1.4 * (q - 1) ** 2, w = Math.min(1, q * 1.6) || 0.001; p.g.scale.set(w, Math.max(0.001, e), w); }); } }
      if (rastie || T_ < 2.5) sl.shadow.needsUpdate = true;
      sm.copy(E.kam.position).sub(E.ov.target).setY(0).normalize();
      for (const m of men) { if (m.pred != null) { m.bod.set(m.pred + sm.x * 12.2, m.dy, sm.z * 12.2); continue; } n2.set(0, m.dy, m.vz ?? 0); m.src.localToWorld(n2); m.bod.copy(n2); if (m.stred) m.bod.y += Math.max(0, -(n2.x * sm.x + n2.z * sm.z) / 12) * 2.6; }
    },
  };
}
