// Témy krajského mesta (reorganizácia 12/2026): 6 tém ako na stránke obce. Každá stránka mesta patrí do jednej témy –
// rovnaké rozdelenie používajú karty nad obsahom (KartyMesta.astro, druhý riadok = stránky témy) aj mobilné menu.
export type Polozka = [string, string, string]; // [href, text, ikona]
export type Tema = { id: string; n: string; casti: string[]; studio: string; studioN: string };

export const TEMY: Tema[] = [
  { id: 'prehlad', n: 'Prehľad', casti: ['', '#teraz', 'novinky', 'kalendar', 'pribeh', 'upozornenia', 'kviz', 'katalog'], studio: '', studioN: 'Celé mesto v 3D' },
  { id: 'ludia', n: 'Ľudia', casti: ['obyvatelia', '#obyvatelia'], studio: '&obl=0', studioN: 'Ľudia v 3D' },
  { id: 'zivot', n: 'Život a bývanie', casti: ['zivot', 'vybavenost', 'skoly', 'stvrte', 'adresa', '#praca', 'doprava', 'odchody', 'dosah', 'prostredie', 'bezpecnost', 'vystavba', '#stavby'], studio: '&obl=5', studioN: 'Služby v 3D' },
  { id: 'peniaze', n: 'Peniaze', casti: ['samosprava', 'financie', 'dane'], studio: '&obl=3', studioN: 'Peniaze v 3D' },
  { id: 'volby', n: 'Voľby', casti: ['volby', 'zastupitelstvo', 'poslanci'], studio: '&obl=9', studioN: 'Voľby v 3D' },
  { id: 'okolie', n: 'Mapa a okolie', casti: ['mapa', 'mestske-casti'], studio: '&v=susedia', studioN: 'Susedia na mape' },
];

/** Kľúč stránky mesta z adresy: '' (prehľad), 'volby', '#teraz'… */
export const klucStranky = (href: string, slug: string) => href.replace(new RegExp(`^/${slug}`), '').replace(/^\//, '').split('/')[0];

/** Položky menu mesta rozdelené do tém (3D štúdio a celoštátne Porovnanie sa vynechajú – majú vlastné tlačidlá). */
export function temyMesta(menu: Polozka[], slug: string) {
  const pol = menu.filter(([h]) => h.startsWith(`/${slug}`));
  return TEMY.map((t) => {
    // poradie podľa témy (nie podľa menu), prvá položka je cieľ karty
    const p = t.casti.flatMap((c) => pol.filter(([h]) => klucStranky(h, slug) === c));
    return { ...t, pol: p };
  }).map((t, i, vs) => (i === 0 ? { ...t, pol: [...t.pol, ...pol.filter(([h]) => !vs.some((v) => v.casti.includes(klucStranky(h, slug))))] } : t))
    .filter((t) => t.pol.length);
}

/** Téma, do ktorej patrí otvorená stránka. */
export function aktivnaTema<T extends Tema>(temy: T[], cesta: string, slug: string): T {
  const sub = klucStranky(cesta.replace(/\/$/, ''), slug);
  return temy.find((t) => t.casti.includes(sub)) ?? temy[0];
}
