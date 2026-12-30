// Plátno pre filmy vo Videozóne: 3D terén Slovenska (public/data/studio-relief.json) a 2 887 obcí ako svetlá alebo stĺpy.
// Každá snímka sa počíta len z času, preto sa film dá posúvať, zastaviť aj nahrať. Terén a svetlá kreslí WebGL2 do skrytého plátna,
// hranice, popisy a texty 2D plátno, ktoré vidí divák. Bez WebGL2 sa mapa nakreslí ploche.
import { geometriaTerenu, vyskaTerenu, X, Z, type Relief } from './teren';

export type Ram = { x: number; y: number; w: number; h: number };
export type Zaber = { x: number; z: number; d: number; naklon: number; azimut: number; sx: number; sy: number };
type Bod3 = [number, number];
const TW = 1024, X0 = X(16.75), X1 = X(22.65), Z0 = Z(49.7), Z1 = Z(47.65), TH = Math.round((TW * (Z1 - Z0)) / (X1 - X0));
/** obrys Slovenska na výpočet záberu celej krajiny */
export const SLOVENSKO: Bod3[] = [[16.83, 48.6], [17.0, 47.95], [18.3, 47.74], [22.57, 49.09], [19.45, 49.61], [21.4, 49.44], [22.15, 48.4]];
export const PISMO = '"Space Grotesk Variable", system-ui, -apple-system, "Segoe UI", sans-serif';
export const CISLA = '"JetBrains Mono Variable", ui-monospace, Menlo, Consolas, monospace';

const VS_TEREN = `#version 300 es
in vec3 p; in vec3 n; in float h; uniform mat4 m; uniform vec4 v; out vec2 uv; out vec3 nn; out float hh; out float yy;
void main(){ uv=vec2((p.x-v.x)*v.z,(p.z-v.y)*v.w); nn=n; hh=h; yy=p.y; gl_Position=m*vec4(p,1.); }`;
const FS_TEREN = `#version 300 es
precision highp float; in vec2 uv; in vec3 nn; in float hh; in float yy; uniform sampler2D ziara; uniform float jas; out vec4 f;
vec3 farba(float h){ vec3 a=vec3(.050,.092,.186), b=vec3(.086,.160,.292), c=vec3(.160,.262,.410), d=vec3(.410,.530,.680), e=vec3(.870,.920,1.);
  return h<250.?mix(a,b,h/250.):h<800.?mix(b,c,(h-250.)/550.):h<1500.?mix(c,d,(h-800.)/700.):mix(d,e,clamp((h-1500.)/900.,0.,1.)); }
void main(){ vec3 n=normalize(nn); float l=clamp(dot(n,normalize(vec3(-.55,.62,-.56))),0.,1.); float hrana=smoothstep(-.10,.0,yy);
  vec3 c=farba(hh)*(.28+1.15*l)*jas; vec3 g=1.-exp(-texture(ziara,uv).rgb*2.1); c+=g*(.22+.62*l); c*=mix(.16,1.,hrana); f=vec4(clamp(c,0.,1.),1.); }`;
// svetlá obcí; hore=1 kreslí svetlo na vrchu stĺpa, mapa=1 žiaru do textúry terénu
const VS_BOD = `#version 300 es
in vec3 p; in vec4 c; in vec3 s; uniform mat4 m; uniform float k; uniform float hore; uniform float mapa; uniform vec4 v; out vec4 cc;
void main(){ cc=c; if(mapa>.5){ vec2 u=vec2((p.x-v.x)*v.z,(p.z-v.y)*v.w); gl_Position=vec4(u*2.-1.,0.,1.); gl_PointSize=s.z; return; }
  gl_Position=m*vec4(p.x,p.y+s.y*hore,p.z,1.); float r=mix(s.x,s.y>0.?max(3.,s.x*.9):0.,hore); gl_PointSize=max(1.2,r*k)*3.; if(c.a<.004||r<=0.) gl_Position=vec4(2.,2.,2.,1.); }`;
