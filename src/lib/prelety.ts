// Filmové prelety miest: skutočné zábery z dronu (`dron` = autor na Pexels), 3D snímky z Google Earth Studia (`google`) alebo let nad leteckou snímkou so skutočnými výškami. Súbory a údaje sú v socialne/prelety, postup výroby v socialne/README.md
import data from '../../socialne/prelety/filmy.json';

/** cesta = stránka obce, dir = priečinok so súbormi (bez nich platí slug) */
export type Prelet = { slug: string; nazov: string; trv: number; zastavky: [string, number][]; cesta: string; dir: string; dron?: string; google?: boolean; hls: string; mp4: string; obal: string };
type Zaznam = Pick<Prelet, 'nazov' | 'trv' | 'zastavky'> & Partial<Pick<Prelet, 'cesta' | 'dir' | 'dron' | 'google'>>;
export const PRELETY: Prelet[] = Object.entries(data as unknown as Record<string, Zaznam>)
  .map(([slug, d]) => { const dir = d.dir ?? slug, a = `/videa/prelety/${dir}`; return { slug, cesta: `/${slug}/`, ...d, dir, hls: `${a}/film.m3u8`, mp4: `${a}/mobil.mp4`, obal: `${a}/obal.jpg` }; });
export const preletMesta = (cesta: string) => PRELETY.find((p) => p.cesta === `/${cesta.replace(/\/index\.html$/, '').replace(/^\/+|\/+$/g, '')}/`);
/** krátke uvedenie autora záberu pri náhľade (v orezanom náhľade nápis z filmu nemusí byť vidieť) */
export const autorPreletu = (p: Prelet) => (p.dron ? `${p.dron} / Pexels` : p.google ? 'Google Earth' : '');
/** riadok pod názvom filmu */
export const popisPreletu = (p: Prelet) => `${p.dron ? 'Skutočné zábery z dronu s informáciami a hlasom' : p.google ? 'Let nad mestom z Google Earth s hlasom' : 'Prelet nad pamiatkami s hlasom'}, ${Math.floor(p.trv / 60)}:${String(p.trv % 60).padStart(2, '0')}`;

/** Starší prelet nad mapou (skladá sa v prehliadači) je skrytý, aby mal web jeden vzhľad preletov. Kód ostáva, `true` ho vráti na stránky obcí aj do Videozóny. */
export const STARE_PRELETY = false;
