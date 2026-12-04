// „Tento údaj nesedí“ z Dátového štúdia: anonymné hlásenie chyby v údaji obce, okresu alebo kraja.
// Ukladá sa LEN kód miesta, kľúč ukazovateľa a dôvod z pevného zoznamu – žiadny voľný text (texty podnetov sa
// nezverejňujú), žiadne IP adresy ani identifikátory. Roboty a cudzie weby sa nepočítajú (ako functions/api/kviz.ts).
// KV väzba SUBOJ, kľúč hlasenia:<RRRR-MM> → { "<kód>|<ukazovateľ>": [nesprávna, zastaraná, chýba/navyše, iné] }.
// Prehľad: GET /api/nahlasit?mesiace=1..12 (stránka /stav-dat/, workflow Kontrola webu).
const json = (stav: number, d: unknown, cache = 'no-store') => new Response(JSON.stringify(d), { status: stav, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache } });
const mesiac = (posun = 0) => { const d = new Date(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + posun); return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Bratislava', year: 'numeric', month: '2-digit' }).format(d); };
const ROBOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|curl|wget|python|go-http/i;
const KOD = /^(\d{6}|(okres|kraj):[\p{L} .-]{2,40})$/u, UKAZ = /^[a-z0-9]{1,24}$/;
const MAX_KLUCOV = 3000, MAX_NA_KLUC = 999;
type Tab = Record<string, [number, number, number, number]>;

export const onRequestPost = async ({ request, env }: any) => {
  if (!env.SUBOJ) return json(503, { ok: false });
  const ua = request.headers.get('user-agent') ?? '';
  let host = '';
  try { host = new URL(request.headers.get('origin') ?? request.headers.get('referer') ?? '').hostname; } catch { /* bez pôvodu */ }
  if (ROBOT.test(ua) || !(host === 'mestovcislach.sk' || host.endsWith('.mestovcislach.sk') || host.endsWith('.pages.dev'))) return json(403, { ok: false });
  let d: any;
  try { d = JSON.parse(await request.text()); } catch { return json(400, { ok: false }); }
  const kod = String(d?.o ?? ''), k = String(d?.k ?? ''), dovod = Number(d?.d);
  if (!KOD.test(kod) || !UKAZ.test(k) || !(dovod >= 0 && dovod <= 3 && Number.isInteger(dovod))) return json(400, { ok: false });
  const kluc = `hlasenia:${mesiac()}`;
  const tab = ((await env.SUBOJ.get(kluc, 'json')) ?? {}) as Tab;
  const id = `${kod}|${k}`;
  if (!tab[id] && Object.keys(tab).length >= MAX_KLUCOV) return json(200, { ok: true });
  const r = tab[id] ?? [0, 0, 0, 0];
  if (r[dovod] < MAX_NA_KLUC) r[dovod]++;
  tab[id] = r;
  await env.SUBOJ.put(kluc, JSON.stringify(tab), { expirationTtl: 800 * 864e2 });
  return json(200, { ok: true });
};

/** Súhrn hlásení za posledné mesiace (verejné – len kódy miest, ukazovatele a počty). */
export const onRequestGet = async ({ request, env }: any) => {
  if (!env.SUBOJ) return json(503, { ok: false });
  const n = Math.min(12, Math.max(1, Number(new URL(request.url).searchParams.get('mesiace')) || 3));
  const out: Record<string, { hlaseni: number; top: [string, string, number[]][] }> = {};
  for (let i = 0; i > -n; i--) {
    const m = mesiac(i);
    const tab = ((await env.SUBOJ.get(`hlasenia:${m}`, 'json')) ?? {}) as Tab;
    const r = Object.entries(tab).filter(([id]) => !id.startsWith('kraj:Test'));
    out[m] = {
      hlaseni: r.reduce((s, [, a]) => s + a.reduce((x, y) => x + y, 0), 0),
      top: r.sort((a, b) => b[1].reduce((x, y) => x + y, 0) - a[1].reduce((x, y) => x + y, 0)).slice(0, 30).map(([id, a]) => [id.split('|')[0], id.split('|')[1], a]),
    };
  }
  return json(200, { ok: true, dovody: ['hodnota je nesprávna', 'údaj je zastaraný', 'údaj chýba alebo je navyše', 'iné'], mesiace: out }, 'public, max-age=300');
};
