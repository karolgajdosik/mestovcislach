// Podrobný 3D model pamiatky na výreze skutočného terénu. V prelete sa zdvihne z mesta, zväčší a kamera ho obletí dookola.
// Pôdorysy a počty poschodí sú z OpenStreetMap, zem a tvary striech z leteckej snímky; steny, okná a kameň sú dokreslené.
import * as T from 'three';

type B2 = [number, number]; type B3 = [number, number, number];
type Okna = { r: number[]; k: number; w: number; h: number };
export type Stavba = { n?: string; p: B2[]; h: number; y?: 'plosina' | 'teren'; m?: 'omietka' | 'kamen'; f: string; o?: Okna; s: { t: 'ihlan' | 'valba' | 'zhyby' | 'rovna' | 'kuzel' | 'ziadna'; h?: number; f: string; p?: B2[]; q?: [number, number]; n?: number; k?: 'plech' | 'sindel'; v?: number }[]; str?: number; hod?: boolean; oble?: boolean };
export type Mur = { p: B2[]; h: number; c?: boolean; s?: boolean };
export type Popis = { n: string; p: B2; y: number };
export type Pamiatka3D = { stred: [number, number]; c: B2; R: number; plosina: { p: B2[]; v: number; sk: number }; znizenie?: { z: [number, number, number, number]; x: [number, number, number, number]; o: number }; stavby: Stavba[]; mury: Mur[]; popisy: Popis[]; bez?: B2[][]; vrch: number };

