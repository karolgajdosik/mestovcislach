// Dátové štúdio – „Odkiaľ sú čísla“: vrstvový model pôvodu dát (Obec → Oblasti → Ukazovatele → Zdroje).
// Kreslí sa do obyčajného 2D plátna s vlastnou perspektívou – funguje aj bez WebGL (firemné PC) a bez three.js.
// Kliknutie na zdroj, oblasť alebo ukazovateľ rozsvieti len jeho cestu k obci.
import type { Ukaz3D } from './studio3d';
import { vekUdaja, CERSTVOST, type Cerstvost } from './studio-data';

export type ModelPovodu = { nazov: string; podnazov: string; oblasti: string[]; u: Ukaz3D[] };
type Uzol = { id: number; typ: 'obec' | 'oblast' | 'ukaz' | 'zdroj'; i: number; n: string; x: number; y: number; z: number; farba: string; r: number };

const FARBY = ['#ff8a5c', '#c9a0ff', '#ffd166', '#6ee7a8', '#5cb8ff', '#ff7eb6', '#9be15d', '#7dd3fc', '#f5c26b', '#b8c2d2', '#4dd4c6'];
const esc = (t: string) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
// inštitúcia zo zápisu zdroja („ŠÚ SR, 2025“ → „ŠÚ SR“)
export const institucia = (z?: string) => {
  const t = (z || 'iný zdroj').trim();
  if (t.startsWith('Sčítanie')) return 'ŠÚ SR – sčítanie 2021';
  if (t.includes('Pamiatkový')) return 'Pamiatkový úrad SR';
  return t.split(',')[0].trim();
};

let zrusPredch: (() => void) | null = null;
export function zrusPovod() { zrusPredch?.(); }

