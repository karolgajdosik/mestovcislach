// Dátové štúdio – „Susedia“ ako LÚKA SUSEDOV.
// Vybrané miesto a jeho najbližší susedia ako malé dátové kvety na skutočných miestach mapy (sever hore).
// Lupeň = oblasť, dĺžka lupeňa = priemerný percentil ukazovateľov oblasti. Na prvý pohľad vidno, kto je podobný
// a kto vyčnieva; výber oblasti zvýrazní rovnaký lupeň vo všetkých kvetoch a zoradí podľa nej.
// Kreslí sa do 2D plátna – funguje aj bez WebGL a bez three.js.
// Poloha z /data/studio/obce.json (súradnice obce; okres a kraj = priemer polôh ich obcí).

export type Miesto = { n: string; kod: string; dx: number; dy: number; km: number; ja: boolean; av: (number | null)[] };
export type ModelSusedov = { nazov: string; slovo: string; oblasti: string[]; miesta: Miesto[] };
type Moznosti = { otvor: (kod: string) => void; porovnaj: (kod: string) => void };

const FARBY = ['#ff8a5c', '#c9a0ff', '#ffd166', '#6ee7a8', '#5cb8ff', '#ff7eb6', '#9be15d', '#7dd3fc', '#f5c26b', '#b8c2d2', '#4dd4c6'];
const esc = (t: string) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const km = (x: number) => `${x < 10 ? x.toFixed(1).replace('.', ',') : Math.round(x)} km`;
// kratšie názvy oblastí na čipy
const kratko = (t: string) => t.replace('Vzdelanie a spoločnosť', 'Spoločnosť').replace('Práca a podnikanie', 'Práca').replace('Peniaze obce', 'Peniaze')
  .replace('Služby a vybavenosť', 'Služby').replace('Územie a príroda', 'Príroda').replace('Klíma a ovzdušie', 'Klíma').replace('Cestovný ruch', 'Turizmus');

let zrusPredch: (() => void) | null = null;
export function zrusSusedov() { zrusPredch?.(); }

