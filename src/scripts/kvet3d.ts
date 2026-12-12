// Dátové štúdio – zobrazenie „kvet“ (od 12. 12. 2026 namiesto veží): bubliny (ukazovatele) sa zoskupia do oblastí
// a rozvinú do kvetu. Lupeň = oblasť (štvrť), vzdialenosť bubliny od stredu = percentil, kruh = medián.
// Implementuje rovnaké rozhranie ako veže (Pohlad v studio3d.ts) – výber, tooltip, AI, porovnanie, roky, obrázok.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { Veza, Stvrt, Pohlad } from './studio3d';

const GAP = 2.2, R0 = 0.42, R1 = 1.75, rOf = (p: number) => R0 + (Math.max(0, Math.min(100, p)) / 100) * R1;
// časovanie postupu (s): bubliny → zhluky → kvet
const T1 = 0.9, T2 = 2.2, KONIEC = 4.2;
const sm = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const rng = (s: number) => () => ((s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296);
const fib = (n: number, i: number) => { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * Math.PI * (3 - Math.sqrt(5)); return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r); };
const VS = 'attribute float size;varying vec3 vC;uniform float px;void main(){vC=color;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=size*px*(4.2/-mv.z);gl_Position=projectionMatrix*mv;}';
const DOT = 'varying vec3 vC;uniform float op;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(vC,smoothstep(.5,.1,d)*op);}';
const BUB = `varying vec3 vC;uniform float op;uniform float bub;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);if(d>.5)discard;
 float ring=smoothstep(.5,.44,d)*smoothstep(.3,.44,d),fill=smoothstep(.5,.0,d),spot=smoothstep(.14,.0,length(q-vec2(-.17,-.17)));
 float a=mix(fill,ring*.95+fill*.22+spot*.8,bub);gl_FragColor=vec4(mix(vC,vec3(1.),spot*bub*.7),max(a,step(d,.36)*(1.-bub)*.95)*op);}`;
const KRUH = 'varying vec3 vC;uniform float op;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(vC,smoothstep(.5,.44,d)*smoothstep(.3,.42,d)*op);}';

type Stitky = (proj: (x: number, y: number, z: number) => [number, number] | null) => void;

