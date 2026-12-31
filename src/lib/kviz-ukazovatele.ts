// Ukazovatele obcí pre kvízy. Z každého vznikne otázka o obci („Koľko percent domov tu má kanalizáciu?“), porovnanie
// s okolím („Ktorá z týchto obcí má …?“, src/lib/kviz-obec.ts) a otázka o meste v kraji (src/lib/kviz-slovensko.ts).
// Hodnoty sú z data/obce, pri zostavení webu sa rátajú nanovo. To isté nezávisle prepočíta scripts/test_kvizy.py.
import { citaj } from './adresa';
import { zoznam } from './obce';

const subory = new Map<string, any>();
export const udaje = (f: string): any => { if (!subory.has(f)) subory.set(f, citaj('data', 'obce', `${f}.json`) ?? {}); return subory.get(f); };
const D = udaje;
const tis = (n: number) => Math.round(n).toLocaleString('sk-SK');
const des = (n: number, d = 1) => n.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−');
const SU = 'Štatistický úrad SR', OSM = '© prispievatelia OpenStreetMap';

export type Ukazovatel = {
  id: string; tema: string;
  /** otázka o jednej obci; bez nej sa robí len porovnanie (otázku už má iný kvíz) */
  q?: string;
  /** dokončenie „Ktorá z týchto obcí … ?“ */
  naj?: string;
  /** čo číslo znamená, do vysvetlenia */
  popis: string; zdroj: string;
  hodnota: (kod: string) => number | null | undefined;
  /** zápis v možnostiach a presnejší zápis vo vysvetlení */
  f: (x: number) => string; presne?: (x: number) => string;
  min: number; max?: number;
  /** pri porovnaní deliť počtom obyvateľov (na 1 000 ľudí) */
  naObyv?: boolean; jednotka?: string;
};

let _o: Map<string, number> | null = null;
const obyv = (k: string) => (_o ??= new Map(zoznam().map((o) => [o.kod, o.obyvatelia ?? 0]))).get(k) ?? 0;
const posl = (o: any) => (o ? o[Object.keys(o).sort().at(-1)!] : null);

