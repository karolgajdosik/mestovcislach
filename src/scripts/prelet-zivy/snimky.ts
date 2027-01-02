// Úradné letecké snímky (ortofotomozaika GKÚ Bratislava a NLC, CC BY 4.0) zo služby ZBGIS, priamo z prehliadača návštevníka.
// Služba je dostupná len zo Slovenska. Kde neodpovedá, použijú sa vlastné kópie tých istých snímok (zoznam obcí je v data/prelety-kopie.json). Skúša sa ArcGIS REST aj WMS, vyhrá prvý spôsob, ktorý prejde cez CORS a vráti skutočnú snímku.
const AGS = 'https://zbgis.skgeodesy.sk/zbgis/rest/services/Ortofoto/MapServer', WMS = 'https://zbgisws.skgeodesy.sk/zbgis_ortofoto_wms/service.svc/get';
export type Vyrez = [number, number, number, number];
type Sablona = (b: Vyrez, R: number) => string;
const cas = <X,>(p: Promise<X>, ms: number) => Promise.race([p, new Promise<never>((_, z) => setTimeout(() => z(new Error('čas')), ms))]);

/** Prázdna snímka („bez dát“) je jednofarebná, posudzuje sa rozptyl jasu. */
function skutocna(o: ImageBitmap) {
  const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d')!; g.drawImage(o, 0, 0, 32, 32); const d = g.getImageData(0, 0, 32, 32).data; let s = 0, s2 = 0, n = 0;
  for (let k = 0; k < d.length; k += 4) { if (d[k + 3] < 10) continue; const j = 0.3 * d[k] + 0.59 * d[k + 1] + 0.11 * d[k + 2]; s += j; s2 += j * j; n++; }
  const p = s / (n || 1); return n > 100 && Math.sqrt(Math.max(0, s2 / n - p * p)) > 6 && p < 245;
}
async function stiahni(u: string, ms: number, znak?: AbortSignal) {
  const r = await cas(fetch(u, { mode: 'cors', signal: znak }), ms); if (!r.ok || !(r.headers.get('content-type') ?? '').startsWith('image/')) throw new Error('snímka'); return createImageBitmap(await cas(r.blob(), ms));
}
const ags: Sablona = (b, R) => `${AGS}/export?bbox=${b.map((x) => x.toFixed(2)).join(',')}&bboxSR=3857&imageSR=3857&size=${R},${R}&format=jpg&transparent=false&f=image`;
const wms = (vrstva: string): Sablona => (b, R) => `${WMS}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=${encodeURIComponent(vrstva)}&STYLES=&CRS=EPSG:3857&BBOX=${b.map((x) => x.toFixed(2)).join(',')}&WIDTH=${R}&HEIGHT=${R}&FORMAT=image/jpeg`;

let zdroj: Promise<Sablona | null> | null = null, krajina: Promise<boolean> | null = null;
export const vZahranici = () => (krajina ??= cas(fetch('/cdn-cgi/trace').then((r) => (r.ok ? r.text() : '')), 3000).then((t) => /^loc=(?!SK|XX|T1)[A-Z]{2}$/m.test(t), () => false));
/** Nájde spôsob, ktorým sa dajú snímky čítať; `x`, `y` je stred obce v EPSG:3857. */
export function najdiZdroj(x: number, y: number) {
  return (zdroj ??= (async () => {
    // krajinu pozná Cloudflare; mimo Slovenska služba neodpovedá, preto sa na ňu nečaká dlho
    const doma = !(await vZahranici()), skus = async (s: Sablona) => { try { const o = await stiahni(s([x - 400, y - 400, x + 400, y + 400], 512), doma ? 15000 : 4000), ok = skutocna(o); o.close(); return ok; } catch { return false; } };
    if (await skus(ags)) return ags; if (!doma) { zdroj = null; return null; }
    try {
      const t = await cas(fetch(`${WMS}?SERVICE=WMS&REQUEST=GetCapabilities&VERSION=1.3.0`, { mode: 'cors' }).then((r) => (r.ok ? r.text() : Promise.reject())), 8000), d = new DOMParser().parseFromString(t, 'text/xml');
      for (const v of [...new Set([...d.getElementsByTagName('Name')].filter((n) => n.parentElement?.tagName === 'Layer').map((n) => n.textContent?.trim()).filter(Boolean) as string[])].slice(0, 8)) if (await skus(wms(v))) return wms(v);
    } catch { /* služba neodpovedá */ }
    zdroj = null; return null;
  })());
}
/** Vlastné kópie z otvorených súborov GKÚ a NLC (CC BY 4.0), jeden súbor na dlaždicu aj s presahom; `k` je z/x/y, blízke dlaždice majú aj dvojnásobný rozmer. Úložisko má limit 20 000 súborov, preto ich je viac, `n` je číslo z údajov obce. */
export const kopie = (n: number, znak: AbortSignal) => async (_: Vyrez, R: number, k: string): Promise<ImageBitmap | null> => {
  for (let i = 0; i < 2; i++) try { return await stiahni(`https://mesto-snimky${n > 1 ? `-${n}` : ''}.pages.dev/${k}${R > 1024 ? '-2' : ''}.webp`, 25000, znak); } catch { if (znak.aborted) return null; } return null;
};
/** Sťahovač so šiestimi súbežnými požiadavkami; keď služba veľkú snímku odmietne, poskladá ju zo štyroch. */
export function stahovac(s: Sablona, znak: AbortSignal) {
  let bezi = 0; const rad: (() => void)[] = [], miesto = () => new Promise<void>((ok) => { if (bezi < 6) { bezi++; ok(); } else rad.push(() => { bezi++; ok(); }); }), pusti = () => { bezi--; rad.shift()?.(); };
  const jedna = async (b: Vyrez, R: number) => { for (let i = 0; i < 2; i++) { await miesto(); try { if (znak.aborted) return null; return await stiahni(s(b, R), 25000, znak); } catch { /* druhý pokus */ } finally { pusti(); } } return null; };
  return async function foto(b: Vyrez, R: number): Promise<ImageBitmap | null> {
    const o = await jedna(b, R); if (o || R <= 1024 || znak.aborted) return o;
    const c = new OffscreenCanvas(R, R), g = c.getContext('2d')!, h = R / 2, mx = (b[0] + b[2]) / 2, my = (b[1] + b[3]) / 2, q = await Promise.all(([[b[0], my, mx, b[3]], [mx, my, b[2], b[3]], [b[0], b[1], mx, my], [mx, b[1], b[2], my]] as Vyrez[]).map((v) => jedna(v, h)));
    if (!q.some(Boolean)) return null; q.forEach((o2, i) => { if (o2) { g.drawImage(o2, (i % 2) * h, i > 1 ? h : 0, h, h); o2.close(); } }); return c.transferToImageBitmap();
  };
}
