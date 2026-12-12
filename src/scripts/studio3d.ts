// 3D model „obec ako mesto z čísel“ – Dátové štúdio, kvíz Uhádni obec a Videozóna.
// 11 štvrtí = oblasti, veža = ukazovateľ, výška = percentil (koľko % porovnávaných miest má nižšiu hodnotu).
// Navyše: porovnanie s druhou obcou (obrysy veží), plynulá zmena výšok (vývoj v čase), obrázok na zdieľanie,
// prehliadka kamerou s nahrávaním videa. three.js sa načíta až s týmto modulom (dynamický import).
// Bez WebGL (firemné PC) sa mesto kreslí izometricky do 2D plátna – rovnaké štvrte, veže a ovládanie.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { kvet } from './kvet3d';

export type Ukaz3D = { k: string; obl: number; n: string; j: string; v: string; p: number; pocet: number; pozn?: string; opis?: string; z?: string; p2?: number; v2?: string };
export type Model3D = {
  nazov: string; podnazov: string; url?: string; odkaz?: string; oblasti: string[]; u: Ukaz3D[];
  slovo?: string; // „obcí“ / „okresov“ / „krajov“
  nazov2?: string; // porovnávaná obec (obrysy veží)
  skryNazov?: boolean; // kvíz – názov sa neukazuje
  rezim?: Rezim; // ako zobraziť porovnanie dvoch miest
};
export type Rezim = 'vedla' | 'pary' | 'rozdiel' | 'zrkadlo' | 'duel' | 'obrazovka';
export const FARBA_B = '#f5a524'; // druhé miesto pri porovnaní (jantárová)
export const FARBA_A = '#4cc9f0'; // prvé miesto pri porovnaní dvojičiek (azúrová)
export type Moznosti = {
  vysvetli?: (x: Ukaz3D) => Promise<string>; otacat?: boolean;
  priVybere?: (k: string | null, obl: number | null) => void; // vybraná veža / štvrť (odkaz v adrese)
  rebricek?: (x: Ukaz3D) => string; // HTML s poradím v okrese (Dátové štúdio)
  zmenene?: Set<string>; // ukazovatele zmenené od poslednej návštevy (štítok „zmena“ v zozname)
  kvet?: boolean; // Dátové štúdio: kvet namiesto veží (src/scripts/kvet3d.ts), porovnanie = jantárový druhý kvet + krúžky
};
export type Ovladac = {
  aktualizuj(u: Ukaz3D[], podnazov?: string): void;
  obrazok(): Promise<Blob | null>;
  prehliadka(nahrat: boolean, priebeh?: (t: string) => void): Promise<Blob | null>;
  vyber(k: string | null, obl?: number | null): void; // vyberie vežu (alebo len štvrť) zvonku – odkaz, „oproti okresu“
  zrus(): void;
};

const FARBY = ['#ff8a5c', '#c9a0ff', '#ffd166', '#6ee7a8', '#5cb8ff', '#ff7eb6', '#9be15d', '#7dd3fc', '#f5c26b', '#b8c2d2', '#4dd4c6'];
const HORE = '#38d9f5', DOLE = '#ff3b4e', SIVA = '#3a4556';
const vyska = (p: number) => 0.25 + (p / 100) * 7;
const extrem = (p: number) => (p >= 90 ? 'hore' : p <= 10 ? 'dole' : '');
const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export const kratko = (n: string) => n.replace('Vzdelanie a spoločnosť', 'Spoločnosť').replace('Práca a podnikanie', 'Práca').replace('Peniaze obce', 'Peniaze').replace('Služby a vybavenosť', 'Služby').replace('Územie a príroda', 'Príroda').replace('Klíma a ovzdušie', 'Klíma').replace('Cestovný ruch', 'Turizmus');
const mix = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
const farbaUkaz = (x: Ukaz3D) => { const e = extrem(x.p); return e === 'hore' ? HORE : e === 'dole' ? DOLE : mix(FARBY[x.obl % FARBY.length], SIVA, 0.35); };
const farbaVeze = (v: { x: Ukaz3D; farba?: string }) => v.farba ?? farbaUkaz(v.x);
const ease = (k: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);

// ---------- rozloženie mesta (spoločné pre WebGL aj izometriu) ----------
export type Veza = { x: Ukaz3D; wx: number; wz: number; rot: number; h: number; h0: number; t0: number; h2: number | null; w: number; kto: 'A' | 'B'; farba?: string; d?: number; dole?: boolean };
export type Stvrt = { i: number; cx: number; cz: number; uhol: number; sir: number; hl: number; max: number; veze: Veza[]; kto: 'A' | 'B'; sklo?: boolean; delic?: boolean };
const vyskaTeraz = (v: Veza, t: number, reduce: boolean) => (reduce ? v.h : v.h0 + (v.h - v.h0) * ease((t - v.t0) / 650));
function rozloz(m: Model3D) {
  const podla: Ukaz3D[][] = m.oblasti.map(() => []);
  m.u.forEach((x) => podla[x.obl]?.push(x));
  const rez: Rezim | null = m.nazov2 ? (m.rezim ?? 'pary') : null;
  const N = m.oblasti.length, R = rez === 'duel' ? 20 : 15, krok = 1.25, t0 = performance.now();
  const stvrte: Stvrt[] = [];
  // „vedľa seba“ = dve celé mestá vedľa seba; inak jedno mesto
  const mesta: { kto: 'A' | 'B'; ox: number }[] = rez === 'vedla' || rez === 'obrazovka' ? [{ kto: 'A', ox: -25 }, { kto: 'B', ox: 25 }] : [{ kto: 'A', ox: 0 }];
  for (const { kto, ox } of mesta) podla.forEach((zoz, i) => {
    if (!zoz.length) return;
    const uhol = (i / N) * Math.PI * 2 - Math.PI / 2;
    const st = Math.ceil(Math.sqrt(zoz.length)), rad = Math.ceil(zoz.length / st);
    const cx = ox + Math.cos(uhol) * R, cz = Math.sin(uhol) * R, rot = -uhol + Math.PI / 2;
    const veze: Veza[] = [];
    const poloz = (lx: number, lz: number) => ({ wx: cx + lx * Math.cos(rot) + lz * Math.sin(rot), wz: cz - lx * Math.sin(rot) + lz * Math.cos(rot) });
    // poradie veží v štvrti podľa kľúča (stabilné aj pri zmene rokov)
    [...zoz].sort((a, b) => a.k.localeCompare(b.k)).forEach((x, j) => {
      const lx = (j % st) * krok - ((st - 1) * krok) / 2, lz = Math.floor(j / st) * krok - ((rad - 1) * krok) / 2;
      const zac = t0 + j * 18 + i * 40 + (kto === 'B' ? 200 : 0);
      const zaklad = { rot, h0: 0, t0: zac, h2: null, kto } as const;
      if (!rez) { veze.push({ ...zaklad, x, ...poloz(lx, lz), h: vyska(x.p), h2: x.p2 != null ? vyska(x.p2) : null, w: 0.9 }); return; }
      if (rez === 'vedla' || rez === 'obrazovka') {
        if (kto === 'A') veze.push({ ...zaklad, x, ...poloz(lx, lz), h: vyska(x.p), w: 0.9 });
        else if (x.p2 != null) veze.push({ ...zaklad, x: { ...x, p: x.p2, v: x.v2 ?? '–' }, ...poloz(lx, lz), h: vyska(x.p2), w: 0.9 });
        return;
      }
      if (rez === 'zrkadlo') {
        // nad sklom prvé miesto, pod sklom (zrkadlovo) druhé
        veze.push({ ...zaklad, x, ...poloz(lx, lz), h: vyska(x.p), w: 0.9, farba: FARBA_A });
        if (x.p2 != null) veze.push({ ...zaklad, kto: 'B', x: { ...x, p: x.p2, v: x.v2 ?? '–' }, ...poloz(lx, lz), h: vyska(x.p2), w: 0.9, farba: FARBA_B, dole: true, t0: zac + 120 });
        return;
      }
      if (rez === 'duel') {
        // štvrť rozdelená na dve polovice: vľavo prvé miesto, vpravo druhé
        const pol = (st * krok) / 2 + 0.35;
        veze.push({ ...zaklad, x, ...poloz(lx - pol, lz), h: vyska(x.p), w: 0.9, farba: FARBA_A });
        if (x.p2 != null) veze.push({ ...zaklad, kto: 'B', x: { ...x, p: x.p2, v: x.v2 ?? '–' }, ...poloz(lx + pol, lz), h: vyska(x.p2), w: 0.9, farba: FARBA_B, t0: zac + 120 });
        return;
      }
      if (rez === 'pary') {
        veze.push({ ...zaklad, x, ...poloz(lx - 0.24, lz), h: vyska(x.p), w: 0.44, farba: FARBA_A });
        if (x.p2 != null) veze.push({ ...zaklad, kto: 'B', x: { ...x, p: x.p2, v: x.v2 ?? '–' }, ...poloz(lx + 0.24, lz), h: vyska(x.p2), w: 0.44, farba: FARBA_B, t0: zac + 120 });
        return;
      }
      // rozdiel: výška = o koľko percentilových bodov je jedno miesto vyššie; farba = ktoré
      if (x.p2 == null) return;
      const d = x.p - x.p2;
      veze.push({ ...zaklad, x, ...poloz(lx, lz), h: 0.12 + (Math.abs(d) / 100) * 7, w: 0.9, d, farba: Math.abs(d) < 5 ? '#4a5568' : d > 0 ? HORE : FARBA_B });
    });
    stvrte.push({ i, cx, cz, uhol, sir: rez === 'duel' ? 2 * st * krok + 1.3 : st * krok + 0.6, hl: rad * krok + 0.6, max: 7.6, veze, kto, sklo: rez === 'zrkadlo', delic: rez === 'duel' });
  });
  return { podla, stvrte, rez };
}

