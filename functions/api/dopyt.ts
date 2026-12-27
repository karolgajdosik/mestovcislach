// Dopyt samosprávy o grafické podklady (/podklady-pre-samospravy/): POST { obec, email, meno?, druh?, sprava?, web (pasca na roboty) }.
// Dopyt ide cez Brevo priamo do schránky info@mestovcislach.sk; na webe ho neukladáme ani nelogujeme.
const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[^\s@<>()[\]\\,;:"]{1,190}\.[a-z]{2,24}$/i;
const SCHRANKA = 'info@mestovcislach.sk';
const LIMIT_ZA_HODINU = 5; // z jednej IP; počítadlo je len v cache Cloudflare a zanikne po hodine
const HOTOVO = 'Ďakujeme, dopyt sme dostali. Odpovieme vám na uvedený e-mail.';
const ZLYHANIE = `Dopyt sa neodoslal. Napíšte nám, prosím, na ${SCHRANKA}.`;
const odpoved = (stav: number, sprava: string) =>
  new Response(JSON.stringify({ ok: stav < 300, sprava }), { status: stav, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const riadok = (x: unknown, max: number) => String(x ?? '').replace(/[\p{Cc}\s]+/gu, ' ').trim().slice(0, max);

export const onRequestPost = async ({ request, env, waitUntil }: any) => {
  let host = '';
  try { host = new URL(request.headers.get('origin') ?? '').hostname; } catch { /* bez pôvodu */ }
  if (!(host === 'mestovcislach.sk' || host.endsWith('.mestovcislach.sk') || host.endsWith('.pages.dev'))) return odpoved(403, ZLYHANIE);
  if (!env.BREVO_API_KEY) return odpoved(503, ZLYHANIE);
  let d: any;
  try { d = JSON.parse((await request.text()).slice(0, 20_000)); } catch { return odpoved(400, ZLYHANIE); }
  if (d?.web) return odpoved(200, HOTOVO); // vyplnené skryté pole = robot
  const email = riadok(d?.email, 255), obec = riadok(d?.obec, 120), meno = riadok(d?.meno, 100), druh = riadok(d?.druh, 60);
  const sprava = String(d?.sprava ?? '').replace(/\r/g, '').trim().slice(0, 2000);
  if (!obec) return odpoved(400, 'Doplňte názov mesta, obce alebo kraja.');
  if (!EMAIL.test(email) || email.length > 254) return odpoved(400, 'Skontrolujte e-mailovú adresu, aby sme vám mohli odpovedať.');

  const cache = (caches as any).default as Cache;
  const kluc = new Request(`https://limit-dopyt.mestovcislach.sk/${encodeURIComponent(request.headers.get('CF-Connecting-IP') ?? 'x')}/${Math.floor(Date.now() / 3600e3)}`);
  const pocet = Number((await (await cache.match(kluc))?.text()) ?? 0);
  if (pocet >= LIMIT_ZA_HODINU) return odpoved(429, `Príliš veľa pokusov. Napíšte nám, prosím, na ${SCHRANKA}.`);
  waitUntil(cache.put(kluc, new Response(String(pocet + 1), { headers: { 'Cache-Control': 'max-age=3600' } })));

  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY.trim(), 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: 'mestovčíslach.sk', email: 'upozornenia@mestovcislach.sk' },
      to: [{ email: SCHRANKA }],
      replyTo: { email, ...(meno ? { name: meno } : {}) },
      subject: `Dopyt o podklady: ${obec}`,
      // len čistý text, aby sa obsah z formulára nemohol tváriť ako HTML
      textContent: [`Samospráva: ${obec}`, `Meno: ${meno || 'neuvedené'}`, `E-mail: ${email}`, `Hodilo by sa: ${druh || 'neuvedené'}`, '', sprava || 'Bez ďalšieho textu.', '', 'Odoslané z mestovcislach.sk/podklady-pre-samospravy. Odpoveď pôjde priamo odosielateľovi.'].join('\n'),
      tags: ['dopyt'],
    }),
  }).catch(() => null);
  return r?.ok ? odpoved(200, HOTOVO) : odpoved(502, ZLYHANIE);
};
