// Anonymné počítadlo používania Dátového štúdia: ktoré pohľady, tlačidlá a ukazovatele ľudia používajú.
// Bez cookies, IP adries a identifikátorov – prehliadač pošle po návšteve JEDEN súhrn (sendBeacon) len vtedy,
// keď človek v štúdiu niečo urobil; uložia sa len súčty za mesiac. Roboty a cudzie weby sa nepočítajú.
// KV väzba SUBOJ, kľúč studio:<RRRR-MM> → { "navstevy": n, "pohlad:susedia": n, "akcia:csv": n, "ukaz:kg": n, … }.
// Limit KV (free): 1 000 zápisov za deň na účet – jeden zápis na návštevu s aktivitou.
const json = (stav: number, d: unknown, cache = 'no-store') => new Response(JSON.stringify(d), { status: stav, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache } });
const mesiac = (posun = 0) => { const d = new Date(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + posun); return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Bratislava', year: 'numeric', month: '2-digit' }).format(d); };
const ROBOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|curl|wget|python|go-http/i;
const UDALOST = /^(pohlad|sosovka|akcia|ukaz|typ):[a-z0-9-]{1,24}$/;
const MAX_KLUCOV = 600;

export const onRequestPost = async ({ request, env }: any) => {
  if (!env.SUBOJ) return new Response(null, { status: 204 });
  const ua = request.headers.get('user-agent') ?? '';
  let host = '';
  try { host = new URL(request.headers.get('origin') ?? request.headers.get('referer') ?? '').hostname; } catch { /* bez pôvodu */ }
  if (ROBOT.test(ua) || !(host === 'mestovcislach.sk' || host.endsWith('.mestovcislach.sk') || host.endsWith('.pages.dev'))) return new Response(null, { status: 204 });
  let d: any;
  try { d = JSON.parse(await request.text()); } catch { return json(400, { ok: false }); }
  const ud = (Array.isArray(d?.u) ? d.u : []).map(String).filter((x: string) => UDALOST.test(x)).slice(0, 40) as string[];
  if (!ud.length) return new Response(null, { status: 204 });
  const kluc = `studio:${mesiac()}`;
  const tab = ((await env.SUBOJ.get(kluc, 'json')) ?? {}) as Record<string, number>;
  tab.navstevy = (tab.navstevy ?? 0) + 1;
  for (const x of new Set(ud)) { if (tab[x] == null && Object.keys(tab).length >= MAX_KLUCOV) continue; tab[x] = (tab[x] ?? 0) + 1; }
  await env.SUBOJ.put(kluc, JSON.stringify(tab), { expirationTtl: 800 * 864e2 });
  return new Response(null, { status: 204 });
};

/** Súhrn za posledné mesiace (verejné – len počty návštev, pri ktorých sa daná vec použila). */
export const onRequestGet = async ({ request, env }: any) => {
  if (!env.SUBOJ) return json(503, { ok: false });
  const n = Math.min(12, Math.max(1, Number(new URL(request.url).searchParams.get('mesiace')) || 3));
  const out: Record<string, Record<string, number>> = {};
  for (let i = 0; i > -n; i--) { const m = mesiac(i); out[m] = ((await env.SUBOJ.get(`studio:${m}`, 'json')) ?? {}) as Record<string, number>; }
  return json(200, { ok: true, mesiace: out }, 'public, max-age=300');
};