export type Pohlad = {
  vyberOblast(i: number | null): void;
  zvyrazni(v: Veza | null): void;
  bodVeze(v: Veza): [number, number];
  zasah(px: number, py: number): Veza | undefined;
  median(z: boolean): void;
  otacat(z: boolean): void;
  obnovFarby(): void;
  snimka(): void; // vykreslí aktuálny stav (pred čítaním plátna)
  zrus(): void;
};

let zrusPredch: (() => void) | null = null;
const maWebGL = () => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } };

export function zobraz3D(el: HTMLElement, m: Model3D, opt: Moznosti = {}): Ovladac {
  zrusPredch?.();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slovo = m.slovo ?? 'obcí';
  const kv = !!opt.kvet && maWebGL();
  const { podla, stvrte, rez } = rozloz(kv ? { ...m, nazov2: undefined } : m);
  const vsetkyVeze = stvrte.flatMap((s) => s.veze);
  const nazovHtml = m.skryNazov ? '<b>Ktorá obec je to?</b>' : `<b translate="no">${esc(m.nazov)}</b>`;
  el.innerHTML = `
    <div class="s3-plocha">
      <div class="s3-scena">
        <canvas tabindex="0" aria-label="${m.skryNazov ? 'Model hádanej obce' : `Model: ${esc(m.nazov)}`} – štvrte podľa oblastí, veže podľa ukazovateľov. Rovnaké údaje sú v zozname vedľa. Klávesnica: šípky doľava a doprava prechádzajú vežami, hore a dole štvrťami, Enter vysvetlí, Escape zobrazí celé mesto."></canvas>
        <p class="s3-sr" aria-live="polite"></p>
        <div class="s3-stitky"></div>
        <div class="s3-tip" hidden></div>
        <div class="s3-titulok" hidden></div>
        <span class="s3-navod">${kv ? (m.nazov2 ? `farebný kvet = ${esc(m.nazov)} · jantárový obrys = ${esc(m.nazov2)}` : 'lupeň = oblasť · čím ďalej od stredu, tým vyšší percentil · kolieskom približujete') : 'ťahaním otáčate · kolieskom alebo prstami približujete'}</span>
        <div class="s3-ovl">
          <button type="button" data-a="celok">Celá obec</button>
          <button type="button" data-a="median" aria-pressed="true">${kv ? 'Kruh mediánu' : 'Hladina mediánu'}</button>
          <button type="button" data-a="otacat" aria-pressed="${!reduce && opt.otacat !== false && !(m.nazov2 && m.rezim === 'vedla')}">Otáčať</button>
        </div>
      </div>
      <aside class="s3-panel">
        <div class="s3-obec">${nazovHtml}<span class="s3-pod"></span>${m.url && !m.skryNazov ? `<a href="${esc(m.url)}">Profil →</a>` : ''}</div>
        ${m.nazov2 && kv ? `<p class="s3-por"><span>farebný kvet = <b translate="no">${esc(m.nazov)}</b></span> <i style="background:${FARBA_B}"></i><span>jantárový obrys = <b translate="no">${esc(m.nazov2)}</b></span></p>` : ''}${m.nazov2 && !kv ? `<p class="s3-por">${rez === 'rozdiel' ? `<i style="background:${HORE}"></i><span>vyššie má <b translate="no">${esc(m.nazov)}</b></span> <i style="background:${FARBA_B}"></i><span>vyššie má <b translate="no">${esc(m.nazov2)}</b></span>` : `<i style="background:${(rez === 'pary' || rez === 'zrkadlo' || rez === 'duel') ? FARBA_A : HORE}"></i><span translate="no">${esc(m.nazov)}</span> <i style="background:${FARBA_B}"></i><span translate="no">${esc(m.nazov2)}</span>`}</p>` : ''}
        <div class="s3-oblasti" role="group" aria-label="Štvrte – oblasti údajov"></div>
        <h3 class="s3-nadpis"></h3>
        <ul class="s3-zoznam"></ul>
        <div class="s3-ai" hidden></div>
        <div class="s3-rebricek" hidden></div>
      </aside>
    </div>
    <div class="s3-legenda">${rez === 'rozdiel' ? '' : `${rez === 'zrkadlo' ? `<span>nad sklom <b translate="no">${esc(m.nazov)}</b>, pod sklom <b translate="no">${esc(m.nazov2 ?? '')}</b></span>` : ''}${rez === 'duel' ? `<span>v každej štvrti vľavo <b translate="no">${esc(m.nazov)}</b>, vpravo <b translate="no">${esc(m.nazov2 ?? '')}</b></span>` : ''}<span><i class="s3-l-v"></i>${kv ? 'vzdialenosť od stredu' : 'výška'} = koľko % ${slovo} má nižšiu hodnotu</span>${rez === 'zrkadlo' ? '' : `<span><i class="s3-l-m"></i>${kv ? 'kruh = ' : ''}polovica ${slovo} (medián)</span>`}`}${!rez || rez === 'vedla' || rez === 'obrazovka' ? '<span><i class="s3-l-h"></i>najvyššie 10 %</span><span><i class="s3-l-d"></i>najnižšie 10 %</span>' : ''}${m.nazov2 ? ((rez === 'pary' || rez === 'zrkadlo' || rez === 'duel') ? `<span><i style="background:${FARBA_A}"></i><b translate="no">${esc(m.nazov)}</b></span>` : '') + (rez === 'rozdiel' ? `<span><i style="background:${HORE}"></i>výška = rozdiel v poradí, vyššie má <b translate="no">${esc(m.nazov)}</b></span><span><i style="background:${FARBA_B}"></i>vyššie má <b translate="no">${esc(m.nazov2)}</b></span>` : `<span><i style="background:${FARBA_B}"></i><b translate="no">${esc(m.nazov2)}</b></span>`) : ''}</div>`;
  const q = <T extends Element = HTMLElement>(s: string) => el.querySelector(s) as unknown as T;
  const scena = q('.s3-scena'), platno = q<HTMLCanvasElement>('canvas'), tip = q('.s3-tip'), ai = q('.s3-ai');
  let aktObl: number | null = null, aktVeza: Veza | null = null;
  const podnazov = (t: string) => { q('.s3-pod').textContent = `${t} · ${m.u.length} ukazovateľov, z toho ${m.u.filter((x) => extrem(x.p)).length} v krajných 10 %`; };
  podnazov(m.podnazov);

  // štítky štvrtí a tlačidlá oblastí
  const stitky = stvrte.filter((s) => s.kto === 'A').map((s) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 's3-stitok'; b.style.setProperty('--f', FARBY[s.i % FARBY.length]);
    b.addEventListener('click', () => vyberOblast(aktObl === s.i ? null : s.i));
    q('.s3-stitky').appendChild(b);
    return { b, s };
  });
  const stitkyText = () => stitky.forEach(({ b, s }) => {
    if (kv) { const a = s.veze.filter((v) => v.kto === 'A'), pr = Math.round(a.reduce((x, v) => x + v.x.p, 0) / (a.length || 1)), a2 = a.filter((v) => v.x.p2 != null), pr2 = a2.length ? Math.round(a2.reduce((x, v) => x + v.x.p2!, 0) / a2.length) : null; b.innerHTML = `${esc(kratko(m.oblasti[s.i]))}<small>${pr} %</small>${pr2 != null ? `<small class="s3-st-b" style="color:${FARBA_B}">${pr2} %</small>` : ''}`; return; }
    const p = rez === 'rozdiel' ? 0 : s.veze.filter((v) => v.kto === 'A' && extrem(v.x.p)).length; b.innerHTML = `${esc(kratko(m.oblasti[s.i]))}${p ? `<small>${p}× výnimočná</small>` : ''}`;
  });
  stitkyText();
  const obl = q('.s3-oblasti');
  m.oblasti.forEach((n, i) => {
    if (!podla[i].length) return;
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.i = String(i); b.textContent = n; b.style.setProperty('--f', FARBY[i % FARBY.length]); b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => vyberOblast(aktObl === i ? null : i));
    obl.appendChild(b);
  });

  const mestaStitky = rez === 'vedla' || rez === 'obrazovka' ? (['A', 'B'] as const).map((kto) => {
    const b = document.createElement('span'); b.className = 's3-mesto-stitok'; b.dataset.kto = kto; b.textContent = kto === 'A' ? m.nazov : m.nazov2 ?? '';
    b.setAttribute('translate', 'no'); q('.s3-stitky').appendChild(b); return { b, x: kto === 'A' ? -25 : 25 };
  }) : [];
  const umiestni = (proj: (x: number, y: number, z: number) => [number, number] | null, projB = proj) => {
    stitky.forEach(({ b, s }) => { const xy = proj(s.cx, rez === 'zrkadlo' ? 0.3 : s.max + 1.1, s.cz); b.hidden = !xy; if (xy) { b.style.left = xy[0] + 'px'; b.style.top = xy[1] + 'px'; } });
    // pri dvoch obrazovkách sú názvy pevne hore nad každou polovicou
    if (rez === 'obrazovka') { mestaStitky.forEach(({ b, x }) => { b.hidden = false; b.style.left = (x > 0 ? 75 : 25) + '%'; b.style.top = '40px'; }); return; }
    mestaStitky.forEach(({ b, x }) => { const xy = (x > 0 ? projB : proj)(x, 0.2, 0); b.hidden = !xy; if (xy) { b.style.left = xy[0] + 'px'; b.style.top = xy[1] + 'px'; } });
  };
  let pohlad: Pohlad;
  try {
    if (!maWebGL()) throw new Error('bez WebGL');
    pohlad = kv ? kvet(scena, platno, stvrte, vsetkyVeze, reduce, umiestni, FARBY, FARBA_B) : webgl(scena, platno, stvrte, vsetkyVeze, reduce, umiestni, rez);
  } catch {
    pohlad = izo(scena, platno, stvrte, vsetkyVeze, reduce, umiestni, rez);
    q('.s3-navod').textContent = 'zjednodušené zobrazenie (prehliadač nemá 3D grafiku) · ťahaním otáčate a nakláňate, dvoma prstami približujete';
  }
  const otacatHned = !reduce && opt.otacat !== false && rez !== 'vedla' && rez !== 'obrazovka'; // dve mestá vedľa seba sa neotáčajú okolo stredu
  pohlad.otacat(otacatHned);
  scena.classList.toggle('s3-delene', rez === 'obrazovka');
  if (rez === 'rozdiel' || rez === 'zrkadlo') { pohlad.median(false); q('[data-a="median"]').setAttribute('aria-pressed', 'false'); }
  if (rez === 'zrkadlo') q('[data-a="median"]').hidden = true;

  function vyberOblast(i: number | null) {
    aktObl = i;
    stitky.forEach(({ b, s }) => b.setAttribute('aria-pressed', String(s.i === i)));
    obl.querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.i) === i)));
    pohlad.vyberOblast(i);
    zoznam();
    if (!tichy) opt.priVybere?.(null, i);
  }
  let tichy = false; // pri výbere veže sa štvrť neoznamuje zvlášť
  // výber veže kliknutím, zo zoznamu, klávesnicou alebo zvonku: štvrť, zvýraznenie, poradie v okrese, adresa
  function zvol(v: Veza, ai = true) {
    tichy = true; if (aktObl !== v.x.obl) vyberOblast(v.x.obl); tichy = false;
    zvyrazni(v);
    q('.s3-zoznam li.akt')?.scrollIntoView({ block: 'nearest' });
    const rb = q('.s3-rebricek'), h = opt.rebricek?.(v.x) ?? '';
    rb.hidden = !h; rb.innerHTML = h;
    q('.s3-sr').textContent = `${v.x.n}: ${v.x.v}, vyššie ako ${v.x.p} % ${slovo}. ${m.oblasti[v.x.obl]}.`;
    opt.priVybere?.(v.x.k, v.x.obl);
    if (ai) vysvetli(v.x);
  }

  // panel
  const riadok = (x: Ukaz3D, sOblastou: boolean) => {
    const e = extrem(x.p), f = e === 'hore' ? 'var(--data)' : e === 'dole' ? 'var(--accent)' : FARBY[x.obl % FARBY.length];
    const druha = x.p2 != null ? `<i class="s3-p2" style="left:calc(${x.p2}% - 4px)"></i>` : '';
    return `<li data-k="${esc(x.k)}" tabindex="0" style="--f:${f}"${opt.zmenene?.has(x.k) ? ' class="zmena"' : ''}><span class="n">${esc(x.n)}</span><span class="v">${esc(x.v)}${x.v2 != null ? `<small translate="no"> / ${esc(x.v2)}</small>` : ''}</span><span class="s3-pruh">${druha}<i style="left:calc(${x.p}% - 1.5px)"></i></span><span class="s3-pp">${sOblastou ? esc(kratko(m.oblasti[x.obl])) + ' · ' : ''}vyššie ako ${x.p} % ${slovo}${x.pozn ? ' · ' + esc(x.pozn) : ''}</span></li>`;
  };
  function zoznam() {
    const z = q('.s3-zoznam'), h = q('.s3-nadpis');
    if (aktObl === null) {
      h.innerHTML = m.nazov2 ? 'Najväčšie rozdiely <small>medzi oboma</small>' : 'Čím je výnimočná <small>najviac odlišné od mediánu</small>';
      const zor = m.nazov2 ? [...m.u].filter((x) => x.p2 != null).sort((a, b) => Math.abs(b.p - b.p2!) - Math.abs(a.p - a.p2!)) : [...m.u].sort((a, b) => Math.abs(b.p - 50) - Math.abs(a.p - 50));
      z.innerHTML = zor.slice(0, 12).map((x) => riadok(x, true)).join('');
    } else {
      const zz = m.u.filter((x) => x.obl === aktObl).sort((a, b) => b.p - a.p);
      h.innerHTML = `${esc(m.oblasti[aktObl])} <small>${zz.length} ukazovateľov</small>`;
      z.innerHTML = zz.map((x) => riadok(x, false)).join('');
    }
    z.querySelectorAll<HTMLLIElement>('li').forEach((li) => {
      const v = vsetkyVeze.find((w) => w.x.k === li.dataset.k);
      li.addEventListener('mouseenter', () => v && zvyrazni(v));
      li.addEventListener('click', () => { if (v) zvol(v); });
      li.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && v) { e.preventDefault(); zvol(v); } });
    });
  }

  // AI vysvetlenie veže
  let aiZiadost = 0;
  async function vysvetli(x: Ukaz3D) {
    if (!opt.vysvetli) return;
    const id = ++aiZiadost;
    ai.hidden = false;
    ai.innerHTML = `<b>${esc(x.n)}</b><p>Pýtam sa AI asistenta…</p>`;
    try {
      const t = await opt.vysvetli(x);
      if (id === aiZiadost) ai.innerHTML = `<b>${esc(x.n)}</b><p></p><small>Vysvetlenie AI asistenta z čísel tohto modelu – môže sa mýliť.</small>`, (ai.querySelector('p')!.textContent = t);
    } catch (e) {
      if (id === aiZiadost) ai.innerHTML = `<b>${esc(x.n)}</b><p>${esc(String((e as Error)?.message ?? 'Asistent teraz neodpovedá.'))}</p>`;
    }
  }

  function tipUkaz(v: Veza, px: number, py: number) {
    const x = v.x;
    const kto = v.kto === 'B' ? m.nazov2 ?? '' : m.nazov;
    const rozd = rez === 'rozdiel' && v.d != null ? `<span class="s3-p">${Math.abs(v.d) < 5 ? 'približne rovnako' : `vyššie má <b translate="no">${esc(v.d > 0 ? m.nazov : m.nazov2 ?? '')}</b> o ${Math.abs(v.d)} percentilových bodov`}</span>` : '';
    tip.innerHTML = `<b>${esc(x.n)}</b>${rez ? `<span class="s3-p" translate="no">${esc(kto)}</span>` : ''}<span class="s3-h">${esc(x.v)}</span>${x.v2 != null && v.kto === 'A' ? `<span class="s3-p" translate="no">${esc(m.nazov2 ?? '')}: ${esc(x.v2)} (vyššie ako ${x.p2} %)</span>` : ''}${rozd}<span class="s3-p">${esc(m.oblasti[x.obl])} · vyššie ako ${x.p} % z ${x.pocet.toLocaleString('sk-SK')} ${slovo}${x.pozn ? `<br>${esc(x.pozn)}` : ''}</span>${opt.vysvetli ? '<span class="s3-p s3-klik">kliknutím vysvetlí AI asistent</span>' : ''}`;
    tip.hidden = false;
    tip.style.left = Math.max(8, Math.min(px + 14, scena.clientWidth - 270)) + 'px';
    tip.style.top = Math.max(py - 90, 8) + 'px';
  }
  function zvyrazni(v: Veza | null, px?: number, py?: number) {
    aktVeza = v; pohlad.zvyrazni(v);
    if (!v) { tip.hidden = true; return; }
    const [x, y] = px === undefined ? pohlad.bodVeze(v) : [px, py!];
    tipUkaz(v, x, y);
    q('.s3-zoznam').querySelectorAll<HTMLLIElement>('li').forEach((li) => li.classList.toggle('akt', li.dataset.k === v.x.k));
  }
  const rel = (e: PointerEvent) => { const r = platno.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
  platno.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || e.buttons) return;
    const [x, y] = rel(e); const v = pohlad.zasah(x, y);
    if (v) zvyrazni(v, x, y); else if (aktVeza) zvyrazni(null);
  });
  let dole: [number, number] | null = null;
  const stopOtacat = () => { pohlad.otacat(false); q('[data-a="otacat"]').setAttribute('aria-pressed', 'false'); };
  platno.addEventListener('pointerdown', (e) => { dole = [e.clientX, e.clientY]; stopOtacat(); });
  platno.addEventListener('pointerup', (e) => {
    if (!dole || Math.hypot(e.clientX - dole[0], e.clientY - dole[1]) > 6) return;
    const [x, y] = rel(e); const v = pohlad.zasah(x, y);
    if (v) zvol(v);
  });
  // klávesnica: ←/→ veže (v štvrti alebo v celom meste), ↑/↓ štvrte, Enter = vysvetlenie, Escape = celé mesto
  const vezeA = () => vsetkyVeze.filter((v) => v.kto === 'A' && (aktObl === null || v.x.obl === aktObl)).sort((a, b) => a.x.obl - b.x.obl || b.x.p - a.x.p);
  const oblastiS = stvrte.filter((s) => s.kto === 'A').map((s) => s.i);
  platno.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault(); stopOtacat();
      const zoz = vezeA(); if (!zoz.length) return;
      const i = aktVeza ? zoz.indexOf(aktVeza) : -1;
      zvol(zoz[(i + (e.key === 'ArrowRight' ? 1 : zoz.length - 1) + (i < 0 && e.key === 'ArrowLeft' ? 1 : 0)) % zoz.length], false);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); stopOtacat();
      const i = aktObl === null ? -1 : oblastiS.indexOf(aktObl), n = oblastiS.length;
      const nova = oblastiS[(i + (e.key === 'ArrowDown' ? 1 : n - 1) + (i < 0 && e.key === 'ArrowUp' ? 1 : 0)) % n];
      zvyrazni(null); vyberOblast(nova);
      q('.s3-sr').textContent = `Štvrť ${m.oblasti[nova]}: ${podla[nova].length} ukazovateľov.`;
    } else if (e.key === 'Enter' && aktVeza) { e.preventDefault(); vysvetli(aktVeza.x); }
    else if (e.key === 'Escape') { zvyrazni(null); vyberOblast(null); q('.s3-sr').textContent = 'Celé mesto.'; }
  });
  platno.addEventListener('pointerleave', () => (tip.hidden = true));
  q('[data-a="celok"]').addEventListener('click', () => { zvyrazni(null); q('.s3-rebricek').hidden = true; vyberOblast(null); });
  q('[data-a="median"]').addEventListener('click', (e) => { const b = e.currentTarget as HTMLElement; const z = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(z)); pohlad.median(z); });
  q('[data-a="otacat"]').addEventListener('click', (e) => { const b = e.currentTarget as HTMLElement; const z = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(z)); pohlad.otacat(z); });
  zoznam();

  // ---------- obrázok na zdieľanie (1200 × 630) ----------
  async function obrazok(): Promise<Blob | null> {
    pohlad.snimka();
    const W = 1200, H = 630, c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d')!;
    const gr = g.createRadialGradient(W * 0.35, H * 0.4, 50, W * 0.35, H * 0.4, 700); gr.addColorStop(0, '#101826'); gr.addColorStop(1, '#07090d');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(255,255,255,0.035)'; for (let x = 0; x < W; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    // model: výrez plátna so zachovaným pomerom
    const sw = platno.width, sh = platno.height, cw = 720, ch = 560, sk = Math.max(cw / sw, ch / sh);
    const vw = cw / sk, vh = ch / sk;
    g.drawImage(platno, (sw - vw) / 2, (sh - vh) / 2, vw, vh, 20, 50, cw, ch);
    const font = (w: number, s: number, f = getComputedStyle(document.body).fontFamily) => `${w} ${s}px ${f}`;
    const mono = getComputedStyle(document.documentElement).getPropertyValue('--mono') || 'monospace';
    g.fillStyle = '#38d9f5'; g.font = font(500, 18, mono); g.fillText('MESTOVCISLACH.SK · DÁTOVÉ ŠTÚDIO', 760, 80);
    g.fillStyle = '#e9eef5'; g.font = font(700, m.nazov.length > 14 ? 44 : 56); g.fillText(m.skryNazov ? 'Ktorá obec je to?' : m.nazov, 760, 145, 420);
    g.fillStyle = '#8f9bad'; g.font = font(400, 20); g.fillText(m.podnazov, 760, 180, 420);
    g.fillStyle = '#e9eef5'; g.font = font(600, 22); g.fillText('Čím je výnimočná', 760, 240);
    const top = [...m.u].sort((a, b) => Math.abs(b.p - 50) - Math.abs(a.p - 50)).slice(0, 4);
    top.forEach((x, i) => {
      const y = 280 + i * 72;
      g.fillStyle = '#e9eef5'; g.font = font(500, 19); g.fillText(x.n.length > 34 ? x.n.slice(0, 33) + '…' : x.n, 760, y, 420);
      g.fillStyle = '#222a36'; g.fillRect(760, y + 14, 400, 6);
      g.fillStyle = x.p >= 50 ? '#38d9f5' : '#ff3b4e'; g.fillRect(760 + (x.p / 100) * 400 - 2, y + 10, 4, 14);
      g.fillStyle = '#8f9bad'; g.font = font(400, 15, mono); g.fillText(`${x.v} · vyššie ako ${x.p} % ${slovo}`, 760, y + 44, 420);
    });
    g.fillStyle = '#ff3b4e'; g.fillRect(760, 585, 28, 28); g.fillStyle = '#07090d'; g.font = font(700, 18, mono); g.fillText('#', 768, 606);
    g.fillStyle = '#8f9bad'; g.font = font(400, 16, mono); g.fillText((m.odkaz ?? 'mestovcislach.sk').replace(/^https?:\/\//, ''), 800, 606, 380);
    return new Promise((ok) => c.toBlob((b) => ok(b), 'image/png'));
  }

  // ---------- prehliadka kamerou (do Videozóny), voliteľne s nahrávaním ----------
  const titulokEl = q('.s3-titulok');
  async function prehliadka(nahrat: boolean, priebeh?: (t: string) => void): Promise<Blob | null> {
    stopOtacat();
    const naj = stvrte.map((s) => ({ s, n: s.veze.filter((v) => extrem(v.x.p)).length })).sort((a, b) => b.n - a.n).slice(0, 3).filter((x) => x.n > 0);
    const kroky: { i: number | null; t: string; s: string; ms: number }[] = [
      { i: null, t: m.skryNazov ? 'Ktorá obec je to?' : m.nazov, s: 'mesto z čísel · každá veža jeden ukazovateľ', ms: 4200 },
      ...naj.map(({ s }) => {
        const top = [...s.veze].sort((a, b) => Math.abs(b.x.p - 50) - Math.abs(a.x.p - 50))[0].x;
        return { i: s.i, t: m.oblasti[s.i], s: `${top.n}: ${top.v} · vyššie ako ${top.p} % ${slovo}`, ms: 4200 };
      }),
      { i: null, t: 'mestovcislach.sk', s: 'Dátové štúdio – každá obec Slovenska', ms: 3000 },
    ];
    // nahrávanie: zložené plátno = model + titulok (HTML prvky by sa do videa nedostali)
    let rek: MediaRecorder | null = null, kusy: Blob[] = [], skladaj = 0, text = { t: '', s: '' };
    if (nahrat && 'MediaRecorder' in window) {
      const v = document.createElement('canvas'); v.width = 1280; v.height = 720; const g = v.getContext('2d')!;
      const kresli = () => {
        pohlad.snimka();
        g.fillStyle = '#07090d'; g.fillRect(0, 0, 1280, 720);
        const sw = platno.width, sh = platno.height, sk = Math.max(1280 / sw, 720 / sh), vw = 1280 / sk, vh = 720 / sk;
        g.drawImage(platno, (sw - vw) / 2, (sh - vh) / 2, vw, vh, 0, 0, 1280, 720);
        if (text.t) {
          const f = getComputedStyle(document.body).fontFamily;
          g.fillStyle = 'rgba(7,9,13,0.78)'; g.fillRect(40, 560, 1200, 120);
          g.fillStyle = '#e9eef5'; g.font = `700 44px ${f}`; g.fillText(text.t, 70, 615, 1140);
          g.fillStyle = '#8f9bad'; g.font = `400 24px ${f}`; g.fillText(text.s, 70, 655, 1140);
        }
        skladaj = requestAnimationFrame(kresli);
      };
      kresli();
      const typ = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'].find((t) => MediaRecorder.isTypeSupported(t)) ?? '';
      rek = new MediaRecorder(v.captureStream(30), typ ? { mimeType: typ, videoBitsPerSecond: 5e6 } : undefined);
      rek.ondataavailable = (e) => e.data.size && kusy.push(e.data);
      rek.start(500);
    }
    for (const k of kroky) {
      text = { t: k.t, s: k.s };
      titulokEl.hidden = false; titulokEl.innerHTML = `<b></b><span></span>`; titulokEl.querySelector('b')!.textContent = k.t; titulokEl.querySelector('span')!.textContent = k.s;
      priebeh?.(k.t);
      vyberOblast(k.i);
      if (k.i === null) pohlad.otacat(true);
      await new Promise((r) => setTimeout(r, k.ms));
      pohlad.otacat(false);
    }
    titulokEl.hidden = true;
    if (!rek) return null;
    const hotovo = new Promise<Blob>((ok) => { rek!.onstop = () => ok(new Blob(kusy, { type: rek!.mimeType || 'video/webm' })); });
    rek.stop(); cancelAnimationFrame(skladaj);
    return hotovo;
  }

  // ---------- zmena výšok (vývoj v čase) ----------
  function aktualizuj(u: Ukaz3D[], pod?: string) {
    const t = performance.now(), mapa = new Map(u.map((x) => [x.k, x]));
    for (const v of vsetkyVeze) {
      const nove = mapa.get(v.x.k); if (!nove) continue;
      v.h0 = vyskaTeraz(v, t, reduce); v.t0 = t;
      if (v.kto === 'B') { Object.assign(v.x, nove, { p: nove.p2 ?? 0, v: nove.v2 ?? '–' }); v.h = vyska(nove.p2 ?? 0); continue; }
      Object.assign(v.x, nove);
      if (rez === 'rozdiel') { const d = nove.p - (nove.p2 ?? nove.p); v.d = d; v.h = 0.12 + (Math.abs(d) / 100) * 7; v.farba = Math.abs(d) < 5 ? '#4a5568' : d > 0 ? HORE : FARBA_B; }
      else { v.h = vyska(nove.p); if (!rez) v.h2 = nove.p2 != null ? vyska(nove.p2) : null; }
    }
    m.u = vsetkyVeze.filter((v) => v.kto === 'A').map((v) => v.x);
    pohlad.obnovFarby(); stitkyText(); zoznam(); if (pod) podnazov(pod);
    if (aktVeza) zvyrazni(aktVeza);
  }

  function vyber(k: string | null, o: number | null = null) {
    const v = k ? vsetkyVeze.find((w) => w.kto === 'A' && w.x.k === k) : undefined;
    if (v) { stopOtacat(); zvol(v, false); return; }
    if (o != null && podla[o]?.length) { stopOtacat(); tichy = true; vyberOblast(o); tichy = false; }
  }
  const zrus = () => { pohlad.zrus(); zrusPredch = null; };
  zrusPredch = zrus;
  return { aktualizuj, obrazok, prehliadka, vyber, zrus };
}

export function zrus3D() { zrusPredch?.(); }

// ---------------- WebGL (three.js) ----------------
function webgl(scena: HTMLElement, platno: HTMLCanvasElement, stvrte: Stvrt[], vsetky: Veza[], reduce: boolean, stitky: (proj: (x: number, y: number, z: number) => [number, number] | null, projB?: (x: number, y: number, z: number) => [number, number] | null) => void, rez: Rezim | null = null): Pohlad {
  const siroke = rez === 'vedla', delene = rez === 'obrazovka', zrkadlo = rez === 'zrkadlo';
  // rozdelená obrazovka: ľavá kamera sleduje mesto A (x = −25), pravá rovnako posunutá na mesto B (x = +25)
  const STRED = delene ? new THREE.Vector3(-25, 1.5, 0) : new THREE.Vector3(0, zrkadlo ? -0.8 : 1.5, 0);
  const CELOK = siroke ? new THREE.Vector3(0, 66, 52) : zrkadlo ? new THREE.Vector3(0, 15, 47) : delene ? new THREE.Vector3(-25, 46, 54) : rez === 'duel' ? new THREE.Vector3(0, 40, 48) : new THREE.Vector3(0, 30, 34);
  const POSUN = new THREE.Vector3(50, 0, 0);
  const renderer = new THREE.WebGLRenderer({ canvas: platno, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const svet = new THREE.Scene();
  svet.fog = new THREE.Fog(0x07090d, 55, 120);
  if (rez === 'obrazovka') svet.fog = new THREE.Fog(0x07090d, 80, 150);
  const kamera = new THREE.PerspectiveCamera(42, 1, 0.1, 300);
  const ovl = new OrbitControls(kamera, platno);
  ovl.enableDamping = true; ovl.dampingFactor = 0.08; ovl.maxPolarAngle = Math.PI * 0.47; ovl.minDistance = 8; ovl.maxDistance = 95; ovl.autoRotateSpeed = 0.6;
  svet.add(new THREE.HemisphereLight(0xcfe6ff, 0x0b0e14, 2.2));
  const slnko = new THREE.DirectionalLight(0xffffff, 1.6); slnko.position.set(18, 30, 12); svet.add(slnko);
  const zem = new THREE.GridHelper(120, 60, 0x1c2330, 0x141a24); zem.position.y = -0.02; svet.add(zem);
  if (zrkadlo) {
    zem.visible = false;
    const sklo = new THREE.Mesh(new THREE.CircleGeometry(24, 64), new THREE.MeshBasicMaterial({ color: 0x38d9f5, transparent: true, opacity: 0.05, side: THREE.DoubleSide, depthWrite: false }));
    sklo.rotation.x = -Math.PI / 2; svet.add(sklo);
    const kruh = new THREE.LineLoop(new THREE.EdgesGeometry(new THREE.CircleGeometry(24, 64)), new THREE.LineBasicMaterial({ color: 0x38d9f5, transparent: true, opacity: 0.35 }));
    kruh.rotation.x = -Math.PI / 2; svet.add(kruh);
  }
  type M = THREE.Mesh<THREE.BoxGeometry, THREE.MeshStandardMaterial>;
  const meshe = new Map<Veza, { m: M; obrys: THREE.LineSegments | null }>(); const medPlochy: THREE.Object3D[] = [];
  const vrstva = (o: THREE.Object3D, kto: 'A' | 'B') => { if (delene) o.traverse((x) => x.layers.set(kto === 'A' ? 2 : 1)); };
  for (const s of stvrte) {
    const g = new THREE.Group(); g.position.set(s.cx, 0, s.cz); g.rotation.y = -s.uhol + Math.PI / 2; svet.add(g);
    const farba = new THREE.Color(FARBY[s.i % FARBY.length]);
    const dG = new THREE.BoxGeometry(s.sir, 0.18, s.hl);
    const d = new THREE.Mesh(dG, new THREE.MeshStandardMaterial({ color: 0x111722, roughness: 0.9, transparent: !!s.sklo, opacity: s.sklo ? 0.3 : 1, depthWrite: !s.sklo })); d.position.y = s.sklo ? 0 : 0.09; if (s.sklo) d.scale.y = 0.15; g.add(d);
    if (s.delic) { const dl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, s.hl), new THREE.MeshBasicMaterial({ color: 0xe9eef5 })); dl.position.y = 0.2; g.add(dl); }
    const ok = new THREE.LineSegments(new THREE.EdgesGeometry(dG), new THREE.LineBasicMaterial({ color: farba, transparent: true, opacity: 0.55 })); ok.position.y = 0.09; g.add(ok);
    const mG = new THREE.PlaneGeometry(s.sir - 0.1, s.hl - 0.1);
    const med = new THREE.Mesh(mG, new THREE.MeshBasicMaterial({ color: 0xe9eef5, transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false }));
    med.rotation.x = -Math.PI / 2; med.position.y = vyska(50) + 0.18; g.add(med); medPlochy.push(med);
    const mo = new THREE.LineSegments(new THREE.EdgesGeometry(mG), new THREE.LineDashedMaterial({ color: 0x8f9bad, dashSize: 0.25, gapSize: 0.2, transparent: true, opacity: 0.5 }));
    mo.rotation.x = -Math.PI / 2; mo.position.y = med.position.y; mo.computeLineDistances(); g.add(mo); medPlochy.push(mo);
    vrstva(g, s.kto);
  }
  const obrysG = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02, 1, 1.02));
  const farbyMat = (mat: THREE.MeshStandardMaterial, v: Veza) => { const x = v.x; const e = v.farba ? '' : extrem(x.p); mat.color.set(farbaVeze(v)); mat.emissive.setHex(e === 'hore' ? 0x0e5f70 : e === 'dole' ? 0x6b0f1a : 0x000000); };
  for (const v of vsetky) {
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.1 }); farbyMat(mat, v);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(v.w, 1, v.w), mat) as M;
    mesh.rotation.y = v.rot; mesh.position.set(v.wx, 0.18, v.wz); mesh.scale.y = 0.001;
    svet.add(mesh); vrstva(mesh, v.kto);
    let obrys: THREE.LineSegments | null = null;
    if (v.h2 != null) { obrys = new THREE.LineSegments(obrysG, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 })); obrys.rotation.y = v.rot; svet.add(obrys); }
    meshe.set(v, { m: mesh, obrys });
  }
  let ciel: { poz: THREE.Vector3; terc: THREE.Vector3 } | null = null, akt: Veza | null = null;
  const v3 = new THREE.Vector3();
  ovl.addEventListener('start', () => (ciel = null));
  if (delene) kamera.layers.enable(2);
  const kameraB = kamera.clone();
  const projK = (k: THREE.PerspectiveCamera, x0: number, sirka: number) => (x: number, y: number, z: number): [number, number] | null => {
    v3.set(x, y, z).project(k);
    if (v3.z >= 1 || Math.abs(v3.x) > 1.05 || Math.abs(v3.y) > 1.1) return null;
    return [x0 + ((v3.x + 1) / 2) * sirka, ((1 - v3.y) / 2) * scena.clientHeight];
  };
  const proj = (x: number, y: number, z: number): [number, number] | null => {
    if (delene) return projK(kamera, 0, scena.clientWidth / 2)(x, y, z);
    v3.set(x, y, z).project(kamera);
    if (v3.z >= 1 || Math.abs(v3.x) > 1.1 || Math.abs(v3.y) > 1.1) return null;
    return [((v3.x + 1) / 2) * scena.clientWidth, ((1 - v3.y) / 2) * scena.clientHeight];
  };
  const velkost = () => { const w = scena.clientWidth, h = scena.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); kamera.aspect = (delene ? w / 2 : w) / h; kamera.fov = w < 600 ? 58 : 42; kamera.updateProjectionMatrix(); };
  const ro = new ResizeObserver(velkost); ro.observe(scena);
  kamera.position.copy(CELOK); ovl.target.copy(STRED); velkost();
  let beh = true, raf = 0;
  const vykresli = (t: number) => {
    for (const [v, { m, obrys }] of meshe) {
      const h = Math.max(0.001, vyskaTeraz(v, t, reduce));
      m.scale.y = h; m.position.y = v.dole ? -h / 2 : (zrkadlo ? 0.02 : 0.18) + h / 2;
      if (obrys) { if (v.h2 == null) obrys.visible = false; else { obrys.visible = !m.material.transparent; obrys.scale.y = v.h2; obrys.position.set(v.wx, 0.18 + v.h2 / 2, v.wz); } }
    }
    if (ciel) { kamera.position.lerp(ciel.poz, 0.07); ovl.target.lerp(ciel.terc, 0.07); if (kamera.position.distanceTo(ciel.poz) < 0.05) ciel = null; }
    ovl.update();
    if (delene) {
      const w = scena.clientWidth, h = scena.clientHeight;
      kameraB.copy(kamera); kameraB.layers.set(0); kameraB.layers.enable(1); kameraB.position.add(POSUN); kameraB.lookAt(ovl.target.clone().add(POSUN)); kameraB.updateMatrixWorld();
      renderer.setScissorTest(true);
      renderer.setViewport(0, 0, w / 2, h); renderer.setScissor(0, 0, w / 2, h); renderer.render(svet, kamera);
      renderer.setViewport(w / 2, 0, w / 2, h); renderer.setScissor(w / 2, 0, w / 2, h); renderer.render(svet, kameraB);
      renderer.setScissorTest(false);
      stitky(proj, projK(kameraB, w / 2, w / 2));
    } else { renderer.render(svet, kamera); stitky(proj); }
  };
  const snimka = (t: number) => { if (!beh) return; vykresli(t); raf = requestAnimationFrame(snimka); };
  raf = requestAnimationFrame(snimka);
  const ray = new THREE.Raycaster(), mys = new THREE.Vector2();
  return {
    vyberOblast(i) {
      for (const [v, { m }] of meshe) { const t = i !== null && v.x.obl !== i; if (m.material.transparent !== t) { m.material.transparent = t; m.material.needsUpdate = true; } m.material.opacity = t ? 0.18 : 1; m.material.depthWrite = !t; }
      if (i === null) ciel = { poz: CELOK.clone(), terc: STRED.clone() };
      else { const s = stvrte.find((x) => x.i === i)!; const c = new THREE.Vector3(s.cx, 0, s.cz); const smer = c.clone().sub(new THREE.Vector3(siroke || delene ? -25 : 0, 0, 0)).normalize(); ciel = { poz: c.clone().add(smer.multiplyScalar(17)).setY(13), terc: c.clone().setY(3) }; }
    },
    zvyrazni(v) {
      if (akt) farbyMat(meshe.get(akt)!.m.material, akt);
      akt = v; if (v) meshe.get(v)!.m.material.emissive.setHex(0x8899aa);
    },
    bodVeze(v) { const y = v.dole ? -v.h - 0.4 : v.h + 0.4; return (delene && v.kto === 'B' ? projK(kameraB, scena.clientWidth / 2, scena.clientWidth / 2) : proj)(v.wx, y, v.wz) ?? [scena.clientWidth / 2, scena.clientHeight / 2]; },
    zasah(px, py) {
      const pol = platno.clientWidth / 2, vpravo = delene && px > pol;
      if (delene) mys.set(((vpravo ? px - pol : px) / pol) * 2 - 1, -(py / platno.clientHeight) * 2 + 1);
      else mys.set((px / platno.clientWidth) * 2 - 1, -(py / platno.clientHeight) * 2 + 1);
      ray.setFromCamera(mys, vpravo ? kameraB : kamera);
      if (delene) ray.layers.set(vpravo ? 1 : 2);
      const ms = [...meshe].filter(([, { m }]) => !m.material.transparent);
      const o = ray.intersectObjects(ms.map(([, x]) => x.m))[0]?.object;
      return ms.find(([, x]) => x.m === o)?.[0];
    },
    median(z) { medPlochy.forEach((o) => (o.visible = z)); },
    otacat(z) { ovl.autoRotate = z; },
    obnovFarby() { for (const [v, { m }] of meshe) farbyMat(m.material, v); if (akt) meshe.get(akt)!.m.material.emissive.setHex(0x8899aa); },
    snimka() { vykresli(performance.now()); },
    zrus() {
      beh = false; cancelAnimationFrame(raf); ro.disconnect(); ovl.dispose();
      svet.traverse((o) => { const x = o as THREE.Mesh; x.geometry?.dispose(); (x.material as THREE.Material | undefined)?.dispose?.(); });
      renderer.dispose();
    },
  };
}

