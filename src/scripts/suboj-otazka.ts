// Otázka dňa v Súboji miest: rovnaká pre všetkých, počíta sa z dátumu (stránky /suboj a /hry/).
export type U = { id: string; nazov: string; jednotka: string; des: number; hodnoty: Record<string, number>; rok: string; zdroj: string; otazka: string };
export type Dvojica = [U, string, string];
export const dnes = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Bratislava' }).format(new Date());
const hash = (t: string) => { let h = 2166136261; for (const c of t) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
/** všetky dvojice s rozdielom aspoň 5 % (aby otázka nebola lotéria) */
export function dvojice(uk: U[]): Dvojica[] {
  const out: Dvojica[] = [];
  for (const u of uk) {
    const s = Object.keys(u.hodnoty);
    for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) {
      const a = u.hodnoty[s[i]], b = u.hodnoty[s[j]];
      if (Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b), 1e-9) >= 0.05) out.push([u, s[i], s[j]]);
    }
  }
  return out;
}
export function otazkaDna(d: Dvojica[], den = dnes()): Dvojica { const x = d[hash(`suboj-${den}`) % d.length]; return hash(den) % 2 ? [x[0], x[2], x[1]] : x; }
/** z ukazovateľa a miest spraví otázku pre src/scripts/kviz-hra.ts: graf všetkých miest a vysvetlenie */
export function doKvizu([u, ...m]: [U, ...string[]], mesta: Record<string, string>) {
  const f = (v: number) => `${v.toLocaleString('sk-SK', { minimumFractionDigits: u.des, maximumFractionDigits: u.des }).replace('-', '−')}${u.jednotka}`;
  const spr = m.reduce((a, b) => (u.hodnoty[b] > u.hodnoty[a] ? b : a));
  return { id: `${u.id}-${m.join('-')}`, q: u.otazka, moznosti: m.map((s) => mesta[s]), spravna: m.indexOf(spr),
    vysvetlenie: `${m.slice().sort((a, b) => u.hodnoty[b] - u.hodnoty[a]).map((s) => `${mesta[s]} ${f(u.hodnoty[s])}`).join(', ')}.`, zdroj: `${u.zdroj}${u.rok ? `, ${u.rok}` : ''}`,
    graf: { typ: 'stlpce' as const, nadpis: u.nazov, jednotka: u.jednotka, des: u.des, polozky: Object.entries(u.hodnoty).sort(([, a], [, b]) => b - a).map(([s, v]) => ({ n: mesta[s], v, ...(s === spr ? { ja: true } : {}) })) } };
}
