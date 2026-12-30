// Osem krajských miest má k 3D preletu letecké snímky a podrobné modely pamiatok.
// Snímky mesta sú v jednom súbore (menší pre mobil má na konci -m): 4 bajty dĺžka zoznamu, zoznam {"z/x/y": [začiatok, dĺžka]} a za ním obrázky.
import type { Zdroje } from './krajina';

export const MESTA = new Set(['bratislava', 'trnava', 'trencin', 'nitra', 'zilina', 'banska-bystrica', 'presov', 'kosice']);
/** názov mesta z adresy stránky, ak má podrobný prelet */
export const mestoZ = (u: string): string | null => { const m = u.replace(/^\/|\/$/g, ''); return MESTA.has(m) ? m : null; };

async function stiahni(u: string, postup: (q: number) => void): Promise<ArrayBuffer> {
  const r = await fetch(u); if (!r.ok) throw new Error(`${u} ${r.status}`); const N = Number(r.headers.get('content-length')) || 0; if (!r.body || !N) return r.arrayBuffer();
  const kusy: Uint8Array[] = [], c = r.body.getReader(); let n = 0; for (;;) { const { done, value } = await c.read(); if (done) break; kusy.push(value); n += value.length; postup(Math.min(1, n / N)); }
  const o = new Uint8Array(n); let i = 0; for (const k of kusy) { o.set(k, i); i += k.length; } return o.buffer;
}
export function rozbal(b: ArrayBuffer): NonNullable<Zdroje['foto']> {
  const n = new DataView(b).getUint32(0, true), Z: Record<string, [number, number]> = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)));
  return (z, x, y) => { const k = Z[`${z}/${x}/${y}`]; return Promise.resolve(k ? new Blob([new Uint8Array(b, 4 + n + k[0], k[1])], { type: 'image/webp' }) : null); };
}
export async function zdrojeMesta(m: string, mobil: boolean, postup: (q: number) => void = () => {}): Promise<Pick<Zdroje, 'foto' | 'detail'>> {
  const [b, detail] = await Promise.all([stiahni(`/data/pamiatky/${m}${mobil ? '-m' : ''}.bin`, postup), fetch(`/data/pamiatky/${m}.json`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`${m} ${r.status}`))))]);
  return { foto: rozbal(b), detail };
}