const FS_BOD = `#version 300 es
precision highp float; in vec4 cc; uniform float mapa; out vec4 f;
void main(){ float q=length(gl_PointCoord-.5)*2.; if(mapa>.5){ float a=pow(max(0.,1.-q),2.2)*cc.a; f=vec4(cc.rgb*a*.15,0.); return; }
  float r=q*1.5; float jadro=1.-smoothstep(.36,.50,r), halo=exp(-r*r*2.6)*max(0.,1.-q); float a=min(1.,(jadro+halo*.55))*cc.a; vec3 c=mix(cc.rgb,vec3(1.),jadro*.28); f=vec4(c*a,a*.92); }`;
const VS_STLP = `#version 300 es
in vec2 q; in vec3 p; in vec4 c; in vec3 s; uniform mat4 m; uniform vec2 okno; uniform float k; out vec4 cc; out vec2 qq;
void main(){ cc=c; qq=q; vec4 a=m*vec4(p.x,p.y+s.y*q.y,p.z,1.); a.x+=q.x*k/okno.x*a.w*2.; gl_Position=a; if(s.y<=.0005||c.a<.004) gl_Position=vec4(2.,2.,2.,1.); }`;
const FS_STLP = `#version 300 es
precision highp float; in vec4 cc; in vec2 qq; out vec4 f;
void main(){ float o=1.-pow(abs(qq.x)*2.,3.); float a=mix(.10,.95,pow(qq.y,1.3))*o*cc.a; vec3 c=mix(cc.rgb*.75,mix(cc.rgb,vec3(1.),.25),qq.y); f=vec4(c*a,a*.85); }`;

let _relief: Promise<Relief> | null = null;
const nacitajRelief = () => (_relief ??= fetch('/data/studio-relief.json').then((r) => { if (!r.ok) throw new Error('relief'); return r.json(); }).catch((e) => { _relief = null; throw e; }));

export const orez = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** plynulý nábeh od a po b */
export const nabeh = (t: number, a: number, b: number) => { const q = orez((t - a) / (b - a)); return q * q * (3 - 2 * q); };
export const von = (x: number) => 1 - (1 - orez(x)) ** 3;
export type Farba = [number, number, number];
export const mix = (a: Farba, b: Farba, q: number): Farba => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, a[2] + (b[2] - a[2]) * q];
export const css = (f: Farba, a = 1) => `rgba(${f.map((x) => Math.round(orez(x) * 255)).join(',')},${a})`;

export class Platno {
  readonly c: HTMLCanvasElement; readonly g: CanvasRenderingContext2D;
  W = 1600; H = 900;
  /** jednotka veľkosti písma a okrajov (1 = 900 px vysoké plátno na šírku) */
  U = 1; vysoke = false;
  /** farba [r, g, b, a] a [veľkosť, výška stĺpa, žiara] každej obce, pred každou snímkou ich naplní film */
  readonly farba: Float32Array; readonly tvar: Float32Array;
  jas = 1;
  private gc: HTMLCanvasElement; private gl: WebGL2RenderingContext | null = null; private p: any = {};
  private m = new Float32Array(16); private poz: Float32Array; private vyska: (lo: number, la: number) => number;
  private zabery = new Map<string, Zaber>();

