// Úvod webu: skutočný terén Slovenska v noci, nad každou obcou stĺp svetla podľa vybranej témy.
import * as T from 'three';
import { esc, spustiScenu, type Menovka, type Scena } from './scena';
import { X, Z, relief, nacitajRelief, terenMesh, ciara, hranaKrajiny } from './relief';

/** Obec na mape: názov, okres, adresa, poloha, h = hodnoty tém */
export type ObecMapy = { n: string; ok: string; u: string; lat: number | null; lon: number | null; h: (number | null)[] };
export type TemaMapy = { farba: string; /** obyvatelia: logaritmická výška */ log?: boolean; t: (v: number) => string };
export type Mapa = { tema(i: number): void; vyber(i: number | null): void };

export async function mapaUvodu(host: HTMLElement, O: ObecMapy[], TEMY: TemaMapy[], mesta: number[], tema0: number, priKliku: (i: number) => void, /** výrez na kraj či okres: stred a veľkosť v stupňoch */ vyrez?: { lat: number; lon: number; d: number; /** obrys okresu */ okres?: string }): Promise<Mapa | null> {
  let von: Mapa | null = null;
  const J = await spustiScenu(host, async ({ V, pokoj, menovka, zrus, let3, skok, naPlatno }): Promise<Scena> => {
    await nacitajRelief(); const N = O.length, S = new T.Scene(), { r, vys } = relief();
    S.add(new T.Mesh(new T.SphereGeometry(180, 32, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){gl_FragColor=vec4(mix(vec3(.012,.05,.17),vec3(.004,.008,.03),smoothstep(-.85,-.15,p.y)),1.);}' })));
    S.add(new T.HemisphereLight(0xaecbff, 0x0a1022, 1.7)); const sl = new T.DirectionalLight(0xdce9ff, 5.2); sl.position.set(-14, 9, -10); S.add(sl);
    S.add(terenMesh(), hranaKrajiny(), ciara(r.hranica, null, 0x9cc8ff, 0.95)); r.kraje.forEach((k) => S.add(ciara(k, null, 0xa9cbff, 0.4)));
    if (vyrez?.okres) { const i = r.okresyN.indexOf(vyrez.okres); if (i >= 0) S.add(ciara(r.okresy[i], null, 0xffd9c2, 1)); }
    // stĺpy svetla (pri výreze nižšie a tenšie, aby sa zmestili do záberu), výška sa prelieva v grafickej karte
    const mer = vyrez ? Math.min(1, 0.16 + vyrez.d * 0.062) : 1, HOR = 4.2 * mer, cyl = new T.CylinderGeometry(0.045 * (0.3 + 0.7 * mer), 0.065 * (0.3 + 0.7 * mer), 1, 6).translate(0, 0.5, 0), ig = new T.InstancedBufferGeometry(); ig.index = cyl.index; ig.setAttribute('position', cyl.attributes.position); ig.instanceCount = N;
    const at = (k: number) => new T.InstancedBufferAttribute(new Float32Array(N * k), k), po = at(3), h0 = at(1), h1 = at(1), od = at(1);
    O.forEach((o, i) => { if (o.lat == null || o.lon == null) po.setXYZ(i, 0, -99, 0); else { po.setXYZ(i, X(o.lon), vys(o.lon, o.lat) - 0.03, Z(o.lat)); od.array[i] = (X(o.lon) + 22) * 0.028; } });
    ig.setAttribute('po', po); ig.setAttribute('h0', h0); ig.setAttribute('h1', h1); ig.setAttribute('od', od);
    const uu = { w: { value: 1 }, m: { value: HOR }, t: { value: 9 }, f0: { value: new T.Color() }, f1: { value: new T.Color(TEMY[tema0].farba) } };
    const sm = new T.Mesh(ig, new T.ShaderMaterial({ uniforms: uu, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'attribute vec3 po;attribute float h0,h1,od;uniform float t,m,w;varying float y,h,q;void main(){q=clamp((t-od)/.8,0.,1.);q=1.-(1.-q)*(1.-q)*(1.-q);h=mix(h0,h1,q);y=position.y;float s=h<.001?0.:1.;vec3 p=vec3(position.x*s*w,position.y*(.03+h*h*m)*s,position.z*s*w)+po;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}', fragmentShader: 'varying float y,h,q;uniform vec3 f0,f1;void main(){float w=clamp(y,.0001,1.);vec3 f=mix(f0,f1,q);float j=smoothstep(.35,1.,h);j*=j;f=mix(f*f*1.1,mix(f,vec3(1.),.22*j),j);gl_FragColor=vec4(f*(.42+pow(w,1.5)*(.6+j*1.1)),(.3+.4*j)*(.3+.7*w));}' })); sm.frustumCulled = false; S.add(sm);
    const maj = [0, 1, 2].map(() => { const m = new T.Mesh(new T.RingGeometry(0.9, 1, 48).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xff4d5e, transparent: true, depthTest: false })); m.visible = false; S.add(m); return m; });
    let blizko = 1, o = tema0, ja: number | null = null, zn: Menovka[] = []; const vyska = (i: number) => 0.03 + h1.array[i] ** 2 * HOR, naMape = (i: number) => O[i].lat != null && O[i].lon != null;
    /** po priblížení najvyššie hodnoty v zábere */
    function vZabere(): number[] {
      if (blizko <= 1.5) return []; const v = new T.Vector3();
      return O.map((_, i) => i).filter((i) => { if (!naMape(i) || O[i].h[o] == null) return false; v.set(po.array[i * 3], po.array[i * 3 + 1], po.array[i * 3 + 2]); const [a, b, c] = naPlatno(v); return c < 1 && a > 0 && a < V.w && b > 60 && b < V.h; }).sort((a, b) => h1.array[b] - h1.array[a]).slice(0, 30);
    }
    function znacky() {
      zn.forEach(zrus); const daj = (i: number, t: string) => { const v = O[i].h[o], m = menovka(`${esc(O[i].n)}<b>${v == null ? '–' : TEMY[o].t(v)}</b>`, t); m.bod.set(po.array[i * 3], po.array[i * 3 + 1] + vyska(i) + 0.15, po.array[i * 3 + 2]); return m; };
      zn = [...new Set([...mesta, ...vZabere()])].filter((i) => i !== ja && naMape(i)).map((i) => daj(i, '')); if (ja != null && naMape(ja)) zn.push(daj(ja, 'ja'));
      maj.forEach((m) => { m.visible = ja != null && naMape(ja); if (ja != null) m.position.set(po.array[ja * 3], po.array[ja * 3 + 1] + 0.05, po.array[ja * 3 + 2]); });
    }
    function tema(i: number) {
      const { log } = TEMY[i], z = O.map((x) => x.h[i]).filter((x): x is number => x != null).sort((a, b) => a - b); o = i; if (!z.length) return; const lo = z[Math.floor(z.length * 0.02)], hi = log ? z[z.length - 1] : z[Math.floor(z.length * 0.99)];
      O.forEach((x, j) => { const q = Math.min(1, Math.max(0, (uu.t.value - od.array[j]) / 0.8)), e = 1 - (1 - q) ** 3; h0.array[j] += (h1.array[j] - h0.array[j]) * e; const v = x.h[i]; h1.array[j] = v == null ? 0 : Math.max(0.05, log ? (v / hi) ** 0.19 : Math.min(1, Math.max(0, (v - lo) / (hi - lo || 1)))); }); h0.needsUpdate = h1.needsUpdate = true;
      uu.f0.value.copy(uu.f1.value); uu.f1.value.set(TEMY[i].farba); uu.t.value = pokoj ? 9 : 0; znacky();
    }
    // celé Slovensko v zábere: na mobile kolmejšie a z diaľky, na úzkom okne ďalej
    const celok = (ms: number) => { if (vyrez) { const x = X(vyrez.lon), z = Z(vyrez.lat), k = vyrez.d * (V.mobil ? 1.5 : Math.max(1, 2.6 / (V.w / V.h))); let3(new T.Vector3(x - 0.12 * k, 0.86 * k + 1.2, z + 0.9 * k), new T.Vector3(x, 0.5, z - 0.06 * k), ms); return; } const volne = (V.w - (V.w > 1900 ? 500 : Math.min(440, V.w * 0.44)) - 60) / V.w; let3(...((V.mobil ? [new T.Vector3(-0.8, 36, 42).multiplyScalar(Math.max(1, 1.42 / (V.w / V.h))), new T.Vector3(-0.1, 0.6, 0.2)] : [new T.Vector3(-3, 19, 29).multiplyScalar(Math.max(0.95, 1.95 / ((V.w / V.h) * volne))), new T.Vector3(-0.4, 0.4, 0.2)]) as [T.Vector3, T.Vector3]), ms); };
    function vyber(i: number | null, ms = 1600) { ja = i; znacky(); if (i == null || !naMape(i)) { celok(ms); return; } const x = po.array[i * 3], z = po.array[i * 3 + 2]; let3(new T.Vector3(x - 3, 16, z + 19), new T.Vector3(x, 1, z), ms); }
    tema(tema0); von = { tema, vyber };
    return {
      S, ziara: 0.3, prah: 0.6, svetlo: 1.15, fov: 34, posun: 0.17, volno: false, lupa: true, ov: { maxPolarAngle: 1.36, minAzimuthAngle: -1, maxAzimuthAngle: 1 },
      kamera(prva) { if (prva) skok(new T.Vector3(-14, 46, 52), new T.Vector3(0, 0, 0)); if (ja == null) celok(prva ? 2600 : 600); else vyber(ja, 600); },
      // po priblížení aj názvy ďalších obcí v zábere, od najvyššej hodnoty
      priblizenie(z) { blizko = z; znacky(); },
      klik(x, y) { let b = -1, d = 400; const v = new T.Vector3(); for (let i = 0; i < N; i++) { if (!naMape(i)) continue; for (const q of [0.1, 1]) { v.set(po.array[i * 3], po.array[i * 3 + 1] + vyska(i) * q, po.array[i * 3 + 2]); const [a, c] = naPlatno(v), e = (a - x) ** 2 + (c - y) ** 2; if (e < d) { d = e; b = i; } } } if (b >= 0) priKliku(b); },
      krok(t, dt) { uu.t.value += dt; uu.w.value += (blizko ** -0.6 - uu.w.value) * Math.min(1, dt * 5); /* zblízka tenšie stĺpy */ maj.forEach((m, i) => { const q = pokoj ? (i + 1) / 3 : (t * 0.45 + i / 3) % 1; m.scale.setScalar(0.1 + q * 0.9); (m.material as T.MeshBasicMaterial).opacity = pokoj ? 0.6 : 1 - q; }); },
    };
  });
  return J ? von : null;
}
