// Zmluvy dodávateľov s mestami (posledných 50 na firmu), spojené do najviac 100 súborov podľa posledných dvoch číslic IČO:
// { ičo: dodávateľ }. Súbor na každú firmu by zabral tretinu limitu Cloudflare Pages (20 000 súborov).
import type { APIRoute } from 'astro';
import { dodavatelia, skupinaIco } from '../../../lib/dodavatelia';

export function getStaticPaths() {
  return [...new Set([...dodavatelia().keys()].map(skupinaIco))].map((skupina) => ({ params: { skupina } }));
}
export const GET: APIRoute = ({ params }) => {
  const x = [...dodavatelia().values()].filter((d) => skupinaIco(d.ico) === params.skupina)
    .map((d) => [d.ico, { ...d, suma: Math.round(d.suma), zmluvy: d.zmluvy.slice(0, 50) }]);
  return new Response(JSON.stringify(Object.fromEntries(x)), { headers: { 'Content-Type': 'application/json' } });
};