// ---------------- izometrické 2D plátno (bez WebGL) ----------------
function izo(scena: HTMLElement, platno: HTMLCanvasElement, stvrte: Stvrt[], vsetky: Veza[], reduce: boolean, stitky: (proj: (x: number, y: number, z: number) => [number, number] | null, projB?: (x: number, y: number, z: number) => [number, number] | null) => void, rez: Rezim | null = null): Pohlad {
  const ctx = platno.getContext('2d')!;
  const siroke = rez === 'vedla' || rez === 'obrazovka', zrkadlo = rez === 'zrkadlo';
  let W = 0, H = 0, dpr = 1;
  let uhol = 0.6, k = 9, cx = 0, cz = 0, zakl = 0.56;
  let sklon = 0.55; // náklon pohľadu (ťahanie hore/dole)
  let ciel: { k: number; cx: number; cz: number; zakl: number } | null = null;
  let otacat = false, ukazMedian = true, vybrana: number | null = null, akt: Veza | null = null;
  const zakladK = () => Math.min(W, H * 1.6) / (siroke ? 100 : rez === 'duel' ? 58 : zrkadlo ? 52 : 46);
  const velkost = () => {
    W = scena.clientWidth; H = scena.clientHeight; dpr = Math.min(devicePixelRatio, 2);
    platno.width = W * dpr; platno.height = H * dpr;
    if (!ciel && vybrana === null) k = zakladK();
  };
  const ro = new ResizeObserver(velkost); ro.observe(scena); velkost();
  const proj = (x: number, y: number, z: number): [number, number] => {
    const dx = x - cx, dz = z - cz;
    const rx = dx * Math.cos(uhol) - dz * Math.sin(uhol), rz = dx * Math.sin(uhol) + dz * Math.cos(uhol);
    return [W / 2 + rx * k, H * zakl + rz * k * sklon - y * k * Math.sqrt(1 - sklon * sklon) * 1.02];
  };
  const hlbka = (x: number, z: number) => { const dx = x - cx, dz = z - cz; return dx * Math.sin(uhol) + dz * Math.cos(uhol); };
  type Tvar = { v: Veza; poly: [number, number][][] };
  let tvary: Tvar[] = [];
  const cesta = (b: [number, number][]) => { ctx.beginPath(); b.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); };
  const poly = (b: [number, number][], fill: string, stroke?: string, alpha = 1) => {
    ctx.globalAlpha = alpha; cesta(b); ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); } ctx.globalAlpha = 1;
  };
  const roh = (x0: number, z0: number, a: number, b: number, rot: number, y: number) =>
    [[-a, -b], [a, -b], [a, b], [-a, b]].map(([lx, lz]) => proj(x0 + lx * Math.cos(rot) + lz * Math.sin(rot), y, z0 - lx * Math.sin(rot) + lz * Math.cos(rot)));
  const tmave = (hex: string, t: number) => mix(hex, '#07090d', t);
  let beh = true, raf = 0, posl = performance.now();
  const vykresli = (t: number) => {
    const dt = Math.min(50, t - posl); posl = t;
    if (otacat) uhol += dt * 0.00012;
    if (ciel) { k += (ciel.k - k) * 0.08; cx += (ciel.cx - cx) * 0.08; cz += (ciel.cz - cz) * 0.08; zakl += (ciel.zakl - zakl) * 0.08; if (Math.abs(ciel.k - k) < 0.01 && Math.hypot(ciel.cx - cx, ciel.cz - cz) < 0.01) ciel = null; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#07090d'; ctx.globalAlpha = 0; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
    for (let g = -40; g <= 40; g += 4) {
      let a = proj(g, 0, -40), b = proj(g, 0, 40); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke();
      a = proj(-40, 0, g); b = proj(40, 0, g); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke();
    }
    for (const s of stvrte) {
      poly(roh(s.cx, s.cz, s.sir / 2, s.hl / 2, -s.uhol + Math.PI / 2, s.sklo ? 0 : 0.18), '#111722', mix(FARBY[s.i % FARBY.length], '#111722', 0.4), (vybrana === null || vybrana === s.i ? 1 : 0.35) * (s.sklo ? 0.35 : 1));
      if (s.delic) { const r = roh(s.cx, s.cz, 0.04, s.hl / 2, -s.uhol + Math.PI / 2, 0.2); ctx.strokeStyle = '#e9eef5'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(...r[0]); ctx.lineTo(...r[3]); ctx.stroke(); }
    }
    tvary = [];
    for (const v of [...vsetky].sort((a, b) => hlbka(a.wx, a.wz) - hlbka(b.wx, b.wz))) {
      const h = vyskaTeraz(v, t, reduce);
      const y0 = v.dole ? 0 : zrkadlo ? 0.02 : 0.18;
      const dno = roh(v.wx, v.wz, v.w / 2, v.w / 2, v.rot, y0), vrch = roh(v.wx, v.wz, v.w / 2, v.w / 2, v.rot, v.dole ? -h : y0 + h);
      const f = farbaVeze(v), al = vybrana === null || vybrana === v.x.obl ? 1 : 0.16;
      const steny: [number, number][][] = [];
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4; const st: [number, number][] = [dno[i], dno[j], vrch[j], vrch[i]];
        const plocha = (st[1][0] - st[0][0]) * (st[2][1] - st[0][1]) - (st[2][0] - st[0][0]) * (st[1][1] - st[0][1]);
        if (v.dole ? plocha > 0 : plocha < 0) { steny.push(st); poly(st, tmave(f, 0.25 + (i % 2) * 0.18), undefined, al); }
      }
      if (!v.dole) poly(vrch, v === akt ? '#ffffff' : f, 'rgba(0,0,0,0.25)', al);
      if (!v.farba && extrem(v.x.p) && al === 1) { ctx.shadowColor = f; ctx.shadowBlur = 10; poly(vrch, f, undefined, 0.6); ctx.shadowBlur = 0; }
      if (v.h2 != null && al === 1) {
        const o = roh(v.wx, v.wz, 0.48, 0.48, v.rot, 0.18 + v.h2), od = roh(v.wx, v.wz, 0.48, 0.48, v.rot, 0.18);
        ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 1.2; cesta(o); ctx.stroke();
        ctx.beginPath(); for (let i = 0; i < 4; i++) { ctx.moveTo(...od[i]); ctx.lineTo(...o[i]); } ctx.globalAlpha = 0.45; ctx.stroke(); ctx.globalAlpha = 1;
      }
      if (al === 1) tvary.push({ v, poly: [vrch, ...steny] });
    }
    if (ukazMedian) {
      ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(143,155,173,0.55)';
      for (const s of stvrte) {
        if (vybrana !== null && vybrana !== s.i) continue;
        const r = roh(s.cx, s.cz, s.sir / 2 - 0.05, s.hl / 2 - 0.05, -s.uhol + Math.PI / 2, vyska(50) + 0.18);
        poly(r, 'rgba(233,238,245,0.06)'); cesta(r); ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    stitky((x, y, z) => { const p = proj(x, y, z); return p[0] < -20 || p[0] > W + 20 || p[1] < -10 || p[1] > H + 10 ? null : p; });
  };
  const slucka = (t: number) => { if (!beh) return; vykresli(t); raf = requestAnimationFrame(slucka); };
  raf = requestAnimationFrame(slucka);
  // gestá: jeden prst/myš = otáčanie (vodorovne) a náklon (zvisle), dva prsty = priblíženie
  const prsty = new Map<number, [number, number]>();
  let stiep = 0;
  const vzd = () => { const [a, b] = [...prsty.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  const dole = (e: PointerEvent) => { prsty.set(e.pointerId, [e.clientX, e.clientY]); platno.setPointerCapture(e.pointerId); ciel = null; if (prsty.size === 2) stiep = vzd(); };
  const pohyb = (e: PointerEvent) => {
    const pred = prsty.get(e.pointerId); if (!pred) return;
    prsty.set(e.pointerId, [e.clientX, e.clientY]);
    if (prsty.size >= 2) { const d = vzd(); if (stiep > 0) k = Math.max(4, Math.min(60, k * (d / stiep))); stiep = d; return; }
    uhol += (e.clientX - pred[0]) * 0.008;
    sklon = Math.max(0.2, Math.min(0.92, sklon + (e.clientY - pred[1]) * 0.004));
  };
  const hore = (e: PointerEvent) => { prsty.delete(e.pointerId); stiep = prsty.size === 2 ? vzd() : 0; };
  const koliesko = (e: WheelEvent) => { e.preventDefault(); k = Math.max(4, Math.min(60, k * (e.deltaY < 0 ? 1.1 : 0.9))); ciel = null; };
  platno.addEventListener('pointerdown', dole); platno.addEventListener('pointermove', pohyb); platno.addEventListener('pointerup', hore); platno.addEventListener('pointercancel', hore); platno.addEventListener('wheel', koliesko, { passive: false });
  const vnutri = (px: number, py: number, p: [number, number][]) => {
    let dnu = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > py) !== (p[j][1] > py) && px < ((p[j][0] - p[i][0]) * (py - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) dnu = !dnu;
    return dnu;
  };
  return {
    vyberOblast(i) {
      vybrana = i;
      if (i === null) ciel = { k: zakladK(), cx: 0, cz: 0, zakl: 0.56 };
      else { const s = stvrte.find((x) => x.i === i)!; ciel = { k: Math.min(W / 16, H / 11), cx: s.cx, cz: s.cz, zakl: 0.78 }; }
    },
    zvyrazni(v) { akt = v; },
    bodVeze(v) { return proj(v.wx, v.dole ? -v.h - 0.4 : v.h + 0.4, v.wz); },
    zasah(px, py) { for (let i = tvary.length - 1; i >= 0; i--) if (tvary[i].poly.some((p) => vnutri(px, py, p))) return tvary[i].v; return undefined; },
    median(z) { ukazMedian = z; },
    otacat(z) { otacat = z; },
    obnovFarby() { /* farby sa počítajú pri každom kreslení */ },
    snimka() { vykresli(performance.now()); },
    zrus() { beh = false; cancelAnimationFrame(raf); ro.disconnect(); platno.removeEventListener('wheel', koliesko); },
  };
}