let hotove: Ukazovatel[] | null = null;
export function ukazovateleObci(): Ukazovatel[] {
  if (hotove) return hotove;
  const u: Ukazovatel[] = [];
  const x = (f: string, k: string) => D(f).obce?.[k];
  const pct = (n: number) => `${Math.round(n)} %`, pct1 = (n: number) => `${des(n)} %`, eur = (n: number) => `${tis(n < 100 ? n : Math.round(n / 10) * 10)} €`;
  const sc = `${SU}, sčítanie 2021`, osm = `${OSM}, ${D('osm').datum?.slice(0, 4)}`;
  const p = (id: string, tema: string, q: string | undefined, naj: string | undefined, popis: string, zdroj: string, hodnota: Ukazovatel['hodnota'], f: Ukazovatel['f'], min: number, o: Partial<Ukazovatel> = {}) => u.push({ id, tema, q, naj, popis, zdroj, hodnota, f, min, ...o });
  const percent = (id: string, tema: string, q: string | undefined, naj: string | undefined, popis: string, zdroj: string, h: Ukazovatel['hodnota'], min = 4, max = 97) => p(id, tema, q, naj, popis, zdroj, h, pct, min, { presne: pct1, max });

  // Bývanie
  const by = (k: string) => (o: string) => x('byvanie', o)?.[k], sb = (k: string) => (o: string) => x('sodb2', o)?.byty?.[k], sd = (k: string) => (o: string) => x('sodb2', o)?.dom?.[k];
  percent('kanal', 'Bývanie', 'Koľko percent domov je tu pripojených na verejnú kanalizáciu?', 'má najväčší podiel domov pripojených na kanalizáciu', 'Domy pripojené na verejnú kanalizáciu', sc, by('kanal'));
  percent('vodovod', 'Bývanie', 'Koľko percent domov tu berie vodu z verejného vodovodu?', 'má najväčší podiel domov s vodou z verejného vodovodu', 'Domy s vodou z verejného vodovodu', sc, by('vodovod'));
  percent('studna', 'Bývanie', 'Koľko percent domov tu má vlastnú studňu?', 'má najväčší podiel domov s vlastnou studňou', 'Domy s vodou z vlastného zdroja', sc, by('studna'));
  percent('zumpa', 'Bývanie', 'Koľko percent domov tu má žumpu alebo septik?', 'má najväčší podiel domov so žumpou alebo septikom', 'Domy so žumpou alebo septikom', sc, by('zumpa'));
  p('domov', 'Bývanie', 'Koľko domov tu napočítalo sčítanie v roku 2021?', 'má najviac domov', 'Počet domov vrátane bytových', sc, by('domov'), tis, 50);
  p('domacnosti', 'Bývanie', 'Koľko domácností tu napočítalo sčítanie v roku 2021?', undefined, 'Počet domácností', sc, sd('n'), tis, 100);
  percent('stare', 'Bývanie', 'Koľko percent domov tu pochádza spred roku 1946 a odvtedy sa neobnovilo?', 'má najväčší podiel domov spred roku 1946, ktoré sa odvtedy neobnovili', 'Domy postavené alebo naposledy obnovené do roku 1945', sc, (o) => x('byvanie', o)?.vek_domov?.[0]);
  percent('nove', 'Bývanie', 'Koľko percent domov tu postavili alebo obnovili od roku 2010?', 'má najväčší podiel domov postavených alebo obnovených od roku 2010', 'Domy postavené alebo obnovené od roku 2010', sc, (o) => x('byvanie', o)?.vek_domov?.[4]);
  percent('teplaren', 'Bývanie', 'Koľko percent bytov tu vykuruje teplo z diaľky, napríklad z teplárne?', 'má najväčší podiel bytov s diaľkovým kúrením', 'Byty a domy s diaľkovým kúrením', sc, (o) => x('byvanie', o)?.kurenie?.[0]);
  percent('najom', 'Bývanie', 'Koľko percent bytov tu je v nájme?', 'má najväčší podiel bytov v nájme', 'Byty v nájme', sc, sb('najom'), 3);
  percent('drevo', 'Bývanie', 'Koľko percent domácností tu kúri drevom, uhlím alebo iným pevným palivom?', 'má najväčší podiel domácností, ktoré kúria pevným palivom', 'Byty a domy vykurované pevným palivom', sc, (o) => ((x('byvanie', o)?.kurenie?.[0] ?? 100) < 25 ? sb('energia')(o)?.pevne : null)); // pri diaľkovom kúrení je to palivo teplárne, nie domácnosti
  percent('velke', 'Bývanie', 'V koľkých percentách domácností tu žije aspoň päť ľudí?', 'má najväčší podiel domácností s piatimi a viac ľuďmi', 'Domácnosti s piatimi a viac ľuďmi', sc, sd('velke'), 3);
  percent('s-detmi', 'Bývanie', 'Koľko percent domácností tu tvoria rodiny s deťmi?', 'má najväčší podiel domácností s deťmi', 'Domácnosti s deťmi', sc, sd('deti'));
  p('plyn', 'Bývanie', undefined, 'má najväčší podiel domácností, ktoré kúria plynom', 'Byty a domy vykurované plynom', sc, (o) => sb('energia')(o)?.plyn, pct1, 5);
  p('m2', 'Bývanie', undefined, 'má v priemere najväčšie byty a domy', 'Priemerná plocha bytu alebo domu', sc, sb('m2'), (n) => `${tis(n)} m²`, 30);
  p('sami', 'Bývanie', undefined, 'má najväčší podiel ľudí, ktorí tvoria domácnosť sami', 'Jednočlenné domácnosti', sc, sd('jedn'), pct1, 5);

  // Obyvatelia
  const ob = (k: string) => (o: string) => x('obyvatelia', o)?.vzd?.[k], z = (kde: 'nar' | 'nab' | 'jaz', n: string) => (o: string) => (x('obyvatelia', o)?.[kde] as [string, number][] | undefined)?.find(([m]) => m === n)?.[1];
  percent('maturita', 'Obyvatelia', 'Koľko percent dospelých tu má ako najvyššie vzdelanie strednú školu s maturitou?', 'má najväčší podiel dospelých s maturitou ako najvyšším vzdelaním', 'Najvyššie vzdelanie stredné s maturitou', sc, ob('sm'));
  percent('bez-maturity', 'Obyvatelia', 'Koľko percent dospelých tu skončilo strednú školu bez maturity?', 'má najväčší podiel dospelých so strednou školou bez maturity', 'Najvyššie vzdelanie stredné bez maturity', sc, ob('sbm'));
  percent('zakladne', 'Obyvatelia', 'Koľko percent dospelých tu má len základné vzdelanie?', undefined, 'Najvyššie vzdelanie základné', sc, ob('zakl'));
  percent('vs', 'Obyvatelia', undefined, 'má najväčší podiel vysokoškolákov', 'Dospelí s vysokou školou', sc, ob('vs'));
  percent('bez-vyznania', 'Obyvatelia', 'Koľko percent ľudí tu uviedlo, že nemá náboženské vyznanie?', 'má najväčší podiel ľudí bez náboženského vyznania', 'Ľudia bez náboženského vyznania', sc, z('nab', 'bez náboženského vyznania'));
  percent('katolici', 'Obyvatelia', 'Koľko percent ľudí sa tu hlási k rímskokatolíckej cirkvi?', 'má najväčší podiel rímskokatolíkov', 'Rímskokatolícke vyznanie', sc, z('nab', 'rímskokatolícke'));
  percent('evanjelici', 'Obyvatelia', 'Koľko percent ľudí sa tu hlási k evanjelickej cirkvi?', 'má najväčší podiel evanjelikov', 'Evanjelické vyznanie', sc, z('nab', 'evanjelické'), 5);
  percent('grekokatolici', 'Obyvatelia', 'Koľko percent ľudí sa tu hlási ku gréckokatolíckej cirkvi?', 'má najväčší podiel gréckokatolíkov', 'Gréckokatolícke vyznanie', sc, z('nab', 'gréckokatolícke'), 5);
  percent('madarcina', 'Obyvatelia', 'Koľko percent ľudí tu uviedlo ako materinský jazyk maďarčinu?', 'má najväčší podiel ľudí s maďarčinou ako materinským jazykom', 'Materinský jazyk maďarský', sc, z('jaz', 'Maďarský'), 5);
  const vek = D('vek'), rV = vek.rok, su = (a: number[] = [], od = 0, po = 18) => a.slice(od, po).reduce((q, w) => q + (w ?? 0), 0);
  const ludia = (od: number, po: number) => (o: string) => { const v = x('vek', o); return v ? su(v.m, od, po) + su(v.z, od, po) : null; };
  p('nad-80', 'Obyvatelia', 'Koľko ľudí vo veku 80 a viac rokov tu žije?', 'má na počet obyvateľov najviac ľudí nad 80 rokov', 'Ľudia vo veku 80 a viac rokov', `${SU}, ${rV}`, ludia(16, 18), tis, 20, { naObyv: true });
  p('skolaci', 'Obyvatelia', 'Koľko detí vo veku od 5 do 14 rokov tu žije?', 'má na počet obyvateľov najviac detí od 5 do 14 rokov', 'Deti vo veku 5 až 14 rokov', `${SU}, ${rV}`, ludia(1, 3), tis, 30, { naObyv: true });
  p('predskolaci', 'Obyvatelia', 'Koľko detí do 4 rokov tu žije?', 'má na počet obyvateľov najviac detí do 4 rokov', 'Deti do 4 rokov', `${SU}, ${rV}`, ludia(0, 1), tis, 20, { naObyv: true });
  p('dvadsiatnici', 'Obyvatelia', 'Koľko ľudí vo veku od 20 do 29 rokov tu žije?', 'má na počet obyvateľov najviac ľudí vo veku od 20 do 29 rokov', 'Ľudia vo veku 20 až 29 rokov', `${SU}, ${rV}`, ludia(4, 6), tis, 30, { naObyv: true });
  p('o-kolko-zien', 'Obyvatelia', 'O koľko viac žien než mužov tu žije?', undefined, 'Rozdiel medzi počtom žien a mužov', `${SU}, ${rV}`, (o) => { const v = x('vek', o); return v ? su(v.z) - su(v.m) : null; }, tis, 60);
  const poh = D('pohyb'), rP = poh.roky?.at(-1), po = (i: number) => (o: string) => x('pohyb', o)?.rad?.[rP]?.[i];
  p('zomreli', 'Obyvatelia', `Koľko ľudí tu zomrelo v roku ${rP}?`, undefined, `Počet zomretých v roku ${rP}`, `${SU}, ${rP}`, po(1), tis, 12);
  p('narodeni', 'Obyvatelia', undefined, `má na počet obyvateľov najviac narodených detí za rok ${rP}`, `Narodené deti v roku ${rP}`, `${SU}, ${rP}`, po(0), tis, 10, { naObyv: true });
  p('vek', 'Obyvatelia', undefined, 'má v priemere najstarších obyvateľov', 'Priemerný vek', `${SU}, ${rP}`, (o) => x('pohyb', o)?.vek, (n) => `${des(n)} roka`, 20);
  const H = D('historia'), i93 = 0;
  p('v-1993', 'História', 'Koľko obyvateľov tu žilo v roku 1993?', undefined, 'Počet obyvateľov na konci roka 1993', SU, (o) => (D('odclenene').obce?.[o] ? null : x('historia', o)?.[i93]), (n) => `asi ${tis(Math.round(n / 100) * 100)}`, 1000, { presne: tis });
  const r10 = (H.roky as string[] | undefined)?.length ? H.roky.length - 11 : -1;
  p('rast', 'História', undefined, 'má za posledných desať rokov najväčší prírastok obyvateľov v percentách', 'Zmena počtu obyvateľov za desať rokov', SU, (o) => { const h = x('historia', o); return h?.[r10] && !D('odclenene').obce?.[o] ? 100 * (h.at(-1) / h[r10] - 1) : null; }, pct1, 2);

  // Príroda a územie
  const U = D('uzemie'), uz = (k: string) => (o: string) => x('uzemie', o)?.p?.[k], zu = `${SU}, druhy pozemkov, ${U.rok}`, T = 'Príroda a územie';
  percent('orna', T, 'Koľko percent územia tu tvorí orná pôda?', 'má najväčší podiel ornej pôdy', 'Orná pôda z celého územia', zu, uz('orna'));
  percent('luky', T, 'Koľko percent územia tu tvoria lúky a pasienky?', 'má najväčší podiel lúk a pasienkov', 'Lúky a pasienky z celého územia', zu, uz('ttp'));
  percent('zastavane', T, 'Koľko percent územia tu zaberajú domy, dvory a ďalšie zastavané plochy?', 'má najväčší podiel zastavaného územia', 'Zastavané plochy a nádvoria z celého územia', zu, uz('zast'));
  percent('zahrady', T, 'Koľko percent územia tu zaberajú záhrady?', 'má najväčší podiel záhrad', 'Záhrady z celého územia', zu, uz('zahr'), 3);
  percent('vinice', T, 'Koľko percent územia tu zaberajú vinice?', 'má najväčší podiel viníc', 'Vinice z celého územia', zu, uz('vin'), 3);
  percent('voda-plocha', T, 'Koľko percent územia tu zaberá voda?', 'má najväčší podiel vodných plôch', 'Vodné plochy z celého územia', zu, uz('voda'), 3);
  p('les', T, undefined, 'má najväčší podiel lesa', 'Les z celého územia', zu, uz('les'), pct1, 3);
  p('rozloha', T, undefined, 'má najväčšiu rozlohu', 'Rozloha', zu, (o) => x('uzemie', o)?.ha / 100, (n) => `${des(n)} km²`, 1);
  p('hustota', T, 'Koľko ľudí tu pripadá na jeden kilometer štvorcový?', 'má najviac ľudí na kilometer štvorcový', 'Hustota obyvateľov na km²', `${SU}, vlastný výpočet`, (o) => (x('uzemie', o)?.ha ? (100 * obyv(o)) / x('uzemie', o).ha : null), tis, 20);
  p('turisticke', T, 'Koľko kilometrov značených turistických chodníkov vedie týmto územím?', 'má na svojom území najviac kilometrov turistických chodníkov', 'Značené turistické trasy', `${OSM}, ${D('trasy').datum?.slice(0, 4)}`, (o) => x('trasy', o)?.[1], (n) => `asi ${tis(n)} km`, 8, { presne: (n) => `${tis(n)} km` });
  p('cyklotrasy', T, undefined, 'má na svojom území najviac kilometrov cyklotrás', 'Značené cyklotrasy', `${OSM}, ${D('trasy').datum?.slice(0, 4)}`, (o) => x('trasy', o)?.[0], (n) => `${tis(n)} km`, 5);
  p('vyska', T, undefined, 'leží najvyššie nad morom', 'Nadmorská výška', 'Wikidata', (o) => x('wiki', o)?.[1], (n) => `${tis(n)} m`, 90);
  const kl = (i: number) => (o: string) => x('klima', o)?.[i], kz = `Open-Meteo, model ERA5, priemer ${D('klima').obdobie}`, dni = (n: number) => `asi ${tis(n)}`;
  p('zrazky', 'Počasie', 'Koľko milimetrov zrážok tu v priemere spadne za rok?', undefined, 'Priemerné ročné zrážky', kz, kl(1), (n) => `asi ${tis(Math.round(n / 10) * 10)} mm`, 300, { presne: (n) => `${tis(n)} mm` });
  p('mrazy', 'Počasie', 'Koľko dní v roku tu v priemere mrzne?', undefined, 'Dni s mrazom za rok', kz, kl(2), dni, 20, { presne: tis, max: 200 });
  p('letne', 'Počasie', 'Koľko dní v roku tu teplota vystúpi aspoň na 25 °C?', undefined, 'Dni s teplotou aspoň 25 °C za rok', kz, kl(3), dni, 15, { presne: tis, max: 160 });
  p('tropicke', 'Počasie', 'Koľko dní v roku tu teplota vystúpi aspoň na 30 °C?', undefined, 'Dni s teplotou aspoň 30 °C za rok', kz, kl(4), dni, 4, { presne: tis, max: 90 });
  p('pamiatky', 'História', 'Koľko pamiatkových objektov tu eviduje štát?', 'má v úradnom registri najviac pamiatkových objektov', 'Objekty v registri národných kultúrnych pamiatok', 'Ministerstvo kultúry SR', (o) => x('pamiatky', o)?.n, tis, 5);

  // Práca a peniaze
  const F = D('firmy'), rF = F.roky?.at(-1), fi = (i: number) => (o: string) => x('firmy', o)?.[rF]?.[i], P = 'Práca a peniaze';
  p('zivnostnici', P, 'Koľko živnostníkov tu má sídlo?', 'má na počet obyvateľov najviac živnostníkov', 'Živnostníci', `${SU}, ${rF}`, fi(2), tis, 30, { naObyv: true });
  p('firmy', P, 'Koľko firiem tu má sídlo?', 'má na počet obyvateľov najviac firiem', 'Firmy, teda právnické osoby založené na zisk', `${SU}, ${rF}`, fi(0), tis, 15, { naObyv: true });
  p('spolky', P, 'Koľko spolkov, nadácií a iných neziskových organizácií tu má sídlo?', 'má na počet obyvateľov najviac spolkov a neziskových organizácií', 'Neziskové organizácie vrátane spolkov a úradov', `${SU}, ${rF}`, fi(1), tis, 10, { naObyv: true });
  p('nezamestnanost', P, undefined, 'má najvyššiu nezamestnanosť', 'Nezamestnanosť', `ÚPSVaR, ${Number(D('nezamestnanost').mesiac?.slice(5))}/${D('nezamestnanost').mesiac?.slice(0, 4)}`, (o) => x('nezamestnanost', o)?.pdu, (n) => `${des(n, 2)} %`, 0.5);
  // len rok, ktorý už odovzdala väčšina obcí; inak by sa porovnávali rôzne roky
  const hr: Record<string, number> = {}; for (const h of Object.values<any>(D('hospodarenie').obce ?? {})) for (const r of Object.keys(h.roky ?? {})) hr[r] = (hr[r] ?? 0) + 1;
  const rH = Object.keys(hr).filter((r) => hr[r] > 2000).sort().at(-1) ?? '', zh = `Register účtovných závierok, ${rH}`;
  const ho = (k: string) => (o: string) => { const v = x('hospodarenie', o)?.roky?.[rH]?.[k]; return v && obyv(o) ? v / obyv(o) : null; };
  const N = 'Peniaze samosprávy';
  p('dane', N, `Koľko eur z daní pripadlo v roku ${rH} samospráve na jedného obyvateľa?`, 'má na obyvateľa najvyššie príjmy z daní', `Daňové výnosy na obyvateľa v roku ${rH}`, zh, ho('danove_vynosy'), eur, 50);
  p('naklady', N, `Koľko eur na obyvateľa stála prevádzka samosprávy v roku ${rH}?`, 'má na obyvateľa najvyššie náklady samosprávy', `Náklady samosprávy na obyvateľa v roku ${rH}`, zh, ho('naklady'), eur, 100);
  p('majetok', N, 'Majetok akej hodnoty má samospráva v prepočte na jedného obyvateľa?', 'má na obyvateľa samosprávu s najväčším majetkom', `Majetok samosprávy na obyvateľa v roku ${rH}`, zh, ho('majetok'), eur, 200);
  const rR = D('rozpocet').rok, inv = (o: string) => { const r = x('rozpocet', o), v = r?.rok === rR ? r?.vy?.investicie : null; return v && obyv(o) ? v / obyv(o) : null; };
  p('investicie', N, `Koľko eur na obyvateľa dala samospráva v roku ${rR} na investície, napríklad stavby a cesty?`, `má na obyvateľa najvyššie investície samosprávy za rok ${rR}`, `Investície samosprávy na obyvateľa v roku ${rR}`, `Ministerstvo financií SR, ${rR}`, inv, eur, 20);

  // Odpad
  const od = D('odpad'), rO = od.rok, oo = (k: string) => (o: string) => x('odpad', o)?.[rO]?.[k];
  p('odpad', 'Odpad', `Koľko kilogramov komunálneho odpadu tu pripadlo v roku ${rO} na jedného človeka?`, 'má na obyvateľa najviac komunálneho odpadu', `Komunálny odpad na obyvateľa v roku ${rO}, vrátane triedeného`, SU, oo('kg'), (n) => `${tis(n)} kg`, 100);
  p('zmes', 'Odpad', undefined, 'má na obyvateľa najviac zmesového odpadu', `Zmesový odpad na obyvateľa v roku ${rO}`, SU, oo('kg_zmes'), (n) => `${tis(n)} kg`, 20);
  p('triedenie', 'Odpad', undefined, 'triedi najväčší podiel odpadu', `Vytriedený podiel odpadu v roku ${rO}, náš výpočet z údajov úradu`, SU, oo('triedene'), pct1, 5);

  // Služby a školy
  const os = (k: string) => (o: string) => x('osm', o)?.[(D('osm').kategorie ?? []).indexOf(k)], S = 'Služby', dob = ' v mape, ktorú dopĺňajú dobrovoľníci';
  p('obchody', S, 'Koľko predajní potravín je tu na mape?', 'má na počet obyvateľov najviac predajní potravín', `Predajne potravín${dob}`, osm, os('potraviny'), tis, 5, { naObyv: true });
  p('ihriska', S, 'Koľko detských ihrísk je tu na mape?', 'má na počet obyvateľov najviac detských ihrísk', `Detské ihriská${dob}`, osm, os('ihriska'), tis, 5, { naObyv: true });
  p('zastavky', S, 'Koľko autobusových zastávok je tu na mape?', undefined, `Autobusové zastávky${dob}`, osm, os('zastavky'), tis, 6);
  p('bankomaty', S, 'Koľko bankomatov je tu na mape?', 'má na počet obyvateľov najviac bankomatov', `Bankomaty${dob}`, osm, os('bankomaty'), tis, 5, { naObyv: true });
  p('sport', S, 'Koľko športovísk, teda ihrísk, hál a štadiónov, je tu na mape?', 'má na počet obyvateľov najviac športovísk', `Športoviská${dob}`, osm, os('sport'), tis, 6, { naObyv: true });
  p('kostoly', S, 'Koľko kostolov a iných modlitební je tu na mape?', undefined, `Kostoly a modlitebne${dob}`, osm, os('kostoly'), tis, 5);
  p('jedlo', S, undefined, 'má na počet obyvateľov najviac reštaurácií a kaviarní', `Reštaurácie, kaviarne a podobné podniky${dob}`, osm, os('jedlo'), tis, 5, { naObyv: true });
  const sr = D('sluzby').roky ?? {}, zd = (k: string) => (o: string) => x('sluzby', o)?.zdravie?.[k], zz = `${SU}, ${sr.zdravie}`;
  p('lekarne', S, 'Koľko lekární tu je?', 'má na počet obyvateľov najviac lekární', 'Lekárne', zz, zd('lekarne'), tis, 4, { naObyv: true });
  p('zubari', S, 'Koľko zubných ambulancií tu je?', 'má na počet obyvateľov najviac zubných ambulancií', 'Zubné ambulancie', zz, zd('zubar'), tis, 4, { naObyv: true });
  p('specialisti', S, 'Koľko ambulancií špecialistov tu je?', 'má na počet obyvateľov najviac ambulancií špecialistov', 'Ambulancie špecialistov', zz, zd('spec'), tis, 5, { naObyv: true });
  p('vseobecni', S, 'Koľko ambulancií všeobecného lekára pre dospelých tu je?', 'má na počet obyvateľov najviac ambulancií všeobecného lekára pre dospelých', 'Ambulancie všeobecných lekárov pre dospelých', zz, zd('vseob'), tis, 4, { naObyv: true });
  p('kniznica', S, 'Koľko kníh a iných jednotiek má verejná knižnica?', 'má v knižnici na počet obyvateľov najviac kníh', 'Knižničný fond', `${SU}, ${sr.kniznica}`, (o) => x('sluzby', o)?.kniznica?.[1], (n) => `asi ${tis(Math.round(n / 100) * 100)}`, 2000, { presne: tis, naObyv: true });
  p('vlaky', S, 'Koľko vlakov zastaví v pracovný deň v najrušnejšej tunajšej stanici?', 'má stanicu s najviac vlakmi za pracovný deň', 'Vlaky v najrušnejšej stanici za pracovný deň', `Železnice SR, poriadok na ${D('vlaky').den?.split('-').reverse().map(Number).join('. ')}`, (o) => Math.max(0, ...(x('vlaky', o) ?? []).map((s: any) => s[1])), tis, 8);
  const sk = (t: string, i: number) => (o: string) => x('skoly', o)?.typy?.[t]?.[i], zs = 'Digitálna mapa škôl';
  p('ziaci', 'Školy', 'Koľko žiakov chodí do tunajších základných škôl?', undefined, 'Žiaci základných škôl', zs, sk('zs', 1), tis, 60);
  p('skolkari', 'Školy', 'Koľko detí chodí do tunajších materských škôl?', undefined, 'Deti v materských školách', zs, sk('ms', 1), tis, 40);
  p('stredoskolaci', 'Školy', 'Koľko študentov majú tunajšie stredné školy?', 'má na počet obyvateľov najviac stredoškolákov', 'Študenti stredných škôl', zs, sk('ss', 1), tis, 60, { naObyv: true });
  p('zus', 'Školy', 'Koľko detí chodí do tunajších umeleckých škôl?', 'má na počet obyvateľov najviac žiakov umeleckých škôl', 'Žiaci základných umeleckých škôl', zs, sk('zus', 1), tis, 40, { naObyv: true });
  const eu = (o: string) => { const e = x('eurofondy', o); return e?.obec?.[1] && obyv(o) ? e.obec[1] / obyv(o) : null; };
  p('eurofondy', N, 'Koľko eur z európskych fondov na obyvateľa získala samospráva od roku 2014?', 'má na obyvateľa najviac eurofondov pre samosprávu od roku 2014', 'Európske peniaze pre samosprávu na obyvateľa od roku 2014', 'Európska komisia, Kohesio', eu, eur, 30);

  // Voľby
  const V = D('volby').volby ?? {};
  for (const [k, kedy] of [['nrsr2020', 'v parlamentných voľbách 2020'], ['nrsr2023', 'v parlamentných voľbách 2023'], ['ep2024', 'v eurovoľbách 2024'], ['prez2024_1', 'v prvom kole prezidentských volieb 2024'], ['prez2024_2', 'v druhom kole prezidentských volieb 2024'], ['prez2019_1', 'v prvom kole prezidentských volieb 2019']] as const)
    percent(`ucast-${k}`, 'Voľby', `Koľko percent voličov tu prišlo hlasovať ${kedy}?`, k === 'ep2024' || k === 'prez2024_2' || k === 'nrsr2020' ? `má najvyššiu účasť ${kedy}` : undefined, `Účasť ${kedy}`, SU, (o) => V[k]?.obce?.[o]?.[0], 5, 95);
  return (hotove = u);
}
