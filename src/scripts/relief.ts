// Skutočný terén a hranice Slovenska v 3D. Spoločné pre Dátové štúdio (studio-svet-mapa.ts) a úvod webu (scena-uvod.ts).
import * as T from 'three';

export const M = 10.5, KX = Math.cos((48.7 * Math.PI) / 180);
export const X = (lo: number) => (lo - 19.7) * KX * M, Z = (la: number) => (48.7 - la) * M, VYS = 0.00105;
type Relief = { w: number; h: number; lo: number; la: number; dlo: number; dla: number; v: string; okraj: number[]; hranica: number[]; kraje: number[][]; okresy: number[][]; krajeN: string[]; okresyN: string[] };
let teren: ReturnType<typeof urob> | null = null, rel: Relief | null = null;
/** Skutočný terén a hranice Slovenska (Terrain Tiles, OpenStreetMap). */
export const nacitajRelief = async () => (rel ??= (await fetch('/data/studio-relief.json').then((r) => { if (!r.ok) throw new Error('relief'); return r.json(); })) as Relief);
export const relief = () => (teren ??= urob());
function urob() {
  const r = rel!, b = Uint8Array.from(atob(r.v), (c) => c.charCodeAt(0)), h = new Uint16Array(b.buffer);
  const vys = (lo: number, la: number) => { const x = (lo - r.lo) / r.dlo, y = (r.la - la) / r.dla, i = Math.max(0, Math.min(r.w - 2, Math.floor(x))), j = Math.max(0, Math.min(r.h - 2, Math.floor(y))); const g = [h[j * r.w + i], h[j * r.w + i + 1], h[(j + 1) * r.w + i], h[(j + 1) * r.w + i + 1]].filter((a) => a < 65535); return g.length ? (g.reduce((a, c) => a + c, 0) / g.length) * VYS : 0.2; };
  return { r, h, vys };
}
export function terenMesh() {
  const { r, h } = relief(), n = r.w * r.h, id = new Int32Array(n).fill(-1), p: number[] = [], c: number[] = [], kraj = new Map<number, [number, number]>();
  for (let q = 0; q < r.okraj.length; q += 3) kraj.set(r.okraj[q], [r.okraj[q + 1], r.okraj[q + 2]]);
  const f = new T.Color(), st = [[0, 0x16294a], [300, 0x1d3a5c], [700, 0x27506b], [1200, 0x4a6f8a], [1700, 0x9fb9cf], [2300, 0xf2f7ff]].map(([a, x]) => [a, new T.Color(x)] as [number, T.Color]);
  for (let i = 0; i < n; i++) {
    if (h[i] === 65535) continue; id[i] = p.length / 3; const k = kraj.get(i);
    p.push(X(k ? k[0] : r.lo + (i % r.w) * r.dlo), h[i] * VYS, Z(k ? k[1] : r.la - Math.floor(i / r.w) * r.dla));
    let s = 0; while (s < st.length - 2 && h[i] > st[s + 1][0]) s++; f.lerpColors(st[s][1], st[s + 1][1], Math.min(1, (h[i] - st[s][0]) / (st[s + 1][0] - st[s][0]))); c.push(f.r, f.g, f.b);
  }
  const ix: number[] = [];
  for (let j = 0; j < r.h - 1; j++) for (let i = 0; i < r.w - 1; i++) { const a = id[j * r.w + i], b = id[j * r.w + i + 1], d = id[(j + 1) * r.w + i], e = id[(j + 1) * r.w + i + 1]; if (a >= 0 && b >= 0 && d >= 0) ix.push(a, d, b); if (b >= 0 && d >= 0 && e >= 0) ix.push(b, d, e); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals();
  return new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.15 }));
}
/** Čiara hranice položená na terén. */
export function ciara(a: number[], y: number | null, farba: number, op: number) { const { vys } = relief(), p: number[] = []; for (let i = 0; i < a.length; i += 2) p.push(X(a[i]), y ?? vys(a[i], a[i + 1]) + 0.02, Z(a[i + 1])); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); return new T.Line(g, new T.LineBasicMaterial({ color: farba, transparent: true, opacity: op, depthWrite: false })); }
export function obloha(S_: T.Scene, hore: number, dole: number) {
  const m = new T.Mesh(new T.SphereGeometry(180, 32, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { a: { value: new T.Color(hore) }, b: { value: new T.Color(dole) } }, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.25,.45,p.y)),1.);}' })); S_.add(m); return m;
}
/** Hrana krajiny: stena so svetlom, ktoré slabne nadol. */
export function hranaKrajiny() {
  const { r, vys } = relief(), hr = r.hranica;
  const w: number[] = [], wc: number[] = [];
  for (let i = 0; i < hr.length - 2; i += 2) { const a = [X(hr[i]), Z(hr[i + 1])], b = [X(hr[i + 2]), Z(hr[i + 3])], ya = vys(hr[i], hr[i + 1]), yb = vys(hr[i + 2], hr[i + 3]), d = -1.3; w.push(a[0], ya, a[1], a[0], d, a[1], b[0], yb, b[1], b[0], yb, b[1], a[0], d, a[1], b[0], d, b[1]); for (const q of [1, 0, 1, 1, 0, 0]) wc.push(0.035 * q + 0.004, 0.1 * q + 0.01, 0.3 * q + 0.03); }
  const wg = new T.BufferGeometry(); wg.setAttribute('position', new T.Float32BufferAttribute(w, 3)); wg.setAttribute('color', new T.Float32BufferAttribute(wc, 3));
  return new T.Mesh(wg, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }));
}
