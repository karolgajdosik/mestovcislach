// Otázky o jednej obci z celoštátnych dát (príroda, bývanie, odpad, školy, voľby…). Používa ich kvíz obce aj kvíz
// krajského mesta (ten má k nim vlastné otázky zo src/lib/kviz.ts).
import { citaj } from './adresa';
import { obceKraja, kvizObce, urlObce, km, zoznam, jeMesto, type Obec } from './obce';
import { indexObce } from './kviz-slovensko';
import { skrat } from './zastupitelstvo';
import type { Otazka, Bod } from './kviz-typy';

const subory = new Map<string, any>();
const D = (f: string): any => { if (!subory.has(f)) subory.set(f, citaj('data', 'obce', `${f}.json`) ?? {}); return subory.get(f); };
const tis = (n: number) => Math.round(n).toLocaleString('sk-SK');
const des = (n: number, d = 1) => n.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });
const kr = (s: string) => { const p = skrat(s).split(' + '); return p.length > 2 ? `${p.slice(0, 2).join(' + ')} a ďalší` : p.join(' + '); };
const SU = 'Štatistický úrad SR', OSM = '© prispievatelia OpenStreetMap';

export function otazkyZDat(o: Obec): Otazka[] {
  const ot: Otazka[] = [], C = o.nazov, k = o.kod;
  const pridaj = (id: string, tema: string, q: string, m: string[], vysvetlenie: string, zdroj: string, x: Partial<Otazka> = {}) => {
    const mz = [...new Set(m)]; if (mz.length >= 3) ot.push({ id, tema, q, moznosti: mz.slice(0, 4), spravna: 0, vysvetlenie, zdroj, ...x });
  };
  /** číslo a nesprávne možnosti ako jeho násobky; výber násobkov závisí od kódu obce, aby správna nebola vždy v strede */
  const cislo = (id: string, tema: string, q: string, v: number | null | undefined, f: (x: number) => string, vysv: string, zdroj: string, max = Infinity) => {
    if (v == null || !isFinite(v) || v <= 0) return;
    const sady = [[0.4, 0.65, 1.5], [0.6, 1.4, 1.9], [1.45, 2, 2.7], [0.35, 0.68, 1.45]], s = sady[(Number(k) + id.length * 7) % 4];
    const m = [v, ...s.map((x) => v * x).filter((x) => x <= max), v * 0.5, v * 0.25].map(f);
    pridaj(id, tema, q, m, vysv, zdroj);
  };
  const posun = (id: string, tema: string, q: string, v: number | null | undefined, d: number[], f: (x: number) => string, vysv: string, zdroj: string) => { if (v != null) pridaj(id, tema, q, [v, ...d.map((x) => v + x)].map(f), vysv, zdroj); };
  const pct = (x: number) => `${Math.round(x)} %`;

  const W = D('wiki').obce?.[k];
  cislo('d-vyska', 'Príroda a územie', `V akej nadmorskej výške leží ${C}?`, W?.[1], (x) => `asi ${tis(x)} m`, `${C} leží vo výške ${tis(W?.[1] ?? 0)} m nad morom.`, 'Wikidata');
  if (W?.[0] >= 800) posun('d-zmienka', 'História', 'Z ktorého roku je najstaršia písomná zmienka?', W[0], Number(k) % 2 ? [-86, 94, 187] : [71, 163, -112], (x) => String(Math.round(x)), `Podľa Wikidata je z roku ${W[0]}.`, 'Wikidata');
  const U = D('uzemie').obce?.[k], rU = D('uzemie').rok;
  if (U?.p?.les >= 3) cislo('d-les', 'Príroda a územie', 'Koľko percent územia tu pokrýva les?', U.p.les, pct, `Les zaberá ${des(U.p.les)} % územia.`, `${SU}, druhy pozemkov, ${rU}`, 96);
  if (U?.ha) cislo('d-rozloha', 'Príroda a územie', `Akú rozlohu má ${C}?`, U.ha / 100, (x) => `${x < 20 ? des(x) : tis(x)} km²`, `Celé územie má ${des(U.ha / 100)} km².`, `${SU}, ${rU}`);
  const T = D('trasy').obce?.[k];
  if (T?.[0] >= 8) cislo('d-cyklo', 'Príroda a územie', 'Koľko kilometrov značených cyklotrás vedie týmto územím?', T[0], (x) => `asi ${tis(x)} km`, `Na mape ich je ${tis(T[0])} km.`, `${OSM}, ${D('trasy').datum?.slice(0, 4)}`);
  const Kr = zoznam().filter((x) => jeMesto(x.kod) && ['Bratislava', 'Trnava', 'Trenčín', 'Nitra', 'Žilina', 'Banská Bystrica', 'Prešov', 'Košice'].includes(x.nazov));
  if (o.poloha && !Kr.some((x) => x.kod === k)) {
    const r = Kr.filter((x) => x.poloha).map((x) => ({ x, d: km(o.poloha!, x.poloha!) })).sort((a, b) => a.d - b.d).slice(0, 4);
    if (r[1].d - r[0].d > 4) pridaj('d-krajske', 'Okolie', `Ktoré krajské mesto je odtiaľto vzdušnou čiarou najbližšie?`, r.map((y) => y.x.nazov), `${r[0].x.nazov} je vzdušnou čiarou ${tis(r[0].d)} km, ${r[1].x.nazov} ${tis(r[1].d)} km.`, `poloha obcí ${OSM}`,
      { body: r.map((y): Bod => ({ n: y.x.nazov, i: indexObce(y.x.kod), t: `${tis(y.d)} km` })) });
  }
  const P = D('pohyb').obce?.[k];
  posun('d-vek', 'Obyvatelia', 'Aký je tu priemerný vek?', P?.vek, Number(k) % 2 ? [-4.2, 3.6, 7.1] : [3.9, -3.4, -6.8], (x) => `${des(x)} roka`, `Priemerný vek obyvateľov je ${des(P?.vek ?? 0)} roka.`, `${SU}, ${P?.vek_rok}`);
  const rP = D('pohyb').roky?.at(-1), nar = P?.rad?.[rP]?.[0], zom = P?.rad?.[rP]?.[1];
  if (nar >= 10) cislo('d-narodeni', 'Obyvatelia', `Koľko detí sa tu narodilo v roku ${rP}?`, nar, tis, `Narodilo sa ${tis(nar)} detí a zomrelo ${tis(zom)} ľudí.`, SU);
  const S = D('sodb2').obce?.[k];
  if (S?.byty?.energia?.plyn >= 8) cislo('d-plyn', 'Bývanie', 'Koľko percent bytov a domov tu kúri plynom?', S.byty.energia.plyn, pct, `Plynom kúri ${des(S.byty.energia.plyn)} % bytov vrátane rodinných domov.`, `${SU}, sčítanie 2021`, 99);
  if (S?.byty?.m2) posun('d-m2', 'Bývanie', 'Aký veľký je tu priemerný byt alebo dom?', S.byty.m2, Number(k) % 2 ? [-28, 31, 58] : [27, -24, 55], (x) => `${tis(x)} m²`, `Priemer je ${tis(S.byty.m2)} m² podlahovej plochy.`, `${SU}, sčítanie 2021`);
  if (S?.dom?.jedn) cislo('d-sami', 'Bývanie', 'V koľkých percentách domácností tu žije človek sám?', S.dom.jedn, pct, `Jednočlenných domácností je ${des(S.dom.jedn)} %.`, `${SU}, sčítanie 2021`, 90);
  const Os = D('odpad').obce?.[k], rO = D('odpad').rok, od = Os?.[rO];
  if (od?.triedene) cislo('d-triedenie', 'Odpad', `Koľko percent komunálneho odpadu sa tu v roku ${rO} vytriedilo?`, od.triedene, pct, `Vytriedilo sa ${des(od.triedene)} %. Ide o náš výpočet z údajov úradu, úradná úroveň sa môže líšiť.`, SU, 96);
  if (od?.kg_zmes) cislo('d-zmes', 'Odpad', `Koľko kilogramov zmesového odpadu tu pripadlo v roku ${rO} na jedného človeka?`, od.kg_zmes, (x) => `${tis(x)} kg`, `Na obyvateľa pripadlo ${tis(od.kg_zmes)} kg.`, SU);
  const N = D('nezamestnanost'), n = N.obce?.[k]?.pdu;
  if (n >= 0.6) cislo('d-praca', 'Práca', 'Aká je tu nezamestnanosť?', n, (x) => `${des(x)} %`, `Úrad práce tu eviduje ${des(n, 2)} %, na celom Slovensku ${des(N.sr, 2)} %.`, `ÚPSVaR, ${Number(N.mesiac?.slice(5))}/${N.mesiac?.slice(0, 4)}`);
  const OS = D('osm'), j = OS.obce?.[k]?.[(OS.kategorie ?? []).indexOf('jedlo')];
  if (j >= 6) cislo('d-jedlo', 'Služby', 'Koľko reštaurácií, kaviarní a podobných podnikov je tu na mape?', j, tis, `V mape OpenStreetMap ich je ${tis(j)}. Dopĺňajú ju dobrovoľníci, niektorý v nej môže chýbať.`, `${OSM}, ${OS.datum?.slice(0, 4)}`);
  const Sk = D('skoly').obce?.[k]?.typy, det = Sk?.ms?.[1];
  if (Sk?.ms?.[0] >= 2) cislo('d-skolky', 'Školy', 'Koľko materských škôl tu je?', Sk.ms[0], tis, `Je ich ${tis(Sk.ms[0])}${det ? ` a chodí do nich ${tis(det)} detí` : ''}.`, 'Digitálna mapa škôl');
  const V = D('volby').volby?.nrsr2023, v = V?.obce?.[k]?.[1] as [number, number][] | undefined;
  if (v?.length! >= 4 && v![0][1] > v![1][1]) pridaj('d-nr2023', 'Voľby', 'Ktorá strana tu vyhrala parlamentné voľby 2023?', v!.slice(0, 4).map(([i]) => kr(V.strany[i])), `Prvé miesto ${kr(V.strany[v![0][0]])}, ${des(v![0][1])} %. Druhé ${kr(V.strany[v![1][0]])}, ${des(v![1][1])} %.`, SU,
    { graf: { typ: 'stlpce', nadpis: 'Parlamentné voľby 2023', jednotka: ' %', des: 1, polozky: v!.slice(0, 5).map(([i, p], q) => ({ n: kr(V.strany[i]), v: p, ...(q ? {} : { ja: true }) })) } });
  return ot;
}

