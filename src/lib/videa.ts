// Videá zverejnené na YouTube (stav zapisuje scripts/youtube.py do socialne/{reels,youtube}/*/reel.json)
import dohody from '../../socialne/dohody.json';
import dlzkyJson from '../../socialne/web/dlzky.json';

export const KANAL = 'https://www.youtube.com/@Mestovcislach';
const NAJVIAC = 12; // každé video má na webe vlastný obrázok a Cloudflare Pages dovolí 20 000 súborov

type Reel = { id: string; text: string; datum?: string | null; cas?: string; schvalene?: boolean; fb?: string | null; ig?: string | null; web?: string; yt?: string | null; yt_nazov?: string; yt_datum?: string; tema?: string; miesta?: Record<string, string> };
export type Video = { id: string; nazov: string; tema: string; datum: string; obal: string };

const reely = Object.entries(import.meta.glob<Reel>(['../../socialne/reels/*/reel.json', '../../socialne/youtube/*/reel.json'], { eager: true, import: 'default' }));

const dlzky = dlzkyJson as Record<string, number>, zmensene = new Set(Object.keys(import.meta.glob('../../socialne/web/*.mp4', { query: '?url' })).map((x) => x.split('/').pop()!.replace('.mp4', '')));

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

// ---------- krátke videá, ktoré sa prehrávajú priamo vo Videozóne ----------
/** Verejné sú len vydané videá a tie, ktoré má web dovolené ukázať skôr (pole "web" s dátumom v reel.json). Videá dohodnuté s partnermi sem nepatria. */
const PARTNERSKE = new Set(dohody.filter((d) => d.web === 'mesto').map((d) => d.id));
const NA_WEBE_NAJVIAC = 150; // každé má dva súbory (video a obrázok)
const vonku = (x?: string | null) => !!x && x !== 'prebieha';
const nazovVidea = (r: Reel) => r.yt_nazov ?? r.text.split('\n')[0].split(/(?<=[.?!:])\s+(?=[A-ZÁČĎÉÍĽŇÓŠŤÚÝŽ])/)[0].replace(/[.:]$/, '');
const VETA_HLAS = 'Hlas: umelá inteligencia.';
export type Kratke = { id: string; nazov: string; tema: string; popis: string; zdroj: string; datum: string; trv: number; vopred: boolean; kolo: number; hlas: boolean; yt: string | null; mp4: string; obal: string; subory: { mp4: string; obal: string } };

export const KRATKE: Kratke[] = reely
  .filter(([, r]) => !PARTNERSKE.has(r.id) && r.schvalene && (vonku(r.fb) || vonku(r.ig) || vonku(r.yt) || r.web))
  .map(([cesta, r]) => {
    const dir = cesta.replace('../../', '').replace('/reel.json', ''), riadky = r.text.split('\n').map((x) => x.trim()).filter(Boolean), zdroj = riadky.find((x) => /^Zdroj/.test(x)) ?? '';
    return { id: r.id, nazov: nazovVidea(r), tema: r.tema ?? 'Slovensko', popis: riadky.filter((x) => x !== zdroj && x !== VETA_HLAS).join('\n'), zdroj: zdroj.replace(/^Zdroje?:\s*/, ''), hlas: r.text.includes(VETA_HLAS),
      datum: r.web ?? r.datum ?? r.yt_datum!, trv: dlzky[r.id] ?? 0, vopred: !vonku(r.fb) && !vonku(r.ig) && !vonku(r.yt), kolo: 0, yt: vonku(r.yt) ? r.yt! : null, mp4: `/videa/${r.id}.mp4`, obal: `/videa/${r.id}.jpg`, subory: { mp4: zmensene.has(r.id) ? `socialne/web/${r.id}.mp4` : `${dir}/video.mp4`, obal: `${dir}/obal.jpg` } };
  })
  // videá pustené vopred idú za vydané a striedajú témy, aby vedľa seba neboli rovnaké
  .map((v, i, a) => ({ ...v, kolo: a.slice(0, i).filter((x) => x.vopred && x.tema === v.tema).length }))
  .sort((a, b) => Number(a.vopred) - Number(b.vopred) || b.datum.localeCompare(a.datum) || a.kolo - b.kolo || a.nazov.localeCompare(b.nazov, 'sk'))
  .slice(0, NA_WEBE_NAJVIAC);

/** Najbližšie schválené premiéry (bez spoločných videí s partnermi); čo už prešlo, skryje stránka podľa času. */
export const PREMIERY = reely
  .filter(([, r]) => r.schvalene && r.datum && !PARTNERSKE.has(r.id) && !vonku(r.fb) && !vonku(r.ig) && !vonku(r.yt))
  .map(([, r]) => ({ nazov: nazovVidea(r), tema: r.tema ?? '', kedy: `${r.datum}T${r.cas ?? '15:23'}:00` }))
  .sort((a, b) => a.kedy.localeCompare(b.kedy)).slice(0, 14);

/** Obrázky pre src/pages/videa/[reel].jpg.ts: na stránky miest, do appky aj do Videozóny. */
export const OBALY = [...new Map([...S_OBRAZKOM.map((v) => [v.reel, v.subor] as const), ...KRATKE.map((v) => [v.id, v.subory.obal] as const)])];
