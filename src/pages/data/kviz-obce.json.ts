// Poloha a veľkosť všetkých obcí pre nočnú mapu v kvízoch (src/scripts/kviz-mapa.ts) – jeden súbor pre celý web.
import type { APIRoute } from 'astro';
import { mapaKvizu } from '../../lib/kviz-slovensko';
export const GET: APIRoute = () => new Response(JSON.stringify(mapaKvizu()), { headers: { 'Content-Type': 'application/json' } });
