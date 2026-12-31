// Odkaz s výsledkom kvízu: /vyzva/8-10/trnava/kviz. Človeka presmeruje na kvíz s výzvou (?v=8-10), roboty sietí (Facebook, Messenger,
// WhatsApp, iMessage…) dostanú náhľad s jeho výsledkom. Obrázky sú spoločné pre všetky kvízy (public/og/vyzva/<body>-<otázky>.jpg, scripts/og-vyzva.cjs),
// meno obce ide do nadpisu. Funkcia beží len pri otvorení zdieľaného odkazu, bežné stránky kvízov ostávajú statické.
const KVIZ = /^(?:[a-z0-9-]+\/){0,3}kviz$|^sutaz$/;
const ROBOT = /facebookexternalhit|facebot|twitterbot|whatsapp|telegrambot|viber|linkedinbot|slackbot|discordbot|skypeuripreview|pinterest|bot\b|crawl|spider|preview/i;
const hx = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const presmeruj = (kam: string) => new Response(null, { status: 302, headers: { Location: kam, 'X-Robots-Tag': 'noindex', 'Cache-Control': 'no-store' } });

export const onRequestGet = async ({ request, env, params }: any) => {
  const url = new URL(request.url), [v = '', ...zv] = ([] as string[]).concat(params.cesta ?? []).filter(Boolean), cesta = zv.join('/');
  const m = /^(\d{1,2})-(\d{1,2})$/.exec(v), b = Number(m?.[1]), n = Number(m?.[2]);
  if (!m || n < 1 || n > 10 || b > n || !KVIZ.test(cesta)) return presmeruj('/hry/');
  const tema = (url.searchParams.get('t') ?? '').slice(0, 40), ciel = new URL(`/${cesta}/`, url);
  ciel.searchParams.set('v', `${b}-${n}`); if (tema) ciel.searchParams.set('t', tema);
  if (!ROBOT.test(request.headers.get('user-agent') ?? '')) return presmeruj(ciel.pathname + ciel.search);
  const s = await env.ASSETS.fetch(new URL(`/${cesta}/`, url));
  const nazov = s.ok ? /data-karta="([^"]{1,80})"/.exec(await s.text())?.[1] : null; // v HTML je už bezpečne zapísaný
  if (!nazov) return presmeruj('/hry/');
  const titul = `${nazov}: ${b} z ${n} správne. Kto dá viac?`, obr = n >= 5 ? `${url.origin}/og/vyzva/${b}-${n}.jpg` : `${url.origin}/og/kviz-slovensko.jpg`;
  const og = { 'og:type': 'website', 'og:site_name': 'mestovčíslach.sk', 'og:locale': 'sk_SK', 'og:url': hx(url.origin + url.pathname + url.search), 'og:title': titul, 'og:description': 'Zahrajte si ten istý kvíz a skúste výsledok prekonať.', 'og:image': obr, 'og:image:width': '1200', 'og:image:height': '630' };
  return new Response(`<!doctype html><html lang="sk"><head><meta charset="utf-8"><title>${titul}</title><meta name="robots" content="noindex">${Object.entries(og).map(([k, x]) => `<meta property="${k}" content="${x}">`).join('')}<meta name="twitter:card" content="summary_large_image"></head><body><a href="${hx(ciel.pathname + ciel.search)}">${titul}</a></body></html>`, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'public, max-age=3600' } });
};
