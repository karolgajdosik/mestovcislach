// Dátové štúdio – záložka „3D obec“: obec ako mesto z čísel.
// 11 štvrtí = oblasti, veža = ukazovateľ, výška = percentil medzi obcami (koľko % obcí má nižšiu hodnotu).
// three.js sa načíta až pri otvorení záložky (dynamický import → samostatný súbor).
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type Ukaz3D = { obl: number; n: string; j: string; v: string; p: number; pocet: number; pozn?: string };
export type Model3D = { nazov: string; okres: string; url: string; oblasti: string[]; u: Ukaz3D[] };

const FARBY = ['#ff8a5c', '#c9a0ff', '#ffd166', '#6ee7a8', '#5cb8ff', '#ff7eb6', '#9be15d', '#7dd3fc', '#f5c26b', '#b8c2d2', '#4dd4c6'];
const vyska = (p: number) => 0.25 + (p / 100) * 7;
const extrem = (p: number) => (p >= 90 ? 'hore' : p <= 10 ? 'dole' : '');
const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const kratko = (n: string) => n.replace('Vzdelanie a spoločnosť', 'Spoločnosť').replace('Práca a podnikanie', 'Práca').replace('Peniaze obce', 'Peniaze').replace('Služby a vybavenosť', 'Služby').replace('Územie a príroda', 'Príroda').replace('Klíma a ovzdušie', 'Klíma').replace('Cestovný ruch', 'Turizmus');

let zrus: (() => void) | null = null;

