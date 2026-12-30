// Podnety na zlepšenie zo všetkých našich webov a appiek (stránka /podnet/ na každom z nich): POST { druh, text, stranka?, web (pasca na roboty) }.
// Podnet je anonymný: meno ani e-mail nepýtame. Príde cez Brevo do schránky info@mestovcislach.sk; na webe ho neukladáme ani nelogujeme.
// Kľúč na odosielanie má len tento web, preto sem posielajú aj ostatné (CORS len pre ich domény).
const WEBY: Record<string, string> = {
  'mestovcislach.sk': 'Mesto v číslach', 'doplatkyliekov.sk': 'Doplatky liekov',
  'faktickapoznamka.sk': 'Faktická poznámka', 'vsetko24.sk': 'Všetko24',
};
const DRUHY = ['Nápad na zlepšenie', 'Niečo nefunguje', 'Nesprávny údaj', 'Niečo iné'];
const SCHRANKA = 'info@mestovcislach.sk';
const LIMIT_ZA_HODINU = 5; // z jednej IP; počítadlo je len v cache Cloudflare a zanikne po hodine
const LIMIT_ZA_DEN = 60; // spolu; Brevo posiela aj upozornenia odberateľom, podnety im nesmú minúť denný limit
const HOTOVO = 'Ďakujeme, podnet sme dostali.';
const ZLYHANIE = 'Podnet sa neodoslal. Skúste to, prosím, neskôr alebo nám napíšte e-mail.';

/** Web, z ktorého podnet prišiel; ukážkové nasadenia Cloudflare sú tiež naše, ale len projektu mestovcislach. */
export function webPodlaPovodu(origin: string | null): string {
  let u: URL;
  try { u = new URL(origin ?? ''); } catch { return ''; }
  if (u.protocol !== 'https:') return '';
  if (u.hostname.endsWith('.mestovcislach.pages.dev')) return 'Mesto v číslach (ukážka)';
  return WEBY[u.hostname.replace(/^www\./, '')] ?? '';
}
const hlavicky = (origin: string | null) => ({
  'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', Vary: 'Origin',
  ...(origin && webPodlaPovodu(origin) ? { 'Access-Control-Allow-Origin': origin } : {}),
});

export const onRequestOptions = ({ request }: any) => {
  const origin = request.headers.get('origin');
  return new Response(null, { status: webPodlaPovodu(origin) ? 204 : 403, headers: { ...hlavicky(origin), 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
};

export const onRequestPost = async ({ request, env, waitUntil }: any) => {
  const origin = request.headers.get('origin'), web = webPodlaPovodu(origin);
  const odpoved = (stav: number, sprava: string) => new Response(JSON.stringify({ ok: stav < 300, sprava }), { status: stav, headers: hlavicky(origin) });
  if (!web) return odpoved(403, ZLYHANIE);
  if (!env.BREVO_API_KEY) return odpoved(503, ZLYHANIE);
  let d: any;
  try { d = JSON.parse((await request.text()).slice(0, 12_000)); } catch { return odpoved(400, ZLYHANIE); }
  if (d?.web) return odpoved(200, HOTOVO); // vyplnené skryté pole = robot
  const text = String(d?.text ?? '').replace(/\r/g, '').replace(/[^\P{Cc}\n]/gu, ' ').trim().slice(0, 1500);
  if (text.length < 5) return odpoved(400, 'Napíšte, prosím, aspoň pár slov.');
  const druh = DRUHY.includes(d?.druh) ? d.druh : DRUHY[3];
  const stranka = /^(\/[\w\-./%]{0,200}|appka)$/.test(String(d?.stranka ?? '')) ? String(d.stranka) : 'neuvedená';

  const cache = (caches as any).default as Cache;
  const kluc = new Request(`https://limit-podnet.mestovcislach.sk/${encodeURIComponent(request.headers.get('CF-Connecting-IP') ?? 'x')}/${Math.floor(Date.now() / 3600e3)}`);
  const pocet = Number((await (await cache.match(kluc))?.text()) ?? 0);
  if (pocet >= LIMIT_ZA_HODINU) return odpoved(429, 'Príliš veľa podnetov naraz. Skúste to, prosím, o hodinu.');
  waitUntil(cache.put(kluc, new Response(String(pocet + 1), { headers: { 'Cache-Control': 'max-age=3600' } })));
  const den = `podnety:${new Date().toISOString().slice(0, 10)}`;
  const dnes = env.SUBOJ ? Number((await env.SUBOJ.get(den)) ?? 0) : 0;
  if (dnes >= LIMIT_ZA_DEN) return odpoved(429, ZLYHANIE);

  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY.trim(), 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: 'Podnety z webov', email: 'upozornenia@mestovcislach.sk' },
      to: [{ email: SCHRANKA }],
      subject: `Podnet: ${web}, ${druh}`,
      // len čistý text, aby sa obsah z formulára nemohol tváriť ako HTML
      textContent: [`Web: ${web}`, `Druh: ${druh}`, `Stránka: ${stranka}`, '', text, '', 'Anonymný podnet z formulára /podnet/, odpovedať sa naň nedá.'].join('\n'),
      tags: ['podnet'],
    }),
  }).catch(() => null);
  if (!r?.ok) return odpoved(502, ZLYHANIE);
  if (env.SUBOJ) waitUntil(env.SUBOJ.put(den, String(dnes + 1), { expirationTtl: 172800 }));
  return odpoved(200, HOTOVO);
};
