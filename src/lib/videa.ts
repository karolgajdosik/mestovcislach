// Videá zverejnené na YouTube (stav zapisuje scripts/youtube.py do socialne/{reels,youtube}/*/reel.json)
export const KANAL = 'https://www.youtube.com/@Mestovcislach';
const NAJVIAC = 12; // každé video má na webe vlastný obrázok a Cloudflare Pages dovolí 20 000 súborov

type Reel = { id: string; yt?: string | null; yt_nazov?: string; yt_datum?: string; tema?: string };
export type Video = { id: string; nazov: string; tema: string; datum: string; obal: string };

const reely = Object.entries(import.meta.glob<Reel>(['../../socialne/reels/*/reel.json', '../../socialne/youtube/*/reel.json'], { eager: true, import: 'default' }));

/** Najnovšie prvé. „prebieha“ = nahrávanie sa začalo, ale nevieme, či je video vonku. Obrázok robí src/pages/videa/[reel].jpg.ts. */
export const VIDEA: (Video & { reel: string; subor: string })[] = reely
  .filter(([, r]) => r.yt && r.yt !== 'prebieha')
  .map(([cesta, r]) => ({ id: r.yt!, nazov: r.yt_nazov!, tema: r.tema!, datum: r.yt_datum!, obal: `/videa/${r.id}.jpg`, reel: r.id, subor: cesta.replace('../../', '').replace('reel.json', 'obal.jpg') }))
  .sort((a, b) => b.datum.localeCompare(a.datum))
  .slice(0, NAJVIAC);
