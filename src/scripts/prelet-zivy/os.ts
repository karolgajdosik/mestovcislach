// Údaje a časová os živého preletu (používa ich stránka pri zostavení aj okno v prehliadači).
export type Zastavka = { n: string; t: string; p: [number, number]; d: 'kostol' | 'hrad' | 'kastiel' | ''; v?: [number, number]; f?: number; r?: 1; w?: 1 };
export type DataPreletu = { n: string; pod: string; u: string; s: [number, number]; z: Zastavka[]; /** súbor s hlasom a [začiatok, koniec] viet: úvod, zastávky */ k?: string; h?: [number, number][]; /** číslo úložiska s vlastnými kópiami leteckých snímok obce (idú aj zo zahraničia) */ o?: number };
/** Časová os: úvod 9 s, pri zastávke toľko, koľko trvá veta (najmenej 9,5 s), presun 3,2 s, záver 6,5 s. */
export function os(d: DataPreletu) {
  const U = 9, PR = 3.2, z: { a: number; b: number }[] = []; let t = d.z.length ? U : 15;
  d.z.forEach((_, i) => { const v = d.h?.[i + 1], b = t + Math.max(9.5, v ? v[1] - v[0] + 2.4 : Math.min(12, 6 + d.z[i].t.length / 17)); z.push({ a: t, b }); t = b + PR; });
  return { U: d.z.length ? U : 15, PR, z, zaver: d.z.length ? t - 0.4 : 12, T: d.z.length ? t + 6.5 : 18 };
}