export function kvet(scena: HTMLElement, platno: HTMLCanvasElement, stvrte: Stvrt[], vsetky: Veza[], reduce: boolean, stitky: Stitky, farby: string[], farbaB: string): Pohlad {
  const R = new THREE.WebGLRenderer({ canvas: platno, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2));
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, 0.1, 80), G = new THREE.Group(); S.add(G);
  const C = new OrbitControls(cam, platno); C.enableDamping = true; C.enablePan = false; C.minDistance = 3; C.maxDistance = 18;
  const mk = (fs: string, u: Record<string, { value: number }> = {}) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, vertexColors: true, uniforms: { px: { value: 1 }, op: { value: 1 }, ...u }, vertexShader: VS, fragmentShader: fs });
  const matF = mk(DOT), matB = mk(BUB, { bub: { value: 1 } }), matK = mk(KRUH), matD = mk(DOT);

  // len veže prvého miesta (porovnanie sa kreslí ako jantárové krúžky na tom istom lúči)
  const V = vsetky.filter((v) => v.kto === 'A'), NT = V.length, idx = new Map(V.map((v, j) => [v, j]));
  const rr = rng(7), no = stvrte.length;
  const OC = stvrte.map((s) => new THREE.Color(farby[s.i % farby.length]));
  const OI = new Map(stvrte.map((s, k) => [s.i, k]));
  // uhly lúčov: v lupeni najvyššie hodnoty v strede → hladký tvar
  const SLOTS = NT + no * GAP, SL = (Math.PI * 2) / SLOTS;
  const A = new Float32Array(NT), L = new Int32Array(NT).fill(-1), Rr = new Int32Array(NT).fill(-1), O = new Uint8Array(NT);
  const labelA: number[] = [], ORD: number[][] = [];
  let s0 = 0;
  stvrte.forEach((s, k) => {
    const a0 = s0, ord: number[] = [];
    s.veze.filter((v) => v.kto === 'A').map((v) => idx.get(v)!).sort((a, b) => V[b].x.p - V[a].x.p).forEach((j, n) => (n % 2 ? ord.push(j) : ord.unshift(j)));
    ord.forEach((j, n) => { A[j] = (s0 + 0.5) * SL; O[j] = k; L[j] = ord[n - 1] ?? -1; Rr[j] = ord[n + 1] ?? -1; s0++; });
    labelA[k] = ((a0 + s0) / 2) * SL; ORD[k] = ord; s0 += GAP;
  });
  // bubliny: voľné pozície a zhluky oblastí
  const H = V.map(() => new THREE.Vector3((rr() - 0.5) * 4.6, (rr() - 0.5) * 3.2, (rr() - 0.5) * 2.4)), W = V.map(() => rr() * 9), DL = V.map(() => rr() * 0.5);
  const CEN = stvrte.map((_, k) => fib(no, k).multiplyScalar(1.85));
  const Gc = V.map(() => new THREE.Vector3());
  stvrte.forEach((_, k) => {
    const c = CEN[k].clone().normalize(), up = Math.abs(c.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const u = new THREE.Vector3().crossVectors(c, up).normalize(), w = new THREE.Vector3().crossVectors(c, u);
    let n = 0; V.forEach((_, j) => { if (O[j] !== k) return; const r = 0.16 * Math.sqrt(n + 0.4), a = n * 2.39996; Gc[j].copy(CEN[k]).addScaledVector(u, Math.cos(a) * r).addScaledVector(w, Math.sin(a) * r); n++; });
  });

  const geo = (n: number) => { const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), c = new Float32Array(n * 3), s = new Float32Array(n); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('size', new THREE.BufferAttribute(s, 1)); return { g, p, c, s }; };
  const N = reduce ? 5000 : 9000, F = geo(N), FJ = new Uint16Array(N), FA = new Float32Array(N), FU = new Float32Array(N);
  for (let i = 0; i < N; i++) { FJ[i] = Math.floor(rr() * NT); FA[i] = rr() - 0.5; FU[i] = rr(); }
  F.s.fill(2.2); G.add(new THREE.Points(F.g, matF));
  // porovnanie: druhý kvet (porovnávané miesto) ako polopriehľadné jantárové lupene s výrazným obrysom
  const CMP: { k: number; fill: THREE.MeshBasicMaterial; line: THREE.LineBasicMaterial }[] = [];
  if (V.some((v) => v.x.p2 != null)) stvrte.forEach((_, k) => {
    const ord = ORD[k].filter((j) => V[j].x.p2 != null); if (!ord.length) return;
    const out: THREE.Vector3[] = [], inn: THREE.Vector3[] = [];
    const bodA = (a: number, r: number) => new THREE.Vector3(Math.sin(a) * r, Math.cos(a) * r, 0);
    out.push(bodA(A[ord[0]] - SL * 0.5, R0)); inn.push(bodA(A[ord[0]] - SL * 0.5, R0));
    ord.forEach((j) => { out.push(bodA(A[j], rOf(V[j].x.p2!))); inn.push(bodA(A[j], R0)); });
    out.push(bodA(A[ord[ord.length - 1]] + SL * 0.5, R0)); inn.push(bodA(A[ord[ord.length - 1]] + SL * 0.5, R0));
    const tri: number[] = [];
    for (let i = 0; i < out.length - 1; i++) { const a = inn[i], b = out[i], c = out[i + 1], d = inn[i + 1]; tri.push(a.x, a.y, 0, b.x, b.y, 0, c.x, c.y, 0, a.x, a.y, 0, c.x, c.y, 0, d.x, d.y, 0); }
    const gf = new THREE.BufferGeometry(); gf.setAttribute('position', new THREE.Float32BufferAttribute(tri, 3));
    const fill = new THREE.MeshBasicMaterial({ color: farbaB, transparent: true, opacity: 0, depthTest: false, depthWrite: false, side: THREE.DoubleSide });
    G.add(new THREE.Mesh(gf, fill));
    const line = new THREE.LineBasicMaterial({ color: farbaB, transparent: true, opacity: 0, depthTest: false, depthWrite: false });
    // obrys dvakrát tesne vedľa seba → hrubšia čiara (WebGL kreslí čiary 1 px)
    [1, 1.012].forEach((sk) => { const gl = new THREE.BufferGeometry().setFromPoints(out.map((x) => x.clone().multiplyScalar(sk))); G.add(new THREE.Line(gl, line)); });
    CMP.push({ k, fill, line });
  });
  const B = geo(NT), K = geo(NT); G.add(new THREE.Points(K.g, matK)); const BP = new THREE.Points(B.g, matB); G.add(BP);
  const cB = new THREE.Color(farbaB); for (let j = 0; j < NT; j++) cB.toArray(K.c, j * 3);
  // vodiace kruhy 25/50/75/100 %
  const GR = [25, 50, 75, 100].map((p) => {
    const pts: number[] = []; for (let k = 0; k <= 160; k++) { const a = (k / 160) * Math.PI * 2; pts.push(Math.sin(a) * rOf(p), Math.cos(a) * rOf(p), 0); }
    const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const m = new THREE.LineBasicMaterial({ transparent: true, opacity: 0, depthTest: false }); const l = new THREE.Line(ge, m); G.add(l); return { p, m, l };
  });
  // prach
  const DN = reduce ? 0 : 400, D = geo(DN), dd = Array.from({ length: DN }, (_, i) => ({ v: fib(DN, i), r: 2.8 + rr() * 2.4, s: (rr() - 0.5) * 0.2 }));
  for (let i = 0; i < DN; i++) D.s[i] = 1.5 + rr() * 2;
  S.add(new THREE.Points(D.g, matD));

  let CC = { dim: new THREE.Color(), line: 0 };
  const pal = () => {
    const sv = document.documentElement.dataset.tema === 'svetla';
    CC = { dim: new THREE.Color(sv ? 0xc9d2dd : 0x1a2230), line: sv ? 0x0b1220 : 0xe9eef5 };
    [matF, matD].forEach((m) => { m.blending = sv ? THREE.NormalBlending : THREE.AdditiveBlending; m.needsUpdate = true; });
    GR.forEach((x) => x.m.color.set(CC.line));
    const dc = sv ? new THREE.Color(0x8795a8) : new THREE.Color(0x38d9f5).multiplyScalar(0.3);
    for (let i = 0; i < DN; i++) dc.toArray(D.c, i * 3); D.g.attributes.color.needsUpdate = true;
  };
  pal(); const mo = new MutationObserver(pal); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });

  let PX = 1, fit = 9;
  const velkost = () => {
    const w = scena.clientWidth, h = scena.clientHeight; if (!w || !h) return;
    R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    PX = (Math.min(h, w * 1.1) / 260) * Math.min(devicePixelRatio, 2);
    fit = 3.05 / Math.tan((20 * Math.PI) / 180) / Math.min(1, cam.aspect);
  };
  const ro = new ResizeObserver(velkost); ro.observe(scena); velkost();
  cam.position.set(0, 0.6, fit * 0.8); C.target.set(0, 0, 0);

  const cur = new Float32Array(NT).fill(50), XB = new Float32Array(NT * 2);
  let T = reduce ? KONIEC : 0, hl: number | null = null, hov: Veza | null = null, spin = false, med = true, userCam = false, last = performance.now(), beh = true, raf = 0;
  const t0 = last, br = reduce ? 0 : 1;
  platno.addEventListener('pointerdown', () => (userCam = true));
  const v3 = new THREE.Vector3(), bp = new THREE.Vector3(), tp = new THREE.Vector3(), tmp = new THREE.Color(), CIEL = new THREE.Vector3();
  const XY = (a: number, r: number, o: THREE.Vector3) => o.set(Math.sin(a) * r, Math.cos(a) * r, 0);
  const proj = (x: number, y: number, z: number): [number, number] | null => {
    v3.set(x, y, z).applyMatrix4(G.matrixWorld).project(cam);
    if (v3.z > 1) return null; return [(v3.x * 0.5 + 0.5) * scena.clientWidth, (-v3.y * 0.5 + 0.5) * scena.clientHeight];
  };
  const a1 = () => sm(T1 - 0.5, T1 + 0.9, T), a2 = () => sm(T2 - 0.3, T2 + 1.4, T), a3 = () => sm(KONIEC - 1.2, KONIEC, T);
  // štítky štvrtí: v zhlukoch pri nich, potom okolo kvetu (studio3d ich kreslí z s.cx / s.cz)
  const projStitok = (x: number, _y: number, z: number) => (T < T1 - 0.2 ? null : proj(x, z, 0));

  const vykresli = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; const t = (now - t0) / 1000;
    if (T < KONIEC) T = Math.min(KONIEC, T + dt);
    const b1 = a1(), b2 = a2(), b3 = a3();
    for (let j = 0; j < NT; j++) cur[j] += (V[j].x.p - cur[j]) * Math.min(1, dt * 5);
    if (!userCam) { CIEL.set(0, 0.15, T > T2 ? fit : fit * 0.8); cam.position.lerp(CIEL, Math.min(1, dt * 2)); }
    if (spin) G.rotation.z -= dt * 0.08;
    const zf = cam.position.distanceTo(C.target) / 7.5; [matF, matB, matK, matD].forEach((m) => (m.uniforms.px.value = PX * zf));
    matB.uniforms.bub.value = 1 - b3 * 0.8;
    for (let j = 0; j < NT; j++) {
      const v = cur[j], k = O[j];
      bp.copy(H[j]).add(v3.set(Math.sin(t * 0.7 + W[j]), Math.cos(t * 0.5 + W[j] * 1.3), Math.sin(t * 0.4 + W[j] * 0.7)).multiplyScalar(0.16 * (1 - b2) * br));
      bp.lerp(Gc[j], sm(DL[j], 1, b1 * 1.5)); XY(A[j], rOf(v), tp); bp.lerp(tp, sm(DL[j] * 0.6, 1, b2 * 1.6));
      B.p[j * 3] = bp.x; B.p[j * 3 + 1] = bp.y; B.p[j * 3 + 2] = bp.z;
      tmp.copy(OC[k]); if (hl !== null && stvrte[k].i !== hl) tmp.lerp(CC.dim, 0.8); if (V[j] === hov) tmp.set(0xffffff); tmp.toArray(B.c, j * 3);
      const big = 6 + v * 0.15, e = sm(DL[j] * 0.6, 1, b2 * 1.6); B.s[j] = V[j] === hov ? 13 : big + (4.4 - big) * e;
      // porovnanie: jantárový krúžok v percentile druhého miesta
      const p2 = V[j].x.p2; XY(A[j], rOf(p2 ?? 0), tp); K.p.set([tp.x, tp.y, 0], j * 3); K.s[j] = p2 == null ? 0 : (hl !== null && stvrte[k].i !== hl ? 3 : 8) * b3;
    }
    B.g.attributes.position.needsUpdate = B.g.attributes.color.needsUpdate = B.g.attributes.size.needsUpdate = true;
    K.g.attributes.position.needsUpdate = K.g.attributes.size.needsUpdate = true;
    const fo = sm(T2 + 0.3, T2 + 1.8, T); matF.uniforms.op.value = fo;
    if (fo > 0) {
      for (let i = 0; i < N; i++) {
        const j = FJ[i], nb = FA[i] > 0 ? Rr[j] : L[j], rv = nb >= 0 ? cur[j] + (cur[nb] - cur[j]) * Math.abs(FA[i]) : cur[j];
        const rmax = rOf(rv) + br * 0.01 * Math.sin(t * 2 + i), r = Math.sqrt(R0 * R0 + FU[i] * (rmax * rmax - R0 * R0));
        const e = Math.min(1, Math.max(0, fo * 1.3 - (i % 97) / 320)); XY(A[j] + FA[i] * SL, r, tp);
        F.p[i * 3] = B.p[j * 3] + (tp.x - B.p[j * 3]) * e; F.p[i * 3 + 1] = B.p[j * 3 + 1] + (tp.y - B.p[j * 3 + 1]) * e; F.p[i * 3 + 2] = B.p[j * 3 + 2] * (1 - e);
        tmp.copy(OC[O[j]]).multiplyScalar(0.35 + 0.5 * ((r - R0) / (rmax - R0 + 1e-4))); if (hl !== null && stvrte[O[j]].i !== hl) tmp.lerp(CC.dim, 0.9); tmp.toArray(F.c, i * 3);
      }
      F.g.attributes.position.needsUpdate = F.g.attributes.color.needsUpdate = true;
    }
    CMP.forEach((c) => { const tlm = hl !== null && stvrte[c.k].i !== hl; c.fill.opacity = (tlm ? 0.04 : 0.2) * b3; c.line.opacity = (tlm ? 0.25 : 1) * b3; });
    GR.forEach((x) => (x.m.opacity = med ? (x.p === 50 ? 0.6 : 0.16) * Math.max(b3, fo * 0.5) : 0));
    for (let i = 0; i < DN; i++) { const o = dd[i], a = t * o.s, c = Math.cos(a), s = Math.sin(a); D.p[i * 3] = (o.v.x * c - o.v.z * s) * o.r; D.p[i * 3 + 1] = o.v.y * o.r; D.p[i * 3 + 2] = (o.v.x * s + o.v.z * c) * o.r; }
    if (DN) D.g.attributes.position.needsUpdate = true;
    C.update(); R.render(S, cam);
    // pozície štítkov štvrtí (s.cx / s.cz čítajú studio3d.umiestni → projStitok)
    stvrte.forEach((s, k) => {
      XY(labelA[k], rOf(100) + 0.4, tp);
      const c = CEN[k], f = b2;
      s.cx = c.x * 1.25 + (tp.x - c.x * 1.25) * f; s.cz = c.y * 1.25 + (tp.y - c.y * 1.25) * f; s.max = -1.1;
    });
    stitky(projStitok);
    for (let j = 0; j < NT; j++) { const xy = proj(B.p[j * 3], B.p[j * 3 + 1], B.p[j * 3 + 2]); XB[j * 2] = xy ? xy[0] : -1e4; XB[j * 2 + 1] = xy ? xy[1] : -1e4; }
  };
  const krok = (t: number) => { if (!beh) return; if (!document.hidden) vykresli(t); else last = t; raf = requestAnimationFrame(krok); };
  raf = requestAnimationFrame(krok);

  return {
    vyberOblast(i) { hl = i; },
    zvyrazni(v) { hov = v; },
    bodVeze(v) { const j = idx.get(v); return j == null ? [scena.clientWidth / 2, scena.clientHeight / 2] : [XB[j * 2], XB[j * 2 + 1] - 10]; },
    zasah(px, py) {
      let best = -1, bd = 14 * 14;
      for (let j = 0; j < NT; j++) { if (hl !== null && V[j].x.obl !== hl) continue; const d = (XB[j * 2] - px) ** 2 + (XB[j * 2 + 1] - py) ** 2; if (d < bd) { bd = d; best = j; } }
      return best >= 0 ? V[best] : undefined;
    },
    median(z) { med = z; },
    otacat(z) { spin = z && !reduce; },
    obnovFarby() { /* hodnoty sa čítajú v každom snímku */ },
    snimka() { vykresli(performance.now()); },
    zrus() {
      beh = false; cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect(); C.dispose();
      S.traverse((o) => { const x = o as THREE.Mesh; x.geometry?.dispose(); (x.material as THREE.Material | undefined)?.dispose?.(); });
      R.dispose();
    },
  };
}
