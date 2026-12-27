// Ochrana denného bezplatného limitu Workers AI, ktorý je spoločný pre všetky naše weby.
// Prehľadávače (napríklad meta-webindexer) spúšťajú skripty stránky a neriadia sa vždy robots.txt; ostatné /api/ majú povolené.
const ROBOT = /(?<!cu)bot\b|crawler|spider|webindexer|externalagent|externalhit|externalfetcher/i; // CUBOT je značka telefónu
const AI_CESTY = new Set(['asistent', 'povel', 'prepis', 'preklad']);

export const onRequest = ({ request, next }: { request: Request; next: () => Promise<Response> }) => {
  const [, , meno] = new URL(request.url).pathname.split('/');
  if (AI_CESTY.has(meno) && ROBOT.test(request.headers.get('user-agent') ?? '')) {
    return new Response(JSON.stringify({ chyba: 'Táto služba je len pre návštevníkov webu.' }), {
      status: 403, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
  return next();
};
