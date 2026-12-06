// Prepis krátkej nahrávky reči na text (Whisper v Cloudflare Workers AI) pre hlasové povely vo vyhľadávaní.
// Prehliadač posiela 16 kHz mono WAV (najviac ~20 s). Nahrávka ani prepis sa neukladajú.
const LIMIT_ZA_HODINU = 30;
const MAX_BAJTOV = 700_000;
const json = (d: unknown, status = 200) => new Response(JSON.stringify(d), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

function base64(buf: ArrayBuffer) {
  const b = new Uint8Array(buf);
  let s = '';
  for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
  return btoa(s);
}

export const onRequestPost = async (ctx: any) => {
  const { request, env } = ctx;
  if (!env.AI) return json({ chyba: 'Hlasové povely zatiaľ nie sú zapnuté.' }, 503);
  const ip = request.headers.get('CF-Connecting-IP') ?? 'x';
  const cache = (caches as any).default as Cache;
  const limitKluc = new Request(`https://limit.mestovcislach.sk/prepis/${encodeURIComponent(ip)}/${Math.floor(Date.now() / 3600e3)}`);
  const pocet = Number((await (await cache.match(limitKluc))?.text()) ?? 0);
  if (pocet >= LIMIT_ZA_HODINU) return json({ chyba: 'Dosiahli ste limit hlasových povelov na túto hodinu.' }, 429);
  ctx.waitUntil(cache.put(limitKluc, new Response(String(pocet + 1), { headers: { 'Cache-Control': 'max-age=3600' } })));

  if (!/^audio\/(wav|x-wav|wave)/.test(request.headers.get('Content-Type') ?? '')) return json({ chyba: 'Neplatná nahrávka.' }, 415);
  const buf = await request.arrayBuffer();
  if (buf.byteLength < 2000) return json({ chyba: 'Nahrávka je príliš krátka.' }, 400);
  if (buf.byteLength > MAX_BAJTOV) return json({ chyba: 'Nahrávka je príliš dlhá – povedzte to kratšie.' }, 413);
  try {
    const r: any = await env.AI.run('@cf/openai/whisper-large-v3-turbo', {
      audio: base64(buf), language: 'sk', task: 'transcribe', vad_filter: true,
      // nápoveda slovníka: názvy obcí a typické povely
      initial_prompt: 'Porovnaj Senec a Pezinok. Ukáž Krupinu v 3D. Kde v okrese Galanta je najmenej nezamestnaných? Školy v Šali.',
    });
    const text = String(r?.text ?? '').replace(/\s+/g, ' ').trim().slice(0, 300);
    if (!text) return json({ chyba: 'Nič som nepočul. Skúste to znova bližšie k mikrofónu.' }, 422);
    return json({ text });
  } catch {
    return json({ chyba: 'Prepis reči teraz nefunguje. Skúste to o chvíľu alebo napíšte text.' }, 502);
  }
};
