// Dátové štúdio – „Odkiaľ sú čísla“ ako RIEKY DÁT.
// V strede je kvet obce (lupeň = oblasť, bublina = ukazovateľ, vzdialenosť od stredu = percentil – rovnako ako v štúdiu).
// Po okraji sú pramene – inštitúcie, ktoré čísla dodávajú (veľkosť = počet ukazovateľov). Z prameňa tečú prúdy
// do bublín; farba prúdu = vek údaja. Prejdenie / ťuknutie na prameň alebo bublinu rozsvieti len jej cestu.
// Kreslí sa do obyčajného 2D plátna – funguje aj bez WebGL (firemné PC) a bez three.js.
import type { Ukaz3D } from './studio3d';
import { vekUdaja, CERSTVOST, type Cerstvost } from './studio-data';

export type ModelPovodu = { nazov: string; podnazov: string; oblasti: string[]; u: Ukaz3D[] };

const FARBY = ['#ff8a5c', '#c9a0ff', '#ffd166', '#6ee7a8', '#5cb8ff', '#ff7eb6', '#9be15d', '#7dd3fc', '#f5c26b', '#b8c2d2', '#4dd4c6'];
const VEKY: Cerstvost[] = ['nove', 'stredne', 'stare', 'priebezne'];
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

type Zdroj = { n: string; ks: number[]; a: number; rok: number | null; x: number; y: number; r: number };
type Vyber = { z: number } | { k: number } | null;

