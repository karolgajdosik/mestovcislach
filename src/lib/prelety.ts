// Filmové prelety miest (skutočné výšky a letecké snímky). Súbory a údaje sú v socialne/prelety, postup výroby v socialne/README.md
import data from '../../socialne/prelety/filmy.json';

export type Prelet = { slug: string; nazov: string; trv: number; zastavky: [string, number][]; hls: string; mp4: string; obal: string };
export const PRELETY: Prelet[] = Object.entries(data as unknown as Record<string, Pick<Prelet, 'nazov' | 'trv' | 'zastavky'>>)
  .map(([slug, d]) => ({ slug, ...d, hls: `/videa/prelety/${slug}/film.m3u8`, mp4: `/videa/prelety/${slug}/mobil.mp4`, obal: `/videa/prelety/${slug}/obal.jpg` }));
export const preletMesta = (cesta: string) => PRELETY.find((p) => p.slug === cesta.replace(/^\/|\/$/g, '').replace(/\/index\.html$/, ''));

/** Starší prelet nad mapou (skladá sa v prehliadači) je skrytý, aby mal web jeden vzhľad preletov. Kód ostáva, `true` ho vráti na stránky obcí aj do Videozóny. */
export const STARE_PRELETY = false;
