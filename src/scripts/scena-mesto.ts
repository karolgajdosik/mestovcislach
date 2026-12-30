// Stránka mesta: nočná panoráma, výška každého domu je jedno číslo. Téma (ľudia, bývanie, voľby, práca) prestavia celú ulicu.
import * as T from 'three';
import { esc, kopie, std, svet, spustiScenu, type Menovka, type Scena } from './scena';

/** c = farba, d = [popis, hodnota, text hodnoty], ja = zvýraznený dom, zn = domy s menovkou */
export type TemaUlice = { c: string; d: [string, number, string][]; ja: number; zn: number[] };
export type Ulica = { ukaz(i: number): void };
const N = 12;

export async function ulica(host: HTMLElement, TEMY: TemaUlice[], slug: string): Promise<Ulica | null> {
  let von: Ulica | null = null; const dedina = slug === 'dedina', mince = slug === 'mince', VYS = dedina ? 3.6 : mince ? 5 : 5.6;
  const J = await spustiScenu(host, ({ V, menovka, zrus, let3, skok }): Scena => {
    const S = new T.Scene(); S.fog = new T.Fog(0x0a1024, 26, 70);
    S.add(new T.Mesh(new T.SphereGeometry(120, 32, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){float h=clamp(p.y*2.2+.12,0.,1.);vec3 c=mix(vec3(.33,.13,.24),vec3(.05,.05,.19),smoothstep(0.,.45,h));c=mix(c,vec3(.008,.012,.05),smoothstep(.3,1.,h));gl_FragColor=vec4(c,1.);}' })));
    S.add(new T.HemisphereLight(0xa9b8ff, 0x4a2c3c, 2)); const sl = new T.DirectionalLight(0xffc49a, 2.6); sl.position.set(-12, 9, 10); sl.castShadow = true; Object.assign(sl.shadow.camera, { left: -20, right: 20, top: 14, bottom: -8 }); sl.shadow.mapSize.set(2048, 1024); sl.shadow.bias = -0.0008; S.add(sl);
    const zem = new T.Mesh(new T.PlaneGeometry(120, 60).rotateX(-Math.PI / 2), std(0x11182b, { roughness: 0.3, metalness: 0.35 })); zem.receiveShadow = true;
    const cesta = new T.Mesh(new T.PlaneGeometry(120, 2.1).rotateX(-Math.PI / 2).translate(0, 0.01, 3), std(0x1c2438)); cesta.receiveShadow = true; S.add(zem, cesta);
    S.add(kopie(new T.BoxGeometry(0.7, 0.012, 0.05), svet(0xc9d8f5, 0.5), Array.from({ length: 60 }, (_, i) => ({ p: [-59 + i * 2, 0.02, 3] })), false));
    // hviezdy (náhoda s pevným semienkom, každé načítanie rovnaké)
    let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const hg = new T.BufferGeometry(), hp: number[] = []; for (let i = 0; i < 420; i++) { const a = r() * 6.28, b = 0.1 + r() * 1.2; hp.push(Math.cos(a) * Math.cos(b) * 90, Math.sin(b) * 90, Math.sin(a) * Math.cos(b) * 90); } hg.setAttribute('position', new T.Float32BufferAttribute(hp, 3)); S.add(new T.Points(hg, new T.PointsMaterial({ color: 0xcfe0ff, size: 0.28, fog: false, transparent: true, opacity: 0.8 })));
    // vzdialená silueta mesta
    const sil = std(0x141a33, { roughness: 1 }), oknoS = svet(0xffb45c, 0.9), domy: { p: [number, number, number]; s: [number, number, number] }[] = [], okienka: { p: [number, number, number] }[] = [];
    for (let i = 0; i < 46; i++) { const h = dedina ? 0.5 + r() * 0.5 : 0.8 + r() * 2.2, w = 1 + r() * 1.4, x = -34 + i * 1.5, z = -9 - r() * 4; domy.push({ p: [x, h / 2, z], s: [w, h, 1.5] }); for (let k = 0; k < 3; k++) if (r() < 0.6) okienka.push({ p: [x + (r() - 0.5) * w * 0.7, 0.3 + r() * (h - 0.5), z + 0.76] }); }
    S.add(kopie(new T.BoxGeometry(1, 1, 1), sil, domy, false), kopie(new T.BoxGeometry(0.09, 0.13, 0.02), oknoS, okienka, false));
    // dedina má za domami kopce
    if (dedina) for (let i = 0; i < 9; i++) { const k = new T.Mesh(new T.SphereGeometry(1, 32, 16), std(i % 2 ? 0x16283a : 0x1a3040, { roughness: 1 })); k.scale.set(9 + r() * 5, 2.4 + r() * 2.8, 5); k.position.set(-38 + i * 9.5, -0.4, -19 - r() * 6); S.add(k); }
    // Trnava má v pozadí mestskú vežu a kostol s dvoma vežami, ostatné mestá len siluetu (nič, čo v meste nie je)
    if (slug === 'trnava') {
      const kam_ = std(0x4a4468), med = std(0x2f6a66), okno = svet(0xffc66b, 1.6), kus = (g: T.BufferGeometry, m: T.Material, x: number, y: number, z: number) => { const a = new T.Mesh(g, m); a.position.set(x, y, z); S.add(a); }, B = (a: number, b: number, c: number) => new T.BoxGeometry(a, b, c), K = (a: number, h: number, n = 8) => new T.ConeGeometry(a, h, n);
      const x = 12.4, h = 7.2, w = 1.7; kus(B(w, h, w), kam_, x, h / 2, -6); kus(B(w * 1.22, 0.16, w * 1.22), med, x, h * 0.86, -6); kus(new T.SphereGeometry(w * 0.6, 16, 10), med, x, h + 0.1, -6); kus(new T.CylinderGeometry(w * 0.24, w * 0.28, 0.8, 8), kam_, x, h + 0.9, -6); kus(K(w * 0.34, 1.3), med, x, h + 1.9, -6);
      kus(new T.CircleGeometry(0.46, 32), svet(0xffe6b0, 1.5), x, 5.2, -5.13); for (const y of [1.6, 3.2]) kus(B(0.3, 0.7, 0.05), okno, x, y, -5.13);
      kus(B(4, 3, 3), kam_, 17.4, 1.5, -7); for (const q of [16, 18.8]) { kus(B(1.2, 5.6, 1.2), kam_, q, 2.8, -5.6); kus(K(0.85, 2.6, 4), med, q, 6.9, -5.6); kus(B(0.3, 0.9, 0.05), okno, q, 4.4, -4.98); }
    }
    // okná: textúra s opakovaním podľa výšky domu
    const okna = (() => { const c = document.createElement('canvas'), e = document.createElement('canvas'); c.width = e.width = 64; c.height = e.height = 256; const x = c.getContext('2d')!, y = e.getContext('2d')!; x.fillStyle = '#ffffff'; x.fillRect(0, 0, 64, 256); y.fillStyle = '#000'; y.fillRect(0, 0, 64, 256); for (let j = 0; j < 8; j++) for (let i = 0; i < 3; i++) { const z = r() < 0.66; x.fillStyle = z ? '#ffdf9e' : '#26304f'; x.fillRect(7 + i * 19, j * 32 + 8, 12, 17); if (z) { y.globalAlpha = 0.55 + r() * 0.45; y.fillStyle = '#ffc66b'; y.fillRect(7 + i * 19, j * 32 + 8, 12, 17); y.globalAlpha = 1; } } return [c, e].map((q) => { const t = new T.CanvasTexture(q); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t; }); })();
    const strecha = new T.ExtrudeGeometry(new T.Shape([new T.Vector2(-0.56, 0), new T.Vector2(0.56, 0), new T.Vector2(0, 0.5)]), { depth: 1.12, bevelEnabled: false }).translate(0, 0, -0.56);
    const D = Array.from({ length: N }, (_, i) => {
      const g = new T.Group(), m = okna.map((t) => t.clone()), st = new T.MeshStandardMaterial({ map: m[0], emissiveMap: m[1], emissive: 0xffffff, emissiveIntensity: 0.6, roughness: 0.7, color: [0xe7b48f, 0x8fb4d9, 0xe8d3a0, 0xc79bb8, 0x9cc7b0, 0xd99a8a][i % 6] });
      const b = new T.Mesh(new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), [st, st, sil, sil, st, st]), sm = std(0xffffff), a = new T.Mesh(strecha, sm), kom = new T.Mesh(new T.BoxGeometry(0.13, 0.42, 0.13), std(0x70403a)); kom.position.set(0.25, 0.32, 0.1); a.add(kom); a.castShadow = b.castShadow = b.receiveShadow = true; g.add(b, a); S.add(g);
      return { g, b, a, m, sm, h: 0.01, ch: 0, x: 0, cx: 0, w: 1, cw: 1 };
    });
    // peniaze: namiesto domov stĺpce mincí
    if (mince) { const c = document.createElement('canvas'); c.width = 8; c.height = 64; const x = c.getContext('2d')!; const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, '#6b4a12'); g.addColorStop(0.12, '#ffe9a8'); g.addColorStop(0.5, '#f0b93c'); g.addColorStop(0.9, '#c98a1e'); g.addColorStop(1, '#5a3c0c'); x.fillStyle = g; x.fillRect(0, 0, 8, 64); const t0 = new T.CanvasTexture(c); t0.colorSpace = T.SRGBColorSpace; t0.wrapS = t0.wrapT = T.RepeatWrapping; D.forEach((q) => { const t = t0.clone(); q.m = [t]; q.b.geometry = new T.CylinderGeometry(0.5, 0.5, 1, 48).translate(0, 0.5, 0); const bok = new T.MeshStandardMaterial({ map: t, metalness: 0.45, roughness: 0.32, emissive: 0xffb02e, emissiveIntensity: 0.1, emissiveMap: t }); q.b.material = [bok, q.sm, q.sm]; q.a.geometry = new T.CylinderGeometry(0.4, 0.4, 0.03, 48); q.a.clear(); }); }
    // stromy, lampy a autá pred domami
    const ks = new T.ConeGeometry(0.3, 1, 9).translate(0, 0.5, 0), str: { p: [number, number, number]; s: [number, number, number] }[][] = [[], []];
    for (let i = 0; i < 34; i++) { const v = 0.55 + r() * 0.5, x = -33 + i * 2 + r(), z = 4.7 + r() * 1.2; for (let j = 0; j < 3; j++) str[i % 2].push({ p: [x, v * (0.12 + j * 0.27), z], s: [1 - j * 0.24, v * 0.55, 1 - j * 0.24] }); }
    S.add(kopie(ks, std(0x1f6b48), str[0]), kopie(ks, std(0x2c8a60), str[1]));
    const lampy = Array.from({ length: 24 }, (_, i) => -34.5 + i * 3); S.add(kopie(new T.CylinderGeometry(0.025, 0.035, 1.3), std(0x55617f), lampy.map((x) => ({ p: [x, 0.65, 1.75] }))), kopie(new T.SphereGeometry(0.09, 12, 8), svet(0xffd08a, 3), lampy.map((x) => ({ p: [x, 1.33, 1.75] })), false));
    const auta = [0xff5d6c, 0xe8edf7, 0x4fa8ff, 0xffd166, 0xe8edf7, 0x5fe3a1].map((c, i) => { const g = new T.Group(), sm = i % 2 ? 1 : -1, q = (a: number, b: number, d: number, m: T.Material, x: number, y: number) => { const o = new T.Mesh(new T.BoxGeometry(a, b, d), m); o.position.set(x, y, 0); g.add(o); return o; }; q(0.85, 0.24, 0.4, std(c), 0, 0.2).castShadow = true; q(0.44, 0.2, 0.35, std(0x1a2235), 0, 0.4); q(0.03, 0.08, 0.34, svet(0xfff0c8, 4), 0.43 * sm, 0.2); q(0.03, 0.08, 0.34, svet(0xff2d3f, 3), -0.43 * sm, 0.2); g.position.z = 3 + sm * 0.5; S.add(g); return { g, sm, o: i * 9, v: 1.7 + i * 0.17 }; });

    let zn: { m: Menovka; j: number }[] = [], sirka = 19, akt = 0;
    function ukaz(i: number) {
      const t = TEMY[i]; if (!t) return; akt = i; const n = t.d.length, mx = Math.max(...t.d.map((x) => x[1])) || 1; sirka = Math.min(V.mobil ? 11.5 : 19, n * 2.3); const krok = sirka / n, w = Math.min(1.45, krok * 0.8); zn.forEach((z) => zrus(z.m));
      D.forEach((q, j) => { const x = t.d[j]; q.ch = x ? Math.max(0.06, (x[1] / mx) * VYS) : 0; q.cx = x ? (j - (n - 1) / 2) * krok : (j - N / 2) * 1.5; q.cw = w; q.sm.color.set(j === t.ja ? '#ff3b4e' : t.c); q.sm.emissive.set(j === t.ja ? '#8a1020' : t.c).multiplyScalar(j === t.ja ? 1 : 0.18); });
      zn = t.zn.filter((j) => t.d[j]).map((j) => ({ m: menovka(`${esc(t.d[j][0])}<b>${esc(t.d[j][2])}</b>`, j === t.ja ? 'ja' : ''), j }));
      von!.ukaz = ukaz;
    }
    von = { ukaz }; ukaz(0);
    return {
      S, ziara: 0.42, prah: 0.72, svetlo: 1.15, fov: 34, posun: 0.18, ov: { minAzimuthAngle: -0.7, maxAzimuthAngle: 0.7, maxPolarAngle: 1.52, minPolarAngle: 1 },
      kamera(prva) {
        if (!prva) ukaz(akt); else skok(new T.Vector3(10, 9, 28), new T.Vector3(0, 2, 0));
        let3(...((V.mobil ? [new T.Vector3(-2, 4.2, 22.5), new T.Vector3(0, 3.1, 0)] : [new T.Vector3(-5, 3.6, 20.5).multiplyScalar(Math.max(1, 2.9 / (V.w / V.h))), new T.Vector3(0.6, 3.3, 0)]) as [T.Vector3, T.Vector3]), prva ? 2400 : 600);
      },
      krok(t, dt) {
        const e = 1 - Math.exp(-dt * 4.2); D.forEach((q) => { q.h += (q.ch - q.h) * e; q.x += (q.cx - q.x) * e; q.w += (q.cw - q.w) * e; q.g.visible = q.h > 0.03; q.g.position.set(q.x, 0, 0); q.b.scale.set(q.w, q.h, mince ? q.w : 1.1); q.a.scale.set(q.w, q.w, mince ? q.w : 1.02); q.a.position.y = q.h; q.m.forEach((x) => x.repeat.set(1, mince ? Math.max(1, Math.round(q.h / 0.17)) : dedina ? 0.25 + q.h / 14 : Math.max(0.12, q.h / 3.2))); });
        zn.forEach(({ m, j }) => m.bod.set(D[j].x, D[j].h + D[j].w * 0.55 + 0.1, 0)); auta.forEach((a) => (a.g.position.x = a.sm * (((t * a.v + a.o) % 60) - 30)));
      },
    };
  });
  return J ? von : null;
}