export function zobraz3D(el: HTMLElement, m: Model3D) {
  zrus?.();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ext = m.u.filter((x) => extrem(x.p)).length;
  el.innerHTML = `
    <div class="s3-plocha">
      <div class="s3-scena">
        <canvas aria-label="3D model obce ${esc(m.nazov)}: štvrte podľa oblastí, veže podľa ukazovateľov. Rovnaké údaje sú v zozname vedľa."></canvas>
        <div class="s3-stitky"></div>
        <div class="s3-tip" hidden></div>
        <span class="s3-navod">ťahaním otáčate · kolieskom alebo prstami približujete</span>
        <div class="s3-ovl">
          <button type="button" data-a="celok">Celá obec</button>
          <button type="button" data-a="median" aria-pressed="true">Hladina mediánu</button>
          <button type="button" data-a="otacat" aria-pressed="${!reduce}">Otáčať</button>
        </div>
      </div>
      <aside class="s3-panel">
        <div class="s3-obec"><b translate="no">${esc(m.nazov)}</b><span>okres <span translate="no">${esc(m.okres)}</span> · ${m.u.length} ukazovateľov, z toho ${ext} v krajných 10 % obcí</span><a href="${esc(m.url)}">Profil obce →</a></div>
        <div class="s3-oblasti" role="group" aria-label="Štvrte – oblasti údajov"></div>
        <h3 class="s3-nadpis"></h3>
        <ul class="s3-zoznam"></ul>
      </aside>
    </div>
    <div class="s3-legenda"><span><i class="s3-l-v"></i>výška = koľko % obcí má nižšiu hodnotu</span><span><i class="s3-l-m"></i>polovica obcí (medián)</span><span><i class="s3-l-h"></i>najvyššie 10 % obcí</span><span><i class="s3-l-d"></i>najnižšie 10 % obcí</span></div>`;
  const q = <T extends Element = HTMLElement>(s: string) => el.querySelector(s) as unknown as T;
  const scena = q('.s3-scena'), platno = q<HTMLCanvasElement>('canvas'), tip = q('.s3-tip');

  const renderer = new THREE.WebGLRenderer({ canvas: platno, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const svet = new THREE.Scene();
  svet.fog = new THREE.Fog(0x07090d, 45, 95);
  const kamera = new THREE.PerspectiveCamera(42, 1, 0.1, 300);
  const ovl = new OrbitControls(kamera, platno);
  ovl.enableDamping = true; ovl.dampingFactor = 0.08; ovl.maxPolarAngle = Math.PI * 0.47; ovl.minDistance = 8; ovl.maxDistance = 70; ovl.autoRotateSpeed = 0.6; ovl.autoRotate = !reduce;
  svet.add(new THREE.HemisphereLight(0xcfe6ff, 0x0b0e14, 2.2));
  const slnko = new THREE.DirectionalLight(0xffffff, 1.6); slnko.position.set(18, 30, 12); svet.add(slnko);
  const zem = new THREE.GridHelper(80, 40, 0x1c2330, 0x141a24); zem.position.y = -0.02; svet.add(zem);

  type Veza = THREE.Mesh<THREE.BoxGeometry, THREE.MeshStandardMaterial>;
  const veze: Veza[] = [], medPlochy: THREE.Object3D[] = [];
  const stvrte: { i: number; g: THREE.Group; max: number }[] = [];
  const podla: Ukaz3D[][] = m.oblasti.map(() => []);
  m.u.forEach((x) => podla[x.obl]?.push(x));
  const N = m.oblasti.length, R = 15;
  podla.forEach((zoz, i) => {
    if (!zoz.length) return;
    const uhol = (i / N) * Math.PI * 2 - Math.PI / 2;
    const st = Math.ceil(Math.sqrt(zoz.length)), krok = 1.25, rad = Math.ceil(zoz.length / st);
    const sir = st * krok + 0.6, hl = rad * krok + 0.6;
    const g = new THREE.Group(); g.position.set(Math.cos(uhol) * R, 0, Math.sin(uhol) * R); g.rotation.y = -uhol + Math.PI / 2; svet.add(g);
    const farba = new THREE.Color(FARBY[i % FARBY.length]);
    const doskaG = new THREE.BoxGeometry(sir, 0.18, hl);
    const doska = new THREE.Mesh(doskaG, new THREE.MeshStandardMaterial({ color: 0x111722, roughness: 0.9 })); doska.position.y = 0.09; g.add(doska);
    const okraj = new THREE.LineSegments(new THREE.EdgesGeometry(doskaG), new THREE.LineBasicMaterial({ color: farba, transparent: true, opacity: 0.55 })); okraj.position.y = 0.09; g.add(okraj);
    const medG = new THREE.PlaneGeometry(sir - 0.1, hl - 0.1);
    const med = new THREE.Mesh(medG, new THREE.MeshBasicMaterial({ color: 0xe9eef5, transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false }));
    med.rotation.x = -Math.PI / 2; med.position.y = vyska(50) + 0.18; g.add(med); medPlochy.push(med);
    const medO = new THREE.LineSegments(new THREE.EdgesGeometry(medG), new THREE.LineDashedMaterial({ color: 0x8f9bad, dashSize: 0.25, gapSize: 0.2, transparent: true, opacity: 0.5 }));
    medO.rotation.x = -Math.PI / 2; medO.position.y = med.position.y; medO.computeLineDistances(); g.add(medO); medPlochy.push(medO);
    [...zoz].sort((a, b) => b.p - a.p).forEach((x, j) => {
      const e = extrem(x.p);
      const mat = new THREE.MeshStandardMaterial({
        color: e === 'hore' ? 0x38d9f5 : e === 'dole' ? 0xff3b4e : farba.clone().lerp(new THREE.Color(0x3a4556), 0.35),
        emissive: e === 'hore' ? 0x0e5f70 : e === 'dole' ? 0x6b0f1a : 0x000000, roughness: 0.55, metalness: 0.1,
      });
      const v = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1, 0.9), mat) as Veza;
      v.scale.y = 0.001; v.position.set((j % st) * krok - ((st - 1) * krok) / 2, 0.18, Math.floor(j / st) * krok - ((rad - 1) * krok) / 2);
      v.userData = { x, h: vyska(x.p), em: mat.emissive.getHex(), start: performance.now() + j * 18 + i * 40 };
      g.add(v); veze.push(v);
    });
    stvrte.push({ i, g, max: Math.max(...zoz.map((x) => vyska(x.p))) });
  });

  // štítky štvrtí
  let aktObl: number | null = null, aktVeza: Veza | null = null;
  const stitky = stvrte.map((s) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 's3-stitok'; b.style.setProperty('--f', FARBY[s.i % FARBY.length]);
    const pocet = podla[s.i].filter((x) => extrem(x.p)).length;
    b.innerHTML = `${esc(kratko(m.oblasti[s.i]))}${pocet ? `<small>${pocet}× výnimočná</small>` : ''}`;
    b.addEventListener('click', () => vyberOblast(aktObl === s.i ? null : s.i));
    q('.s3-stitky').appendChild(b);
    return { b, s };
  });
  const obl = q('.s3-oblasti');
  m.oblasti.forEach((n, i) => {
    if (!podla[i].length) return;
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.i = String(i); b.textContent = n; b.style.setProperty('--f', FARBY[i % FARBY.length]); b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => vyberOblast(aktObl === i ? null : i));
    obl.appendChild(b);
  });

  // kamera
  let ciel: { poz: THREE.Vector3; terc: THREE.Vector3 } | null = null;
  const v3 = new THREE.Vector3();
  const letNa = (poz: THREE.Vector3, terc: THREE.Vector3) => { ciel = { poz, terc }; };
  const celok = () => letNa(new THREE.Vector3(0, 30, 34), new THREE.Vector3(0, 1.5, 0));
  function vyberOblast(i: number | null) {
    aktObl = i;
    stitky.forEach(({ b, s }) => b.setAttribute('aria-pressed', String(s.i === i)));
    obl.querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.i) === i)));
    veze.forEach((v) => { const t = i !== null && v.userData.x.obl !== i; v.material.transparent = t; v.material.opacity = t ? 0.18 : 1; });
    if (i === null) celok();
    else { const s = stvrte.find((x) => x.i === i)!; s.g.getWorldPosition(v3); const smer = v3.clone().setY(0).normalize(); letNa(v3.clone().add(smer.multiplyScalar(11)).setY(9.5), v3.clone().setY(2.5)); }
    zoznam();
  }

  // panel
  const fmtRiadok = (x: Ukaz3D, sOblastou: boolean) => {
    const e = extrem(x.p), f = e === 'hore' ? 'var(--data)' : e === 'dole' ? 'var(--accent)' : FARBY[x.obl % FARBY.length];
    return `<li data-k="${esc(x.n)}" style="--f:${f}"><span class="n">${esc(x.n)}</span><span class="v">${esc(x.v)}</span><span class="s3-pruh"><i style="left:calc(${x.p}% - 1.5px)"></i></span><span class="s3-pp">${sOblastou ? esc(kratko(m.oblasti[x.obl])) + ' · ' : ''}vyššie ako ${x.p} % obcí${x.pozn ? ' · ' + esc(x.pozn) : ''}</span></li>`;
  };
  function zoznam() {
    const z = q('.s3-zoznam'), h = q('.s3-nadpis');
    if (aktObl === null) {
      h.innerHTML = 'Čím je obec výnimočná <small>najviac odlišné od mediánu</small>';
      z.innerHTML = [...m.u].sort((a, b) => Math.abs(b.p - 50) - Math.abs(a.p - 50)).slice(0, 12).map((x) => fmtRiadok(x, true)).join('');
    } else {
      const zz = m.u.filter((x) => x.obl === aktObl).sort((a, b) => b.p - a.p);
      h.innerHTML = `${esc(m.oblasti[aktObl])} <small>${zz.length} ukazovateľov</small>`;
      z.innerHTML = zz.map((x) => fmtRiadok(x, false)).join('');
    }
    z.querySelectorAll<HTMLLIElement>('li').forEach((li) => {
      const v = veze.find((w) => w.userData.x.n === li.dataset.k);
      li.addEventListener('mouseenter', () => v && zvyrazni(v));
      li.addEventListener('click', () => v && zvyrazni(v));
    });
  }

  // tooltip, výber veže
  function tipUkaz(v: Veza, px: number, py: number) {
    const x: Ukaz3D = v.userData.x;
    tip.innerHTML = `<b>${esc(x.n)}</b><span class="s3-h">${esc(x.v)}</span><span class="s3-p">${esc(m.oblasti[x.obl])} · vyššie ako ${x.p} % z ${x.pocet.toLocaleString('sk-SK')} obcí${x.pozn ? `<br>${esc(x.pozn)}` : ''}</span>`;
    tip.hidden = false;
    tip.style.left = Math.max(8, Math.min(px + 14, scena.clientWidth - 270)) + 'px';
    tip.style.top = Math.max(py - 80, 8) + 'px';
  }
  function zvyrazni(v: Veza) {
    if (aktVeza && aktVeza !== v) aktVeza.material.emissive.setHex(aktVeza.userData.em);
    v.material.emissive.setHex(0x8899aa); aktVeza = v;
    v.getWorldPosition(v3); v3.y = v.userData.h + 0.4; v3.project(kamera);
    tipUkaz(v, ((v3.x + 1) / 2) * scena.clientWidth, ((1 - v3.y) / 2) * scena.clientHeight);
    q('.s3-zoznam').querySelectorAll<HTMLLIElement>('li').forEach((li) => li.classList.toggle('akt', li.dataset.k === v.userData.x.n));
  }
  const ray = new THREE.Raycaster(), mys = new THREE.Vector2();
  const zasah = (e: PointerEvent) => {
    const r = platno.getBoundingClientRect();
    mys.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mys, kamera);
    return ray.intersectObjects(veze.filter((v) => !v.material.transparent))[0]?.object as Veza | undefined;
  };
  platno.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || e.buttons) return;
    const v = zasah(e);
    if (v) { const r = platno.getBoundingClientRect(); zvyrazni(v); tipUkaz(v, e.clientX - r.left, e.clientY - r.top); }
    else { tip.hidden = true; if (aktVeza) { aktVeza.material.emissive.setHex(aktVeza.userData.em); aktVeza = null; } }
  });
  let dole: [number, number] | null = null;
  const stopOtacanie = () => { ovl.autoRotate = false; q('[data-a="otacat"]').setAttribute('aria-pressed', 'false'); };
  platno.addEventListener('pointerdown', (e) => { dole = [e.clientX, e.clientY]; stopOtacanie(); });
  platno.addEventListener('pointerup', (e) => {
    if (!dole || Math.hypot(e.clientX - dole[0], e.clientY - dole[1]) > 6) return;
    const v = zasah(e);
    if (v) { if (aktObl !== v.userData.x.obl) vyberOblast(v.userData.x.obl); zvyrazni(v); q('.s3-zoznam li.akt')?.scrollIntoView({ block: 'nearest' }); }
  });
  platno.addEventListener('pointerleave', () => (tip.hidden = true));
  ovl.addEventListener('start', () => (ciel = null));
  q('[data-a="celok"]').addEventListener('click', () => vyberOblast(null));
  q('[data-a="median"]').addEventListener('click', (e) => { const b = e.currentTarget as HTMLElement; const z = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(z)); medPlochy.forEach((o) => (o.visible = z)); });
  q('[data-a="otacat"]').addEventListener('click', (e) => { ovl.autoRotate = !ovl.autoRotate; (e.currentTarget as HTMLElement).setAttribute('aria-pressed', String(ovl.autoRotate)); });

  // beh
  const velkost = () => {
    const w = scena.clientWidth, h = scena.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); kamera.aspect = w / h; kamera.fov = w < 600 ? 58 : 42; kamera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(velkost); ro.observe(scena);
  kamera.position.set(0, 30, 34); ovl.target.set(0, 1.5, 0); velkost(); zoznam();
  let beh = true, raf = 0;
  const snimka = (t: number) => {
    if (!beh) return;
    for (const v of veze) {
      const k = reduce ? 1 : Math.min(1, Math.max(0, (t - v.userData.start) / 650));
      const h = Math.max(0.001, v.userData.h * (1 - Math.pow(1 - k, 3)));
      v.scale.y = h; v.position.y = 0.18 + h / 2;
    }
    if (ciel) { kamera.position.lerp(ciel.poz, 0.07); ovl.target.lerp(ciel.terc, 0.07); if (kamera.position.distanceTo(ciel.poz) < 0.05) ciel = null; }
    ovl.update(); renderer.render(svet, kamera);
    const w = scena.clientWidth, hh = scena.clientHeight;
    for (const { b, s } of stitky) {
      s.g.getWorldPosition(v3); v3.y = s.max + 1.1; v3.project(kamera);
      const vid = v3.z < 1 && Math.abs(v3.x) < 1.1 && Math.abs(v3.y) < 1.1;
      b.hidden = !vid;
      if (vid) { b.style.left = ((v3.x + 1) / 2) * w + 'px'; b.style.top = ((1 - v3.y) / 2) * hh + 'px'; }
    }
    raf = requestAnimationFrame(snimka);
  };
  raf = requestAnimationFrame(snimka);
  zrus = () => {
    beh = false; cancelAnimationFrame(raf); ro.disconnect(); ovl.dispose();
    svet.traverse((o) => { const x = o as THREE.Mesh; x.geometry?.dispose(); (x.material as THREE.Material | undefined)?.dispose?.(); });
    renderer.dispose(); zrus = null;
  };
}

export function zrus3D() { zrus?.(); }
