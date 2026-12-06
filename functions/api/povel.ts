// Povel vlastnými slovami (napísaný alebo prepísaný z hlasu): jazykový model v Cloudflare Workers AI rozpozná zámer,
// src/scripts/povel.ts ho overí oproti údajom webu a vráti cieľ s textom „Rozumel som: …“. Nič sa neukladá.
import { SYSTEM, citajJson, ukazovateleProModel, zostav, type Podklady } from '../../src/scripts/povel';

const MODELY = ['@cf/google/gemma-4-26b-a4b-it', '@cf/meta/llama-3.3-70b-instruct-fp8-fast'];
const PARAMETRE = { max_tokens: 200, max_completion_tokens: 200, temperature: 0, chat_template_kwargs: { enable_thinking: false } };
const LIMIT_ZA_HODINU = 40;
const json = (d: unknown, status = 200) => new Response(JSON.stringify(d), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

let podklady: Promise<Podklady> | null = null;
let kvizy: Promise<Set<string>> | null = null;

export const onRequestPost = async (ctx: any) => {
  const { request, env } = ctx;
  if (!env.AI) return json({ chyba: 'Povely zatiaľ nie sú zapnuté.' }, 503);
  const ip = request.headers.get('CF-Connecting-IP') ?? 'x';
  const cache = (caches as any).default as Cache;
  const limitKluc = new Request(`https://limit.mestovcislach.sk/povel/${encodeURIComponent(ip)}/${Math.floor(Date.now() / 3600e3)}`);
  const pocet = Number((await (await cache.match(limitKluc))?.text()) ?? 0);
  if (pocet >= LIMIT_ZA_HODINU) return json({ chyba: 'Dosiahli ste limit povelov na túto hodinu. Skúste to neskôr.' }, 429);
  ctx.waitUntil(cache.put(limitKluc, new Response(String(pocet + 1), { headers: { 'Cache-Control': 'max-age=3600' } })));

  let telo: any;
  try { telo = await request.json(); } catch { return json({ chyba: 'Neplatná požiadavka.' }, 400); }
  const text = String(telo.text ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 300);
  if (text.length < 3) return json({ chyba: 'Povedzte alebo napíšte, čo chcete nájsť.' }, 400);
  // „tu / moja obec“: miesto, kde je používateľ na webe, alebo jeho uložená obec (posiela prehliadač, len názov)
  const tu = String(telo.tu ?? '').replace(/[^\p{L}\p{N} .,()-]/gu, '').slice(0, 80);

  const z = (cesta: string) => env.ASSETS.fetch(new URL(cesta, request.url));
  podklady ??= z('/data/studio/obce.json').then((r: Response) => { if (!r.ok) throw new Error('obce'); return r.json(); });
  // obce s kvízom: zoznam odkazov na stránke Hry (jediný zdroj, žiadny nový súbor)
  kvizy ??= z('/hry/').then((r: Response) => r.text()).then((h: string) => new Set([...h.matchAll(/href="([^"]+)\/kviz\/?"/g)].map((m) => m[1])));
  let p: Podklady, kv: Set<string>;
  try { [p, kv] = await Promise.all([podklady, kvizy]); } catch { podklady = kvizy = null; return json({ chyba: 'Údaje sa nepodarilo načítať.' }, 502); }

  const messages = [
    { role: 'system', content: SYSTEM(ukazovateleProModel(p), tu) },
    { role: 'user', content: text },
  ];
  let zamer = null;
  for (const model of MODELY) {
    try {
      const r: any = await env.AI.run(model, { messages, ...PARAMETRE });
      zamer = citajJson(String(r?.response ?? r?.choices?.[0]?.message?.content ?? ''));
      if (zamer) break;
    } catch { /* ďalší model */ }
  }
  if (!zamer) return json({ chyba: 'Vete sa teraz nepodarilo porozumieť. Skúste to o chvíľu alebo hľadajte ako text.' }, 502);
  return json({ ...zostav(p, zamer, text, (u) => kv.has(u)), text });
};
