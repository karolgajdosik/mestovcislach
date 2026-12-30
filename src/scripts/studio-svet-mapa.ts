// Dátové štúdio, pohľad „Mapa“: skutočný terén Slovenska v noci, každá obec je stĺp svetla. Výška a jas = hodnota vybraného čísla.
// Vybral majiteľ 27. 12. 2026 (návrh „Mesto a Mapa spolu“). Jadro je v studio-svet.ts.
import * as T from 'three';
import { X, Z, relief, terenMesh, ciara, obloha, hranaKrajiny } from './relief';
import { FARBY, esc, type Menovka, type Miesto, type Scena, type Svet } from './studio-svet';

export { nacitajRelief, obloha } from './relief';

export function mapa(E: Svet): Scena {
  const { V, D, pokoj } = E;
  const SC = new T.Scene(); obloha(SC, 0x040714, 0x0f1c40);
  const { r, vys } = relief(), hr = r.hranica, N = D.OBCE.length;
  SC.add(new T.HemisphereLight(0xaecbff, 0x0a1022, 1.7)); const sl = new T.DirectionalLight(0xdce9ff, 5.2); sl.position.set(-14, 9, -10); SC.add(sl);
  const mt = terenMesh(); SC.add(mt);
  SC.add(hranaKrajiny());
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
