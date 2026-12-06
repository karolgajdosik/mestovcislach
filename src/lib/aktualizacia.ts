// Kedy sa údaje naposledy aktualizovali: najnovšie pole „aktualizovane“ zo všetkých dátových súborov (data/, data/obce,
// data/mesta) – rovnaký zdroj ako stránka /stav-dat/. Počíta sa raz pri zostavení webu (zostavuje sa po každom zbere).
import fs from 'node:fs';
import path from 'node:path';

let cache: Date | null = null;
export function poslednaAktualizacia(): Date {
  if (cache) return cache;
  const koren = process.cwd(), teraz = Date.now();
  let max = 0;
  for (const dir of ['data', 'data/obce', 'data/mesta']) {
    let subory: string[] = [];
    try { subory = fs.readdirSync(path.join(koren, dir)).filter((x) => x.endsWith('.json')); } catch { continue; }
    for (const f of subory) {
      try {
        const a = JSON.parse(fs.readFileSync(path.join(koren, dir, f), 'utf-8'))?.aktualizovane;
        const t = typeof a === 'string' ? Date.parse(a) : NaN;
        if (t > max && t <= teraz + 36e5) max = t; // budúci dátum (chyba zdroja) sa ignoruje
      } catch { /* nečitateľný súbor preskočiť */ }
    }
  }
  cache = new Date(max || teraz);
  return cache;
}
