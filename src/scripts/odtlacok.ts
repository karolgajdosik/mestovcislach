// „Odtlačok obce“ – animovaný postup: voľné bubliny (ukazovatele) → zhluky oblastí → dátový kvet.
// Každý lupeň je jedna oblasť, vzdialenosť bubliny od stredu = percentil (koľko % obcí má nižšiu hodnotu).
// Údaje dodáva stránka (model z studio-data.ts), tu je len kreslenie (three.js).
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { Model3D } from './studio3d';

export type Odtlacok = { zobraz: (m: Model3D) => void; zvyrazni: (oblast: number) => void; znova: () => void; krok: (i: number) => void; oblasti: () => { n: string; avg: number; farba: string }[] };

const KROKY = ['Bubliny', 'Oblasti', 'Kvet', 'Obrázok'];
const KT = [0, 3.6, 7.2, 10.6], KONIEC = 12.6;
const GAP = 2.2, R0 = 0.42, R1 = 1.75, rOf = (p: number) => R0 + (p / 100) * R1;
const sm = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const rng = (s: number) => () => ((s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296);
const fib = (n: number, i: number) => { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * Math.PI * (3 - Math.sqrt(5)); return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r); };
const XY = (a: number, r: number, o: THREE.Vector3) => o.set(Math.sin(a) * r, Math.cos(a) * r, 0);
const el = (t: string, c?: string, txt?: string) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };

type Bub = { n: string; v: string; p: number; o: number; h: THREE.Vector3; g: THREE.Vector3; w: number; dl: number; a: number; L?: number; R?: number };

