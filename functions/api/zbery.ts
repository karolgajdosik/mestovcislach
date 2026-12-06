// Posledný beh automatických zberov dát (GitHub Actions verejného repozitára) pre stránku /o-datach/.
// Volá verejné GitHub API (bez tokenu) najviac raz za 15 minút – odpoveď sa drží v cache Cloudflare.
// Vracia len názov súboru workflowu, čas a výsledok posledného dokončeného behu (žiadne osobné údaje).
const REPO = 'karolgajdosik/mestovcislach';
const json = (d: unknown, stav = 200, cache = 'public, max-age=300') => new Response(JSON.stringify(d), { status: stav, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache } });

export const onRequestGet = async ({ request, waitUntil }: any) => {
  const kluc = new Request(new URL('/api/zbery?v=1', request.url).toString());
  const c = (globalThis as any).caches?.default;
  const ulozene = c ? await c.match(kluc) : null;
  if (ulozene) return ulozene;
  const behy: Record<string, { cas: string; ok: boolean; url: string }> = {};
  try {
    for (const strana of [1, 2]) {
      const r = await fetch(`https://api.github.com/repos/${REPO}/actions/runs?per_page=100&status=completed&page=${strana}`, {
        headers: { 'User-Agent': 'mestovcislach.sk (info@mestovcislach.sk)', Accept: 'application/vnd.github+json' },
      });
      if (!r.ok) throw new Error(`GitHub ${r.status}`);
      const d: any = await r.json();
      for (const b of d.workflow_runs ?? []) {
        const subor = String(b.path ?? '').split('/').pop() ?? '';
        if (!subor || behy[subor] || b.event === 'pull_request') continue;
        if (b.conclusion !== 'success' && b.conclusion !== 'failure') continue; // zrušené a preskočené behy sa nerátajú
        behy[subor] = { cas: b.updated_at, ok: b.conclusion === 'success', url: b.html_url };
      }
      if ((d.workflow_runs ?? []).length < 100) break;
    }
  } catch (e) {
    return json({ ok: false, chyba: String((e as Error).message).slice(0, 80) }, 200, 'public, max-age=60');
  }
  const odp = json({ ok: true, behy, nacitane: new Date().toISOString() }, 200, 'public, max-age=900');
  if (c) waitUntil(c.put(kluc, odp.clone()));
  return odp;
};
