// Mapa na úvode: poloha a šesť čísel každej obce, v rovnakom poradí ako obce v /data/obce.json (názvy a adresy sú tam).
import type { APIRoute } from 'astro';
import { kraje, nezamInfo } from '../../lib/obce';
import { riadkyStudia } from '../../lib/studio-ukazovatele';

const KLUCE = ['obyv', 'nez', 'vek', 'les', 'tri', 'uc'];
export const GET: APIRoute = () => {
  // nezamestnanosť na dve desatinné miesta ako inde na webe (v štúdiu je zaokrúhlená na jedno)
  const nez: Record<string, { pdu?: number }> = nezamInfo()?.obce ?? {};
  const r = new Map(riadkyStudia().map((x) => [x.kod, x])), z = (n: number | null | undefined, d: number) => (typeof n === 'number' && isFinite(n) ? Number(n.toFixed(d)) : null);
  const obce = kraje().flatMap((k) => k.okresy.flatMap((o) => o.obce.map((x) => { const u = r.get(x.kod); return [z(u?.lat, 3), z(u?.lon, 3), ...KLUCE.map((c) => (c === 'nez' ? z(nez[x.kod]?.pdu ?? u?.h.nez, 2) : z(u?.h[c], c === 'obyv' ? 0 : 1)))]; })));
  return new Response(JSON.stringify(obce), { headers: { 'Content-Type': 'application/json' } });
};
