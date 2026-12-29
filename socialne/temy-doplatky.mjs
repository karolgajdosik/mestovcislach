// Témy príspevkov Doplatky liekov. Všetky čísla sa počítajú z dát webu, nič sa nepíše ručne (okrem nárokov zo zákona).
// Pravidlá: nikdy nemenovať liek ani výrobcu, nič neodporúčať a neradiť pri liečbe (zákon č. 147/2001 Z. z., § 8
// zakazuje verejnosti reklamu liekov na predpis a hradených liekov); vždy uviesť zdroj a dátum platnosti.
const cis = (v, d = 0) => v.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });
const eur = (v) => `${cis(v, 2)} €`, eur0 = (v) => `${cis(v, Number.isInteger(v) ? 0 : 2)} €`;
const TAGY = '#slovensko #doplatkyliekov #zdravie';

import { obr, body, popisy, velke, veta } from './grafika.mjs';

const STRED = (h) => `<div style="position:static;text-align:center;line-height:1.2">${h}</div>`;
// Posuny popisov od bodov v scéne j-kup-2
const POSUN = { Piešťany: [-60, 190], 'Trenčianske Teplice': [-40, -160], Bojnice: [30, 230], Dudince: [60, 200], 'Bardejovské Kúpele': [20, -90], Štós: [110, 180], Číž: [70, 160], Smrdáky: [0, -110], 'Vyšné Ružbachy': [-60, -170], 'Rajecké Teplice': [-70, -205] };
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
    const [mesiac, min, pri] = D.kosik, od = mesiac.split('-').reverse().map(Number).join('. '), z = `Zdroj: MZ SR, zoznam od 1. ${od}`, a = [1, 5, 10].map(D.rozdielAspon);
    const rozdiel = Number(pri.replace(',', '.')) - Number(min.replace(',', '.'));
    return {
      snimky: [
        { typ: 'aObal', nadpis: 'Rovnaká látka, iný doplatok', karty: [['Najnižší doplatok', 'spolu za 42 bežných liekov', '? €'], ['Priemerný doplatok', 'spolu za 42 bežných liekov'], ['42 bežných liekov', 'z každého jedno balenie']], zdroj: z },
        { typ: 'aZaver', nadpis: '42 bežných liekov spolu', karty: [[`${min} €`, 'pri najnižšom doplatku'], [`${pri} €`, 'pri priemernom doplatku']], zdroj: z },
        { typ: 'aRebricek', bezPoradia: true, nadpis: 'Ako veľmi sa doplatky líšia', riadky: [['Skupiny s výberom', 'rovnaká látka, sila aj balenie', cis(D.skupin)], ...[1, 5, 10].map((e, i) => [`Rozdiel aspoň ${e} €`, 'medzi najnižším a najvyšším', cis(a[i])])], zdroj: `MZ SR, zoznam od ${D.zoznamDen}` },
      ],
      text: `Lieky s rovnakou látkou, silou aj veľkosťou balenia môžu mať rozdielny doplatok.\n\nZobrali sme 42 bežných liekov, z každého jedno balenie. Pri najnižších doplatkoch vyjdú spolu na ${min} €, pri priemerných na ${pri} €. Rozdiel je ${eur(rozdiel)}.\n\nV zozname ministerstva je ${cis(D.skupin)} skupín, v ktorých je z čoho vyberať. V ${a[1]} z nich je rozdiel aspoň 5 €.\n\nČi je zámena vhodná pre teba, povie lekár alebo lekárnik.\n\nZdroj: Ministerstvo zdravotníctva SR, výpočet doplatkyliekov.sk. Ide o najvyššie možné doplatky, lekáreň ich môže znížiť.`,
      tagy: `${TAGY} #lekaren #peniaze`,
      popisy: ['Lieky s rovnakou látkou, silou aj balením môžu mať iný doplatok.', `42 bežných liekov vyjde na ${min} € pri najnižšom a ${pri} € pri priemernom doplatku.`, `Skupín s výberom je ${D.skupin}, rozdiel aspoň 5 € je v ${a[1]}.`],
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
    const v = D.vypadky, b = body('j2-nema-2'), z = `Zdroj: ŠÚKL a MZ SR, ${v.den}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-nema-1'), nadpis: 'Lekáreň tvoj liek nemá.<br>Čo teraz?', velkost: 72, html: velke(`${v.sNahradou} z ${v.spolu}`, 'hradených balení s hláseným výpadkom má v zozname náhradu s rovnakou látkou', { v: 92, y: 1090, f: '#7dffc0', tien: 110 }), zdroj: z },
        { typ: 'g', obr: obr('j2-nema-2'), nadpis: 'Tri cesty, ktoré môžeš skúsiť', velkost: 62, html: `<div class="tmd" style="height:520px;background:linear-gradient(#03050900,#030509f0 28%)"></div><div style="left:72px;top:925px;width:936px;font-size:37px;line-height:1.22;font-weight:700">${[['#5ff0b8', 'Iné balenie.', 'Spýtaj sa lekárnika na liek s rovnakou látkou.'], ['#7fb4ff', 'Iná lekáreň.', 'Zavolaj vopred, či ho majú, a nechaj si ho odložiť.'], ['#ffa99c', 'Lekár.', 'Keď náhrada nie je, poradí, ako ďalej. Liek sám nevynechávaj.']].map(([f, a, t], i) => `<div style="position:static;margin-bottom:12px"><span style="position:static;color:${f}">${i + 1}. ${a}</span> ${t}</div>`).join('')}</div>`, zdroj: 'Zdroj: zákon č. 362/2011, ŠÚKL' },
      ],
      kontrola: v.spolu > 300 && v.sNahradou > v.spolu / 2 && b.lekar != null,
      text: `Lekáreň tvoj liek práve nemá. Čo teraz?\n\n1. Spýtaj sa lekárnika na iný liek s rovnakou látkou.\n2. Skús inú lekáreň. Zavolaj vopred, či ho majú, a nechaj si ho odložiť.\n3. Keď náhrada nie je, obráť sa na lekára. Liek sám nevynechávaj.\n\nK ${v.den} mali výrobcovia nahlásené prerušenie alebo ukončenie dodávok pri ${v.spolu} hradených baleniach. Pri ${v.sNahradou} z nich je v zozname aj balenie s rovnakou látkou, silou a veľkosťou bez hláseného výpadku.\n\nUlož si to, môže sa zísť.\n\nZdroj: ŠÚKL, Ministerstvo zdravotníctva SR, k ${v.den}, vlastný výpočet. Či je náhrada vhodná pre teba, povie lekár alebo lekárnik.`,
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
};
