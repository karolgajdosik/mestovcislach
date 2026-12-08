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

// Variant navigácie mesta (náhľady 12/2026): A = rozbaľovací panel „Všetko o meste“ pri meste v páse miest,
// B = rozcestník s dlaždicami na úvodnej stránke mesta. Drobčeky a stránky témy nad obsahom majú obe.
export const NAVIGACIA: 'A' | 'B' = 'A';

/** Krátky popis stránky mesta (panel „Všetko o meste“ a dlaždice rozcestníka). */
export const POPIS: Record<string, string> = {
  '': 'hlavné čísla mesta na jednej stránke', '#teraz': 'počasie, ovzdušie, výstrahy a rieka práve teraz',
  novinky: 'nové dáta, zmluvy a rozhodnutia', kalendar: 'zastupiteľstvá, voľby, sviatky a termíny', pribeh: 'ako sa mesto zmenilo za 10 rokov',
  kviz: '10 otázok o vašom meste', katalog: 'všetky datasety mesta na stiahnutie', upozornenia: 'novinky o meste e-mailom',
  obyvatelia: 'vek, vzdelanie, sťahovanie, mestské časti', '#obyvatelia': 'vek, vzdelanie, sťahovanie',
  zivot: 'školy, zdravie, kriminalita, kultúra, vlaky', vybavenost: 'lekári, lekárne, ihriská, obchody',
  skoly: 'materské, základné a stredné školy', stvrte: 'ktorá časť mesta sa vám hodí', adresa: 'čo je pri vašej adrese: škola, MHD, lekár',
  '#praca': 'nezamestnanosť, firmy, byty a ceny', doprava: 'uzávierky, MHD, premávka, cyklotrasy', odchody: 'najbližšie odchody zo zastávok',
  dosah: 'kam sa dostanete MHD za 15, 30 a 45 minút', prostredie: 'ovzdušie, zeleň, hluk a odpad', bezpecnost: 'kriminalita, nehody, hasiči',
  vystavba: 'stavebné zámery EIA a nové byty', '#stavby': 'stavebné zámery EIA a nové byty',
  samosprava: 'zmluvy, faktúry, hlasovania poslancov', financie: 'rozpočet, zmluvy, faktúry, majetok', dane: 'na čo idú vaše dane – kalkulačka',
  volby: 'výsledky volieb a účasť', zastupitelstvo: 'poslanci, dochádzka a hlasovania',
  mapa: 'všetky vrstvy na jednej mape', 'mestske-casti': 'profily mestských častí v číslach',
};
