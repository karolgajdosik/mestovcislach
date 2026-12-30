// Nočná mapa Slovenska pre kvízy: skutočný terén (public/data/studio-relief.json) a 2 887 obcí ako svetlá. Obce sa
// rozsvecujú za správne odpovede a rozsvietené mestá svietia aj na okolitý terén.
// Terén a svetlá kreslí WebGL2, hranice, stĺpy a popisy plátno nad ním. Bez WebGL2 zostane plochá mapa s rovnakým ovládaním.
import type { Bod } from './../lib/kviz-typy';

const KX = Math.cos((48.7 * Math.PI) / 180), VYS = 0.000085; // výška terénu je zveličená
const X = (lo: number) => (lo - 19.7) * KX, Z = (la: number) => 48.7 - la;
const LO0 = 16.8, LO1 = 22.6, LA0 = 47.7, LA1 = 49.65; // výrez textúry so žiarou
const TW = 1024, TH = Math.round((TW * (LA1 - LA0)) / ((LO1 - LO0) * KX));
type Relief = { w: number; h: number; lo: number; la: number; dlo: number; dla: number; v: string; okraj: number[]; hranica: number[]; kraje: number[][]; okresy: number[][] };
export type Obce = { n: number; lo: Float32Array; la: Float32Array; ob: Float32Array; mesta: Map<number, [string, string]> };
export type Ram = { x: number; y: number; w: number; h: number };
type Kamera = { x: number; z: number; d: number; sx: number; sy: number };
type Stlp = { b: Bod; x: number; z: number; y0: number; druh: 'dobre' | 'zle' | 'ine'; popis: string; rast: number };

let _data: Promise<[Relief, Obce]> | null = null;
export const nacitajMapu = () => { if (!_data) { _data = nacitaj(); _data.catch(() => (_data = null)); } return _data; };
const nacitaj = () => Promise.all(['/data/studio-relief.json', '/data/kviz-obce.json'].map((u) => fetch(u).then((r) => { if (!r.ok) throw new Error(u); return r.json(); }))).then(([r, o]) => {
  const n = o.b.length / 3, lo = new Float32Array(n), la = new Float32Array(n), ob = new Float32Array(n);
  for (let i = 0; i < n; i++) { lo[i] = o.b[3 * i] / 1e4; la[i] = o.b[3 * i + 1] / 1e4; ob[i] = o.b[3 * i + 2]; }
  return [r, { n, lo, la, ob, mesta: new Map(Object.entries(o.m).map(([k, v]) => [Number(k), v as [string, string]])) }] as [Relief, Obce];
});