export function zobrazPovod(el: HTMLElement, m: ModelPovodu) {
  zrusPredch?.();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const zdroje = [...new Set(m.u.map((x) => institucia(x.z)))].sort((a, b) => m.u.filter((x) => institucia(x.z) === b).length - m.u.filter((x) => institucia(x.z) === a).length);
  const zdrojU = m.u.map((x) => zdroje.indexOf(institucia(x.z)));
  // vek údaja (farba ukazovateľov pri zapnutom „Vek údajov“)
  const VEK = m.u.map((x) => vekUdaja(x.z));
  let vekZap = true;
  const farbaUk = (k: number) => (vekZap ? CERSTVOST[VEK[k].c].f : FARBY[m.u[k].obl % FARBY.length]);
  const rokyZdroja = (ks: number[]) => { const r = ks.map((k) => VEK[k].rok).filter((x): x is number => x != null); if (!r.length) return 'priebežne'; const a = Math.min(...r), b = Math.max(...r); return a === b ? String(a) : `${a} – ${b}`; };
  const pouziteObl = [...new Set(m.u.map((x) => x.obl))].sort((a, b) => a - b);

  el.innerHTML = `
    <div class="s3-plocha">
      <div class="s3-scena p3-scena">
        <canvas aria-label="Vrstvový model pôvodu dát: ${esc(m.nazov)}. Rovnaké údaje sú v paneli vedľa."></canvas>
        <div class="s3-stitky"></div>
        <div class="s3-tip" hidden></div>
        <span class="s3-navod">ťahaním otáčate a nakláňate · kolieskom alebo dvoma prstami približujete</span>
        <div class="s3-ovl"><button type="button" data-a="celok">Celá obec</button><button type="button" data-a="otacat" aria-pressed="${!reduce}">Otáčať</button><button type="button" data-a="vek" aria-pressed="true">Vek údajov</button></div>
      </div>
      <aside class="s3-panel">
        <div class="p3-detail"></div>
        <div class="p3-legenda" aria-label="Vek údajov"></div>
        <div><h3 class="s3-nadpis">Zdroje <small>počet ukazovateľov</small></h3><div class="p3-zdroje"></div></div>
      </aside>
    </div>`;
  const q = <T extends Element = HTMLElement>(s: string) => el.querySelector(s) as unknown as T;
  const scena = q('.s3-scena'), platno = q<HTMLCanvasElement>('canvas'), ctx = platno.getContext('2d')!, tip = q('.s3-tip'), kont = q('.s3-stitky');

  // ---------- vrstvy, uzly, hrany ----------
  const VRSTVY = [{ n: 'Obec', y: 9.5, r: 3.2 }, { n: 'Oblasti', y: 6.2, r: 8.5 }, { n: 'Ukazovatele', y: 2.9, r: 12 }, { n: 'Zdroje', y: -0.4, r: 9.5 }];
  const uzly: Uzol[] = [];
  const pridaj = (u: Omit<Uzol, 'id'>) => { const x = { ...u, id: uzly.length } as Uzol; uzly.push(x); return x; };
  const OBEC = pridaj({ typ: 'obec', i: 0, n: m.nazov, x: 0, y: VRSTVY[0].y, z: 0, farba: '#ff3b4e', r: 7 });
  const OBL = new Map<number, Uzol>();
  pouziteObl.forEach((oi, j) => { const a = (j / pouziteObl.length) * Math.PI * 2; OBL.set(oi, pridaj({ typ: 'oblast', i: oi, n: m.oblasti[oi], x: Math.cos(a) * 7, y: VRSTVY[1].y, z: Math.sin(a) * 7, farba: FARBY[oi % FARBY.length], r: 5 })); });
  const UK: Uzol[] = [];
  pouziteObl.forEach((oi, j) => {
    const zoz = m.u.map((x, k) => [x, k] as const).filter(([x]) => x.obl === oi);
    const a0 = ((j - 0.42) / pouziteObl.length) * Math.PI * 2, a1 = ((j + 0.42) / pouziteObl.length) * Math.PI * 2;
    zoz.forEach(([x, k], t) => {
      const f = zoz.length > 1 ? t / (zoz.length - 1) : 0.5, a = a0 + (a1 - a0) * f, r = VRSTVY[2].r * (t % 2 ? 0.7 : 0.88);
      UK[k] = pridaj({ typ: 'ukaz', i: k, n: x.n, x: Math.cos(a) * r, y: VRSTVY[2].y, z: Math.sin(a) * r, farba: farbaUk(k), r: 2.4 });
    });
  });
  const ZDR = zdroje.map((n, i) => { const a = (i / zdroje.length) * Math.PI * 2 + 0.2; return pridaj({ typ: 'zdroj', i, n, x: Math.cos(a) * 7.6, y: VRSTVY[3].y, z: Math.sin(a) * 7.6, farba: '#38d9f5', r: 5 }); });
  const HRANY: [number, number][] = [];
  OBL.forEach((o) => HRANY.push([OBEC.id, o.id]));
  m.u.forEach((x, k) => { HRANY.push([OBL.get(x.obl)!.id, UK[k].id]); HRANY.push([UK[k].id, ZDR[zdrojU[k]].id]); });

  // ---------- výber cesty ----------
  let vyber: Uzol = OBEC, svieti = { hr: new Set<number>(), uz: new Set<number>() };
  function cesta(u: Uzol) {
    const hr = new Set<number>(), uz = new Set<number>([u.id]);
    const daj = (i: number) => { hr.add(i); uz.add(HRANY[i][0]); uz.add(HRANY[i][1]); };
    if (u.typ === 'obec') { HRANY.forEach((_, i) => daj(i)); return { hr, uz }; }
    HRANY.forEach(([a, b], i) => { if ((u.typ !== 'zdroj' && (a === u.id || b === u.id)) || (u.typ === 'zdroj' && b === u.id)) daj(i); });
    const typ = (id: number) => uzly[id].typ;
    if (u.typ !== 'oblast') [...uz].filter((id) => typ(id) === 'ukaz').forEach((id) => HRANY.forEach(([a, b], i) => { if (b === id && typ(a) === 'oblast') daj(i); }));
    if (u.typ === 'oblast') [...uz].filter((id) => typ(id) === 'ukaz').forEach((id) => HRANY.forEach(([a, b], i) => { if (a === id && typ(b) === 'zdroj') daj(i); }));
    [...uz].filter((id) => typ(id) === 'oblast').forEach((id) => HRANY.forEach(([a, b], i) => { if (b === id && a === OBEC.id) daj(i); }));
    return { hr, uz };
  }

  // ---------- projekcia (vlastná perspektíva) ----------
  let W = 0, H = 0, dpr = 1, uhol = 0.5, otacat = !reduce, zoom = 1, fit = 1, posun = 0;
  const D = 34;
  let sklon = 0.5; const STRED_Y = 4.4; // náklon: ťahanie hore/dole
  const velkost = () => { W = scena.clientWidth; H = scena.clientHeight; dpr = Math.min(devicePixelRatio, 2); platno.width = W * dpr; platno.height = H * dpr; };
  const ro = new ResizeObserver(velkost); ro.observe(scena); velkost();
  const proj = (x: number, y: number, z: number): [number, number, number] => {
    const xr = x * Math.cos(uhol) - z * Math.sin(uhol), zr = x * Math.sin(uhol) + z * Math.cos(uhol);
    const yy = y - STRED_Y, y2 = yy * Math.cos(sklon) - zr * Math.sin(sklon), z2 = yy * Math.sin(sklon) + zr * Math.cos(sklon);
    const hl = D - z2, f = Math.min(W, H * 1.5) * fit * zoom;
    return [W / 2 + (xr * f) / hl, H * 0.5 + (posun - y2 / hl) * f, hl];
  };

  // ---------- štítky ----------
  type Stitok = { b: HTMLElement; x: number; y: number; z: number; vrstva?: number };
  let stitky: Stitok[] = [];
  function stitkyPostav() {
    kont.textContent = ''; stitky = [];
    VRSTVY.forEach((v, i) => {
      const b = document.createElement('span'); b.className = 'p3-vrstva';
      b.innerHTML = `${v.n}<small>${[1, OBL.size, m.u.length, zdroje.length][i]}</small>`; kont.appendChild(b);
      stitky.push({ b, x: 0, y: v.y, z: 0, vrstva: v.r + 1.6 });
    });
    const t = document.createElement('span'); t.className = 'p3-uzol p3-tu'; t.textContent = 'Tu ste'; kont.appendChild(t); stitky.push({ b: t, x: 0, y: VRSTVY[0].y, z: 0 });
    const ukazov = [...svieti.uz].filter((id) => uzly[id].typ === 'ukaz').length;
    for (const u of uzly) {
      if (u.typ === 'obec') continue;
      if (vyber.typ !== 'obec' && !svieti.uz.has(u.id)) continue;
      if (u.typ === 'ukaz' && (vyber.typ === 'obec' || ukazov > 24)) continue;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'p3-uzol'; b.style.setProperty('--f', u.farba);
      b.textContent = u.n; b.addEventListener('click', () => { stop(); zvyrazni(u); });
      kont.appendChild(b); stitky.push({ b, x: u.x, y: u.y, z: u.z });
    }
  }
  function stitkyPohni() {
    for (const s of stitky) {
      let p: [number, number, number];
      if (s.vrstva) { // ľavý okraj disku na obrazovke
        let naj: [number, number, number] = [Infinity, 0, 0];
        for (let k = 0; k < 48; k++) { const a = (k / 48) * Math.PI * 2, q2 = proj(Math.cos(a) * s.vrstva, s.y, Math.sin(a) * s.vrstva); if (q2[0] < naj[0]) naj = q2; }
        p = naj;
      } else p = proj(s.x, s.y, s.z);
      const vid = p[0] > -40 && p[0] < W + 40 && p[1] > -20 && p[1] < H + 20;
      s.b.hidden = !vid;
      if (vid) { s.b.style.left = Math.max(s.vrstva ? s.b.offsetWidth + 8 : 0, p[0]) + 'px'; s.b.style.top = p[1] + 'px'; }
    }
  }

  // ---------- kreslenie ----------
  const rgba = (hex: string, a: number) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  let beh = true, raf = 0, posl = performance.now();
  const kresli = (t: number) => {
    if (!beh) return;
    const dt = Math.min(50, t - posl); posl = t;
    if (otacat) uhol += dt * 0.00009;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    // disky (a ich obrys na obrazovke – podľa neho sa model vmestí do plochy)
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    VRSTVY.forEach((v, i) => {
      ctx.beginPath();
      for (let k = 0; k <= 96; k++) {
        const a = (k / 96) * Math.PI * 2, [px, py] = proj(Math.cos(a) * (v.r + 1.6), v.y, Math.sin(a) * (v.r + 1.6)); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py);
      }
      ctx.fillStyle = `rgba(92,184,255,${0.045 + i * 0.012})`; ctx.fill();
      ctx.strokeStyle = 'rgba(92,124,255,0.45)'; ctx.lineWidth = 1; ctx.stroke();
    });
    // vmestenie: celý model pri zoom 1 zaberie ~80 % výšky (resp. šírky bez miesta na štítky vrstiev), stred mierne pod stredom plochy
    if (W > 0 && y1 > y0) {
      const f = Math.min(W, H * 1.5) * fit * zoom, k = Math.min((0.8 * H) / (y1 - y0), ((W - (W < 520 ? 0 : Math.min(200, W * 0.28))) * (W < 520 ? 1.02 : 0.92)) / (x1 - x0));
      fit = Math.max(0.2, Math.min(4, fit * zoom * k)); // zoom ostáva navrch
      posun = posun - ((y0 + y1) / 2 - H * 0.53) / f;
    }
    const vsetko = vyber.typ === 'obec';
    // hrany: najprv vypnuté, potom svietiace
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(30,48,76,0.55)';
    ctx.beginPath();
    HRANY.forEach(([a, b], i) => { if (svieti.hr.has(i)) return; const A = uzly[a], B = uzly[b], pa = proj(A.x, A.y, A.z), pb = proj(B.x, B.y, B.z); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); });
    ctx.stroke();
    ctx.lineWidth = vsetko ? 0.8 : 1.6;
    HRANY.forEach(([a, b], i) => {
      if (!svieti.hr.has(i)) return;
      const A = uzly[a], B = uzly[b], f = A.typ === 'ukaz' ? A.farba : B.farba;
      const pa = proj(A.x, A.y, A.z), pb = proj(B.x, B.y, B.z);
      ctx.strokeStyle = rgba(f, vsetko ? 0.35 : 0.95); ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
    });
    // uzly zozadu dopredu
    const zor = uzly.map((u) => ({ u, p: proj(u.x, u.y, u.z) })).sort((a, b) => b.p[2] - a.p[2]);
    for (const { u, p } of zor) {
      const zap = svieti.uz.has(u.id), r = (u.r * 34) / p[2];
      ctx.globalAlpha = zap ? 1 : 0.18;
      if (zap && u.typ !== 'ukaz') { ctx.shadowColor = u.farba; ctx.shadowBlur = 12; }
      ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(1.5, r), 0, Math.PI * 2); ctx.fillStyle = u.farba; ctx.fill();
      ctx.shadowBlur = 0; ctx.globalAlpha = 1;
      if (u.typ === 'obec') { ctx.strokeStyle = '#ff3b4e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p[0], p[1], r + 6, 0, Math.PI * 2); ctx.stroke(); }
    }
    stitkyPohni();
    raf = requestAnimationFrame(kresli);
  };

  // ---------- panel ----------
  const riadok = (k: number) => { const x = m.u[k]; return `<li data-k="${k}" style="--f:${farbaUk(k)}" title="${esc(VEK[k].text)}"><span><i></i>${esc(x.n)}${vekZap && VEK[k].rok ? ` <small>${VEK[k].rok}</small>` : ''}</span><span>${esc(x.v)}</span></li>`; };
  function legenda() {
    const lg = q('.p3-legenda'); lg.hidden = !vekZap;
    const poc = (c: Cerstvost) => VEK.filter((v) => v.c === c).length;
    lg.innerHTML = `<b>Vek údajov</b>` + (Object.keys(CERSTVOST) as Cerstvost[]).filter((c) => poc(c)).map((c) => `<span><i style="background:${CERSTVOST[c].f}"></i>${CERSTVOST[c].n} <small>${poc(c)}</small></span>`).join('');
  }
  function panel(u: Uzol) {
    const d = q('.p3-detail');
    if (u.typ === 'obec') d.innerHTML = `<p class="p3-typ">Odkiaľ sú čísla</p><b class="p3-nazov" translate="no">${esc(m.nazov)}</b><p>${esc(m.podnazov)} · ${m.u.length} ukazovateľov v ${OBL.size} oblastiach zo ${zdroje.length} zdrojov.</p><p>Kliknite na zdroj, oblasť alebo ukazovateľ – rozsvieti sa len jeho cesta k obci.</p>`;
    else if (u.typ === 'oblast') {
      const ks = m.u.map((x, k) => [x, k] as const).filter(([x]) => x.obl === u.i).map(([, k]) => k);
      d.innerHTML = `<p class="p3-typ" style="color:${u.farba}">Oblasť</p><b class="p3-nazov">${esc(u.n)}</b><p>${ks.length} ukazovateľov · zdroje: ${esc([...new Set(ks.map((k) => zdroje[zdrojU[k]]))].join(', '))}</p><ul class="p3-zoz">${ks.map(riadok).join('')}</ul>`;
    } else if (u.typ === 'ukaz') {
      const x = m.u[u.i];
      d.innerHTML = `<p class="p3-typ" style="color:${u.farba}">Ukazovateľ · ${esc(m.oblasti[x.obl])}</p><b class="p3-nazov">${esc(x.n)}</b><p class="p3-hodnota">${esc(x.v)}</p>${x.opis ? `<p>${esc(x.opis)}</p>` : ''}<p>Zdroj: <b>${esc(x.z || zdroje[zdrojU[u.i]])}</b></p><p class="p3-vek"><i style="background:${CERSTVOST[VEK[u.i].c].f}"></i>${esc(VEK[u.i].text)}</p>`;
    } else {
      const ks = m.u.map((_, k) => k).filter((k) => zdrojU[k] === u.i);
      d.innerHTML = `<p class="p3-typ">Zdroj</p><b class="p3-nazov">${esc(u.n)}</b><p>Roky údajov: <b>${rokyZdroja(ks)}</b></p><p>${ks.length} ukazovateľov v oblastiach: ${esc([...new Set(ks.map((k) => m.oblasti[m.u[k].obl]))].join(', '))}</p><ul class="p3-zoz">${ks.map(riadok).join('')}</ul>`;
    }
    d.querySelectorAll<HTMLLIElement>('li[data-k]').forEach((li) => li.addEventListener('click', () => zvyrazni(UK[Number(li.dataset.k)])));
  }
  const zbox = q('.p3-zdroje');
  zdroje.forEach((n, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.i = String(i);
    const ks = m.u.map((_, k) => k).filter((k) => zdrojU[k] === i);
    b.innerHTML = `${esc(n)}<small>${ks.length}</small>`; b.title = `roky údajov: ${rokyZdroja(ks)}`;
    b.addEventListener('click', () => { stop(); zvyrazni(vyber.typ === 'zdroj' && vyber.i === i ? OBEC : ZDR[i]); });
    zbox.appendChild(b);
  });
  function zvyrazni(u: Uzol) {
    vyber = u; svieti = cesta(u);
    stitkyPostav(); panel(u);
    zbox.querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.setAttribute('aria-pressed', String(u.typ === 'zdroj' && Number(b.dataset.i) === u.i)));
  }

  // ---------- interakcia ----------
  const najblizsi = (px: number, py: number) => {
    let naj: Uzol | undefined, d = 14;
    for (const u of uzly) { if (vyber.typ !== 'obec' && !svieti.uz.has(u.id)) continue; const p = proj(u.x, u.y, u.z), dd = Math.hypot(p[0] - px, p[1] - py); if (dd < d) { d = dd; naj = u; } }
    return naj;
  };
  const rel = (e: PointerEvent | WheelEvent) => { const r = platno.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
  const stop = () => { otacat = false; q('[data-a="otacat"]').setAttribute('aria-pressed', 'false'); };
  // gestá: jeden prst/myš = otáčanie (vodorovne) a náklon (zvisle), dva prsty = priblíženie
  const prsty = new Map<number, [number, number]>();
  let dole: [number, number] | null = null, stiep = 0, viacPrstov = false;
  const vzd = () => { const [a, b] = [...prsty.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  platno.addEventListener('pointerdown', (e) => {
    prsty.set(e.pointerId, [e.clientX, e.clientY]); platno.setPointerCapture(e.pointerId); stop();
    if (prsty.size === 1) { dole = [e.clientX, e.clientY]; viacPrstov = false; } else { viacPrstov = true; stiep = vzd(); }
  });
  platno.addEventListener('pointermove', (e) => {
    const pred = prsty.get(e.pointerId);
    if (pred && e.buttons) {
      prsty.set(e.pointerId, [e.clientX, e.clientY]); tip.hidden = true;
      if (prsty.size >= 2) { const d = vzd(); if (stiep > 0) zoom = Math.max(0.6, Math.min(2.6, zoom * (d / stiep))); stiep = d; return; }
      uhol -= (e.clientX - pred[0]) * 0.008;
      sklon = Math.max(0.12, Math.min(1.1, sklon + (e.clientY - pred[1]) * 0.004));
      return;
    }
    if (e.pointerType !== 'mouse') return;
    const [x, y] = rel(e), u = najblizsi(x, y);
    if (!u) { tip.hidden = true; platno.style.cursor = 'grab'; return; }
    const hod = u.typ === 'ukaz' ? ` · ${m.u[u.i].v}` : '';
    tip.innerHTML = `<b>${esc(u.n)}</b><span class="s3-p">${{ obec: 'obec', oblast: 'oblasť', ukaz: 'ukazovateľ', zdroj: 'zdroj údajov' }[u.typ]}${esc(hod)}</span>`;
    tip.hidden = false; tip.style.left = Math.min(x + 14, W - 270) + 'px'; tip.style.top = Math.max(y - 50, 8) + 'px'; platno.style.cursor = 'pointer';
  });
  const pusti = (e: PointerEvent) => { prsty.delete(e.pointerId); stiep = prsty.size === 2 ? vzd() : 0; };
  platno.addEventListener('pointercancel', pusti);
  platno.addEventListener('pointerup', (e) => {
    pusti(e);
    if (viacPrstov || !dole || Math.hypot(e.clientX - dole[0], e.clientY - dole[1]) > 6) return;
    const [x, y] = rel(e), u = najblizsi(x, y);
    zvyrazni(u && u !== vyber ? u : OBEC);
  });
  platno.addEventListener('pointerleave', () => (tip.hidden = true));
  const koliesko = (e: WheelEvent) => { e.preventDefault(); zoom = Math.max(0.6, Math.min(2.6, zoom * (e.deltaY < 0 ? 1.08 : 0.92))); };
  platno.addEventListener('wheel', koliesko, { passive: false });
  q('[data-a="celok"]').addEventListener('click', () => zvyrazni(OBEC));
  q('[data-a="vek"]').addEventListener('click', (e) => {
    vekZap = !vekZap; (e.currentTarget as HTMLElement).setAttribute('aria-pressed', String(vekZap));
    m.u.forEach((_, k) => (UK[k].farba = farbaUk(k)));
    legenda(); zvyrazni(vyber);
  });
  legenda();
  q('[data-a="otacat"]').addEventListener('click', (e) => { otacat = !otacat; (e.currentTarget as HTMLElement).setAttribute('aria-pressed', String(otacat)); });

  zvyrazni(OBEC);
  raf = requestAnimationFrame(kresli);
  zrusPredch = () => { beh = false; cancelAnimationFrame(raf); ro.disconnect(); platno.removeEventListener('wheel', koliesko); zrusPredch = null; };
  return { zrus: () => zrusPredch?.() };
}
