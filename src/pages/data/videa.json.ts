// Videá na YouTube pre mobilnú appku: { kanal, videa: [{ id, nazov, tema, datum, obal }] }, najnovšie prvé
import type { APIRoute } from 'astro';
import { KANAL, VIDEA } from '../../lib/videa';

export const GET: APIRoute = ({ site }) => {
  const videa = VIDEA.map(({ reel, subor, miesta, ...v }) => ({ ...v, obal: new URL(v.obal, site).href }));
  return new Response(JSON.stringify({ kanal: KANAL, videa }), { headers: { 'Content-Type': 'application/json' } });
};