export function zobrazSusedov(el: HTMLElement, m: ModelSusedov, opt: Moznosti) {
  zrusPredch?.();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NO = m.oblasti.length;
  const ja = m.miesta.find((x) => x.ja) ?? m.miesta[0];
  // podobnosť tvaru kvetu s vybraným miestom (100 = rovnaké priemerné percentily vo všetkých oblastiach)
  const M = m.miesta.map((x, i) => {
    let d = 0, n = 0;
    x.av.forEach((v, oi) => { const w = ja.av[oi]; if (v != null && w != null) { d += Math.abs(v - w); n++; } });
    return { ...x, i, pod: n ? Math.round(100 - d / n) : null, X: 0, Y: 0, px: 0, py: 0, r: 0, rc: 0 };
  });
  const maOblast = m.oblasti.map((_, oi) => M.some((x) => x.av[oi] != null));

  el.innerHTML = `
    <div class="s3-plocha">
      <div class="s3-scena lk-scena">
        <canvas tabindex="0" aria-label="Lúka susedov: ${esc(m.nazov)} a ${M.length - 1} najbližších susedov ako dátové kvety na mape. Rovnaké údaje sú v zozname vedľa."></canvas>
        <div class="s3-tip" hidden></div>
        <span class="s3-navod">sever hore · lupeň = oblasť, dĺžka = priemerný percentil · ťuknite na kvet</span>
      </div>
      <aside class="s3-panel">
        <div class="s3-obec"><b translate="no">${esc(m.nazov)} a susedia</b><span class="lk-opis"></span></div>
        <div class="lk-obl" role="group" aria-label="Oblasť">${m.oblasti.map((o, oi) => maOblast[oi] ? `<button type="button" data-o="${oi}" aria-pressed="false"><i style="background:${FARBY[oi % FARBY.length]}"></i>${esc(kratko(o))}</button>` : '').join('')}</div>
        <div class="su-akcie" hidden></div>
        <ol class="su-zoz lk-zoz"></ol>
        <p class="pozn">Kliknite na kvet alebo riadok – môžete sa tam presunúť alebo ho porovnať s vybraným miestom.</p>
      </aside>
    </div>`;
  const q = <T extends Element = HTMLElement>(s: string) => el.querySelector(s) as unknown as T;
  const scena = q('.s3-scena'), platno = q<HTMLCanvasElement>('canvas'), ctx = platno.getContext('2d')!, tip = q('.s3-tip');
  const pismo = getComputedStyle(document.body).fontFamily || 'sans-serif';

  // ---------- rozloženie: mapa + rozostúpenie kvetov, aby sa neprekrývali ----------
  let W = 0, H = 0, dpr = 1, cx = 0, cy = 0, sc = 1, uzky = false;
  const maxDx = Math.max(1, ...M.map((x) => Math.abs(x.dx))), maxDy = Math.max(1, ...M.map((x) => Math.abs(x.dy)));
  const maxKm = Math.max(1, ...M.map((x) => x.km));
  const lay = () => {
    W = scena.clientWidth; H = scena.clientHeight; dpr = Math.min(devicePixelRatio, 2);
    platno.width = W * dpr; platno.height = H * dpr; uzky = W < 560;
    cx = W / 2; cy = H / 2 - 6;
    const mm = Math.min(W, H), r = mm * (uzky ? 0.072 : 0.055);
    sc = Math.min((W / 2 - r * 1.8) / maxDx, (H / 2 - r * 2.2 - 30) / maxDy);
    M.forEach((x) => { x.px = cx + x.dx * sc; x.py = cy - x.dy * sc; x.X = x.px; x.Y = x.py; x.r = x.ja ? r * 1.8 : r; x.rc = x.ja ? r * 1.9 : r * (uzky ? 1.7 : 2.5); });
    for (let it = 0; it < 300; it++) for (let a = 0; a < M.length; a++) for (let b = a + 1; b < M.length; b++) {
      const A = M[a], B = M[b], dx = B.X - A.X, dy = B.Y - A.Y, d = Math.hypot(dx, dy * 1.7) || 1, mn = A.rc + B.rc;
      if (d < mn) { const k = (mn - d) / d / 2; if (!A.ja) { A.X -= dx * k; A.Y -= dy * k; } if (!B.ja) { B.X += dx * k; B.Y += dy * k; } }
    }
    M.forEach((x) => { x.X = Math.max(x.r + 4, Math.min(W - x.r - 4, x.X)); x.Y = Math.max(x.r + 26, Math.min(H - x.r - 46, x.Y)); });
    if (reduce) kresli(performance.now());
  };
  const ro = new ResizeObserver(lay); ro.observe(scena);

  // ---------- stav ----------
  let fObl: number | null = null, hover: number | null = null, akt: number | null = null;
  const zvyr = () => hover ?? akt;

  // ---------- kreslenie ----------
  const t0 = performance.now();
  let beh = true, raf = 0;
  function kvet(x: (typeof M)[number], t: number, e: number) {
    const r = x.r * e, w = ((Math.PI * 2) / NO) * 0.78, h = zvyr(), on = h == null || h === x.i;
    ctx.save(); ctx.translate(x.X, x.Y); if (!reduce) ctx.rotate(Math.sin(t * 0.7 + x.i) * 0.05);
    x.av.forEach((v, oi) => {
      if (v == null) return;
      const a = (oi / NO) * Math.PI * 2, L = r * (0.22 + (0.78 * v) / 100), tlm = !on || (fObl != null && fObl !== oi);
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(Math.sin(a - w / 2) * L * 0.75, -Math.cos(a - w / 2) * L * 0.75, Math.sin(a) * L, -Math.cos(a) * L);
      ctx.quadraticCurveTo(Math.sin(a + w / 2) * L * 0.75, -Math.cos(a + w / 2) * L * 0.75, 0, 0);
      ctx.fillStyle = FARBY[oi % FARBY.length] + (tlm ? '22' : 'cc'); ctx.fill();
      if (!tlm && fObl === oi) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.stroke(); }
    });
    // kruh mediánu (50. percentil)
    ctx.beginPath(); ctx.arc(0, 0, r * 0.61, 0, 7); ctx.setLineDash([3, 4]); ctx.strokeStyle = '#e9eef540'; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(0, 0, Math.max(2.5, r * 0.12), 0, 7); ctx.fillStyle = x.ja ? '#38d9f5' : '#0d1118'; ctx.fill();
    ctx.strokeStyle = akt === x.i ? '#f5a524' : '#e9eef5'; ctx.lineWidth = akt === x.i ? 2 : 1; ctx.stroke();
    if (akt === x.i) { ctx.beginPath(); ctx.arc(0, 0, r * 1.05, 0, 7); ctx.strokeStyle = '#f5a52499'; ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.restore();
    // názov
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.font = `${x.ja ? 700 : 600} ${x.ja ? (uzky ? 13 : 15) : uzky ? 10.5 : 12}px ${pismo}`;
    const max = uzky ? 13 : 18, meno = !x.ja && x.n.length > max ? x.n.slice(0, max - 1) + '…' : x.n, ly = x.Y + r + (uzky ? 12 : 15);
    ctx.lineWidth = 3; ctx.strokeStyle = '#07090dcc'; ctx.strokeText(meno, x.X, ly);
    ctx.fillStyle = on ? (akt === x.i ? '#f5a524' : '#e9eef5') : '#e9eef560'; ctx.fillText(meno, x.X, ly);
    if (!x.ja && (!uzky || fObl != null)) {
      const pod = fObl != null ? (x.av[fObl] == null ? '–' : `${Math.round(x.av[fObl]!)} %`) : km(x.km);
      ctx.font = `${uzky ? 10 : 11}px ui-monospace, SFMono-Regular, Menlo, monospace`; ctx.fillStyle = on ? '#8f9bad' : '#8f9bad55';
      ctx.fillText(pod, x.X, ly + (uzky ? 11 : 13));
    }
  }
  function kresli(now: number) {
    const t = (now - t0) / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    // kruhy vzdialenosti
    const krok = [1, 2, 5, 10, 20, 25, 50, 100].find((k) => maxKm / k <= 2.5) ?? 100;
    ctx.font = '11px ui-monospace, SFMono-Regular, Menlo, monospace'; ctx.textAlign = 'left';
    for (let d = krok; d <= maxKm * 1.25; d += krok) {
      const r = d * sc; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.setLineDash([2, 6]); ctx.strokeStyle = '#8f9bad40'; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
      const lx = cx + r * 0.71 + 4, ly = cy - r * 0.71; if (lx < W - 40 && ly > 30) { ctx.fillStyle = '#8f9bad90'; ctx.fillText(`${d} km`, lx, ly); }
    }
    ctx.textAlign = 'center'; ctx.fillStyle = '#8f9bad90'; ctx.fillText('S ↑', W - 24, 22);
    // vlákna ku skutočnej polohe
    for (const x of M) if (Math.hypot(x.X - x.px, x.Y - x.py) > 4) {
      ctx.beginPath(); ctx.moveTo(x.px, x.py); ctx.lineTo(x.X, x.Y); ctx.strokeStyle = '#8f9bad40'; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.arc(x.px, x.py, 2, 0, 7); ctx.fillStyle = '#8f9bad'; ctx.fill();
    }
    // kvety (vybrané navrch), postupne rozkvitajú podľa vzdialenosti
    [...M].sort((a, b) => (a.ja ? 1 : 0) - (b.ja ? 1 : 0)).forEach((x) => {
      const k = reduce ? 1 : Math.min(1, Math.max(0, (t - (x.km / maxKm) * 0.6) / 1.1)), e = 1 - (1 - k) ** 3;
      if (e > 0) kvet(x, t, e);
    });
    if (beh && !reduce) raf = requestAnimationFrame(kresli);
  }
  const prekresli = () => { if (reduce) kresli(performance.now()); };

  // ---------- panel ----------
  const zoz = q('.lk-zoz'), akcie = q('.su-akcie');
  function zoznam() {
    q('.lk-opis').textContent = fObl != null
      ? `${m.oblasti[fObl]} · priemerný percentil oblasti (vyššie ako koľko % ${m.slovo} Slovenska)`
      : 'Zoradené podľa podobnosti tvaru kvetu s vybraným miestom (100 % = rovnaký tvar)';
    const por = [...M].sort((a, b) => fObl != null ? (b.av[fObl] ?? -1) - (a.av[fObl] ?? -1) : (b.ja ? 1 : 0) - (a.ja ? 1 : 0) || (b.pod ?? -1) - (a.pod ?? -1));
    const farba = fObl != null ? FARBY[fObl % FARBY.length] : '#38d9f5';
    zoz.innerHTML = por.map((x, i) => {
      const v = fObl != null ? x.av[fObl] : x.ja ? 100 : x.pod;
      return `<li data-i="${x.i}" tabindex="0" class="${x.ja ? 'ja' : ''}${akt === x.i ? ' akt' : ''}"><span class="po">${i + 1}.</span><span class="n" translate="no">${esc(x.n)}<small>${x.ja ? 'vybrané' : km(x.km)}</small></span><span class="lk-pruh"><i style="width:${v ?? 0}%;background:${farba}"></i></span><span class="v">${v == null ? '–' : `${Math.round(v)} %`}</span></li>`;
    }).join('');
    zoz.querySelectorAll<HTMLLIElement>('li').forEach((li) => {
      const i = Number(li.dataset.i);
      li.addEventListener('click', () => vyber(akt === i ? null : i));
      li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); vyber(akt === i ? null : i); } });
      li.addEventListener('mouseenter', () => { hover = i; prekresli(); });
      li.addEventListener('mouseleave', () => { hover = null; prekresli(); });
    });
  }
  function vyber(i: number | null) {
    akt = i;
    zoz.querySelectorAll('li').forEach((li) => li.classList.toggle('akt', Number((li as HTMLElement).dataset.i) === i));
    const x = i == null ? null : M[i];
    akcie.hidden = !x || x.ja;
    if (x && !x.ja) {
      const sil = x.av.map((v, oi) => [v ?? -1, oi] as const).sort((a, b) => b[0] - a[0])[0];
      akcie.innerHTML = `<b translate="no">${esc(x.n)}</b><span>${km(x.km)}${x.pod != null ? ` · podobnosť ${x.pod} %` : ''}${sil && sil[0] >= 0 ? ` · najsilnejšie: ${esc(m.oblasti[sil[1]])} (${Math.round(sil[0])} %)` : ''}</span><div><button type="button" class="s3-tl" data-a="otvor">Prejsť sem</button><button type="button" class="s3-tl" data-a="porovnaj">Porovnať v kvete</button></div>`;
      akcie.querySelector('[data-a="otvor"]')!.addEventListener('click', () => opt.otvor(x.kod));
      akcie.querySelector('[data-a="porovnaj"]')!.addEventListener('click', () => opt.porovnaj(x.kod));
    }
    prekresli();
  }
  q('.lk-obl').querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.addEventListener('click', () => {
    const o = Number(b.dataset.o); fObl = fObl === o ? null : o;
    q('.lk-obl').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(Number((x as HTMLElement).dataset.o) === fObl)));
    zoznam(); prekresli();
  }));

  // ---------- myš a dotyk ----------
  const najdi = (x: number, y: number) => { let naj: number | null = null, d = Infinity; for (const p of M) { const dd = Math.hypot(p.X - x, p.Y - y); if (dd < Math.max(p.r, 16) && dd < d) { d = dd; naj = p.i; } } return naj; };
  const rel = (e: MouseEvent) => { const r = platno.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
  platno.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const [x, y] = rel(e), i = najdi(x, y); hover = i; platno.style.cursor = i == null ? 'default' : 'pointer';
    if (i == null) { tip.hidden = true; prekresli(); return; }
    const p = M[i], sil = p.av.map((v, oi) => [v ?? -1, oi] as const).sort((a, b) => b[0] - a[0])[0];
    tip.innerHTML = `<b>${esc(p.n)}</b><span class="s3-p">${p.ja ? 'vybrané miesto' : `${km(p.km)} · podobnosť ${p.pod ?? '–'} %`}</span>${fObl != null ? `<span class="s3-h">${p.av[fObl] == null ? '–' : Math.round(p.av[fObl]!) + ' %'}</span><span class="s3-p">${esc(m.oblasti[fObl])}</span>` : sil && sil[0] >= 0 ? `<span class="s3-p">najsilnejšie: ${esc(m.oblasti[sil[1]])} (${Math.round(sil[0])} %)</span>` : ''}`;
    tip.hidden = false;
    tip.style.left = Math.max(8, Math.min(x + 14, W - 270)) + 'px'; tip.style.top = Math.max(8, Math.min(y + 14, H - 100)) + 'px';
    prekresli();
  });
  platno.addEventListener('pointerleave', () => { hover = null; tip.hidden = true; prekresli(); });
  platno.addEventListener('click', (e) => { const [x, y] = rel(e), i = najdi(x, y); vyber(i == null || i === akt ? null : i); });
  platno.addEventListener('keydown', (e) => { if (e.key === 'Escape') vyber(null); });

  lay(); zoznam();
  if (!reduce) raf = requestAnimationFrame(kresli);
  zrusPredch = () => { beh = false; cancelAnimationFrame(raf); ro.disconnect(); zrusPredch = null; };
  return { zrus: () => zrusPredch?.() };
}
