// Kvíz o celom Slovensku (/kviz/): otázky zo schválených a pripravených kvízových videí a z dát webu.
// Čísla sa rátajú pri builde z data/obce, takže sa menia spolu s dátami. Pevné sú len fakty zo zákonov a z histórie
// (pri každom je zdroj). Overené 30. 12. 2026.
import { citaj } from './adresa';
import { zoznam, obceKraja, kraje, posledne, jeMesto, km, type ObecZoznam } from './obce';
import { porovnanie, hash } from './kviz-obec';
import { ukazovateleObci } from './kviz-ukazovatele';
import type { Otazka, Bod, Graf } from './kviz-typy';

const tis = (n: number) => Math.round(n).toLocaleString('sk-SK');
const des = (n: number, d = 1) => n.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });
const datum = (iso: string) => { const [r, m, d] = iso.slice(0, 10).split('-').map(Number); return `${d}. ${m}. ${r}`; };
const subory = new Map<string, any>();
const D = (f: string): any => { if (!subory.has(f)) subory.set(f, citaj('data', 'obce', `${f}.json`) ?? {}); return subory.get(f); };
const SU = 'Štatistický úrad SR';
const OSM = '© prispievatelia OpenStreetMap';

export type MapaObce = { b: number[]; m: Record<string, [string, string]> };
/** Poloha, počet obyvateľov a mestá pre mapu kvízu (stránka /data/kviz-obce.json). */
export const mapaKvizu = (): MapaObce => ({
  b: zoznam().flatMap((o) => (o.poloha ? [Math.round(o.poloha[1] * 1e4), Math.round(o.poloha[0] * 1e4), o.obyvatelia ?? 0] : [0, 0, 0])),
  m: Object.fromEntries(zoznam().map((o, i) => [i, o] as const).filter(([, o]) => jeMesto(o.kod)).map(([i, o]) => [i, [o.nazov, o.okres]])),
});
let _i: Map<string, number> | null = null;
/** poradie obce v mape podľa kódu */
export const indexObce = (kod: string) => (_i ??= new Map(zoznam().map((o, i) => [o.kod, i]))).get(kod) ?? -1;

const maska = (idx: number[]) => { const b = Buffer.alloc(Math.ceil(zoznam().length / 8)); for (const i of idx) b[i >> 3] |= 1 << (i & 7); return b.toString('base64'); };

