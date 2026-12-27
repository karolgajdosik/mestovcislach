// Dátové štúdio, pohľad „Mapa“: skutočný terén Slovenska v noci, každá obec je stĺp svetla. Výška a jas = hodnota vybraného čísla.
// Vybral majiteľ 27. 12. 2026 (návrh „Mesto a Mapa spolu“). Jadro je v studio-svet.ts.
import * as T from 'three';
import { FARBY, esc, type Menovka, type Miesto, type Scena, type Svet } from './studio-svet';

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
function terenMesh() {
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

export function mapa(E: Svet): Scena {
  const { V, D, pokoj } = E;
  const SC = new T.Scene(); obloha(SC, 0x040714, 0x0f1c40);
  const { r, vys } = relief(), N = D.OBCE.length;
  SC.add(new T.HemisphereLight(0xaecbff, 0x0a1022, 1.7)); const sl = new T.DirectionalLight(0xdce9ff, 5.2); sl.position.set(-14, 9, -10); SC.add(sl);
  const mt = terenMesh(); SC.add(mt);
  // hrana krajiny: stena so svetlom, ktoré slabne nadol
  const w: number[] = [], wc: number[] = [], hr = r.hranica;
  for (let i = 0; i < hr.length - 2; i += 2) { const a = [X(hr[i]), Z(hr[i + 1])], b = [X(hr[i + 2]), Z(hr[i + 3])], ya = vys(hr[i], hr[i + 1]), yb = vys(hr[i + 2], hr[i + 3]), d = -1.3; w.push(a[0], ya, a[1], a[0], d, a[1], b[0], yb, b[1], b[0], yb, b[1], a[0], d, a[1], b[0], d, b[1]); for (const q of [1, 0, 1, 1, 0, 0]) wc.push(0.035 * q + 0.004, 0.1 * q + 0.01, 0.3 * q + 0.03); }
  const wg = new T.BufferGeometry(); wg.setAttribute('position', new T.Float32BufferAttribute(w, 3)); wg.setAttribute('color', new T.Float32BufferAttribute(wc, 3));
  SC.add(new T.Mesh(wg, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })));
  SC.add(ciara(hr, null, 0x9cc8ff, 0.95)); r.okresy.forEach((o) => SC.add(ciara(o, null, 0x7ea6e0, 0.16))); r.kraje.forEach((o) => SC.add(ciara(o, null, 0xa9cbff, 0.4)));

  // stĺpy obcí: výška sa prelieva v grafickej karte, vlna ide od vybranej obce
  const cyl = new T.CylinderGeometry(0.032, 0.05, 1, 6, 1); cyl.translate(0, 0.5, 0);
  const g = new T.InstancedBufferGeometry(); g.index = cyl.index; g.setAttribute('position', cyl.attributes.position); g.instanceCount = N;
  const at = (n: number) => { const a = new T.InstancedBufferAttribute(new Float32Array(N * n), n); return a; };
  const po = at(3), h0 = at(1), h1 = at(1), od = at(1); D.OBCE.forEach((o, i) => { if (o.lat == null || o.lon == null) po.setXYZ(i, 0, -99, 0); else po.setXYZ(i, X(o.lon), vys(o.lon, o.lat) - 0.03, Z(o.lat)); });
  g.setAttribute('po', po); g.setAttribute('h0', h0); g.setAttribute('h1', h1); g.setAttribute('od', od);
  const U = { t: { value: 9 }, bl: { value: 1 }, f0: { value: new T.Color() }, f1: { value: new T.Color() } };
  const stlpy = new T.Mesh(g, new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: 'attribute vec3 po;attribute float h0,h1,od;uniform float t,bl;varying float y,h,q;void main(){q=clamp((t-od)/.8,0.,1.);q=1.-(1.-q)*(1.-q)*(1.-q);h=mix(h0,h1,q);y=position.y;float s=h<.001?0.:1.;vec3 p=vec3(position.x*s*bl,position.y*(.03+h*h*3.1)*s,position.z*s*bl)+po;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader: 'varying float y,h,q;uniform vec3 f0,f1;void main(){float w=clamp(y,.0001,1.);vec3 f=mix(f0,f1,q);float j=smoothstep(.35,1.,h);j*=j;f=mix(f*f*.8,mix(f,vec3(1.),.22*j),j);gl_FragColor=vec4(f*(.25+pow(w,1.5)*(.45+j*1.7)),(.2+.65*j)*(.25+.75*w));}' }));
  stlpy.frustumCulled = false; SC.add(stlpy);

  // vybraná a porovnávaná obec: maják a kruhy na zemi
  const majak = (f: number) => {
    const G = new T.Group(), mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { f: { value: new T.Color(f) } }, vertexShader: 'varying float y;void main(){y=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float y;uniform vec3 f;void main(){gl_FragColor=vec4(f*2.2,pow(clamp(1.-y,.0001,1.),1.5)*.75);}' });
    const c = new T.Mesh(new T.CylinderGeometry(0.07, 0.07, 1, 16, 1, true), mat); c.position.y = 0.5; const l = new T.Group(); l.add(c); G.add(l);
    const kr = [0, 1, 2].map(() => { const m = new T.Mesh(new T.RingGeometry(0.93, 1, 48), new T.MeshBasicMaterial({ color: f, transparent: true, depthWrite: false, depthTest: false, side: T.DoubleSide })); m.rotation.x = -Math.PI / 2; G.add(m); return m; });
    SC.add(G); return { G, l, kr };
  };
  const mA = majak(0xff4d5e), mB = majak(0xffb52e); let nA: Menovka | null = null, nB: Menovka | null = null, tip: Menovka | null = null, obluk: T.Mesh | null = null, obrysy: T.Line[] = [];
  const bod = (M: { lat: number | null; lon: number | null }, y = 0) => new T.Vector3(X(M.lon ?? 19.7), vys(M.lon ?? 19.7, M.lat ?? 48.7) + y, Z(M.lat ?? 48.7));
  const podielM = (M: Miesto) => (M.typ === 'obec' ? E.podiel(M.obce[0]) : null);
  const vysk = (p: number | null) => 0.03 + (p ?? 0) ** 2 * 3.1;
  /** Prelievanie výšok na nové hodnoty; naraz = bez vlny od vybraného miesta (vývoj v čase). */
  function vlna(naraz = false) {
    const a = bod(E.S.A), ho = h0.array, h = h1.array, d = od.array; for (let i = 0; i < N; i++) { const q = Math.min(1, Math.max(0, (U.t.value - d[i]) / 0.8)), e = 1 - (1 - q) ** 3; ho[i] += (h[i] - ho[i]) * e; const p = E.podiel(i); h[i] = p == null ? 0 : Math.max(0.05, p); d[i] = naraz ? 0 : Math.hypot(po.array[i * 3] - a.x, po.array[i * 3 + 2] - a.z) * 0.045; }
    [h0, h1, od].forEach((x) => (x.needsUpdate = true)); U.f0.value.copy(U.f1.value); U.f1.value.set(FARBY[E.S.o]); U.t.value = pokoj ? 9 : 0;
  }
  function znacky() {
    E.zrusMenovku(nA); E.zrusMenovku(nB); nB = null; const { A, B } = E.S, j = (M: Miesto, t: string) => { const m = E.menovka(`${esc(M.n)}<b>${esc(E.textMiesta(M))}</b>`, t); m.prio = 10; m.bod.copy(bod(M, Math.max(1.5, vysk(podielM(M)) + 0.55))); return m; };
    obrysy.forEach((l) => { SC.remove(l); l.geometry.dispose(); }); obrysy = [];
    for (const [M, f] of [[A, 0xff6b78], [B, 0xffb52e]] as const) if (M && M.typ !== 'obec') { const i = (M.typ === 'okres' ? r.okresyN : r.krajeN).indexOf(M.cisteN), c = (M.typ === 'okres' ? r.okresy : r.kraje)[i]; if (c) for (const y of [0.03, 0.07, 0.11]) { const l = ciara(c, null, f, 1); l.position.y = y; SC.add(l); obrysy.push(l); } }
    nA = j(A, 'ja'); mA.G.position.copy(bod(A)); mA.l.scale.y = nA.bod.y - mA.G.position.y;
    mB.G.visible = !!B; if (obluk) { SC.remove(obluk); obluk.geometry.dispose(); obluk = null; }
    if (B) {
      nB = j(B, 'on2'); mB.G.position.copy(bod(B)); mB.l.scale.y = nB.bod.y - mB.G.position.y;
      const a = bod(A, 0.2), b = bod(B, 0.2), c = a.clone().lerp(b, 0.5); c.y += 1.5 + a.distanceTo(b) * 0.35;
      obluk = new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(a, c, b), 60, 0.025, 6), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { t: V.cas }, vertexShader: 'varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float x;uniform float t;void main(){float p=smoothstep(.12,0.,abs(fract(x-t*.35)-.5));gl_FragColor=vec4(mix(vec3(1.,.3,.37),vec3(1.,.7,.18),x)*(.8+p*3.),.55+p*.45);}' })); SC.add(obluk);
    }
  }
  const hranica = [0.1, 1.1].flatMap((y) => { const p: T.Vector3[] = []; for (let i = 0; i < r.hranica.length; i += 2 * Math.max(1, Math.round(r.hranica.length / 160))) p.push(new T.Vector3(X(r.hranica[i]), y, Z(r.hranica[i + 1]))); return p; });
  const celok = (ms?: number) => E.zaber({ body: hranica, ciel: new T.Vector3(-0.8, 0, 0.2), az: -0.06, el: [36, 64], okraj: V.mobil ? { t: 40 } : { t: 34, l: 10, r: 10, b: 14 } }, ms);
  function kMiestu(ms?: number) {
    const { A, B } = E.S, a = bod(A), v = (p: T.Vector3, x: number, y: number, z: number) => p.clone().add(new T.Vector3(x, y, z)), okolo = (p: T.Vector3, q: number) => [v(p, -q, 0, 0), v(p, q, 0, 0), v(p, 0, 0, q), v(p, 0, 0, -q)];
    if (B) { const b = bod(B), c = a.clone().lerp(b, 0.5), h = (M: Miesto) => Math.max(1.5, vysk(podielM(M)) + 0.55); const cele = a.distanceTo(b) > 13; E.zaber({ body: [...(cele ? hranica : []), ...okolo(a, 2), ...okolo(b, 2), v(a, 0, h(A), 0), v(b, 0, h(B), 0), v(c, 0, 0.9 + a.distanceTo(b) * 0.18, 0)], ciel: c.setY(0.8), az: 0, el: [28, 56], okraj: { t: 52, l: V.mobil ? 34 : 70, r: V.mobil ? 34 : 70, b: 10 } }, ms); return; }
    if (A.typ !== 'obec') { const body = A.obce.flatMap((i) => okolo(new T.Vector3(po.array[i * 3], po.array[i * 3 + 1], po.array[i * 3 + 2]), 0.7)); E.zaber({ body: [...body, v(a, 0, 1.6, 0)], ciel: a.clone().setY(0.4), az: -0.13, el: [38, 58], vedla: true, okraj: { t: 44, l: 20, r: 20, b: 14 } }, ms, true); return; }
    E.zaber({ body: [...okolo(a, 3.6), v(a, 0, Math.max(1.5, vysk(podielM(A)) + 0.55), 0)], ciel: a.clone().setY(0.9), az: -0.23, el: [27, 34], vedla: true, okraj: { t: 50, b: 10 } }, ms, true);
  }
  let prvy = true;
  const najdi = (x: number, y: number) => { let n = -1, bd = 16 * 16; const p = new T.Vector3(); for (let i = 0; i < N; i++) { if (h1.array[i] <= 0) continue; const Hh = (0.03 + h1.array[i] ** 2 * 3.1); for (const q of [0.15, 1]) { p.set(po.array[i * 3], po.array[i * 3 + 1] + Hh * q, po.array[i * 3 + 2]); const [a, b, z] = E.naPlatno(p); if (z > 1) continue; const d = (a - x) ** 2 + (b - y) ** 2; if (d < bd) { bd = d; n = i; } } } return n; };
  return {
    S: SC, ziara: 0.38, prah: 0.6, fov: 34, ov: { minDistance: 4, maxDistance: 120, maxPolarAngle: 1.36 },
    legenda: () => `Každý stĺp je jedna obec. Čím vyšší a jasnejší, tým vyššia hodnota: ${E.nazov(E.S.k).toLowerCase()}. Kliknite na ľubovoľnú obec.`,
    ukaz() { vlna(); znacky(); if (prvy) { const u = V.mobil ? 1.5 : 1; E.kam.position.set(-10 * u, 40 * u, 46 * u); E.ov.target.set(0, 0, 0); if (E.S.A.typ === 'obec' && !E.S.B) celok(2600); else kMiestu(2600); prvy = false; } else if (E.S.B || E.S.A.typ !== 'obec') kMiestu(1); else celok(1); },
    stav(co) { znacky(); if (co === 'miesto') { vlna(true); kMiestu(); } else vlna(co === 'rok'); E.zrusMenovku(tip); tip = null; }, celok: () => celok(),
    klik(x, y) { const i = najdi(x, y); if (i >= 0) E.opt.priObci(i); },
    nad(x, y) { const i = najdi(x, y), { A, B } = E.S, je = (M: Miesto | null) => M?.typ === 'obec' && M.obce[0] === i; E.zrusMenovku(tip); tip = null; if (i >= 0 && !je(A) && !je(B)) { tip = E.menovka(`${esc(D.OBCE[i].n)}<b>${esc(E.S.rad.t(i))}</b>`, 'tip'); tip.prio = 11; tip.bod.copy(bod(D.OBCE[i], vysk(E.podiel(i)) + 0.25)); } },
    krok(t, dt) { U.t.value += dt; U.bl.value = Math.min(1, Math.max(0.45, E.kam.position.distanceTo(E.ov.target) / 34)); for (const m of [mA, mB]) m.kr.forEach((k, i) => { const q = (t * 0.45 + i / 3) % 1; k.scale.setScalar(0.1 + q * 0.95); k.material.opacity = (1 - q) * 0.9; k.position.y = 0.05; }); },
  };
}
