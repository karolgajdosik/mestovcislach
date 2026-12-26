// Titulok, popis a časté otázky obce tak, ako ich ľudia píšu do vyhľadávača („počet obyvateľov Senec“, „starosta Rudnany“).
// Len z údajov, ktoré sú aj na stránke obce; chýbajúci údaj = otázka sa neukáže.
import type { Odpoved } from './odpovede';
import { skrat } from './zastupitelstvo';

export interface UdajeObce {
  nazov: string; okres: string; kraj: string; mesto: boolean;
  /** počet obyvateľov, ku kedy („koncu septembra 2026“) a rok */
  obyv: number | null; kuDnu: string; rok: string;
  z10: number | null;
  /** 31. 12. posledného roka – základ pre zmenu za 10 rokov */
  rokZ10: string | null;
  starosta: { meno: string; strany: string; podiel: number } | null;
  jediny: boolean;
  poslancov: number; ucast: number | null;
  km2: number | null; vyska: number | null; zmienka: number | string | null;
  nez: number | null; nezOkres: number | null; nezMesiac: string | null;
  vek: number | null;
}
const cele = (n: number) => Math.round(n).toLocaleString('sk-SK');
const des = (n: number, d = 1) => n.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });
export const obyvatelov = (n: number) => `${cele(n)} ${n === 1 ? 'obyvateľ' : n >= 2 && n <= 4 ? 'obyvatelia' : 'obyvateľov'}`;
const funkcia = (m: boolean) => (m ? 'primátor' : 'starosta');

/** Najdlhší titulok, ktorý sa zmestí do výsledkov vyhľadávania; okres ostáva vždy (rovnaké názvy obcí). */
export function titulokObce(u: UdajeObce): string {
  const pocet = `počet obyvateľov${u.obyv != null ? ` ${u.rok}` : ''}`;
  const f = u.starosta ? funkcia(u.mesto) : null;
  const moznosti = [
    ...(f ? [`${u.nazov} – ${pocet}, ${f} a voľby (okres ${u.okres})`, `${u.nazov} – ${pocet}, ${f} (okres ${u.okres})`] : [`${u.nazov} – ${pocet} a voľby (okres ${u.okres})`]),
    `${u.nazov} – ${pocet} (okres ${u.okres})`,
  ];
  return moznosti.find((t) => t.length <= 65) ?? moznosti[moznosti.length - 1];
}

export function popisObce(u: UdajeObce): string {
  const casti = [
    u.obyv != null ? `${u.mesto ? 'Mesto' : 'Obec'} ${u.nazov} (okres ${u.okres}) má ${obyvatelov(u.obyv)} ku ${u.kuDnu}` : `${u.mesto ? 'Mesto' : 'Obec'} ${u.nazov}, okres ${u.okres}`,
    u.starosta ? `${u.mesto ? 'Primátor' : 'Starosta'}: ${u.starosta.meno}` : null,
  ].filter(Boolean);
  return `${casti.join('. ')}. Vývoj počtu obyvateľov, voľby, školy a rozpočet.`;
}

export function otazkyObce(u: UdajeObce): Odpoved[] {
  const typ = u.mesto ? 'mesto' : 'obec', Typ = u.mesto ? 'Mesto' : 'Obec', v = u.mesto ? 'v meste' : 'v obci', gen = u.mesto ? 'mesta' : 'obce';
  const SU = 'Štatistický úrad SR';
  const out: Odpoved[] = [];
  if (u.obyv != null) out.push({
    otazka: `Koľko obyvateľov má ${typ} ${u.nazov}?`,
    odpoved: `${Typ} ${u.nazov} má ${obyvatelov(u.obyv)} ku ${u.kuDnu}.${u.z10 != null && u.rokZ10 ? (u.z10 === 0 ? ` Za 10 rokov do konca roka ${u.rokZ10} sa počet takmer nezmenil.` : ` Za 10 rokov do konca roka ${u.rokZ10} sa počet ${u.z10 > 0 ? 'zvýšil' : 'znížil'} o ${des(Math.abs(u.z10))} %.`) : ''}`,
    zdroj: `${SU} (STATdata)`, odkaz: '#obyvatelia',
  });
  if (u.starosta) out.push({
    otazka: `Kto je ${funkcia(u.mesto)} ${gen} ${u.nazov}?`,
    odpoved: `${u.starosta.meno} (${/^nezávisl/i.test(u.starosta.strany) ? 'nezávislá kandidatúra' : skrat(u.starosta.strany)}). Víťaz komunálnych volieb 24. októbra 2026 so ziskom ${des(u.starosta.podiel)} % hlasov${u.jediny ? ', bez protikandidáta' : ''}.`,
    zdroj: `${SU} (volbysr.sk)`, odkaz: '#volby',
  });
  if (u.poslancov > 0) out.push({
    otazka: `Koľko poslancov má zastupiteľstvo ${gen} ${u.nazov}?`,
    odpoved: `Vo voľbách 2026 ${u.poslancov === 1 ? 'bol zvolený 1 poslanec' : u.poslancov < 5 ? `boli zvolení ${u.poslancov} poslanci` : `bolo zvolených ${u.poslancov} poslancov`}.${u.ucast != null ? ` Účasť voličov bola ${des(u.ucast)} %.` : ''}`,
    zdroj: `${SU} (volbysr.sk)`, odkaz: '#volby',
  });
  out.push({
    otazka: `Kde leží ${typ} ${u.nazov}?`,
    odpoved: `${Typ} ${u.nazov} leží v okrese ${u.okres}, ${u.kraj}.${u.vyska != null ? ` Nadmorská výška je ${cele(u.vyska)} m.` : ''}${u.km2 != null ? ` Rozloha katastra je ${des(u.km2, u.km2 < 10 ? 2 : 1)} km².` : ''}${u.zmienka ? ` Prvá písomná zmienka je z roku ${u.zmienka}.` : ''}`,
    zdroj: `${SU}, Wikidata`,
  });
  if (u.nez != null && u.nezMesiac) out.push({
    otazka: `Aká je nezamestnanosť ${v} ${u.nazov}?`,
    odpoved: `Miera nezamestnanosti bola ${des(u.nez)} % (${u.nezMesiac})${u.nezOkres != null ? `, v okrese ${u.okres} ${des(u.nezOkres)} %` : ''}.`,
    zdroj: 'Ústredie práce, sociálnych vecí a rodiny', odkaz: '#nezamestnanost',
  });
  if (u.vek != null) out.push({
    otazka: `Aký je priemerný vek ${v} ${u.nazov}?`,
    odpoved: `Priemerný vek obyvateľov je ${des(u.vek)} roka.`,
    zdroj: `${SU} (STATdata)`, odkaz: '#pohyb',
  });
  return out;
}