  static async vytvor(c: HTMLCanvasElement, obce: Bod3[]) {
    const [r] = await Promise.all([nacitajRelief(), document.fonts?.load(`700 40px ${PISMO}`), document.fonts?.load(`700 40px ${CISLA}`)]);
    return new Platno(c, r, obce);
  }
  private constructor(c: HTMLCanvasElement, private r: Relief, readonly obce: Bod3[]) {
    this.c = c; this.g = c.getContext('2d')!;
    this.vyska = vyskaTerenu(r);
    const n = obce.length;
    this.farba = new Float32Array(n * 4); this.tvar = new Float32Array(n * 3); this.poz = new Float32Array(n * 3);
    obce.forEach(([lo, la], i) => this.poz.set([X(lo), this.vyska(lo, la) + 0.004, Z(la)], 3 * i));
    this.gc = document.createElement('canvas');
    try { this.gl = this.gc.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: true }); if (this.gl) this.priprav(); } catch { this.gl = null; }
    this.gc.addEventListener('webglcontextlost', () => { this.gl = null; });
    this.rozmer(c.width || 1600, c.height || 900);
  }
  get maGL() { return !!this.gl; }

  /** uvoľní grafickú kartu, keď plátno už netreba (nahrávanie) */
  zrus() { this.gl?.getExtension('WEBGL_lose_context')?.loseContext(); this.gl = null; }

  /** podiel rozlíšenia 3D mapy, na slabšej grafike menší; text ostáva ostrý */
  kvalita = 1;
  rozmer(w: number, h: number) {
    this.W = w; this.H = h; this.vysoke = h > w; this.U = this.vysoke ? w / 900 : h / 900;
    this.c.width = w; this.c.height = h; this.gc.width = Math.round(w * this.kvalita); this.gc.height = Math.round(h * this.kvalita); this.zabery.clear();
  }

  private priprav() {
    const gl = this.gl!, n = this.obce.length, G = geometriaTerenu(this.r);
    const program = (vs: string, fs: string) => {
      const p = gl.createProgram()!;
      for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) { const x = gl.createShader(t)!; gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x) ?? 'shader'); gl.attachShader(p, x); }
      gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('program');
      return p;
    };
    const zasobnik = (d: Float32Array, dyn = false) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); return b; };
    const atr = (p: WebGLProgram, m: string, b: WebGLBuffer | null, k: number, del = 0) => { const l = gl.getAttribLocation(p, m); if (l < 0) return; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, k, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(l, del); };
    const pt = program(VS_TEREN, FS_TEREN), vt = gl.createVertexArray(); gl.bindVertexArray(vt);
    atr(pt, 'p', zasobnik(G.P), 3); atr(pt, 'n', zasobnik(G.N), 3); atr(pt, 'h', zasobnik(G.H), 1);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, G.I, gl.STATIC_DRAW);
    const bp = zasobnik(this.poz), bc = zasobnik(this.farba, true), bs = zasobnik(this.tvar, true);
    const pb = program(VS_BOD, FS_BOD), vb = gl.createVertexArray(); gl.bindVertexArray(vb); atr(pb, 'p', bp, 3); atr(pb, 'c', bc, 4); atr(pb, 's', bs, 3);
    const ps = program(VS_STLP, FS_STLP), vs = gl.createVertexArray(); gl.bindVertexArray(vs); atr(ps, 'q', zasobnik(new Float32Array([-0.5, 0, 0.5, 0, -0.5, 1, 0.5, 1])), 2); atr(ps, 'p', bp, 3, 1); atr(ps, 'c', bc, 4, 1); atr(ps, 's', bs, 3, 1);
    gl.bindVertexArray(null);
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, TW, TH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    const u = (p: WebGLProgram, ...m: string[]) => Object.fromEntries(m.map((x) => [x, gl.getUniformLocation(p, x)]));
    this.p = { pt, vt, pocet: G.I.length, pb, vb, ps, vs, bc, bs, tex, fb, n, ut: u(pt, 'm', 'v', 'jas'), ub: u(pb, 'm', 'v', 'k', 'hore', 'mapa'), us: u(ps, 'm', 'okno', 'k') };
  }

  // ---------- kamera ----------
  private matica(k: Zaber) {
    const F = 1 / Math.tan(0.3), a = this.W / this.H, c = Math.cos(k.naklon), s = Math.sin(k.naklon), ca = Math.cos(k.azimut), sa = Math.sin(k.azimut), n = 0.05, f = 60;
    const R = [ca, 0, -sa], O = [-s * sa, c, -s * ca], B = [c * sa, s, c * ca]; // vpravo, hore, dozadu
    const E = [k.x + k.d * B[0], k.d * B[1], k.z + k.d * B[2]], dot = (v: number[]) => v[0] * E[0] + v[1] * E[1] + v[2] * E[2];
    const A = (f + n) / (n - f), Q = (2 * f * n) / (n - f), m = this.m;
    for (let i = 0; i < 4; i++) {
      const x = i < 3 ? R[i] : -dot(R), y = i < 3 ? O[i] : -dot(O), z = i < 3 ? B[i] : -dot(B), w = i < 3 ? 0 : 1;
      m[4 * i] = (F / a) * x - k.sx * z; m[4 * i + 1] = F * y - k.sy * z; m[4 * i + 2] = A * z + Q * w; m[4 * i + 3] = -z;
    }
  }
  private bod(x: number, y: number, z: number): Bod3 { const m = this.m, w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [((m[0] * x + m[4] * y + m[8] * z + m[12]) / w / 2 + 0.5) * this.W, (0.5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w / 2) * this.H]; }
  /** Záber, v ktorom sa všetky body [lo, la] zmestia do rámu. */
  zaber(body: Bod3[], r: Ram, naklon: number, azimut = 0, min = 0.55): Zaber {
    if (!this.gl) { naklon = Math.PI / 2 - 0.001; azimut = 0; }
    const kluc = [r.x, r.y, r.w, r.h, naklon, azimut, min, body.length, ...body[0], ...body[body.length - 1]].join();
    const hotovy = this.zabery.get(kluc); if (hotovy) return hotovy;
    const xs = body.map((b) => X(b[0])), zs = body.map((b) => Z(b[1])), ys = body.map((b) => this.vyska(b[0], b[1]));
    const k: Zaber = { x: (Math.min(...xs) + Math.max(...xs)) / 2, z: (Math.min(...zs) + Math.max(...zs)) / 2, d: 3, naklon, azimut, sx: ((r.x + r.w / 2) / this.W) * 2 - 1, sy: 1 - ((r.y + r.h / 2) / this.H) * 2 };
    const vojde = (d: number) => { k.d = d; this.matica(k); return xs.every((x, i) => { const [a, b] = this.bod(x, ys[i], zs[i]); return Math.abs(a - r.x - r.w / 2) <= r.w / 2 && Math.abs(b - r.y - r.h / 2) <= r.h / 2; }); };
    let a = min, b = 30;
    if (vojde(a)) k.d = a; else { for (let i = 0; i < 22; i++) { const s = (a + b) / 2; if (vojde(s)) b = s; else a = s; } k.d = b; }
    this.zabery.set(kluc, k);
    return k;
  }
  medzi(a: Zaber, b: Zaber, q: number): Zaber {
    const o = {} as Zaber; for (const k of ['x', 'z', 'naklon', 'azimut', 'sx', 'sy'] as const) o[k] = a[k] + (b[k] - a[k]) * q;
    o.d = Math.exp(Math.log(a.d) + (Math.log(b.d) - Math.log(a.d)) * q); return o;
  }
  /** obrazovka: poloha obce (h = výška nad terénom) */
  kde(i: number, h = this.tvar[3 * i + 1]): Bod3 { return this.bod(this.poz[3 * i], this.poz[3 * i + 1] + h, this.poz[3 * i + 2]); }

  // ---------- kreslenie ----------
  pozadie() {
    const { g, W, H } = this;
    g.globalAlpha = 1; g.fillStyle = '#060a15'; g.fillRect(0, 0, W, H);
    const r = g.createRadialGradient(W * 0.62, H * 0.46, 0, W * 0.62, H * 0.46, Math.max(W, H) * 0.72);
    r.addColorStop(0, '#142a56'); r.addColorStop(0.45, '#0b1531'); r.addColorStop(1, '#060a15'); g.fillStyle = r; g.fillRect(0, 0, W, H);
  }
  /** stmavenie vľavo, aby sa text čítal aj nad mapou */
  zavoj(a: number) { const { g, W, H } = this; g.save(); g.scale(1, (H * 0.62) / (W * 0.52)); const l = g.createRadialGradient(0, 0, 0, 0, 0, W * 0.52); l.addColorStop(0, `rgba(6,10,21,${0.85 * a})`); l.addColorStop(0.55, `rgba(6,10,21,${0.62 * a})`); l.addColorStop(1, 'rgba(6,10,21,0)'); g.fillStyle = l; g.fillRect(0, 0, W * 0.52, W * 0.52); g.restore(); }
  /** Nakreslí mapu podľa polí farba a tvar. */
  mapa(k: Zaber, alfa = 1) {
    if (!this.gl) k = { ...k, naklon: Math.PI / 2 - 0.001, azimut: 0 };
    this.matica(k);
    const { g, gl, p: P } = this, mierka = Math.min(2.6, Math.max(0.7, 1.55 * this.U * Math.pow(6 / k.d, 0.55)));
    g.globalAlpha = alfa;
    if (gl) {
      gl.bindBuffer(gl.ARRAY_BUFFER, P.bc); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.farba); gl.bindBuffer(gl.ARRAY_BUFFER, P.bs); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.tvar);
      const v = [X0, Z0, 1 / (X1 - X0), 1 / (Z1 - Z0)] as const;
      gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND);
      gl.bindFramebuffer(gl.FRAMEBUFFER, P.fb); gl.viewport(0, 0, TW, TH); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.blendFunc(gl.ONE, gl.ONE);
      gl.useProgram(P.pb); gl.bindVertexArray(P.vb); gl.uniform4f(P.ub.v, ...v); gl.uniform1f(P.ub.mapa, 1); gl.uniform1f(P.ub.hore, 0); gl.drawArrays(gl.POINTS, 0, P.n);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.gc.width, this.gc.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
      gl.useProgram(P.pt); gl.bindVertexArray(P.vt); gl.bindTexture(gl.TEXTURE_2D, P.tex); gl.uniformMatrix4fv(P.ut.m, false, this.m); gl.uniform4f(P.ut.v, ...v); gl.uniform1f(P.ut.jas, 1.18 * this.jas); gl.drawElements(gl.TRIANGLES, P.pocet, gl.UNSIGNED_INT, 0);
      gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(P.pb); gl.bindVertexArray(P.vb); gl.uniformMatrix4fv(P.ub.m, false, this.m); gl.uniform1f(P.ub.k, mierka * this.kvalita); gl.uniform1f(P.ub.mapa, 0); gl.uniform1f(P.ub.hore, 0); gl.drawArrays(gl.POINTS, 0, P.n);
      gl.useProgram(P.ps); gl.bindVertexArray(P.vs); gl.uniformMatrix4fv(P.us.m, false, this.m); gl.uniform2f(P.us.okno, this.W, this.H); gl.uniform1f(P.us.k, Math.max(2.2, 3 * mierka)); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, P.n);
      gl.useProgram(P.pb); gl.bindVertexArray(P.vb); gl.uniform1f(P.ub.hore, 1); gl.drawArrays(gl.POINTS, 0, P.n); gl.bindVertexArray(null);
      g.drawImage(this.gc, 0, 0, this.W, this.H); this.hranice();
    } else {
      this.cesta(this.r.hranica); g.fillStyle = '#12213d'; g.fill(); this.hranice();
      for (let i = 0; i < this.obce.length; i++) { const a = this.farba[4 * i + 3]; if (a < 0.01) continue; const [x, y] = this.kde(i, 0); g.fillStyle = css([this.farba[4 * i], this.farba[4 * i + 1], this.farba[4 * i + 2]], a); g.beginPath(); g.arc(x, y, Math.max(1, (this.tvar[3 * i] * mierka) / 2 + this.tvar[3 * i + 1] * 18), 0, 7); g.fill(); }
    }
    g.globalAlpha = 1;
  }
  private cesta(a: number[]) { const g = this.g, plocha = !this.gl; g.beginPath(); let ide = false; // body za kamerou sa vynechajú, inak by čiary preťali obraz
    for (let i = 0; i < a.length; i += 2) { const px = X(a[i]), py = plocha ? 0 : this.vyska(a[i], a[i + 1]) + 0.003, pz = Z(a[i + 1]); if (!plocha && this.m[3] * px + this.m[7] * py + this.m[11] * pz + this.m[15] < 0.25) { ide = false; continue; } const [x, y] = this.bod(px, py, pz); if (ide) g.lineTo(x, y); else g.moveTo(x, y); ide = true; } }
  private hranice() {
    const g = this.g; g.lineJoin = 'round';
    g.strokeStyle = 'rgba(170,200,245,.22)'; g.lineWidth = 1.2 * this.U; for (const a of this.r.kraje) { this.cesta(a); g.stroke(); }
    g.strokeStyle = 'rgba(190,214,255,.7)'; g.lineWidth = 1.6 * this.U; this.cesta(this.r.hranica); g.stroke();
  }
  /** zvýrazní hranicu kraja alebo okresu (podľa poslednej kamery) */
  uzemie(typ: 'kraj' | 'okres', nazov: string, alfa: number) {
    const i = (typ === 'kraj' ? this.r.krajeN : this.r.okresyN).indexOf(nazov); if (i < 0) return;
    const g = this.g; this.cesta((typ === 'kraj' ? this.r.kraje : this.r.okresy)[i]);
    g.globalAlpha = alfa; g.fillStyle = 'rgba(56,217,245,.07)'; g.fill(); g.strokeStyle = '#5fe3fa'; g.lineWidth = 3 * this.U; g.shadowColor = '#38d9f5'; g.shadowBlur = 18 * this.U; g.stroke(); g.shadowBlur = 0; g.globalAlpha = 1;
  }

  // ---------- písmo ----------
  font(px: number, vaha = 600, pismo = PISMO) { this.g.font = `${vaha} ${px}px ${pismo}`; }
  /** Text v jednom riadku; keď sa nezmestí do šírky, zmenší sa. Vráti šírku. */
  text(t: string, x: number, y: number, px: number, o: { vaha?: number; farba?: string; kam?: CanvasTextAlign; sirka?: number; pismo?: string } = {}): number {
    const g = this.g; let v = px;
    // jednotka za číslom (%, m, dní) ide menším obyčajným písmom, v číselnom pôsobí ako ďalšie číslo
    const jedn = o.pismo && /^([+−\d][\d.,\s\u00a0\u202f]*?)[ \u00a0](\D+)$/.exec(t);
    if (jedn && o.kam !== 'center') {
      const pu = px * 0.52, m = px * 0.16, u = { vaha: o.vaha, farba: o.farba, kam: o.kam };
      if (o.kam === 'right') { const w = this.text(jedn[2], x, y, pu, u); return w + m + this.text(jedn[1], x - w - m, y, px, o); }
      const w = this.text(jedn[1], x, y, px, { ...o, sirka: o.sirka && o.sirka * 0.8 }); return w + m + this.text(jedn[2], x + w + m, y, pu, u);
    }
    this.font(v, o.vaha ?? 600, o.pismo);
    // medzera medzi tisíckami je v číselnom písme priširoká, preto sa časti kreslia zvlášť
    const casti = o.pismo ? t.split(/([\u00a0\u202f,])/) : [t], cislo = !!o.pismo, vaha = o.vaha ?? 600;
    // čiarka v číselnom písme zaberá celé miesto číslice, preto je z obyčajného
    const kus = (c: string, kresli?: number) => { if (cislo && /^[\u00a0\u202f]$/.test(c)) return v * 0.26; if (cislo && c === ',') this.font(v * 0.86, vaha); const w = g.measureText(c).width; if (kresli != null) g.fillText(c, kresli, y); if (cislo && c === ',') this.font(v, vaha, o.pismo); return w; };
    const sirka = () => casti.reduce((a, c) => a + kus(c), 0);
    if (o.sirka) while (v > 10 && sirka() > o.sirka) { v *= 0.96; this.font(v, vaha, o.pismo); }
    g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = o.farba ?? '#eef3fb'; const w = sirka(); let k = o.kam === 'right' ? x - w : o.kam === 'center' ? x - w / 2 : x;
    for (const c of casti) k += kus(c, k); return w;
  }
  /** Zalomí text do riadkov podľa šírky. */
  riadky(t: string, px: number, sirka: number, vaha = 600): string[] {
    this.font(px, vaha); const out: string[] = []; let r = '';
    for (const s of t.replace(/ ([ksvzouaiKSVZOUAI]) /g, ' $1\u00a0').split(' ')) { const n = r ? `${r} ${s}` : s; if (r && this.g.measureText(n).width > sirka) { out.push(r); r = s; } else r = n; }
    if (r) out.push(r); return out;
  }
  odsek(t: string, x: number, y: number, px: number, o: { vaha?: number; farba?: string; sirka: number; kam?: CanvasTextAlign; vyska?: number }) {
    const r = this.riadky(t, px, o.sirka, o.vaha); r.forEach((s, i) => this.text(s, x, y + i * px * (o.vyska ?? 1.12), px, { vaha: o.vaha, farba: o.farba, kam: o.kam })); return r.length * px * (o.vyska ?? 1.12);
  }
  /** Popis pri obciach, ktoré sa neprekrývajú; prvé majú prednosť. */
  popisy(zoz: { i: number; n: string; sub?: string; a: number; f: Farba }[], zakaz: Ram[] = []) {
    const g = this.g, U = this.U, body = zoz.filter((z) => z.a >= 0.02).map((z) => this.kde(z.i)), obs: Ram[] = [...zakaz, ...body.map(([x, y]) => ({ x: x - 5 * U, y: y - 5 * U, w: 10 * U, h: 10 * U }))], hotove: { z: (typeof zoz)[number]; r: Ram; p1: number; p2: number }[] = [];
    for (const z of zoz) {
      if (z.a < 0.02) continue;
      const [x, y] = this.kde(z.i), p1 = 25 * U, p2 = 29 * U;
      this.font(p1, 600); const w1 = g.measureText(z.n).width; this.font(p2, 700); const w = Math.max(w1, z.sub ? g.measureText(z.sub).width : 0) + 32 * U, h = (z.sub ? 76 : 46) * U, m = 16 * U;
      const miesta: Bod3[] = [[x - w / 2, y - h - m], [x + m, y - h - m / 2], [x - w - m, y - h - m / 2], [x + m, y - h / 2], [x - w - m, y - h / 2], [x - w / 2, y - 1.7 * h - m], [x + m, y - 1.7 * h], [x - w - m, y - 1.7 * h], [x + m, y + m], [x - w - m, y + m], [x - w / 2, y + m * 1.4]];
      const r = miesta.map(([a, b]) => ({ x: orez(a, 12 * U, this.W - w - 12 * U), y: b, w, h })).find((q) => q.y > 8 * U && q.y + h < this.H - 8 * U && !obs.some((o) => q.x < o.x + o.w + 6 * U && q.x + w + 6 * U > o.x && q.y < o.y + o.h + 6 * U && q.y + h + 6 * U > o.y));
      if (!r) continue; obs.push(r); hotove.push({ z, r, p1, p2 });
      g.globalAlpha = z.a; g.strokeStyle = css(z.f, 0.9); g.lineWidth = 2 * U; g.beginPath(); g.moveTo(x, y); g.lineTo(orez(x, r.x + 12 * U, r.x + w - 12 * U), y < r.y ? r.y : y > r.y + h ? r.y + h : orez(y, r.y, r.y + h)); g.stroke();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 4.5 * U, 0, 7); g.fill(); g.globalAlpha = 1;
    }
    for (const { z, r, p1, p2 } of hotove) {
      const { w, h } = r; g.globalAlpha = z.a;
      g.fillStyle = 'rgba(8,14,30,.86)'; g.beginPath(); g.roundRect(r.x, r.y, w, h, 13 * U); g.fill(); g.strokeStyle = css(z.f, 0.55); g.lineWidth = 1.5 * U; g.stroke();
      this.text(z.n, r.x + 16 * U, r.y + 32 * U, p1, { vaha: 600, farba: '#dfe9fb' }); if (z.sub) this.text(z.sub, r.x + 16 * U, r.y + 63 * U, p2, { vaha: 700, farba: css(mix(z.f, [1, 1, 1], 0.25)) });
      g.globalAlpha = 1;
    }
  }
}