export function zobrazPovod(el: HTMLElement, m: ModelPovodu) {
  zrusPredch?.();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const U = m.u, NT = U.length;
  const VEK = U.map((x) => vekUdaja(x.z));
  const pouziteObl = [...new Set(U.map((x) => x.obl))].sort((a, b) => a - b);

  // ---------- uhly kvetu (rovnaké rozloženie ako kvet v štúdiu: najvyššie hodnoty v strede lupeňa) ----------
  const GAP = 2.2, SLOTS = NT + pouziteObl.length * GAP, SL = (Math.PI * 2) / SLOTS;
  const ANG = new Float32Array(NT);
  const LUPENE: { obl: number; ord: number[] }[] = [];
  { let s = 0; for (const oi of pouziteObl) {
    const ids = U.map((_, k) => k).filter((k) => U[k].obl === oi).sort((a, b) => U[b].p - U[a].p), ord: number[] = [];
    ids.forEach((k, i) => (i % 2 ? ord.push(k) : ord.unshift(k)));
    ord.forEach((k) => { ANG[k] = (s + 0.5) * SL; s++; });
    LUPENE.push({ obl: oi, ord }); s += GAP;
  } }

  // ---------- pramene (zdroje) ----------
  const ZDR: Zdroj[] = [...new Set(U.map((x) => institucia(x.z)))].map((n) => {
    const ks = U.map((_, k) => k).filter((k) => institucia(U[k].z) === n);
    let sx = 0, sy = 0; ks.forEach((k) => { sx += Math.sin(ANG[k]); sy += Math.cos(ANG[k]); });
    const roky = ks.map((k) => VEK[k].rok).filter((r): r is number => r != null);
    return { n, ks, a: Math.atan2(sx, sy), rok: roky.length ? Math.max(...roky) : null, x: 0, y: 0, r: 0 };
  }).sort((a, b) => b.ks.length - a.ks.length);
  { // rozostup prameňov po obvode
    const o = [...ZDR].sort((a, b) => a.a - b.a), min = (Math.PI * 2) / (ZDR.length * 1.15);
    if (o.length > 1) for (let it = 0; it < 200; it++) for (let i = 0; i < o.length; i++) {
      const A = o[i], B = o[(i + 1) % o.length]; let d = B.a - A.a; if (i === o.length - 1) d += Math.PI * 2;
      if (d < min) { const q = (min - d) / 2; A.a -= q; B.a += q; }
    }
  }
  const ZI = new Int16Array(NT); ZDR.forEach((z, i) => z.ks.forEach((k) => (ZI[k] = i)));
  const CAST: { k: number; o: number; s: number }[] = [];
  U.forEach((_, k) => { for (let i = 0; i < 3; i++) CAST.push({ k, o: Math.random(), s: 0.16 + Math.random() * 0.14 }); });
  const pocVek = (c: Cerstvost) => VEK.filter((v) => v.c === c).length;

  el.innerHTML = `
    <div class="s3-plocha">
      <div class="s3-scena rk-scena">
        <canvas tabindex="0" aria-label="Rieky dát: ${esc(m.nazov)} – ${NT} ukazovateľov zo ${ZDR.length} zdrojov. Rovnaké údaje sú v paneli vedľa."></canvas>
        <div class="s3-tip" hidden></div>
        <span class="s3-navod">prameň = inštitúcia · farba prúdu = vek údaja · ťuknite na prameň alebo bublinu</span>
      </div>
      <aside class="s3-panel">
        <div class="p3-detail"></div>
        <div class="rk-vek" role="group" aria-label="Vek údajov">${VEKY.filter((c) => pocVek(c)).map((c) => `<button type="button" data-c="${c}" aria-pressed="false"><i style="background:${CERSTVOST[c].f}"></i>${esc(CERSTVOST[c].n)}<small>${pocVek(c)}</small></button>`).join('')}</div>
        <div><h3 class="s3-nadpis">Zdroje <small>počet ukazovateľov</small></h3><ul class="rk-zdroje"></ul></div>
      </aside>
    </div>`;
  const q = <T extends Element = HTMLElement>(s: string) => el.querySelector(s) as unknown as T;
  const scena = q('.s3-scena'), platno = q<HTMLCanvasElement>('canvas'), ctx = platno.getContext('2d')!, tip = q('.s3-tip');
  const pismo = getComputedStyle(document.body).fontFamily || 'sans-serif';

  // ---------- rozloženie ----------
  let W = 0, H = 0, dpr = 1, cx = 0, cy = 0, rx = 0, ry = 0, Rf = 0, R0 = 0;
  const lay = () => {
    W = scena.clientWidth; H = scena.clientHeight; dpr = Math.min(devicePixelRatio, 2);
    platno.width = W * dpr; platno.height = H * dpr;
    cx = W / 2; cy = H / 2 - 8;
    const uzky = W < 560;
    rx = Math.min(W / 2 - (uzky ? 34 : 150), (H / 2) * 1.25); ry = Math.min(H / 2 - (uzky ? 40 : 52), rx * (uzky ? 1.45 : 1.05));
    Rf = Math.min(rx, ry) * (uzky ? 0.58 : 0.55); R0 = Rf * 0.2;
    ZDR.forEach((z) => { z.x = cx + Math.sin(z.a) * rx; z.y = cy - Math.cos(z.a) * ry; z.r = (uzky ? 4 : 5) + Math.sqrt(z.ks.length) * (uzky ? 2.4 : 3.2); });
    if (reduce) kresli(performance.now());
  };
  const ro = new ResizeObserver(lay); ro.observe(scena);
  const rB = (p: number) => R0 + (Math.max(0, Math.min(100, p)) / 100) * (Rf - R0);
  const bod = (a: number, r: number): [number, number] => [cx + Math.sin(a) * r, cy - Math.cos(a) * r];

  // ---------- stav ----------
  let hover: Vyber = null, vyber: Vyber = null, fVek: Cerstvost | null = null;
  const akt = () => hover ?? vyber;
  const svieti = (k: number) => {
    if (fVek && VEK[k].c !== fVek) return false;
    const h = akt(); if (!h) return true;
    return 'z' in h ? ZI[k] === h.z : h.k === k;
  };
  const zdrojSvieti = (i: number) => { const h = akt(); if (!h) return !fVek || ZDR[i].ks.some((k) => VEK[k].c === fVek); return 'z' in h ? h.z === i : ZI[h.k] === i; };

  // ---------- kreslenie ----------
  const t0 = performance.now();
  let beh = true, raf = 0;
  const krivka = new Float32Array(NT * 6);
  function kresli(now: number) {
    const t = (now - t0) / 1000, rast = reduce ? 1 : Math.min(1, t / 1.4), tok = reduce ? 0 : Math.min(1, Math.max(0, (t - 0.5) / 1.2));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const h = akt();
    // prúdy
    ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < NT; k++) {
      const z = ZDR[ZI[k]], [bx, by] = bod(ANG[k], rB(U[k].p) * rast), dA = Math.atan2(Math.sin(z.a - ANG[k]), Math.cos(z.a - ANG[k])), stred = ANG[k] + dA / 2;
      const [kx, ky] = [cx + Math.sin(stred) * (rx + Rf) * 0.45, cy - Math.cos(stred) * (ry + Rf) * 0.45];
      const sx = z.x - Math.sin(z.a) * z.r, sy = z.y + Math.cos(z.a) * z.r;
      krivka.set([sx, sy, kx, ky, bx, by], k * 6);
      const on = svieti(k);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(kx, ky, bx, by);
      ctx.strokeStyle = CERSTVOST[VEK[k].c].f + (on ? (h ? '99' : '3a') : '0b'); ctx.lineWidth = on && h ? 1.6 : 1; ctx.stroke();
    }
    if (tok > 0) for (const c of CAST) {
      if (!svieti(c.k)) continue;
      const u = (t * c.s + c.o) % 1, a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, d = u * u, o = c.k * 6;
      ctx.beginPath(); ctx.arc(a * krivka[o] + b * krivka[o + 2] + d * krivka[o + 4], a * krivka[o + 1] + b * krivka[o + 3] + d * krivka[o + 5], h ? 2.2 : 1.6, 0, 7);
      ctx.fillStyle = CERSTVOST[VEK[c.k].c].f + 'd0'; ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    // lupene kvetu
    for (const l of LUPENE) {
      const tlm = !l.ord.some(svieti);
      ctx.beginPath(); let [x, y] = bod(ANG[l.ord[0]] - SL * 0.5, R0); ctx.moveTo(x, y);
      for (const k of l.ord) { [x, y] = bod(ANG[k], R0 + (rB(U[k].p) - R0) * rast); ctx.lineTo(x, y); }
      [x, y] = bod(ANG[l.ord[l.ord.length - 1]] + SL * 0.5, R0); ctx.lineTo(x, y); ctx.closePath();
      const f = FARBY[l.obl % FARBY.length];
      ctx.fillStyle = f + (tlm ? '12' : '3c'); ctx.fill(); ctx.strokeStyle = f + (tlm ? '2a' : 'b0'); ctx.lineWidth = 1.2; ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(cx, cy, rB(50), 0, 7); ctx.setLineDash([4, 5]); ctx.strokeStyle = '#e9eef54d'; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
    // bubliny
    for (let k = 0; k < NT; k++) {
      const [x, y] = bod(ANG[k], rB(U[k].p) * rast), on = svieti(k), vel = h && 'k' in h && h.k === k;
      ctx.beginPath(); ctx.arc(x, y, vel ? 6 : 3.2, 0, 7); ctx.fillStyle = on ? FARBY[U[k].obl % FARBY.length] : '#2a3342'; ctx.fill();
      if (on) { ctx.strokeStyle = '#ffffffaa'; ctx.lineWidth = 0.8; ctx.stroke(); }
    }
    // pramene
    ZDR.forEach((z, i) => {
      const on = zdrojSvieti(i), r = z.r * (reduce ? 1 : 1 + 0.07 * Math.sin(t * 2 + i));
      const gr = ctx.createRadialGradient(z.x, z.y, 0, z.x, z.y, z.r * 2.4);
      gr.addColorStop(0, '#e9eef5' + (on ? 'b0' : '24')); gr.addColorStop(0.35, '#38d9f5' + (on ? '50' : '12')); gr.addColorStop(1, '#38d9f500');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(z.x, z.y, z.r * 2.4, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(z.x, z.y, r, 0, 7); ctx.fillStyle = '#0d1118'; ctx.fill(); ctx.strokeStyle = on ? '#38d9f5' : '#38d9f540'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = on ? '#e9eef5' : '#e9eef560';
      ctx.font = `600 ${z.r > 12 ? 12 : 10}px ${pismo}`; ctx.fillText(String(z.ks.length), z.x, z.y + 0.5);
      // názov: na mobile len väčšie a zvýraznené pramene
      const zvyr = h && on;
      if (W < 560 && !zvyr && z.ks.length < 4) return;
      const ox = Math.sin(z.a), oy = -Math.cos(z.a);
      ctx.font = `600 ${W < 560 ? 11 : 12}px ${pismo}`;
      const meno = z.n.length > 26 ? z.n.slice(0, 25) + '…' : z.n, w = ctx.measureText(meno).width;
      let lx = z.x + ox * (z.r + 8), ly = z.y + oy * (z.r + 11);
      let x0 = ox > 0.25 ? lx : ox < -0.25 ? lx - w : lx - w / 2;
      x0 = Math.max(4, Math.min(W - 4 - w, x0)); ly = Math.max(10, Math.min(H - 10, ly));
      ctx.textAlign = 'left'; ctx.lineWidth = 3; ctx.strokeStyle = '#07090dcc'; ctx.strokeText(meno, x0, ly);
      ctx.fillStyle = on ? '#e9eef5' : '#8f9bad80'; ctx.fillText(meno, x0, ly);
    });
    // názov obce v strede
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${W < 560 ? 13 : 15}px ${pismo}`;
    ctx.lineWidth = 4; ctx.strokeStyle = '#07090dd9'; ctx.strokeText(m.nazov, cx, cy); ctx.fillStyle = '#e9eef5'; ctx.fillText(m.nazov, cx, cy);
    ctx.textBaseline = 'alphabetic';
    if (beh && !reduce) raf = requestAnimationFrame(kresli);
  }
  const prekresli = () => { if (reduce) kresli(performance.now()); };

  // ---------- panel ----------
  const riadok = (k: number) => { const x = U[k]; return `<li data-k="${k}" style="--f:${CERSTVOST[VEK[k].c].f}" title="${esc(VEK[k].text)}"><span><i></i>${esc(x.n)}${VEK[k].rok ? ` <small>${VEK[k].rok}</small>` : ''}</span><span>${esc(x.v)}</span></li>`; };
  const rokyZdroja = (ks: number[]) => { const r = ks.map((k) => VEK[k].rok).filter((x): x is number => x != null); if (!r.length) return 'priebežne'; const a = Math.min(...r), b = Math.max(...r); return a === b ? String(a) : `${a} – ${b}`; };
  function panel() {
    const d = q('.p3-detail'), v = vyber;
    if (!v) {
      const stare = pocVek('stare');
      d.innerHTML = `<p class="p3-typ">Odkiaľ sú čísla</p><b class="p3-nazov" translate="no">${esc(m.nazov)}</b><p>${esc(m.podnazov)} · ${NT} ukazovateľov zo ${ZDR.length} zdrojov.</p><p>Každý prameň na okraji je jedna inštitúcia. Z neho tečú prúdy do bublín kvetu – farba prúdu hovorí, aký starý je údaj.${stare ? ` ${stare} čísel je starších ako 3 roky.` : ''}</p>`;
    } else if ('z' in v) {
      const z = ZDR[v.z];
      d.innerHTML = `<p class="p3-typ">Zdroj</p><b class="p3-nazov">${esc(z.n)}</b><p>Roky údajov: <b>${rokyZdroja(z.ks)}</b> · ${z.ks.length} ukazovateľov v oblastiach: ${esc([...new Set(z.ks.map((k) => m.oblasti[U[k].obl]))].join(', '))}</p><ul class="p3-zoz">${z.ks.map(riadok).join('')}</ul>`;
    } else {
      const x = U[v.k];
      d.innerHTML = `<p class="p3-typ" style="color:${FARBY[x.obl % FARBY.length]}">Ukazovateľ · ${esc(m.oblasti[x.obl])}</p><b class="p3-nazov">${esc(x.n)}</b><p class="p3-hodnota">${esc(x.v)}</p>${x.opis ? `<p>${esc(x.opis)}</p>` : ''}<p>Vyššie ako ${Math.round(x.p)} % porovnávaných miest.</p><p>Zdroj: <b>${esc(x.z || ZDR[ZI[v.k]].n)}</b></p><p class="p3-vek"><i style="background:${CERSTVOST[VEK[v.k].c].f}"></i>${esc(VEK[v.k].text)}</p>`;
    }
    if (v) d.insertAdjacentHTML('beforeend', '<button type="button" class="rk-spat">← celá obec</button>');
    d.querySelector('.rk-spat')?.addEventListener('click', () => vyber_(null));
    d.querySelectorAll<HTMLLIElement>('li[data-k]').forEach((li) => li.addEventListener('click', () => vyber_({ k: Number(li.dataset.k) })));
    zoz.querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.setAttribute('aria-pressed', String(!!v && 'z' in v && v.z === Number(b.dataset.i))));
  }
  const zoz = q('.rk-zdroje'), mx = ZDR[0]?.ks.length || 1;
  ZDR.forEach((z, i) => {
    const naj = VEKY.find((c) => z.ks.some((k) => VEK[k].c === c)) ?? 'priebezne';
    const li = document.createElement('li');
    li.innerHTML = `<button type="button" data-i="${i}" aria-pressed="false"><span>${esc(z.n)}<small>${z.rok ? `najnovší údaj ${z.rok}` : 'priebežne'}</small></span><span class="rk-pruh"><i style="width:${(z.ks.length / mx) * 100}%;background:${CERSTVOST[naj].f}"></i></span><b>${z.ks.length}</b></button>`;
    const b = li.querySelector('button')!;
    b.addEventListener('click', () => vyber_(vyber && 'z' in vyber && vyber.z === i ? null : { z: i }));
    b.addEventListener('mouseenter', () => { hover = { z: i }; prekresli(); });
    b.addEventListener('mouseleave', () => { hover = null; prekresli(); });
    zoz.appendChild(li);
  });
  q('.rk-vek').querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.addEventListener('click', () => {
    fVek = fVek === b.dataset.c ? null : (b.dataset.c as Cerstvost);
    q('.rk-vek').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String((x as HTMLElement).dataset.c === fVek)));
    prekresli();
  }));
  function vyber_(v: Vyber) { vyber = v; panel(); prekresli(); }

  // ---------- myš a dotyk ----------
  const najdi = (x: number, y: number): Vyber => {
    const z = ZDR.findIndex((s) => Math.hypot(s.x - x, s.y - y) < s.r + 8);
    if (z >= 0) return { z };
    let naj = -1, d = 14 * 14;
    for (let k = 0; k < NT; k++) { const [a, b] = bod(ANG[k], rB(U[k].p)), dd = (a - x) ** 2 + (b - y) ** 2; if (dd < d) { d = dd; naj = k; } }
    return naj >= 0 ? { k: naj } : null;
  };
  const rel = (e: PointerEvent) => { const r = platno.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
  platno.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const [x, y] = rel(e), h = najdi(x, y);
    hover = h; platno.style.cursor = h ? 'pointer' : 'default';
    if (!h) { tip.hidden = true; prekresli(); return; }
    if ('z' in h) { const z = ZDR[h.z]; tip.innerHTML = `<b>${esc(z.n)}</b><span class="s3-p">${z.ks.length} ukazovateľov · ${z.rok ? `najnovší údaj ${z.rok}` : 'priebežne'}</span>`; }
    else { const u = U[h.k]; tip.innerHTML = `<span class="s3-p">${esc(m.oblasti[u.obl])}</span><b>${esc(u.n)}</b><span class="s3-h">${esc(u.v)}</span><span class="s3-p">${esc(u.z || '')} · ${esc(VEK[h.k].text)}</span>`; }
    tip.hidden = false;
    tip.style.left = Math.max(8, Math.min(x + 14, W - 270)) + 'px'; tip.style.top = Math.max(8, Math.min(y + 14, H - 110)) + 'px';
    prekresli();
  });
  platno.addEventListener('pointerleave', () => { hover = null; tip.hidden = true; prekresli(); });
  platno.addEventListener('click', (e) => {
    const [x, y] = rel(e as PointerEvent), h = najdi(x, y);
    const rovnaky = h && vyber && JSON.stringify(h) === JSON.stringify(vyber);
    vyber_(rovnaky ? null : h);
  });
  platno.addEventListener('keydown', (e) => { if (e.key === 'Escape') vyber_(null); });

  lay(); panel();
  if (!reduce) raf = requestAnimationFrame(kresli);
  zrusPredch = () => { beh = false; cancelAnimationFrame(raf); ro.disconnect(); zrusPredch = null; };
  return { zrus: () => zrusPredch?.() };
}