let cache: Otazka[] | null = null;
export function kvizSlovensko(): Otazka[] {
  if (cache) return cache;
  const Z = zoznam(), ot: Otazka[] = [];
  const mesta = Z.filter((o) => jeMesto(o.kod)), dediny = Z.filter((o) => !jeMesto(o.kod));
  const podla = new Map(Z.map((o) => [o.kod, o]));
  /** mesto podľa názvu (pri rovnakých názvoch najľudnatejšia obec) */
  const podlaNazvu = new Map<string, ObecZoznam>();
  for (const o of Z) { const x = podlaNazvu.get(o.nazov); if (!x || (o.obyvatelia ?? 0) > (x.obyvatelia ?? 0)) podlaNazvu.set(o.nazov, o); }
  const obec = (n: string) => podlaNazvu.get(n)!;
  const bod = (o: ObecZoznam, v?: number, t?: string): Bod => ({ n: o.nazov, i: indexObce(o.kod), ...(v != null ? { v } : {}), ...(t ? { t } : {}) });
  type Doplnok = Partial<Pick<Otazka, 'graf' | 'body' | 'svetla' | 'svetla2' | 'legenda' | 'zdroj'>>;
  const abc = (id: string, tema: string, q: string, moznosti: string[], vysvetlenie: string, o: Doplnok = {}) => {
    if (new Set(moznosti).size !== moznosti.length || moznosti.length < 2) return;
    ot.push({ id, tema, q, moznosti, spravna: 0, vysvetlenie, ...o });
  };
  const odhad = (id: string, tema: string, q: string, od: NonNullable<Otazka['odhad']>, vysvetlenie: string, o: Doplnok = {}) =>
    ot.push({ id, tema, q, typ: 'odhad', moznosti: [], spravna: 0, odhad: od, vysvetlenie, ...o });
  /** rebríček obcí: správna je prvá, ostatné možnosti sú z ďalších miest; na mape stĺpy s hodnotou */
  const naj = (id: string, tema: string, q: string, zdr: ObecZoznam[], hod: (o: ObecZoznam) => number | null | undefined, text: (v: number) => string, vysv: (a: ObecZoznam, v: number) => string, o: { max?: boolean; por?: number[]; zdroj: string; nula?: boolean }) => {
    const r = zdr.map((x) => [x, hod(x)] as const).filter((x): x is readonly [ObecZoznam, number] => x[1] != null && isFinite(x[1])).sort((a, b) => (o.max === false ? a[1] - b[1] : b[1] - a[1]));
    const v = (o.por ?? [0, 1, 2, 3]).map((k) => r[k]).filter(Boolean);
    if (v.length < 4 || r[0][1] === r[1][1]) return; // bez jednoznačného víťaza otázku nedávať
    const strop = Math.max(...v.map((x) => x[1]));
    abc(id, tema, q, v.map(([x]) => x.nazov), vysv(...(v[0] as [ObecZoznam, number])), { zdroj: o.zdroj, body: v.map(([x, h]) => bod(x, h / strop, text(h))) });
  };
  /** to isté pre okresy (bod je okresné mesto) */
  const okresne = (id: string, tema: string, q: string, hod: Record<string, number>, text: (v: number) => string, vysv: (n: string, v: number) => string, o: { max?: boolean; por?: number[]; zdroj: string }) => {
    const r = Object.entries(hod).filter(([n, v]) => v != null && isFinite(v) && obec(n)).sort((a, b) => (o.max === false ? a[1] - b[1] : b[1] - a[1]));
    const v = (o.por ?? [0, 1, 2, 3]).map((k) => r[k]).filter(Boolean);
    if (v.length < 4 || r[0][1] === r[1][1]) return;
    const strop = Math.max(...v.map((x) => x[1]));
    abc(id, tema, q, v.map(([n]) => n), vysv(v[0][0], v[0][1]), { zdroj: o.zdroj, body: v.map(([n, h]) => bod(obec(n), h / strop, text(h))) });
  };
  const kde = (f: (o: ObecZoznam, i: number) => boolean) => Z.map((o, i) => (f(o, i) ? i : -1)).filter((i) => i >= 0);
  const podiel = (n: number) => Math.round((100 * n) / Z.length);

  const rokO = D('historia').roky?.at(-1) as string;
  const NA_MAPE_KRAJE = kraje();

  // ---------- Mestá a obce ----------
  const M = 'Mestá a obce';
  const podlaLudi = mesta.slice().sort((a, b) => b.obyvatelia! - a.obyvatelia!);
  abc('tretie-mesto', M, 'Bratislava je najväčšia, Košice druhé. Ktoré mesto je tretie?', podlaLudi.slice(2, 6).map((o) => o.nazov),
    `${podlaLudi[2].nazov} má ${tis(podlaLudi[2].obyvatelia!)} obyvateľov, ${podlaLudi[3].nazov} ${tis(podlaLudi[3].obyvatelia!)}.`,
    { zdroj: `${SU}, 31. 12. ${rokO}`, body: podlaLudi.slice(2, 6).map((o) => bod(o, o.obyvatelia! / podlaLudi[2].obyvatelia!, tis(o.obyvatelia!))) });
  naj('najmensie-mesto', M, 'Ktoré slovenské mesto má najmenej obyvateľov?', mesta, (o) => o.obyvatelia, tis,
    (a, v) => `V meste ${a.nazov} žije ${tis(v)} ľudí. Mestom sa obec nestane sama, vyhlasuje ho parlament.`, { max: false, zdroj: `${SU}, 31. 12. ${rokO}` });
  naj('najvacsia-dedina', M, 'Ktorá obec bez štatútu mesta má najviac obyvateľov?', dediny, (o) => o.obyvatelia, tis,
    (a, v) => `${a.nazov}: ${tis(v)} obyvateľov, viac než má väčšina slovenských miest.`, { zdroj: `${SU}, 31. 12. ${rokO}` });
  const W = D('wiki').obce ?? {};
  naj('najnizsie-mesto', M, 'Ktoré mesto leží najnižšie nad morom?', mesta, (o) => W[o.kod]?.[1], (v) => `${tis(v)} m`,
    (a, v) => `${a.nazov} leží vo výške ${tis(v)} m. Slovensko má najnižší bod neďaleko, pri rieke Bodrog.`, { max: false, por: [0, 1, 4, 3], zdroj: 'Wikidata, nadmorská výška miest' });
  naj('najvyssie-mesto', M, 'Ktoré mesto leží najvyššie nad morom?', mesta, (o) => W[o.kod]?.[1], (v) => `${tis(v)} m`,
    (a, v) => `${a.nazov}: ${tis(v)} m nad morom.`, { por: [0, 2, 3, 4], zdroj: 'Wikidata, nadmorská výška miest' });
  const U = D('uzemie').obce ?? {};
  naj('najhustejsie-mesto', M, 'V ktorom meste žije najviac ľudí na kilometri štvorcovom?', mesta, (o) => (U[o.kod]?.ha ? (100 * (o.obyvatelia ?? 0)) / U[o.kod].ha : null), (v) => `${tis(v)} na km²`,
    (a, v) => `${a.nazov}: ${tis(v)} ľudí na km². Bratislava má v hraniciach aj lesy, polia a Dunaj, preto je až za ním.`, { zdroj: `${SU}, vlastný výpočet` });
  naj('rozloha', M, 'Ktorá obec má po Bratislave najväčšiu rozlohu?', Z.filter((o) => o.nazov !== 'Bratislava'), (o) => U[o.kod]?.ha, (v) => `${tis(v / 100)} km²`,
    (a, v) => `${a.nazov} majú ${tis(v / 100)} km², mesto je natiahnuté popod celé pohorie. Košice majú ${tis(U[obec('Košice').kod].ha / 100)} km².`, { zdroj: `${SU}, výmera územia` });
  const vKraji = NA_MAPE_KRAJE.map((k) => [k.nazov, mesta.filter((o) => o.kraj === k.nazov).length] as const).sort((a, b) => b[1] - a[1]);
  if (vKraji[0][1] > vKraji[1][1]) abc('kraj-s-mestami', M, `Na Slovensku je ${mesta.length} miest. V ktorom kraji ich je najviac?`, [0, 1, 2, 7].map((k) => vKraji[k][0]),
    `${vKraji[0][0]} ich má ${vKraji[0][1]}, najmenej je v Bratislavskom kraji, len ${vKraji.at(-1)![1]}.`,
    { zdroj: 'zoznam miest Slovenska', svetla: maska(kde((o) => jeMesto(o.kod) && o.kraj === vKraji[0][0])), svetla2: maska(kde((o) => jeMesto(o.kod) && o.kraj !== vKraji[0][0])), legenda: [`mestá, ${vKraji[0][0]}`, 'ostatné mestá'],
      graf: { typ: 'stlpce', nadpis: 'Počet miest v kraji', des: 0, polozky: vKraji.map(([n, v], i) => ({ n: n.replace(' kraj', ''), v, ...(i === 0 ? { ja: true } : {}) })) } });
  const ovce = kde((o) => o.nazov.endsWith('ovce'));
  abc('obce-na-ovce', M, 'Koľko slovenských obcí má názov, ktorý sa končí na „-ovce“?', [tis(ovce.length), '58', '121', '702'],
    `Je ich ${tis(ovce.length)}, približne každá ôsma. Najväčšie z nich sú Michalovce.`, { zdroj: `${SU}, zoznam obcí`, svetla: maska(ovce), legenda: ['obce na -ovce'] });
  const farba = (r: string) => kde((o) => new RegExp(`(^|\\s)${r}(ý|y|a|á|e|é|o)(\\s|$)`, 'i').test(o.nazov));
  const cierne = farba('čiern');
  abc('farby-v-nazvoch', M, 'Ktorá farba je v názvoch slovenských obcí najčastejšie?', ['čierna', 'biela', 'červená', 'zlatá'],
    `Čierna je v ${cierne.length} názvoch, napríklad Čierny Balog alebo Čierna Voda. Zlatá je v ${farba('zlat').length}, červená v ${farba('červen').length} a biela v ${farba('biel').length}.`,
    { zdroj: `${SU}, zoznam obcí`, svetla: maska(cierne), legenda: ['čierna v názve'] });
  const pocty = new Map<string, number>(); for (const o of Z) pocty.set(o.nazov, (pocty.get(o.nazov) ?? 0) + 1);
  const rovnake = [...pocty.values()].filter((n) => n > 1).reduce((a, b) => a + b, 0);
  const lucky = kde((o) => o.nazov === 'Lúčka');
  abc('kolko-je-luciek', M, 'Koľko obcí sa volá Lúčka?', [String(lucky.length), '1', '2', '9'], `Sú ${lucky.length}, v okresoch ${lucky.map((i) => Z[i].okres).join(', ')}. Rovnaký názov ako iná obec má na Slovensku spolu ${rovnake} obcí.`,
    { zdroj: `${SU}, zoznam obcí`, body: lucky.map((i) => bod(Z[i], undefined, `okres ${Z[i].okres}`)) });
  const okr1 = [...new Set(Z.map((o) => o.okres))].filter((n) => mesta.filter((o) => o.okres === n).length === 1);
  const okrV = new Set(Z.map((o) => o.okres)).size;
  abc('okresy-s-jednym-mestom', M, `Koľko zo ${okrV} okresov má len jediné mesto? (Bratislavu a Košice rátame ako jeden okres.)`, [String(okr1.length), '6', '14', '51'],
    `Je ich ${okr1.length}, napríklad Námestovo, Bardejov či Snina.`, { zdroj: `${SU}, vlastný výpočet`, svetla: maska(kde((o) => jeMesto(o.kod) && okr1.includes(o.okres))), legenda: ['jediné mesto v okrese'] });
  const male = Z.filter((o) => o.obyvatelia).sort((a, b) => a.obyvatelia! - b.obyvatelia!);
  abc('najmensia-obec', M, 'Koľko ľudí žije v najmenšej slovenskej obci?', [tis(male[0].obyvatelia!), '46', '83', '127'].map((x) => `${x} ľudí`),
    `${male[0].nazov}${male[1].obyvatelia === male[0].obyvatelia ? ` aj ${male[1].nazov}` : ''} (okres ${male[0].okres}): ${tis(male[0].obyvatelia!)} obyvateľov.`,
    { zdroj: `${SU}, 31. 12. ${rokO}`, body: male.slice(0, male[1].obyvatelia === male[0].obyvatelia ? 2 : 1).map((o) => bod(o, undefined, `${o.obyvatelia} ľudí`)) });
  abc('susedia-tatier', M, 'S koľkými obcami susedí mesto Vysoké Tatry?', ['27', '6', '11', '16'], 'S 27 obcami, najviac na Slovensku. Košice majú 26 susedov a Bratislava len 10 slovenských.',
    { zdroj: `hranice obcí ${OSM}, vlastný výpočet`, body: [bod(obec('Vysoké Tatry'), 1, '27 susedov'), bod(obec('Košice'), 26 / 27, '26'), bod(obec('Bratislava'), 10 / 27, '10')] });

  // ---------- Príroda ----------
  const P = 'Príroda a krajina';
  const sP = Z.filter((o) => o.poloha);
  const svetova = (id: string, q: string, f: (o: ObecZoznam) => number) => {
    const r = sP.slice().sort((a, b) => f(b) - f(a));
    const v = [r[0], ...['Oravská Polhora', 'Patince', 'Záhorská Ves', 'Nová Sedlica'].filter((n) => n !== r[0].nazov).map(obec)].slice(0, 4);
    abc(id, P, q, v.map((o) => o.nazov), `${r[0].nazov} (okres ${r[0].okres}). Druhá v poradí: ${r[1].nazov}.`, { zdroj: `poloha obcí ${OSM}`, body: v.map((o) => bod(o)) });
  };
  svetova('najsevernejsia', 'Ktorá obec leží najsevernejšie?', (o) => o.poloha![0]);
  svetova('najjuznejsia', 'Ktorá obec leží najjužnejšie?', (o) => -o.poloha![0]);
  svetova('najvychodnejsia', 'Ktorá obec leží najvýchodnejšie?', (o) => o.poloha![1]);
  svetova('najzapadnejsia', 'Ktorá obec leží najzápadnejšie?', (o) => -o.poloha![1]);
  abc('kam-tecie-poprad', P, 'Do ktorého mora tečie voda z rieky Poprad?', ['do Baltského', 'do Čierneho', 'do Severného', 'do Jadranského'],
    'Poprad sa v Poľsku vlieva do Dunajca, ten do Visly a Visla do Baltského mora. Asi 96 % Slovenska odvodňuje Dunaj do Čierneho mora.', { zdroj: 'Ministerstvo životného prostredia SR', body: [bod(obec('Poprad')), bod(obec('Stará Ľubovňa'))] });
  abc('stred-slovenska', P, 'Ktorý vrch sa tradične označuje za geografický stred Slovenska?', ['Hrb', 'Kriváň', 'Poľana', 'Sitno'],
    'Hrb (1 255 m) pri Ľubietovej. Keby sa stred rátal podľa toho, kde bývajú ľudia, ležal by pri Sliači, asi 26 km západnejšie.', { zdroj: `${OSM}, vlastný výpočet`, body: [bod(obec('Ľubietová')), bod(obec('Sliač'), undefined, 'stred podľa ľudí')] });
  const KRAJSKE = ['Bratislava', 'Trnava', 'Trenčín', 'Nitra', 'Žilina', 'Banská Bystrica', 'Prešov', 'Košice'].map(obec);
  const hr: number[] = citaj('public', 'data', 'studio-relief.json')?.hranica ?? [];
  if (hr.length > 100) {
    const kHranici = (p: [number, number]) => {
      let m = 1e9; const c = Math.cos((p[0] * Math.PI) / 180);
      for (let i = 0; i + 3 < hr.length; i += 2) { // vzdialenosť k úseku hranice v km
        const ax = (hr[i] - p[1]) * c * 111.32, ay = (hr[i + 1] - p[0]) * 111.2, bx = (hr[i + 2] - p[1]) * c * 111.32, by = (hr[i + 3] - p[0]) * 111.2;
        const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1)));
        m = Math.min(m, Math.hypot(ax + t * dx, ay + t * dy));
      }
      return m;
    };
    const blizko = kde((o) => !!o.poloha && kHranici(o.poloha) < Math.min(...KRAJSKE.map((k) => km(o.poloha!, k.poloha!))));
    const blizkoS = new Set(blizko);
    odhad('hranica-alebo-krajske', P, 'Koľko percent obcí to má bližšie k štátnej hranici než ku krajskému mestu?', { min: 0, max: 100, v: 65, tol: 8, j: '%' },
      'Je to asi 65 %, počítané vzdušnou čiarou. Najďalej od hranice je Krahule pri Kremnici, asi 72 km.', { zdroj: `hranice ${OSM}, vlastný výpočet`, svetla: maska(blizko), svetla2: maska(kde((_, i) => !blizkoS.has(i))), legenda: ['bližšie k hranici', 'bližšie ku krajskému mestu'] });
  }
  const les = (o: ObecZoznam) => U[o.kod]?.p?.les as number | undefined;
  naj('krajske-mesto-v-lese', P, 'Ktoré krajské mesto má najviac lesa?', KRAJSKE, les, (v) => `${des(v)} %`, (a, v) => `${a.nazov}: les zaberá ${des(v)} % územia. V Trnave nie je takmer žiadny.`, { zdroj: `${SU}, druhy pozemkov, ${D('uzemie').rok}` });
  const lesO = Object.fromEntries(Object.entries<any>(D('uzemie').okresy ?? {}).map(([n, v]) => [n, v.les]));
  okresne('okres-les', P, 'V ktorom okrese zaberá les najväčšiu časť územia?', lesO, (v) => `${des(v)} %`, (n, v) => `V okrese ${n} je lesom pokrytých ${des(v)} % územia.`, { por: [0, 3, 4, 5], zdroj: `${SU}, druhy pozemkov, ${D('uzemie').rok}` });
  const K = D('klima').obce ?? {}, kz = `Open-Meteo, model ERA5, priemer ${D('klima').obdobie}`;
  const zr = mesta.map((o) => [o, K[o.kod]?.[1]] as const).filter((x) => x[1]).sort((a, b) => b[1] - a[1]);
  if (zr.length > 10) {
    const v = [zr[0], zr.find(([o]) => o.nazov === 'Banská Štiavnica'), zr.find(([o]) => o.nazov === 'Bratislava'), zr.at(-1)].filter(Boolean) as (readonly [ObecZoznam, number])[];
    abc('najdazdivejsie', P, 'V ktorom z týchto miest spadne za rok najviac dažďa a snehu?', v.map(([o]) => o.nazov), `${v[0][0].nazov}: približne ${tis(v[0][1])} mm za rok. Slovenské obce majú v strede rebríčka ${tis(D('klima').sr[1])} mm. Ide o výpočet z modelu počasia, nie o meranie v meste.`,
      { zdroj: kz, body: v.map(([o, h]) => bod(o, h / v[0][1], `${tis(h)} mm`)) });
  }
  naj('zosuvy', P, 'Kde geológovia evidujú najviac zosuvov pôdy?', Z, (o) => D('geologia').obce?.[o.kod]?.n, tis, (a, v) => `${a.nazov} (okres ${a.okres}) ich má ${tis(v)}. Väčšina zosuvov na Slovensku je dnes pokojná.`, { zdroj: 'Štátny geologický ústav Dionýza Štúra' });
  naj('chranene-stromy', P, 'Ktorá obec má najviac chránených stromov?', Z, (o) => D('chranene').obce?.[o.kod]?.stromy, tis, (a, v) => `${a.nazov} (okres ${a.okres}) ich má ${tis(v)}, viac než ktorékoľvek krajské mesto.`, { por: [0, 1, 2, 4], zdroj: `Štátna ochrana prírody SR, ${datum(D('chranene').aktualizovane)}` });
  naj('cyklotrasy', P, 'Ktoré mesto má po Bratislave najviac kilometrov značených cyklotrás?', mesta.filter((o) => o.nazov !== 'Bratislava'), (o) => D('trasy').obce?.[o.kod]?.[0], (v) => `${tis(v)} km`,
    (a, v) => `${a.nazov}: ${tis(v)} km trás na území mesta. Bratislava ich má ${tis(D('trasy').obce[obec('Bratislava').kod][0])} km.`, { zdroj: `${OSM}, ${datum(D('trasy').datum)}` });

  // ---------- Ľudia ----------
  const L = 'Ľudia';
  const H = D('historia'), spolu = (H.roky as string[] ?? []).map((_, i) => Object.values<any>(H.obce).reduce((s, r) => s + (r[i] ?? 0), 0));
  if (spolu.length > 20) {
    const maxI = spolu.indexOf(Math.max(...spolu)), graf: Graf = { typ: 'ciara', nadpis: `Obyvatelia Slovenska ${H.roky[0]} až ${H.roky.at(-1)}`, roky: H.roky, hodnoty: spolu, pozn: 'Skoky v rokoch 2011 a 2021 spôsobili výsledky sčítania.' };
    abc('kolko-nas-je', L, 'Koľko ľudí má na Slovensku trvalý pobyt?', [spolu.at(-1)!, 4.92e6, 5.88e6, 6.31e6].map((x) => `${des(x / 1e6, 2)} milióna`), `Na konci roka ${H.roky.at(-1)} to bolo ${tis(spolu.at(-1)!)} ľudí.`, { zdroj: SU, graf });
    abc('najviac-ludi-rok', L, 'V ktorom roku malo Slovensko od roku 1993 najviac obyvateľov?', [H.roky[maxI], '1993', '2002', '2011'], `Na konci roka ${H.roky[maxI]} ich bolo ${tis(spolu[maxI])}. Odvtedy ubúdajú.`, { zdroj: SU, graf });
  }
  const V = Object.values<any>(D('vek').obce ?? {}), sum = (a: number[]) => a.reduce((x, y) => x + (y ?? 0), 0);
  const muzi = sum(V.map((x) => sum(x.m))), zeny = sum(V.map((x) => sum(x.z)));
  if (zeny) odhad('muzi-a-zeny', L, 'Koľko mužov pripadá na Slovensku na sto žien?', { min: 70, max: 130, v: Math.round((100 * muzi) / zeny), tol: 3, j: 'mužov' }, `Je ich ${Math.round((100 * muzi) / zeny)}. Do 54 rokov je viac mužov, vo veku nad 85 rokov ich na sto žien pripadá len asi 41.`, { zdroj: `${SU}, 31. 12. ${D('vek').rok}` });
  const S2 = D('sodb2').obce ?? {}, okrDom: Record<string, [number, number]> = {};
  for (const o of Z) { const d = S2[o.kod]?.dom; if (d?.priem) { const x = (okrDom[o.okres] ??= [0, 0]); x[0] += d.n * d.priem; x[1] += d.n; } }
  okresne('najvacsie-domacnosti', L, 'V ktorom okrese žije v jednej domácnosti v priemere najviac ľudí?', Object.fromEntries(Object.entries(okrDom).map(([n, [a, b]]) => [n, a / b])), (v) => des(v, 2),
    (n, v) => `V okrese ${n} je to ${des(v, 2)} človeka. V Bratislave len ${des(okrDom['Bratislava'][0] / okrDom['Bratislava'][1], 2)}.`, { zdroj: `${SU}, sčítanie 2021, vlastný výpočet` });
  const vekO = Object.fromEntries(Object.entries<any>(D('pohyb').okresy ?? {}).map(([n, v]) => [n, v.vek]));
  okresne('najmladsi-okres', L, 'V ktorom okrese žijú v priemere najmladší ľudia?', vekO, (v) => `${des(v)} r.`, (n, v) => `Priemerný vek v okrese ${n} je ${des(v)} roka.`, { max: false, zdroj: `${SU}, ${D('pohyb').roky?.at(-1)}` });
  okresne('najstarsi-okres', L, 'V ktorom okrese žijú v priemere najstarší ľudia?', vekO, (v) => `${des(v)} r.`, (n, v) => `Priemerný vek v okrese ${n} je ${des(v)} roka.`, { zdroj: `${SU}, ${D('pohyb').roky?.at(-1)}` });
  const vsP = new Map<string, number>();
  for (const k of kraje()) for (const o of obceKraja(k.slug)) { const s = o.scitanie?.vzdelanie; if (s?.Spolu && KRAJSKE.some((x) => x.kod === o.kod)) vsP.set(o.kod, (100 * Object.entries(s).filter(([n]) => /vysokoškolsk/i.test(n)).reduce((a, [, v]) => a + v, 0)) / s.Spolu); }
  naj('druhe-vysokoskolaci', L, 'Najväčší podiel vysokoškolákov má z krajských miest Bratislava. Ktoré je druhé?', KRAJSKE.filter((o) => o.nazov !== 'Bratislava'), (o) => vsP.get(o.kod), (v) => `${des(v)} %`,
    (a, v) => `${a.nazov}: ${des(v)} % obyvateľov. Bratislava má ${des(vsP.get(obec('Bratislava').kod) ?? 0)} %.`, { zdroj: `${SU}, sčítanie 2021` });
  abc('z-mesta-na-dedinu', L, 'Ako za roky 2016 až 2025 dopadli v sťahovaní mestá s 20 000 až 100 000 obyvateľmi?', ['stratili asi 60 000 ľudí', 'získali asi 60 000 ľudí', 'stratili asi 5 000 ľudí', 'vyšli nastavno'],
    'Odsťahovalo sa z nich o 59 832 ľudí viac, než prišlo. Obce do 5 000 obyvateľov naopak získali 88 713 ľudí.', { zdroj: `${SU}, vlastný výpočet`, svetla: maska(kde((o) => (o.obyvatelia ?? 0) >= 2e4 && (o.obyvatelia ?? 0) < 1e5)), svetla2: maska(kde((o) => (o.obyvatelia ?? 0) < 5e3)), legenda: ['mestá, ktoré strácajú', 'obce do 5 000 ľudí'] });

  // ---------- Každodenný život ----------
  const B = 'Každodenný život';
  const sk = D('skoly').obce ?? {}, sl = D('sluzby').obce ?? {}, os = D('osm'), osI = (k: string) => (os.kategorie as string[] ?? []).indexOf(k), osd = os.datum ? datum(os.datum) : '';
  const podielObci = (id: string, q: string, f: (o: ObecZoznam) => boolean, tol: number, vysv: (n: number) => string, leg: string, zdroj: string) => {
    const m = kde(f); if (m.length < 50) return;
    odhad(id, B, q, { min: 0, max: 100, v: podiel(m.length), tol, j: '%' }, vysv(m.length), { zdroj, svetla: maska(m), legenda: [leg] });
  };
  const zo = `z ${tis(Z.length)} obcí`;
  podielObci('kde-je-skolka', 'V koľkých percentách slovenských obcí je škôlka?', (o) => !!sk[o.kod]?.typy?.ms, 7, (n) => `Aspoň jednu materskú školu má ${tis(n)} ${zo}.`, 'obce so škôlkou', `Digitálna mapa škôl, ${datum(D('skoly').aktualizovane)}`);
  podielObci('kde-je-bankomat', 'V koľkých percentách obcí si vyberiete peniaze z bankomatu?', (o) => !!os.obce?.[o.kod]?.[osI('bankomaty')], 4, (n) => `Podľa mapy v ${tis(n)} ${zo}. Mapu dopĺňajú dobrovoľníci, niektorý bankomat v nej môže chýbať.`, 'obce s bankomatom', `${OSM}, ${osd}`);
  podielObci('kde-stoji-vlak', 'V koľkých percentách obcí zastavuje vlak?', (o) => (D('vlaky').obce?.[o.kod] ?? []).some((s: any) => s[1] > 0), 5, (n) => `Vlak zastavuje v ${tis(n)} ${zo}.`, 'obce, kde zastavuje vlak', `Železnice SR, poriadok na ${datum(D('vlaky').den)}`);
  podielObci('kde-je-lekaren', 'V koľkých percentách obcí je lekáreň?', (o) => !!sl[o.kod]?.zdravie?.lekarne, 5, (n) => `Lekáreň má ${tis(n)} ${zo}.`, 'obce s lekárňou', `${SU}, ${D('sluzby').roky?.zdravie}`);
  podielObci('kde-je-posta', 'V koľkých percentách obcí je pošta?', (o) => !!sl[o.kod]?.posta, 7, (n) => `Poštu má ${tis(n)} ${zo}.`, 'obce s poštou', `${SU}, ${D('sluzby').roky?.posta}`);
  podielObci('kde-nabijete', 'V koľkých percentách obcí nabijete elektromobil?', (o) => !!os.obce?.[o.kod]?.[osI('nabijacky')], 5, (n) => `Nabíjacia stanica je v ${tis(n)} ${zo}.`, 'obce s nabíjačkou', `${OSM}, ${osd}`);
  const en: Record<string, number> = {}; let bytov = 0;
  for (const o of Z) { const x = S2[o.kod], n = D('byvanie').obce?.[o.kod]?.domov ?? x?.dom?.n; if (!x?.byty?.energia || !n) continue; bytov += x.dom?.n ?? 0; for (const [k, v] of Object.entries<number>(x.byty.energia)) en[k] = (en[k] ?? 0) + (v ?? 0) * (x.dom?.n ?? 0); }
  if (bytov) abc('cim-kurime', B, 'Čím kúri najviac slovenských domácností?', ['plynom', 'drevom a uhlím', 'elektrinou', 'naftou a olejom'], 'Zo sto bytov kúri 66 plynom, 21 pevným palivom (napríklad drevom alebo uhlím) a 4 až 5 elektrinou.', { zdroj: `${SU}, sčítanie 2021, vlastný výpočet`,
    graf: { typ: 'stlpce', nadpis: 'Zo 100 bytov kúri', des: 0, polozky: [{ n: 'plynom', v: 66, ja: true }, { n: 'pevným palivom', v: 21 }, { n: 'elektrinou', v: 4.5 }].map((x) => ({ ...x, v: Math.round(x.v) })) } });
  abc('kolko-izieb', B, 'Koľko obytných miestností má priemerný slovenský byt alebo dom?', ['asi 3', 'asi 2', 'asi 5', 'asi 6'], 'Pri sčítaní v roku 2021 to bolo 3,3 obytnej miestnosti a asi 92 m².', { zdroj: `${SU}, sčítanie 2021, vlastný výpočet` });
  const divadla = Object.fromEntries(Object.entries<any>(D('kultura').obce ?? {}).map(([k, v]) => [k, v.divadlo]));
  naj('divadla', B, 'Ktoré mesto má po Bratislave najviac divadelných scén?', mesta.filter((o) => o.nazov !== 'Bratislava'), (o) => divadla[o.kod], tis, (a, v) => `${a.nazov} ich má ${tis(v)}, Bratislava ${tis(divadla[obec('Bratislava').kod] ?? 0)}. Jedno divadlo môže mať viac scén.`, { zdroj: `${SU}, kultúra ${D('kultura').rok}` });
  const zs = Object.entries<any>(sk).flatMap(([k, v]) => (v.zoznam as [string, string, number][]).filter((s) => s[1] === 'zs' && s[2]).map((s) => [k, s[2]] as const)).filter(([k]) => podla.has(k)).sort((a, b) => b[1] - a[1]);
  const zsN = [...new Map(zs.slice().reverse()).entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  if (zsN.length === 4) abc('najvacsia-skola', B, 'V ktorej obci je základná škola s najväčším počtom žiakov?', zsN.map(([k]) => podla.get(k)!.nazov), `${podla.get(zsN[0][0])!.nazov}: ${tis(zsN[0][1])} žiakov v jednej škole.`,
    { zdroj: `Digitálna mapa škôl, ${datum(D('skoly').aktualizovane)}`, body: zsN.map(([k, v]) => bod(podla.get(k)!, v / zsN[0][1], `${tis(v)} žiakov`)) });
  naj('restauracie', B, 'Ktoré mesto nad 5 000 obyvateľov má na počet ľudí najviac reštaurácií a kaviarní?', mesta.filter((o) => (o.obyvatelia ?? 0) >= 5000), (o) => (1000 * (os.obce?.[o.kod]?.[osI('jedlo')] ?? 0)) / o.obyvatelia!, (v) => `${des(v)} na 1 000`,
    (a, v) => `${a.nazov}: ${des(v)} podniku na tisíc obyvateľov. Mesto žije aj z návštevníkov.`, { por: [0, 1, 2, 4], zdroj: `${OSM}, ${osd}` });
  const byty = D('okresy').byty ?? {}, bCelok = Object.keys(byty).find((n) => !Z.some((o) => o.okres === n)), bR = bCelok ? Object.entries<any>(byty[bCelok]).map(([r, v]) => [r, v[0]] as const).filter((x) => x[1]).sort() : [];
  if (bR.length > 10) {
    const m = bR.slice().sort((a, b) => b[1] - a[1])[0];
    abc('byty-rok', B, `V ktorom roku od roku ${bR[0][0]} sa dokončilo najviac bytov a domov?`, [m[0], '2004', '2009', bR.at(-1)![0]], `V roku ${m[0]} ich pribudlo ${tis(m[1])}, v roku ${bR.at(-1)![0]} len ${tis(bR.at(-1)![1])}.`,
      { zdroj: SU, graf: { typ: 'ciara', nadpis: 'Dokončené byty vrátane rodinných domov', roky: bR.map((x) => x[0]), hodnoty: bR.map((x) => x[1]) } });
  }

  // ---------- Práca a peniaze ----------
  const R = 'Práca a peniaze';
  const mzR = Object.keys(D('okresy').mzda?.Bratislava ?? {}).sort().at(-1)!, mz = Object.fromEntries(Object.entries<any>(D('okresy').mzda ?? {}).map(([n, v]) => [n, v[mzR]]).filter(([n]) => Z.some((o) => o.okres === n)));
  const mzB = Object.fromEntries(Object.entries(mz).filter(([n]) => n !== 'Bratislava')) as Record<string, number>;
  okresne('druhe-mzdy', R, 'Najvyššiu priemernú mzdu má Bratislava. Ktorý okres je druhý?', mzB, (v) => `${tis(v)} €`, (n, v) => `V okrese ${n} je priemerná hrubá mzda ${tis(v)} €, v Bratislave ${tis((mz as any).Bratislava)} €.`, { por: [0, 3, 5, 8], zdroj: `${SU}, podľa miesta práce, ${mzR}` });
  okresne('najnizsie-mzdy', R, 'V ktorom okrese je najnižšia priemerná mzda?', mzB, (v) => `${tis(v)} €`, (n, v) => `V okrese ${n} je to ${tis(v)} € v hrubom.`, { max: false, por: [0, 2, 4, 6], zdroj: `${SU}, podľa miesta práce, ${mzR}` });
  const nz = D('nezamestnanost'), nzD = nz.mesiac ? `${Number(nz.mesiac.slice(5))}/${nz.mesiac.slice(0, 4)}` : '';
  okresne('najnizsia-nezamestnanost', R, 'V ktorom okrese je najnižšia nezamestnanosť?', nz.okresy ?? {}, (v) => `${des(v, 2)} %`, (n, v) => `V okrese ${n} je to ${des(v, 2)} %, na celom Slovensku ${des(nz.sr, 2)} %.`, { max: false, por: [0, 5, 9, 14], zdroj: `ÚPSVaR, ${nzD}` });
  okresne('najvyssia-nezamestnanost', R, 'V ktorom okrese je najvyššia nezamestnanosť?', nz.okresy ?? {}, (v) => `${des(v, 2)} %`, (n, v) => `V okrese ${n} je to ${des(v, 2)} %, na celom Slovensku ${des(nz.sr, 2)} %.`, { zdroj: `ÚPSVaR, ${nzD}` });
  const F = D('firmy'), fR = F.roky?.at(-1), ziv: Record<string, [number, number]> = {};
  for (const o of Z) { const f = F.obce?.[o.kod]?.[fR]; if (f) { const x = (ziv[o.okres] ??= [0, 0]); x[0] += f[2] ?? 0; x[1] += o.obyvatelia ?? 0; } }
  okresne('zivnostnici', R, 'V ktorom okrese je na počet ľudí najviac živnostníkov?', Object.fromEntries(Object.entries(ziv).map(([n, [a, b]]) => [n, (1000 * a) / b])), (v) => `${tis(v)} na 1 000`, (n, v) => `V okrese ${n} ich je ${tis(v)} na tisíc obyvateľov.`, { por: [0, 2, 3, 4], zdroj: `${SU}, ${fR}, vlastný výpočet` });

  // ---------- Samospráva ----------
  const O = 'Samospráva', Zk = 'zákon č. 369/1990 Zb. o obecnom zriadení';
  abc('zastupitelstvo', O, 'Ako často musí zasadať obecné zastupiteľstvo?', ['aspoň raz za tri mesiace', 'každý týždeň', 'aspoň raz za rok', 'len keď to navrhne starosta'], 'Zasadá podľa potreby, najmenej však raz za tri mesiace. Rokovanie je zásadne verejné.', { zdroj: `${Zk}, § 12` });
  abc('kontrolor', O, 'Na koľko rokov volí zastupiteľstvo hlavného kontrolóra obce?', ['na šesť', 'na štyri', 'na dva', 'na desať'], 'Na šesť rokov. Starosta a poslanci majú funkčné obdobie štyri roky.', { zdroj: `${Zk}, § 18a` });
  abc('vzn', O, 'Koľko dní pred rokovaním musí byť vyvesený návrh nariadenia obce?', ['aspoň 15', 'aspoň 3', 'aspoň 60', 'žiadny, zverejní sa až schválený'], 'Najmenej 15 dní, na úradnej tabuli aj na webe. Pripomienku môže poslať ktokoľvek.', { zdroj: `${Zk}, § 6` });
  abc('kto-vyhlasi-mesto', O, 'Kto rozhodne o tom, že sa z obce stane mesto?', ['Národná rada', 'prezident', 'okresný úrad', 'obyvatelia v referende'], 'Obec podá žiadosť, vláda návrh a rozhodne Národná rada. Mesto má mať najmenej 5 000 obyvateľov, výnimka je možná.', { zdroj: `${Zk}, § 22`, svetla: maska(kde((o) => jeMesto(o.kod))), legenda: ['obce so štatútom mesta'] });
  abc('cisla-domov', O, 'Na ktorej strane ulice sú nepárne čísla domov, keď idete od stredu obce?', ['na ľavej', 'na pravej', 'na slnečnej', 'určí si to každá ulica'], 'Nepárne vľavo, párne vpravo. Tabuľku s číslom obstará obec na vlastné náklady.', { zdroj: 'vyhláška č. 31/2003 Z. z.' });
  abc('erb', O, 'Môže si firma dať erb obce na svoj výrobok?', ['len so súhlasom obce', 'áno, je verejný', 'len ak v obci sídli', 'nie, nikdy'], 'Firmy, spolky aj ľudia môžu symboly obce používať len s jej súhlasom.', { zdroj: Zk });
  abc('prechodny-pobyt', O, 'Na ako dlho najviac sa dá ohlásiť prechodný pobyt?', ['na päť rokov', 'na 90 dní', 'na jeden rok', 'natrvalo'], 'Najviac na päť rokov, potom sa dá ohlásiť znova. Dane sa medzi obce delia podľa trvalého pobytu.', { zdroj: 'zákon č. 253/1998 Z. z., § 8' });
  const mena = new Map<string, number>(); const tesne: number[] = [];
  for (const k of kraje()) for (const o of obceKraja(k.slug)) {
    const s = o.volby2026?.starosta ?? [], z = s.find((x) => x.zvoleny);
    if (!z) continue;
    const m = z.meno.split(/[\s,]+/).filter((x) => x && !x.includes('.') && !/^(PhD|MBA|LL|MPH|MPA|DiS|CSc|ArtD|MSc|Ing|Mgr|Bc)$/i.test(x))[0];
    if (m) mena.set(m, (mena.get(m) ?? 0) + 1);
    const h = s.map((x) => x.hlasy).sort((a, b) => b - a);
    if (h.length > 1 && h[0] - h[1] === 1) tesne.push(indexObce(o.kod));
  }
  const mn = [...mena].sort((a, b) => b[1] - a[1]);
  if (mn.length > 6 && mn[0][1] > mn[1][1]) abc('meno-starostu', O, 'Aké je najčastejšie meno starostu alebo primátora?', [0, 1, 2, 4].map((k) => mn[k][0]), `${mn[0][0]}. Vo voľbách 2026 ich bolo zvolených ${mn[0][1]}.`,
    { zdroj: `${SU}, voľby 2026, vlastný výpočet`, graf: { typ: 'stlpce', nadpis: 'Zvolení starostovia podľa mena', des: 0, polozky: mn.slice(0, 5).map(([n, v], i) => ({ n, v, ...(i === 0 ? { ja: true } : {}) })) } });
  if (tesne.length > 4) abc('o-jeden-hlas', O, 'V koľkých obciach rozhodol o starostovi v roku 2026 jediný hlas?', [String(tesne.length), '2', '61', '140'], `V ${tesne.length} obciach. Napríklad v Šumiaci bol pomer 145 : 144.`,
    { zdroj: `${SU}, voľby 2026, vlastný výpočet`, svetla: maska(tesne), legenda: ['rozhodol jeden hlas'] });
  abc('viac-poslancov', O, 'Kto má viac mestských poslancov?', ['Košice', 'Bratislava', 'majú rovnako'], 'Košice majú 51 poslancov, Bratislava 45, hoci má viac než dvakrát toľko obyvateľov.', { zdroj: `${SU}, voľby 2026`, body: [bod(obec('Košice'), 1, '51'), bod(obec('Bratislava'), 45 / 51, '45')] });

  // ---------- Uhádni mesto ----------
  const G = 'Uhádni mesto';
  const uh = (id: string, napoveda: string, n: string, zle: string[], vysv: string, zdroj: string) => {
    const v = [n, ...zle].map(obec); if (v.some((x) => !x)) return;
    abc(`uhadni-${id}`, G, napoveda, v.map((o) => o.nazov), `${vysv} Mesto má ${tis(v[0].obyvatelia!)} obyvateľov.`, { zdroj, body: v.map((o) => bod(o)) });
  };
  uh('kalvaria', 'Nad domami stojí Kalvária a mesto má dva zámky, Starý a Nový.', 'Banská Štiavnica', ['Kremnica', 'Levoča', 'Banská Bystrica'], 'Banská Štiavnica je od roku 1993 v zozname svetového dedičstva UNESCO.', 'Pamiatkový úrad SR');
  uh('bazilika', 'Z nábrežia vidno baziliku v susednom štáte.', 'Štúrovo', ['Komárno', 'Šamorín', 'Kolárovo'], 'Na druhom brehu Dunaja leží Ostrihom, spája ich Most Márie Valérie.', SU);
  uh('mince', 'Mincovňu tu majú od roku 1328 a razí sa v nej dodnes.', 'Kremnica', ['Banská Štiavnica', 'Gelnica', 'Rožňava'], 'Mincovňa v Kremnici funguje takmer sedem storočí.', 'Mincovňa Kremnica');
  uh('mlyn', 'Má zámok aj veterný mlyn holandského typu.', 'Holíč', ['Skalica', 'Senica', 'Malacky'], 'Je to jediný historický veterný mlyn, ktorý sa u nás zachoval na pôvodnom mieste.', 'TASR');
  uh('pevnost', 'Pevnosť stojí na sútoku Váhu a Dunaja.', 'Komárno', ['Štúrovo', 'Sereď', 'Hlohovec'], 'Starú pevnosť v Komárne začali stavať v polovici 16. storočia.', 'slovensko.sk');
  uh('pralesy', 'Z miest má najbližšie k pralesom Polonín.', 'Snina', ['Humenné', 'Medzilaborce', 'Svidník'], 'Bukové pralesy v Národnom parku Poloniny patria do svetového dedičstva UNESCO.', 'UNESCO');
  uh('stur', 'Posledné roky života tu prežil Ľudovít Štúr.', 'Modra', ['Pezinok', 'Skalica', 'Bánovce nad Bebravou'], 'Štúr v Modre zomrel v januári 1856 a je tu aj pochovaný.', 'Slovenské národné múzeum');
  uh('oltar', 'V tunajšom chráme stojí najvyšší gotický drevený oltár na svete.', 'Levoča', ['Bardejov', 'Spišská Nová Ves', 'Kežmarok'], 'Oltár v Levoči pochádza z dielne Majstra Pavla.', 'TASR');
  uh('warhol', 'Je tu múzeum moderného umenia, ktoré nesie meno Andyho Warhola.', 'Medzilaborce', ['Stropkov', 'Svidník', 'Snina'], 'Warholovi rodičia pochádzali z neďalekej Mikovej.', 'slovakia.travel');
  uh('artikularny', 'Drevený kostol v tomto meste je v zozname UNESCO.', 'Kežmarok', ['Levoča', 'Bardejov', 'Stará Ľubovňa'], 'Drevený artikulárny kostol v Kežmarku je v zozname svetového dedičstva od roku 2008.', 'UNESCO');
  uh('bardejov', 'Historické jadro tohto mesta je od roku 2000 v zozname UNESCO.', 'Bardejov', ['Prešov', 'Skalica', 'Trnava'], 'Na námestí stojí gotická bazilika svätého Egídia.', 'UNESCO');
  uh('matica', 'Matica slovenská tu má sídlo, založili ju tu v roku 1863.', 'Martin', ['Liptovský Mikuláš', 'Ružomberok', 'Dolný Kubín'], 'V Martine je aj Národný cintorín.', 'Matica slovenská');
  uh('rimsky-napis', 'Na skale pod hradom je rímsky nápis z roku 179.', 'Trenčín', ['Nitra', 'Bojnice', 'Považská Bystrica'], 'Miesto sa v ňom volá Laugaricio.', 'Mesto Trenčín');
  uh('janosik', 'V roku 1713 tu súdili Juraja Jánošíka.', 'Liptovský Mikuláš', ['Žilina', 'Martin', 'Čadca'], 'Sídlila tu Liptovská stolica.', 'Mesto Liptovský Mikuláš');

  // ---------- Mestá v krajoch: tie isté ukazovatele ako v kvízoch obcí (src/lib/kviz-ukazovatele.ts) ----------
  const TEMA: Record<string, string> = { 'Bývanie': B, 'Odpad': B, 'Služby': B, 'Školy': B, 'Voľby': L, 'Obyvatelia': L, 'História': M, 'Príroda a územie': P, 'Počasie': P, 'Práca a peniaze': R, 'Peniaze samosprávy': R };
  for (const u of ukazovateleObci()) {
    if (!u.naj || u.id === 'nezamestnanost') continue;
    // z každého ukazovateľa najviac štyri kraje, aby sa otázky na seba príliš nepodobali
    for (const k of kraje().slice().sort((a, b) => hash(`${u.id}|${a.slug}`) - hash(`${u.id}|${b.slug}`)).slice(0, 4)) {
      const lud = (o: ObecZoznam) => o.obyvatelia || 1, r = mesta.filter((o) => o.kraj === k.nazov).map((o) => ({ o, v: (u.hodnota(o.kod) ?? NaN) / (u.naObyv ? lud(o) / 1000 : 1) })).filter((x) => isFinite(x.v)).sort((a, b) => b.v - a.v);
      if (r.length < 5 || r[0].v < r[1].v * 1.03) continue; // víťaz musí byť jasný aj medzi mestami, ktoré nie sú v možnostiach
      const h = hash(`${k.slug}|${u.id}`) % 2, q = porovnanie(u, `k-${u.id}-${k.slug.replace('-kraj', '')}`, `Ktoré mesto v ${k.nazov.replace(/[ýy] kraj$/, 'om kraji')}`, [[r[0], r[1 + h], r[2 + h], r.at(-1)!].map((x) => x.o), [r[0], r[2], r[3], r[4]].map((x) => x.o)].filter((x) => new Set(x).size === 4));
      if (q) ot.push({ ...q, tema: TEMA[u.tema] ?? M });
    }
  }

  return (cache = ot);
}
