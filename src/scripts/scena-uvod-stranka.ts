// Úvod webu: hľadanie obce, témy a veta pod nimi. Funguje aj bez 3D (vtedy hľadanie vedie rovno na stránku obce).
import type { Mapa, ObecMapy, TemaMapy } from './scena-uvod';
import { scenaPoNacitani } from './scena-spusti';

type Zoznam = { okresy: [number, string, string][]; obce: [string, number, string, number][] };
const f = (n: number, d = 0) => n.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });
const norm = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const hx = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const TXT: ((v: number) => string)[] = [(v) => `${f(v)} ľudí`, (v) => `${f(v, 2)} %`, (v) => `${f(v, 1)} roka`, (v) => `${f(v, 1)} %`, (v) => `${f(v)} %`, (v) => `${f(v, 1)} %`];
const nacitaj = async <T,>(u: string): Promise<T> => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.json(); };

export function uvod() {
  const host = document.querySelector<HTMLElement>('[data-scena="uvod"]'); if (!host) return;
  const q = host.querySelector<HTMLInputElement>('#uv-q')!, ul = host.querySelector<HTMLUListElement>('#uv-navrhy')!, veta = host.querySelector<HTMLElement>('#uv-veta')!, otvor = host.querySelector<HTMLAnchorElement>('#uv-otvor')!, spat = host.querySelector<HTMLButtonElement>('#uv-spat')!;
  const tl = [...host.querySelectorAll<HTMLButtonElement>('.sc-temy button')], CO = tl.map((b) => b.dataset.co!), TEMY: TemaMapy[] = tl.map((b, i) => ({ farba: b.dataset.farba!, log: i === 0, t: TXT[i] }));
  let tema = Math.max(0, tl.findIndex((b) => b.getAttribute('aria-pressed') === 'true')), ja: number | null = null, mapa: Mapa | null = null, O: ObecMapy[] | null = null;
  let zoz: Promise<Zoznam> | null = null; const zoznam = () => (zoz ??= nacitaj<Zoznam>('/data/obce.json').catch((e) => { zoz = null; throw e; }));

  function popis() {
    otvor.hidden = spat.hidden = ja == null; if (!O || ja == null) { veta.textContent = `Každý stĺp svetla je jedna obec, výška je ${CO[tema]}.`; return; }
    const x = O[ja], v = x.h[tema], z = O.filter((y) => y.h[tema] != null), por = z.filter((y) => y.h[tema]! > (v ?? 0)).length + 1, menej = z.filter((y) => y.h[tema]! < (v ?? 0)).length; otvor.href = x.u; otvor.querySelector('span')!.textContent = x.n;
    veta.innerHTML = v == null ? `<b translate="no">${hx(x.n)}</b>, okres ${hx(x.ok)}: tento údaj chýba.` : `<b translate="no">${hx(x.n)}</b>, okres ${hx(x.ok)}: <b>${TXT[tema](v)}</b> (${CO[tema]}). ${por <= z.length / 2 ? `Je to ${por > 1 ? `${f(por)}. ` : ''}najvyššia hodnota z ${f(z.length)} obcí.` : `Nižšiu hodnotu má ${f(menej)} z ${f(z.length)} obcí.`}`;
  }
  tl.forEach((b, i) => b.addEventListener('click', () => { tema = i; tl.forEach((x, j) => x.setAttribute('aria-pressed', String(j === i))); const p = b.parentElement!; p.scrollTo({ left: b.offsetLeft - (p.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); mapa?.tema(i); popis(); }));
  function vyber(i: number) { ja = i; mapa?.vyber(i); popis(); }
  spat.addEventListener('click', () => { ja = null; q.value = ''; mapa?.vyber(null); popis(); });

  // hľadanie: vybraná obec sa ukáže na mape s číslom a tlačidlom na jej stránku; bez mapy sa rovno otvorí
  let akt = -1; const zavri = () => { ul.hidden = true; akt = -1; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); };
  q.addEventListener('focus', () => { zoznam().catch(() => {}); }, { once: true });
  q.addEventListener('input', async () => {
    const t = norm(q.value.trim()); if (t.length < 2) { zavri(); return; } let d: Zoznam; try { d = await zoznam(); } catch { return; } if (norm(q.value.trim()) !== t) return;
    const z = d.obce.map((x, i) => [x, i] as const).filter(([x]) => norm(x[0]).includes(t)).sort(([a], [b]) => Number(!norm(a[0]).startsWith(t)) - Number(!norm(b[0]).startsWith(t)) || b[3] - a[3]).slice(0, 6); akt = -1; q.removeAttribute('aria-activedescendant');
    ul.innerHTML = z.map(([x, i], k) => `<li role="option" id="uv-o${k}" aria-selected="false"><a href="${x[2]}" data-i="${i}" tabindex="-1"><b translate="no">${hx(x[0])}</b> <span>okres ${hx(d.okresy[x[1]][1])}</span></a></li>`).join('') || '<li class="uv-nic">Takú obec sme nenašli, skúste iný zápis.</li>'; ul.hidden = false; q.setAttribute('aria-expanded', 'true');
  });
  ul.addEventListener('click', (e) => { const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-i]'); if (!a || !mapa || (e as MouseEvent).metaKey || (e as MouseEvent).ctrlKey) return; e.preventDefault(); q.value = a.querySelector('b')!.textContent!; zavri(); vyber(Number(a.dataset.i)); q.blur(); });
  q.addEventListener('keydown', (e) => {
    const li = [...ul.querySelectorAll<HTMLLIElement>('li[role=option]')]; if (e.key === 'Escape') { zavri(); return; } if (ul.hidden || !li.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); akt = (akt + (e.key === 'ArrowDown' ? 1 : -1) + li.length + (akt < 0 && e.key === 'ArrowUp' ? 1 : 0)) % li.length; li.forEach((x, i) => x.setAttribute('aria-selected', String(i === akt))); q.setAttribute('aria-activedescendant', li[akt].id); }
    else if (e.key === 'Enter') { e.preventDefault(); li[Math.max(0, akt)].querySelector('a')!.click(); }
  });
  document.addEventListener('click', (e) => { if (!(e.target as Element).closest('.uv-hladaj')) zavri(); });

  scenaPoNacitani(host, async () => {
    try {
      const [{ mapaUvodu }, z, c] = await Promise.all([import('./scena-uvod'), zoznam(), nacitaj<(number | null)[][]>('/data/uvod-mapa.json')]); if (z.obce.length !== c.length) throw new Error('nesúhlasí počet obcí');
      O = z.obce.map((x, i) => ({ n: x[0], ok: z.okresy[x[1]][1], u: x[2], lat: c[i][0], lon: c[i][1], h: c[i].slice(2) }));
      const mesta = (host.dataset.mesta ?? '').split('|').map((n) => O!.reduce((b, x, i) => (x.n === n && (b < 0 || (x.h[0] ?? 0) > (O![b].h[0] ?? 0)) ? i : b), -1)).filter((i) => i >= 0);
      mapa = await mapaUvodu(host, O, TEMY, mesta, tema, vyber); if (ja != null) mapa?.vyber(ja); popis();
    } catch (e) { console.error(e); host.classList.add('sc-bez3d'); }
  });
}
