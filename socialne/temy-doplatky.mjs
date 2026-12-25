// Témy príspevkov Doplatky liekov. Všetky čísla sa počítajú z dát webu, nič sa nepíše ručne (okrem nárokov zo zákona).
// Pravidlá: nikdy nemenovať liek ani výrobcu, nič neodporúčať a neradiť pri liečbe (zákon č. 147/2001 Z. z., § 8
// zakazuje verejnosti reklamu liekov na predpis a hradených liekov); vždy uviesť zdroj a dátum platnosti.
const cis = (v, d = 0) => v.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });
const eur = (v) => `${cis(v, 2)} €`, eur0 = (v) => `${cis(v, Number.isInteger(v) ? 0 : 2)} €`;
const TAGY = '#slovensko #doplatkyliekov #zdravie';

export const TEMY = {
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
};
