// Dátové štúdio – „Susedia“: vybraná obec a jej najbližší susedia na mape ako veže (výška = poradie v rámci Slovenska).
// Kreslí sa do 2D plátna s vlastnou perspektívou (ako „Odkiaľ sú čísla“) – funguje aj bez WebGL a bez three.js.
// Poloha z /data/studio/obce.json (súradnice obce; okres a kraj = priemer polôh ich obcí).

export type Miesto = { n: string; kod: string; dx: number; dy: number; km: number; ja: boolean; v: string; p: number | null; h: number | null };
export type ModelSusedov = { nazov: string; ukazovatel: string; opis?: string; slovo: string; miesta: Miesto[] };
type Moznosti = { otvor: (kod: string) => void; porovnaj: (kod: string) => void };

const esc = (t: string) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const FARBA_A = '#38d9f5', FARBA_S = '#8fa3bf', FARBA_V = '#f5a524';

let zrusPredch: (() => void) | null = null;
export function zrusSusedov() { zrusPredch?.(); }

export function zobrazSusedov(el: HTMLElement, m: ModelSusedov, opt: Moznosti) {
  zrusPredch?.();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maxKm = Math.max(3, ...m.miesta.map((x) => x.km));
  const R = 10, mierkaKm = R / maxKm;
  const krok = [1, 2, 5, 10, 20, 25, 50, 100].find((k) => maxKm / k <= 4) ?? 100;
  const veze = m.miesta.map((x, i) => ({
    ...x, i, x: x.dx * mierkaKm, z: -x.dy * mierkaKm, w: x.ja ? 0.62 : 0.46,
    vyska: x.p == null ? 0.1 : 0.4 + (x.p / 100) * 4.6,
  }));
  const poradie = [...veze].sort((a, b) => (b.h ?? -Infinity) - (a.h ?? -Infinity));
  const sUdajom = poradie.filter((v) => v.h != null).length;

  el.innerHTML = `
    <div class="s3-plocha">
      <div class="s3-scena">
        <canvas tabindex="0" aria-label="Mapa: ${esc(m.nazov)} a ${veze.length - 1} najbližších susedov, výška veže podľa ukazovateľa ${esc(m.ukazovatel)}. Rovnaké údaje sú v zozname vedľa."></canvas>
        <div class="s3-stitky"></div>
        <div class="s3-tip" hidden></div>
        <span class="s3-navod">ťahaním otáčate a nakláňate · kolieskom alebo dvoma prstami približujete</span>
        <div class="s3-ovl"><button type="button" data-a="celok">Celý pohľad</button><button type="button" data-a="otacat" aria-pressed="${!reduce}">Otáčať</button></div>
      </div>
      <aside class="s3-panel">
        <div class="s3-obec"><b translate="no">${esc(m.nazov)} a susedia</b><span>${esc(m.ukazovatel)} · výška veže = vyššie ako koľko % ${esc(m.slovo)} Slovenska</span></div>
        <div class="su-akcie" hidden></div>
        <ol class="su-zoz">${poradie.map((v) => `<li data-i="${v.i}" tabindex="0" class="${v.ja ? 'ja' : ''}"><span class="po">${v.h == null ? '–' : poradie.indexOf(v) + 1 + '.'}</span><span class="n" translate="no">${esc(v.n)}<small>${v.ja ? 'vybrané' : `${v.km < 10 ? v.km.toFixed(1).replace('.', ',') : Math.round(v.km)} km`}</small></span><span class="v">${esc(v.v)}</span></li>`).join('')}</ol>
        <p class="pozn">${sUdajom} z ${veze.length} miest má údaj. Kliknite na vežu alebo riadok – môžete sa tam presunúť alebo ho porovnať.</p>
      </aside>
    </div>`;
  const q = <T extends Element = HTMLElement>(s: string) => el.querySelector(s) as unknown as T;
  const scena = q('.s3-scena'), platno = q<HTMLCanvasElement>('canvas'), ctx = platno.getContext('2d')!, tip = q('.s3-tip'), kont = q('.s3-stitky');

  // ---------- projekcia ----------
  let W = 0, H = 0, dpr = 1, uhol = 0.35, sklon = 0.62, otacat = !reduce, zoom = 1, fit = 1, posun = 0;
  const D = 34;
  const velkost = () => { W = scena.clientWidth; H = scena.clientHeight; dpr = Math.min(devicePixelRatio, 2); platno.width = W * dpr; platno.height = H * dpr; };
  const ro = new ResizeObserver(velkost); ro.observe(scena); velkost();
  const proj = (x: number, y: number, z: number): [number, number, number] => {
    const xr = x * Math.cos(uhol) - z * Math.sin(uhol), zr = x * Math.sin(uhol) + z * Math.cos(uhol);
    const yy = y - 1.5, y2 = yy * Math.cos(sklon) - zr * Math.sin(sklon), z2 = yy * Math.sin(sklon) + zr * Math.cos(sklon);
    const hl = D - z2, f = Math.min(W, H * 1.5) * fit * zoom;
    return [W / 2 + (xr * f) / hl, H * 0.5 + (posun - y2 / hl) * f, hl];
  };

  // ---------- štítky ----------
  const stitky = veze.map((v) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'su-stitok' + (v.ja ? ' ja' : '');
    b.innerHTML = `${esc(v.n)}<small>${esc(v.v)}</small>`; b.setAttribute('translate', 'no');
    b.addEventListener('click', () => { stop(); vyber(v.i); });
    kont.appendChild(b); return b;
  });

  // ---------- výber ----------
  let akt: number | null = null;
  const akcie = q('.su-akcie');
  function vyber(i: number | null) {
    akt = i;
    el.querySelectorAll('.su-zoz li').forEach((li) => li.classList.toggle('akt', Number((li as HTMLElement).dataset.i) === i));
    stitky.forEach((b, k) => b.classList.toggle('akt', k === i));
    const v = i == null ? null : veze[i];
    akcie.hidden = !v || v.ja;
    if (v && !v.ja) {
      akcie.innerHTML = `<b translate="no">${esc(v.n)}</b><span>${esc(v.v)}${v.p != null ? ` · vyššie ako ${v.p} % ${esc(m.slovo)}` : ''}</span><div><button type="button" class="s3-tl" data-a="otvor">Prejsť sem</button><button type="button" class="s3-tl" data-a="porovnaj">Porovnať v 3D</button></div>`;
      akcie.querySelector('[data-a="otvor"]')!.addEventListener('click', () => opt.otvor(v.kod));
      akcie.querySelector('[data-a="porovnaj"]')!.addEventListener('click', () => opt.porovnaj(v.kod));
    }
    el.querySelector('.su-zoz li.akt')?.scrollIntoView({ block: 'nearest' });
  }
  el.querySelectorAll<HTMLLIElement>('.su-zoz li').forEach((li) => {
    const i = Number(li.dataset.i);
    li.addEventListener('click', () => { stop(); vyber(i); });
    li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); stop(); vyber(i); } });
  });

  // ---------- kreslenie ----------
  const rgba = (hex: string, a: number) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  const tien = (hex: string, k: number, a: number) => { const n = parseInt(hex.slice(1), 16), f = (c: number) => Math.round(Math.min(255, c * k)); return `rgba(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)},${a})`; };
  let beh = true, raf = 0, posl = performance.now();
  const kresli = (t: number) => {
    if (!beh) return;
    const dt = Math.min(50, t - posl); posl = t;
    if (otacat) uhol += dt * 0.00008;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    // zem: kruhy po krok km
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    const kruh = (r: number) => { ctx.beginPath(); for (let k = 0; k <= 96; k++) { const a = (k / 96) * Math.PI * 2, [px, py] = proj(Math.cos(a) * r, 0, Math.sin(a) * r); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); } };
    kruh(R + 1.4); ctx.fillStyle = 'rgba(92,184,255,0.05)'; ctx.fill(); ctx.strokeStyle = 'rgba(92,124,255,0.45)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.font = '11px ui-monospace, monospace'; ctx.fillStyle = 'rgba(143,155,173,0.85)';
    for (let km = krok; km <= maxKm + 0.01; km += krok) {
      const r = km * mierkaKm; kruh(r); ctx.strokeStyle = 'rgba(92,124,255,0.18)'; ctx.setLineDash([4, 5]); ctx.stroke(); ctx.setLineDash([]);
      const [px, py] = proj(r, 0, 0); ctx.fillText(`${km} km`, px + 4, py - 3);
    }
    // sever
    { const [ax, ay] = proj(0, 0, -(R + 1.4)), [bx, by] = proj(0, 0, -(R + 2.6)); ctx.strokeStyle = 'rgba(233,238,245,0.5)'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); ctx.fillStyle = 'rgba(233,238,245,0.7)'; ctx.fillText('S', bx - 3, by - 4); }
    // vmestenie (zem + najvyššia veža)
    for (const v of veze) { const [px, py] = proj(v.x, v.vyska + 0.9, v.z); y0 = Math.min(y0, py - 24); x0 = Math.min(x0, px - 40); x1 = Math.max(x1, px + 40); }
    if (W > 0 && y1 > y0) {
      const f = Math.min(W, H * 1.5) * fit * zoom, k = Math.min((0.86 * H) / (y1 - y0), (0.96 * W) / (x1 - x0));
      fit = Math.max(0.2, Math.min(4, fit * zoom * k));
      posun = posun - ((y0 + y1) / 2 - H * 0.52) / f;
    }
    // veže zozadu dopredu
    const cu = Math.cos(uhol), su = Math.sin(uhol);
    const zor = veze.map((v) => ({ v, d: proj(v.x, 0, v.z)[2] })).sort((a, b) => b.d - a.d);
    for (const { v } of zor) {
      const farba = akt === v.i ? FARBA_V : v.ja ? FARBA_A : FARBA_S, h = v.vyska, w = v.w;
      const rohy = [[-w, -w], [w, -w], [w, w], [-w, w]].map(([a, b]) => [v.x + a, v.z + b]);
      const dole = rohy.map(([x, z]) => proj(x, 0, z)), hore = rohy.map(([x, z]) => proj(x, h, z));
      const alfa = v.p == null ? 0.35 : 1;
      // bočné steny otočené ku kamere (normála po otočení má kladné z)
      const normaly = [[0, -1], [1, 0], [0, 1], [-1, 0]];
      normaly.forEach(([nx, nz], k) => {
        const zr = nx * su + nz * cu; if (zr <= 0) return;
        const k2 = (k + 1) % 4;
        ctx.beginPath(); ctx.moveTo(dole[k][0], dole[k][1]); ctx.lineTo(dole[k2][0], dole[k2][1]); ctx.lineTo(hore[k2][0], hore[k2][1]); ctx.lineTo(hore[k][0], hore[k][1]); ctx.closePath();
        ctx.fillStyle = tien(farba, 0.45 + 0.35 * Math.abs(nx * cu - nz * su), alfa);
        ctx.fill();
      });
      ctx.beginPath(); hore.forEach(([px, py], k) => (k ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath();
      ctx.fillStyle = rgba(farba, alfa); ctx.fill();
      if (v.ja || akt === v.i) { ctx.shadowColor = farba; ctx.shadowBlur = 14; ctx.strokeStyle = farba; ctx.lineWidth = 1.5; ctx.stroke(); ctx.shadowBlur = 0; }
      // štítok nad vežou
      const [lx, ly] = proj(v.x, h + 0.35, v.z), b = stitky[v.i];
      b.style.left = lx + 'px'; b.style.top = ly + 'px';
    }
    raf = requestAnimationFrame(kresli);
  };

  // ---------- interakcia ----------
  const najblizsia = (px: number, py: number) => {
    let naj: number | null = null, d = 22;
    for (const v of veze) {
      const a = proj(v.x, 0, v.z), b = proj(v.x, v.vyska, v.z);
      const t = Math.max(0, Math.min(1, ((px - a[0]) * (b[0] - a[0]) + (py - a[1]) * (b[1] - a[1])) / ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1)));
      const dd = Math.hypot(px - (a[0] + t * (b[0] - a[0])), py - (a[1] + t * (b[1] - a[1])));
      if (dd < d) { d = dd; naj = v.i; }
    }
    return naj;
  };
  const rel = (e: PointerEvent | WheelEvent) => { const r = platno.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
  const stop = () => { otacat = false; q('[data-a="otacat"]').setAttribute('aria-pressed', 'false'); };
  const prsty = new Map<number, [number, number]>();
  let dolu: [number, number] | null = null, stiep = 0, viac = false;
  const vzd = () => { const [a, b] = [...prsty.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  platno.addEventListener('pointerdown', (e) => {
    prsty.set(e.pointerId, [e.clientX, e.clientY]); platno.setPointerCapture(e.pointerId); stop();
    if (prsty.size === 1) { dolu = [e.clientX, e.clientY]; viac = false; } else { viac = true; stiep = vzd(); }
  });
  platno.addEventListener('pointermove', (e) => {
    const pred = prsty.get(e.pointerId);
    if (pred && e.buttons) {
      prsty.set(e.pointerId, [e.clientX, e.clientY]); tip.hidden = true;
      if (prsty.size >= 2) { const d = vzd(); if (stiep > 0) zoom = Math.max(0.6, Math.min(2.6, zoom * (d / stiep))); stiep = d; return; }
      uhol -= (e.clientX - pred[0]) * 0.008;
      sklon = Math.max(0.15, Math.min(1.25, sklon + (e.clientY - pred[1]) * 0.004));
      return;
    }
    if (e.pointerType !== 'mouse') return;
    const [x, y] = rel(e), i = najblizsia(x, y);
    if (i == null) { tip.hidden = true; platno.style.cursor = 'grab'; return; }
    const v = veze[i];
    tip.innerHTML = `<b translate="no">${esc(v.n)}</b><span class="s3-h">${esc(v.v)}</span><span class="s3-p">${v.p != null ? `vyššie ako ${v.p} % ${esc(m.slovo)} · ` : ''}${v.ja ? 'vybrané miesto' : `${Math.round(v.km)} km`}</span>`;
    tip.hidden = false; tip.style.left = Math.min(x + 14, W - 270) + 'px'; tip.style.top = Math.max(y - 60, 8) + 'px'; platno.style.cursor = 'pointer';
  });
  const pusti = (e: PointerEvent) => { prsty.delete(e.pointerId); stiep = prsty.size === 2 ? vzd() : 0; };
  platno.addEventListener('pointercancel', pusti);
  platno.addEventListener('pointerup', (e) => {
    pusti(e);
    if (viac || !dolu || Math.hypot(e.clientX - dolu[0], e.clientY - dolu[1]) > 6) return;
    const [x, y] = rel(e); vyber(najblizsia(x, y));
  });
  platno.addEventListener('pointerleave', () => (tip.hidden = true));
  const koliesko = (e: WheelEvent) => { e.preventDefault(); zoom = Math.max(0.6, Math.min(2.6, zoom * (e.deltaY < 0 ? 1.08 : 0.92))); };
  platno.addEventListener('wheel', koliesko, { passive: false });
  // klávesnica: ←/→ prechádza miestami podľa poradia, Enter otvorí, Escape zruší výber
  platno.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault(); stop();
      const i = akt == null ? -1 : poradie.findIndex((v) => v.i === akt), n = poradie.length;
      vyber(poradie[(i + (e.key === 'ArrowRight' ? 1 : n - 1) + (i < 0 && e.key === 'ArrowLeft' ? 1 : 0)) % n].i);
    } else if (e.key === 'Enter' && akt != null && !veze[akt].ja) opt.otvor(veze[akt].kod);
    else if (e.key === 'Escape') vyber(null);
  });
  q('[data-a="celok"]').addEventListener('click', () => { zoom = 1; vyber(null); });
  q('[data-a="otacat"]').addEventListener('click', (e) => { otacat = !otacat; (e.currentTarget as HTMLElement).setAttribute('aria-pressed', String(otacat)); });

  raf = requestAnimationFrame(kresli);
  zrusPredch = () => { beh = false; cancelAnimationFrame(raf); ro.disconnect(); platno.removeEventListener('wheel', koliesko); zrusPredch = null; };
  return { zrus: () => zrusPredch?.() };
}
