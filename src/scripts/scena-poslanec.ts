// Profil poslanca: zasadačka zastupiteľstva, každá postavička je jeden zvolený člen. Miesta sú podľa počtu hlasov, nie podľa skutočného sedenia.
import * as T from 'three';
import { esc, kopie, std, spustiScenu, type Menovka, type Scena } from './scena';

/** [meno bez titulov, hlasy, obvod, adresa profilu] zoradené podľa hlasov */
export type Clen = [string, number | null, number | null, string];
export type Zasadacka = { vyber(i: number, hyb?: boolean): void };
const f = (n: number) => n.toLocaleString('sk-SK');

export async function zasadacka(host: HTMLElement, P: Clen[], ja0: number, obvody: boolean, priKliku: (i: number) => void, /** bez vybraného člena: farba každého miesta (klub) */ farby?: string[]): Promise<Zasadacka | null> {
  let von: Zasadacka | null = null;
  const J = await spustiScenu(host, ({ V, menovka, zrus, let3, skok, luc }): Scena => {
    const S = new T.Scene(); S.background = new T.Color(0x070b18); S.fog = new T.Fog(0x070b18, 28, 64);
    S.add(new T.HemisphereLight(0x9fb8ff, 0x1a1220, 1.5));
    const sl = new T.DirectionalLight(0xffe2bd, 2.2); sl.position.set(-6, 14, 8); sl.castShadow = true; Object.assign(sl.shadow.camera, { left: -15, right: 15, top: 15, bottom: -14 }); sl.shadow.mapSize.set(2048, 2048); sl.shadow.bias = -0.0006; S.add(sl);
    const kus = (g: T.BufferGeometry, m: T.Material, x = 0, y = 0, z = 0) => { const a = new T.Mesh(g, m); a.position.set(x, y, z); a.castShadow = a.receiveShadow = true; return a; };
    S.add(kus(new T.CylinderGeometry(30, 30, 0.2, 64), std(0x141b30, { roughness: 0.35, metalness: 0.3 }), 0, -0.1, 0));
    const drevo = std(0x6b4128, { roughness: 0.45 }), svetle = std(0x8a5735, { roughness: 0.35 }), tmave = std(0x232c47), lem = new T.MeshStandardMaterial({ color: 0x0a0f1c, emissive: 0xffb866, emissiveIntensity: 1.5 });

    // rady podľa počtu členov: malé zastupiteľstvo dva oblúky, krajské mestá tri, Bratislava a Košice štyri
    const n = P.length, ROZ = 2.25, R_ = [4.6, 6.5, 8.5, 10.5].slice(0, n <= 13 ? 2 : n <= 34 ? 3 : 4), sucet = R_.reduce((a, b) => a + b, 0), kolko = R_.map((r) => Math.floor((n * r) / sucet));
    for (let i = R_.length - 1; kolko.reduce((a, b) => a + b, 0) < n; i = i ? i - 1 : R_.length - 1) kolko[i]++;
    const obl = (r0: number, r1: number, h: number, a = ROZ + 0.16) => { const s = new T.Shape(); s.absarc(0, 0, r1, Math.PI / 2 - a / 2, Math.PI / 2 + a / 2, false); s.absarc(0, 0, r0, Math.PI / 2 + a / 2, Math.PI / 2 - a / 2, true); return new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 48 }).rotateX(-Math.PI / 2); };
    R_.forEach((r, i) => { const y = i * 0.62; if (i) S.add(kus(obl(r - 1.05, r + 0.95 + (i === R_.length - 1 ? 0.6 : 0), y), tmave)); S.add(kus(obl(r - 0.72, r - 0.62, 0.72), drevo, 0, y, 0), kus(obl(r - 0.8, r - 0.28, 0.06), svetle, 0, y + 0.72, 0), kus(obl(r - 0.735, r - 0.725, 0.04), lem, 0, y + 0.1, 0)); });
    // zadná stena s drevenými lamelami a svetlom
    const st = R_[R_.length - 1] + 3.1, vs = 4.2 + R_.length * 0.42, lam = Array.from({ length: 64 }, (_, i) => { const a = -1.5 + (3 * i) / 63; return { i, p: [Math.sin(a) * st, vs / 2, -Math.cos(a) * st] as [number, number, number], r: -a, s: [i % 8 ? st / 11.6 : 0.22, 1, 1] as [number, number, number] }; });
    const lg = new T.BoxGeometry(0.3, vs, 0.22); S.add(kopie(lg, drevo, lam.filter((l) => l.i % 8)), kopie(lg, lem, lam.filter((l) => l.i % 8 === 0)));
    // rečnícky pult
    const pult = new T.Group(); pult.add(kus(new T.BoxGeometry(1.5, 1.15, 0.6), drevo, 0, 0.575, 0), kus(new T.BoxGeometry(1.7, 0.08, 0.8), svetle, 0, 1.18, 0), kus(new T.BoxGeometry(1.5, 0.05, 0.02), lem, 0, 0.2, 0.31), kus(new T.CylinderGeometry(0.015, 0.015, 0.4), std(0xaab4c8), 0.2, 1.4, 0)); pult.position.set(0, 0, 0.6); S.add(pult);

    // miesta: najviac hlasov v prvej rade uprostred
    const miesta: { x: number; y: number; z: number; a: number; i: number }[] = []; R_.forEach((r, i) => { for (let j = 0; j < kolko[i]; j++) { const a = -ROZ / 2 + (ROZ * (j + 0.5)) / kolko[i]; miesta.push({ x: Math.sin(a) * r, z: -Math.cos(a) * r, y: i * 0.62, a, i }); } }); miesta.sort((a, b) => a.i - b.i || Math.abs(a.a) - Math.abs(b.a));
    // postavičky: časti tela po jednom volaní kreslenia pre celú sálu
    const biela = () => new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }), KOZA = [0xf0c6a2, 0xe2b08a, 0xf5d3b5], VL = [0x2a1c16, 0x5a3a22, 0x8a6a42, 0x3a3a42, 0xa8a8ae];
    const cast = (g: T.BufferGeometry, m: T.Material) => { const o = new T.InstancedMesh(g, m, n); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; S.add(o); return o; };
    const telo = cast(new T.CapsuleGeometry(0.29, 0.42, 6, 14), biela()), hlava = cast(new T.SphereGeometry(0.21, 20, 16), biela()), vlasy = cast(new T.SphereGeometry(0.225, 20, 12, 0, 6.29, 0, 1.45), biela()), stol = cast(new T.BoxGeometry(0.72, 0.95, 0.1), std(0x1b2340));
    const F = new T.Color(); P.forEach((_, i) => { hlava.setColorAt(i, F.set(KOZA[i % 3])); vlasy.setColorAt(i, F.set(VL[(i * 3) % 5])); telo.setColorAt(i, F.set(0x46557f)); });
    // reflektor nad vybraným členom
    const kuz = new T.Mesh(new T.CylinderGeometry(0.1, 0.95, 9, 40, 1, true).translate(0, 4.5, 0), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'varying float y;void main(){y=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float y;void main(){gl_FragColor=vec4(1.,.55,.5,.03+.13*clamp(y,0.,1.));}' })); S.add(kuz);
    const bodove = new T.SpotLight(0xffd9c8, 110, 16, 0.16, 0.5, 1.6); S.add(bodove, bodove.target);
    const kruh = new T.Mesh(new T.RingGeometry(0.62, 0.72, 48).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xff4d5e, transparent: true })); S.add(kruh);

    const zdvih = new Float32Array(n), O = new T.Object3D(), Q = new T.Matrix4(); let ja = ja0, zn: Menovka[] = [];
    const kam = (ms: number) => { const q = ja < 0 ? { x: 0 } : miesta[ja], k = R_.length === 4 ? 1.12 : 1; let3(new T.Vector3(q.x * 0.35 - 1.5, (V.mobil ? 9 : 6.6) * k, (V.mobil ? 9.5 : 6.4) * k), new T.Vector3(q.x * 0.25, 0.7, (V.mobil ? -4.6 : -5.6) * k), ms); };
    function vyber(i: number, hyb = true) {
      if (i < 0) { P.forEach((_, j) => telo.setColorAt(j, F.set(farby?.[j] ?? '#46557f'))); zn = P.map((_, j) => j).slice(0, 9).map((j) => { const m = menovka(`${esc(P[j][0])}${P[j][1] != null ? `<b>${f(P[j][1]!)} hlasov</b>` : ''}`); m.bod.set(miesta[j].x, miesta[j].y + 1.75, miesta[j].z); return m; }); kuz.visible = kruh.visible = bodove.visible = false; return; }
      ja = i; zn.forEach(zrus); const o = P[i][2], spolu = (j: number) => obvody && o != null && P[j][2] === o;
      P.forEach((_, j) => telo.setColorAt(j, F.set(j === i ? 0xff1c30 : spolu(j) ? 0x2cc7e6 : 0x46557f))); telo.instanceColor!.needsUpdate = true;
      zn = P.map((_, j) => j).filter((j) => j === i || spolu(j)).sort((a, b) => Number(b === i) - Number(a === i)).slice(0, 12).map((j) => { const m = menovka(`${esc(P[j][0])}${P[j][1] != null ? `<b>${f(P[j][1]!)} hlasov</b>` : ''}`, j === i ? 'ja' : ''); m.bod.set(miesta[j].x, miesta[j].y + 1.75, miesta[j].z); return m; });
      const q = miesta[i]; kuz.position.set(q.x, q.y + 0.02, q.z); kruh.position.set(q.x, q.y + 0.03, q.z); bodove.position.set(q.x, q.y + 9, q.z + 1); bodove.target.position.set(q.x, q.y, q.z); if (hyb) kam(1300);
    }
    vyber(ja, false); von = { vyber };
    const poloz = (o: T.InstancedMesh, i: number, x: number, y: number, z: number, ry = 0, sy = 1) => { O.position.set(x, y, z); O.rotation.set(0, ry, 0); O.scale.set(1, sy, 1); O.updateMatrix(); o.setMatrixAt(i, Q.multiplyMatrices(zaklad, O.matrix)); }, zaklad = new T.Matrix4(), Z0 = new T.Object3D();
    return {
      S, ziara: 0.35, prah: 0.75, svetlo: 1.2, fov: 40, posun: 0.17, ov: { minAzimuthAngle: -0.9, maxAzimuthAngle: 0.9, maxPolarAngle: 1.35, minPolarAngle: 0.5 },
      kamera(prva) { if (prva) skok(new T.Vector3(7, 13, 14), new T.Vector3(0, 0.5, -4)); kam(prva ? 2400 : 600); },
      klik(x, y) { const h = luc(x, y, [telo, hlava, vlasy, stol]); if (h?.instanceId != null && h.instanceId !== ja) priKliku(h.instanceId); },
      krok(t, dt) {
        const e = 1 - Math.exp(-dt * 5);
        miesta.forEach((m, i) => {
          const q = (i * 1.7) % 6.28; zdvih[i] += ((i === ja ? 0.16 + Math.abs(Math.sin(t * 1.6)) * 0.06 : 0) - zdvih[i]) * e;
          Z0.position.set(m.x, m.y + zdvih[i], m.z); Z0.rotation.set(0, -m.a, 0); Z0.updateMatrix(); zaklad.copy(Z0.matrix); const ot = Math.sin(t * 0.5 + q) * 0.35;
          poloz(telo, i, 0, 0.78, 0, 0, 1 + Math.sin(t * 1.6 + q) * 0.012); poloz(hlava, i, 0, 1.4, 0, ot); poloz(vlasy, i, 0, 1.43, -0.02, ot); poloz(stol, i, 0, 0.85, -0.32);
        });
        for (const o of [telo, hlava, vlasy, stol]) { o.instanceMatrix.needsUpdate = true; o.boundingSphere = null; }
        const k = (t * 0.6) % 1; kruh.scale.setScalar(1 + k * 0.6); kruh.material.opacity = 1 - k;
      },
    };
  });
  return J ? von : null;
}
