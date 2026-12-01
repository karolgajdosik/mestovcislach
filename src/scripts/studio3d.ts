// Dátové štúdio – záložka „3D obec“: obec ako mesto z čísel.
// 11 štvrtí = oblasti, veža = ukazovateľ, výška = percentil medzi obcami (koľko % obcí má nižšiu hodnotu).
// three.js sa načíta až pri otvorení záložky (dynamický import → samostatný súbor).
// Keď prehliadač nemá WebGL (firemné PC, vypnutá hardvérová akcelerácia), mesto sa nakreslí izometricky
// do obyčajného 2D plátna – rovnaké štvrte, veže, farby aj ovládanie.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type Ukaz3D = { obl: number; n: string; j: string; v: string; p: number; pocet: number; pozn?: string };
export type Model3D = { nazov: string; okres: string; url: string; oblasti: string[]; u: Ukaz3D[] };

const FARBY = ['#ff8a5c', '#c9a0ff', '#ffd166', '#6ee7a8', '#5cb8ff', '#ff7eb6', '#9be15d', '#7dd3fc', '#f5c26b', '#b8c2d2', '#4dd4c6'];
const HORE = '#38d9f5', DOLE = '#ff3b4e', SIVA = '#3a4556';
const vyska = (p: number) => 0.25 + (p / 100) * 7;
const extrem = (p: number) => (p >= 90 ? 'hore' : p <= 10 ? 'dole' : '');
const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const kratko = (n: string) => n.replace('Vzdelanie a spoločnosť', 'Spoločnosť').replace('Práca a podnikanie', 'Práca').replace('Peniaze obce', 'Peniaze').replace('Služby a vybavenosť', 'Služby').replace('Územie a príroda', 'Príroda').replace('Klíma a ovzdušie', 'Klíma').replace('Cestovný ruch', 'Turizmus');
const mix = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
const farbaVeze = (x: Ukaz3D) => { const e = extrem(x.p); return e === 'hore' ? HORE : e === 'dole' ? DOLE : mix(FARBY[x.obl % FARBY.length], SIVA, 0.35); };

// rozloženie mesta (spoločné pre WebGL aj izometrické kreslenie)
type Veza = { x: Ukaz3D; wx: number; wz: number; h: number; start: number };
type Stvrt = { i: number; cx: number; cz: number; uhol: number; sir: number; hl: number; max: number; veze: Veza[] };
function rozloz(m: Model3D) {
  const podla: Ukaz3D[][] = m.oblasti.map(() => []);
  m.u.forEach((x) => podla[x.obl]?.push(x));
  const N = m.oblasti.length, R = 15, krok = 1.25, t0 = performance.now();
  const stvrte: Stvrt[] = [];
  podla.forEach((zoz, i) => {
    if (!zoz.length) return;
    const uhol = (i / N) * Math.PI * 2 - Math.PI / 2;
    const st = Math.ceil(Math.sqrt(zoz.length)), rad = Math.ceil(zoz.length / st);
    const cx = Math.cos(uhol) * R, cz = Math.sin(uhol) * R, rot = -uhol + Math.PI / 2;
    const veze = [...zoz].sort((a, b) => b.p - a.p).map((x, j) => {
      const lx = (j % st) * krok - ((st - 1) * krok) / 2, lz = Math.floor(j / st) * krok - ((rad - 1) * krok) / 2;
      // rovnaká rotácia ako skupina v three.js (rotation.y = rot)
      return { x, wx: cx + lx * Math.cos(rot) + lz * Math.sin(rot), wz: cz - lx * Math.sin(rot) + lz * Math.cos(rot), h: vyska(x.p), start: t0 + j * 18 + i * 40 };
    });
    stvrte.push({ i, cx, cz, uhol, sir: st * krok + 0.6, hl: rad * krok + 0.6, max: Math.max(...veze.map((v) => v.h)), veze });
  });
  return { podla, stvrte };
}

// rozhranie pohľadu (WebGL alebo izometrický)
type Pohlad = {
  vyberOblast(i: number | null): void;
  zvyrazni(v: Veza | null): void;
  bodVeze(v: Veza): [number, number];
  zasah(px: number, py: number): Veza | undefined;
  median(z: boolean): void;
  otacat(z: boolean): void;
  zrus(): void;
};

let zrus: (() => void) | null = null;

function maWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

export function zobraz3D(el: HTMLElement, m: Model3D) {
  zrus?.();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ext = m.u.filter((x) => extrem(x.p)).length;
  const { podla, stvrte } = rozloz(m);
  el.innerHTML = `
    <div class="s3-plocha">
      <div class="s3-scena">
        <canvas aria-label="Model obce ${esc(m.nazov)}: štvrte podľa oblastí, veže podľa ukazovateľov. Rovnaké údaje sú v zozname vedľa."></canvas>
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
  const vsetkyVeze = stvrte.flatMap((s) => s.veze);
  let aktObl: number | null = null, aktVeza: Veza | null = null;

  // štítky štvrtí a tlačidlá oblastí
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

  // pohľad: WebGL, inak izometrické 2D plátno
  let pohlad: Pohlad;
  const umiestniStitok = (b: HTMLElement, xy: [number, number] | null) => {
    b.hidden = !xy;
    if (xy) { b.style.left = xy[0] + 'px'; b.style.top = xy[1] + 'px'; }
  };
  try {
    if (!maWebGL()) throw new Error('bez WebGL');
    pohlad = webgl(scena, platno, stvrte, vsetkyVeze, reduce, (proj) => stitky.forEach(({ b, s }) => umiestniStitok(b, proj(s.cx, s.max + 1.1, s.cz))));
  } catch {
    pohlad = izo(scena, platno, stvrte, vsetkyVeze, reduce, (proj) => stitky.forEach(({ b, s }) => umiestniStitok(b, proj(s.cx, s.max + 1.1, s.cz))));
    q('.s3-navod').textContent = 'zjednodušené zobrazenie (prehliadač nemá 3D grafiku) · ťahaním otáčate';
  }

  function vyberOblast(i: number | null) {
    aktObl = i;
    stitky.forEach(({ b, s }) => b.setAttribute('aria-pressed', String(s.i === i)));
    obl.querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.i) === i)));
    pohlad.vyberOblast(i);
    zoznam();
  }

  // panel
  const riadok = (x: Ukaz3D, sOblastou: boolean) => {
    const e = extrem(x.p), f = e === 'hore' ? 'var(--data)' : e === 'dole' ? 'var(--accent)' : FARBY[x.obl % FARBY.length];
    return `<li data-k="${esc(x.n)}" style="--f:${f}"><span class="n">${esc(x.n)}</span><span class="v">${esc(x.v)}</span><span class="s3-pruh"><i style="left:calc(${x.p}% - 1.5px)"></i></span><span class="s3-pp">${sOblastou ? esc(kratko(m.oblasti[x.obl])) + ' · ' : ''}vyššie ako ${x.p} % obcí${x.pozn ? ' · ' + esc(x.pozn) : ''}</span></li>`;
  };
  function zoznam() {
    const z = q('.s3-zoznam'), h = q('.s3-nadpis');
    if (aktObl === null) {
      h.innerHTML = 'Čím je obec výnimočná <small>najviac odlišné od mediánu</small>';
      z.innerHTML = [...m.u].sort((a, b) => Math.abs(b.p - 50) - Math.abs(a.p - 50)).slice(0, 12).map((x) => riadok(x, true)).join('');
    } else {
      const zz = m.u.filter((x) => x.obl === aktObl).sort((a, b) => b.p - a.p);
      h.innerHTML = `${esc(m.oblasti[aktObl])} <small>${zz.length} ukazovateľov</small>`;
      z.innerHTML = zz.map((x) => riadok(x, false)).join('');
    }
    z.querySelectorAll<HTMLLIElement>('li').forEach((li) => {
      const v = vsetkyVeze.find((w) => w.x.n === li.dataset.k);
      li.addEventListener('mouseenter', () => v && zvyrazni(v));
      li.addEventListener('click', () => v && zvyrazni(v));
    });
  }

  function tipUkaz(v: Veza, px: number, py: number) {
    const x = v.x;
    tip.innerHTML = `<b>${esc(x.n)}</b><span class="s3-h">${esc(x.v)}</span><span class="s3-p">${esc(m.oblasti[x.obl])} · vyššie ako ${x.p} % z ${x.pocet.toLocaleString('sk-SK')} obcí${x.pozn ? `<br>${esc(x.pozn)}` : ''}</span>`;
    tip.hidden = false;
    tip.style.left = Math.max(8, Math.min(px + 14, scena.clientWidth - 270)) + 'px';
    tip.style.top = Math.max(py - 80, 8) + 'px';
  }
  function zvyrazni(v: Veza | null, px?: number, py?: number) {
    aktVeza = v; pohlad.zvyrazni(v);
    if (!v) { tip.hidden = true; return; }
    const [x, y] = px === undefined ? pohlad.bodVeze(v) : [px, py!];
    tipUkaz(v, x, y);
    q('.s3-zoznam').querySelectorAll<HTMLLIElement>('li').forEach((li) => li.classList.toggle('akt', li.dataset.k === v.x.n));
  }
  const rel = (e: PointerEvent) => { const r = platno.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
  platno.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || e.buttons) return;
    const [x, y] = rel(e); const v = pohlad.zasah(x, y);
    if (v) zvyrazni(v, x, y); else if (aktVeza) zvyrazni(null);
  });
  let dole: [number, number] | null = null;
  platno.addEventListener('pointerdown', (e) => { dole = [e.clientX, e.clientY]; pohlad.otacat(false); q('[data-a="otacat"]').setAttribute('aria-pressed', 'false'); });
  platno.addEventListener('pointerup', (e) => {
    if (!dole || Math.hypot(e.clientX - dole[0], e.clientY - dole[1]) > 6) return;
    const [x, y] = rel(e); const v = pohlad.zasah(x, y);
    if (v) { if (aktObl !== v.x.obl) vyberOblast(v.x.obl); zvyrazni(v); q('.s3-zoznam li.akt')?.scrollIntoView({ block: 'nearest' }); }
  });
  platno.addEventListener('pointerleave', () => (tip.hidden = true));
  q('[data-a="celok"]').addEventListener('click', () => vyberOblast(null));
  q('[data-a="median"]').addEventListener('click', (e) => { const b = e.currentTarget as HTMLElement; const z = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(z)); pohlad.median(z); });
  q('[data-a="otacat"]').addEventListener('click', (e) => { const b = e.currentTarget as HTMLElement; const z = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(z)); pohlad.otacat(z); });
  zoznam();
  zrus = () => { pohlad.zrus(); zrus = null; };
}

export function zrus3D() { zrus?.(); }

// ---------------- WebGL (three.js) ----------------
function webgl(scena: HTMLElement, platno: HTMLCanvasElement, stvrte: Stvrt[], vsetky: Veza[], reduce: boolean, stitky: (proj: (x: number, y: number, z: number) => [number, number] | null) => void): Pohlad {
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
  type M = THREE.Mesh<THREE.BoxGeometry, THREE.MeshStandardMaterial>;
  const meshe = new Map<Veza, M>(); const medPlochy: THREE.Object3D[] = [];
  for (const s of stvrte) {
    const g = new THREE.Group(); g.position.set(s.cx, 0, s.cz); g.rotation.y = -s.uhol + Math.PI / 2; svet.add(g);
    const farba = new THREE.Color(FARBY[s.i % FARBY.length]);
    const dG = new THREE.BoxGeometry(s.sir, 0.18, s.hl);
    const d = new THREE.Mesh(dG, new THREE.MeshStandardMaterial({ color: 0x111722, roughness: 0.9 })); d.position.y = 0.09; g.add(d);
    const ok = new THREE.LineSegments(new THREE.EdgesGeometry(dG), new THREE.LineBasicMaterial({ color: farba, transparent: true, opacity: 0.55 })); ok.position.y = 0.09; g.add(ok);
    const mG = new THREE.PlaneGeometry(s.sir - 0.1, s.hl - 0.1);
    const med = new THREE.Mesh(mG, new THREE.MeshBasicMaterial({ color: 0xe9eef5, transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false }));
    med.rotation.x = -Math.PI / 2; med.position.y = vyska(50) + 0.18; g.add(med); medPlochy.push(med);
    const mo = new THREE.LineSegments(new THREE.EdgesGeometry(mG), new THREE.LineDashedMaterial({ color: 0x8f9bad, dashSize: 0.25, gapSize: 0.2, transparent: true, opacity: 0.5 }));
    mo.rotation.x = -Math.PI / 2; mo.position.y = med.position.y; mo.computeLineDistances(); g.add(mo); medPlochy.push(mo);
  }
  for (const v of vsetky) {
    const e = extrem(v.x.p);
    const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(farbaVeze(v.x)), emissive: e === 'hore' ? 0x0e5f70 : e === 'dole' ? 0x6b0f1a : 0x000000, roughness: 0.55, metalness: 0.1 });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1, 0.9), mat) as M;
    mesh.rotation.y = -stvrte.find((s) => s.i === v.x.obl)!.uhol + Math.PI / 2;
    mesh.position.set(v.wx, 0.18, v.wz); mesh.scale.y = 0.001; mesh.userData = { v, em: mat.emissive.getHex() };
    svet.add(mesh); meshe.set(v, mesh);
  }
  let ciel: { poz: THREE.Vector3; terc: THREE.Vector3 } | null = null, akt: M | null = null;
  const v3 = new THREE.Vector3();
  ovl.addEventListener('start', () => (ciel = null));
  const proj = (x: number, y: number, z: number): [number, number] | null => {
    v3.set(x, y, z).project(kamera);
    if (v3.z >= 1 || Math.abs(v3.x) > 1.1 || Math.abs(v3.y) > 1.1) return null;
    return [((v3.x + 1) / 2) * scena.clientWidth, ((1 - v3.y) / 2) * scena.clientHeight];
  };
  const velkost = () => { const w = scena.clientWidth, h = scena.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); kamera.aspect = w / h; kamera.fov = w < 600 ? 58 : 42; kamera.updateProjectionMatrix(); };
  const ro = new ResizeObserver(velkost); ro.observe(scena);
  kamera.position.set(0, 30, 34); ovl.target.set(0, 1.5, 0); velkost();
  let beh = true, raf = 0;
  const snimka = (t: number) => {
    if (!beh) return;
    for (const [v, mesh] of meshe) {
      const k = reduce ? 1 : Math.min(1, Math.max(0, (t - v.start) / 650));
      const h = Math.max(0.001, v.h * (1 - Math.pow(1 - k, 3)));
      mesh.scale.y = h; mesh.position.y = 0.18 + h / 2;
    }
    if (ciel) { kamera.position.lerp(ciel.poz, 0.07); ovl.target.lerp(ciel.terc, 0.07); if (kamera.position.distanceTo(ciel.poz) < 0.05) ciel = null; }
    ovl.update(); renderer.render(svet, kamera); stitky(proj);
    raf = requestAnimationFrame(snimka);
  };
  raf = requestAnimationFrame(snimka);
  const ray = new THREE.Raycaster(), mys = new THREE.Vector2();
  return {
    vyberOblast(i) {
      for (const [v, mesh] of meshe) { const t = i !== null && v.x.obl !== i; mesh.material.transparent = t; mesh.material.opacity = t ? 0.18 : 1; }
      if (i === null) ciel = { poz: new THREE.Vector3(0, 30, 34), terc: new THREE.Vector3(0, 1.5, 0) };
      else { const s = stvrte.find((x) => x.i === i)!; const c = new THREE.Vector3(s.cx, 0, s.cz); const smer = c.clone().normalize(); ciel = { poz: c.clone().add(smer.multiplyScalar(11)).setY(9.5), terc: c.clone().setY(2.5) }; }
    },
    zvyrazni(v) {
      if (akt) akt.material.emissive.setHex(akt.userData.em);
      akt = v ? meshe.get(v)! : null;
      akt?.material.emissive.setHex(0x8899aa);
    },
    bodVeze(v) { return proj(v.wx, v.h + 0.4, v.wz) ?? [scena.clientWidth / 2, scena.clientHeight / 2]; },
    zasah(px, py) {
      mys.set((px / platno.clientWidth) * 2 - 1, -(py / platno.clientHeight) * 2 + 1);
      ray.setFromCamera(mys, kamera);
      const o = ray.intersectObjects([...meshe.values()].filter((x) => !x.material.transparent))[0]?.object as M | undefined;
      return o?.userData.v;
    },
    median(z) { medPlochy.forEach((o) => (o.visible = z)); },
    otacat(z) { ovl.autoRotate = z; },
    zrus() {
      beh = false; cancelAnimationFrame(raf); ro.disconnect(); ovl.dispose();
      svet.traverse((o) => { const x = o as THREE.Mesh; x.geometry?.dispose(); (x.material as THREE.Material | undefined)?.dispose?.(); });
      renderer.dispose();
    },
  };
}

// ---------------- izometrické 2D plátno (bez WebGL) ----------------
function izo(scena: HTMLElement, platno: HTMLCanvasElement, stvrte: Stvrt[], vsetky: Veza[], reduce: boolean, stitky: (proj: (x: number, y: number, z: number) => [number, number] | null) => void): Pohlad {
  const ctx = platno.getContext('2d')!;
  let W = 0, H = 0, dpr = 1;
  let uhol = 0.6, k = 9, cx = 0, cz = 0, sklon = 0.55; // otočenie, mierka (px na jednotku), stred, sklon pohľadu
  let ciel: { k: number; cx: number; cz: number; zakl: number } | null = null;
  let zakl = 0.56; // výška „zeme“ na obrazovke (pri priblížení nižšie, aby sa zmestili vysoké veže)
  let otacat = !reduce, ukazMedian = true, vybrana: number | null = null, akt: Veza | null = null;
  const velkost = () => {
    W = scena.clientWidth; H = scena.clientHeight; dpr = Math.min(devicePixelRatio, 2);
    platno.width = W * dpr; platno.height = H * dpr;
    if (!ciel && vybrana === null) k = Math.min(W, H * 1.6) / 46;
  };
  const ro = new ResizeObserver(velkost); ro.observe(scena); velkost();
  const proj = (x: number, y: number, z: number): [number, number] => {
    const dx = x - cx, dz = z - cz;
    const rx = dx * Math.cos(uhol) - dz * Math.sin(uhol), rz = dx * Math.sin(uhol) + dz * Math.cos(uhol);
    return [W / 2 + rx * k, H * zakl + rz * k * sklon - y * k * 0.85];
  };
  const hlbka = (x: number, z: number) => { const dx = x - cx, dz = z - cz; return dx * Math.sin(uhol) + dz * Math.cos(uhol); };
  type Tvar = { v: Veza; poly: [number, number][][] };
  let tvary: Tvar[] = [];
  const poly = (b: [number, number][], fill: string, stroke?: string, alpha = 1) => {
    ctx.globalAlpha = alpha; ctx.beginPath(); b.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
    ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); } ctx.globalAlpha = 1;
  };
  // obdĺžnik otočený o rot okolo (x0,z0) vo výške y
  const roh = (x0: number, z0: number, a: number, b: number, rot: number, y: number) =>
    [[-a, -b], [a, -b], [a, b], [-a, b]].map(([lx, lz]) => proj(x0 + lx * Math.cos(rot) + lz * Math.sin(rot), y, z0 - lx * Math.sin(rot) + lz * Math.cos(rot)));
  const rotStvrte = (s: Stvrt) => -s.uhol + Math.PI / 2;
  const tmave = (hex: string, t: number) => mix(hex, '#07090d', t);
  let beh = true, raf = 0, t0 = performance.now(), posl = t0;
  const kresli = (t: number) => {
    if (!beh) return;
    const dt = Math.min(50, t - posl); posl = t;
    if (otacat) uhol += dt * 0.00012;
    if (ciel) { k += (ciel.k - k) * 0.08; cx += (ciel.cx - cx) * 0.08; cz += (ciel.cz - cz) * 0.08; zakl += (ciel.zakl - zakl) * 0.08; if (Math.abs(ciel.k - k) < 0.01 && Math.hypot(ciel.cx - cx, ciel.cz - cz) < 0.01) ciel = null; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    // podlaha – mriežka
    ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
    for (let g = -40; g <= 40; g += 4) {
      let a = proj(g, 0, -40), b = proj(g, 0, 40); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke();
      a = proj(-40, 0, g); b = proj(40, 0, g); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke();
    }
    // dosky štvrtí
    for (const s of stvrte) {
      const al = vybrana === null || vybrana === s.i ? 1 : 0.35;
      poly(roh(s.cx, s.cz, s.sir / 2, s.hl / 2, rotStvrte(s), 0.18), '#111722', mix(FARBY[s.i % FARBY.length], '#111722', 0.4), al);
    }
    // veže zozadu dopredu
    tvary = [];
    const zor = [...vsetky].sort((a, b) => hlbka(a.wx, a.wz) - hlbka(b.wx, b.wz));
    for (const v of zor) {
      const s = stvrte.find((x) => x.i === v.x.obl)!, rot = rotStvrte(s);
      const kk = reduce ? 1 : Math.min(1, Math.max(0, (t - v.start) / 650)); const h = v.h * (1 - Math.pow(1 - kk, 3));
      const dno = roh(v.wx, v.wz, 0.45, 0.45, rot, 0.18), vrch = roh(v.wx, v.wz, 0.45, 0.45, rot, 0.18 + h);
      const f = farbaVeze(v.x), al = vybrana === null || vybrana === v.x.obl ? 1 : 0.16;
      const steny: [number, number][][] = [];
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4; const st: [number, number][] = [dno[i], dno[j], vrch[j], vrch[i]];
        // viditeľná stena: ide v smere hodinových ručičiek na obrazovke
        const plocha = (st[1][0] - st[0][0]) * (st[2][1] - st[0][1]) - (st[2][0] - st[0][0]) * (st[1][1] - st[0][1]);
        if (plocha < 0) { steny.push(st); poly(st, tmave(f, 0.25 + (i % 2) * 0.18), undefined, al); }
      }
      poly(vrch, v === akt ? '#ffffff' : f, 'rgba(0,0,0,0.25)', al);
      if (extrem(v.x.p) && al === 1) { ctx.shadowColor = f; ctx.shadowBlur = 10; poly(vrch, f, undefined, 0.6); ctx.shadowBlur = 0; }
      if (al === 1) tvary.push({ v, poly: [vrch, ...steny] });
    }
    // hladina mediánu
    if (ukazMedian) {
      ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(143,155,173,0.55)';
      for (const s of stvrte) {
        if (vybrana !== null && vybrana !== s.i) continue;
        const r = roh(s.cx, s.cz, s.sir / 2 - 0.05, s.hl / 2 - 0.05, rotStvrte(s), vyska(50) + 0.18);
        poly(r, 'rgba(233,238,245,0.06)'); ctx.beginPath(); r.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    stitky((x, y, z) => { const p = proj(x, y, z); return p[0] < -20 || p[0] > W + 20 || p[1] < -10 || p[1] > H + 10 ? null : p; });
    raf = requestAnimationFrame(kresli);
  };
  raf = requestAnimationFrame(kresli);
  // ťahanie = otáčanie, koliesko = priblíženie
  let tah: number | null = null;
  const dole = (e: PointerEvent) => { tah = e.clientX; platno.setPointerCapture(e.pointerId); ciel = null; };
  const pohyb = (e: PointerEvent) => { if (tah === null || !e.buttons) return; uhol += (e.clientX - tah) * 0.008; tah = e.clientX; };
  const hore = () => { tah = null; };
  const koliesko = (e: WheelEvent) => { e.preventDefault(); k = Math.max(4, Math.min(60, k * (e.deltaY < 0 ? 1.1 : 0.9))); ciel = null; };
  platno.addEventListener('pointerdown', dole); platno.addEventListener('pointermove', pohyb); platno.addEventListener('pointerup', hore); platno.addEventListener('wheel', koliesko, { passive: false });
  const vnutri = (px: number, py: number, p: [number, number][]) => {
    let in_ = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > py) !== (p[j][1] > py) && px < ((p[j][0] - p[i][0]) * (py - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) in_ = !in_;
    return in_;
  };
  return {
    vyberOblast(i) {
      vybrana = i;
      if (i === null) ciel = { k: Math.min(W, H * 1.6) / 46, cx: 0, cz: 0, zakl: 0.56 };
      else { const s = stvrte.find((x) => x.i === i)!; ciel = { k: Math.min(W / 16, H / 11), cx: s.cx, cz: s.cz, zakl: 0.78 }; }
    },
    zvyrazni(v) { akt = v; },
    bodVeze(v) { return proj(v.wx, v.h + 0.4, v.wz); },
    zasah(px, py) { for (let i = tvary.length - 1; i >= 0; i--) if (tvary[i].poly.some((p) => vnutri(px, py, p))) return tvary[i].v; return undefined; },
    median(z) { ukazMedian = z; },
    otacat(z) { otacat = z; },
    zrus() { beh = false; cancelAnimationFrame(raf); ro.disconnect(); platno.removeEventListener('wheel', koliesko); },
  };
}