/** Celý zásobník kvízu obce: pôvodné otázky (kvizObce) a otázky z ďalších dát. */
export function kvizObceVsetko(o: Obec): Otazka[] {
  const okres = obceKraja(o.kraj_slug).filter((x) => x.okres_slug === o.okres_slug);
  const zakl = kvizObce(o).map((x, i): Otazka => {
    const okolie = /v okrese|leží najbližšie/.test(x.q), b = okolie ? x.moznosti.map((n) => okres.find((y) => y.nazov === n)).filter(Boolean) as Obec[] : [];
    return { id: `o-${i}-${x.q.slice(0, 12)}`, tema: okolie ? 'Okolie' : /voľb|zastupiteľ/.test(x.q) ? 'Samospráva' : 'Obyvatelia', q: x.q, moznosti: x.moznosti, spravna: x.spravna, vysvetlenie: x.vysv, zdroj: okolie && /najbližšie/.test(x.q) ? `poloha obcí ${OSM}` : SU,
      ...(b.length === x.moznosti.length ? { body: b.map((y) => ({ n: y.nazov, i: indexObce(y.kod) })) } : {}) };
  });
  return [...zakl, ...otazkyZDat(o)];
}
/** Doplnkové otázky pre krajské mesto podľa názvu (bez tých, ktoré už má src/lib/kviz.ts). */
export function kvizMestaNavyse(nazov: string): { otazky: Otazka[]; stred: number } {
  const z = zoznam().find((x) => x.nazov === nazov && jeMesto(x.kod));
  const o = z && obceKraja(z.url.split('/')[1]).find((x) => x.kod === z.kod);
  return { stred: z ? indexObce(z.kod) : -1, otazky: o ? otazkyZDat(o).filter((x) => !['d-praca', 'd-nr2023', 'd-cyklo', 'd-skolky', 'd-zmes'].includes(x.id)) : [] };
}
export { urlObce };