export function vytvor(root: HTMLElement, opt: { onStav?: (veta: string) => void } = {}): Odtlacok | null {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.createElement('canvas');
  cv.className = 'od-platno'; cv.setAttribute('aria-hidden', 'true');
  let R: THREE.WebGLRenderer;
  try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true }); }
  catch { root.append(el('p', 'pozn', 'Váš prehliadač nepodporuje 3D grafiku (WebGL). Čísla nájdete v zozname oblastí a v Dátovom štúdiu.')); return null; }
  root.append(cv);
  const stitky = el('div', 'od-stitky'), tip = el('div', 'od-tip'), kroky = el('div', 'od-kroky'), cap = el('p', 'od-cap');
  cap.setAttribute('aria-live', 'polite');
  root.append(stitky, tip, kroky, cap);
  R.setPixelRatio(Math.min(devicePixelRatio, 2));
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
  const C = new OrbitControls(cam, cv); C.enableDamping = true; C.enablePan = false; C.minDistance = 3; C.maxDistance = 16; C.autoRotateSpeed = 0.8;
  let userCam = false;
  cv.addEventListener('pointerdown', () => { C.autoRotate = false; userCam = true; });

  const VS = 'attribute float size;varying vec3 vC;uniform float px;void main(){vC=color;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=size*px*(4.2/-mv.z);gl_Position=projectionMatrix*mv;}';
  const mk = (fs: string, u: Record<string, { value: number }> = {}) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, vertexColors: true, uniforms: { px: { value: 1 }, op: { value: 1 }, ...u }, vertexShader: VS, fragmentShader: fs });
  const DOT = 'varying vec3 vC;uniform float op;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(vC,smoothstep(.5,.1,d)*op);}';
  const BUB = `varying vec3 vC;uniform float op;uniform float bub;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);if(d>.5)discard;
 float ring=smoothstep(.5,.44,d)*smoothstep(.3,.44,d),fill=smoothstep(.5,.0,d),spot=smoothstep(.14,.0,length(q-vec2(-.17,-.17)));
 float a=mix(fill,ring*.95+fill*.22+spot*.8,bub);gl_FragColor=vec4(mix(vC,vec3(1.),spot*bub*.7),max(a,step(d,.36)*(1.-bub)*.95)*op);}`;
  const mat = mk(DOT), matB = mk(BUB, { bub: { value: 1 } }), matD = mk(DOT);

  // prach v pozadí
  const DN = reduce ? 0 : 500, dg = new THREE.BufferGeometry(), dp = new Float32Array(DN * 3), dc = new Float32Array(DN * 3), ds = new Float32Array(DN);
  const dd = Array.from({ length: DN }, (_, i) => ({ v: fib(DN, i), r: 2.6 + Math.random() * 2.4, s: (Math.random() - 0.5) * 0.2 }));
  for (let i = 0; i < DN; i++) ds[i] = 1.5 + Math.random() * 2;
  dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); dg.setAttribute('color', new THREE.BufferAttribute(dc, 3)); dg.setAttribute('size', new THREE.BufferAttribute(ds, 1));
  S.add(new THREE.Points(dg, matD));
  // vodiace kruhy
  const GR = [25, 50, 75, 100].map((p) => {
    const pts: number[] = []; for (let k = 0; k <= 160; k++) { const a = (k / 160) * Math.PI * 2; pts.push(Math.sin(a) * rOf(p), Math.cos(a) * rOf(p), 0); }
    const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const m = new THREE.LineBasicMaterial({ transparent: true, opacity: 0, depthTest: false }); S.add(new THREE.Line(ge, m));
    const e = el('div', 'od-st od-gl', p === 50 ? 'medián 50 %' : `${p} %`); stitky.append(e);
    return { p, m, e };
  });

  // výplň a bubliny – prestavajú sa pri každej obci (počet ukazovateľov sa môže líšiť)
  const N = reduce ? 5000 : 9000;
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), sz = new Float32Array(N).fill(2.2);
  const FJ = new Uint16Array(N), FA = new Float32Array(N), FU = new Float32Array(N);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('size', new THREE.BufferAttribute(sz, 1));
  S.add(new THREE.Points(g, mat));
  let NT = 0, B: Bub[] = [], ap = new Float32Array(0), ac = new Float32Array(0), as = new Float32Array(0), cur = new Float32Array(0);
  let ag = new THREE.BufferGeometry(), APTS = new THREE.Points(ag, matB); APTS.renderOrder = 3; S.add(APTS);
  let OBL: { n: string; a: number; avg: number; c: THREE.Vector3; e: HTMLElement }[] = [];
  let OCOL: THREE.Color[] = [], OHEX: string[] = [], slovo = 'obcí', T = 0, SL = 0.05, hl = -1, hov = -1, PX = 1;

  const svetla = () => document.documentElement.dataset.tema === 'svetla';
  let CC = { dim: new THREE.Color(), line: 0 };
  const pal = () => {
    const L = svetla();
    CC = { dim: new THREE.Color(L ? 0xc9d2dd : 0x1a2230), line: L ? 0x0b1220 : 0xe9eef5 };
    [mat, matD].forEach((m) => { m.blending = L ? THREE.NormalBlending : THREE.AdditiveBlending; m.needsUpdate = true; });
    GR.forEach((x) => x.m.color.set(CC.line));
    const dcol = L ? new THREE.Color(0x8795a8) : new THREE.Color(0x38d9f5).multiplyScalar(0.3);
    for (let i = 0; i < DN; i++) dcol.toArray(dc, i * 3);
    dg.attributes.color.needsUpdate = true;
  };
  pal(); new MutationObserver(pal).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });

  const kb = KROKY.map((n, i) => { const b = el('button', '', `${i + 1} ${n}`) as HTMLButtonElement; b.type = 'button'; b.onclick = () => krok(i); kroky.append(b); return b; });
  const texty = ['', 'Bubliny sa zoskupia do oblastí: obyvatelia, peniaze, bývanie, príroda…', 'Každá oblasť sa rozvinie do lupeňa. Čím ďalej od stredu bublina leží, tým vyšší percentil.', ''];
  function krok(i: number) { T = KT[i] + 0.01; userCam = false; C.autoRotate = !reduce && i < 2; }
  function znova() { T = reduce ? KONIEC : 0; userCam = false; C.autoRotate = !reduce; cam.position.set(0, 0.9, cam.aspect < 0.8 ? 8 : 6.2); C.target.set(0, 0, 0); }

  function zobraz(m: Model3D) {
    slovo = m.slovo ?? 'obcí';
    // len oblasti, ktoré majú aspoň jeden ukazovateľ
    const pouz = [...new Set(m.u.map((u) => u.obl))].sort((a, b) => a - b), mapa = new Map(pouz.map((o, i) => [o, i]));
    const no = pouz.length;
    OCOL = pouz.map((_, i) => new THREE.Color().setHSL((0.52 + (i / no) * 0.62) % 1, 0.62, 0.6)); OHEX = OCOL.map((c) => '#' + c.getHexString());
    OBL.forEach((o) => o.e.remove());
    OBL = pouz.map((oi, i) => ({ n: m.oblasti[oi], a: 0, avg: 0, c: fib(no, i), e: stitky.appendChild(el('div', 'od-st')) }));
    const rr = rng(7);
    B = m.u.map((u) => ({ n: u.n, v: u.v, p: u.p, o: mapa.get(u.obl)!, h: new THREE.Vector3((rr() - 0.5) * 4.6, (rr() - 0.5) * 3.4, (rr() - 0.5) * 3), g: new THREE.Vector3(), w: rr() * 9, dl: rr() * 0.5, a: 0 }));
    NT = B.length;
    OBL.forEach((ob, oi) => {
      const ids = B.map((b, j) => j).filter((j) => B[j].o === oi);
      ob.avg = Math.round(ids.reduce((s, j) => s + B[j].p, 0) / ids.length);
      const c = ob.c, cc = c.clone().multiplyScalar(1.9), up = Math.abs(c.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const u = new THREE.Vector3().crossVectors(c, up).normalize(), v = new THREE.Vector3().crossVectors(c, u);
      ids.forEach((j, k) => { const r = 0.17 * Math.sqrt(k + 0.4), a = k * 2.39996; B[j].g = cc.clone().addScaledVector(u, Math.cos(a) * r).addScaledVector(v, Math.sin(a) * r); });
    });
    // uhly: v rámci lupeňa najvyššie hodnoty v strede → hladký tvar
    const SLOTS = NT + no * GAP; let s = 0;
    OBL.forEach((ob, oi) => {
      const a0 = s, ids = B.map((b, j) => j).filter((j) => B[j].o === oi).sort((a, b) => B[b].p - B[a].p), ord: number[] = [];
      ids.forEach((j, k) => (k % 2 ? ord.push(j) : ord.unshift(j)));
      ord.forEach((j, k) => { B[j].a = ((s + 0.5) / SLOTS) * Math.PI * 2; B[j].L = ord[k - 1]; B[j].R = ord[k + 1]; s++; });
      ob.a = ((a0 + s) / 2 / SLOTS) * Math.PI * 2; s += GAP;
    });
    const sl = (Math.PI * 2) / SLOTS;
    for (let i = 0; i < N; i++) { FJ[i] = Math.floor(rr() * NT); FA[i] = rr() - 0.5; FU[i] = rr(); }
    SL = sl;
    S.remove(APTS); ag.dispose();
    ap = new Float32Array(NT * 3); ac = new Float32Array(NT * 3); as = new Float32Array(NT); cur = new Float32Array(NT).fill(50);
    ag = new THREE.BufferGeometry(); ag.setAttribute('position', new THREE.BufferAttribute(ap, 3)); ag.setAttribute('color', new THREE.BufferAttribute(ac, 3)); ag.setAttribute('size', new THREE.BufferAttribute(as, 1));
    APTS = new THREE.Points(ag, matB); APTS.renderOrder = 3; S.add(APTS);
    const ob = [...OBL].sort((a, b) => b.avg - a.avg);
    texty[0] = `${NT} čísel o mieste. Každá bublina je jeden ukazovateľ, väčšia bublina = vyšší percentil.`;
    texty[3] = `${m.nazov}: najsilnejšie je ${ob[0].n.toLowerCase()} (${ob[0].avg} %), najslabšie ${ob.at(-1)!.n.toLowerCase()} (${ob.at(-1)!.avg} %).`;
    opt.onStav?.(texty[3]);
    hl = -1; znova();
  }

  // hover
  const ray = new THREE.Raycaster(), mv = new THREE.Vector2(); ray.params.Points = { threshold: 0.07 };
  cv.addEventListener('pointermove', (e) => {
    const r = cv.getBoundingClientRect(); mv.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(mv, cam);
    const h = ray.intersectObject(APTS)[0]; hov = h?.index ?? -1;
    if (hov >= 0) {
      const b = B[hov]; tip.textContent = '';
      tip.append(el('small', '', OBL[b.o].n), el('b', '', b.n), el('div', 'od-tp ' + (b.p >= 50 ? 'hi' : 'lo'), `${b.p} %`), el('small', '', `${b.v} · ${b.p} % ${slovo} má nižšiu hodnotu`));
      let x = e.clientX - r.left + 14; const y = e.clientY - r.top + 14; if (x > r.width - 260) x -= 280;
      tip.style.left = x + 'px'; tip.style.top = y + 'px'; tip.style.opacity = '1';
    } else tip.style.opacity = '0';
  });
  cv.addEventListener('pointerleave', () => { hov = -1; tip.style.opacity = '0'; });

  const size = () => { const w = root.clientWidth, h = root.clientHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); PX = (Math.min(h, w * 1.1) / 260) * Math.min(devicePixelRatio, 2); };
  const ro = new ResizeObserver(size); ro.observe(root); size();

  const v3 = new THREE.Vector3(), bp = new THREE.Vector3(), tp = new THREE.Vector3(), FRONT = new THREE.Vector3(), tmp = new THREE.Color();
  const proj = (x: number, y: number, z: number, w: number, h: number) => { v3.set(x, y, z).project(cam); return [(v3.x * 0.5 + 0.5) * w, (-v3.y * 0.5 + 0.5) * h]; };
  let last = performance.now(); const t0 = last, br = reduce ? 0 : 1;
  function frame(now: number) {
    requestAnimationFrame(frame);
    if (!root.isConnected || document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; const t = (now - t0) / 1000;
    if (T < KONIEC) T = Math.min(KONIEC, T + dt);
    const a1 = sm(KT[1] - 0.6, KT[1] + 1.6, T), a2 = sm(KT[2] - 0.3, KT[2] + 2.4, T), a3 = sm(KT[3] - 0.4, KT[3] + 1.2, T);
    const k = KT.reduce((s, x, i) => (T >= x ? i : s), 0);
    kb.forEach((b, i) => { b.classList.toggle('on', i === k); b.classList.toggle('hot', i < k); });
    cap.textContent = texty[k]; cap.style.opacity = String(Math.min(1, (T - KT[k]) * 2));
    for (let j = 0; j < NT; j++) cur[j] += (B[j].p - cur[j]) * Math.min(1, dt * 4);
    const fit = Math.max(9.6, 9.2 / Math.min(1, cam.aspect * 1.05)), ty = cam.aspect < 0.8 ? 0.7 : 0.3;
    if (!userCam && T > KT[2]) { C.autoRotate = false; FRONT.set(0, ty, fit); cam.position.lerp(FRONT, Math.min(1, dt * 1.8)); C.target.lerp(tp.set(0, ty, 0), Math.min(1, dt * 2)); }
    const zf = cam.position.distanceTo(C.target) / 6.8; [mat, matB, matD].forEach((m) => (m.uniforms.px.value = PX * zf));
    // bubliny
    matB.uniforms.bub.value = 1 - a3 * 0.8;
    for (let j = 0; j < NT; j++) {
      const b = B[j], v = cur[j];
      bp.copy(b.h).add(v3.set(Math.sin(t * 0.7 + b.w), Math.cos(t * 0.5 + b.w * 1.3), Math.sin(t * 0.4 + b.w * 0.7)).multiplyScalar(0.18 * (1 - a2) * br));
      const b1 = sm(b.dl, 1, a1 * 1.5), b2 = sm(b.dl * 0.6, 1, a2 * 1.6);
      bp.lerp(b.g, b1); XY(b.a, rOf(v), tp); bp.lerp(tp, b2);
      ap[j * 3] = bp.x; ap[j * 3 + 1] = bp.y; ap[j * 3 + 2] = bp.z;
      tmp.copy(OCOL[b.o]); if (hl >= 0 && b.o !== hl) tmp.lerp(CC.dim, 0.8); if (j === hov) tmp.set(0xffffff); tmp.toArray(ac, j * 3);
      const big = 6 + v * 0.15; as[j] = j === hov ? 13 : big + (4.2 - big) * b2;
    }
    ag.attributes.position.needsUpdate = ag.attributes.color.needsUpdate = ag.attributes.size.needsUpdate = true;
    // výplň lupeňov tečie z bublín
    const fo = sm(KT[2] + 0.6, KT[2] + 2.6, T); mat.uniforms.op.value = fo;
    if (fo > 0 && NT) {
      const sl = SL;
      for (let i = 0; i < N; i++) {
        const j = FJ[i], b = B[j], nb = FA[i] > 0 ? b.R : b.L;
        const rv = nb != null ? cur[j] + (cur[nb] - cur[j]) * Math.abs(FA[i]) : cur[j];
        const rmax = rOf(rv) + br * 0.01 * Math.sin(t * 2 + i), r = Math.sqrt(R0 * R0 + FU[i] * (rmax * rmax - R0 * R0));
        const e = Math.min(1, Math.max(0, fo * 1.3 - (i % 97) / 320)); XY(b.a + FA[i] * sl, r, tp);
        pos[i * 3] = ap[j * 3] + (tp.x - ap[j * 3]) * e; pos[i * 3 + 1] = ap[j * 3 + 1] + (tp.y - ap[j * 3 + 1]) * e; pos[i * 3 + 2] = ap[j * 3 + 2] * (1 - e);
        tmp.copy(OCOL[b.o]).multiplyScalar(0.35 + 0.5 * ((r - R0) / (rmax - R0 + 1e-4))); if (hl >= 0 && b.o !== hl) tmp.lerp(CC.dim, 0.9); tmp.toArray(col, i * 3);
      }
      g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true;
    }
    GR.forEach((x) => (x.m.opacity = (x.p === 50 ? 0.6 : 0.18) * Math.max(a3, fo * 0.5)));
    for (let i = 0; i < DN; i++) { const o = dd[i], a = t * o.s, c = Math.cos(a), s = Math.sin(a); dp[i * 3] = (o.v.x * c - o.v.z * s) * o.r; dp[i * 3 + 1] = o.v.y * o.r + Math.sin(t * 0.5 + i) * 0.05; dp[i * 3 + 2] = (o.v.x * s + o.v.z * c) * o.r; }
    if (DN) dg.attributes.position.needsUpdate = true;
    C.update(); R.render(S, cam);
    const w = root.clientWidth, h = root.clientHeight;
    // štítky oblastí: v 2. kroku pri zhlukoch, na konci okolo kvetu
    const lab = a1 * (1 - a2);
    OBL.forEach((o, oi) => {
      let x: number, y: number;
      if (a3 > 0) { XY(o.a, rOf(100) + 0.38, tp); [x, y] = proj(tp.x, tp.y, 0, w, h); } else { tp.copy(o.c).multiplyScalar(2.45); [x, y] = proj(tp.x, tp.y, tp.z, w, h); }
      o.e.style.left = x + 'px'; o.e.style.top = y + 'px';
      const fin = a3 > 0 ? '1' : '0';
      if (o.e.dataset.fin !== fin) {
        o.e.dataset.fin = fin; o.e.textContent = '';
        if (a3 > 0) { const b = el('b', '', `${o.avg} %`); b.style.color = OHEX[oi]; o.e.append(el('span', '', o.n), b); o.e.className = 'od-st od-fin'; }
        else { o.e.textContent = `${o.n} · ${o.avg} %`; o.e.className = 'od-st'; }
      }
      o.e.style.opacity = String(a3 > 0 ? a3 * (hl >= 0 && hl !== oi ? 0.3 : 1) : lab);
    });
    GR.forEach((x) => { const [a, b] = proj(0, rOf(x.p), 0, w, h); x.e.style.left = a + 'px'; x.e.style.top = b + 'px'; x.e.style.opacity = String(a3 * (x.p === 100 ? 0 : 0.9)); });
  }
  requestAnimationFrame(frame);
  return { zobraz, zvyrazni: (i) => (hl = i), znova, krok, oblasti: () => OBL.map((o, i) => ({ n: o.n, avg: o.avg, farba: OHEX[i] })) };
}