const F = (h: number | string) => new T.Color(h as any), orez = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), hl = (a: number, b: number, x: number) => { const q = orez((x - a) / (b - a)); return q * q * (3 - 2 * q); };
const nah = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const sum2 = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), q = (p: number, w: number) => nah(p * 1.37 + w * 57.31); return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; };
const plo = (r: B2[]) => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return s / 2; };
const vnutri = (r: B2[], x: number, z: number) => { let v = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > z !== r[j][1] > z && x < ((r[j][0] - r[i][0]) * (z - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) v = !v; return v; };
const kHrane = (r: B2[], x: number, z: number) => { let d = 1e9; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [a, b] = r[j], [c, e] = r[i], L = (c - a) ** 2 + (e - b) ** 2 || 1, q = orez(((x - a) * (c - a) + (z - b) * (e - b)) / L); d = Math.min(d, Math.hypot(x - a - q * (c - a), z - b - q * (e - b))); } return d; };
/** posunie obrys von (kladné d) alebo dnu */
function posun(r: B2[], d: number): B2[] {
  const s = plo(r) > 0 ? 1 : -1, n = r.length, nn = r.map((a, i) => { const b = r[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [((b[1] - a[1]) / l) * s, (-(b[0] - a[0]) / l) * s] as B2; });
  return r.map((p, i) => { const a = nn[(i + n - 1) % n], b = nn[i], x = a[0] + b[0], z = a[1] + b[1], k = Math.min(1.6, 2 / Math.max(0.4, x * x + z * z)); return [p[0] + x * d * k, p[1] + z * d * k]; });
}
const TYP = { omietka: 0, kamen: 1, plech: 2, sindel: 3, sklo: 4, hladke: 5, skala: 6 } as const;

export const SUM = `float hq(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float nq(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hq(i),hq(i+vec2(1.,0.)),f.x),mix(hq(i+vec2(0.,1.)),hq(i+1.),f.x),f.y);}
float fq(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*nq(p);p=p*2.03+17.1;a*=.5;}return s/.94;}
vec4 kamene(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;vec2 id=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),o=vec2(hq(i+g),hq(i+g+37.7))*.62+.19,r=g+o-f;float d=max(abs(r.x)*.92,abs(r.y)*1.04)+.16*dot(r,r);if(d<a){b=a;a=d;id=i+g;}else if(d<b)b=d;}return vec4(b-a,hq(id+3.3),hq(id+9.1),a);}
vec4 skalaF(vec3 w){vec2 p=vec2(w.x+w.z*.7,w.y),q=vec2(w.x-w.z,w.y*.8);float a=fq(p*vec2(.12,.34)+fq(q*.1)*2.),b=fq(q*vec2(.5,.9)+a*3.),c=abs(fq(p*vec2(.32,.2)+4.)-.5)*2.;float h=a*.5+b*.35+smoothstep(0.,.16,c)*.3;return vec4(mix(vec3(.17,.165,.145),vec3(.56,.54,.485),h*.9),h);}
/* sklon skaly z troch vzoriek, aby na nej nebolo zrnenie */
vec3 skalaN(vec3 p,float h){float e=.22;return vec3(skalaF(p+vec3(e,0.,0.)).a-h,skalaF(p+vec3(0.,e,0.)).a-h,skalaF(p+vec3(0.,0.,e)).a-h)/e;}
vec3 hrbolB(vec3 p,vec3 n,float h){vec3 x=dFdx(p),y=dFdy(p),a=cross(y,n),b=cross(n,x);float d=dot(x,a);vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b);return normalize(max(abs(d),1e-6)*n-g);}`;

function materialStavby(U: Record<string, { value: any }>) {
  const m = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); m.customProgramCacheKey = () => 'pamiatka';
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { hore: U.hore, dole: U.dole, mier: U.mier });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 dt;attribute float ty;varying vec4 vD;varying float vT;varying vec3 vL;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=dt;vT=ty;vL=position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vD;varying float vT;varying vec3 vL;uniform vec3 hore,dole;uniform float mier;${SUM}\nfloat hrb=0.;float leskS=0.;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      {vec2 q=vD.xy;float w=max(fwidth(q.x),fwidth(q.y))+1e-4;int t=int(vT+.5);vec3 c=diffuseColor.rgb;
      if(t<2){float v=vD.y,H=max(vD.z,.1);float bl=1.-smoothstep(.12,.42,w);vec2 p=vec2(q.x/.74,v/.43)+vec2(nq(q*.7),nq(q*.7+9.))*.5;vec4 k=kamene(p);float sp=1.-smoothstep(.05,.2,k.x);
        vec3 ka=c*(t==1?1.:.86)*mix(vec3(1.),mix(vec3(.95,.97,1.),vec3(1.05,1.,.92),k.z)*(.8+.36*k.y),bl);ka=mix(ka,c*vec3(1.1,1.08,1.02),sp*.45*bl);float hk=min(k.x,.3)*.16;
        float pa=fq(q*.21+vD.w*31.),odp=t==1?1.:smoothstep(.635,.69,pa+.10*smoothstep(3.5,0.,v)+.05*(nq(q*2.1)-.5));
        vec3 om=c*(.93+.13*fq(q*.55+7.))*(.985+.03*nq(q*9.));c=mix(om,ka,odp);hrb=mix(fq(q*3.)*.018,hk,odp)*bl;
        float st=fq(vec2(q.x*.9,v*.07+vD.w*9.));c*=1.-.24*smoothstep(.5,.82,st)*(.35+.65*smoothstep(H-9.,H,v));c*=mix(vec3(.72,.73,.7),vec3(1.),smoothstep(-.5,2.6,v+nq(q*.8)*1.6));c*=1.-.3*smoothstep(H-.9,H-.1,v);}
      else if(t==2){float s=q.x/.62,f=abs(fract(s)-.5)*2.,ls=smoothstep(.74,.95,f),bl=1.-smoothstep(.14,.36,w/.62);float pan=hq(vec2(floor(s),7.));c*=1.+(pan-.5)*.17*bl;c*=.86+.27*fq(vec2(q.x*.5,q.y*.12)+vD.w*17.);c*=1.+(.2*ls-.17*smoothstep(.55,.8,f)*(1.-ls))*bl;hrb=0.;c=mix(c,c*vec3(.74,.62,.5),.5*smoothstep(.66,.84,fq(vec2(q.x*1.7,q.y*.1)+5.+vD.w*3.)));}
      else if(t==3){float r=q.y/.34,f=fract(r),s=q.x/.27+mod(floor(r),2.)*.5,g=fract(s),bl=1.-smoothstep(.07,.2,w);float id=hq(vec2(floor(s),floor(r)));c*=1.+(id-.5)*.34*bl;c*=1.-(.36*smoothstep(.22,0.,f)+.16*smoothstep(.12,0.,min(g,1.-g)))*bl;c*=.86+.27*fq(q*.22+vD.w*17.);hrb=0.;}
      else if(t==6){vec4 r=skalaF(vL);c=r.rgb;hrb=r.a*.5;}
      else if(t==4){leskS=1.;}
      diffuseColor.rgb=c;}`)
      .replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;if(hrb!=0.)normal=hrbolB(-vViewPosition,normal,hrb*mier*2.2);')
      .replace('#include <opaque_fragment>', 'if(leskS>.5){vec3 V=normalize(vViewPosition),r=inverseTransformDirection(reflect(-V,normal),viewMatrix);float f=.10+.75*pow(1.-clamp(dot(V,normal),0.,1.),3.);outgoingLight=mix(outgoingLight,mix(dole,hore,clamp(r.y*1.5+.1,0.,1.)),f);}\n#include <opaque_fragment>');
  };
  return m;
}

export class Model3D {
  readonly G = new T.Group(); readonly U = { hore: { value: F(0x6fa8dc) }, dole: { value: F(0xdfe9f2) }, mier: { value: 1 } };
  readonly x: number; readonly z: number; y0 = 0; readonly R: number;
  private P: number[] = []; private N: number[] = []; private C: number[] = []; private D: number[] = []; private Y: number[] = [];
  private hs = new Float32Array(0); private nh = 0; private kr = 1.6; private yp = 0;
  /** h = výška terénu sveta, x0/z0 = poloha začiatku miestnych súradníc vo svete */
  constructor(readonly d: Pamiatka3D, readonly o0: B2, private h: (x: number, z: number) => number) { this.x = o0[0] + d.c[0]; this.z = o0[1] + d.c[1]; this.R = d.R; this.G.name = 'pamiatka'; }
  /** výška upraveného terénu v miestnych súradniciach (metre od y0) */
  hd(x: number, z: number) { const n = this.nh, a = orez((x - this.d.c[0] + this.R) / this.kr, 0, n - 1.001), b = orez((z - this.d.c[1] + this.R) / this.kr, 0, n - 1.001), i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, H = this.hs; return (H[j * n + i] * (1 - u) + H[j * n + i + 1] * u) * (1 - v) + (H[(j + 1) * n + i] * (1 - u) + H[(j + 1) * n + i + 1] * u) * v; }
  private vyskyTerenu() {
    const { d, R, kr } = this, n = (this.nh = Math.ceil((2 * R) / kr) + 2), p = d.plosina, zn = d.znizenie, w = (x: number, z: number) => this.h(this.o0[0] + x, this.o0[1] + z); this.y0 = w(d.c[0], d.c[1]); this.yp = w(0, -15) - this.y0 + p.v; this.hs = new Float32Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = d.c[0] - R + i * kr, z = d.c[1] - R + j * kr, okraj = hl(R - 4, R - 26, Math.hypot(x - d.c[0], z - d.c[1])); let y = w(x, z) - this.y0; const y1 = y;
      if (zn) y -= zn.o * hl(zn.z[0], zn.z[1], z) * hl(zn.z[3], zn.z[2], z) * hl(zn.x[0], zn.x[1], x) * hl(zn.x[3], zn.x[2], x);
      const e = kHrane(p.p, x, z), vn = vnutri(p.p, x, z), sm = sum2(x * 0.09, z * 0.09), q = vn ? 0 : hl(0, p.sk * (0.45 + 1.1 * sm), e), strm = q * (1 - q) * 4; y = this.yp + (y - this.yp) * q + (sum2(x * 0.32 + 9, z * 0.32) - 0.5) * 3.4 * strm + (sum2(x * 0.11, z * 0.11 + 5) - 0.5) * 5 * strm; this.hs[j * n + i] = y1 + (y - y1) * okraj;
    }
  }
  private bod(p: B3, n: B3, c: T.Color, d: number[], t: number) { this.P.push(...p); this.N.push(...n); this.C.push(c.r, c.g, c.b); this.D.push(...d); this.Y.push(t); }
  private quad(a: B3, b: B3, c: B3, e: B3, n: B3 | [B3, B3], f: T.Color, D: number[][], t: number) { const na = (Array.isArray(n[0]) ? n[0] : n) as B3, nb = (Array.isArray(n[0]) ? n[1] : n) as B3; this.bod(a, na, f, D[0], t); this.bod(b, nb, f, D[1], t); this.bod(c, nb, f, D[2], t); this.bod(a, na, f, D[0], t); this.bod(c, nb, f, D[2], t); this.bod(e, na, f, D[3], t); }
  /** rovinná plocha strechy; vodorovný smer a spád si určí sama */
  private plocha(pts: B3[], f: T.Color, t: number, se: number, dole = false) {
    const a = new T.Vector3(...pts[0]), n = new T.Vector3(); for (let i = 1; i < pts.length - 1; i++) n.add(new T.Vector3(...pts[i]).sub(a).cross(new T.Vector3(...pts[i + 1]).sub(a))); n.normalize(); if (dole ? n.y > 0 : n.y < 0) n.negate();
    const u = new T.Vector3(n.z, 0, -n.x); if (u.lengthSq() < 1e-6) u.set(1, 0, 0); u.normalize(); const v = n.clone().cross(u), nn: B3 = [n.x, n.y, n.z], dt = (p: B3) => [p[0] * u.x + p[1] * u.y + p[2] * u.z + 300, p[0] * v.x + p[1] * v.y + p[2] * v.z + 300, 0, se];
    for (let i = 1; i < pts.length - 1; i++) for (const p of [pts[0], pts[i], pts[i + 1]]) this.bod(p, nn, f, dt(p), t);
  }
  /** hranol: stred, smer pozdĺž steny, smer von */
  private hranol(c: B3, u: B2, v: B2, w: number, h: number, hl2: number, f: T.Color, t: number, se = 0) {
    const [x, y, z] = c, b = (a: number, k: number, g: number): B3 => [x + u[0] * a * w * 0.5 + v[0] * g, y + k * h * 0.5, z + u[1] * a * w * 0.5 + v[1] * g], D = (a: number, k: number) => [[0, 0, 0, se], [a, 0, 0, se], [a, k, 0, se], [0, k, 0, se]];
    this.quad(b(-1, -1, hl2), b(1, -1, hl2), b(1, 1, hl2), b(-1, 1, hl2), [v[0], 0, v[1]], f, D(w, h), t); for (const s of [-1, 1]) { this.quad(b(s, -1, 0), b(s, -1, hl2), b(s, 1, hl2), b(s, 1, 0), [u[0] * s, 0, u[1] * s], f, D(hl2, h), t); this.quad(b(-1, s, 0), b(1, s, 0), b(1, s, hl2), b(-1, s, hl2), [0, s, 0], f, D(w, hl2), t); }
  }
  private okno(x: number, y: number, z: number, u: B2, v: B2, w: number, h: number) {
    const R = F(0xcfc4ae), S = F(0x141b22), b = (a: number, k: number, g: number): B3 => [x + u[0] * a + v[0] * g, y + k, z + u[1] * a + v[1] * g];
    this.quad(b(-w / 2, 0, 0.03), b(w / 2, 0, 0.03), b(w / 2, h, 0.03), b(-w / 2, h, 0.03), [v[0], 0, v[1]], S, [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], TYP.sklo);
    const r = Math.min(0.2, w * 0.2); for (const s of [-1, 1]) this.hranol(b(s * (w / 2 + r / 2), h / 2, 0), u, v, r, h + r * 2, 0.16, R, TYP.hladke); this.hranol(b(0, h + r / 2, 0), u, v, w + r * 2.6, r * 1.2, 0.2, R, TYP.hladke); this.hranol(b(0, -r / 2, 0), u, v, w + r * 3, r, 0.32, R, TYP.hladke);
    if (w > 0.7) { const K = F(0x4a3b2c); this.hranol(b(0, h / 2, 0), u, v, 0.09, h, 0.08, K, TYP.hladke); this.hranol(b(0, h * 0.62, 0), u, v, w, 0.08, 0.08, K, TYP.hladke); }
  }
  private stavba(s: Stavba, i: number, vsetky: Stavba[]) {
    const se = nah(i * 3.7 + 1), kr = s.p, zn = plo(kr) > 0 ? 1 : -1, n = kr.length, vy = kr.map(([x, z]) => this.hd(x, z)), od = s.y === 'plosina' ? this.yp : Math.max(...vy) * 0.6 + Math.min(...vy) * 0.4, y1 = od + s.h, f = F(s.f), t = s.m === 'kamen' ? TYP.kamen : TYP.omietka, von = posun(kr, 3.5), sp = kr.map((p, j) => Math.min(od, this.hd(...p), this.hd(...von[j])) - 1.2);
    const [cx, cz] = kr.reduce((a, p) => [a[0] + p[0] / n, a[1] + p[1] / n], [0, 0]), nor = kr.map((a, j) => { const b = kr[(j + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [((b[1] - a[1]) / l) * zn, (-(b[0] - a[0]) / l) * zn] as B2; }); let u0 = i * 13.1;
    for (let j = 0; j < n; j++) {
      const k = (j + 1) % n, a = kr[j], b = kr[k], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.05) continue; const D = (q: number, y: number) => [u0 + q, y - Math.min(sp[j], sp[k]) - 1, y1 - Math.min(sp[j], sp[k]) - 1, se]; const hn = (q: number): B3 => { const o = s.oble ? [kr[q][0] - cx, kr[q][1] - cz] : nor[j], l = Math.hypot(o[0], o[1]); return [o[0] / l, 0, o[1] / l]; };
      this.quad([a[0], sp[j], a[1]], [b[0], sp[k], b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [hn(j), hn(k)], f, [D(0, sp[j]), D(L, sp[k]), D(L, y1), D(0, y1)], t); u0 += L;
      // rímsa pod strechou
      const u: B2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], v = nor[j]; if (!s.oble && s.s[0]?.t !== 'ziadna') this.hranol([(a[0] + b[0]) / 2, y1 - 0.22, (a[1] + b[1]) / 2], u, v, L + 0.3, 0.44, 0.24, f.clone().multiplyScalar(1.05), TYP.hladke);
      if (!s.o || (s.oble ? L < 0.5 : L < s.o.k * 0.75)) continue; const po = s.oble ? (j % 5 === 2 ? 1 : 0) : Math.max(1, Math.round((L - 0.8) / s.o.k));
      for (let q = 0; q < po; q++) for (const r of s.o.r) { const g = (L * (q + 0.5)) / po, x = a[0] + u[0] * g, z = a[1] + u[1] * g, y = od + r; if (vsetky.some((w) => w !== s && od + w.h > y && (w.y === s.y) && vnutri(w.p, x + v[0] * 0.8, z + v[1] * 0.8)) || y < this.hd(x + v[0], z + v[1]) + 0.6) continue; this.okno(x + v[0] * (s.oble ? -0.02 : 0), y, z + v[1] * (s.oble ? -0.02 : 0), u, v, s.o.w, s.o.h); }
    }
    if (s.hod) for (let j = 0; j < n; j++) { const a = kr[j], b = kr[(j + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: B2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], v = nor[j], x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2, y = y1 - 2.6, r = 1.5, B = (p: number, q: number, g: number): B3 => [x + u[0] * p + v[0] * g, y + q, z + u[1] * p + v[1] * g], nn: B3 = [v[0], 0, v[1]], O = [0, 0, 0, 0]; for (const [R, g, c] of [[r, 0.1, 0x2b2620], [r * 0.9, 0.14, 0xf2ead6]] as const) for (let k = 0; k < 28; k++) { const A = (k / 28) * 6.2832, E = ((k + 1) / 28) * 6.2832; for (const p of [B(0, 0, g), B(Math.cos(A) * R, Math.sin(A) * R, g), B(Math.cos(E) * R, Math.sin(E) * R, g)]) this.bod(p, nn, F(c), O, TYP.hladke); } for (let k = 0; k < 12; k++) { const A = (k / 12) * 6.2832; this.hranol(B(Math.cos(A) * r * 0.76, Math.sin(A) * r * 0.76, 0.14), u, v, 0.12, 0.2, 0.03, F(0x2b2620), TYP.hladke); } for (const [A, l] of [[0.9, 0.55], [-0.6, 0.8]]) { const p = [Math.sin(A) * r * l, Math.cos(A) * r * l], w = 0.07, q = [Math.cos(A) * w, -Math.sin(A) * w]; for (const e of [[-1, 0, 1, 0, 1, 1], [-1, 0, 1, 1, -1, 1]]) for (let k = 0; k < 6; k += 2) this.bod(B(q[0] * e[k] + p[0] * e[k + 1], q[1] * e[k] + p[1] * e[k + 1], 0.19), nn, F(0x1c1712), O, TYP.hladke); } }
    for (const r of s.s) this.strecha(r, r.p ?? kr, y1 + (r.v ?? 0), se);
  }
  private strecha(s: Stavba['s'][number], zaklad: B2[], y: number, se: number) {
    if (s.t === 'ziadna') return; const f = F(s.f), t = s.k === 'sindel' ? TYP.sindel : TYP.plech, h = s.h ?? 3, pr = s.t === 'rovna' ? 0.05 : 0.55, r = posun(zaklad, pr), n = r.length, y0 = y - (s.t === 'rovna' ? 0 : 0.12), bod = (p: B2, v: number): B3 => [p[0], v, p[1]], tm = f.clone().multiplyScalar(0.62);
    const lem = (a: B2, b: B2) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, zn = plo(r) > 0 ? 1 : -1, v: B3 = [((b[1] - a[1]) / L) * zn, 0, (-(b[0] - a[0]) / L) * zn]; this.quad(bod(a, y0 - 0.26), bod(b, y0 - 0.26), bod(b, y0), bod(a, y0), v, tm, [[0, 0, 0, 0], [L, 0, 0, 0], [L, 0, 0, 0], [0, 0, 0, 0]], TYP.hladke); };
    if (s.t !== 'zhyby') r.forEach((p, i) => lem(p, r[(i + 1) % n]));
    if (s.t === 'ihlan' || s.t === 'kuzel') { const c = r.reduce((a, p) => [a[0] + p[0] / n, a[1] + p[1] / n], [0, 0]) as B2; r.forEach((p, i) => this.plocha([bod(p, y0), bod(r[(i + 1) % n], y0), bod(c, y0 + h)], f, t, se)); this.hranol([c[0], y0 + h + 0.35, c[1]], [1, 0], [0, 1], 0.16, 1.5, 0.16, F(0x6b5a34), TYP.hladke); }
    else if (s.t === 'rovna') { const v2 = r.map(([a, b]) => new T.Vector2(a, b)); for (const [a, b, c] of T.ShapeUtils.triangulateShape(v2, [])) this.plocha([bod(r[a], y0), bod(r[b], y0), bod(r[c], y0)], f, t, se); }
    else if (s.t === 'valba') { // štvoruholník a-b, c-d sú odkvapy, hrebeň spája stredy bokov; q = o koľko metrov je hrebeň skrátený (0 = štít)
      const [a, b, c, d] = r, m = (p: B2, q: B2): B2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], A = m(a, d), B = m(b, c), L = Math.hypot(B[0] - A[0], B[1] - A[1]), [q1, q2] = s.q ?? [2, 2], g = (q: number): B2 => [A[0] + ((B[0] - A[0]) * q) / L, A[1] + ((B[1] - A[1]) * q) / L], P1 = g(q1), P2 = g(L - q2), Y = y0 + h; this.plocha([bod(a, y0), bod(b, y0), bod(P2, Y), bod(P1, Y)], f, t, se); this.plocha([bod(c, y0), bod(d, y0), bod(P1, Y), bod(P2, Y)], f, t, se); this.plocha([bod(d, y0), bod(a, y0), bod(P1, Y)], q1 ? f : F(0xd9cfba), q1 ? t : TYP.omietka, se); this.plocha([bod(b, y0), bod(c, y0), bod(P2, Y)], q2 ? f : F(0xd9cfba), q2 ? t : TYP.omietka, se);
      const L2 = Math.hypot(P2[0] - P1[0], P2[1] - P1[1]) || 1, u: B2 = [(P2[0] - P1[0]) / L2, (P2[1] - P1[1]) / L2]; this.hranol([(P1[0] + P2[0]) / 2 + u[1] * 0.12, Y + 0.05, (P1[1] + P2[1]) / 2 - u[0] * 0.12], u, [-u[1], u[0]], L2, 0.2, 0.24, tm, TYP.hladke);
    } else { // zhyby: n úzkych sediel vedľa seba medzi stranami a-b a d-c
      const [a, b, c, d] = r, k = s.n ?? 5, g = (p: B2, q: B2, w: number): B2 => [p[0] + (q[0] - p[0]) * w, p[1] + (q[1] - p[1]) * w]; for (let i = 0; i < k * 2; i++) { const w0 = i / (2 * k), w1 = (i + 1) / (2 * k), Y0 = y0 + (i % 2 ? h : 0), Y1 = y0 + (i % 2 ? 0 : h); this.plocha([bod(g(a, b, w0), Y0), bod(g(a, b, w1), Y1), bod(g(d, c, w1), Y1), bod(g(d, c, w0), Y0)], f, t, se); for (const [p, q] of [[a, b], [d, c]] as const) { const e = g(p, q, w0), z = g(p, q, w1); this.quad(bod(e, y0 - 0.5), bod(z, y0 - 0.5), bod(z, Y1), bod(e, Y0), [0, 0, p === a ? -1 : 1], tm, [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], TYP.hladke); } } lem(b, c); lem(d, a);
    }
  }
  private mur(m: Mur, i: number) {
    const se = nah(i * 7.3 + 2), f = F([0xada595, 0xa29b8d, 0xb5ad9d, 0x9c9588][i % 4]), kop = f.clone().multiplyScalar(1.1), dl = (r: B2[], uz: boolean) => { const o: B2[] = []; r.forEach((a, j) => { const b = r[(j + 1) % r.length]; if (!uz && j === r.length - 1) { o.push(a); return; } const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / 3.5)); for (let k = 0; k < n; k++) o.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); }); return o; };
    const kruh = (r: B2[], uz: boolean) => { // vrch múru ide plynulo po teréne
      const T1 = r.map(([x, z]) => this.hd(x, z)); let V = T1.map((v) => v + m.h); for (let k = 0; k < 3; k++) V = V.map((v, j) => (V[(j + r.length - 1) % r.length] + v * 2 + V[(j + 1) % r.length]) / 4); return { T1, V: V.map((v, j) => (uz ? v : Math.max(v, T1[j] + m.h * 0.7))) }; };
    const bok = (r: B2[], T1: number[], V: number[], uz: boolean, zn: number) => { let u = 0; for (let j = 0; j < r.length - (uz ? 0 : 1); j++) { const k = (j + 1) % r.length, a = r[j], b = r[k], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.02) continue; const v: B3 = [((b[1] - a[1]) / L) * zn, 0, (-(b[0] - a[0]) / L) * zn], ya = T1[j] - 2.5, yb = T1[k] - 2.5; this.quad([a[0], ya, a[1]], [b[0], yb, b[1]], [b[0], V[k], b[1]], [a[0], V[j], a[1]], v, f, [[u, -2, m.h, se], [u + L, -2, m.h, se], [u + L, V[k] - T1[k], m.h, se], [u, V[j] - T1[j], m.h, se]], TYP.kamen); u += L;
      if (m.s && L > 2.2 && j % 2 === 0) { const x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2, y = (V[j] + V[k]) / 2 - 1.9, uu: B2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], vv: B2 = [v[0], v[2]]; this.hranol([x, y, z], uu, vv, 0.34, 0.95, 0.025, F(0x17130f), TYP.hladke); } } };
    if (!m.c) { const r = dl(m.p, true), { T1, V } = kruh(r, true); bok(r, T1, V, true, plo(r) > 0 ? 1 : -1); for (const [a, b, c] of T.ShapeUtils.triangulateShape(r.map(([x, z]) => new T.Vector2(x, z)), [])) for (const q of [a, b, c]) this.bod([r[q][0], V[q], r[q][1]], [0, 1, 0], kop, [r[q][0], r[q][1] + 200, 400, se], TYP.kamen); }
    else { const r = dl(m.p, false), { T1, V } = kruh(r, false), w = 0.45, n = r.map((p, j) => { const a = r[Math.max(0, j - 1)], b = r[Math.min(r.length - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }), A = r.map((p, j) => [p[0] + n[j][0] * w, p[1] + n[j][1] * w] as B2), B = r.map((p, j) => [p[0] - n[j][0] * w, p[1] - n[j][1] * w] as B2); bok(A, T1, V, false, 1); bok(B, T1, V, false, -1); for (let j = 0; j < r.length - 1; j++) this.quad([A[j][0], V[j], A[j][1]], [A[j + 1][0], V[j + 1], A[j + 1][1]], [B[j + 1][0], V[j + 1], B[j + 1][1]], [B[j][0], V[j], B[j][1]], [0, 1, 0], kop, [[j * 3, 200, 400, se], [j * 3 + 3, 200, 400, se], [j * 3 + 3, 201, 400, se], [j * 3, 201, 400, se]], TYP.kamen); }
  }

  /** Postaví model. foto = plátno s leteckou snímkou štvorca so stredom v strede výrezu a polovicou strany `pol` metrov. */
  postav(foto: HTMLCanvasElement, pol: number, presvetli: string, strom: (x: number, z: number) => boolean = () => true, maxStromov = 2600) {
    this.vyskyTerenu(); const { d, R } = this, [cx, cz] = d.c;
    d.stavby.forEach((s, i) => this.stavba(s, i, d.stavby)); d.mury.forEach((m, i) => this.mur(m, i));
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.C, 3)); g.setAttribute('dt', new T.Float32BufferAttribute(this.D, 4)); g.setAttribute('ty', new T.Float32BufferAttribute(this.Y, 1));
    const o = new T.Mesh(g, materialStavby(this.U)); this.G.add(o); this.zem(foto, pol, presvetli); this.stromy(foto, pol, strom, maxStromov);
    this.G.position.set(this.x, this.y0, this.z); this.G.children.forEach((c) => { c.position.x -= cx; c.position.z -= cz; }); this.G.traverse((c) => { c.castShadow = c.receiveShadow = true; c.layers.set(1); c.frustumCulled = false; }); this.P = this.N = this.C = this.D = this.Y = []; void R;
  }
  private zem(foto: HTMLCanvasElement, pol: number, presvetli: string) {
    const { R } = this, [cx, cz] = this.d.c, P: number[] = [], N: number[] = [], V: number[] = [], S: number[] = [], I: number[] = [], kru = 100, seg = 200; const e = 1.2;
    const pr = (x: number, z: number, y: number, n: B3, s: number) => { P.push(x, y, z); N.push(...n); V.push((x - cx) / (2 * pol) + 0.5, 0.5 - (z - cz) / (2 * pol)); S.push(s); };
    for (let i = 0; i <= kru; i++) for (let j = 0; j <= seg; j++) { const r = (R * i) / kru, a = (j / seg) * 6.283185, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r, dx = this.hd(x - e, z) - this.hd(x + e, z), dz = this.hd(x, z - e) - this.hd(x, z + e), l = Math.hypot(dx, 2 * e, dz); pr(x, z, this.hd(x, z), [dx / l, (2 * e) / l, dz / l], 0); }
    for (let i = 0; i < kru; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j, b = a + seg + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
    // rez kopcom: skala pod trávou, dole sa zužuje
    let dno = 1e9; for (let j = 0; j <= seg; j++) dno = Math.min(dno, P[(kru * (seg + 1) + j) * 3 + 1]); const pas = 12, z0 = P.length / 3; for (let k = 0; k <= pas; k++) for (let j = 0; j <= seg; j++) { const a = (j / seg) * 6.283185, q = k / pas, y = P[(kru * (seg + 1) + j) * 3 + 1], r = R * (1 - 0.3 * q ** 1.7) - (k ? 2.6 * nah(j % seg * 1.7 + k * 31) * Math.min(1, q * 3) : 0); pr(cx + Math.cos(a) * r, cz + Math.sin(a) * r, y + (dno - 34 - y) * q, [Math.cos(a) * 0.96, -0.12, Math.sin(a) * 0.96], 1 + q); }
    for (let k = 0; k < pas; k++) for (let j = 0; j < seg; j++) { const a = z0 + k * (seg + 1) + j, b = a + seg + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(V, 2)); g.setAttribute('rez', new T.Float32BufferAttribute(S, 1)); g.setIndex(I);
    const tx = new T.CanvasTexture(foto); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 12; const m = new T.MeshLambertMaterial({ map: tx, side: T.DoubleSide }), U = this.U; m.customProgramCacheKey = () => 'pamiatkaZem';
    m.onBeforeCompile = (sh) => { sh.uniforms.mier = U.mier;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float rez;varying float vR;varying vec3 vL;varying float vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR=rez;vL=position;vS=normal.y;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vR;varying vec3 vL;varying float vS;uniform float mier;${SUM}${presvetli}\nfloat sk=0.;vec3 gS=vec3(0.);`)
        .replace('#include <map_fragment>', `#include <map_fragment>\n{vec3 c=presvetli(diffuseColor.rgb);float lz=dot(c,vec3(.3,.59,.11));c=mix(vec3(1.02,1.06,.62)*lz*1.05,c,smoothstep(.1,.3,lz));c=mix(c,vec3(lz)*vec3(1.05,1.05,.8),.25);c=mix(c,mix(vec3(.30,.31,.17),vec3(.5,.47,.38),nq(vL.xz*.5))*(.7+.5*lz),smoothstep(-.02,.05,c.b-c.r)*smoothstep(.12,.3,lz));c=min(c,vec3(.62,.59,.52));float w=fwidth(vL.x)+fwidth(vL.z),bl=1.-smoothstep(.25,.9,w);float tr=fq(vL.xz*2.7);c*=1.+(tr-.5)*.5*bl*smoothstep(.02,.1,c.g-c.b);c*=.94+.13*nq(vL.xz*.35);c.r=max(c.r,c.g*.96);c.b=min(c.b,c.g*.66);vec4 s=skalaF(vL);
        float st=smoothstep(.76,.56,vS+(fq(vL.xz*.35)-.5)*.55);if(vR>.01){float vr=smoothstep(.0,.05,vR-1.);c=mix(vec3(.2,.15,.1)*(.7+.6*nq(vL.xz*1.3+vL.y)),s.rgb*(1.05-.55*(vR-1.)),vr*step(1.,vR));sk=1.;}else{c=mix(c,s.rgb*.92,st);sk=st;}if(sk>.03)gS=skalaN(vL,s.a)*sk;diffuseColor.rgb=c;}`)
        .replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;{vec3 g=mat3(viewMatrix)*gS;normal=normalize(normal-(g-dot(g,normal)*normal)*.75);}'); };
    this.G.add(new T.Mesh(g, m));
  }
  /** Stromy z listových lupeňov tam, kde ich vidno na snímke. */
  private stromy(foto: HTMLCanvasElement, pol: number, smie: (x: number, z: number) => boolean, max: number) {
    const { R, d } = this, [cx, cz] = d.c, n = 340, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d', { willReadFrequently: true })!; g.imageSmoothingQuality = 'high'; g.drawImage(foto, 0, 0, n, n); const a = g.getImageData(0, 0, n, n).data, k = (2 * pol) / n, J = (i: number, j: number) => { const o = (orez(j, 0, n - 1) * n + orez(i, 0, n - 1)) * 4; return 0.3 * a[o] + 0.59 * a[o + 1] + 0.11 * a[o + 2]; }, A: number[][] = [], prek = [...d.stavby.map((s) => s.p), d.plosina.p], mury = d.mury.map((m) => m.p);
    for (let j = 2; j < n - 2; j++) for (let i = 2; i < n - 2; i++) {
      const q = nah(i * 1.37 + j * 57.31), x = cx - pol + (i + nah(q * 91)) * k, z = cz - pol + (j + nah(q * 37)) * k; if (Math.hypot(x - cx, z - cz) > R - 4) continue; const o = (j * n + i) * 4, r = a[o], G = a[o + 1], b = a[o + 2], y = J(i, j); let v = 0, s = 0; for (let u = -2; u <= 2; u++) for (let w = -2; w <= 2; w++) { const t = J(i + u, j + w); s += t; v += t * t; } s /= 25; v = Math.sqrt(Math.max(0, v / 25 - s * s));
      const zelen = G > r * 1.03 && G > b * 1.0 && s < 88 && (v > 7 || s < 62), tien = s < 54 && b >= r * 0.92; if (!zelen && !tien) continue; if (q > (tien ? 0.3 : 0.1)) continue; if (!smie(x, z) || (d.bez ?? []).some((p) => vnutri(p, x, z)) || prek.some((p) => vnutri(p, x, z) || kHrane(p, x, z) < 4.2) || mury.some((p) => vnutri(p, x, z) || kHrane(p, x, z) < 2.2)) continue; const p = 1 + 0.9 * orez(1 - y / 70); A.push([x, z, tien ? 54 + 14 * nah(q * 9) : r * p * 0.62 + 30, tien ? 72 + 16 * nah(q * 7) : G * p * 0.66 + 30, tien ? 38 : b * p * 0.42 + 16, q]);
    }
    A.sort((u, v) => u[5] - v[5]); const vyb: number[][] = []; for (const t of A) { if (vyb.length >= max) break; if (!vyb.some((s) => Math.hypot(s[0] - t[0], s[1] - t[1]) < 2.7)) vyb.push(t); } if (!vyb.length) return;
    const lc = document.createElement('canvas'); lc.width = lc.height = 128; const L = lc.getContext('2d')!; for (let i = 0; i < 150; i++) { const an = nah(i * 1.3) * 6.28, r = Math.sqrt(nah(i * 2.9)) * 54, s = 150 + nah(i * 5.1) * 105; L.save(); L.translate(64 + Math.cos(an) * r, 64 + Math.sin(an) * r); L.rotate(nah(i * 8.3) * 6.28); L.fillStyle = `rgb(${s},${s},${s})`; L.beginPath(); L.ellipse(0, 0, 7.5, 3.8, 0, 0, 7); L.fill(); L.restore(); }
    const P: number[] = [], N: number[] = [], UV: number[] = [], C: number[] = [], I: number[] = [], lup = 78, v = new T.Vector3(), e1 = new T.Vector3(), e2 = new T.Vector3(); for (let i = 0; i < lup; i++) { const y = 1 - (2 * (i + 0.5)) / lup, f = i * 2.39996, rr = Math.sqrt(1 - y * y), hr = 0.62 + 0.5 * nah(i * 4.7); v.set(Math.cos(f) * rr, y, Math.sin(f) * rr); const p = v.clone().multiply(new T.Vector3((2.7 - v.y * 0.7) * hr, 3.3 * hr, (2.7 - v.y * 0.7) * hr)); p.y += 4.6; e1.set(nah(i * 3) - 0.5, nah(i * 5) - 0.5, nah(i * 7) - 0.5).normalize(); const nn = v.clone().lerp(new T.Vector3(e1.x, e1.y, e1.z), 0.3).normalize(); e1.cross(nn).normalize(); e2.copy(nn).cross(e1); const s = 1.35 + 0.6 * nah(i * 9), z = P.length / 3; for (const [a1, b1] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(p.x + (e1.x * a1 + e2.x * b1) * s, p.y + (e1.y * a1 + e2.y * b1) * s, p.z + (e1.z * a1 + e2.z * b1) * s); const m = v.clone(); m.y += 0.35; m.normalize(); N.push(m.x, m.y, m.z); UV.push((a1 + 1) / 2, (b1 + 1) / 2); const t = (0.42 + 0.6 * orez((p.y - 1.6) / 5.8)) * (0.82 + 0.3 * nah(i * 6.1)); C.push(t, t, t); } I.push(z, z + 1, z + 2, z, z + 2, z + 3); }
    const kg = new T.CylinderGeometry(0.2, 0.34, 4.5, 6).translate(0, 2, 0), kp = kg.getAttribute('position'), kn = kg.getAttribute('normal'), z = P.length / 3; for (let i = 0; i < kp.count; i++) { P.push(kp.getX(i), kp.getY(i), kp.getZ(i)); N.push(kn.getX(i), kn.getY(i), kn.getZ(i)); UV.push(0.5, 0.5); C.push(0.42, 0.33, 0.26); } for (const i of Array.from(kg.index!.array)) I.push(z + i);
    const gg = new T.BufferGeometry(); gg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); gg.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); gg.setAttribute('uv', new T.Float32BufferAttribute(UV, 2)); gg.setAttribute('color', new T.Float32BufferAttribute(C, 3)); gg.setIndex(I);
    const tx = new T.CanvasTexture(lc); tx.colorSpace = T.SRGBColorSpace; const m = new T.MeshLambertMaterial({ map: tx, alphaTest: 0.45, vertexColors: true, side: T.DoubleSide }); m.customProgramCacheKey = () => 'list'; m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); };
    const o = new T.InstancedMesh(gg, m, vyb.length), D = new T.Object3D(), f = new T.Color(); vyb.forEach(([x, z2, r, G, b], i) => { const q = nah(x * 1.37 + z2 * 57.31), s = 0.62 + nah(q * 977) * 0.72; D.position.set(x, this.hd(x, z2) - 0.6, z2); D.rotation.set(0, q * 40, 0); D.scale.set(s, s * (0.9 + nah(q * 71) * 0.45), s); D.updateMatrix(); o.setMatrixAt(i, D.matrix); const j = 1.12 + nah(q * 9) * 0.4; o.setColorAt(i, f.setRGB(Math.min(1, (r * j) / 255), Math.min(1, (G * j) / 255), Math.min(1, (b * j) / 255), T.SRGBColorSpace)); }); this.G.add(o);
  }
  /** q 0 až 1: zdvihnutie nad mesto a zväčšenie */
  nastav(q: number, mier: number, zdvih: number) { const s = 1 + (mier - 1) * q; this.G.scale.setScalar(s); this.G.position.set(this.x, this.y0 + zdvih * q, this.z); this.U.mier.value = s; }
  /** ten istý bod pre ľubovoľné zväčšenie, na dráhu kamery */
  bodPri(p: B2, y: number, q: number, mier: number, zdvih: number): B3 { const s = 1 + (mier - 1) * q; return [this.x + (p[0] - this.d.c[0]) * s, this.y0 + zdvih * q + (this.yp + y) * s, this.z + (p[1] - this.d.c[1]) * s]; }
  /** bod modelu vo svete; y v metroch nad plošinou hradu */
  bodS(p: B2, y: number): B3 { const s = this.G.scale.x; return [this.x + (p[0] - this.d.c[0]) * s, this.G.position.y + (this.yp + y) * s, this.z + (p[1] - this.d.c[1]) * s]; }
}
