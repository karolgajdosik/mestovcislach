// Spoločný tvar otázok všetkých kvízov (Slovensko, krajské mesto, obec, Súťaž miest). Kreslí ich src/scripts/kviz-hra.ts.
export type Graf =
  | { typ: 'stlpce'; nadpis: string; jednotka?: string; des?: number; polozky: { n: string; v: number; ja?: boolean }[] }
  | { typ: 'ciara'; nadpis: string; roky: string[]; hodnoty: number[]; pozn?: string };
/** Miesto na mape: `i` je poradie obce v zozname (rovnaké ako v /data/kviz-obce.json), `v` výška svetelného stĺpa, `t` text pri ňom. */
export type Bod = { n: string; i: number; v?: number; t?: string };
export type Otazka = {
  id: string; tema: string; q: string; vysvetlenie: string; zdroj?: string;
  /** abc = možnosti, odhad = posuvník, mapa = ťuknutie do mapy */
  typ?: 'abc' | 'odhad' | 'mapa';
  moznosti: string[]; spravna: number;
  odhad?: { min: number; max: number; v: number; tol: number; j: string };
  ciel?: number;
  graf?: Graf;
  /** čo sa po odpovedi ukáže na mape */
  body?: Bod[];
  /** obce, ktoré sa po odpovedi rozsvietia (bitová maska v base64) */
  svetla?: string; svetla2?: string; legenda?: [string, string?];
};
