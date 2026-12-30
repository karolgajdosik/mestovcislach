// Kreslenie 3D preletu: Three.js scéna z krajina.ts, žiara, jemné rozostrenie okrajov (dojem zmenšeného sveta) a kamera, ktorá je funkciou času.
import * as T from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Krajina, KVALITA, type Miesto, type Zdroje } from './krajina';

/** kreslí len zvolenú vrstvu scény (0 mesto, 1 zdvihnutá pamiatka) */
class Vrstva extends RenderPass { maska = 1; render(...a: Parameters<RenderPass['render']>) { const m = this.camera.layers.mask; this.camera.layers.mask = this.maska; super.render(...a); this.camera.layers.mask = m; } }
const UTLM = {
  uniforms: { tDiffuse: { value: null }, r: { value: new T.Vector2() }, q: { value: 0 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'varying vec2 vUv;uniform sampler2D tDiffuse;uniform vec2 r;uniform float q;vec4 cisto(vec2 u){vec4 s=texture2D(tDiffuse,u);return s.r>=0.&&s.g>=0.&&s.b>=0.&&s.r+s.g+s.b<1e4?min(s,vec4(8.)):vec4(.25,.28,.3,1.);}void main(){if(q<.001){gl_FragColor=cisto(vUv);return;}vec4 c=vec4(0.);for(int i=0;i<21;i++){float g=float(i)*2.39996,d=sqrt(float(i)/21.)*q*6.5;c+=cisto(vUv+vec2(cos(g),sin(g))*d*r);}c/=21.;float l=dot(c.rgb,vec3(.3,.59,.11));c.rgb=mix(c.rgb,mix(vec3(l),c.rgb,.78)*vec3(.47,.53,.64),q);gl_FragColor=vec4(c.rgb,1.);}',
};
export type Kamera = { x: number; z: number; y?: number; vzd: number; vyska: number; uhol: number };
const MINI = {
  uniforms: { tDiffuse: { value: null }, r: { value: new T.Vector2() }, sila: { value: 1 }, noc: { value: 0 } },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec2 vUv;uniform sampler2D tDiffuse;uniform vec2 r;uniform float sila,noc;
  void main(){float a=abs(vUv.y-.46);float b=smoothstep(.27,.6,a)*sila;vec4 c=vec4(0.);if(b<.02){c=texture2D(tDiffuse,vUv);}else{float s=0.;for(int i=0;i<13;i++){float g=float(i)*2.39996;float q=sqrt(float(i)/13.);vec2 o=vec2(cos(g),sin(g))*q*b*4.5;c+=texture2D(tDiffuse,vUv+o*r);s+=1.;}c/=s;}
  float l=dot(c.rgb,vec3(.299,.587,.114));c.rgb=max(vec3(0.),mix(vec3(l),c.rgb,1.06+.1*noc));vec2 v=vUv-.5;c.rgb*=1.-dot(v,v)*.42;gl_FragColor=vec4(c.rgb,1.);}`,
};

export class Svet {
  readonly cam = new T.PerspectiveCamera(38, 16 / 9, 6, 17000); readonly K: Krajina;
  private R: T.WebGLRenderer; private comp: EffectComposer; private bloom: UnrealBloomPass; private mini: ShaderPass; private mesto: Vrstva; private pamiatka: Vrstva; private utlm: ShaderPass; W = 1; H = 1;
  private ciel = new T.Vector3(); readonly foto: boolean;
  constructor(readonly c: HTMLCanvasElement, stred: [number, number], zdroje: Zdroje, readonly kvalita: 'plna' | 'nizka' = 'plna') {
    this.R = new T.WebGLRenderer({ canvas: c, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: true });
    this.R.shadowMap.enabled = true; this.R.shadowMap.type = T.PCFShadowMap; this.R.toneMapping = T.NeutralToneMapping;
    this.K = new Krajina(stred, zdroje, KVALITA[kvalita]); this.foto = !!zdroje.foto; if (this.foto) this.K.slnko.shadow.intensity = 0.5;
    this.comp = new EffectComposer(this.R, new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: kvalita === 'plna' ? 4 : 2 }));
    this.bloom = new UnrealBloomPass(new T.Vector2(256, 256), 0.35, 0.6, 0.9); this.mini = new ShaderPass(MINI); const vyst = new OutputPass();
    this.mesto = new Vrstva(this.K.S, this.cam); this.pamiatka = new Vrstva(this.K.S, this.cam); this.pamiatka.maska = 2; this.pamiatka.clear = false; this.pamiatka.clearDepth = true; this.utlm = new ShaderPass(UTLM); this.pamiatka.enabled = this.utlm.enabled = false;
    [this.mesto, this.utlm, this.pamiatka, this.bloom, this.mini, vyst].forEach((p) => this.comp.addPass(p));
    // jediný chybný bod (NaN) by žiara rozliala po celom obraze, preto sa farby orežú
    for (const m of [this.bloom.materialHighPassFilter, vyst.material]) m.fragmentShader = m.fragmentShader.replace('void main()', 'float c1(highp float x){return (x>0.&&x<200.)?min(x,40.):0.;} vec4 cisty(vec4 c){return vec4(c1(c.r),c1(c.g),c1(c.b),1.);} void main()').replace('texture2D( tDiffuse, vUv )', 'cisty(texture2D( tDiffuse, vUv ))');
  }
  postav(m: Miesto[], postup?: (q: number) => void, nazov = '') { return this.K.postav(m, postup, nazov); }
  rozmer(w: number, h: number) { this.W = w; this.H = h; this.R.setPixelRatio(1); this.R.setSize(w, h, false); this.comp.setPixelRatio(1); this.comp.setSize(w, h); this.mini.uniforms.r.value.set(1 / w, 1 / h); this.mini.uniforms.r.value.multiplyScalar(h / 900); this.utlm.uniforms.r.value.copy(this.mini.uniforms.r.value); this.cam.aspect = w / h; this.cam.fov = w >= h ? 38 : 52; this.cam.updateProjectionMatrix(); }
  /** posun = kam v obraze umiestniť cieľ (podiel šírky a výšky), aby ho nezakryl text */
  snimka(t: number, den: number, k: Kamera, posun: [number, number] = [0, 0], zdvih?: { n: string; q: number; mier: number; vys: number }) {
    const q = zdvih?.q ?? 0, D = zdvih && this.K.detail.get(zdvih.n); this.K.aktivuj(D ?? null); if (D) this.K.zdvihni(D, q, zdvih.mier, zdvih.vys);
    this.mesto.maska = q > 0.001 ? 1 : 3; this.pamiatka.enabled = q > 0.001; this.utlm.enabled = this.foto; this.utlm.uniforms.q.value = q; if (this.foto) this.K.slnko.shadow.intensity = 0.5 + 0.32 * q;
    const y0 = this.K.h(k.x, k.z), y = k.y ?? y0 + 10; this.ciel.set(k.x, y, k.z); const v = k.vzd * Math.cos(k.vyska), px = k.x + Math.sin(k.uhol) * v, pz = k.z + Math.cos(k.uhol) * v;
    this.cam.position.set(px, Math.max(y + k.vzd * Math.sin(k.vyska), this.K.h(px, pz) + 35), pz); this.cam.near = Math.max(3, k.vzd * 0.03); this.cam.setViewOffset(this.W, this.H, -posun[0] * this.W, -posun[1] * this.H, this.W, this.H); this.cam.lookAt(this.ciel); this.cam.updateMatrixWorld(); if (D) { D.U.oko.value.copy(this.cam.position); D.U.na.value.copy(this.ciel); D.U.sirka.value = D.R * 0.3 * D.U.mier.value * q; }
    this.K.krok(t, den, this.ciel, k.vzd, this.cam.position); this.R.toneMappingExposure = this.K.exp * (this.foto ? 1.1 : 1); this.bloom.strength = 0.16 + 0.5 * this.K.noc; this.bloom.threshold = 0.95 - 0.35 * this.K.noc; this.mini.uniforms.noc.value = this.K.noc; this.mini.uniforms.sila.value = this.foto ? 0.12 : orez(1.25 - k.vzd / 2600, 0.25, 1); this.comp.render();
  }
  /** poloha bodu v obraze (body plátna); null za kamerou */
  naPlatno(x: number, y: number, z: number): [number, number] | null { const p = new T.Vector3(x, y, z).project(this.cam); return p.z < 1 ? [((p.x + 1) / 2) * this.W, ((1 - p.y) / 2) * this.H] : null; }
  zrus() { this.K.zrus(); this.comp.dispose(); this.R.dispose(); this.R.forceContextLoss(); }
}
const orez = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
