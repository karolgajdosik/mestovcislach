// Videá zverejnené na YouTube (stav zapisuje scripts/youtube.py do socialne/{reels,youtube}/*/reel.json)
export const KANAL = 'https://www.youtube.com/@Mestovcislach';
const NAJVIAC = 12; // každé video má na webe vlastný obrázok a Cloudflare Pages dovolí 20 000 súborov

type Reel = { id: string; yt?: string | null; yt_nazov?: string; yt_datum?: string; tema?: string; miesta?: Record<string, string> };
export type Video = { id: string; nazov: string; tema: string; datum: string; obal: string };

const reely = Object.entries(import.meta.glob<Reel>(['../../socialne/reels/*/reel.json', '../../socialne/youtube/*/reel.json'], { eager: true, import: 'default' }));

/** Najnovšie prvé. „prebieha“ = nahrávanie sa začalo, ale nevieme, či je video vonku. Obrázok robí src/pages/videa/[reel].jpg.ts. */
const VSETKY: (Video & { reel: string; subor: string; miesta: string[] })[] = reely
  .filter(([, r]) => r.yt && r.yt !== 'prebieha')
  .map(([cesta, r]) => ({ id: r.yt!, nazov: r.yt_nazov!, tema: r.tema!, datum: r.yt_datum!, obal: `/videa/${r.id}.jpg`, reel: r.id, subor: cesta.replace('../../', '').replace('reel.json', 'obal.jpg'), miesta: Object.values(r.miesta ?? {}) }))
  .sort((a, b) => b.datum.localeCompare(a.datum));

export const VIDEA = VSETKY.slice(0, NAJVIAC);
/** Videá s obrázkom na webe: najnovšie a tie, na ktoré odkazujú stránky miest. */
export const S_OBRAZKOM = VSETKY.filter((v, i) => i < NAJVIAC || v.miesta.length);
/** Najviac tri najnovšie videá, ktoré sa týkajú mesta, obce alebo mestskej časti s touto adresou (pole miesta v reel.json). */
export const videaMiesta = (cesta: string) => VSETKY.filter((v) => v.miesta.includes(cesta.replace(/\/(index\.html)?$/, ''))).slice(0, 3);