export const vzdialenost = (a: [number, number], b: [number, number]) => { // [lo, la] v km
  const r = Math.PI / 180, x = Math.sin(((b[1] - a[1]) * r) / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(((b[0] - a[0]) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
};
export const zMasky = (m?: string) => { const v: number[] = []; if (m) { const s = atob(m); for (let i = 0; i < s.length; i++) { const b = s.charCodeAt(i); for (let k = 0; k < 8; k++) if (b & (1 << k)) v.push(i * 8 + k); } } return v; };

const VS_T = `#version 300 es
in vec3 p; in vec3 n; in float h; uniform mat4 m; uniform vec4 v; out vec2 uv; out vec3 nn; out float hh; out float yy;
void main(){ uv=vec2((p.x-v.x)*v.z,(p.z-v.y)*v.w); nn=n; hh=h; yy=p.y; gl_Position=m*vec4(p,1.); }`;
const FS_T = `#version 300 es
precision highp float; in vec2 uv; in vec3 nn; in float hh; in float yy; uniform sampler2D ziara; uniform float sila; uniform float jas; out vec4 f;
vec3 farba(float h){ vec3 a=vec3(.055,.098,.196), b=vec3(.090,.165,.300), c=vec3(.165,.270,.420), d=vec3(.420,.540,.690), e=vec3(.870,.920,1.);
  return h<250.?mix(a,b,h/250.):h<800.?mix(b,c,(h-250.)/550.):h<1500.?mix(c,d,(h-800.)/700.):mix(d,e,clamp((h-1500.)/900.,0.,1.)); }
void main(){ vec3 n=normalize(nn); float l=clamp(dot(n,normalize(vec3(-.55,.62,-.56))),0.,1.); float hrana=smoothstep(-.10,.0,yy);
  vec3 c=farba(hh)*(.30+1.15*l)*jas; vec3 g=texture(ziara,uv).rgb; c+=g*(.45+.75*l)*sila; c*=mix(.18,1.,hrana);
  f=vec4(clamp(c,0.,1.),1.); }`;
const VS_B = `#version 300 es
in vec3 p; in float r; in float s; in float d; uniform mat4 m; uniform float k; uniform float tlm; out float ss; out float dd; out float vel;
void main(){ gl_Position=m*vec4(p,1.); ss=s; dd=d; float zv=step(.5,d); float x=mix(mix(r*.62,r,s),r*1.25,zv); vel=max(1.5,x*k); gl_PointSize=vel*3.; }`;
const FS_B = `#version 300 es
precision highp float; in float ss; in float dd; in float vel; uniform float tlm; out vec4 f;
void main(){ float q=length(gl_PointCoord-.5)*3.; float jadro=1.-smoothstep(.36,.50,q), halo=exp(-q*q*2.6);
  vec3 studena=vec3(.42,.56,.78), tepla=vec3(1.,.80,.46), zlta=vec3(1.,.74,.24), modra=vec3(.36,.72,1.);
  float zv=step(.5,dd); vec3 c=mix(mix(studena,tepla,ss),mix(zlta,modra,step(1.5,dd)),zv);
  float a=mix(mix(.50*jadro,jadro+halo*.55,ss)*mix(1.,.22,tlm*(1.-zv)),jadro+halo*.7,zv);
  f=vec4(c*a,a); }`;

export class NocnaMapa {
  readonly el: HTMLElement;
  ram: () => Ram = () => ({ x: 0, y: 0, w: this.w, h: this.h });
  /** ťuknutie do mapy (zemepisná poloha) */
  tuk: ((p: [number, number]) => void) | null = null;
  /** pohyb kurzora nad mapou, pre rozcestník kvízov */
  nad: ((p: [number, number] | null) => void) | null = null;
  svieti: Uint8Array;
  private r: Relief; private o: Obce;
  private gc: HTMLCanvasElement; private c: HTMLCanvasElement; private g: CanvasRenderingContext2D;
  private gl: WebGL2RenderingContext | null = null;
  private w = 0; private h = 0; private dpr = 1;
  private kam: Kamera = { x: 0, z: 0, d: 5, sx: 0, sy: 0 }; private ciel: Kamera = { ...this.kam }; private od: Kamera = { ...this.kam }; private t0 = 0; private trv = 0;
  private naklon = 0.98; // uhol pohľadu zhora (radiány)
  private m = new Float32Array(16);
  private vyska: (lo: number, la: number) => number;
  private stav: Float32Array; private druh: Float32Array; private cakaju: [number, number][] = []; private tlm = 0; private tlmC = 0;
  private ziara: HTMLCanvasElement; private zg: CanvasRenderingContext2D; private zmena = true; private svetlo: HTMLCanvasElement;
  private stlpy: Stlp[] = []; private rastOd = 0;
  private spoj: { a: [number, number]; b: [number, number] | null; t: number } | null = null;
  private kriz: [number, number] | null = null;
  private bezi = false; private pokoj = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private prog: any = {};
  private zaberBody: [number, number][] | null = null; private zaberMin = 0;

  static async vytvor(el: HTMLElement) { const [r, o] = await nacitajMapu(); await (document as any).fonts?.ready; return new NocnaMapa(el, r, o); }
  get obce() { return this.o; }

  private constructor(el: HTMLElement, r: Relief, o: Obce) {
    this.el = el; this.r = r; this.o = o;
    this.svieti = new Uint8Array(o.n); this.stav = new Float32Array(o.n); this.druh = new Float32Array(o.n);
    const v = new Uint16Array(Uint8Array.from(atob(r.v), (c) => c.charCodeAt(0)).buffer);
    this.vyska = (lo, la) => {
      const x = (lo - r.lo) / r.dlo, y = (r.la - la) / r.dla, i = Math.max(0, Math.min(r.w - 2, Math.floor(x))), j = Math.max(0, Math.min(r.h - 2, Math.floor(y)));
      const q = [v[j * r.w + i], v[j * r.w + i + 1], v[(j + 1) * r.w + i], v[(j + 1) * r.w + i + 1]].filter((a) => a < 65535);
      return q.length ? (q.reduce((a, b) => a + b, 0) / q.length) * VYS : 0.02;
    };
    this.gc = document.createElement('canvas'); this.c = document.createElement('canvas');
    this.gc.className = 'nm-teren'; this.c.className = 'nm-popisy'; el.append(this.gc, this.c);
    this.g = this.c.getContext('2d')!;
    this.ziara = Object.assign(document.createElement('canvas'), { width: TW, height: TH }); this.zg = this.ziara.getContext('2d')!;
    this.zg.fillStyle = '#000'; this.zg.fillRect(0, 0, TW, TH); this.zg.globalCompositeOperation = 'lighter';
    this.svetlo = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
    const sg = this.svetlo.getContext('2d')!, gr = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,190,96,1)'); gr.addColorStop(0.25, 'rgba(255,150,54,.45)'); gr.addColorStop(0.6, 'rgba(214,92,30,.12)'); gr.addColorStop(1, 'rgba(160,60,20,0)');
    sg.fillStyle = gr; sg.fillRect(0, 0, 64, 64);
    try { this.gl = this.gc.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' }); if (this.gl) this.priprav(v); } catch { this.gl = null; }
    if (!this.gl) { this.naklon = Math.PI / 2 - 0.001; this.gc.remove(); }
    this.gc.addEventListener('webglcontextlost', () => { this.gl = null; this.gc.remove(); this.naklon = Math.PI / 2 - 0.001; this.prekresli(); });
    new ResizeObserver(() => this.rozmer()).observe(el);
    this.rozmer();
    const kde = (e: PointerEvent) => { const b = this.c.getBoundingClientRect(); return this.zObrazu(e.clientX - b.left, e.clientY - b.top); };
    this.c.addEventListener('click', (e) => { const p = kde(e as PointerEvent); if (p && this.tuk) this.tuk(p); });
    this.c.addEventListener('pointermove', (e) => { if (this.nad) this.nad(kde(e)); });
    this.c.addEventListener('pointerleave', () => this.nad?.(null));
  }

  // ---------- WebGL ----------
  private priprav(v: Uint16Array) {
    const gl = this.gl!, r = this.r, n = r.w * r.h, id = new Int32Array(n).fill(-1), P: number[] = [], H: number[] = [], kraj = new Map<number, [number, number]>();
    for (let q = 0; q < r.okraj.length; q += 3) kraj.set(r.okraj[q], [r.okraj[q + 1], r.okraj[q + 2]]);
    for (let i = 0; i < n; i++) { if (v[i] === 65535) continue; const k = kraj.get(i); id[i] = P.length / 3; P.push(X(k ? k[0] : r.lo + (i % r.w) * r.dlo), v[i] * VYS, Z(k ? k[1] : r.la - Math.floor(i / r.w) * r.dla)); H.push(v[i]); }
    const I: number[] = [];
    for (let j = 0; j < r.h - 1; j++) for (let i = 0; i < r.w - 1; i++) { const a = id[j * r.w + i], b = id[j * r.w + i + 1], d = id[(j + 1) * r.w + i], e = id[(j + 1) * r.w + i + 1]; if (a >= 0 && b >= 0 && d >= 0) I.push(a, d, b); if (b >= 0 && d >= 0 && e >= 0) I.push(b, d, e); }
    const N = new Float32Array(P.length);
    for (let i = 0; i < I.length; i += 3) {
      const [a, b, c] = [I[i] * 3, I[i + 1] * 3, I[i + 2] * 3], ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], wx = P[c] - P[a], wy = P[c + 1] - P[a + 1], wz = P[c + 2] - P[a + 2];
      const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
      for (const q of [a, b, c]) { N[q] += nx; N[q + 1] += ny; N[q + 2] += nz; }
    }
    // bočná stena, aby krajina vyzerala ako doska v priestore
    const hr = r.hranica, S = P.length / 3, NS: number[] = [];
    for (let i = 0; i < hr.length; i += 2) { const y = this.vyska(hr[i], hr[i + 1]); P.push(X(hr[i]), y, Z(hr[i + 1]), X(hr[i]), -0.13, Z(hr[i + 1])); H.push(120, 0); NS.push(0, 0.35, 0.9, 0, 0.35, 0.9); }
    let plocha = 0; for (let i = 0; i + 3 < hr.length; i += 2) plocha += hr[i] * hr[i + 3] - hr[i + 2] * hr[i + 1]; // smer obiehania hranice, aby stenu bolo vidno len zvonka
    for (let i = 0; i < hr.length / 2 - 1; i++) { const a = S + 2 * i; if (plocha > 0) I.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); else I.push(a, a + 2, a + 1, a + 2, a + 3, a + 1); }
    const NN = new Float32Array(P.length); NN.set(N.subarray(0, S * 3)); NN.set(NS, S * 3);
    const program = (vs: string, fs: string) => { const p = gl.createProgram()!; for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) { const x = gl.createShader(t)!; gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x) ?? 'shader'); gl.attachShader(p, x); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('program'); return p; };
    const atr = (p: WebGLProgram, m: string, d: Float32Array, k: number, dyn = false) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); const l = gl.getAttribLocation(p, m); if (l >= 0) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, k, gl.FLOAT, false, 0, 0); } return b; };
    const pt = program(VS_T, FS_T), va = gl.createVertexArray(); gl.bindVertexArray(va);
    atr(pt, 'p', new Float32Array(P), 3); atr(pt, 'n', NN, 3); atr(pt, 'h', new Float32Array(H), 1);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(I), gl.STATIC_DRAW);
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    const pb = program(VS_B, FS_B), vb = gl.createVertexArray(); gl.bindVertexArray(vb);
    const o = this.o, Q = new Float32Array(o.n * 3), R = new Float32Array(o.n);
    for (let i = 0; i < o.n; i++) { Q[3 * i] = X(o.lo[i]); Q[3 * i + 1] = this.vyska(o.lo[i], o.la[i]) + 0.004; Q[3 * i + 2] = Z(o.la[i]); R[i] = o.lo[i] ? this.velkost(i) : 0; }
    atr(pb, 'p', Q, 3); atr(pb, 'r', R, 1); const bs = atr(pb, 's', this.stav, 1, true), bd = atr(pb, 'd', this.druh, 1, true);
    gl.bindVertexArray(null);
    const u = (p: WebGLProgram, m: string) => gl.getUniformLocation(p, m);
    this.prog = { pt, va, pocet: I.length, tex, pb, vb, bs, bd, tm: u(pt, 'm'), tv: u(pt, 'v'), ts: u(pt, 'sila'), tj: u(pt, 'jas'), bm: u(pb, 'm'), bk: u(pb, 'k'), bt: u(pb, 'tlm') };
  }
  private velkost(i: number) { return Math.min(8.5, Math.max(1.5, 1.5 + 1.75 * Math.log10(Math.max(1, this.o.ob[i] / 350)))); }

  // ---------- kamera ----------
  private rozmer() {
    const w = this.el.clientWidth, h = this.el.clientHeight; if (!w || !h) return;
    this.dpr = Math.min(devicePixelRatio || 1, 2); this.w = w; this.h = h;
    for (const c of [this.gc, this.c]) { c.width = Math.round(w * this.dpr); c.height = Math.round(h * this.dpr); }
    if (this.zaberBody) this.zaber(this.zaberBody, 0, this.zaberMin); else this.cele(0);
  }
  private matica(k: Kamera) {
    // pohľad na bod (x, 0, z) zo vzdialenosti d, sklon naklon; sx, sy posúvajú stred obrazu do voľného miesta (−1 až 1)
    const f = 1 / Math.tan(0.3), a = this.w / this.h, c = Math.cos(this.naklon), s = Math.sin(this.naklon), n = 0.05, fr = 40;
    // súradnice kamery: vpravo = x, hore = (0, c, -s), dozadu = (0, s, c)
    const ey = k.d * s, ez = k.z + k.d * c, A = (fr + n) / (n - fr), B = (2 * fr * n) / (n - fr), m = this.m;
    const V = [1, 0, 0, 0, c, s, 0, -s, c], tx = -k.x, ty = -(c * ey - s * ez), tz = -(s * ey + c * ez);
    const st = (vx: number, vy: number, vz: number, vw: number, o: number) => { m[o] = (f / a) * vx - k.sx * vz; m[o + 1] = f * vy - k.sy * vz; m[o + 2] = A * vz + B * vw; m[o + 3] = -vz; };
    st(V[0], V[1], V[2], 0, 0); st(V[3], V[4], V[5], 0, 4); st(V[6], V[7], V[8], 0, 8); st(tx, ty, tz, 1, 12);
    return m;
  }
  /** bod v priestore → pixely */
  private px(x: number, y: number, z: number): [number, number] { const m = this.m, w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [((m[0] * x + m[4] * y + m[8] * z + m[12]) / w / 2 + 0.5) * this.w, (0.5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w / 2) * this.h]; }
  private zObrazu(px: number, py: number): [number, number] | null {
    this.matica(this.kam);
    // priesečník s rovinou y = 0,03 hľadaný Newtonovou metódou (projekcia je hladká)
    let x = this.kam.x, z = this.kam.z; const y = 0.03, e = 1e-3;
    for (let i = 0; i < 12; i++) {
      const [a, b] = this.px(x, y, z), [ax, bx] = this.px(x + e, y, z), [az, bz] = this.px(x, y, z + e);
      const j = ((ax - a) * (bz - b) - (az - a) * (bx - b)) / (e * e); if (!isFinite(j) || Math.abs(j) < 1e-9) return null;
      const dx = px - a, dy = py - b; x += (dx * (bz - b) - dy * (az - a)) / e / j; z += (dy * (ax - a) - dx * (bx - b)) / e / j;
    }
    const lo = x / KX + 19.7, la = 48.7 - z;
    return lo > 16.3 && lo < 23.1 && la > 47.3 && la < 50 ? [lo, la] : null;
  }
  /** Nastaví záber tak, aby sa všetky body [lo, la] zmestili do voľného miesta. */
  zaber(body: [number, number][], ms = 1300, min = 1.1) {
    this.zaberBody = body; this.zaberMin = min;
    const r = this.ram(), xs = body.map((b) => X(b[0])), zs = body.map((b) => Z(b[1]));
    const k: Kamera = { x: (Math.min(...xs) + Math.max(...xs)) / 2, z: (Math.min(...zs) + Math.max(...zs)) / 2, d: 3, sx: ((r.x + r.w / 2) / this.w) * 2 - 1, sy: 1 - ((r.y + r.h / 2) / this.h) * 2 };
    const vojde = (d: number) => { k.d = d; this.matica(k); return xs.every((x, i) => { const [a, b] = this.px(x, 0, zs[i]); return Math.abs(a - r.x - r.w / 2) <= r.w / 2 && Math.abs(b - r.y - r.h / 2) <= r.h / 2; }); };
    let a = min, b = 30; if (!vojde(a)) { for (let i = 0; i < 22; i++) { const s = (a + b) / 2; if (vojde(s)) b = s; else a = s; } k.d = b; }
    this.matica(this.kam);
    this.od = { ...this.kam }; this.ciel = { ...k }; this.trv = this.pokoj ? 0 : ms; this.t0 = performance.now();
    if (!this.trv) this.kam = { ...k };
    this.spust();
  }
  cele(ms = 1300) { this.zaber([[16.83, 48.6], [17.0, 47.95], [18.3, 47.74], [22.57, 49.09], [19.45, 49.61], [21.4, 49.44], [22.15, 48.4]], ms, 1); }

  // ---------- obsah ----------
  /** Rozsvieti ďalších `kolko` tmavých obcí najbližších k miestu; vráti, koľko ich pribudlo. */
  rozsviet(kolko: number, od: [number, number]) {
    const o = this.o, k = Math.cos((od[1] * Math.PI) / 180), r: [number, number][] = [];
    for (let i = 0; i < o.n; i++) if (!this.svieti[i] && o.lo[i]) r.push([i, ((o.lo[i] - od[0]) * k) ** 2 + (o.la[i] - od[1]) ** 2]);
    r.sort((a, b) => a[1] - b[1]);
    const v = r.slice(0, kolko), t = performance.now();
    v.forEach(([i], q) => { this.svieti[i] = 1; this.cakaju.push([i, this.pokoj ? 0 : t + 150 + (1100 * q) / v.length]); });
    this.spust(); return v.length;
  }
  /** všetko zhasne (nová hra) alebo sa rozsvieti naraz (rozcestník) */
  nastav(svieti: (i: number) => boolean) {
    this.cakaju = []; this.zg.globalCompositeOperation = 'source-over'; this.zg.fillStyle = '#000'; this.zg.fillRect(0, 0, TW, TH); this.zg.globalCompositeOperation = 'lighter';
    for (let i = 0; i < this.o.n; i++) { this.svieti[i] = svieti(i) ? 1 : 0; this.stav[i] = this.svieti[i]; if (this.svieti[i]) this.ziar(i); }
    this.zmena = true; this.spust();
  }
  private ziar(i: number) { const o = this.o, x = ((o.lo[i] - LO0) / (LO1 - LO0)) * TW, y = ((LA1 - o.la[i]) / (LA1 - LA0)) * TH, s = 7 + 9 * Math.log10(Math.max(1.2, o.ob[i] / 180)); this.zg.globalAlpha = Math.min(0.75, 0.16 + 0.12 * Math.log10(Math.max(1, o.ob[i] / 150))); this.zg.drawImage(this.svetlo, x - s, y - s, 2 * s, 2 * s); this.zg.globalAlpha = 1; this.zmena = true; }
  /** zvýrazní dve skupiny obcí a ostatné stlmí; bez parametrov zvýraznenie zruší */
  zvyrazni(a: number[] = [], b: number[] = []) { this.druh.fill(0); for (const i of b) this.druh[i] = 2; for (const i of a) this.druh[i] = 1; this.tlmC = a.length || b.length ? 1 : 0; this.zmena = true; this.spust(); }
  body(b: Bod[] = [], druh: (b: Bod) => Stlp['druh'] = () => 'ine', popis: (b: Bod) => string = (x) => x.t ?? '') {
    this.stlpy = b.filter((x) => x.i >= 0).map((x) => ({ b: x, x: X(this.o.lo[x.i]), z: Z(this.o.la[x.i]), y0: this.vyska(this.o.lo[x.i], this.o.la[x.i]), druh: druh(x), popis: popis(x), rast: 0 }));
    this.rastOd = performance.now() + (this.pokoj ? -5000 : 250); this.spust();
  }
  /** tip hráča a správne miesto (spojí ich oblúk) */
  oblukom(a: [number, number] | null, b: [number, number] | null = null) { this.spoj = a ? { a, b, t: performance.now() } : null; this.spust(); }
  kurzor(p: [number, number] | null) { this.kriz = p; this.spust(); }
  poloha(i: number): [number, number] { return [this.o.lo[i], this.o.la[i]]; }

  // ---------- kreslenie ----------
  private spust() { if (!this.bezi) { this.bezi = true; requestAnimationFrame((t) => this.krok(t)); } }
  private krok(t: number) {
    let dalej = false;
    if (this.trv) { const q = Math.min(1, (t - this.t0) / this.trv), e = q < 0.5 ? 4 * q ** 3 : 1 - (-2 * q + 2) ** 3 / 2; for (const k of ['x', 'z', 'd', 'sx', 'sy'] as const) this.kam[k] = this.od[k] + (this.ciel[k] - this.od[k]) * Math.max(0, e); if (q < 1) dalej = true; else this.trv = 0; }
    if (this.cakaju.length) { this.cakaju = this.cakaju.filter(([i, kedy]) => { if (t < kedy) return true; if (!this.stav[i]) this.ziar(i); this.stav[i] = Math.min(1, this.stav[i] + 0.12); this.zmena = true; return this.stav[i] < 1; }); dalej = true; }
    if (Math.abs(this.tlm - this.tlmC) > 0.01) { this.tlm += (this.tlmC - this.tlm) * (this.pokoj ? 1 : 0.14); dalej = true; } else this.tlm = this.tlmC;
    for (const s of this.stlpy) { const q = Math.min(1, Math.max(0, (t - this.rastOd) / 800)); s.rast = 1 - (1 - q) ** 3; if (q < 1) dalej = true; }
    if (this.spoj && t - this.spoj.t < 900 && !this.pokoj) dalej = true;
    this.prekresli(t);
    if (dalej && this.el.isConnected) requestAnimationFrame((x) => this.krok(x)); else this.bezi = false;
  }
  prekresli(t = performance.now()) {
    if (!this.w) return;
    const m = this.matica(this.kam), gl = this.gl, P = this.prog;
    if (gl) {
      gl.viewport(0, 0, this.gc.width, this.gc.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.disable(gl.BLEND);
      gl.useProgram(P.pt); gl.bindVertexArray(P.va); gl.bindTexture(gl.TEXTURE_2D, P.tex);
      if (this.zmena) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.ziara); gl.bindBuffer(gl.ARRAY_BUFFER, P.bs); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.stav); gl.bindBuffer(gl.ARRAY_BUFFER, P.bd); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.druh); this.zmena = false; }
      gl.uniformMatrix4fv(P.tm, false, m); gl.uniform4f(P.tv, X(LO0), Z(LA1), 1 / (X(LO1) - X(LO0)), 1 / (LA1 - LA0)); gl.uniform1f(P.ts, 1 - 0.8 * this.tlm); gl.uniform1f(P.tj, 1.25 - 0.25 * this.tlm);
      gl.drawElements(gl.TRIANGLES, P.pocet, gl.UNSIGNED_INT, 0);
      gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(P.pb); gl.bindVertexArray(P.vb); gl.uniformMatrix4fv(P.bm, false, m); gl.uniform1f(P.bk, this.dpr * this.mierka()); gl.uniform1f(P.bt, this.tlm);
      gl.drawArrays(gl.POINTS, 0, this.o.n); gl.bindVertexArray(null);
    }
    this.popisy(t, !gl);
  }
  /** svetlá pri priblížení rastú len mierne */
  private mierka() { return Math.min(2.2, Math.max(0.62, Math.sqrt(this.w / 900) * Math.pow(6 / this.kam.d, 0.6))); }
  private popisy(t: number, plocha: boolean) {
    const g = this.g, d = this.dpr; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, this.w, this.h);
    const cesta = (a: number[]) => { g.beginPath(); for (let i = 0; i < a.length; i += 2) { const [x, y] = this.px(X(a[i]), plocha ? 0 : this.vyska(a[i], a[i + 1]) + 0.003, Z(a[i + 1])); if (i) g.lineTo(x, y); else g.moveTo(x, y); } };
    if (plocha) { cesta(this.r.hranica); g.fillStyle = '#13233f'; g.fill(); }
    if (this.tuk) { g.strokeStyle = 'rgba(160,190,235,.16)'; g.lineWidth = 0.8; for (const a of this.r.okresy) { cesta(a); g.stroke(); } }
    g.strokeStyle = 'rgba(170,200,245,.26)'; g.lineWidth = 1; for (const a of this.r.kraje) { cesta(a); g.stroke(); }
    g.strokeStyle = 'rgba(190,214,255,.75)'; g.lineWidth = 1.2; cesta(this.r.hranica); g.stroke();
    if (plocha) { const o = this.o, k = this.mierka(); for (let i = 0; i < o.n; i++) { if (!o.lo[i]) continue; const z = this.druh[i], [x, y] = this.px(X(o.lo[i]), 0, Z(o.la[i])); g.globalAlpha = z || !this.tlmC ? 1 : 0.25; g.fillStyle = z === 2 ? '#5cb8ff' : z === 1 ? '#ffbd3d' : this.stav[i] ? '#ffcc75' : '#5f7da8'; g.beginPath(); g.arc(x, y, (this.velkost(i) * k) / 2, 0, 7); g.fill(); } g.globalAlpha = 1; }
    if (this.spoj) {
      const { a, b, t: od } = this.spoj, q = this.pokoj ? 1 : Math.min(1, (t - od) / 800), A = this.px(X(a[0]), this.vyska(a[0], a[1]), Z(a[1]));
      if (b) {
        const B = this.px(X(b[0]), this.vyska(b[0], b[1]), Z(b[1])), dl = Math.hypot(B[0] - A[0], B[1] - A[1]), S = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - dl * 0.32];
        g.strokeStyle = '#ffd58a'; g.lineWidth = 2; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(A[0], A[1]);
        for (let i = 1; i <= 30; i++) { const u = (i / 30) * q; g.lineTo((1 - u) ** 2 * A[0] + 2 * u * (1 - u) * S[0] + u * u * B[0], (1 - u) ** 2 * A[1] + 2 * u * (1 - u) * S[1] + u * u * B[1]); } g.stroke(); g.setLineDash([]);
      }
      g.fillStyle = '#ffffff'; g.strokeStyle = '#070b16'; g.lineWidth = 2; g.beginPath(); g.arc(A[0], A[1], 6, 0, 7); g.fill(); g.stroke();
    }
    if (this.kriz) { const [x, y] = this.px(X(this.kriz[0]), this.vyska(this.kriz[0], this.kriz[1]), Z(this.kriz[1])); g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 11, 0, 7); g.moveTo(x - 18, y); g.lineTo(x - 6, y); g.moveTo(x + 6, y); g.lineTo(x + 18, y); g.moveTo(x, y - 18); g.lineTo(x, y - 6); g.moveTo(x, y + 6); g.lineTo(x, y + 18); g.stroke(); }
    this.kresliStlpy();
  }
  private kresliStlpy() {
    const g = this.g, F = { dobre: ['#7df0b2', '#0c2a20'], zle: ['#ff8a94', '#3a1019'], ine: ['#c4d6f2', '#0e1629'] } as const, rez = Math.min(0.42, this.kam.d * 0.075), maly = this.w < 600;
    const S = this.stlpy.slice().sort((a, b) => a.z - b.z), obs: Ram[] = [];
    const vrch = new Map<Stlp, [number, number]>();
    for (const s of S) {
      const v = (s.b.v != null ? 0.12 + 0.88 * Math.max(0, s.b.v) : 0.3) * rez * s.rast, A = this.px(s.x, s.y0, s.z), B = this.px(s.x, s.y0 + v, s.z), f = F[s.druh][0], w = maly ? 4 : 6;
      const gr = g.createLinearGradient(0, B[1], 0, A[1] + 1); gr.addColorStop(0, f); gr.addColorStop(1, `${f}22`);
      g.fillStyle = `${f}30`; g.beginPath(); g.ellipse(A[0], A[1], w * 2.4, w * 1.5, 0, 0, 7); g.fill();
      g.fillStyle = gr; g.beginPath(); g.roundRect(A[0] - w / 2, B[1], w, Math.max(1, A[1] - B[1]), w / 2); g.fill(); vrch.set(s, B);
    }
    // popisy: najprv správna odpoveď a tip hráča, ostatné len keď je na ne miesto
    for (const s of this.stlpy.slice().sort((a, b) => 'dzi'.indexOf(a.druh[0]) - 'dzi'.indexOf(b.druh[0]))) {
      if (s.rast < 0.35) continue;
      const [x, y] = vrch.get(s)!, dl = s.druh === 'dobre'; g.font = `600 ${maly ? 12 : 14}px "Space Grotesk Variable", system-ui, sans-serif`;
      const sirkaN = g.measureText(s.b.n).width; g.font = `700 ${maly ? 13 : 16}px "Space Grotesk Variable", system-ui, sans-serif`; const sirkaP = s.popis ? g.measureText(s.popis).width : 0;
      const w = Math.max(sirkaN, sirkaP) + 20, h = s.popis ? (maly ? 38 : 45) : (maly ? 24 : 29);
      const miesta: [number, number][] = [[x - w / 2, y - h - 7], [x + 10, y - h / 2], [x - w - 10, y - h / 2], [x - w / 2, y - 2 * h - 12], [x + 10, y - h - 14], [x - w - 10, y - h - 14], [x + 10, y + 8], [x - w - 10, y + 8]];
      const M = miesta.map(([a, b]) => ({ x: Math.max(4, Math.min(this.w - w - 4, a)), y: Math.max(4, b), w, h })).find((r) => !obs.some((o) => r.x < o.x + o.w + 4 && r.x + r.w + 4 > o.x && r.y < o.y + o.h + 4 && r.y + r.h + 4 > o.y) && r.y + r.h < this.h) ?? (dl ? { x: Math.max(4, Math.min(this.w - w - 4, x - w / 2)), y: Math.max(4, y - h - 7), w, h } : null);
      if (!M) continue; obs.push(M);
      g.globalAlpha = Math.min(1, (s.rast - 0.35) * 2.5); g.fillStyle = dl ? F.dobre[0] : `${F[s.druh][1]}ee`; g.beginPath(); g.roundRect(M.x, M.y, w, h, 9); g.fill();
      if (!dl) { g.strokeStyle = `${F[s.druh][0]}66`; g.lineWidth = 1; g.stroke(); }
      g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = dl ? '#062015' : s.druh === 'zle' ? '#ffd4d8' : '#dfe9fb';
      g.font = `600 ${maly ? 12 : 14}px "Space Grotesk Variable", system-ui, sans-serif`; g.fillText(s.b.n, M.x + 10, M.y + (s.popis ? h * 0.31 : h * 0.53));
      if (s.popis) { g.font = `700 ${maly ? 13 : 16}px "Space Grotesk Variable", system-ui, sans-serif`; g.fillText(s.popis, M.x + 10, M.y + h * 0.7); }
      g.globalAlpha = 1;
    }
  }
  /** Snímka celej mapy v dnešnom stave (obrázok na zdieľanie). */
  snimka(w: number, h: number): HTMLCanvasElement {
    const z = { w: this.w, h: this.h, dpr: this.dpr, kam: { ...this.kam }, ciel: { ...this.ciel }, trv: this.trv, ram: this.ram, st: this.stlpy, sp: this.spoj, tl: this.tlm, zb: this.zaberBody, zm: this.zaberMin, pokoj: this.pokoj };
    const vel = (a: number, b: number) => { for (const c of [this.gc, this.c]) { c.width = a; c.height = b; } };
    this.w = w; this.h = h; this.dpr = 1; this.ram = () => ({ x: 30, y: 20, w: w - 60, h: h - 60 }); this.stlpy = []; this.spoj = null; this.tlm = 0; this.pokoj = true; vel(w, h); this.cele(0); this.prekresli();
    const out = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = out.getContext('2d')!; if (this.gl) x.drawImage(this.gc, 0, 0); x.drawImage(this.c, 0, 0);
    Object.assign(this, { w: z.w, h: z.h, dpr: z.dpr, kam: z.kam, ciel: z.ciel, trv: z.trv, ram: z.ram, stlpy: z.st, spoj: z.sp, tlm: z.tl, zaberBody: z.zb, zaberMin: z.zm, pokoj: z.pokoj }); vel(Math.round(z.w * z.dpr), Math.round(z.h * z.dpr)); this.prekresli();
    return out;
  }
}
