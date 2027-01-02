// Témy príspevkov Doplatky liekov. Všetky čísla sa počítajú z dát webu, nič sa nepíše ručne (okrem nárokov zo zákona).
// Pravidlá: nikdy nemenovať liek ani výrobcu, nič neodporúčať a neradiť pri liečbe (zákon č. 147/2001 Z. z., § 8
// zakazuje verejnosti reklamu liekov na predpis a hradených liekov); vždy uviesť zdroj a dátum platnosti.
const cis = (v, d = 0) => v.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });
const eur = (v) => `${cis(v, 2)} €`, eur0 = (v) => `${cis(v, Number.isInteger(v) ? 0 : 2)} €`;
const datum = (iso) => iso.split('-').reverse().map(Number).join('. ');
const TAGY = '#slovensko #doplatkyliekov #zdravie';

import { obr, body, popisy, velke, veta } from './grafika.mjs';

const STRED = (h) => `<div style="position:static;text-align:center;line-height:1.2">${h}</div>`;
// Posuny popisov od bodov v scéne j-kup-2
const POSUN = { Piešťany: [-60, 190], 'Trenčianske Teplice': [-40, -160], Bojnice: [30, 230], Dudince: [60, 200], 'Bardejovské Kúpele': [20, -90], Štós: [110, 180], Číž: [70, 160], Smrdáky: [0, -110], 'Vyšné Ružbachy': [-60, -170], 'Rajecké Teplice': [-70, -205] };
const TMA = '<div class="tmd" style="height:auto;top:930px;background:linear-gradient(#03050900,#030509d9 130px,#030509f5)"></div>';
export const TEMY = {
  // Na pripnutie: platí dlhodobo, preto sa počet balení zaokrúhľuje nadol. Tvrdenia podľa stránok O nás a Ako počítame.
  'kto-sme': (D) => {
    const n = Math.floor(D.balenia / 500) * 500;
    return {
      snimky: [
        { typ: 'cObal', nadpis: 'Kto sme<br>a odkiaľ máme údaje', cislo: `${cis(n)}+`, velkost: 262, otazka: 'balení liekov a doplatok ku každému z nich', zdroj: `Zdroj: MZ SR, zoznam od ${D.zoznamDen}` },
        { typ: 'aRebricek', bezPoradia: true, nadpis: 'Odkiaľ sú naše údaje', riadky: [['Ministerstvo zdravotníctva', 'ceny a doplatky, každý mesiac', ''], ['ŠÚKL', 'výpadky a stiahnuté lieky', ''], ['Samosprávne kraje', 'lekárne a ambulancie', ''], ['Úrad pre dohľad (ÚDZS)', 'čakanie na operácie', ''], ['Zákon č. 363/2011', 'ochranný limit a vrátenie peňazí', '']], zdroj: 'Podrobne: stránka Ako počítame' },
        { typ: 'cOnas', nadpis: 'Čo je dobré vedieť', riadky: [['Lieky nepredávame', 'Nepatríme lekárni, výrobcovi ani poisťovni.'], ['Pri liečbe neradíme', 'O zmene lieku sa poraď s lekárom alebo lekárnikom.'], ['Našiel si chybu?', 'Napíš na kontakt@doplatkyliekov.sk']], zdroj: 'IT Future s. r. o., IČO 52966593' },
      ],
      kontrola: n >= 4000,
      text: `Kto sme a odkiaľ máme údaje?\n\nDoplatky liekov je web, na ktorom zistíš, koľko doplatíš v lekárni za lieky na recept. Úradné tabuľky prekladáme do zrozumiteľnej podoby.\n\nÚdaje berieme z úradných zdrojov:\n• Ministerstvo zdravotníctva SR: ceny a doplatky\n• Štátny ústav pre kontrolu liečiv: výpadky a stiahnuté lieky\n• samosprávne kraje: lekárne a ambulancie\n• Úrad pre dohľad nad zdravotnou starostlivosťou: čakanie na operácie\n\nDoplatok v zozname je najvyšší možný, lekáreň ho môže znížiť.\n\nLieky nepredávame a nepatríme žiadnej lekárni, výrobcovi ani poisťovni. Pri liečbe neradíme, to je vec lekára a lekárnika. Web prevádzkuje spoločnosť IT Future s. r. o.\n\nNašiel si chybu? Napíš nám správu alebo e-mail, adresa je na poslednom obrázku.`,
      tagy: `${TAGY} #lekaren`,
      popisy: [`Kto sme a odkiaľ máme údaje. Na webe je viac ako ${cis(n)} balení liekov s doplatkom.`, 'Zdroje: Ministerstvo zdravotníctva SR, ŠÚKL, samosprávne kraje, Úrad pre dohľad nad zdravotnou starostlivosťou a zákon č. 363/2011.', 'Lieky nepredávame, pri liečbe neradíme, chyby nám napíš na kontakt@doplatkyliekov.sk.'],
    };
  },
  'novy-rok': (D) => {
    const n = D.novyRok, z = `Zdroj: MZ SR, zoznam od 1. 1. ${n.rok}`;
    return {
      snimky: [
        { typ: 'cObal', nadpis: `Čo sa mení od 1. januára ${n.rok} pri doplatkoch za lieky`, cislo: cis(n.up + n.down), velkost: 420, otazka: 'balení liekov má od nového roka iný doplatok.', zdroj: z },
        { typ: 'cRebricek', bezPoradia: true, nadpis: 'Zdraženie je častejšie ako zlacnenie', velkostNadpisu: 64, cislo: `${n.up} : ${n.down}`, velkost: 210, riadky: [['Doplatok stúpne', n.up], ['Doplatok klesne', n.down], ['Pribudne v zozname', n.new], ['Vypadne zo zoznamu', n.gone]].map(([a, b]) => [a, String(b)]), zdroj: z },
        { typ: 'cZaver', nadpis: 'Nová hranica pre nulový limit', cislo: eur0(D.limitDochodok), velkost: 270, text: `mesačný dôchodok. Príjem spolu môže byť najviac ${eur0(D.limitPrijem)} za štvrťrok.`, zdroj: 'Zdroj: zákon č. 363/2011, § 87a; ŠÚ SR' },
      ],
      kontrola: n.rok === 2027 && n.up > n.down,
      text: `Od 1. januára ${n.rok} platí nový zoznam hradených liekov.\n\n• Doplatok stúpne pri ${n.up} baleniach\n• Doplatok klesne pri ${n.down} baleniach\n• Do zoznamu pribudne ${n.new} balení\n• Zo zoznamu vypadne ${n.gone} balení\n\nMení sa aj hranica, do ktorej majú dôchodcovia a ľudia s preukazom ŤZP nulový limit na doplatky: dôchodok do ${eur0(D.limitDochodok)} mesačne a celkový príjem do ${eur0(D.limitPrijem)} za štvrťrok.\n\nČi sa zmena týka aj teba, zistíš vo vyhľadávači na webe.\n\nZdroj: Ministerstvo zdravotníctva SR`,
      tagy: `${TAGY} #novyrok #lekaren`,
      popisy: [`Od 1. januára ${n.rok} má iný doplatok ${n.up + n.down} balení liekov.`, `Doplatok stúpne pri ${n.up} a klesne pri ${n.down} baleniach, pribudne ${n.new}, vypadne ${n.gone}.`, `Hranica dôchodku pre nulový limit je ${eur0(D.limitDochodok)} mesačne.`],
    };
  },
  'rovnaka-latka': (D) => {
    const [mesiac, min, pri] = D.kosik, z = `Zdroj: MZ SR, zoznam od ${D.zoznamDen}`, a = [1, 5, 10].map(D.rozdielAspon), N = [D.skupin, ...a];
    const [m, q] = [min, pri].map((x) => Number(x.replace(',', '.'))), b2 = body('j4-lat-2'), b3 = body('j4-lat-3'), F = ['#8fd8ff', '#7dffc0', '#ffd27a', '#ff9a8c'];
    return {
      // Scény j4-lat-2 a j4-lat-3 majú presný počet mincí a škatuliek, pri nových číslach ich treba vykresliť znova.
      kontrola: mesiac === D.zoznamIso.slice(0, 7) && Math.round(m) === 49 && Math.round(q) === 112 && N.map((x) => Math.round(x / 10)).join() === '81,48,24,17',
      snimky: [
        { typ: 'g', obr: obr('j4-lat-1'), nadpis: 'Rovnaká látka,<br>iný doplatok', velkost: 92, html: `<div class="tmd" style="height:400px"></div>${veta('Účinná látka, sila aj veľkosť balenia sú rovnaké. Doplatok môže byť iný.', 1085)}`, zdroj: z },
        { typ: 'g', obr: obr('j4-lat-2'), nadpis: '42 bežných liekov,<br>z každého jedno balenie', velkost: 70, html: `<div class="tmd" style="height:470px"></div>${[[min, 'pri najnižšom doplatku', F[1], 0], [pri, 'pri priemernom doplatku', F[2], 1]].map(([v, t, f, i]) => `<div style="left:${Math.round(b2[`d${i}`][0]) - 220}px;top:1012px;width:440px;text-align:center;font-size:34px;font-weight:700"><span style="position:static;display:block;font:700 92px/1.15 JB;letter-spacing:-.06em;color:${f}">${v}<span style="position:static;display:inline-block;width:.16em"></span>€</span>${t}</div>`).join('')}<div style="left:72px;top:1186px;width:936px;text-align:center;font-size:32px;color:#cfe3e6">1 minca = 1 € (zaokrúhlené)</div>`, zdroj: z },
        { typ: 'g', obr: obr('j4-lat-3'), nadpis: 'Ako veľmi sa<br>doplatky líšia', velkost: 84, p: [...N.map((v, i) => [STRED(`<b>${cis(v)}</b>`), b3[`h${i}`][0], b3[`h${i}`][1] - [50, 50, 245, 225][i], 52, F[i], 1]), ...['s výberom', 'aspoň 1 €', 'aspoň 5 €', 'aspoň 10 €'].map((t, i) => [`<b>${t}</b>`, b3[`d${i}`][0], b3[`d${i}`][1] + 55, 29, F[i], 1])], html: `<div class="tmd" style="height:360px"></div>${veta(`Z ${cis(D.skupin)} skupín rovnakých liekov je v ${a[1]} rozdiel medzi najnižším a najvyšším doplatkom aspoň 5 €.`, 1055)}`, zdroj: z },
      ],
      text: `Lieky s rovnakou látkou, silou aj veľkosťou balenia môžu mať rozdielny doplatok.\n\nZobrali sme 42 bežných liekov, z každého jedno balenie. Pri najnižších doplatkoch vyjdú spolu na ${min} €, pri priemerných na ${pri} €. Rozdiel je ${eur(q - m)}.\n\nV zozname ministerstva od ${D.zoznamDen} je ${cis(D.skupin)} skupín, v ktorých je z čoho vyberať. V ${a[1]} z nich je rozdiel medzi najnižším a najvyšším doplatkom aspoň 5 €.\n\nČi je zámena vhodná pre teba, povie lekár alebo lekárnik.\n\nZdroj: Ministerstvo zdravotníctva SR, výpočet doplatkyliekov.sk. Ide o najvyššie možné doplatky, lekáreň ich môže znížiť.`,
      tagy: `${TAGY} #lekaren #peniaze`,
      popisy: ['Lekárnik za pultom s dvoma rovnakými baleniami lieku, pri jednom je jedna minca, pri druhom šesť.', `Regál so 42 liekmi a dve kôpky mincí: ${min} € pri najnižšom a ${pri} € pri priemernom doplatku.`, `Štyri veže zo škatuliek: skupín s výberom je ${D.skupin}, rozdiel aspoň 1 € je v ${a[0]}, aspoň 5 € v ${a[1]}, aspoň 10 € v ${a[2]}.`],
    };
  },
  'najdalej-do-lekarne': (D) => {
    const t = [...D.obce].sort((a, b) => b.km - a.km).slice(0, 5), f = (o) => `${cis(o.km, 1)} km`, daleko = D.obce.filter((o) => o.km > 5), z = `Zdroj: e-VÚC, ${D.lekarneDen}`;
    const posun = [[-330, 330], [-330, 90], [-250, -60], [120, 330], [180, 40]];
    const b = body('d28-2');
    return {
      snimky: [
        { typ: 'g', obr: obr('d28-1'), nadpis: 'Kde to majú najďalej<br>do lekárne?', html: veta(`Mapa ukazuje, ako ďaleko je z každého miesta najbližšia z ${cis(D.lekarni)} lekární a pobočiek.`, 960), legendaTop: 1150, legenda: [['blízko', '#1fd894'], ['5 km', '#e8c02e'], ['8 km', '#ff8a1f'], ['ďaleko', '#ff3b2f']], zdroj: `${z}<br>Terén: Copernicus` },
        { typ: 'g', obr: obr('d28-2'), nadpis: 'Najďalej je to na východe', ...popisy(t.map((o, i) => [`${o.n} <b>${f(o)}</b>`, b[o.n], ...posun[i]])), zdroj: 'e-VÚC, vzdušná vzdialenosť, výpočet webu<br>Terén: Copernicus' },
        { typ: 'g', obr: obr('d28-3'), nadpis: 'Každý bod je obec,<br>z ktorej je to viac ako 5 km', velkost: 64, html: velke(cis(daleko.length), 'obcí má lekáreň ďalej ako 5 km vzdušnou čiarou. Aj tá tvoja?', { f: '#ffb547' }), zdroj: `${z}<br>Terén: Copernicus` },
      ],
      kontrola: t.every((o) => ['Prešovský kraj', 'Košický kraj'].includes(o.kraj)),
      text: `Na Slovensku je ${cis(D.lekarni)} lekární a ich pobočiek. Kde to k nim majú najďalej?\n\nVzdušná vzdialenosť od stredu obce k najbližšej lekárni:\n${t.map((o, i) => `${i + 1}. ${o.n} (okres ${o.okr}): ${f(o)}`).join('\n')}\n\nViac ako 5 km to má ${cis(daleko.length)} obcí. Po ceste je to ešte viac. Ako ďaleko to máš ty?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.lekarneDen}, výpočet doplatkyliekov.sk`,
      tagy: `${TAGY} #lekaren #vychod`,
      popisy: ['Mapa Slovenska podľa vzdialenosti obcí od najbližšej lekárne.', `Najďalej do lekárne: ${t.map((o) => `${o.n} ${f(o)}`).join(', ')}.`, `${cis(daleko.length)} obcí má lekáreň ďalej ako 5 km.`],
    };
  },
  'ochranny-limit': (D) => {
    const z = 'Zdroj: zákon č. 363/2011, § 87a, rok 2027', m = eur0(D.limitDochodok), q = eur0(D.limitPrijem);
    return {
      snimky: [
        { typ: 'aObal', nadpis: 'Komu poisťovňa vracia doplatky?', karty: [['Deti do 6 rokov', 'limit za štvrťrok', '0 €'], ['Ľudia s ŤZP', 'a invalidní dôchodcovia'], ['Dôchodcovia', 'starobní a predčasní']], zdroj: z },
        { typ: 'aRebricek', bezPoradia: true, nadpis: 'Limit na doplatky za štvrťrok', riadky: [['Deti do 6 rokov', 'bez ohľadu na príjem', '0 €'], ['ŤZP a invalidní', 'nižší dôchodok aj príjem', '0 €'], ['Dôchodcovia', 'nižší dôchodok aj príjem', '0 €'], ['ŤZP a invalidní', 'vyšší dôchodok alebo príjem', '12 €'], ['Dôchodcovia', 'vyšší dôchodok alebo príjem', '30 €']], zdroj: z },
        { typ: 'aZaver', nadpis: 'Hranice pre 0 € v roku 2027', karty: [[m, 'dôchodok za mesiac'], [q, 'všetky príjmy za štvrťrok']], zdroj: z },
      ],
      text: `Vieš, že časť doplatkov za lieky ti môže poisťovňa vrátiť, a to bez žiadosti?\n\nLimit za štvrťrok 2027:\n• deti do 6 rokov: 0 €\n• ľudia s preukazom ŤZP a invalidní dôchodcovia: 0 € alebo 12 €\n• starobní a predčasní dôchodcovia: 0 € alebo 30 €\n\nNulový limit platí pri dôchodku do ${m} mesačne a celkovom príjme do ${q} za štvrťrok.\n\nPočíta sa len doplatok za najlacnejší náhradný liek. Sumu nad limit vráti poisťovňa do 90 dní po skončení štvrťroka.\n\nPošli to rodičom alebo starým rodičom.\n\nZdroj: zákon č. 363/2011 Z. z., § 87a`,
      tagy: `${TAGY} #dochodca #peniaze`,
      popisy: ['Poisťovňa vracia doplatky deťom do 6 rokov, ľuďom s ŤZP a dôchodcom.', 'Limity za štvrťrok sú 0 €, 12 € a 30 €.', `Hranice pre nulový limit: dôchodok ${m} mesačne, príjem ${q} za štvrťrok.`],
    };
  },
  'prehliadky-zadarmo': () => {
    const z = 'Zdroj: zákon č. 577/2004, § 2; VšZP';
    const b = body('d30-2'), d = body('d30-3');
    return {
      snimky: [
        { typ: 'g', obr: obr('d30-1'), nadpis: 'Preventívne prehliadky<br>platí poisťovňa', html: veta('Kedy bola tvoja posledná? Platí to u lekára so zmluvou s tvojou poisťovňou.', 1110), zdroj: z },
        { typ: 'g', obr: obr('d30-2'), nadpis: 'Nárok máš ako dospelý', velkost: 70, p: [['Zubár', 'raz za rok'], ['Gynekológ', 'raz za rok'], ['Všeobecný lekár', 'raz za 2 roky'], ['Mamografia od 45 r.', 'raz za 2 roky']].map(([a, c], i) => [`<div style="position:static;text-align:center;line-height:1.2">${a}<br><span style="position:static;color:#2dffa6">${c}</span></div>`, b[`z${i}`][0], b[`z${i}`][1] + 62, 38]), zdroj: z },
        { typ: 'g', obr: obr('d30-3'), nadpis: 'Po päťdesiatke<br>pribudnú ďalšie', p: [['Test na skryté<br>krvácanie', 'raz za 2 roky'], ['Kolonoskopia<br>nad 50 rokov', 'raz za 10 rokov'], ['Urológ<br>pre mužov', 'raz za 3 roky']].map(([a, c], i) => [`<div style="position:static;text-align:center;line-height:1.2">${a}<br><span style="position:static;color:#2dffa6">${c}</span></div>`, d[`z${i + 4}`][0], d[`z${i + 4}`][1] + 110, 38]), zdroj: z },
      ],
      text: 'Na ktoré preventívne prehliadky máš nárok zadarmo?\n\n• Zubár: raz za rok\n• Gynekológ: raz za rok\n• Všeobecný lekár: raz za 2 roky\n• Mamografia, ženy 45 – 74 rokov: raz za 2 roky\n• Test na skryté krvácanie, 50 – 75 rokov: raz za 2 roky\n• Kolonoskopia, nad 50 rokov: raz za 10 rokov\n• Urológ, muži nad 50 rokov: raz za 3 roky\n\nPlatí to u lekára, ktorý má zmluvu s tvojou poisťovňou. Ak máš ťažkosti, na prehliadku nečakaj.\n\nZdroj: zákon č. 577/2004 Z. z., § 2, a VšZP, overené 25. 12. 2026',
      tagy: `${TAGY} #prevencia #zubar`,
      popisy: ['Preventívne prehliadky platí poisťovňa.', 'Zubár a gynekológ raz za rok, všeobecný lekár a mamografia raz za 2 roky.', 'Po päťdesiatke test na skryté krvácanie, kolonoskopia a u mužov urológ.'],
    };
  },
  'bez-doplatku': (D) => {
    const z = `Zdroj: MZ SR, zoznam od ${D.zoznamDen}`, podiel = Math.round((100 * D.bezDoplatku) / D.balenia);
    return {
      snimky: [
        { typ: 'aObal', nadpis: 'Koľko liekov je bez doplatku?', karty: [['Bez doplatku', `z ${cis(D.balenia)} balení v zozname`, cis(D.bezDoplatku)], ['S doplatkom', cis(D.balenia - D.bezDoplatku) + ' balení'], ['Zoznam ministerstva', 'hradené lieky']], zdroj: z },
        { typ: 'aZaver', nadpis: 'Bez doplatku a s doplatkom', karty: [[`${podiel} %`, 'balení bez doplatku'], [`${100 - podiel} %`, 'balení s doplatkom']], zdroj: z },
        { typ: 'aZaver', nadpis: 'Priemerný doplatok za balenie rastie', karty: [[eur(D.priemer2025), 'január 2025'], [eur(D.priemer), `zoznam od ${D.zoznamDen}`]], zdroj: 'Zdroj: MZ SR, jednoduchý priemer balení' },
      ],
      kontrola: D.priemer > D.priemer2025,
      text: `V zozname hradených liekov je ${cis(D.balenia)} balení. Bez doplatku je ich ${cis(D.bezDoplatku)}, teda ${podiel} %.\n\nPriemerný doplatok za balenie bol v januári 2025 ${eur(D.priemer2025)}, v zozname od ${D.zoznamDen} je to ${eur(D.priemer)}. Priemer zvyšujú aj veľmi drahé lieky, ktoré užíva málo ľudí.\n\nKoľko doplácaš mesačne ty?\n\nZdroj: Ministerstvo zdravotníctva SR, výpočet doplatkyliekov.sk`,
      tagy: `${TAGY} #lekaren #peniaze`,
      popisy: [`Bez doplatku je ${cis(D.bezDoplatku)} z ${cis(D.balenia)} balení.`, `${podiel} % balení je bez doplatku.`, `Priemerný doplatok bol ${eur(D.priemer2025)} v januári 2025 a teraz je ${eur(D.priemer)}.`],
    };
  },
  pohotovosti: (D) => {
    const p = D.pohotovosti, spolu = p.dospeli + p.deti + p.zuby, z = `Zdroj: e-VÚC, ${D.pohotovostiDen}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('d27-1'), nadpis: 'Ochorieš cez sviatky?<br>Toto sú všetky pohotovosti', html: `<div style="left:72px;top:950px;font:700 150px JB;letter-spacing:-9px">${cis(spolu)}</div><div style="left:372px;top:986px;font-size:42px;line-height:1.15;font-weight:700">ambulantných pohotovostí<br>na celom Slovensku</div>`, legendaTop: 1138, legenda: [['pre dospelých', '#ffffff'], ['pre deti', '#ffb02e'], ['zubné', '#a08cff']], zdroj: `${z}<br>Terén: Copernicus` },
        { typ: 'g', nadpis: 'Kde ktorú nájdeš', velkost: 66, pod: [['a', 240], ['b', 575], ['c', 910]].map(([x, y]) => [obr(`d27-2${x}`), 330, y, 750]), html: [[p.dospeli, 'pre dospelých', '#fff'], [p.deti, 'pre deti<br>a dorast', '#ffb02e'], [p.zuby, 'zubné', '#b3a2ff']].map(([n, t, c], i) => `<div style="left:72px;top:${330 + i * 330}px;color:${c}"><b style="font:700 130px/1 JB;letter-spacing:-8px">${n}</b><div style="font-size:40px;line-height:1.1;font-weight:700">${t}</div></div>`).join(''), zdroj: `${z}<br>Terén: Copernicus` },
        { typ: 'g', obr: obr('d27-3'), nadpis: 'Keď ide o život,<br>volaj hneď', html: `<div style="left:72px;top:930px;font:700 230px/1 JB;letter-spacing:-14px;color:#fff;text-shadow:0 0 60px #2f7bff">155</div><div style="left:540px;top:985px;font-size:40px;line-height:1.2;font-weight:700;width:480px">alebo 112. Pohotovosť je na problémy, ktoré nepočkajú do rána, ale život neohrozujú.</div>`, zdroj: z },
      ],
      kontrola: p.dospeli > p.deti && p.zuby > 0,
      text: `Kam ísť, keď ochorieš cez sviatky alebo večer?\n\nNa Slovensku je ${cis(spolu)} ambulantných pohotovostí:\n• pre dospelých: ${cis(p.dospeli)}\n• pre deti a dorast: ${cis(p.deti)}\n• zubné: ${cis(p.zuby)}\n\nOrdinačné hodiny sa líšia, preto si ich pred cestou over. Keď ide o život, volaj hneď 155 alebo 112.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.pohotovostiDen}`,
      tagy: `${TAGY} #pohotovost #sviatky`,
      popisy: [`3D mapa Slovenska s bodmi všetkých ${cis(spolu)} ambulantných pohotovostí.`, `Tri mapy Slovenska s pohotovosťami: pre dospelých ${p.dospeli}, pre deti ${p.deti}, zubných ${p.zuby}.`, 'Sanitka. Keď ide o život, volaj 155 alebo 112.'],
    };
  },
  'cakanie-na-operacie': (D) => {
    const c = D.cakanie, z = `Zdroj: ÚDZS, stav k ${c.k}`, N = { 'extrakcia a implantácia šošovky': 'Operácia sivého zákalu', 'totálna endoprotéza kolenného kĺbu': 'Umelý kolenný kĺb', 'terapeutické podanie látok do oka': 'Podanie lieku do oka', 'totálna endoprotéza bedrového kĺbu': 'Umelý bedrový kĺb', 'operácia hernie': 'Operácia prietrže' };
    const t = c.sluzby.slice(0, 5);
    const b = body('d29-2');
    return {
      snimky: [
        { typ: 'g', obr: obr('d29-1'), nadpis: 'Toľko ľudí čaká na plánovaný zákrok v nemocnici', velkost: 62, html: velke(cis(c.pacienti), `Priemerne čakajú ${c.priemer} dní.<br><span style="color:#9fd8c0">1 figúrka = 100 ľudí</span>`), zdroj: z },
        { typ: 'g', obr: obr('d29-2'), nadpis: 'Na čo čakajú', ...popisy([[0, b.oko2, -250, 130], [2, b.oko, 290, 130], [3, b.bedro, 230, -40], [4, b.prietrz, -270, -60], [1, b.koleno, -240, 60]].map(([i, bod, dx, dy]) => [`${N[t[i][0]].replace(/ (?=do oka|kĺb|zákalu|prietrže)/, '<br>')}<br><b>${cis(t[i][1])}</b>`, bod, dx, dy, 34, '#ffc04d'])), zdroj: `${z}, počet návrhov` },
        { typ: 'g', obr: obr('d29-3'), nadpis: `Zo 100 návrhov je<br>${c.nad_lehotu_pct} po lehote`, html: velke(`${c.deti} dní`, 'čakajú v priemere deti. Termín povie nemocnica alebo poisťovňa.', { v: 130, y: 1050 }), zdroj: z },
      ],
      kontrola: t.every(([a]) => N[a]),
      text: `Na plánovaný zákrok v nemocnici čaká ${cis(c.pacienti)} ľudí, v priemere ${c.priemer} dní.\n\nNajviac návrhov je na tieto zákroky:\n${t.map(([a, n], i) => `${i + 1}. ${N[a]}: ${cis(n)}`).join('\n')}\n\nPo lehote je ${c.nad_lehotu_pct} % návrhov. Čakáš aj ty? Termín a poradie ti povie nemocnica alebo tvoja poisťovňa.\n\nZdroj: Úrad pre dohľad nad zdravotnou starostlivosťou, stav k ${c.k}`,
      tagy: `${TAGY} #nemocnica #operacia`,
      popisy: [`Na plánovaný zákrok čaká ${cis(c.pacienti)} ľudí.`, `Najviac návrhov: ${t.map(([a, n]) => `${N[a]} ${cis(n)}`).join(', ')}.`, `Po lehote je ${c.nad_lehotu_pct} % návrhov.`],
    };
  },
  'nove-ambulancie': (D) => {
    const n = D.nove, t = n.odbory.slice(0, 5), z = `Zdroj: e-VÚC, ${n.od} – ${n.do}`;
    const b = body('d31-2');
    return {
      snimky: [
        { typ: 'g', obr: obr('d31-1'), nadpis: 'Toľko nových ambulancií pribudlo za mesiac', velkost: 66, html: velke(cis(n.pocet), 'nových záznamov v registroch. Každý krížik je jedna ambulancia.'), zdroj: `${z}<br>Terén: Copernicus` },
        { typ: 'g', obr: obr('d31-2'), nadpis: 'Ktorých odborov<br>pribudlo najviac', p: t.flatMap(([a, x], i) => [[`<b>${x}</b>`, b[`t${i}`][0], b[`t${i}`][1] - 46, 58], [a[0].toUpperCase() + a.slice(1).replace(' ', '<br>'), b[`d${i}`][0], b[`d${i}`][1] + 50, 29]]), zdroj: z },
        { typ: 'g', obr: obr('d31-3'), nadpis: 'Hľadáš lekára?<br>Najprv zavolaj', html: veta('Register neuvádza, či ambulancia prijíma nových pacientov. Over si to telefonicky.', 1090), zdroj: z },
      ],
      kontrola: t.length === 5 && t.every(([a]) => a.length <= 34),
      text: `Od ${n.od} do ${n.do} pribudlo v registroch krajov ${cis(n.pocet)} nových ambulancií.\n\nNajviac v odboroch:\n${t.map(([a, x], i) => `${i + 1}. ${a[0].toUpperCase() + a.slice(1)}: ${x}`).join('\n')}\n\nPribúdajú aj ambulancie, ktoré sa len presťahovali alebo zmenili prevádzkovateľa. Či prijímajú nových pacientov, register neuvádza, over si to telefonicky.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC)`,
      tagy: `${TAGY} #lekar #ambulancia`,
      popisy: [`Za mesiac pribudlo ${cis(n.pocet)} nových ambulancií.`, `Najviac: ${t.map(([a, x]) => `${a} ${x}`).join(', ')}.`, 'Či ambulancia prijíma pacientov, treba overiť telefonicky.'],
    };
  },

  // Január 2027, grafické príspevky (scény grafika/sceny/januar-1.py)
  'novy-zoznam': (D) => {
    const n = D.novyRok, b = body('j-zoz-1'), c = body('j-zoz-2'), z = `Zdroj: MZ SR, zoznam od 1. 1. ${n.rok}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j-zoz-1'), hore: 330, nadpis: 'Od dnes platí nový zoznam.<br>Ako sa zmenili doplatky?', velkost: 64, p: [[STRED(`Stúpol<br><b>${n.up}</b>`), b.doluU[0], b.doluU[1] - 330 + 85, 46, '#ff9a8c'], [STRED(`Klesol<br><b>${n.down}</b>`), b.doluD[0], b.doluD[1] - 330 + 85, 46, '#7dffc0']], html: veta('Jedna škatuľka je jedno balenie lieku.', 1190), zdroj: z },
        { typ: 'g', obr: obr('j-zoz-2'), nadpis: 'Čo pribudlo a čo vypadlo?', velkost: 66, p: [[`Nové balenia <b>${n.new}</b>`, c.new[0], c.new[1] - 72, 44, '#7dffc0'], [`Už nie sú v zozname <b>${n.gone}</b>`, c.gone[0], c.gone[1] + 85, 44, '#ffb09c']], html: veta('Svoj liek si over vo vyhľadávači na webe.', 1170), zdroj: z },
      ],
      kontrola: n.rok === 2027 && n.up === 68 && n.down === 38 && n.new === 25 && n.gone === 26, // počet škatuliek v scéne
      text: `Od dnes platí nový zoznam hradených liekov.\n\n• Doplatok stúpol pri ${n.up} baleniach\n• Doplatok klesol pri ${n.down} baleniach\n• Pribudlo ${n.new} balení\n• Vypadlo ${n.gone} balení\n\nVäčšina zo ${cis(D.balenia)} balení má doplatok rovnaký ako v decembri. Ten svoj si over vo vyhľadávači skôr, ako pôjdeš do lekárne.\n\nZdroj: Ministerstvo zdravotníctva SR, zoznamy od 1. 12. 2026 a 1. 1. ${n.rok}, vlastný výpočet`,
      tagy: `${TAGY} #novyrok #lekaren`,
      popisy: [`Od 1. januára ${n.rok} doplatok stúpol pri ${n.up} baleniach a klesol pri ${n.down}.`, `V zozname pribudlo ${n.new} balení a vypadlo ${n.gone}.`],
    };
  },
  'pohotovost-lekarni': (D) => {
    const z = 'Zdroj: vyhláška č. 129/2012 Z. z.';
    return {
      snimky: [
        { typ: 'g', obr: obr('j-lek-1'), hore: 430, nadpis: 'Lekáreň v noci alebo<br>cez sviatok: ako ju nájsť', velkost: 66, html: `<div class="tmd" style="height:470px"></div><div style="left:72px;top:1010px;width:936px;font-size:40px;line-height:1.3;font-weight:700"><span style="position:static;color:#7dffc0">1.</span> Pozri si rozpis na stránke svojho kraja.<br><span style="position:static;color:#7dffc0">2.</span> Alebo príď k najbližšej lekárni. Pri vchode má byť napísané, ktorá má pohotovosť.</div>`, zdroj: z },
        { typ: 'g', obr: obr('j-lek-2'), nadpis: 'Je zavreté, ale svieti?<br>Hľadaj zvonček', velkost: 68, html: `<div class="tmd" style="height:420px"></div>${veta('Počas pohotovosti môže lekáreň vydávať lieky len cez okienko so zvončekom.', 1130)}`, zdroj: z },
      ],
      text: 'Potrebuješ lekáreň v noci, cez víkend alebo cez sviatok?\n\n1. Rozpis lekárenskej pohotovosti zverejňujú samosprávne kraje na svojich stránkach alebo na portáli e-VÚC.\n2. Pri vchode do lekárne má byť informácia o najbližšej lekárni, ktorá má pohotovosť.\n3. Dvere môžu byť zavreté. Počas pohotovosti môže lekáreň vydávať lieky len cez okienko so zvončekom.\n\nPred cestou radšej zavolaj. Ulož si to, môže sa zísť.\n\nZdroj: vyhláška č. 129/2012 Z. z., § 32 a 35, portál e-VÚC',
      tagy: `${TAGY} #lekaren #pohotovost`,
      popisy: ['Rodina v noci pred lekárňou s okienkom. Rozpis pohotovosti je na stránke kraja a informácia má byť aj pri vchode.', 'Počas pohotovosti môže lekáreň vydávať lieky len cez okienko so zvončekom.'],
    };
  },
  kupele: (D) => {
    const K = D.kupele, b = body('j-kup-2'), z = `Zdroj: MZ SR, zoznam k ${K.den}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j-kup-1'), hore: 270, nadpis: 'Kto má nárok<br>na kúpele cez poisťovňu?', velkost: 66, html: `<div class="tmd" style="height:470px"></div><div style="left:72px;top:1005px;width:936px;font-size:39px;line-height:1.28;font-weight:700">Pobyt navrhuje lekár a schvaľuje poisťovňa.<br><span style="position:static;color:#7dffc0">Skupina A:</span> hradí liečbu, ubytovanie aj stravu.<br><span style="position:static;color:#ffc04d">Skupina B:</span> hradí len liečbu.</div>`, zdroj: 'Zdroj: VšZP, zákon č. 577/2004' },
        { typ: 'g', obr: obr('j-kup-2'), nadpis: `Kúpele a liečebne<br>nájdeš na ${K.miesta.length} miestach`, velkost: 68, ...popisy(['Piešťany', 'Trenčianske Teplice', 'Bojnice', 'Dudince', 'Bardejovské Kúpele', 'Štós', 'Číž', 'Smrdáky', 'Vyšné Ružbachy', 'Rajecké Teplice'].map((n) => [n, b[n], ...POSUN[n], 29, '#9fefff'])), legendaTop: 1100, legenda: [[`${K.zariadeni} zariadení s povolením ministerstva`, '#35d6ff']], zdroj: `${z}<br>Terén: Copernicus` },
      ],
      kontrola: K.miesta.length === 26 && K.miesta.every((m) => b[m]),
      text: `Kto má nárok na kúpele cez zdravotnú poisťovňu?\n\nLiečbu navrhuje lekár a schvaľuje ju poisťovňa. Závisí od choroby a od toho, do ktorej skupiny patrí:\n• skupina A: poisťovňa hradí liečbu, ubytovanie aj stravu,\n• skupina B: hradí len liečbu, pobyt si platíš.\n\nCestu a poplatky za pobyt si platíš v oboch prípadoch.\n\nPovolenie má ${K.zariadeni} kúpeľných zariadení na ${K.miesta.length} miestach. Ktoré máš najbližšie?\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam k ${K.den}, VšZP`,
      tagy: `${TAGY} #kupele #zdravotnapoistovna`,
      popisy: ['Ľudia v kúpeľnom bazéne pred kolonádou. Pobyt navrhuje lekár a schvaľuje poisťovňa.', `Mapa Slovenska s ${K.miesta.length} miestami, kde sú kúpele a kúpeľné liečebne.`],
    };
  },
  // 4. až 10. januára 2027 (scény grafika/sceny/januar-2.py)
  'liek-nie-je': (D) => {
    const v = D.vypadky, b = body('j2-nema-2'), z = `Zdroj: ŠÚKL a MZ SR, ${v.den}`, asi = Math.round(v.spolu / 10) * 10; // počty sa menia každý deň, preto zaokrúhlene
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-nema-1'), nadpis: 'Lekáreň tvoj liek nemá.<br>Čo teraz?', velkost: 72, html: velke('Vyše 300', `z približne ${asi} hradených balení s hláseným výpadkom má v zozname náhradu s rovnakou látkou`, { v: 92, y: 1090, f: '#7dffc0', tien: 110 }), zdroj: z },
        { typ: 'g', obr: obr('j2-nema-2'), nadpis: 'Tri cesty, ktoré môžeš skúsiť', velkost: 62, html: `<div class="tmd" style="height:520px;background:linear-gradient(#03050900,#030509f0 28%)"></div><div style="left:72px;top:925px;width:936px;font-size:37px;line-height:1.22;font-weight:700">${[['#5ff0b8', 'Iné balenie.', 'Spýtaj sa lekárnika na liek s rovnakou látkou.'], ['#7fb4ff', 'Iná lekáreň.', 'Zavolaj vopred, či ho majú, a nechaj si ho odložiť.'], ['#ffa99c', 'Lekár.', 'Keď náhrada nie je, poradí, ako ďalej. Liek sám nevynechávaj.']].map(([f, a, t], i) => `<div style="position:static;margin-bottom:12px"><span style="position:static;color:${f}">${i + 1}. ${a}</span> ${t}</div>`).join('')}</div>`, zdroj: 'Zdroj: zákon č. 362/2011, ŠÚKL' },
      ],
      kontrola: v.sNahradou > 300 && v.sNahradou < 400 && v.sNahradou > v.spolu / 2 && b.lekar != null,
      text: `Lekáreň tvoj liek práve nemá. Čo teraz?\n\n1. Spýtaj sa lekárnika na iný liek s rovnakou látkou.\n2. Skús inú lekáreň. Zavolaj vopred, či ho majú, a nechaj si ho odložiť.\n3. Keď náhrada nie je, obráť sa na lekára. Liek sám nevynechávaj.\n\nK ${v.den} mali výrobcovia nahlásené prerušenie alebo ukončenie dodávok pri približne ${asi} hradených baleniach. Pri vyše 300 z nich je v zozname aj balenie s rovnakou látkou, silou a veľkosťou bez hláseného výpadku.\n\nUlož si to, môže sa zísť.\n\nZdroj: ŠÚKL, Ministerstvo zdravotníctva SR, k ${v.den}, vlastný výpočet. Či je náhrada vhodná pre teba, povie lekár alebo lekárnik.`,
      tagy: `${TAGY} #lekaren #lieky`,
      popisy: ['Zákazník v lekárni, na polici za lekárnikom je prázdne miesto.', 'Rázcestie s tromi cestami: iné balenie, iná lekáreň, lekár.'],
    };
  },
  'prehliadky-deti': () => {
    const b = body('j2-ped-2'), z = 'Zdroj: zákon č. 577/2004, § 2';
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-ped-1'), nadpis: 'Preventívne prehliadky detí:<br>kedy a ako často?', velkost: 62, html: `<div class="tmd" style="height:380px"></div>${veta('Plne ich hradí zdravotná poisťovňa. Najviac ich je v prvom roku.', 1130)}`, zdroj: z },
        { typ: 'g', obr: obr('j2-ped-2'), nadpis: 'Od narodenia do 18 rokov', velkost: 66, p: [['do 1 roka<br><b>9-krát</b>', 0, 105], ['18 mesiacov<br><b>1-krát</b>', 1, 105], ['3 až 18 rokov<br><b>raz za 2 roky</b>', 2, 115]].map(([t, i, dy]) => [STRED(t), Math.max(170, b[`d${i}`][0] + [0, 60, 150][i]), b[`d${i}`][1] + dy, 34, ['#ffe07a', '#ffb37a', '#7dffc0'][i], 1]), html: `<div class="tmd" style="height:300px"></div>`, zdroj: z },
      ],
      text: 'Kedy má dieťa nárok na preventívnu prehliadku u pediatra?\n\n• do 1 roka: 9 prehliadok, z toho najmenej 3 v prvých troch mesiacoch,\n• v 18 mesiacoch: 1 prehliadka,\n• od 3 do 18 rokov: raz za 2 roky.\n\nK zubárovi má dieťa do 18 rokov nárok na preventívnu prehliadku dvakrát do roka.\n\nPlne ich hradí zdravotná poisťovňa. Ulož si to alebo pošli niekomu, kto má malé dieťa.\n\nZdroj: zákon č. 577/2004 Z. z., § 2',
      tagy: `${TAGY} #deti #pediater`,
      popisy: ['Ambulancia pediatra s metrom na stene, lekárom a deťmi.', 'Cesta od bábätka po dospievajúceho: 9 prehliadok do roka, jedna v 18 mesiacoch, potom raz za dva roky.'],
    };
  },
  'ako-citat-letak': () => {
    const z = 'Zdroj: písomné informácie, ŠÚKL', C = ['#22c48a', '#ff8a3c', '#5fb0ff', '#ff7ab5', '#a98bff', '#4fd0e0'], b = body('j2-letak-2');
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-letak-1'), hore: 330, nadpis: 'Ako čítať leták od lieku<br>za minútu', velkost: 68, html: `<div class="tmd" style="height:640px;background:linear-gradient(#03050900,#030509f0 22%)"></div><div style="left:72px;top:800px;width:936px;font-size:36px;line-height:1.22;font-weight:700">${['Čo je liek a na čo sa používa', 'Čo potrebuješ vedieť pred užitím', 'Ako ho užívať', 'Možné vedľajšie účinky', 'Ako ho uchovávať', 'Obsah balenia a ďalšie informácie'].map((t, i) => `<div style="position:static;margin-bottom:17px"><span style="position:static;color:${C[i]}">${i + 1}.</span> ${t}</div>`).join('')}</div>`, zdroj: z },
        { typ: 'g', obr: obr('j2-letak-2'), nadpis: 'Kde rýchlo nájdeš odpoveď?', velkost: 62, p: [['Alkohol, šofér<br><b>časť 2</b>', 0, C[1]], ['Vynechaná dávka<br><b>časť 3</b>', 1, C[2]], ['Skladovanie<br><b>časť 5</b>', 2, C[4]]].map(([t, i, f]) => [STRED(t), b[`p${i}`][0] + [15, 0, -15][i], b[`p${i}`][1] + 95, 33, f]), html: veta('Keď niečomu nerozumieš, spýtaj sa lekárnika.', 1120), zdroj: z },
      ],
      kontrola: b.p0 != null,
      text: 'Leták v krabičke vyzerá dlhý, ale má vždy rovnakých šesť častí:\n\n1. Čo je liek a na čo sa používa\n2. Čo potrebuješ vedieť pred užitím\n3. Ako ho užívať\n4. Možné vedľajšie účinky\n5. Ako ho uchovávať\n6. Obsah balenia a ďalšie informácie\n\nZaujíma ťa alkohol alebo šoférovanie? Hľadaj v časti 2. Vynechaná dávka? Časť 3. Do chladničky, alebo nie? Časť 5.\n\nKeď niečomu nerozumieš, spýtaj sa lekárnika alebo lekára.\n\nUlož si to, zíde sa.\n\nZdroj: písomné informácie pre používateľa, Štátny ústav pre kontrolu liečiv',
      tagy: `${TAGY} #lieky #lekaren`,
      popisy: ['Rozložený leták so šiestimi farebnými časťami.', 'Tri podstavce: pohár a auto (časť 2), dávkovač s vynechanou dávkou (časť 3), chladnička (časť 5).'],
    };
  },
  'kolko-vseobecnych-lekarov': (D) => {
    const A = D.ambulancie, K = A.kraje, a = K[0], z0 = K.at(-1), H = 330, z = `Zdroj: e-VÚC, ${A.den}, ŠÚ SR`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-lek-1'), nadpis: 'Koľko ambulancií všeobecného<br>lekára má Slovensko?', velkost: 60, html: velke(cis(A.dospeli), 'pre dospelých, ďalších ${n} je pre deti a dorast'.replace('${n}', cis(A.deti)), { v: 150, y: 1060, f: '#7dffc0', tien: 110 }), zdroj: z },
        { typ: 'g', obr: obr('j2-lekmapa-1'), hore: H, nadpis: 'Ambulancie pre dospelých<br>na 10-tisíc obyvateľov kraja', velkost: 58, html: `<div class="tmd" style="height:520px"></div><div style="left:72px;top:905px;width:936px;columns:2;column-gap:56px;font-size:36px;line-height:1.5;font-weight:700">${K.map((x) => `<div style="position:static;display:flex;justify-content:space-between;break-inside:avoid"><span style="position:static">${x.n}</span><span style="position:static;font-family:JB;color:#7dffc0">${cis(x.na10, 1)}</span></div>`).join('')}</div>`, zdroj: z },
      ],
      kontrola: A.dospeli > 2300 && A.dospeli < 2600 && K.length === 8,
      text: `Koľko ambulancií všeobecného lekára je na Slovensku?\n\nPre dospelých ${cis(A.dospeli)}, pre deti a dorast ${cis(A.deti)}.\n\nAmbulancie pre dospelých na 10-tisíc obyvateľov kraja:\n${K.map((x) => `• ${x.n}: ${cis(x.na10, 1)}`).join('\n')}\n\nNajviac ich má ${a.n} kraj, najmenej ${z0.n}. Jeden lekár môže mať aj viac ambulancií a niektoré ordinujú len pár hodín týždenne.\n\nAko ďaleko to máš k svojmu lekárovi ty?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${A.den}, počet obyvateľov Štatistický úrad SR, vlastný výpočet`,
      tagy: `${TAGY} #lekar #ambulancia`,
      popisy: [`Čakáreň u lekára. Ambulancií pre dospelých je ${cis(A.dospeli)}, pre deti a dorast ${cis(A.deti)}.`, `Mapa ambulancií. Na 10-tisíc obyvateľov: ${K.map((x) => `${x.n} ${cis(x.na10, 1)}`).join(', ')}.`],
    };
  },
  'siet-nemocnic': (D) => {
    const S = D.siet, n = S.reduce((s, x) => s + x[1], 0), b = body('j2-nem-1'), c = body('j2-nem-2'), H = 330, z = 'Zdroj: MZ SR, zákon č. 540/2021';
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-nem-1'), hore: H, nadpis: `V sieti je ${n} nemocníc.<br>Nie všetky robia to isté`, velkost: 62, p: S.map(([, p], i) => [STRED(`${['I. úroveň', 'II. až V. úroveň', 'špecializované', 'partnerské'][i]} <b>${p}</b>`), b[`n${i}`][0], b[`n${i}`][1] - H + (i < 2 ? -222 : 32), 32, ['#8fe0ff', '#7dffc0', '#d0adff', '#ffd27a'][i]]), html: veta('Jedna budova je jedna nemocnica.', 1165), zdroj: z },
        { typ: 'g', obr: obr('j2-nem-2'), nadpis: 'Čím vyššia úroveň,<br>tým zložitejšie zákroky', velkost: 64, p: [['II.', 0, '#8fe0ff'], ['III.', 1, '#7dffc0'], ['IV.', 2, '#ffd27a'], ['V.', 3, '#ffa99c']].map(([t, i, f]) => [`<b>${t}</b>`, c[`n${i}`][0], c[`n${i}`][1] - 32, 40, f, 1]), html: `<div class="tmd" style="height:400px"></div>${veta('Do II. úrovne má mať 90 % poistencov najviac 30 minút, do III. hodinu.', 1120)}`, zdroj: z },
      ],
      kontrola: n === 88 && S.map((x) => x[1]).join() === '27,33,15,13',
      text: `Nie každá nemocnica robí to isté. V sieti ich je ${n}:\n\n• I. úroveň: ${S[0][1]},\n• II. až V. úroveň: ${S[1][1]},\n• špecializované: ${S[2][1]},\n• partnerské: ${S[3][1]}.\n\nČím vyššia úroveň, tým zložitejšie výkony nemocnica robí. Zákon určuje aj dostupnosť pre 90 % poistencov: II. úroveň do 30 minút, III. do 60, IV. do 90 a V. do 300 minút.\n\nVieš, akú úroveň má tá najbližšia k tebe?\n\nZdroj: Ministerstvo zdravotníctva SR, sieť nemocníc, zákon č. 540/2021 Z. z.`,
      tagy: `${TAGY} #nemocnica`,
      popisy: [`${n} nemocníc v štyroch skupinách: I. úroveň ${S[0][1]}, II. až V. úroveň ${S[1][1]}, špecializované ${S[2][1]}, partnerské ${S[3][1]}.`, 'Sanitka na ceste k nemocniciam II. až V. úrovne.'],
    };
  },
  'zubari-v-krajoch': (D) => {
    const K = D.zubariKraje, a = K[0], zad = K.at(-1), b = body('j2-zub-1'), z = `Zdroj: e-VÚC, ${D.ambulancie.den}, ŠÚ SR`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-zub-2'), nadpis: 'Kde na Slovensku je<br>najviac zubárov?', velkost: 72, html: velke(cis(D.zubov), 'zubných ambulancií je v registroch krajov', { v: 150, y: 1060, f: '#7dffc0', tien: 110 }), zdroj: z },
        { typ: 'g', obr: obr('j2-zub-1'), nadpis: 'Zubné ambulancie<br>na 10-tisíc obyvateľov', velkost: 66, p: K.map((x, i) => [STRED(`${x.n}<br><b style="font-size:42px">${cis(x.na10, 1)}</b>`), b[`h${i}`][0], b[`h${i}`][1] - 40, 27, i ? '#7dffc0' : '#ffd27a']), html: veta(`${a.n} kraj ich má viac než dvojnásobok oproti Prešovskému.`, 1130), zdroj: z },
      ],
      kontrola: a.n === 'Bratislavský' && zad.n === 'Prešovský' && a.na10 / zad.na10 > 2,
      text: `Kde na Slovensku je najviac zubárov?\n\nZubné ambulancie na 10-tisíc obyvateľov kraja:\n${K.map((x) => `• ${x.n}: ${cis(x.na10, 1)}`).join('\n')}\n\nSpolu ich je ${cis(D.zubov)}. ${a.n} kraj ich má na počet obyvateľov viac než dvakrát toľko ako ${zad.n}. Jeden zubár môže mať aj viac ambulancií a chodia k nim aj ľudia z iných krajov.\n\nMáš svojho zubára blízko?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, počet obyvateľov Štatistický úrad SR, vlastný výpočet`,
      tagy: `${TAGY} #zubar #zuby`,
      popisy: [`Zubná ambulancia. V registroch krajov ich je ${cis(D.zubov)}.`, `Zubné ambulancie na 10-tisíc obyvateľov: ${K.map((x) => `${x.n} ${cis(x.na10, 1)}`).join(', ')}.`],
    };
  },
  // Január 11. až 17., scény januar-3-doplatky.py
  'hradene-pomocky': (D) => {
    const P = D.pomocky, b = body('j3-pom-1'), c = body('j3-pom-2'), h = 330, x = (k) => P.skupiny.find((o) => o.k === k).p, z = 'Zdroj: MZ SR, zoznam od 1. 1. 2027';
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-pom-1'), hore: h, nadpis: 'Poisťovňa nehradí<br>len lieky', velkost: 80, p: [['vozík', 0], ['ortéza', 1], ['barla', 2], ['okuliare', 3], ['načúvací prístroj', 4], ['obväz', 5]].map(([t, i]) => [t, b[`p${i}`][0], [440, 530, 530][i] ?? b[`p${i}`][1] - h + 30, 29, '#fff', 1]), html: velke(cis(P.spolu), 'zdravotníckych pomôcok je v zozname hradených pomôcok', { v: 150, y: 1060, f: '#7dffc0', tien: 80 }), zdroj: z },
        { typ: 'g', obr: obr('j3-pom-2'), nadpis: 'Čoho je v zozname<br>najviac?', velkost: 80, p: [['A', 'obväzy<br>a náplasti'], ['J', 'ortézy<br>a protézy'], ['N', 'pomôcky<br>na sluch'], ['L', 'vozíky<br>a chodúľky'], ['D', 'pre ľudí<br>s cukrovkou']].map(([k, t], i) => [STRED(`<b style="font-size:46px;color:#7dffc0">${cis(x(k))}</b><br>${t}`), c[`d${i}`][0], c[`d${i}`][1] + 40, 29, '#fff']), html: veta('Predpisuje ich lekár na poukaz. Doplatok aj počet kusov určuje zoznam.', 1115), zdroj: z },
      ],
      kontrola: P.od === '2027-01-01' && P.spolu > 4000 && x('A') > x('J') && x('J') > x('N') && x('N') > x('L') && x('L') > x('D'),
      text: `Poisťovňa nehradí len lieky. Prispieva aj na zdravotnícke pomôcky.\n\nV zozname platnom od 1. januára 2027 ich je ${cis(P.spolu)}. Napríklad:\n• obväzy, náplasti a pomôcky na podanie lieku: ${cis(x('A'))}\n• ortézy, protézy a príslušenstvo: ${cis(x('J'))}\n• načúvacie prístroje a príslušenstvo: ${cis(x('N'))}\n• vozíky, chodúľky a postele: ${cis(x('L'))}\n• pomôcky pre ľudí s cukrovkou: ${cis(x('D'))}\n\nPri každej je určené, koľko zaplatí poisťovňa a ako často na ňu máš nárok. Opýtaj sa na to svojho lekára.\n\nVedel si, že sú v zozname aj okuliare?\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam kategorizovaných zdravotníckych pomôcok od 1. 1. 2027, vlastný výpočet`,
      tagy: `${TAGY} #pomocky #poistovna`,
      popisy: [`Vozík, ortéza, barla, okuliare, načúvací prístroj a obväz. V zozname je ${cis(P.spolu)} zdravotníckych pomôcok.`, `Počty: obväzy a náplasti ${cis(x('A'))}, ortézy a protézy ${cis(x('J'))}, pomôcky na sluch ${cis(x('N'))}, vozíky a chodúľky ${cis(x('L'))}, pre ľudí s cukrovkou ${cis(x('D'))}.`],
    };
  },
  // Rozsah prehliadky: zákon č. 577/2004 Z. z., príloha č. 2, znenie od 1. 1. 2027
  'co-zahrna-prehliadka': () => {
    const b = body('j3-pre-2'), z = 'Zdroj: zákon č. 577/2004 Z. z., príloha 2';
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-pre-1'), nadpis: 'Na čo máš nárok na<br>preventívnej prehliadke?', velkost: 70, html: velke('2', 'roky, tak často má na ňu dospelý nárok. Darca krvi každý rok.', { v: 180, y: 1040, f: '#7dffc0', tien: 100 }), zdroj: z },
        { typ: 'g', obr: obr('j3-pre-2'), nadpis: 'Čo k nej patrí', velkost: 88, p: ['tlak a pulz', 'váha a výška', 'krv', 'moč', 'kontrola<br>očkovania', 'EKG<br>po štyridsiatke'].map((t, i) => [STRED(t), b[`p${i}`][0], [515, 440, 465][i] ?? b[`p${i}`][1] + 22, 36, i === 5 ? '#ffd27a' : '#fff']), html: veta('Po štyridsiatke pribúda aj cholesterol a tuky v krvi, od päťdesiatky test na skrytú krv v stolici.', 1070), zdroj: z },
      ],
      kontrola: true,
      text: 'Kedy si bol naposledy na preventívnej prehliadke? Dospelý má na ňu u všeobecného lekára nárok raz za dva roky, darca krvi každý rok.\n\nPatrí k nej:\n• tlak a pulz,\n• hmotnosť a výška,\n• vyšetrenie krvi a moču,\n• kontrola očkovania.\n\nPo štyridsiatke pribúda EKG, cholesterol a tuky v krvi. Od 50 do 75 rokov aj test na skrytú krv v stolici, raz za dva roky.\n\nPlatí ju poisťovňa. Lekár môže podľa tvojho stavu odporučiť aj ďalšie vyšetrenia.\n\nPošli to niekomu, kto prehliadku odkladá.\n\nZdroj: zákon č. 577/2004 Z. z., príloha č. 2, znenie od 1. 1. 2027',
      tagy: `${TAGY} #prevencia #prehliadka`,
      popisy: ['Lekár meria pacientovi tlak v ambulancii. Nárok na prehliadku je raz za dva roky.', 'Šesť vyšetrení: tlak a pulz, váha a výška, krv, moč, kontrola očkovania, po štyridsiatke EKG.'],
    };
  },
  'lekarne-v-sobotu': (D) => {
    const H = D.hodiny, h = 330, z = `Zdroj: e-VÚC, ${D.lekarneDen}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-sob-1'), nadpis: 'Ktorá lekáreň má<br>v sobotu otvorené?', velkost: 78, html: velke('1 z 3', `Otvorených je ${cis(H.sobota)} z ${cis(H.spolu)} verejných lekární, ktoré uvádzajú hodiny`, { v: 150, y: 1060, f: '#7dffc0', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('j3-sob-2'), hore: h, nadpis: 'Po tretej popoludní<br>už len každá šiesta', velkost: 72, html: velke(cis(H.sobota15), 'lekární má v sobotu otvorené aj po 15.00', { v: 150, y: 1060, f: '#ffd27a', tien: 90 }), zdroj: z },
      ],
      kontrola: Math.round(H.spolu / H.sobota) === 3 && Math.round(H.spolu / H.sobota15) === 6,
      text: `Potrebuješ lekáreň v sobotu? Radšej si vopred over hodiny.\n\nZ ${cis(H.spolu)} verejných lekární, ktoré majú v registri uvedené hodiny, má v sobotu otvorené ${cis(H.sobota)}, teda asi každá tretia. Po 15.00 ich je už len ${cis(H.sobota15)}, asi každá šiesta.\n\nKeď je zatvorené, pomôže lekáreň s pohotovostnou službou. Rozpis služieb zverejňuje kraj.\n\nMáš v okolí lekáreň, ktorá funguje aj v sobotu poobede?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.lekarneDen}, bežné otváracie hodiny bez pobočiek, vlastný výpočet`,
      tagy: `${TAGY} #lekaren #sobota`,
      popisy: [`Deväť lekární, svietia tri. V sobotu má otvorené ${cis(H.sobota)} z ${cis(H.spolu)} lekární.`, `Námestie o tretej popoludní, zo šiestich lekární svieti jedna. Po 15.00 je otvorených ${cis(H.sobota15)}.`],
    };
  },
  'stiahnuty-liek': (D) => {
    const S = D.stiahnute, h = 350, z = 'Zdroj: ŠÚKL, oznámenia 2026';
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-sti-1'), hore: h, nadpis: 'Čo znamená, že liek<br>sťahujú z trhu?', velkost: 76, html: velke(cis(S.pocet), 'oznámení o stiahnutí z lekární zverejnil v roku 2026 Štátny ústav pre kontrolu liečiv', { v: 160, y: 1050, f: '#7dffc0', tien: 100 }), zdroj: z },
        { typ: 'g', obr: obr('j3-sti-2'), nadpis: 'Väčšinou ide len<br>o niektoré šarže', velkost: 78, html: velke(`${S.sarze} zo ${S.pocet}`, 'oznámení sa týkalo len vybraných šarží. Číslo šarže je na krabičke.', { v: 118, y: 1060, f: '#ffd27a', tien: 90 }), zdroj: z },
      ],
      kontrola: S.pocet === 14 && S.sarze === 13,
      text: `Čo znamená, že liek sťahujú z trhu?\n\nLekárne ho prestanú vydávať a vrátia ho dodávateľovi. V roku 2026 zverejnil Štátny ústav pre kontrolu liečiv ${S.pocet} takých oznámení. V ${S.sarze} z nich išlo len o vybrané šarže, nie o celý liek.\n\nŠarža je označenie výrobnej dávky. Nájdeš ju na krabičke, zvyčajne pri dátume použiteľnosti, a oznámenie vždy uvádza, ktorých šarží sa týka. Číslo na obrázku je vymyslené.\n\nMáš doma liek z oznámenia? Neprestaň ho užívať sám, najprv sa opýtaj lekárnika alebo lekára.\n\nVieš, kde má šaržu tvoja krabička?\n\nZdroj: Štátny ústav pre kontrolu liečiv, oznámenia o stiahnutí liekov z trhu, 2026`,
      tagy: `${TAGY} #lieky #lekaren`,
      popisy: [`Lekáreň a červený box na vrátené lieky. Oznámení o stiahnutí bolo ${S.pocet}.`, `Krabička pod lupou s vymysleným číslom šarže. ${S.sarze} zo ${S.pocet} oznámení sa týkalo vybraných šarží.`],
    };
  },
  // Skríning podľa podmienok zdravotných poisťovní od 1. 7. 2026: 45 až 74 rokov, raz za 2 roky, na pozývací list
  'mamografia-kedy': () => {
    const b = body('j3-mam-2'), h = 270, z = 'Zdroj: zdravotné poisťovne, od 1. 7. 2026';
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-mam-1'), hore: h, nadpis: 'Kedy má žena nárok<br>na mamografiu?', velkost: 78, html: velke('45 – 74', 'rokov, preventívne raz za dva roky', { v: 140, y: 1060, f: '#ffb0d0', tien: 80 }), zdroj: z },
        { typ: 'g', obr: obr('j3-mam-2'), nadpis: 'Za ten čas je to<br>až 15 vyšetrení', velkost: 80, p: [['45', 'o0'], ['59', 'o1'], ['73', 'o2']].map(([t, k]) => [`<b>${t}</b>`, b[k][0], b[k][1] - 50, 42, '#ffb0d0', 1]), html: veta('Každá stužka je jedno vyšetrenie. Pozvánku posiela poisťovňa.', 1090), zdroj: z },
      ],
      kontrola: Object.keys(b).filter((k) => k[0] === 'k').length === 15,
      text: 'Mama, sestra, kamarátka. Vedia, že majú nárok na preventívnu mamografiu?\n\nPoisťovňa ju ženám od 45 do 74 rokov hradí raz za dva roky. Pozývací list posiela zdravotná poisťovňa. Ak pozvánka neprišla, opýtaj sa svojej poisťovne alebo gynekológa.\n\nKto chodí na každé vyšetrenie od 45 rokov, absolvuje ich pätnásť.\n\nKeď si na prsníku niečo nahmatáš, nečakaj na pozvánku a choď k lekárovi hneď.\n\nPošli to žene, na ktorej ti záleží.\n\nZdroj: zdravotné poisťovne, podmienky skríningu prsníka od 1. 7. 2026',
      tagy: `${TAGY} #mamografia #prevencia`,
      popisy: ['Tri ženy a zdravotníčka pri mamografe. Nárok je od 45 do 74 rokov raz za dva roky.', 'Cesta s pätnástimi ružovými stužkami od 45 do 73 rokov.'],
    };
  },
  'skrining-creva': () => {
    const b = body('j3-cre-2'), z = 'Zdroj: zákon č. 577/2004 Z. z., príloha 2';
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-cre-1'), nadpis: 'Vyšetrenie, ktoré<br>zvládneš aj doma', velkost: 80, html: velke('50 – 75', 'V tomto veku máš nárok na test na skrytú krv v stolici', { v: 140, y: 1060, f: '#7dffc0', tien: 80 }), zdroj: z },
        { typ: 'g', obr: obr('j3-cre-2'), nadpis: 'Ako často?', velkost: 92, p: [['test zo stolice', '2 roky', 'd0', '#8fe0ff'], ['kolonoskopia', '10 rokov', 'd1', '#ffd27a']].map(([t, v, k, f]) => [STRED(`${t}<br><b>raz za ${v}</b>`), b[k][0], b[k][1] + 44, 40, f]), html: veta('Po negatívnej kolonoskopii sa test ďalších desať rokov nerobí.', 1120), zdroj: z },
      ],
      kontrola: true,
      text: 'Test, ktorý vie zachytiť rakovinu čreva skôr, než sa ozve.\n\nTest na skrytú krv v stolici:\n• nárok od 50 do 75 rokov,\n• raz za dva roky,\n• vzorku odoberieš doma, na sadu sa opýtaj všeobecného lekára.\n\nDruhá možnosť je preventívna kolonoskopia, nad 50 rokov raz za desať rokov. Ak dopadla dobre, test sa ďalších desať rokov nerobí.\n\nObe vyšetrenia platí poisťovňa. Ktoré je vhodné pre teba, povie lekár. S krvou v stolici alebo dlhšími ťažkosťami choď k nemu hneď.\n\nPošli to rodičom.\n\nZdroj: zákon č. 577/2004 Z. z., príloha č. 2, znenie od 1. 1. 2027',
      tagy: `${TAGY} #prevencia #skrining`,
      popisy: ['Manželia pred domom, pri schránke leží testovacia sada. Nárok na test je od 50 do 75 rokov.', 'Test zo stolice raz za dva roky, kolonoskopia raz za desať rokov.'],
    };
  },
  'lekaren-alebo-vydajna': (D) => {
    const V = D.vydajne, b = body('j3-vyd-1'), c = body('j3-vyd-2'), z = `Zdroj: e-VÚC, ${D.lekarneDen}`, sp = V.zp + V.orto + V.audio;
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-vyd-1'), nadpis: 'Lekáreň a výdajňa<br>nie sú to isté', velkost: 80, p: [], html: [['lek', 'lekární vydáva<br>lieky aj pomôcky', '#7dffc0', V.lekarne], ['vyd', 'výdajní vydáva<br>len pomôcky', '#8fb4ff', sp]].map(([k, t, f, v]) => `<div style="left:${b[k][0] - 240}px;width:480px;top:1010px;text-align:center;line-height:1.2;font-size:40px;font-weight:700"><b style="position:static;display:block;font:700 116px/1 JB;letter-spacing:-.06em;color:${f}">${cis(v).replace(/\s/g, '<span style="position:static;display:inline-block;width:.16em"></span>')}</b>${t}</div>`).join(''), zdroj: z },
        { typ: 'g', obr: obr('j3-vyd-2'), nadpis: 'Tri druhy výdajní', velkost: 84, p: [['zdravotnícke<br>pomôcky', V.zp], ['ortopedické<br>pomôcky', V.orto], ['pomôcky<br>na sluch', V.audio]].map(([t, v], i) => [STRED(`<b style="font-size:64px;color:#8fb4ff">${v}</b><br>${t}`), c[`d${i}`][0], c[`d${i}`][1] + 50, 36, '#fff']), html: veta('S receptom na liek choď do lekárne, výdajňa ti ho nevydá.', 1125), zdroj: z },
      ],
      kontrola: V.lekarne > 1900 && V.zp > V.orto && V.orto > V.audio,
      text: `Prišiel si s receptom do výdajne a poslali ťa preč? Tu je dôvod.\n\n• Verejná lekáreň vydáva lieky aj zdravotnícke pomôcky. Na Slovensku ich je ${cis(V.lekarne)}.\n• Výdajňa vydáva len pomôcky, napríklad vozíky, ortézy alebo načúvacie prístroje. Je ich ${cis(sp)}.\n\nVýdajne sú trojaké: zdravotníckych pomôcok (${V.zp}), ortopedicko-protetických pomôcok (${V.orto}) a audio-protetických pomôcok (${V.audio}).\n\nSlovo „lekáreň“ smú mať v názve len lekárne.\n\nStalo sa ti, že si si ich pomýlil?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.lekarneDen}, zákon č. 362/2011 Z. z.`,
      tagy: `${TAGY} #lekaren #pomocky`,
      popisy: [`Dva obchody vedľa seba. Lekární je ${cis(V.lekarne)}, výdajní pomôcok ${cis(sp)}.`, `Výdajne zdravotníckych pomôcok ${V.zp}, ortopedicko-protetických ${V.orto}, audio-protetických ${V.audio}.`],
    };
  },
  // Január 18. až 24., scény januar-4-doplatky.py. Zákon č. 540/2021 Z. z., § 2 a § 40 ods. 13 až 15 v znení od 1. 1. 2026
  'lehota-na-operaciu': () => {
    const b = body('j4-leh-2'), z = 'Zdroj: zákon č. 540/2021 Z. z., § 2 a 40';
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-leh-1'), nadpis: 'Čakáš na operáciu.<br>Dokedy má byť?', velkost: 84, html: veta('Najneskorší termín určí lekár podľa tvojho stavu a zapíše ho do dokumentácie.', 1090), zdroj: z },
        { typ: 'g', obr: obr('j4-leh-2'), nadpis: 'Keď termín<br>nestíhajú', velkost: 88, p: [['1. opýtaj sa<br>na lehotu', 0, '#8fe0ff', 45], ['2. napíš<br>poisťovni', 1, '#7dffc0', 45], ['3. inde to<br>zaplatia', 2, '#ffd27a', -245]].map(([t, i, f, dy]) => [STRED(`<b>${t}</b>`), b[`d${i}`][0], b[`d${i}`][1] + dy, 36, f, 1]), html: veta('Poisťovňa môže nájsť skorší termín. Ak nie, zaplatí zákrok inde.', 1130), zdroj: z },
      ],
      kontrola: true,
      text: 'Čakáš na plánovanú operáciu a termín je ďaleko? Pozri si, akú lehotu ti určil lekár.\n\n• Lehotu, dokedy sa má zákrok urobiť, určuje lekár podľa zdravotného stavu a zapisuje ju do dokumentácie.\n• Ak je termín v nemocnici až po tejto lehote a nesúhlasíš s ním, poisťovňa ti môže nájsť iný termín v lehote.\n• Ak ho nenájde, zaplatí zákrok aj v nemocnici, s ktorou nemá zmluvu, alebo v inom štáte Európskej únie.\n• O takýto zákrok treba poisťovni napísať do 15 pracovných dní.\n\nPodrobnosti ti povie tvoja zdravotná poisťovňa. Ak sa stav zhorší, nečakaj a choď k lekárovi.\n\nPošli to niekomu, kto čaká na operáciu.\n\nZdroj: zákon č. 540/2021 Z. z., § 2 a § 40',
      tagy: `${TAGY} #operacia #pacient`,
      popisy: ['Lekár s pacientom pri kalendári s vyznačeným dňom. Najneskorší termín zákroku určuje lekár.', 'Cesta v troch krokoch: opýtaj sa na lehotu, napíš poisťovni, zákrok zaplatia aj inde.'],
    };
  },
  // Písomné informácie ŠÚKL (data/pil_pozor.json), zákon č. 8/2009 Z. z., § 4 ods. 2 písm. e)
  'lieky-a-soferovanie': (D) => {
    const L = D.letaky, b = body('j4-sof-2'), z = 'Zdroj: ŠÚKL, písomné informácie';
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-sof-1'), hore: 330, nadpis: 'Môžeš po lieku<br>šoférovať?', velkost: 92, html: velke(cis(L.neved), `letákov z ${cis(L.spolu)} hovorí, kedy viesť auto nemáš`, { v: 170, y: 1050, f: '#ffc04d', tien: 120 }), zdroj: z },
        { typ: 'g', obr: obr('j4-sof-2'), nadpis: 'Kde to v letáku<br>nájdeš', velkost: 88, p: [['časť 2', (b.c0[0] + b.c1[0]) / 2, b.c1[1] - 95, 56, '#ffb46b', 1]], html: `<div class="tmd" style="height:360px"></div>${veta('Hľadaj nadpis „Vedenie vozidiel a obsluha strojov“ v druhej časti letáka.', 1090)}`, zdroj: z },
      ],
      kontrola: L.spolu === 1489 && L.neved === 622,
      text: `Berieš liek a sadáš za volant? Pozri sa najprv do letáka.\n\nPrešli sme ${cis(L.spolu)} písomných informácií pre pacientov. V ${cis(L.neved)} z nich je napísané, kedy vozidlo viesť nemáš, napríklad pri závratoch alebo ospalosti.\n\nHľadaj časť 2 a nadpis „Vedenie vozidiel a obsluha strojov“.\n\nPravidlo platí aj podľa zákona: vodič nesmie jazdiť v čase, keď liek môže znížiť jeho schopnosť viesť vozidlo.\n\nNie si si istý? Opýtaj sa lekára alebo lekárnika. Liek kvôli jazde sám nevynechávaj.\n\nČítaš letáky?\n\nZdroj: ŠÚKL, písomné informácie pre používateľa, vlastný výpočet, zákon č. 8/2009 Z. z., § 4`,
      tagy: `${TAGY} #vodic #lieky`,
      popisy: [`Auto na ceste a výstražná značka s tabletkou. Upozornenie, kedy neviesť vozidlo, je v ${L.neved} z ${cis(L.spolu)} letákov.`, 'Rozložený leták so zvýraznenou druhou časťou, kde sa píše o vedení vozidiel.'],
    };
  },
  'deti-na-pediatra': (D) => {
    const P = D.pediatri, K = P.kraje, b = body('j4-ped-2'), z = `Zdroj: e-VÚC, ${D.lekarneDen}, ŠÚ SR`, f = (v) => cis(Math.round(v / 10) * 10);
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-ped-1'), nadpis: 'Koľko detí má jedna<br>ambulancia pediatra?', velkost: 78, html: velke(f(P.na1), 'detí a mladých do 19 rokov, slovenský priemer', { v: 160, y: 1060, f: '#ffc04d', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('j4-ped-2'), nadpis: 'Rozdiely medzi<br>krajmi', velkost: 88, p: K.map((o, i) => [STRED(`${o.n}<br><b>${f(o.na1)}</b>`), b[`d${i}`][0] - (i === 7 ? 30 : i === 6 ? 14 : 0), b[`d${i}`][1] + 52, 26, i < 4 ? '#7dffc0' : '#ffd27a', 1]), html: veta('Jedna postavička je sto detí.', 1130), zdroj: z },
      ],
      kontrola: K.length === 8 && P.spolu === 785 && K[0].n === 'Trnavský' && K[7].n === 'Banskobystrický',
      text: `Koľko detí má jedna ambulancia pediatra?\n\nV priemere asi ${f(P.na1)}. Rozdiel medzi krajmi je však takmer dvojnásobný.\n\nDeti a mladí do 19 rokov na jednu ambulanciu:\n${K.map((o) => `• ${o.n} kraj: ${f(o.na1)}`).join('\n')}\n\nNa Slovensku je ${P.spolu} ambulancií všeobecného lekára pre deti a dorast. V niektorých pracuje viac lekárov a dieťa môže chodiť aj k lekárovi v inom kraji.\n\nAko dlho si hľadal pediatra pre svoje dieťa?\n\nZdroj: registre krajov (e-VÚC) k ${D.lekarneDen}, Štatistický úrad SR, vlastný výpočet`,
      tagy: `${TAGY} #pediater #deti`,
      popisy: [`Čakáreň u pediatra so žirafou na meranie výšky. Na jednu ambulanciu pripadá asi ${f(P.na1)} detí.`, `Deti na ambulanciu podľa krajov: ${K.map((o) => `${o.n} ${f(o.na1)}`).join(', ')}.`],
    };
  },
  // Vyhláška č. 116/2025 Z. z. (sieť staníc vrtuľníkovej záchrannej služby)
  'vrtulniky-zachranky': (D) => {
    const V = D.vrtulniky, b = body('j4-vrt-2'), h = 330, z = 'Zdroj: vyhláška č. 116/2025 Z. z.';
    const P = { Bratislava: [65, 95], Trenčín: [-120, -170], Nitra: [115, 120], Žilina: [20, -185], 'Banská Bystrica': [90, 130], Poprad: [70, -170], Košice: [60, 120] }, m = popisy(V.map((o) => [`<b>${o.n}</b>`, [b[o.n][0], b[o.n][1] - h], ...P[o.n], 34, '#fff']));
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-vrt-1'), hore: 330, nadpis: 'Záchranka, ktorá<br>priletí', velkost: 92, html: velke(String(V.length), 'staníc má vrtuľníková záchranná služba na Slovensku', { v: 200, y: 1040, f: '#ffc04d', tien: 100 }), zdroj: z },
        { typ: 'g', obr: obr('j4-vrt-2'), hore: h, nadpis: 'Odkiaľ vzlietajú', velkost: 92, p: m.p, html: m.html + veta('Vrtuľník vysiela operačné stredisko. Volá sa vždy 155 alebo 112.', 1090), zdroj: z },
      ],
      kontrola: V.length === 7 && V.every((o) => P[o.n] && b[o.n]),
      text: `Odkiaľ vzlietajú vrtuľníky záchranky?\n\nNa Slovensku má vrtuľníková záchranná služba ${V.length} staníc:\n${V.map((o) => `• ${o.n}`).join('\n')}\n\nVrtuľník si pacient neobjednáva. Zavolaj 155 alebo 112 a operačné stredisko rozhodne, koho pošle.\n\nKeď má pristávať pri tebe, drž sa ďalej a počúvaj pokyny záchranárov.\n\nVidel si ho už pristávať?\n\nZdroj: vyhláška č. 116/2025 Z. z.`,
      tagy: `${TAGY} #zachranka #vrtulnik`,
      popisy: ['Žltý vrtuľník s červeným krížom pristáva v zasneženej horskej dedine.', `Mapa Slovenska so stanicami vrtuľníkov: ${V.map((o) => o.n).join(', ')}.`],
    };
  },
  // Teploty z písomných informácií ŠÚKL, miesto v chladničke podľa pacjent.gov.pl a informačného listu českého SÚKL
  'lieky-v-chladnicke': () => {
    const b = body('j4-chl-2'), z = 'Zdroj: ŠÚKL, pacjent.gov.pl';
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-chl-1'), hore: 270, nadpis: 'Liek patrí do chladničky.<br>Ale kam presne?', velkost: 72, html: velke('2 – 8 °C', 'na strednú policu, nie do dverí', { v: 130, y: 1070, f: '#7dffc0', tien: 100 }), zdroj: z },
        { typ: 'g', obr: obr('j4-chl-2'), nadpis: 'Čo mu škodí', velkost: 92, p: [['mráz', 'l', '#8fe0ff'], ['teplo', 'p', '#ffd27a']].map(([t, k, f]) => [`<b>${t}</b>`, b[k][0], b[k][1] + 55, 46, f, 1]), html: veta('Zamrznutý alebo zohriaty liek nepouži, kým sa neporadíš s lekárnikom.', 1100), zdroj: z },
      ],
      kontrola: true,
      text: 'Niektoré lieky treba držať v chladničke pri teplote 2 až 8 °C. Záleží aj na tom, kam ich dáš.\n\n• Najlepšia je stredná polica.\n• Vo dverách teplota kolíše pri každom otvorení.\n• Pri zadnej stene a v mrazničke môže liek zamrznúť.\n• Nechaj ho v pôvodnej krabičke.\n\nAko liek uchovávať, je napísané na krabičke a v časti 5 letáka. Do chladničky patrí len vtedy, keď to tam stojí.\n\nZostal liek cez noc na stole alebo zamrzol? Opýtaj sa lekárnika, či ho ešte môžeš použiť.\n\nKde máš lieky ty?\n\nZdroj: ŠÚKL, písomné informácie pre používateľa, poľský štátny portál pre pacientov, český SÚKL',
      tagy: `${TAGY} #lieky #chladnicka`,
      popisy: ['Otvorená chladnička, krabička s liekom svieti na strednej polici.', 'Teplomer s pásmom 2 až 8 °C, vedľa liek v ľade a liek na slnku, oba prečiarknuté.'],
    };
  },
  // slovensko.sk, Tiesňové volania
  'co-povedat-155': () => {
    const b = body('j4-vol-2'), z = 'Zdroj: slovensko.sk, tiesňové volania';
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-vol-1'), nadpis: 'Voláš 155.<br>Čo povieš prvé?', velkost: 92, html: velke('Kde', 'Najprv presné miesto. Bez neho záchranka netrafí.', { v: 170, y: 1060, f: '#ffc04d', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('j4-vol-2'), nadpis: 'Päť vecí pre linku 155', velkost: 80, p: ['1. miesto', '2. čo sa stalo', '3. stav', '4. koho sa to týka', '5. kto volá'].map((t, i) => [`<b>${t}</b>`, b[`d${i}`][0], i < 3 ? [405, 382, 405][i] : b[`d${i}`][1] + 42, 35, i ? '#fff' : '#ffc04d', 1]), html: veta('Odpovedaj pokojne a vecne. Operátor sa ťa na všetko opýta.', 1110), zdroj: z },
      ],
      kontrola: true,
      text: 'Keď ide o život, ťažko sa rozmýšľa. Ulož si, čo povedať na linke 155:\n\n1. Kde to je: obec, ulica, číslo, poschodie alebo kilometer cesty.\n2. Čo sa stalo.\n3. V akom stave je postihnutý: či je pri vedomí, dýcha a krváca.\n4. Koho sa to týka.\n5. Kto volá.\n\nZachovaj pokoj a vecne odpovedaj na otázky operátora. Povedz aj, či si príbuzný alebo svedok.\n\nFunguje aj európske číslo 112.\n\nUlož si to a pošli rodine.\n\nZdroj: Ústredný portál verejnej správy, tiesňové volania',
      tagy: `${TAGY} #prvapomoc #zachranka`,
      popisy: ['Žltá sanitka s majákmi v noci pred domami.', 'Päť otázok záchranky: kde, čo sa stalo, v akom stave, koho sa týka, kto volá.'],
    };
  },

  // 25. až 31. januára 2027 (scény januar-5*.py)
  'preco-nie-cely-doplatok': () => {
    const b = body('j5-blo-2'), z = 'Zdroj: zákon č. 363/2011, § 87a';
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-blo-1'), nadpis: 'Prečo ti poisťovňa nevráti<br>všetko, čo si doplatil?', velkost: 68, html: `<div class="tmd" style="height:330px"></div>${veta('Do limitu sa počíta len doplatok za najlacnejšiu náhradu lieku.', 1095)}`, zdroj: z },
        { typ: 'g', obr: obr('j5-blo-2'), nadpis: 'Koľko sa započíta<br>z piatich eur?', velkost: 80, p: [[STRED('Zaplatíš v lekárni<br><b style="font-size:50px;color:#ffb37a">5 €</b>'), b.d0[0], b.d0[1] + 80, 32, '#fff'], [STRED('Najlacnejšia náhrada<br><b style="font-size:50px;color:#7dffc0">2 €</b>'), b.d1[0], b.d1[1] + 80, 32, '#fff']], html: veta('V tomto príklade sa do limitu započítajú 2\u00a0€. Zvyšné 3\u00a0€ platíš sám.', 1110), zdroj: `${z}, príklad` },
      ],
      kontrola: true,
      text: `Vybral si v lekárni drahší liek a poisťovňa ti vrátila menej, než si čakal? Nemusí to byť chyba.\n\nĽudia s limitom na doplatky platia za štvrťrok len do určitej sumy. Do limitu sa však nepočíta celý doplatok, ale len doplatok za najlacnejší náhradný liek.\n\nPríklad: zaplatíš 5 €, najlacnejšia náhrada má doplatok 2 €. Do limitu sa ti započítajú 2 €.\n\nČo môžeš urobiť:\n• spýtaj sa lekárnika na lacnejšiu náhradu\n• odlož si bločky a porovnaj ich s oznámením poisťovne\n\nMal si už takúto skúsenosť?\n\nZdroj: zákon č. 363/2011 Z. z., § 87a až 87d, znenie od 1. 1. 2027`,
      tagy: `${TAGY} #doplatky #poistovna`,
      popisy: ['Dvojica si číta obrovský bloček z lekárne.', 'Príklad: zaplatený doplatok 5 €, do limitu sa počíta doplatok za najlacnejšiu náhradu 2 €.'],
    };
  },
  'urologicka-prehliadka': () => {
    const h = 330, b = body('j5-uro-2'), z = 'Zdroj: zákon č. 577/2004, príloha č. 2';
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-uro-1'), hore: h, nadpis: 'Muži po päťdesiatke,<br>táto prehliadka je zadarmo', velkost: 66, html: `<div class="tmd" style="height:440px"></div>${veta('Preventívna prehliadka u urológa zahŕňa vyšetrenie prostaty, ultrazvuk obličiek a močových ciest, krv a moč.', 1035)}`, zdroj: z },
        { typ: 'g', obr: obr('j5-uro-2'), nadpis: 'Od 50 rokov<br>raz za tri roky', velkost: 84, p: [50, 53, 56, 59, 62, 65].map((r, i) => [`<b>${r}</b>`, b[`h${i}`][0], b[`h${i}`][1] - 50, 50, i % 2 ? '#8fe0ff' : '#7dffc0', 1]), html: veta('Ak mal rakovinu prostaty otec alebo brat, nárok je už po štyridsiatke.', 1085), zdroj: z },
      ],
      kontrola: true,
      text: `Od 50 rokov má každý poistený muž nárok na preventívnu prehliadku u urológa raz za tri roky. Hradí ju poisťovňa.\n\nČo k nej patrí:\n• vyšetrenie prostaty a semenníkov\n• ultrazvuk obličiek a močových ciest\n• vyšetrenie moču\n• krv vrátane hodnoty PSA\n\nAk mal rakovinu prostaty otec, brat alebo syn, nárok je už nad 40 rokov. Podľa hodnoty PSA potom môže byť prehliadka aj častejšie.\n\nPri ťažkostiach nečakaj na termín prevencie a choď k lekárovi hneď.\n\nPošli to otcovi, manželovi alebo bratovi.\n\nZdroj: zákon č. 577/2004 Z. z., § 2 a príloha č. 2, znenie od 1. 1. 2027`,
      tagy: `${TAGY} #prevencia #urolog`,
      popisy: ['Ambulancia s urológom, ultrazvukom a tromi mužmi v čakárni.', 'Schody s vekom 50, 53, 56, 59, 62 a 65 rokov. Prehliadka je raz za tri roky.'],
    };
  },
  gastroenterologovia: (D) => {
    const G = D.gastro, h = 450, z = `Zdroj: e-VÚC, ${D.ambulancie.den}`, na = (x) => cis(x.na10 * 10, 1), a = G.kraje[0], zad = G.kraje.at(-1);
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-gas-2'), nadpis: 'Kde na Slovensku nájdeš<br>gastroenterológa?', velkost: 70, html: velke(G.pocet, `ambulancií pre dospelých funguje v ${G.miest} mestách a obciach`, { v: 170, y: 1050, f: '#7dffc0', tien: 110 }), zdroj: z },
        { typ: 'g', obr: obr('j5-gas-1'), hore: h, nadpis: 'Ambulancie na stotisíc<br>obyvateľov kraja', velkost: 70, html: `<div class="tmd" style="height:500px"></div><div style="left:72px;top:930px;width:936px;columns:2;column-gap:56px;font-size:36px;line-height:1.5;font-weight:700">${G.kraje.map((x, i) => `<div style="position:static;display:flex;justify-content:space-between;break-inside:avoid"><span style="position:static">${x.n}</span><b style="position:static;color:${i ? '#7dffc0' : '#ffd27a'}">${na(x)}</b></div>`).join('')}</div>`, zdroj: `${z}, ŠÚ SR` },
      ],
      kontrola: a.n === 'Bratislavský' && zad.n === 'Trnavský' && a.na10 / zad.na10 > 4,
      text: `Bolí ťa často brucho alebo ťa páli záha? Tráviacim traktom sa zaoberá gastroenterológ.\n\nV registroch krajov je ${G.pocet} takýchto ambulancií pre dospelých v ${G.miest} mestách a obciach. Na stotisíc obyvateľov kraja pripadá:\n${G.kraje.map((x) => `• ${x.n}: ${na(x)}`).join('\n')}\n\nZa špecialistom môžeš ísť aj do iného kraja. Jeden lekár môže mať viac ambulancií.\n\nAko dlho si čakal na termín?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, počet obyvateľov Štatistický úrad SR, vlastný výpočet`,
      tagy: `${TAGY} #gastroenterologia #lekar`,
      popisy: [`Lekár vyšetruje pacienta ultrazvukom. Ambulancií gastroenterológie pre dospelých je ${G.pocet}.`, `Ambulancie na stotisíc obyvateľov: ${G.kraje.map((x) => `${x.n} ${na(x)}`).join(', ')}.`],
    };
  },
  'navsteva-lekara': () => {
    const b = body('j5-pri-2'), z = 'Zdroj: zákon č. 576/2004';
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-pri-1'), nadpis: 'Ideš k lekárovi?<br>Priprav sa za päť minút', velkost: 74, html: `<div class="tmd" style="height:380px"></div>${veta('Na veľa vecí si v ambulancii spomenieš až pri dverách. Pomôže krátky zoznam.', 1085)}`, zdroj: 'Odporúčanie redakcie' },
        { typ: 'g', obr: obr('j5-pri-2'), nadpis: 'Päť vecí,<br>ktoré si vezmi so sebou', velkost: 72, p: [['preukaz', 'p0', '#8fe0ff'], ['zoznam liekov', 'p1', '#7dffc0'], ['správy', 'p2', '#ffd27a'], ['zoznam otázok', 'p3', '#ffb0c0'], ['možné termíny', 'p4', '#cdbaff']].map(([t, k, f]) => [t, b[k][0] + ({ p0: -40, p2: 40 }[k] ?? 0), b[k][1] + (k < 'p3' ? -265 : 38), 30, f, 1]), html: veta('Zoznam liekov si odfoť aj s dávkou. Patria doň aj výživové doplnky.', 1115), zdroj: 'Odporúčanie redakcie' },
      ],
      kontrola: true,
      text: `Päť vecí, ktoré sa oplatí mať pri návšteve lekára so sebou:\n\n1. preukaz poistenca\n2. zoznam liekov, ktoré užívaš, aj s dávkou a výživovými doplnkami\n3. správy z posledných vyšetrení\n4. otázky, na ktoré chceš odpoveď\n5. termíny, keď môžeš prísť na kontrolu\n\nTip: pri predpise nového lieku sa spýtaj, či má lacnejšiu náhradu.\n\nZo svojej zdravotnej dokumentácie si môžeš žiadať výpis, umožňuje to zákon.\n\nČo by si do zoznamu pridal?\n\n${z} Z. z., právo na údaje zo zdravotnej dokumentácie`,
      tagy: `${TAGY} #lekar #tipy`,
      popisy: ['Dvojica pri stole so zoznamom, preukazom poistenca, správami a liekmi.', 'Päť vecí k lekárovi: preukaz poistenca, zoznam liekov, správy, otázky a termíny.'],
    };
  },
  'zubna-pohotovost': (D) => {
    const M = D.zubyMesta, h = 450, z = `Zdroj: e-VÚC, ${D.pohotovostiDen}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-zub-2'), nadpis: 'Zub ťa rozbolí v sobotu.<br>Kam ísť?', velkost: 74, html: velke(M.length, 'miest má podľa registrov krajov zubnú pohotovosť', { v: 180, y: 1055, f: '#7dffc0', tien: 110 }), zdroj: z },
        { typ: 'g', obr: obr('j5-zub-1'), hore: h, nadpis: 'Mestá so zubnou<br>pohotovosťou', velkost: 80, html: `<div class="tmd" style="height:480px"></div><div style="left:72px;top:905px;width:936px;font-size:33px;line-height:1.36;font-weight:700">${M.map((x) => x[0].replace(/ /g, '\u00a0')).join(', ')}</div>`, zdroj: z },
      ],
      kontrola: M.length === 23,
      text: `Boľavý zub nepočká do pondelka. Zubnú pohotovosť majú podľa registrov krajov v ${M.length} mestách:\n\n${M.map((x) => x[0]).join(', ')}.\n\nNeslúži sa všade každý deň a na mnohých miestach len pár hodín. Skôr než vyrazíš, pozri si rozpis na stránke svojho kraja alebo zavolaj.\n\nPri opuchu, ktorý sťažuje dýchanie alebo prehĺtanie, volaj 155.\n\nUlož si to, raz sa to zíde.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.pohotovostiDen}`,
      tagy: `${TAGY} #zubar #pohotovost`,
      popisy: [`Nočná zubná pohotovosť. Podľa registrov ju má ${M.length} miest.`, `Mapa miest so zubnou pohotovosťou: ${M.map((x) => x[0]).join(', ')}.`],
    };
  },
  'limit-tzp': (D) => {
    const h = 340, b = body('j5-tzp-2'), z = 'Zdroj: zákon č. 363/2011, § 87a, rok 2027';
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-tzp-1'), hore: h, nadpis: 'Máš preukaz ŤZP?<br>Doplatky majú strop', velkost: 76, html: `<div class="tmd" style="height:400px"></div>${velke('12 €', 'je limit za štvrťrok. Čo do neho započítajú navyše, vráti poisťovňa.', { v: 170, y: 1060, f: '#8fe0ff', tien: 60 })}`, zdroj: z },
        { typ: 'g', obr: obr('j5-tzp-2'), nadpis: 'Kto má aký limit<br>na štvrťrok', velkost: 80, p: [['deti do 6 rokov', '0 €', '#7dffc0'], ['preukaz ŤZP,<br>invalidný dôchodok', '12 €', '#8fe0ff'], ['starobný<br>dôchodok', '30 €', '#ffd27a']].map(([t, v, f], i) => [STRED(`<b style="font-size:54px;color:${f}">${v}</b><br>${t}`), b[`d${i}`][0], b[`d${i}`][1] + 100, 30, '#fff']), html: veta('Pri nízkom príjme môže byť aj 0\u00a0€.', 1160), zdroj: z },
      ],
      kontrola: D.limitDochodok === 972 && D.limitPrijem === 2916,
      text: `Štvrťročný limit na doplatky v roku 2027:\n\n• 0 € deti do 6 rokov\n• 12 € ľudia s preukazom ŤZP a invalidní dôchodcovia\n• 30 € starobní dôchodcovia\n\nNulový limit majú aj dôchodcovia a ľudia s preukazom ŤZP s nízkymi príjmami. Všetky príjmy spolu nesmú byť vyššie ako ${cis(D.limitPrijem)} € za štvrťrok.\n\nDo limitu sa počíta doplatok za najlacnejší náhradný liek. Čo zaplatíš nad limit, vráti poisťovňa. Ak spĺňaš viac podmienok, platí pre teba tá najvýhodnejšia.\n\nPošli to niekomu, komu to pomôže.\n\nZdroj: zákon č. 363/2011 Z. z., § 87a, znenie od 1. 1. 2027`,
      tagy: `${TAGY} #tzp #doplatky`,
      popisy: ['Človek na vozíku pri pulte lekárne. Limit s preukazom ŤZP je 12 € za štvrťrok.', 'Štvrťročný limit: deti do 6 rokov 0 €, preukaz ŤZP a invalidný dôchodok 12 €, starobný dôchodok 30 €.'],
    };
  },
  'zoznam-od-februara': () => {
    const z = 'Zdroj: MZ SR', b = body('j5-feb-2');
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-feb-1'), nadpis: 'Od zajtra platí<br>nový zoznam liekov', velkost: 80, html: `<div class="tmd" style="height:400px"></div>${veta('Doplatok za tvoj liek môže byť iný. Over si ho ešte pred cestou do lekárne.', 1105)}`, zdroj: z },
        { typ: 'g', obr: obr('j5-feb-2'), nadpis: 'Ako si liek overíš<br>za minútu', velkost: 80, html: `<div class="tmd" style="height:500px"></div><div style="left:72px;top:965px;width:936px;font-size:40px;line-height:1.4;font-weight:700">${['Napíš názov lieku do vyhľadávača', 'Pozri si doplatok a dátum platnosti', 'Porovnaj lieky s rovnakou látkou'].map((t, i) => `<span style="position:static;color:#7dffc0">${i + 1}.</span> ${t}`).join('<br>')}</div>`, zdroj: z },
      ],
      kontrola: true,
      text: `Od 1. februára platí nový zoznam hradených liekov. Ministerstvo ho mení každý mesiac, preto sa môže zmeniť aj tvoj doplatok.\n\nAko si ho overíš:\n1. napíš názov lieku do vyhľadávača na našom webe\n2. pozri si doplatok a dátum, od ktorého platí\n3. porovnaj lieky s rovnakou látkou, niektorý môže mať nižší doplatok\n\nO výmene lieku sa vždy poraď s lekárom alebo lekárnikom.\n\nKtorý liek si overíš ako prvý?\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam kategorizovaných liekov`,
      tagy: `${TAGY} #doplatky #lieky`,
      popisy: ['Lekáreň v snehu a kalendár s dátumom 1. február.', 'Telefón s vyhľadávačom liekov a dve škatuľky s rôznym doplatkom.'],
    };
  },
  // ---- 1. až 14. februára 2027 (scény februar-1-doplatky.py)
  // Čísla sú v deň vydania: vyrobí sa až z februárového zoznamu, UKAZKA=1 dovolí ukážku s číslami posledného zoznamu
  'februarovy-zoznam': (D) => {
    const n = D.zmeny, z = `Zdroj: MZ SR, zoznam od ${n.den}`, a = body('f1-zlk-1'), b = body('f1-zlk-2');
    return {
      snimky: [
        { typ: 'g', obr: obr('f1-zlk-1'), nadpis: 'Čo sa dnes zmenilo<br>pri doplatkoch', velkost: 82, p: [[STRED(`<b style="font-size:92px;color:#ffb09c">${n.up}</b><br>doplatok stúpol`), a.hore[0], a.hore[1] + 40, 34, '#fff'], [STRED(`<b style="font-size:92px;color:#7dffc0">${n.down}</b><br>doplatok klesol`), a.dole[0], a.dole[1] + 40, 34, '#fff']], html: veta('Toľkým baleniam liekov sa od 1.\u00a0februára mení najvyšší možný doplatok.', 1130), zdroj: z },
        { typ: 'g', obr: obr('f1-zlk-2'), nadpis: 'Čo do zoznamu pribudlo<br>a čo vypadlo', velkost: 76, p: [[STRED(`<b style="font-size:92px;color:#7dffc0">${n.nove}</b><br>nových balení`), b.nove[0], b.nove[1] + 560, 34, '#fff'], [STRED(`<b style="font-size:92px;color:#ffb09c">${n.gone}</b><br>balení už v zozname nie je`), b.prec[0], b.prec[1] + 560, 34, '#fff']], html: veta('Ak tvoj liek zo zoznamu vypadol, spýtaj sa lekára alebo lekárnika, čo ďalej.', 1130), zdroj: z },
      ],
      kontrola: n.den === '1. 2. 2027' || process.env.UKAZKA === '1',
      text: `Od dnes platí nový zoznam hradených liekov. Čo sa v ňom zmenilo:\n\n• doplatok stúpol pri ${n.up} baleniach\n• doplatok klesol pri ${n.down} baleniach\n• pribudlo ${n.nove} balení\n• vypadlo ${n.gone} balení\n\nIde o najvyšší možný doplatok, lekáreň ho môže znížiť.\n\nAk liek, ktorý užívaš, zo zoznamu vypadol, neprestávaj ho brať sám od seba. Zavolaj lekárovi alebo sa opýtaj v lekárni.\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam platný od ${n.den}`,
      tagy: `${TAGY} #lekaren #februar`,
      popisy: [`Od 1. februára stúpol doplatok pri ${n.up} a klesol pri ${n.down} baleniach liekov.`, `Do zoznamu pribudlo ${n.nove} balení a vypadlo ${n.gone}.`],
    };
  },
  // Náhrada za limit-tzp (ochranný limit už bol 26. 12. a 4. 1.). Obce overené podľa adresy a polohy lekárne, zhodu mien (napr. Lúčka) stroj nerozozná.
  'najmensia-obec-s-lekarnou': (D) => {
    const L = D.maleLekarne, b = body('n3-lek2'), z = `Zdroj: registre krajov, ŠÚ SR`;
    return {
      snimky: [
        { typ: 'g', obr: obr('n3-lek1'), nadpis: 'Najmenšia obec,<br>ktorá má lekáreň', velkost: 88, html: `<div class="tmd" style="height:430px"></div>${velke(L[0].v, `ľudí má ${L[0].n} v\u00a0okrese Rožňava`, { v: 180, y: 1060, f: '#7dffc0', tien: 90 })}`, zdroj: z },
        { typ: 'g', obr: obr('n3-lek2'), nadpis: 'Lekáreň majú,<br>hoci nemajú ani 500 ľudí', velkost: 72, p: L.map((o, i) => [STRED(`<b style="font-size:40px;color:#7dffc0">${o.v}</b><br>${o.n}`), b[`d${i}`][0], b[`d${i}`][1] + 22, 32, '#fff']), zdroj: z },
      ],
      kontrola: L.map((o) => o.v).join() === '413,422,464,496' && L.every((o) => o.je),
      text: `Ktorá najmenšia obec na Slovensku má vlastnú lekáreň?\n\nVyšná Slaná v okrese Rožňava. Žije v nej ${L[0].v} ľudí.\n\nVerejnú lekáreň majú aj ďalšie obce, v ktorých nežije ani 500 ľudí:\n• Rakovo pri Martine: ${L[1].v}\n• Vojka nad Dunajom: ${L[2].v}\n• Šišov pri Bánovciach nad Bebravou: ${L[3].v}\n\nPobočky lekární do poradia nerátame.\n\nMáš lekáreň vo svojej obci, alebo za ňou cestuješ?\n\nZdroj: registre samosprávnych krajov k ${D.lekarneDen}, Štatistický úrad SR, obyvatelia k 31. 12. 2025, vlastný výpočet`,
      tagy: `${TAGY} #lekaren #obec`,
      popisy: [`Malá dedina pod lesom so svietiacou lekárňou. Vyšná Slaná má ${L[0].v} ľudí.`, 'Štyri malé obce s lekárňou: Vyšná Slaná, Rakovo, Vojka nad Dunajom a Šišov.'],
    };
  },
  // Náhrada za urologicka-prehliadka (rovnaká téma ako video zo 4. 1.)
  'pomocky-pri-unikani-mocu': (D) => {
    const I = D.inkont, n = I.reduce((s, x) => s + x.p, 0), b = body('n3-ink2'), z = `Zdroj: MZ SR, zoznam pomôcok od ${datum(D.pomocky.od)}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('n3-ink1'), nadpis: 'Únik moču?<br>Vložky a plienky hradí poisťovňa', velkost: 62, html: velke(n, 'druhov je v\u00a0úradnom zozname bez doplatku', { v: 180, y: 1060, f: '#7dffc0', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('n3-ink2'), nadpis: 'Z čoho sa vyberá', velkost: 88, p: I.map((x, i) => [STRED(`<b style="font-size:70px;color:${['#8fc8ff', '#ffb0d0', '#7dffc0'][i]}">${x.p}</b><br>${['vložky', 'vkladacie<br>plienky', 'plienkové<br>nohavičky'][i]}`), b[`d${i}`][0], b[`d${i}`][1] + 75, 34, '#fff']), html: veta('Nárok je od druhého stupňa inkontinencie a od troch rokov veku.', 1130), zdroj: z },
      ],
      kontrola: I.map((x) => x.p).join() === '74,54,324' && I.every((x) => x.bez === x.p),
      text: `Únik moču trápi veľa ľudí, no málokto o ňom hovorí. Na pomôcky pritom prispieva zdravotná poisťovňa.\n\nV úradnom zozname je ${n} druhov a všetky sú bez doplatku:\n• ${I[0].p} vložiek\n• ${I[1].p} vkladacích plienok\n• ${I[2].p} plienkových nohavičiek\n\nNárok je od druhého stupňa inkontinencie a od troch rokov veku. Pomôcky predpisuje na poukaz lekár, napríklad urológ, gynekológ, neurológ alebo geriater.\n\nÚnik moču sa často dá aj liečiť, preto sa oplatí povedať o ňom lekárovi.\n\nPošli to niekomu, kto sa o blízkeho stará doma.\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam zdravotníckych pomôcok platný od ${datum(D.pomocky.od)}`,
      tagy: `${TAGY} #inkontinencia #starostlivost`,
      popisy: [`Lekárnik podáva balenie pomôcok staršiemu človeku. V zozname je ${n} druhov bez doplatku.`, `Vložiek je ${I[0].p}, vkladacích plienok ${I[1].p} a plienkových nohavičiek ${I[2].p}.`],
    };
  },
  'cukrovka-pomocky': (D) => {
    const n = D.februar.cukrovka, b = body('f1-cuk-2'), z = `Zdroj: MZ SR, zoznam pomôcok od ${datum(D.pomocky.od)}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('f1-cuk-1'), nadpis: 'Čo hradí poisťovňa<br>pri cukrovke', velkost: 84, html: velke(n, 'druhov pomôcok pre ľudí s\u00a0cukrovkou je v\u00a0úradnom zozname', { v: 180, y: 1060, f: '#7dffc0', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('f1-cuk-2'), nadpis: 'Ako často máš nárok na nové', velkost: 64, p: [['glukomer', '1 za 5 rokov', '#7dffc0'], ['testovacie prúžky', 'podľa liečby', '#8fe0ff'], ['lancetové pero', '1 za 5 rokov', '#ffd27a'], ['inzulínová pumpa', '1 za 4 roky', '#ffb0d0']].map(([t, v, f], i) => [STRED(`<b style="font-size:40px;color:${f}">${v}</b><br>${t}`), b[`d${i}`][0], b[`d${i}`][1] + (i < 2 ? -50 : 55), 32, '#fff']), html: veta('Prúžkov je 50 na štyri mesiace až 150 na\u00a0jeden mesiac.', 1130), zdroj: z },
      ],
      kontrola: n === 222,
      text: `Máš cukrovku alebo sa o niekoho s cukrovkou staráš? V úradnom zozname je ${n} druhov pomôcok, na ktoré prispieva poisťovňa.\n\nAko často je nárok na nové:\n• glukomer: 1 za 5 rokov\n• lancetové pero: 1 za 5 rokov\n• inzulínová pumpa: 1 za 4 roky\n\nTestovacie prúžky závisia od liečby:\n• do 19 rokov: 150 na mesiac\n• v tehotenstve: 100 na mesiac\n• pri viacerých dávkach inzulínu denne: 75 na mesiac\n• pri bežnej liečbe inzulínom: 50 na 2 mesiace\n• pri tabletkách alebo diéte: 50 na 4 mesiace\n\nPomôcky predpisuje lekár na poukaz. Ktorá je pre teba vhodná, povie diabetológ.\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam zdravotníckych pomôcok platný od ${datum(D.pomocky.od)}`,
      tagy: `${TAGY} #cukrovka #diabetes`,
      popisy: [`Glukomer, testovacie prúžky, lancetové pero a jablká. V zozname je ${n} druhov pomôcok pri cukrovke.`, 'Glukomer a lancetové pero raz za 5 rokov, inzulínová pumpa raz za 4 roky, prúžky podľa liečby.'],
    };
  },
  'nacuvaci-pristroj': (D) => {
    const n = D.februar.sluch, b = body('f1-nac-2'), z = `Zdroj: MZ SR, zoznam pomôcok od ${datum(D.pomocky.od)}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('f1-nac-1'), nadpis: 'Horšie počuješ?<br>Na prístroj prispeje poisťovňa', velkost: 68, html: velke(n, 'druhov načúvacích prístrojov je v\u00a0úradnom zozname', { v: 180, y: 1060, f: '#ffd27a', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('f1-nac-2'), nadpis: 'Z čoho sa vyberá', velkost: 88, p: [[119, 'závesné za ucho,<br>dospelí', '#8fe0ff'], [177, 'do zvukovodu,<br>dospelí', '#7dffc0'], [83, 'pre deti', '#ffb0d0']].map(([v, t, f], i) => [STRED(`<b style="font-size:76px;color:${f}">${v}</b><br>${t}`), b[`d${i}`][0], b[`d${i}`][1] + 80, 32, '#fff']), html: veta('Nový prístroj môžeš dostať raz za 5 rokov, pri obojstrannej poruche dva kusy.', 1130), zdroj: z },
      ],
      kontrola: n === 379,
      text: `Zvyšuješ televízor čoraz viac? Na načúvací prístroj prispieva zdravotná poisťovňa.\n\nV úradnom zozname je ${n} druhov:\n• 119 závesných za ucho pre dospelých\n• 177 do zvukovodu pre dospelých\n• 83 pre deti\n\nNový prístroj môžeš dostať raz za 5 rokov. Pri poruche oboch uší sa hradia dva.\n\nPrvý krok je vyšetrenie sluchu u lekára na ucho, nos a hrdlo. Ten rozhodne, či prístroj potrebuješ a aký.\n\nPoznáš niekoho, kto sa na vyšetrenie stále len chystá? Pošli mu to.\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam zdravotníckych pomôcok platný od ${datum(D.pomocky.od)}`,
      tagy: `${TAGY} #sluch #seniori`,
      popisy: [`Veľký načúvací prístroj, babka a vnučka. V zozname je ${n} druhov.`, 'Závesných pre dospelých 119, do zvukovodu 177, pre deti 83. Nárok raz za 5 rokov.'],
    };
  },
  'pat-skriningov': () => {
    const b = body('f1-stu-1'), z = 'Zdroj: zákon č. 577/2004 Z. z., § 2b';
    return {
      snimky: [
        { typ: 'g', obr: obr('f1-stu-1'), nadpis: 'Päť vyšetrení, ktoré hľadajú<br>rakovinu skôr, než zabolí', velkost: 70, html: velke(5, 'druhov rakoviny má v zákone skríning plne hradený poisťovňou', { v: 200, y: 1060, f: '#ffb0d0', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('f1-stu-2'), nadpis: 'Na čo sa skríning<br>zameriava', velkost: 80, html: `<div class="tmd" style="height:560px"></div><div style="left:72px;top:905px;width:936px;font-size:40px;line-height:1.36;font-weight:700">${[['hrubé črevo a konečník', '#8fb4ff'], ['krčok maternice', '#7dffd8'], ['prsník', '#ffb0d0'], ['pľúca', '#ffffff', 'ešte sa nespustil'], ['prostata', '#a8dcff', 'zatiaľ len pilotne']].map(([t, f, q]) => `<span style="position:static;color:${f}">●</span> ${t}${q ? ` <span style="position:static;font-weight:400;opacity:.85">(${q})</span>` : ''}`).join('<br>')}</div>`, zdroj: z },
      ],
      kontrola: Boolean(b.d0),
      text: `Skríning hľadá chorobu u ľudí, ktorých nič nebolí. Zákon dnes hovorí o piatich druhoch rakoviny a vyšetrenie v rámci skríningu plne hradí poisťovňa:\n\n• hrubé črevo a konečník\n• krčok maternice\n• prsník\n• pľúca\n• prostata\n\nPozor, nie všetky už bežia rovnako. Pľúca sa ešte len pripravujú a prostata je zatiaľ v skúšobnej prevádzke.\n\nPozvánka chodí od poisťovne. Ak si ju odložil, zavolaj svojmu lekárovi a objednaj sa.\n\nKedy si bol naposledy na prehliadke?\n\n${z}`,
      tagy: `${TAGY} #prevencia #skrining`,
      popisy: ['Päť farebných stužiek na podstavcoch a štyria ľudia pred nimi.', 'Skríning podľa zákona: hrubé črevo, krčok maternice, prsník, pľúca (ešte sa nespustil) a prostata (zatiaľ pilotne).'],
    };
  },
  'vozik-od-poistovne': (D) => {
    const [m, e] = D.februar.voziky, b = body('f1-voz-2'), z = `Zdroj: MZ SR, zoznam pomôcok od ${datum(D.pomocky.od)}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('f1-voz-1'), nadpis: 'Na invalidný vozík<br>prispieva poisťovňa', velkost: 84, html: velke(m + e, 'druhov vozíkov je v\u00a0úradnom zozname pomôcok', { v: 180, y: 1060, f: '#ffc08a', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('f1-voz-2'), nadpis: 'Kedy máš nárok<br>na nový', velkost: 84, p: [['mechanický', 'raz za 5 rokov', m, '#ffc08a'], ['elektrický', 'raz za 7 rokov', e, '#cdbaff']].map(([t, v, k, f], i) => [STRED(`<b style="font-size:48px;color:${f}">${v}</b><br>${t}, ${k} druhov`), b[`d${i}`][0], b[`d${i}`][1] + 75, 34, '#fff']), html: veta('Vozík predpisuje lekár na poukaz.', 1160), zdroj: z },
      ],
      kontrola: m === 127 && e === 31,
      text: `Na invalidný vozík prispieva zdravotná poisťovňa. V úradnom zozname je ${m + e} druhov.\n\n• mechanický vozík: ${m} druhov, nový raz za 5 rokov\n• elektrický vozík: ${e} druhov, nový raz za 7 rokov\n\nVozík predpisuje lekár na poukaz a každý typ má v zozname určené, komu patrí. Preto sa oplatí prebrať s lekárom aj to, kde ho budeš používať: doma, vonku či v práci.\n\nVedel si, že nárok na nový vozík sa časom obnovuje?\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam zdravotníckych pomôcok platný od ${datum(D.pomocky.od)}`,
      tagy: `${TAGY} #vozickari #bezbarier`,
      popisy: ['Dvaja kamaráti večer v parku, jeden sedí na vozíku.', `Mechanický vozík raz za 5 rokov (${m} druhov), elektrický raz za 7 rokov (${e} druhov).`],
    };
  },
  'darca-kostnej-drene': () => {
    const b = body('f1-dren-2'), z = 'Zdroj: Národný register darcov drene', zt = 'Zdroj: Národný register darcov kostnej drene, kampaň Máte slinu';
    return {
      snimky: [
        { typ: 'g', obr: obr('f1-dren-1'), nadpis: 'Niekto čaká práve<br>na tvoju kostnú dreň', velkost: 84, html: veta('Pacient potrebuje darcu, ktorý sa s ním zhoduje v znakoch zapísaných v DNA.', 1080), zdroj: z },
        { typ: 'g', obr: obr('f1-dren-2'), nadpis: 'Kto sa môže zapísať do registra', velkost: 60, p: [['18 až 45 rokov', '#ffd27a'], ['viac ako 50 kg', '#8fe0ff'], ['dobré zdravie', '#ffb0b8'], ['vzorka slín', '#7dffc0']].map(([t, f], i) => [t, b[`d${i}`][0], b[`d${i}`][1] + (i < 2 ? -50 : 40), 38, f, 1]), html: veta('Na zápis stačia sliny. Kostná dreň sa odoberá, až keď sa nájde zhoda.', 1130), zdroj: z },
      ],
      kontrola: true,
      text: `Transplantácia kostnej drene je pre časť ľudí s chorobami krvi jedinou šancou. Pacient však potrebuje darcu, ktorý sa s ním zhoduje.\n\nDo registra sa môžeš zapísať, ak:\n• máš 18 až 45 rokov\n• vážiš viac ako 50 kg\n• si v dobrom zdravotnom stave\n• si zdravotne poistený na Slovensku\n\nPrihlášku nájdeš na webe kampane Máte slinu, súpravu na odber slín ti pošlú domov. Samotný odber drene príde na rad, až keď sa nájde pacient, s ktorým sa zhoduješ.\n\nSi už v registri? Napíš do komentára, aké to bolo.\n\n${zt}`,
      tagy: `${TAGY} #kostnadren #darcovstvo`,
      popisy: ['Darkyňa a pacient, medzi nimi žiari dvojitá špirála DNA so srdcom.', 'Do registra: 18 až 45 rokov, viac ako 50 kg, dobré zdravie, vzorka slín.'],
    };
  },
  'mobilny-hospic': (D) => {
    const h = D.odbory.hospic, h2 = 330, z = `Zdroj: e-VÚC, ${D.ambulancie.den}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('f1-hos-1'), nadpis: 'Hospic môže<br>prísť aj domov', velkost: 88, html: veta('Mobilný hospic sa stará o nevyliečiteľne chorých doma, medzi blízkymi.', 1100), zdroj: z },
        { typ: 'g', obr: obr('f1-hos-2'), nadpis: 'Kde sídlia<br>mobilné hospice', velkost: 88, html: velke(h.pocet, `pracovísk v ${h.miest} mestách a obciach, najviac v Prešovskom kraji (${h.kraje[0][1]})`, { v: 180, y: 1010, f: '#ffd27a', tien: 110 }), zdroj: z },
      ],
      kontrola: h.pocet === 49 && h.miest === 37 && h.kraje[0][0] === 'Prešovský',
      text: `Mobilný hospic prichádza za chorým domov. Tím lekárov a sestier tíši bolesť a pomáha aj rodine, ktorá sa stará.\n\nV registroch krajov je ${h.pocet} pracovísk mobilných hospicov v ${h.miest} mestách a obciach. Najviac ich je v Prešovskom kraji, ${h.kraje[0][1]}.\n\nHospic dochádza aj do okolia, preto sa pýtaj, aj keď v tvojej obci nesídli. Porozprávaj sa o tom s ošetrujúcim lekárom.\n\nAk poznáš rodinu, ktorá to má teraz ťažké, pošli jej to.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}`,
      tagy: `${TAGY} #hospic #starostlivost`,
      popisy: ['Večer pri osvetlenom dome: sestra s taškou prichádza za pacientom.', `Mapa Slovenska so svietiacimi domčekmi. Mobilné hospice majú ${h.pocet} pracovísk v ${h.miest} mestách a obciach.`],
    };
  },
  'ockovanie-hpv': () => {
    const z = 'Zdroj: zákon č. 577/2004, príloha č. 2', zt = 'Zdroj: zákon č. 577/2004 Z. z., príloha č. 2';
    return {
      snimky: [
        { typ: 'g', obr: obr('f1-hpv-1'), nadpis: 'Očkovanie proti HPV<br>hradí poisťovňa', velkost: 80, html: veta('Vírus HPV môže po rokoch spôsobiť rakovinu, napríklad krčka maternice.', 1090), zdroj: z },
        { typ: 'g', obr: obr('f1-hpv-2'), nadpis: 'Kedy je očkovanie<br>pre dieťa hradené', velkost: 80, html: velke('9. – 15.', 'rok života, dievčatá aj chlapci', { v: 150, y: 1060, f: '#7dffc0', tien: 90 }), zdroj: z },
      ],
      kontrola: true,
      text: `Očkovanie proti vírusu HPV je hradené v 9. až 15. roku života dieťaťa. Platí pre dievčatá aj chlapcov.\n\nHPV je veľmi rozšírený vírus a ľudia často ani netušia, že ho majú. Väčšinou zmizne sám, niekedy však po rokoch vedie k rakovine, napríklad krčka maternice.\n\nPozor na počítanie: 15. rok života sa končí dňom 15. narodenín. S pediatrom sa preto porozprávaj včas, očkovať môže aj mimo preventívnej prehliadky.\n\nMáš doma dieťa v tomto veku? Spýtaj sa pri najbližšej návšteve.\n\n${zt}; Európsky portál informácií o očkovaní`,
      tagy: `${TAGY} #hpv #ockovanie`,
      popisy: ['Lekár a dve deti pod veľkým zeleným štítom, okolo farebné vírusy.', 'Sedem schodov s deťmi: očkovanie proti HPV je hradené v 9. až 15. roku života.'],
    };
  },
  'mlady-sportovec': () => {
    const b = body('f1-spo-2'), z = 'Zdroj: zákon č. 577/2004, príloha č. 2', zt = 'Zdroj: zákon č. 577/2004 Z. z., príloha č. 2';
    return {
      snimky: [
        { typ: 'g', obr: obr('f1-spo-1'), nadpis: 'Dieťa športuje v klube?<br>Časť prehliadky preplatia', velkost: 72, html: velke('1×', 'za rok u telovýchovného lekára, do\u00a018\u00a0rokov', { v: 180, y: 1060, f: '#ffd27a', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('f1-spo-2'), nadpis: 'Kto koľko zaplatí', velkost: 90, p: [['rodič', '#ffd27a', 'l'], ['poisťovňa', '#7dffc0', 'r']].map(([t, f, k]) => [t, b[k][0], b[k][1] + 30, 40, f, 1]), html: veta('Najprv zaplatíš celú sumu. S dokladom potom požiadaš poisťovňu o jej časť.', 1100), zdroj: z },
      ],
      kontrola: true,
      text: `Dieťa, ktoré aktívne športuje v organizovanom športe, má do 18 rokov nárok na športovú prehliadku raz za rok.\n\n• robí ju lekár so špecializáciou telovýchovné lekárstvo\n• zahŕňa vyšetrenie celého tela, pulz, tlak, výšku, hmotnosť aj podiel tuku\n• spoluúčasť je 50 % z ceny\n\nAko na to: prehliadku najprv zaplatíš celú, doklad si odlož a požiadaj o preplatenie časti svoju poisťovňu. Pred prehliadkou si u nej over, čo všetko máš priložiť.\n\nPošli to rodičom z vášho klubu.\n\n${zt}`,
      tagy: `${TAGY} #sport #deti`,
      popisy: ['Dve deti bežia po dráhe na štadióne, lekár im meria čas.', 'Minca rozdelená na polovice: 50 % platí rodič, 50 % poisťovňa.'],
    };
  },
  'karta-ide-s-tebou': () => {
    const z = 'Zdroj: zákon č. 576/2004 Z. z., § 23';
    return {
      snimky: [
        { typ: 'g', obr: obr('f1-mlk-1'), nadpis: 'Meníš lekára?<br>Karta ide s tebou', velkost: 88, html: veta('Vypýta si ju nový lekár, ty\u00a0ju\u00a0prenášať nemusíš.', 1110), zdroj: z },
        { typ: 'g', obr: obr('f1-mlk-2'), nadpis: 'Koľko má na to<br>pôvodný lekár', velkost: 88, html: velke('7 dní', 'od vyžiadania, potom musí mať kartu alebo jej kópiu nový lekár', { v: 170, y: 1060, f: '#ffd27a', tien: 90 }), zdroj: z },
      ],
      kontrola: true,
      text: `Prechádzaš k inému lekárovi? O kartu sa báť nemusíš.\n\nTakto to ide:\n1. s novým lekárom podpíšeš dohodu o poskytovaní zdravotnej starostlivosti\n2. nový lekár si od pôvodného vyžiada tvoju zdravotnú dokumentáciu\n3. pôvodný lekár ju alebo jej rovnopis musí odovzdať do 7 dní\n\nPlatí to pri lekároch, s ktorými máš dohodu, teda pri všeobecnom lekárovi, pediatrovi, gynekológovi a zubárovi.\n\nMenil si niekedy lekára? Ako to prebehlo?\n\n${z} ods. 3`,
      tagy: `${TAGY} #lekar #prava`,
      popisy: ['Zdravotná karta letí oblúkom od pôvodného lekára k novému.', 'Sedem kalendárnych listov: pôvodný lekár má na odovzdanie karty 7 dní od vyžiadania.'],
    };
  },
  'osetrovne': () => {
    const z = 'Zdroj: zákon č. 461/2003 Z. z., § 39 až 43';
    return {
      snimky: [
        { typ: 'g', obr: obr('f1-oce-1'), nadpis: 'Dieťa je choré<br>a ty ostávaš doma', velkost: 88, html: veta('Za tieto dni môžeš dostať ošetrovné od\u00a0Sociálnej poisťovne.', 1110), zdroj: z },
        { typ: 'g', obr: obr('f1-oce-2'), nadpis: 'Ako dlho<br>a koľko', velkost: 92, html: velke('55 %', 'denného vymeriavacieho základu, najviac 14 dní od prvého dňa', { v: 170, y: 1060, f: '#ffc08a', tien: 90 }), zdroj: z },
      ],
      kontrola: true,
      text: `Ochorelo ti dieťa a musíš ostať doma? Pri krátkodobom ošetrovaní máš ako nemocensky poistený nárok na ošetrovné.\n\n• vypláca ho Sociálna poisťovňa, od prvého dňa\n• najviac 14 dní pri jednom ošetrovaní\n• výška je 55 % denného vymeriavacieho základu\n• na to isté dieťa ho v tom istom čase dostane len jeden z vás\n\nPri chorom dieťati zákon nepozerá na vek, potrebu ošetrovania potvrdí lekár. Ak dieťa choré nie je, ale zavreli mu školu či škôlku, platí hranica do dovŕšenia 11 rokov.\n\nKto u vás ostáva s chorým dieťaťom doma?\n\n${z}`,
      tagy: `${TAGY} #rodicia #ocr`,
      popisy: ['Choré dieťa v posteli s plyšovým medveďom, rodič stojí pri ňom s teplomerom.', 'Štrnásť dní na nástenke. Ošetrovné je 55 % denného vymeriavacieho základu, najviac 14 dní.'],
    };
  },
  'v-tehotenstve': () => {
    const b = body('f1-teh-2'), z = 'Zdroj: zákon č. 577/2004, § 2', zt = 'Zdroj: zákon č. 577/2004 Z. z., § 2 a príloha č. 2';
    return {
      snimky: [
        { typ: 'g', obr: obr('f1-teh-1'), nadpis: 'Čo hradí poisťovňa<br>v tehotenstve', velkost: 84, html: velke('1×', 'za mesiac prehliadka u gynekológa počas celého tehotenstva', { v: 180, y: 1060, f: '#ffb0d0', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('f1-teh-2'), nadpis: 'Na čo máš nárok', velkost: 90, p: [['každý mesiac', 'prehliadka', '#ffb0d0'], ['najviac 3×', 'ultrazvuk*', '#8fe0ff'], ['2×', 'zubár', '#ffffff'], ['6 týždňov po pôrode', 'prehliadka', '#ffd27a']].map(([v, t, f], i) => [STRED(`<b style="font-size:38px;color:${f}">${v}</b><br>${t}`), b[`d${i}`][0], b[`d${i}`][1] + (i < 2 ? -50 : 55), 32, '#fff']), html: veta('* Pri tehotenstve bez ťažkostí. Ak treba viac vyšetrení, rozhodne lekár.', 1130), zdroj: z },
      ],
      kontrola: true,
      text: `Čakáš bábätko? Toto máš počas tehotenstva hradené z poistenia:\n\n• prehliadka u gynekológa raz za mesiac\n• ultrazvuk najviac trikrát, ak je všetko v poriadku\n• dve preventívne prehliadky u zubára, na začiatku prvého a tretieho trimestra\n• prehliadka šesť týždňov po pôrode\n\nPri ťažkostiach rozhoduje o ďalších vyšetreniach lekár.\n\nNa zubára sa v tehotenstve často zabúda. Pošli to niekomu, komu sa to práve zíde.\n\n${zt}`,
      tagy: `${TAGY} #tehotenstvo #mamicky`,
      popisy: ['Tehotná žena na ultrazvuku, na obrazovke vidno bábätko.', 'V tehotenstve: prehliadka každý mesiac, ultrazvuk najviac 3×, zubár 2×, prehliadka 6 týždňov po pôrode.'],
    };
  },
  'lekarne-po-svatych': (D) => {
    const f = D.februar, s = f.svati, b = body('f1-sva-2'), z = `Zdroj: registre krajov, ${D.lekarneDen}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('f1-sva-1'), nadpis: 'Koľko lekární<br>má v názve svätca', velkost: 84, html: velke(`${Math.floor(f.svatych / 10) * 10}+`, 'lekární na Slovensku nesie meno niektorého svätca', { v: 170, y: 1060, f: '#ffd27a', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('f1-sva-2'), nadpis: 'Ktorý svätec<br>vedie', velkost: 88, p: Object.entries(s).map(([n, v], i) => [STRED(`<b style="font-size:70px;color:${['#7dffc0', '#8fe0ff', '#ffd27a', '#ffb0d0'][i]}">${v}</b><br>${{ Michal: 'sv. Michal', Jakub: 'sv. Jakub', Martin: 'sv. Martin', Anna: 'sv. Anna' }[n]}`), b[`d${i}`][0], b[`d${i}`][1] + 75, 32, '#fff']), html: veta('Každý domček je jedna lekáreň.', 1150), zdroj: z },
      ],
      kontrola: s.Michal === 12 && s.Jakub === 5 && s.Martin === 4 && s.Anna === 4 && f.svatych >= 50,
      text: `Všimol si si, koľko lekární sa volá po svätcoch? V registri ich je vyše ${Math.floor(f.svatych / 10) * 10}.\n\nNajčastejšie mená:\n• svätý Michal: ${s.Michal}\n• svätý Jakub: ${s.Jakub}\n• svätý Martin: ${s.Martin}\n• svätá Anna: ${s.Anna}\n\nPo kom sa volá lekáreň u vás? Napíš do komentára.\n\nZdroj: registre lekární samosprávnych krajov (e-VÚC) k ${D.lekarneDen}`,
      tagy: `${TAGY} #lekaren #zaujimavosti`,
      popisy: ['Lekáreň na večernom námestí a pred ňou socha anjela.', `Domčeky v stĺpcoch: svätý Michal ${s.Michal}, Jakub ${s.Jakub}, Martin ${s.Martin}, Anna ${s.Anna}.`],
    };
  },
  'dentalna-hygiena': (D) => {
    const h = D.odbory.hygiena, b = body('f1-hyg-2'), z = `Zdroj: e-VÚC, ${D.ambulancie.den}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('f1-hyg-1'), nadpis: 'Kde ti vyčistia zuby<br>od zubného kameňa', velkost: 80, html: velke(h.pocet, `ambulancií dentálnej hygieny v ${h.miest} mestách a obciach`, { v: 180, y: 1060, f: '#8fe0ff', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('f1-hyg-2'), nadpis: 'Najviac ich má<br>Trenčiansky kraj', velkost: 84, p: h.kraje.map(([k, v]) => [String(v), b[k][0] + ({ Prešovský: 60, Košický: 60 }[k] ?? 0), b[k][1] + ({ Prešovský: -60, Trenčiansky: 34, Žilinský: 34 }[k] ?? -24), 40, '#fff', 1]), html: veta('Počet ambulancií dentálnej hygieny v\u00a0registroch krajov.', 1080), zdroj: z },
      ],
      kontrola: h.pocet === 394 && h.kraje[0][0] === 'Trenčiansky',
      text: `Dentálna hygienička odstráni zubný kameň a ukáže ti, ako si zuby čistiť doma.\n\nV registroch krajov je ${h.pocet} ambulancií dentálnej hygieny v ${h.miest} mestách a obciach:\n\n${h.kraje.map(([k, v]) => `• ${k} kraj: ${v}`).join('\n')}\n\nHygienu robia aj mnohí zubári vo vlastnej ambulancii, tí v tomto počte nie sú.\n\nChodíš pravidelne, alebo len keď pripomenú?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}`,
      tagy: `${TAGY} #dentalnahygiena #zuby`,
      popisy: [`Obrovský zub s kefkou a penou. Ambulancií dentálnej hygieny je ${h.pocet}.`, `Mapa krajov podľa počtu ambulancií: ${h.kraje.map(([k, v]) => `${k} ${v}`).join(', ')}.`],
    };
  },
  // Doplatky na 15. až 28. februára 2027 (scény februar-2-doplatky.py). Po 1. 2. prepočítať: prerusene-dodavky, dieteticke-potraviny, kolko-je-registracii a pomôcky.
  'otrava-kam-volat': () => {
    const b = body('d15-otr-2'), z = 'Zdroj: Národné toxikologické informačné centrum';
    return {
      snimky: [
        { typ: 'g', obr: obr('d15-otr-1'), nadpis: 'Dieťa vypilo čistič.<br>Kam volať?', velkost: 84, html: `<div class="tmd" style="height:auto;top:965px;background:linear-gradient(#03050900,#030509e8 80px,#030509f5)"></div><div style="left:72px;top:1030px;width:936px;font:700 104px/1 JB;letter-spacing:-.06em;color:#7dffc0">02 5477 4166</div><div style="left:72px;top:1145px;width:936px;font-size:41px;line-height:1.2;font-weight:700">Toxikologické centrum, nonstop. Pri ohrození života volaj 155.</div>`, zdroj: z },
        { typ: 'g', obr: obr('d15-otr-2'), nadpis: 'Čo si pripraviť<br>k telefónu', velkost: 88, p: [['obal', 'Čo to bolo?', '#ffb0d0'], ['čas', 'Kedy sa to stalo?', '#ffd27a'], ['váha', 'Koľko dieťa váži?', '#8fe0ff']].map(([v, t2, f], i) => [STRED(`<b style="font-size:46px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 62, 32, '#fff']), html: veta('Vracanie nevyvolávaj, pri čističi by to mohlo popáliť hrdlo ešte raz.', 1130), zdroj: 'Zdroj: toxikologické centrum (NTIC)' },
      ],
      kontrola: true,
      text: `Čistič, lieky, huby. Pri podozrení na otravu volaj Národné toxikologické informačné centrum: 02 5477 4166. Funguje nepretržite.\n\nPriprav si:\n• obal, aby si vedel prečítať, čo to bolo\n• kedy a koľko sa toho dostalo do tela\n• vek a váhu\n\nVracanie sám nevyvolávaj. Keď človek nereaguje, zle dýcha alebo má kŕče, volaj hneď 155.\n\nUlož si číslo do telefónu hneď teraz, potom ho už hľadať nebudeš.\n\nZdroj: Národné toxikologické informačné centrum, Univerzitná nemocnica Bratislava`,
      tagy: `${TAGY} #deti #prvapomoc`,
      popisy: ['Otvorená skrinka s čistiacimi prostriedkami, pri nej dieťa a rodič s telefónom. Toxikologické centrum: 02 5477 4166.', 'Tri veci k telefónu: obal, čas, kedy sa to stalo, a váha dieťaťa.'],
    };
  },
  'skratky-na-krabicke': () => {
    const b = body('d15-skr-2'), z = 'Zdroj: ŠÚKL, databáza liekov';
    return {
      snimky: [
        { typ: 'g', obr: obr('d15-skr-1'), nadpis: 'Čo znamená<br>tbl flm 30x10 mg', velkost: 88, html: veta('30 filmom obalených tabliet a v každej 10 miligramov liečiva.', 1090), zdroj: z },
        { typ: 'g', obr: obr('d15-skr-2'), nadpis: 'Tri skratky,<br>ktoré sa zídu', velkost: 88, p: [['tbl', 'tablety', '#8fe0ff'], ['cps', 'kapsuly', '#d3b8ff'], ['sol', 'roztok', '#7dffc0']].map(([v, t2, f], i) => [STRED(`<b style="font-size:64px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 72, 38, '#fff']), html: veta('Sú z latinčiny a nájdeš ich na krabičke aj v zozname liekov.', 1130), zdroj: z },
      ],
      kontrola: true,
      text: `„tbl flm 30x10 mg“. Vyzerá to ako tajný kód, no prečítaš ho ľahko:\n\n• tbl: tablety\n• flm: filmom obalené\n• 30x: počet kusov v balení\n• 10 mg: množstvo liečiva v jednej tablete\n\nĎalšie skratky:\n• cps: kapsuly\n• sol: roztok\n• gto: kvapky\n• ung: masť\n\nPri porovnávaní dvoch balení pozeraj na silu aj na počet kusov. Lacnejšie balenie môže mať menej tabliet.\n\nMáš doma skratku, ktorej nerozumieš? Napíš ju do komentára, bez názvu lieku.\n\nZdroj: ŠÚKL, databáza registrovaných liekov`,
      tagy: `${TAGY} #lieky #lekaren`,
      popisy: ['Veľká krabička s nápisom tbl flm 30x10 mg, čo je 30 filmom obalených tabliet po 10 miligramov.', 'Skratky: tbl sú tablety, cps kapsuly, sol roztok.'],
    };
  },
  'barly-na-poukaz': (D) => {
    const [a, d, p, s] = D.february2.barly, b = body('d15-bar-2'), z = `Zdroj: MZ SR, zoznam od ${D.february2.pomOd}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('d15-bar-1'), nadpis: 'Barly na poukaz.<br>Koľko doplatíš?', velkost: 84, html: velke(`${s.bez} z ${s.p}`, 'druhov bariel je úplne bez doplatku', { v: 130, y: 1080, f: '#8fe0ff', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('d15-bar-2'), nadpis: 'Z čoho sa dá<br>vyberať', velkost: 88, p: [[a, 'predlakťové', '#8fe0ff'], [d, 'detské', '#ffd27a'], [p, 'podpazušné', '#7dffc0']].map(([v, t2, f], i) => [STRED(`<b style="font-size:62px;color:${f}">${v.p}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 56, 34, '#fff']), html: veta(`Najvyšší doplatok je ${eur(s.max)}. Nárok máš raz za dva roky.`, 1140), zdroj: z },
      ],
      kontrola: s.p === a.p + d.p + p.p && s.bez === a.bez + d.bez + p.bez && s.bez === 13 && s.p === 53,
      text: `Zlomená noha alebo operácia kolena? Barly ti chirurg alebo ortopéd môže predpísať na poukaz.\n\nV zozname pomôcok je ich ${s.p} druhov:\n• predlakťové pre dospelých: ${a.p}, bez doplatku ${a.bez}\n• predlakťové detské: ${d.p}, bez doplatku ${d.bez}\n• podpazušné: ${p.p}, bez doplatku ${p.bez}\n\nNajvyšší doplatok je ${eur(s.max)}. Poisťovňa na ne prispieva raz za dva roky.\n\nVo výdajni sa spýtaj rovno na druh bez doplatku a nechaj si barly nastaviť podľa výšky.\n\nMáš doma barly, ktoré už nepotrebuješ? Možno chýbajú niekomu v okolí.\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam zdravotníckych pomôcok platný od ${D.february2.pomOd}, vlastný výpočet`,
      tagy: `${TAGY} #barly #pomocky`,
      popisy: [`Obrovské barly a človek so sadrou. Bez doplatku je ${s.bez} z ${s.p} druhov.`, `Tri druhy bariel: predlakťové ${a.p}, detské ${d.p}, podpazušné ${p.p}.`],
    };
  },
  'kompresivne-pancuchy': (D) => {
    const p = D.february2.pancuchy, b = body('d15-pan-2'), z = `Zdroj: MZ SR, zoznam od ${D.february2.pomOd}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('d15-pan-1'), nadpis: 'Kompresívne pančuchy<br>na poukaz', velkost: 80, html: velke(p.bez, `druhov je bez doplatku. Spolu ich je v\u00a0zozname vyše ${Math.floor(p.p / 10) * 10}.`, { v: 180, y: 1060, f: '#d3b8ff', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('d15-pan-2'), nadpis: 'Koľko ich dostaneš<br>za rok', velkost: 88, p: [['2 páry', 'lýtkové', '#8fe0ff'], ['2 páry', 'stehenné', '#ffb0d0'], ['2 kusy', 'nohavice', '#d3b8ff']].map(([v, t2, f], i) => [STRED(`<b style="font-size:50px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 66, 36, '#fff']), html: veta(`Najvyšší doplatok je ${eur(p.max)}, preto sa oplatí porovnať.`, 1130), zdroj: z },
      ],
      kontrola: p.bez === 54 && p.p > 150 && p.p < 160,
      text: `Opuchnuté nohy, kŕčové žily či stav po trombóze. Cievny lekár, chirurg či internista ti môže predpísať kompresívne pančuchy na poukaz.\n\n• v zozname je ich vyše ${Math.floor(p.p / 10) * 10} druhov\n• ${p.bez} z nich je bez doplatku\n• najvyšší doplatok je ${eur(p.max)}\n• lýtkové a stehenné máš 2 páry za rok, pančuchové nohavice 2 kusy\n\nVeľkosť sa meria na nohe, najlepšie ráno, kým nie je opuchnutá. Zle zvolené môžu škodiť, preto si ich nekupuj od oka.\n\nPošli to niekomu, kto celý deň stojí na nohách.\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam zdravotníckych pomôcok platný od ${D.february2.pomOd}, vlastný výpočet`,
      tagy: `${TAGY} #krcovezily #pomocky`,
      popisy: [`Nohy vo fialových pančuchách, šípky ukazujú tlak. Bez doplatku je ${p.bez} druhov.`, 'Za rok: lýtkové 2 páry, stehenné 2 páry, pančuchové nohavice 2 kusy.'],
    };
  },
  'dieteticke-potraviny': (D) => {
    const n = Math.floor(D.february2.dietetika / 100) * 100, b = body('d15-die-2'), z = `Zdroj: MZ SR, zoznam od ${D.zoznam.den}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('d15-die-1'), nadpis: 'Aj jedlo môže byť<br>na poukaz', velkost: 88, html: velke(`${n}+`, 'dietetických potravín je v zozname, na ktorý prispieva poisťovňa', { v: 160, y: 1070, f: '#ffd27a', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('d15-die-2'), nadpis: 'Pre koho sú', velkost: 100, p: [['bez bielkovín', 'pri vrodenej<br>poruche výmeny látok', '#ffd27a'], ['pre bábätká', 'napríklad pri<br>alergii na mlieko', '#ffb0d0'], ['výživa sondou', 'keď človek<br>nemôže jesť', '#8fe0ff']].map(([v, t2, f], i) => [STRED(`<b style="font-size:38px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 80, 29, '#fff']), html: veta('Predpisuje ich lekár, poisťovňa ich hradí len pri určených chorobách.', 1140), zdroj: z },
      ],
      kontrola: n === 700,
      text: `Múka, chlieb alebo mlieko na lekársky poukaz? Niektorí ľudia bežné jedlo jesť nemôžu.\n\nMinisterstvo vedie zoznam dietetických potravín a je v ňom vyše ${n} položiek. Napríklad:\n• potraviny s nízkym obsahom bielkovín pri vrodených poruchách látkovej výmeny, ako je fenylketonúria\n• špeciálna výživa pre bábätká, napríklad pri alergii na mlieko\n• tekutá výživa a výživa sondou, keď človek nemôže jesť normálne\n\nPredpisuje ich lekár a poisťovňa ich hradí len pri určených chorobách.\n\nVedel si, že aj jedlo môže byť na poukaz?\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam kategorizovaných dietetických potravín platný od ${D.zoznam.den}`,
      tagy: `${TAGY} #vyziva #alergia`,
      popisy: [`Regály so špeciálnymi potravinami. V zozname ich je vyše ${n}.`, 'Tri skupiny: potraviny bez bielkovín, výživa pre bábätká a výživa sondou.'],
    };
  },
  ...Object.fromEntries([
    ['kde-je-nefrolog', 'nef', 'nefro', 137, 64, 'Kto sa stará<br>o obličky', 'nefrologických ambulancií je v', '#ff9fae', 'Nefrológ sa stará o obličky, tie totiž dlho nebolia. Príde sa na to z krvi alebo z moču.', 'Kedy k nemu lekár posiela najčastejšie:\n• zlé výsledky krvi či bielkovina v moči\n• dlhodobo vysoký tlak alebo cukrovka\n• opakované zápaly či kamene', 'Dal si si už tento rok urobiť preventívny odber?', '#oblicky #nefrolog', 'Dve veľké obličky a okolo nich kvapky vody.', 'Počet nefrologických ambulancií v registroch krajov.'],
    ['klinicky-psycholog', 'psy', 'psycholog', 518, 97, 'Psychológ hradený<br>poisťovňou', 'ambulancií klinickej psychológie je v', '#d3b8ff', 'Klinický psychológ je zdravotník. Keď má zmluvu s tvojou poisťovňou, vyšetrenie na odporúčanie lekára neplatíš.', 'Ako na to:\n• povedz o ťažkostiach všeobecnému lekárovi alebo psychiatrovi\n• v ambulancii sa vopred spýtaj, či má zmluvu s tvojou poisťovňou\n• zapíš sa aj na čakaciu listinu\n\nKeď je najhoršie, nečakaj na termín. Linka dôvery Nezábudka má nonstop číslo 0800 800 566.', 'Pošli to niekomu, komu je teraz ťažko.', '#psycholog #dusevnezdravie', 'Rozhovor v dvoch kreslách, nad ním sa rozmotáva klbko.', 'Počet ambulancií klinickej psychológie v registroch krajov.'],
    ['detsky-kardiolog', 'dks', 'detskeSrdce', 79, 44, 'Šelest na srdci dieťaťa.<br>Ku komu ísť?', 'ambulancií detskej kardiológie je v', '#ff9fae', 'Pediater pri prehliadke počul šelest na srdci. U detí je častý a väčšinou neškodný, overí to detský kardiológ.', 'Čo býva súčasťou vyšetrenia:\n• počúvanie srdca a tlak\n• EKG\n• ultrazvuk srdca\n\nNič z toho nebolí. Dieťaťu to povedzte vopred.\n\nKeď dieťa pri námahe odpadne alebo mu modrejú pery, volaj 155.', 'Mali ste aj vy doma šelest, ktorý sa stratil?', '#deti #srdce', 'Dieťa drží červený balón v tvare srdca, lekár ho počúva.', 'Počet ambulancií detskej kardiológie v registroch krajov.'],
  ].map(([id, sc, odb, pocet, miest, nadpis, ciVeta, farba, uvod, rada, otazka, tag, alt, veta2]) => [id, (D) => {
    const h = D.odbory[odb], b = body(`d15-${sc}-2`), z = `Zdroj: e-VÚC, ${D.ambulancie.den}`;
    return {
      snimky: [
        { typ: 'g', obr: obr(`d15-${sc}-1`), nadpis, velkost: sc === 'dks' ? 78 : 86, html: velke(h.pocet, `${ciVeta} ${h.miest} mestách a\u00a0obciach`, { v: 180, y: 1060, f: farba, tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr(`d15-${sc}-2`), nadpis: `Najviac ich má<br>${h.kraje[0][0]} kraj`, velkost: 84, p: h.kraje.map(([k, v]) => [String(v), b[k][0] + ({ Prešovský: 70, Košický: 75, Bratislavský: 0 }[k] ?? 0), b[k][1] + ({ Prešovský: -10, Košický: 40 }[k] ?? 34), 42, '#fff', 1]), html: veta(veta2, 1080), zdroj: z },
      ],
      kontrola: h.pocet === pocet && h.miest === miest && h.kraje[0][1] > h.kraje[1][1],
      text: `${uvod}\n\nTakýchto ambulancií je na Slovensku ${h.pocet}, v ${h.miest} mestách a obciach:\n${h.kraje.map(([k, v]) => `• ${k} kraj: ${v}`).join('\n')}\n\n${rada}\n\n${otazka}\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: `${TAGY} ${tag}`,
      popisy: [`${alt} Ambulancií je ${h.pocet} v ${h.miest} mestách a obciach.`, `Mapa krajov podľa počtu ambulancií: ${h.kraje.map(([k, v]) => `${k} ${v}`).join(', ')}.`],
    };
  }])),
  'prerusene-dodavky': (D) => {
    const n = D.february2.prerusene, r = Math.round(n / 50) * 50, b = body('d15-pre-2'), z = `Zdroj: ŠÚKL a MZ SR, ${D.vypadky.den}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('d15-pre-1'), nadpis: 'Dodávka je prerušená.<br>Čo to znamená?', velkost: 78, html: velke(`asi ${r}`, 'hradených balení má na ŠÚKL-e hlásené prerušené dodávky', { v: 120, y: 1080, f: '#ffd27a', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('d15-pre-2'), nadpis: 'Skôr než prídeš<br>do lekárne', velkost: 88, p: [['zisti', 'stav na webe<br>ŠÚKL', '#8fe0ff'], ['zavolaj', 'lekáreň môže mať<br>ešte zásobu', '#7dffc0'], ['pýtaj si', 'náhradu s rovnakou<br>látkou', '#ffd27a']].map(([v, t2, f], i) => [STRED(`<b style="font-size:44px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 64, 30, '#fff']), html: veta('Prerušená neznamená zrušená. Dodávky sa môžu obnoviť.', 1140), zdroj: z },
      ],
      kontrola: n > 350 && n < 450,
      text: `Pri lieku svieti „prerušené dodávky“. Čo to znamená?\n\nVýrobca nahlásil Štátnemu ústavu pre kontrolu liečiv, že liek dočasne nedodáva. Lekárne ho však ešte môžu mať na sklade. Pri „zrušenej“ dodávke sa už s návratom nepočíta.\n\nK ${D.vypadky.den} mala prerušené dodávky zhruba ${r} balení z približne 4 500 hradených.\n\nČo urobiť:\n1. Nenechávaj si recept na posledný deň.\n2. Zavolaj vopred, či ho lekáreň má.\n3. Spýtaj sa na náhradu s rovnakou látkou.\n4. Keď nie je, obráť sa na lekára.\n\nStalo sa ti, že si liek zháňal po celom meste?\n\nZdroj: ŠÚKL a Ministerstvo zdravotníctva SR, k ${D.vypadky.den}, vlastný výpočet`,
      tagy: `${TAGY} #lieky #lekaren`,
      popisy: [`Regál v lekárni s prázdnym miestom a dodávka s liekmi. Prerušené dodávky má asi ${r} hradených balení.`, 'Tri kroky: zisti stav na webe ŠÚKL, zavolaj do lekárne, pýtaj si náhradu.'],
    };
  },
  'kolko-je-registracii': (D) => {
    const b = body('d15-reg-2'), z = 'Zdroj: ŠÚKL, Výročná správa 2025';
    return {
      snimky: [
        { typ: 'g', obr: obr('d15-reg-1'), nadpis: 'Koľko liekov má<br>na Slovensku registráciu', velkost: 76, html: velke('7 684', 'platných registrácií viedol ŠÚKL na konci roka 2025', { v: 150, y: 1075, f: '#8fe0ff', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('d15-reg-2'), nadpis: 'Hradené je asi<br>každé dvanáste balenie', velkost: 78, p: [['vyše 50 000', 'balení v databáze ŠÚKL', '#8fe0ff'], ['asi 4 500', 'v zozname hradených', '#7dffc0']].map(([v, t2, f], i) => [STRED(`<b style="font-size:54px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0] + (i ? 10 : -10), b[`d${i}`][1] + 74, 34, '#fff']), html: veta('Mnohé z ostatných sa u nás ani nepredávajú.', 1140), zdroj: `Zdroj: ŠÚKL, MZ SR, ${D.zoznam.den}` },
      ],
      kontrola: Math.round(53930 / D.february2.liekov) === 12,
      text: `Skôr než sa liek dostane do lekárne, musí mať registráciu. Úrad pri nej posúdi, či je účinný, bezpečný a kvalitný.\n\nNa konci roka 2025 bolo na Slovensku platných 7 684 registrácií.\n\nJeden liek máva viac síl a veľkostí, preto je balení v databáze oveľa viac, vyše 50-tisíc. Mnohé z nich sa u nás ani nepredávajú. V zozname, na ktorý prispieva poisťovňa, je približne 4 500 balení, teda asi každé dvanáste.\n\nTipol by si si, že ich je toľko?\n\nZdroj: ŠÚKL, Výročná správa 2025, a Ministerstvo zdravotníctva SR, zoznam platný od ${D.zoznam.den}, vlastný výpočet`,
      tagy: `${TAGY} #lieky #zaujimavosti`,
      popisy: ['Archív plný farebných zložiek a človek na rebríku. Platných registrácií je 7 684.', 'Vysoká kopa krabičiek a pri nej štyri krabičky: vyše 50 000 balení v databáze, asi 4 500 v zozname hradených.'],
    };
  },
  'inhalator-na-poukaz': (D) => {
    const [n, p] = D.february2.inhalacia, b = body('d15-inh-2'), z = `Zdroj: MZ SR, zoznam od ${D.february2.pomOd}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('d15-inh-1'), nadpis: 'Inhalátor pre dieťa<br>na poukaz', velkost: 86, html: velke(`${p.bez} z ${p.p}`, 'inhalačných prístrojov v zozname je bez doplatku', { v: 140, y: 1075, f: '#8fe0ff', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('d15-inh-2'), nadpis: 'Nadstavec alebo<br>prístroj', velkost: 88, p: [['nadstavec', `${n.p} druhov, ${n.bez} bez doplatku<br>jeden za rok`, '#8fe0ff'], ['prístroj', `${p.p} druhov bez doplatku<br>dýzový raz za 10 rokov`, '#7dffc0']].map(([v, t2, f], i) => [STRED(`<b style="font-size:44px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0] + (i ? 25 : -25), b[`d${i}`][1] + 66, 32, '#fff']), html: veta('Nadstavec sa nasadí na sprej a liek sa lepšie dostane do pľúc.', 1140), zdroj: z },
      ],
      kontrola: n.p === 23 && n.bez === 10 && p.p === 8 && p.bez === 8,
      text: `Dieťa má astmu alebo opakované zápaly priedušiek? Pomôcky na inhalovanie môže lekár predpísať na poukaz.\n\nNadstavec na sprej:\n• ${n.p} druhov, ${n.bez} bez doplatku\n• najvyšší doplatok ${eur(n.max)}\n• jeden za rok\n\nInhalačný prístroj:\n• ${p.p} druhov, všetky bez doplatku\n• dýzový raz za 10 rokov\n\nPoukaz píše alergológ alebo pľúcny lekár a prístroj musí vopred schváliť poisťovňa. Spýtaj sa naň skôr, než ho kúpiš za svoje.\n\nMáte doma inhalátor? Bol na poukaz?\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam zdravotníckych pomôcok platný od ${D.february2.pomOd}, vlastný výpočet`,
      tagy: `${TAGY} #astma #deti`,
      popisy: [`Veľký inhalačný nadstavec a rodina s lekárom. Všetkých ${p.p} prístrojov v zozname je bez doplatku.`, `Nadstavec: ${n.p} druhov, ${n.bez} bez doplatku. Prístroj: ${p.p} druhov bez doplatku.`],
    };
  },
  'lupa-na-poukaz': (D) => {
    const { lupy: l, dalekohlady: d } = D.february2, b = body('d15-lup-2'), z = `Zdroj: MZ SR, zoznam od ${D.february2.pomOd}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('d15-lup-1'), nadpis: 'Nevidíš na noviny<br>ani s okuliarmi?', velkost: 86, html: velke(`${l.bez} z ${l.p}`, 'lúp v zozname pomôcok je bez doplatku', { v: 140, y: 1075, f: '#7dffc0', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('d15-lup-2'), nadpis: 'Čo môže byť<br>na poukaz', velkost: 88, p: [['lupa', `${l.bez} z ${l.p} bez doplatku<br>raz za 3 roky`, '#8fe0ff'], ['ďalekohľad', `${d.bez} z ${d.p} bez doplatku<br>raz za 5 rokov`, '#ffd27a']].map(([v, t2, f], i) => [STRED(`<b style="font-size:44px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 56, 32, '#fff']), html: veta('Pri slabom zraku, keď okuliare nestačia. Predpíše očný lekár.', 1140), zdroj: z },
      ],
      kontrola: l.p === 22 && l.bez === 14 && d.p === 8 && d.bez === 7,
      text: `Babka už neprečíta noviny ani s okuliarmi? Lupu môže dostať na poukaz.\n\n• lupy: ${l.p} druhov, ${l.bez} bez doplatku, raz za 3 roky\n• ďalekohľadové systémy na čítanie či pozeranie do diaľky: ${d.p} druhov, ${d.bez} bez doplatku, raz za 5 rokov\n\nPodmienkou je slabý zrak aj s okuliarmi, zraková ostrosť pod 0,3. Zmeria ju a pomôcku predpíše očný lekár.\n\nMnohí o tejto možnosti nevedia. Povedz o nej doma.\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam zdravotníckych pomôcok platný od ${D.february2.pomOd}, vlastný výpočet`,
      tagy: `${TAGY} #zrak #seniori`,
      popisy: [`Starší človek pri stole, veľká lupa zväčšuje noviny. Bez doplatku je ${l.bez} z ${l.p} lúp.`, `Lupa: ${l.bez} z ${l.p} bez doplatku. Ďalekohľad: ${d.bez} z ${d.p} bez doplatku.`],
    };
  },
  'infektolog-pred-cestou': (D) => {
    const h = D.odbory.infekt, b = body('d15-inf-2'), z = `Zdroj: e-VÚC, ${D.ambulancie.den}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('d15-inf-1'), nadpis: 'Letíš do trópov?<br>Najprv k infektológovi', velkost: 78, html: velke(h.pocet, `ambulancií infektológie je v ${h.miest} mestách a obciach`, { v: 180, y: 1060, f: '#7dffc0', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('d15-inf-2'), nadpis: 'Kde je najbližšia', velkost: 96, p: [['Bratislava', 95, 88], ['Trenčín', -35, -80], ['Martin', 25, -88], ['Banská Bystrica', 40, 84], ['Košice', 10, 84]].map(([m, x, y]) => [`${m} ${h.mesta.find((q) => q[0] === m)[1]}`, b[m][0] + x, b[m][1] + y, 30, '#fff', 1]), html: veta(`Lietadlo je v každom meste, kde infektológ ordinuje. Najviac ambulancií má ${h.kraje[0][0]} kraj.`, 1060), zdroj: z },
      ],
      kontrola: h.pocet === 57 && h.miest === 28 && h.kraje[0][0] === 'Košický',
      text: `Dovolenka v exotike začína očkovaním. S prípravou začni aspoň šesť týždňov pred cestou, niektoré vakcíny sa dávajú vo viacerých dávkach.\n\nPoradí ti infektológ. Ambulancií infektológie je na Slovensku ${h.pocet}, v ${h.miest} mestách a obciach. Vopred zavolaj, či robia aj očkovanie pred cestou, a spýtaj sa na cenu, vakcíny na cesty si väčšinou platíš.\n\nVezmi si:\n• kam presne ideš a na ako dlho\n• očkovací preukaz\n• zoznam liekov, ktoré berieš\n\nKeď po návrate dostaneš horúčku, povedz lekárovi, kde si bol.\n\nKam sa chystáš ty?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: `${TAGY} #cestovanie #ockovanie`,
      popisy: [`Glóbus, palma, kufor a lekár s injekciou. Ambulancií infektológie je ${h.pocet}.`, `Mapa Slovenska s lietadlami v ${h.miest} mestách a obciach, kde ordinuje infektológ.`],
    };
  },
  'den-zriedkavych-chorob': (D) => {
    const h = D.odbory.genetik, b = body('d15-zri-2'), z = `Zdroj: e-VÚC, ${D.ambulancie.den}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('d15-zri-1'), nadpis: 'Dnes je Deň<br>zriedkavých chorôb', velkost: 88, html: velke(h.pocet, `ambulancií lekárskej genetiky na Slovensku pátra po ich príčine`, { v: 180, y: 1060, f: '#ffb0d0', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('d15-zri-2'), nadpis: `Nájdeš ich<br>v ${h.miest} mestách`, velkost: 92, p: [['Bratislava', 68, 56], ['Nitra', 100, 40], ['Martin', 20, -150], ['Banská Bystrica', 60, 50], ['Košice', 10, 54]].map(([m, x, y]) => [`${m} ${h.mesta.find((q) => q[0] === m)[1]}`, b[`o_${m}`][0] + x, b[`o_${m}`][1] + y, 30, '#fff', 1]), html: veta(`Najviac v Bratislave, ${h.mesta[0][1]}. Genetik zistí, či je choroba dedičná.`, 1080), zdroj: z },
      ],
      kontrola: h.pocet === 43 && h.miest === 13 && h.mesta[0][0] === 'Bratislava',
      text: `Každá z nich je vzácna, no spolu ich sú tisíce. Zriedkavé choroby majú svoj deň, vždy posledný deň februára.\n\nVäčšina z nich má pôvod v génoch, preto k diagnóze často vedie cesta cez lekárskeho genetika. Ambulancií lekárskej genetiky je na Slovensku ${h.pocet}:\n\n${h.mesta.map(([m, p]) => `• ${m}${p > 1 ? `: ${p}` : ''}`).join('\n')}\n\nNa vyšetrenie ťa pošle lekár. Pomôže mu, keď vieš, aké choroby mali rodičia a starí rodičia.\n\nPoznáš niekoho so zriedkavou chorobou? Zdieľaj, nech o nej vie viac ľudí.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: `${TAGY} #zriedkavechoroby #genetika`,
      popisy: [`Farebná závitnica DNA a ľudia so srdiečkami. Ambulancií lekárskej genetiky je ${h.pocet}.`, `Mapa Slovenska so ${h.miest} mestami, kde je lekárska genetika.`],
    };
  },
  // Doplatky na 1. až 14. marca 2027 (scény marec-1-doplatky.py). Po novom zozname pomôcok (1. 4.) prepočítať orteza-na-koleno a polohovacia-postel.
  'volno-k-lekarovi': () => {
    const b = body('m1-vol-2'), z = 'Zdroj: Zákonník práce, § 141';
    return {
      snimky: [
        { typ: 'g', obr: obr('m1-vol-1'), nadpis: 'Musíš k lekárovi<br>cez prácu?', velkost: 92, html: velke('7 dní', 'plateného voľna za rok máš na vlastné vyšetrenie', { v: 140, y: 1075, f: '#7dffc0', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('m1-vol-2'), nadpis: 'Platené voľno<br>dostaneš aj na toto', velkost: 84, p: [['vyšetrenie', '7 dní<br>za rok', '#8fe0ff'], ['sprievod', 'blízkeho, ďalších<br>7 dní za rok', '#ffd27a'], ['tehotenstvo', 'prehliadky,<br>koľko treba', '#7dffc0']].map(([v, t2, f], i) => [STRED(`<b style="font-size:40px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 66, 34, '#fff']), html: veta('Platí, keď sa vyšetrenie nedá vybaviť mimo pracovného času.', 1110), zdroj: z },
      ],
      text: `Ordinácia má otvorené presne vtedy, keď si v práci. Na vyšetrenie máš nárok na platené voľno.\n\n• vlastné vyšetrenie alebo ošetrenie: najviac 7 dní za kalendárny rok\n• sprevádzanie člena rodiny, napríklad dieťaťa alebo rodiča: ďalších 7 dní\n• preventívne prehliadky v tehotenstve: potrebný čas navyše\n\nVoľno patrí na čas, ktorý naozaj treba, nie automaticky na celý deň. Podmienkou je, že sa vyšetrenie nedalo vybaviť mimo pracovného času. Keď sedem dní na vlastné vyšetrenia miniete, zamestnávateľ musí dať voľno aj ďalej, už však bez náhrady mzdy.\n\nOsamelý rodič dieťaťa do 15 rokov má na jeho sprevádzanie ešte 7 dní navyše.\n\nV ordinácii si pýtaj potvrdenie o návšteve. Ulož si príspevok, zíde sa.\n\nZdroj: Zákonník práce č. 311/2001 Z. z., § 141 ods. 2`,
      tagy: `${TAGY} #praca #zakonnikprace`,
      popisy: ['Kancelária s kalendárom, na ktorom svieti sedem dní, a zamestnanec odchádzajúci k lekárovi. Na vlastné vyšetrenie je 7 dní plateného voľna za rok.', 'Tri podstavce: vlastné vyšetrenie 7 dní, sprievod blízkeho 7 dní, prehliadky v tehotenstve koľko treba.'],
    };
  },
  'skratky-v-sprave': () => {
    const b = body('m1-spr-2'), z = 'Zdroj: nemocnica AGEL Komárno';
    return {
      snimky: [
        { typ: 'g', obr: obr('m1-spr-1'), nadpis: 'Čo znamenajú skratky<br>v lekárskej správe?', velkost: 78, html: TMA + veta('<b style="color:#ffb0b8">OA</b> čo si mal v živote ty, <b style="color:#8fe0ff">RA</b> choroby v rodine, <b style="color:#7dffc0">LA</b> tvoje lieky, <b style="color:#ffd27a">AA</b> alergie.', 1080), zdroj: z },
        { typ: 'g', obr: obr('m1-spr-2'), nadpis: 'Tri skratky,<br>ktoré nájdeš často', velkost: 88, p: [['bpn', 'bez chorobného<br>nálezu', '#8fe0ff'], ['st. p.', 'stav po<br>úraze, operácii', '#ffd27a'], ['TK', 'tlak<br>krvi', '#7dffc0']].map(([v, t2, f], i) => [STRED(`<b style="font-size:54px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 72, 34, '#fff']), html: veta('Skratka bpn je dobrá správa. Lekár nič chorobné nenašiel.', 1110), zdroj: z },
      ],
      text: `Prídeš domov od lekára, čítaš správu a je plná skratiek. Tu sú tie najčastejšie:\n\n• OA: osobná anamnéza, teda choroby a operácie, ktoré máš za sebou\n• RA: rodinná anamnéza, choroby rodičov a súrodencov\n• LA: lieky, ktoré berieš\n• AA: alergie\n• TO: terajšie ochorenie\n• TK: tlak krvi, P: pulz\n• KO: krvný obraz\n• st. p.: stav po, napríklad po operácii\n• bpn: bez patologického nálezu, teda v poriadku\n• p. o.: ústami\n\nJednotný zoznam pre celé Slovensko nie je a niektoré skratky majú viac významov. Keď niečomu nerozumieš, spýtaj sa lekára, vysvetlenie ti má podať zrozumiteľne.\n\nKtorú skratku si musel lúštiť ty?\n\nZdroj: zoznam skratiek používaných v lekárskych správach, nemocnica AGEL Komárno`,
      tagy: `${TAGY} #lekar #pacient`,
      popisy: ['Veľká lekárska správa so skratkami OA, RA, LA a AA, pred ňou lupa, pacient a lekár.', 'Tri podstavce: bpn znamená bez chorobného nálezu, st. p. znamená stav po úraze či operácii, TK je tlak krvi.'],
    };
  },
  'skrining-sluchu': () => {
    const b = body('m1-slu-2'), z = 'Zdroj: Pediatria pre prax, 1/2011';
    return {
      snimky: [
        { typ: 'g', obr: obr('m1-slu-1'), nadpis: 'Sluch sa skontroluje<br>už v pôrodnici', velkost: 84, html: TMA + veta('Bábätku vložia do uška malú sondu. Nebolí to a väčšinou pritom spí.', 1092), zdroj: z },
        { typ: 'g', obr: obr('m1-slu-2'), nadpis: 'Približne jedno<br>dieťa z tisíca', velkost: 92, p: [['trvalá porucha sluchu', b.d0[0], b.d0[1] - 60, 36, '#ffe88a', 1]], html: veta('nepočuje dobre na obe uši. Keď sa na to príde včas, dá sa pomôcť.', 1080), zdroj: z },
      ],
      text: `Dnes je Svetový deň sluchu. Vedel si, že sluch sa na Slovensku kontroluje už novorodencom?\n\nVyšetrenie je povinné od 1. mája 2006. Sestra vloží bábätku do uška malú sondu, tá vydá tichý zvuk a zmeria, či naň ucho odpovie. Trvá to chvíľu a nebolí to.\n\nTrvalú poruchu sluchu na oboch ušiach má približne jedno dieťa z tisíca. Vďaka skríningu sa na ňu príde skôr, a to rozhoduje o tom, ako sa dieťa naučí hovoriť.\n\nKeď prvé meranie nevyjde, ešte to neznamená poruchu. Príčinou môže byť aj plodová voda v uchu, preto sa vyšetrenie zopakuje. Na opakovaný termín však určite choď.\n\nVieš, ako dopadlo vyšetrenie tvojho dieťaťa? Pozri sa do správy z pôrodnice.\n\nZdroj: Pediatria pre prax, Skríning sluchu novorodencov, 1/2011`,
      tagy: `${TAGY} #sluch #babatko`,
      popisy: ['Novorodenec spí v postieľke, v uchu má malú sondu a sestra drží prístroj.', 'Tisíc guličiek, jedna z nich svieti na žlto. Približne jedno dieťa z tisíca má trvalú poruchu sluchu na oboch ušiach.'],
    };
  },
  'orteza-na-koleno': (D) => {
    const { koleno: k, clenok: c } = D.marec, b = body('m1-kol-2'), z = `Zdroj: MZ SR, zoznam od ${D.february2.pomOd}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('m1-kol-1'), nadpis: 'Ortéza na koleno<br>býva bez doplatku', velkost: 88, html: velke(`${k.bez} z ${k.p}`, 'druhov v zozname máš na poukaz bez doplatku', { v: 130, y: 1075, f: '#7dffc0', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('m1-kol-2'), nadpis: 'Koleno a členok,<br>dva rôzne doplatky', velkost: 88, p: [['koleno', k, '#7dffc0'], ['členok', c, '#8fe0ff']].map(([v, h, f], i) => [STRED(`<b style="font-size:46px;color:${f}">${v}</b><br>${h.bez} z ${h.p} bez doplatku<br>najviac ${eur(h.max)}`), b[`d${i}`][0] + [-40, 40][i], b[`d${i}`][1] + 72, 34, '#fff']), html: veta('Typ ortézy určí lekár. Na cenu sa ho spýtaj ešte pred poukazom.', 1110), zdroj: z },
      ],
      kontrola: k.p === 142 && k.bez === 103 && c.p === 71 && c.bez === 33,
      text: `Koniec lyžovačky, vykrútené koleno a lekár ti napíše poukaz na ortézu. Koľko za ňu zaplatíš?\n\nV zozname pomôcok je:\n• ${k.p} druhov ortéz na koleno, ${k.bez} bez doplatku, najvyšší doplatok je ${eur(k.max)}\n• ${c.p} druhov ortéz na členok, ${c.bez} bez doplatku, najvyšší doplatok je ${eur(c.max)}\n\nRozdiel je v type. Mäkká bandáž drží koleno v teple a spevní ho, pevná ortéza s kĺbom obmedzí pohyb po operácii. Ktorú potrebuješ, určí lekár.\n\nPredpíše ju väčšinou ortopéd, chirurg alebo úrazový chirurg. Skôr než odídeš z ordinácie, spýtaj sa, či existuje aj rovnaký typ bez doplatku.\n\nMal si už niekedy ortézu? Koľko stála?\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam zdravotníckych pomôcok platný od ${D.february2.pomOd}, vlastný výpočet`,
      tagy: `${TAGY} #koleno #lyzovanie`,
      popisy: [`Koleno s ortézou na podstavci, vedľa neho lyžiar a lekár. Bez doplatku je ${k.bez} zo ${k.p} druhov.`, `Dva podstavce: koleno ${k.bez} zo ${k.p} druhov bez doplatku, členok ${c.bez} zo ${c.p} druhov bez doplatku.`],
    };
  },
  'ucet-poistenca': () => {
    const b = body('m1-uce-2'), z = 'Zdroj: zákon č. 581/2004 Z. z., § 16';
    return {
      snimky: [
        { typ: 'g', obr: obr('m1-uce-1'), nadpis: 'Koľko za teba<br>zaplatila poisťovňa?', velkost: 84, html: TMA + veta('Uvidíš to v účte poistenca. Nájdeš ho v appke alebo na webe svojej poisťovne.', 1092), zdroj: `${z}. Obrazovka je ukážka.` },
        { typ: 'g', obr: obr('m1-uce-2'), nadpis: 'Čo v ňom nájdeš', velkost: 104, p: [['vyšetrenia', 'kto, kedy<br>a za koľko', '#8fe0ff'], ['lieky', 'čo sa vydalo<br>na tvoj recept', '#ffd27a'], ['nemocnica', 'koľko stál<br>tvoj pobyt', '#7dffc0']].map(([v, t2, f], i) => [STRED(`<b style="font-size:42px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 66, 34, '#fff']), html: veta('Vidíš tam niečo, čo sa nestalo? Ozvi sa poisťovni.', 1110), zdroj: z },
      ],
      text: `Každá návšteva lekára, recept aj operácia niečo stojí, len ten účet nevidíš. Pozrieť si ho však môžeš.\n\nPoisťovňa ti musí na požiadanie sprístupniť účet poistenca. Je v ňom, aká starostlivosť sa na teba vykázala a koľko za ňu zaplatila. Najrýchlejšie ho nájdeš v appke alebo na webe svojej poisťovne.\n\nNačo je dobrý:\n• overíš si, či ti lekár nevykázal niečo, čo sa nestalo\n• nájdeš, kedy si bol na poslednej prehliadke\n• skontroluješ, čo sa vydalo na tvoj recept\n\nKeď niečo nesedí, napíš poisťovni, nech to preverí. Môže ísť aj o obyčajný omyl.\n\nPozrel si sa už niekedy, koľko stálo tvoje zdravie?\n\nZdroj: zákon č. 581/2004 Z. z. o zdravotných poisťovniach, § 16`,
      tagy: `${TAGY} #poistovna #pacient`,
      popisy: ['Notebook s účtom poistenca, pred ním mince, pacient a lekár. Obrazovka je vymyslená ukážka.', 'Tri podstavce: lekár, škatuľky liekov a nemocnica. V účte nájdeš vyšetrenia, lieky aj pobyt v nemocnici.'],
    };
  },
  'kliest-ako-vybrat': () => {
    const b = body('m1-kli-2'), z = 'Zdroj: ÚVZ SR, 14. 5. 2025';
    return {
      snimky: [
        { typ: 'g', obr: obr('m1-kli-1'), nadpis: 'Kliešť v koži.<br>Ako ho dostať von?', velkost: 92, html: TMA + veta('Chyť ho pinzetou tesne pri koži. Bez oleja a bez stláčania.', 1092), zdroj: z },
        { typ: 'g', obr: obr('m1-kli-2'), nadpis: 'Tri kroky', velkost: 120, p: [['1. vytiahni', 'kývavo a kolmo,<br>nekrúť ním', '#7dffc0'], ['2. vydezinfikuj', 'ranku<br>aj pinzetu', '#8fe0ff'], ['3. zapíš dátum', 'mesiac sleduj<br>kožu', '#ffd27a']].map(([v, t2, f], i) => [STRED(`<b style="font-size:33px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 64, 33, '#fff']), html: veta('Červený kruh alebo horúčka? Choď k lekárovi.', 1120), zdroj: z },
      ],
      text: `Prvé teplé dni, prvé prechádzky a s nimi aj kliešte. Ulož si tento postup:\n\n1. Chyť kliešťa pinzetou čo najbližšie ku koži.\n2. Ťahaj ho kývavým pohybom kolmo von. Nekrúť ním a nestláčaj mu telo.\n3. Ranku vydezinfikuj.\n4. Zapíš si dátum a miesto na tele.\n\nNepoužívaj olej, krém ani masť. Kliešť pri nich môže do rany vypustiť viac nákazy.\n\nMiesto sleduj aspoň mesiac. Keď sa na koži objaví červený kruh alebo ťa chytí horúčka, bolesť hlavy či kĺbov, choď k lekárovi a povedz mu, kedy si kliešťa mal.\n\nPo prechádzke skontroluj aj deti, najmä za ušami a vo vlasoch.\n\nMal si už tento rok kliešťa?\n\nZdroj: Úrad verejného zdravotníctva SR, 14. 5. 2025`,
      tagy: `${TAGY} #kliest #priroda`,
      popisy: ['Obrovský kliešť na koži, pinzeta ho drží pri hlave. Okolo stoja človek a lekár.', 'Tri kroky: kliešťa vytiahni kolmo von, ranku vydezinfikuj a zapíš si dátum do kalendára.'],
    };
  },
  'dlhodobe-osetrovne': () => {
    const b = body('m1-ose-2'), z = 'Zdroj: zákon č. 461/2003 Z. z., § 39';
    return {
      snimky: [
        { typ: 'g', obr: obr('m1-ose-1'), nadpis: 'Staráš sa doma<br>o ťažko chorého?', velkost: 92, html: velke('90 dní', 'môžeš dostávať dlhodobé ošetrovné', { v: 150, y: 1070, f: '#ffd27a', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('m1-ose-2'), nadpis: 'O 90 dní sa viete<br>v rodine podeliť', velkost: 88, html: veta('Jeden štvorec je jeden deň. Vystriedať sa môžete najskôr po 30 dňoch.', 1100), zdroj: z },
      ],
      text: `Mama príde po vážnej operácii domov a niekoľko týždňov sa o seba nepostará. Kto pri nej ostane, môže dostať dlhodobé ošetrovné.\n\nPlatí to, keď chorý ležal v nemocnici aspoň päť dní po sebe a doma bude potrebovať starostlivosť najmenej 30 dní, alebo keď je na konci života. Potvrdí to lekár.\n\n• vypláca sa najviac 90 dní\n• výška je 55 percent denného vymeriavacieho základu, teda sumy, z ktorej sa ráta aj nemocenské\n• v rodine sa môžete vystriedať, najskôr však po 30 dňoch\n\nDlhodobé ošetrovné môže dostať rodič, dieťa, súrodenec, manžel či manželka alebo nevesta a zať. Musí byť nemocensky poistený a starať sa osobne a celý deň.\n\nNemýľ si ho s krátkodobým ošetrovným, ktoré sa vypláca napríklad pri chorom dieťati najviac 14 dní.\n\nPošli príspevok tomu, kto sa práve o niekoho stará.\n\nZdroj: zákon č. 461/2003 Z. z. o sociálnom poistení, § 39 až 41`,
      tagy: `${TAGY} #osetrovne #rodina`,
      popisy: ['Senior leží doma v polohovacej posteli a blízky človek mu nesie čaj a ovocie. Dlhodobé ošetrovné je najviac 90 dní.', 'Deväťdesiat štvorcov v troch farbách po tridsať, pri každej farbe iný člen rodiny.'],
    };
  },
  'mdz-lekarky': () => {
    const b = body('m1-mdz-2'), z = 'Zdroj: NCZI, koniec roka 2024', zien = 14579, muzov = 9790;
    return {
      snimky: [
        { typ: 'g', obr: obr('m1-mdz-1'), nadpis: 'Šesť z desiatich<br>lekárov sú ženy', velkost: 92, html: TMA + veta('Všetko najlepšie k MDŽ všetkým lekárkam, sestrám aj lekárničkám.', 1092), zdroj: z },
        { typ: 'g', obr: obr('m1-mdz-2'), nadpis: 'Koľko ich<br>na Slovensku je', velkost: 96, p: [[zien, 'lekárok<br>a zubárok', '#ffb0d0'], [muzov, 'lekárov<br>a zubárov', '#8fe0ff']].map(([v, t2, f], i) => [STRED(`<b style="font-size:58px;color:${f}">${cis(v)}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 78, 36, '#fff']), html: veta('Výška stĺpcov ukazuje skutočný pomer.', 1130), zdroj: z },
      ],
      kontrola: Math.round((100 * zien) / (zien + muzov)) === 60,
      text: `Šesť z desiatich lekárov na Slovensku sú ženy.\n\nNa konci roka 2024 pracovalo v zdravotníctve ${cis(zien)} lekárok a zubárok a ${cis(muzov)} lekárov a zubárov. Zubári sú v číslach spolu s lekármi.\n\nDnes je MDŽ. Napíš do komentára krstné meno lekárky, sestry alebo lekárničky, ktorej chceš poďakovať, a označ niekoho, koho poteší.\n\nVšetko najlepšie.\n\nZdroj: Národné centrum zdravotníckych informácií, pracovníci v zdravotníctve k 31. 12. 2024, vlastný výpočet podielu`,
      tagy: `${TAGY} #mdz #lekarka`,
      popisy: ['Šesť lekárok vpredu a štyria lekári vzadu, okolo nich tulipány.', `Dva stĺpce v skutočnom pomere: ${cis(zien)} lekárok a zubárok, ${cis(muzov)} lekárov a zubárov.`],
    };
  },
  'farby-na-urgente': () => {
    const b = body('m1-far-2'), z = 'Zdroj: Nemocnica Michalovce, 2023';
    return {
      snimky: [
        { typ: 'g', obr: obr('m1-far-1'), nadpis: 'Prečo na urgente<br>niekto predbehne?', velkost: 88, html: TMA + veta('Nejde sa podľa poradia, ale podľa toho, kto je na tom najhoršie.', 1092), zdroj: z },
        { typ: 'g', obr: obr('m1-far-2'), nadpis: 'Päť farieb,<br>päť rýchlostí', velkost: 92, hore: 90, p: [['hneď', 0], ['do 10 minút', 1], ['do 60 minút', 2], ['do 120 minút', 3], ['do 240 minút', 4]].map(([t2, i]) => [STRED(`<b style="font-size:${40 + i * 2}px;color:#06101c">${t2}</b>`), b[`d${i}`][0], b[`d${i}`][1], 40, '#06101c']), html: veta('Farby aj časy má každá nemocnica trochu iné.', 1150), zdroj: z },
      ],
      text: `Sedíš na urgente druhú hodinu a zrazu zavolajú niekoho, kto práve prišiel. Nie je to protekcia.\n\nNa urgentnom príjme sestra každého najprv posúdi a zaradí podľa závažnosti. Takto to má rozdelené jedna zo slovenských nemocníc:\n\n🔴 červená: ide hneď\n🟠 oranžová: do 10 minút\n🟡 žltá: do 60 minút\n🟢 zelená: do 120 minút\n🔵 modrá: do 240 minút\n\nInde sa farby aj časy môžu líšiť. Keď sa ti pri čakaní priťaží, povedz to sestre hneď, môže ťa preradiť.\n\nS bežnou chorobou patríš k svojmu lekárovi a večer na pohotovosť, tam to väčšinou pôjde rýchlejšie.\n\nAko dlho si na urgente čakal ty?\n\nZdroj: materiál o urgentnom príjme, Nemocnica Michalovce, 2023`,
      tagy: `${TAGY} #urgent #nemocnica`,
      popisy: ['Urgentný príjem, päť ľudí v piatich farbách a sestra s tabletom. Červený ide prvý.', 'Päť farebných pruhov: červený hneď, oranžový do 10 minút, žltý do 60, zelený do 120 a modrý do 240 minút.'],
    };
  },
  'polohovacia-postel': (D) => {
    const { postel: p, chodulky: c } = D.marec, b = body('m1-pos-2'), z = `Zdroj: MZ SR, zoznam od ${D.february2.pomOd}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('m1-pos-1'), nadpis: 'Aj posteľ môže<br>byť na poukaz', velkost: 92, html: velke(`${p.bez} z ${p.p}`, 'polohovacích postelí v zozname je bez doplatku', { v: 140, y: 1075, f: '#7dffc0', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('m1-pos-2'), nadpis: 'Čo pomôže<br>pri starostlivosti doma', velkost: 80, p: [['posteľ', p, '#7dffc0'], ['chodúľka', c, '#ffd27a']].map(([v, h, f], i) => [STRED(`<b style="font-size:46px;color:${f}">${v}</b><br>${h.bez} z ${h.p} bez doplatku<br>najviac ${eur(h.max)}`), b[`d${i}`][0] + [-20, 20][i], b[`d${i}`][1] + 72, 34, '#fff']), html: veta('Na posteľ je nárok raz za 10 rokov. Predpíše ju lekár a schvaľuje poisťovňa.', 1110), zdroj: z },
      ],
      kontrola: p.p === 16 && p.bez === 10 && c.p === 63 && c.bez === 21,
      text: `Keď niekto doma dlho leží, obyčajná posteľ nestačí. Polohovacia zdvihne chrbát aj nohy a opatrovateľovi ušetrí chrbticu. Kúpiť ju väčšinou nemusíš.\n\nV zozname pomôcok je ${p.p} druhov postelí. Bez doplatku ${p.bez}, pri najdrahšej sa dopláca ${eur(p.max)}. Nárok je raz za 10 rokov.\n\nA keď sa chorý už postaví, príde vhod chodúľka: ${c.p} druhov, ${c.bez} bez doplatku, najviac ${eur(c.max)}.\n\nAko na to: povedz lekárovi, čo chorý doma nezvládne. Lekár vypíše poukaz a posteľ ešte schvaľuje poisťovňa. S poukazom ideš do výdajne zdravotníckych pomôcok a spýtaj sa aj na dovoz.\n\nStará sa niekto z tvojich známych o chorého doma? Pošli mu to.\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam zdravotníckych pomôcok platný od ${D.february2.pomOd}, vlastný výpočet`,
      tagy: `${TAGY} #opatrovanie #seniori`,
      popisy: [`Izba s polohovacou posteľou so zdvihnutým chrbtom. Bez doplatku je ${p.bez} zo ${p.p} druhov.`, `Dva podstavce: posteľ ${p.bez} zo ${p.p} bez doplatku, chodúľka ${c.bez} zo ${c.p} bez doplatku.`],
    };
  },
  autolekarnicka: () => {
    const b = body('m1-aut-2'), z = 'Zdroj: vyhláška č. 134/2018 Z. z.';
    return {
      snimky: [
        { typ: 'g', obr: obr('m1-aut-1'), nadpis: 'Kedy si naposledy<br>otvoril lekárničku?', velkost: 84, html: TMA + veta('V aute ju musíš mať. Skontroluj, či v nej nič nechýba a neprešla záruka.', 1092), zdroj: z },
        { typ: 'g', obr: obr('m1-aut-2'), nadpis: 'Čo v nej má byť', velkost: 104, p: [['na krv', 'obväzy, kompresy,<br>šatky', '#8fe0ff'], ['na ochranu', '2 páry rukavíc,<br>rúško, nožnice', '#ffb98a'], ['na rany', 'izotermická fólia,<br>náplasti', '#7dffc0']].map(([v, t2, f], i) => [STRED(`<b style="font-size:40px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 64, 31, '#fff']), html: veta('Celý zoznam pre osobné auto je v texte. Ulož si ho.', 1120), zdroj: z },
      ],
      text: `Autolekárnička leží v kufri roky. Keď ju potrebuješ, má byť v poriadku. Toto v nej má byť v osobnom aute:\n\n• 4 elastické obväzy\n• 2 hotové obväzy s vankúšikom a 2 ovínadlá\n• kompresy, dve veľkosti\n• 2 trojrohé šatky\n• 10 náplastí s vankúšikom, 8 tampónov a náplasť na cievke\n• 2 páry rukavíc, rúško a 4 dezinfekčné utierky\n• izotermická fólia, nožnice a 6 zatváracích špendlíkov\n\nObal má byť oranžový s bielym krížom. Čo sa minulo alebo je po záruke, dokúpiš v lekárni aj jednotlivo.\n\nLekárničku vozíš najmä pre seba a svoju rodinu. Pozri sa do nej ešte dnes.\n\nČo ti v nej chýbalo?\n\nZdroj: vyhláška Ministerstva dopravy a výstavby SR č. 134/2018 Z. z., príloha č. 2`,
      tagy: `${TAGY} #auto #prvapomoc`,
      popisy: ['Veľká oranžová autolekárnička s bielym krížom, vedľa nej modré auto.', 'Tri podstavce: obväzy na krv, rukavice na ochranu, zlatá izotermická fólia a náplasť na teplo a rany.'],
    };
  },
  'volno-darcu-krvi': () => {
    const b = body('m1-dar-2'), z = 'Zdroj: Zákonník práce, § 138';
    return {
      snimky: [
        { typ: 'g', obr: obr('m1-dar-1'), nadpis: 'Ideš darovať krv<br>v pracovný deň?', velkost: 88, html: TMA + veta('Zamestnávateľ ti dá voľno a zaplatí ho.', 1110), zdroj: z },
        { typ: 'g', obr: obr('m1-dar-2'), nadpis: 'Voľno je<br>na tri veci', velkost: 104, p: [['cesta', 'na odber<br>a späť', '#8fe0ff'], ['odber', 'krvi alebo<br>plazmy', '#ff9fa8'], ['oddych', 'koľko<br>potrebuješ', '#7dffc0']].map(([v, t2, f], i) => [STRED(`<b style="font-size:46px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 66, 34, '#fff']), html: veta('Oddych môže lekár predĺžiť, spolu najviac do 96 hodín od cesty na odber.', 1110), zdroj: z },
      ],
      text: `Darovaním krvi pomôžeš niekomu, koho nikdy nestretneš. A nemusíš si naň brať dovolenku.\n\nZamestnávateľ ti dá voľno s náhradou mzdy na:\n• cestu na odber a späť\n• samotný odber krvi alebo plazmy\n• zotavenie po ňom, ak zasahuje do pracovného času\n\nLekár môže podľa odberu a tvojho stavu čas na zotavenie predĺžiť, najviac však do 96 hodín od nástupu cesty. Pracovného času sa týka len to, čo do neho naozaj zasahuje.\n\nKeď k odberu napokon nedôjde, napríklad pre nízke železo, patrí ti voľno za čas, ktorý si preukázateľne potreboval.\n\nV práci to oznám vopred a prines potvrdenie z odberu.\n\nKoľkokrát si už daroval? Napíš do komentára, poďakujeme sa.\n\nZdroj: Zákonník práce č. 311/2001 Z. z., § 138`,
      tagy: `${TAGY} #darcakrvi #praca`,
      popisy: ['Darca v kresle na odbere, na stojane visí vak s krvou, vedľa stojí sestra.', 'Tri podstavce: auto ako cesta, vak s krvou ako odber a kreslo ako oddych. Na všetko je platené voľno.'],
    };
  },
  'pamat-u-seniorov': (D) => {
    const h = D.marec.gerontopsych, b = body('m1-pam-2'), z = `Zdroj: e-VÚC, ${D.ambulancie.den}`, P = { Bratislava: [-10, 84], Pezinok: [10, -66], Trenčín: [-20, -74], 'Veľké Zálužie': [-20, -86], Nitra: [70, -60], Komárno: [20, 84], Levice: [80, 70], 'Nová Baňa': [110, -60] };
    return {
      snimky: [
        { typ: 'g', obr: obr('m1-pam-1'), nadpis: 'Rodič zabúda<br>čoraz viac', velkost: 100, html: TMA + veta('Začnite u jeho všeobecného lekára. Pomôcť môže aj gerontopsychiater, teda psychiater pre seniorov.', 1080), zdroj: z },
        { typ: 'g', obr: obr('m1-pam-2'), nadpis: `Len ${h.pocet} ambulancií<br>na celom Slovensku`, velkost: 84, p: h.mesta.map(([m, p]) => [`${m}${p > 1 ? ` ${p}` : ''}`, b[`o_${m}`][0] + P[m][0], b[`o_${m}`][1] + P[m][1], 30, '#fff', 1]), html: veta('Pomôže aj neurológ alebo psychiater, tých je oveľa viac.', 1090), zdroj: z },
      ],
      kontrola: h.pocet === 9 && h.miest === 8 && h.mesta.every(([m]) => P[m]),
      text: `Mama sa trikrát spýta na to isté, otec zablúdi cestou z obchodu. Je to ešte vek, alebo už choroba?\n\nVarovné znaky, s ktorými sa oplatí ísť k lekárovi:\n• zabúda nedávne udalosti, staré si pamätá\n• stráca sa na známych miestach\n• nezvláda veci, ktoré robil roky, napríklad účty\n• zmenila sa mu povaha alebo nálada\n\nZačni u jeho všeobecného lekára. Zabúdanie môže mať aj príčinu, ktorá sa dá liečiť, napríklad chorú štítnu žľazu alebo nedostatok vitamínu B12.\n\nGerontopsychiatrov, teda psychiatrov pre seniorov, má Slovensko ${h.pocet} ambulancií: ${h.mesta.map(([m, p]) => `${m}${p > 1 ? ` ${p}` : ''}`).join(', ')}. Pomôže aj neurológ alebo psychiater.\n\nChoď na vyšetrenie s ním a zapíš si, čo ste si doma všimli.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: `${TAGY} #pamat #seniori`,
      popisy: ['Senior pred obrovskou skladačkou, ktorej chýbajú dva diely, vedľa neho lekárka.', `Mapa Slovenska s ôsmimi mestami, kde je spolu ${h.pocet} gerontopsychiatrických ambulancií.`],
    };
  },
  'recept-v-zahranici': () => {
    const b = body('m1-eur-2'), z = 'Zdroj: zákon č. 362/2011 Z. z., § 120a';
    return {
      snimky: [
        { typ: 'g', obr: obr('m1-eur-1'), nadpis: 'Platí slovenský recept<br>aj v zahraničí?', velkost: 78, html: TMA + veta('V krajinách EÚ áno. Lekárovi však musíš povedať, že ho chceš použiť tam.', 1092), zdroj: z },
        { typ: 'g', obr: obr('m1-eur-2'), nadpis: 'Čo na ňom<br>musí byť', velkost: 104, p: [['tvoje údaje', 'celé meno, dátum<br>narodenia', '#8fe0ff'], ['liek', 'účinná látka, sila,<br>dávkovanie', '#ffe88a'], ['lekár', 'meno, kontakt,<br>podpis', '#7dffc0']].map(([v, t2, f], i) => [STRED(`<b style="font-size:42px;color:${f}">${v}</b><br>${t2}`), b[`d${i}`][0], b[`d${i}`][1] + 64, 32, '#fff']), html: veta('Liek v cudzine zaplatíš celý, doma môžeš žiadať poisťovňu o preplatenie.', 1110), zdroj: z },
      ],
      text: `Plánuješ Veľkú noc v zahraničí a dochádza ti liek? Recept od slovenského lekára môžeš použiť aj v lekárni v inej krajine Európskej únie.\n\nElektronický recept tam však nemusí fungovať. Povedz lekárovi, že cestuješ, a vypíše ti papierový. Musí na ňom byť:\n• tvoje celé meno a dátum narodenia\n• názov účinnej látky, sila, množstvo a dávkovanie\n• meno lekára, jeho odbor, kontakt a podpis\n• dátum, kedy ho vystavil\n\nNa recept sa nedajú vydať omamné a psychotropné lieky, napríklad silné lieky od bolesti s osobitným tlačivom. Pri nich sa poraď s lekárom dlho pred cestou.\n\nLiek v cudzine najprv zaplatíš. Odlož si účet aj kópiu receptu, poisťovňa ti môže časť vrátiť podľa slovenských pravidiel.\n\nNajistejšie je vziať si dosť liekov z domu, v pôvodnom balení.\n\nZdroj: zákon č. 362/2011 Z. z. o liekoch a zdravotníckych pomôckach, § 120a a 121b`,
      tagy: `${TAGY} #cestovanie #recept`,
      popisy: ['Veľký recept s kruhom zlatých hviezd, vedľa neho kufor, cestujúci a lekár.', 'Tri podstavce: údaje pacienta, liek s účinnou látkou a lekár s podpisom.'],
    };
  },
  // Predstavenie appky. Obrazovky sú skutočné (kreslene/appka), názvy liekov na nich sú rozmazané. Keď appka vyjde aj v App Store, vetu o Androide prepísať.
  'appka-v-mobile': () => ({
    snimky: [
      { typ: 'g', obr: obr('app-1'), hore: 285, nadpis: 'Doplatky liekov<br>už aj v mobile', velkost: 88, html: TMA + veta('Nová appka je zadarmo, bez reklám a bez registrácie.', 1092), zdroj: 'Obrazovka z appky, 1. 1. 2027' },
      { typ: 'g', obr: obr('app-2'), hore: 285, nadpis: 'Odfoť krabičku,<br>uvidíš doplatok', velkost: 88, html: TMA + veta('A aj lacnejší liek s rovnakou látkou.', 1092), zdroj: 'Ukážka, MZ SR od 1. 1. 2027, názvy sú rozmazané.<br>O zámene sa poraď s lekárom alebo lekárnikom.' },
      { typ: 'g', obr: obr('app-3'), hore: 285, nadpis: 'Lekár, lekáreň<br>aj nemocnica v okolí', velkost: 84, html: TMA + veta('Pri lekárovi uvidíš aj to, či dnes nehlási neprítomnosť.', 1092), zdroj: 'Zdroj: registre samosprávnych krajov a ÚDZS' },
      { typ: 'g', obr: obr('app-4'), hore: 285, nadpis: 'Stiahni si ju<br>v Google Play', velkost: 96, html: TMA + veta('Hľadaj názov Doplatky liekov. Zatiaľ je pre telefóny s Androidom.', 1092), zdroj: 'Vydáva IT Future s. r. o.' },
    ],
    text: `Doplatky liekov máš odteraz aj v mobile. 📱\n\nNová appka je v obchode Google Play, zadarmo, bez reklám a bez registrácie. Nájdeš ju pod názvom Doplatky liekov.\n\nČo v nej spravíš:\n• odfotíš krabičku alebo recept a vidíš doplatok, aj lacnejší liek s rovnakou látkou\n• nájdeš lekára, lekáreň, pohotovosť alebo nemocnicu v okolí\n• vypočítaš si, či ti má poisťovňa vrátiť časť doplatkov\n• pozrieš si výpadky a oznamy pri jednotlivých liekoch\n\nZatiaľ je pre telefóny s Androidom.\n\nVyskúšaj ju a napíš nám, čo v nej chýba. A pošli ju rodičom, im sa zíde najviac.\n\nAppka neradí pri liečbe, o zámene lieku sa poraď s lekárom alebo lekárnikom.\n\nZdroj údajov: Ministerstvo zdravotníctva SR, ŠÚKL, samosprávne kraje a ÚDZS`,
    tagy: `${TAGY} #aplikacia`,
    popisy: ['Telefón s appkou Doplatky liekov v lekárni, vedľa neho kapsula a krabičky liekov.', 'Krabička lieku a telefón, na ktorom je doplatok 2,70 € a lacnejší liek s rovnakou látkou za 0,20 €. Názvy liekov sú rozmazané.', 'Telefón s mapou ambulancií v okolí, lekárka a špendlíky na mape.', 'Kapsula a ľudia pred lekárňou pri telefóne s appkou. Appka je v Google Play pre telefóny s Androidom.'],
  }),
};
