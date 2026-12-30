// Prechod medzi profilmi poslancov bez nového načítania 3D zasadačky: text stránky sa vezme z hotovej stránky vybraného člena.
import type { Clen, Zasadacka } from './scena-poslanec';
import { scenaPoNacitani } from './scena-spusti';

export function profilPoslanca() {
  const host = document.querySelector<HTMLElement>('[data-scena="poslanec"]'); if (!host) return;
  const C: Clen[] = JSON.parse(host.querySelector('.sc-udaje')!.textContent!), obvody = !!host.dataset.obvody;
  let ja = Number(host.dataset.ja), sala: Zasadacka | null = null, posl = 0;
  const cesta = (u: string) => new URL(u, location.href).pathname.replace(/\/$/, ''), index = (u: string) => C.findIndex((c) => cesta(c[3]) === cesta(u));

  async function otvor(i: number, zapis = true) {
    const u = cesta(C[i][3]) + '/', ide = ++posl; ja = i; sala?.vyber(i);
    try {
      const r = await fetch(u); if (!r.ok) throw new Error(u); const d = new DOMParser().parseFromString(await r.text(), 'text/html'); if (ide !== posl) return;
      const nove = [...d.querySelectorAll('[data-vymen]')], stare = [...document.querySelectorAll<HTMLElement>('[data-vymen]')];
      if (!nove.length || nove.length !== stare.length) throw new Error('iná stránka');
      if (zapis) history.pushState({ poslanec: 1 }, '', u);
      stare.forEach((s, j) => s.replaceChildren(...[...nove[j].childNodes].map((x) => document.importNode(x, true))));
      document.title = d.title; for (const q of ['link[rel=canonical]', 'meta[name=description]']) { const a = document.querySelector(q), b = d.querySelector(q); if (a && b) a.replaceWith(document.importNode(b, true)); }
      const z = document.querySelector<HTMLElement>('.poslat-btn'), zn = d.querySelector<HTMLElement>('.poslat-btn'); if (z && zn) z.dataset.text = zn.dataset.text ?? '';
    } catch { if (ide === posl) location.href = u; }
  }
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('[data-vymen] a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !sala) return;
    const i = index(a.href); if (i < 0) return; e.preventDefault(); if (i === ja) return; otvor(i); if (host.getBoundingClientRect().top < 0) host.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
  addEventListener('popstate', () => { const i = index(location.href); if (i >= 0 && i !== ja) otvor(i, false); });
  scenaPoNacitani(host, async () => { const { zasadacka } = await import('./scena-poslanec'); sala = await zasadacka(host, C, ja, obvody, (i) => otvor(i)); });
}
