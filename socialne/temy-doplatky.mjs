// Témy príspevkov Doplatky liekov. Všetky čísla sa počítajú z dát webu, nič sa nepíše ručne (okrem nárokov zo zákona).
// Pravidlá: nikdy nemenovať liek ani výrobcu, nič neodporúčať a neradiť pri liečbe (zákon č. 147/2001 Z. z., § 8
// zakazuje verejnosti reklamu liekov na predpis a hradených liekov); vždy uviesť zdroj a dátum platnosti.
const cis = (v, d = 0) => v.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });
const eur = (v) => `${cis(v, 2)} €`, eur0 = (v) => `${cis(v, Number.isInteger(v) ? 0 : 2)} €`;
const TAGY = '#slovensko #doplatkyliekov #zdravie';

import { obr, body } from './grafika.mjs';

export const TEMY = {
  // Na pripnutie: platí dlhodobo, preto sa počet balení zaokrúhľuje nadol. Tvrdenia podľa stránok O nás a Ako počítame.
  'kto-sme': (D) => {
    const n = Math.floor(D.balenia / 500) * 500;
    return {
      snimky: [
        { typ: 'cObal', nadpis: 'Kto sme<br>a odkiaľ máme údaje', cislo: `${cis(n)}+`, velkost: 262, otazka: 'balení liekov a doplatok ku každému z nich', zdroj: `Zdroj: MZ SR, zoznam od ${D.zoznamDen}` },
        { typ: 'aRebricek', bezPoradia: true, nadpis: 'Odkiaľ sú naše údaje', riadky: [['Ministerstvo zdravotníctva', 'ceny a doplatky, každý mesiac', ''], ['ŠÚKL', 'výpadky a stiahnuté lieky', ''], ['Samosprávne kraje', 'lekárne a ambulancie', ''], ['Úrad pre dohľad (ÚDZS)', 'čakanie na operácie', ''], ['Zákon č. 577/2004', 'ochranný limit a vrátenie peňazí', '']], zdroj: 'Podrobne: stránka Ako počítame' },
        { typ: 'cOnas', nadpis: 'Čo je dobré vedieť', riadky: [['Lieky nepredávame', 'Nepatríme lekárni, výrobcovi ani poisťovni.'], ['Pri liečbe neradíme', 'O zmene lieku sa poraď s lekárom alebo lekárnikom.'], ['Našiel si chybu?', 'Napíš na kontakt@doplatkyliekov.sk']], zdroj: 'IT Future s. r. o., IČO 52966593' },
      ],
      kontrola: n >= 4000,
      text: `Kto sme a odkiaľ máme údaje?\n\nDoplatky liekov je web, na ktorom zistíš, koľko doplatíš v lekárni za lieky na recept. Úradné tabuľky prekladáme do zrozumiteľnej podoby.\n\nÚdaje berieme z úradných zdrojov:\n• Ministerstvo zdravotníctva SR: ceny a doplatky\n• Štátny ústav pre kontrolu liečiv: výpadky a stiahnuté lieky\n• samosprávne kraje: lekárne a ambulancie\n• Úrad pre dohľad nad zdravotnou starostlivosťou: čakanie na operácie\n\nDoplatok v zozname je najvyšší možný, lekáreň ho môže znížiť.\n\nLieky nepredávame a nepatríme žiadnej lekárni, výrobcovi ani poisťovni. Pri liečbe neradíme, to je vec lekára a lekárnika. Web prevádzkuje spoločnosť IT Future s. r. o.\n\nNašiel si chybu? Napíš nám správu alebo e-mail, adresa je na poslednom obrázku.`,
      tagy: `${TAGY} #lekaren`,
      popisy: [`Kto sme a odkiaľ máme údaje. Na webe je viac ako ${cis(n)} balení liekov s doplatkom.`, 'Zdroje: Ministerstvo zdravotníctva SR, ŠÚKL, samosprávne kraje, Úrad pre dohľad nad zdravotnou starostlivosťou a zákon č. 577/2004.', 'Lieky nepredávame, pri liečbe neradíme, chyby nám napíš na kontakt@doplatkyliekov.sk.'],
    };
  },
  'novy-rok': (D) => {
    const n = D.novyRok, z = `Zdroj: MZ SR, zoznam od 1. 1. ${n.rok}`;
    return {
      snimky: [
        { typ: 'cObal', nadpis: `Čo sa mení od 1. januára ${n.rok} pri doplatkoch za lieky`, cislo: cis(n.up + n.down), velkost: 420, otazka: 'balení liekov má od nového roka iný doplatok.', zdroj: z },
        { typ: 'cRebricek', bezPoradia: true, nadpis: 'Zdraženie je častejšie ako zlacnenie', velkostNadpisu: 64, cislo: `${n.up} : ${n.down}`, velkost: 210, riadky: [['Doplatok stúpne', n.up], ['Doplatok klesne', n.down], ['Pribudne v zozname', n.new], ['Vypadne zo zoznamu', n.gone]].map(([a, b]) => [a, String(b)]), zdroj: z },
        { typ: 'cZaver', nadpis: 'Nová hranica pre nulový limit', cislo: eur0(D.limitDochodok), velkost: 270, text: `mesačný dôchodok. Príjem spolu môže byť najviac ${eur0(D.limitPrijem)} za štvrťrok.`, zdroj: 'Zdroj: zákon č. 577/2004, § 87a; ŠÚ SR' },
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
    const posun = [[-330, -170], [-420, 40], [-330, -30], [70, 60], [90, 20]];
    return {
      snimky: [
        { typ: 'bObal', farba: 'lekaren', nadpis: 'Kde to majú najďalej do lekárne?', legenda: [['blízko', '#3df5b0'], ['ďaleko', '#ff9632']], zdroj: z },
        { typ: 'bDetail', farba: 'lekaren', nadpis: 'Najďalej je to na východe', mierka: 5, stred: [560, 960], body: t.map((o, i) => ({ n: o.n, v: f(o), p: o.p, posun: posun[i] })), zdroj: 'e-VÚC, vzdušná vzdialenosť, výpočet webu' },
        { typ: 'bZaver', farba: 'lekaren', cislo: cis(daleko.length), farbaCisla: '#ffb547', text: 'obcí má najbližšiu lekáreň viac ako 5 km vzdušnou čiarou. Aj tá tvoja?', zdroj: z },
      ],
      kontrola: t.every((o) => ['Prešovský kraj', 'Košický kraj'].includes(o.kraj)),
      text: `Na Slovensku je ${cis(D.lekarni)} lekární a ich pobočiek. Kde to k nim majú najďalej?\n\nVzdušná vzdialenosť od stredu obce k najbližšej lekárni:\n${t.map((o, i) => `${i + 1}. ${o.n} (okres ${o.okr}): ${f(o)}`).join('\n')}\n\nViac ako 5 km to má ${cis(daleko.length)} obcí. Po ceste je to ešte viac. Ako ďaleko to máš ty?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.lekarneDen}, výpočet doplatkyliekov.sk`,
      tagy: `${TAGY} #lekaren #vychod`,
      popisy: ['Mapa Slovenska podľa vzdialenosti obcí od najbližšej lekárne.', `Najďalej do lekárne: ${t.map((o) => `${o.n} ${f(o)}`).join(', ')}.`, `${cis(daleko.length)} obcí má lekáreň ďalej ako 5 km.`],
    };
  },
  'ochranny-limit': (D) => {
    const z = 'Zdroj: zákon č. 577/2004, § 87a, rok 2027', m = eur0(D.limitDochodok), q = eur0(D.limitPrijem);
    return {
      snimky: [
        { typ: 'aObal', nadpis: 'Komu poisťovňa vracia doplatky?', karty: [['Deti do 6 rokov', 'limit za štvrťrok', '0 €'], ['Ľudia s ŤZP', 'a invalidní dôchodcovia'], ['Dôchodcovia', 'starobní a predčasní']], zdroj: z },
        { typ: 'aRebricek', bezPoradia: true, nadpis: 'Limit na doplatky za štvrťrok', riadky: [['Deti do 6 rokov', 'bez ohľadu na príjem', '0 €'], ['ŤZP a invalidní', 'nižší dôchodok aj príjem', '0 €'], ['Dôchodcovia', 'nižší dôchodok aj príjem', '0 €'], ['ŤZP a invalidní', 'vyšší dôchodok alebo príjem', '12 €'], ['Dôchodcovia', 'vyšší dôchodok alebo príjem', '30 €']], zdroj: z },
        { typ: 'aZaver', nadpis: 'Hranice pre 0 € v roku 2027', karty: [[m, 'dôchodok za mesiac'], [q, 'všetky príjmy za štvrťrok']], zdroj: z },
      ],
      text: `Vieš, že časť doplatkov za lieky ti môže poisťovňa vrátiť, a to bez žiadosti?\n\nLimit za štvrťrok 2027:\n• deti do 6 rokov: 0 €\n• ľudia s preukazom ŤZP a invalidní dôchodcovia: 0 € alebo 12 €\n• starobní a predčasní dôchodcovia: 0 € alebo 30 €\n\nNulový limit platí pri dôchodku do ${m} mesačne a celkovom príjme do ${q} za štvrťrok.\n\nPočíta sa len doplatok za najlacnejší náhradný liek. Sumu nad limit vráti poisťovňa do 90 dní po skončení štvrťroka.\n\nPošli to rodičom alebo starým rodičom.\n\nZdroj: zákon č. 577/2004 Z. z., § 87a`,
      tagy: `${TAGY} #dochodca #peniaze`,
      popisy: ['Poisťovňa vracia doplatky deťom do 6 rokov, ľuďom s ŤZP a dôchodcom.', 'Limity za štvrťrok sú 0 €, 12 € a 30 €.', `Hranice pre nulový limit: dôchodok ${m} mesačne, príjem ${q} za štvrťrok.`],
    };
  },
  'prehliadky-zadarmo': () => {
    const z = 'Zdroj: zákon č. 577/2004, § 2; VšZP';
    return {
      snimky: [
        { typ: 'cObal', nadpis: 'Preventívne prehliadky platí poisťovňa. Kedy bola tvoja posledná?', cislo: '0 €', velkost: 470, otazka: 'u lekára, ktorý má zmluvu s tvojou poisťovňou', zdroj: z },
        { typ: 'cRebricek', bezPoradia: true, nadpis: 'Na ktorú máš nárok ako dospelý', velkostNadpisu: 60, cislo: 'Raz za', velkost: 210, riadky: [['Zubár', '1 rok'], ['Gynekológ', '1 rok'], ['Všeobecný lekár', '2 roky'], ['Mamografia od 45 r.', '2 roky']], zdroj: z },
        { typ: 'cZaver', nadpis: 'A po päťdesiatke pribudnú ďalšie', cislo: '50+', velkost: 400, text: 'Test na skryté krvácanie raz za 2 roky, kolonoskopia raz za 10 rokov, muži urológ raz za 3 roky.', zdroj: z },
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
        { typ: 'g', obr: obr('d27-1'), nadpis: 'Ochorieš cez sviatky?<br>Toto sú všetky pohotovosti', html: `<div style="left:72px;top:1010px;font:700 150px JB;letter-spacing:-9px">${cis(spolu)}</div><div style="left:372px;top:1046px;font-size:42px;line-height:1.15;font-weight:700">ambulantných pohotovostí<br>na celom Slovensku</div>`, legendaTop: 1196, legenda: [['pre dospelých', '#ffffff'], ['pre deti', '#ffb02e'], ['zubné', '#a08cff']], zdroj: `${z}. Terén: Copernicus` },
        { typ: 'g', nadpis: 'Kde ktorú nájdeš', velkost: 66, pod: [['a', 240], ['b', 575], ['c', 910]].map(([x, y]) => [obr(`d27-2${x}`), 330, y, 750]), html: [[p.dospeli, 'pre dospelých', '#fff'], [p.deti, 'pre deti<br>a dorast', '#ffb02e'], [p.zuby, 'zubné', '#b3a2ff']].map(([n, t, c], i) => `<div style="left:72px;top:${330 + i * 330}px;color:${c}"><b style="font:700 130px/1 JB;letter-spacing:-8px">${n}</b><div style="font-size:40px;line-height:1.1;font-weight:700">${t}</div></div>`).join(''), zdroj: `${z}. Terén: Copernicus` },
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
    return {
      snimky: [
        { typ: 'cObal', nadpis: 'Toľko ľudí čaká na plánovaný zákrok v nemocnici', cislo: cis(c.pacienti), velkost: 250, otazka: `Priemerne čakajú ${c.priemer} dní.`, zdroj: z },
        { typ: 'aRebricek', nadpis: 'Na čo čaká najviac ľudí', riadky: t.map(([a, n]) => [N[a], 'počet návrhov', cis(n)]), zdroj: z },
        { typ: 'aZaver', nadpis: 'Čakanie v číslach', karty: [[`${c.nad_lehotu_pct} %`, 'návrhov je po lehote'], [`${c.deti} dní`, 'priemer pri deťoch']], zdroj: z },
      ],
      kontrola: t.every(([a]) => N[a]),
      text: `Na plánovaný zákrok v nemocnici čaká ${cis(c.pacienti)} ľudí, v priemere ${c.priemer} dní.\n\nNajviac návrhov je na tieto zákroky:\n${t.map(([a, n], i) => `${i + 1}. ${N[a]}: ${cis(n)}`).join('\n')}\n\nPo lehote je ${c.nad_lehotu_pct} % návrhov. Čakáš aj ty? Termín a poradie ti povie nemocnica alebo tvoja poisťovňa.\n\nZdroj: Úrad pre dohľad nad zdravotnou starostlivosťou, stav k ${c.k}`,
      tagy: `${TAGY} #nemocnica #operacia`,
      popisy: [`Na plánovaný zákrok čaká ${cis(c.pacienti)} ľudí.`, `Najviac návrhov: ${t.map(([a, n]) => `${N[a]} ${cis(n)}`).join(', ')}.`, `Po lehote je ${c.nad_lehotu_pct} % návrhov.`],
    };
  },
  'nove-ambulancie': (D) => {
    const n = D.nove, t = n.odbory.slice(0, 5), z = `Zdroj: e-VÚC, ${n.od} – ${n.do}`;
    return {
      snimky: [
        { typ: 'cObal', nadpis: 'Toľko nových ambulancií pribudlo v registroch za mesiac', cislo: cis(n.pocet), velkost: 420, otazka: 'Je medzi nimi aj odbor, ktorý hľadáš?', zdroj: z },
        { typ: 'aRebricek', nadpis: 'Ktorých odborov pribudlo najviac', riadky: t.map(([a, x]) => [a[0].toUpperCase() + a.slice(1), 'nové záznamy', cis(x)]), zdroj: z },
        { typ: 'cZaver', nadpis: 'Hľadáš lekára?', cislo: 'Volaj', velkost: 300, text: 'Register neuvádza, či ambulancia prijíma nových pacientov. Over si to telefonicky.', zdroj: z },
      ],
      kontrola: t.length === 5 && t.every(([a]) => a.length <= 34),
      text: `Od ${n.od} do ${n.do} pribudlo v registroch krajov ${cis(n.pocet)} nových ambulancií.\n\nNajviac v odboroch:\n${t.map(([a, x], i) => `${i + 1}. ${a}: ${x}`).join('\n')}\n\nPribúdajú aj ambulancie, ktoré sa len presťahovali alebo zmenili prevádzkovateľa. Či prijímajú nových pacientov, register neuvádza, over si to telefonicky.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC)`,
      tagy: `${TAGY} #lekar #ambulancia`,
      popisy: [`Za mesiac pribudlo ${cis(n.pocet)} nových ambulancií.`, `Najviac: ${t.map(([a, x]) => `${a} ${x}`).join(', ')}.`, 'Či ambulancia prijíma pacientov, treba overiť telefonicky.'],
    };
  },
};
