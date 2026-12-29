// Texty krátkych videí, obraz je v reels.js. Platia rovnaké pravidlá ako pre príspevky (pozri temy*.mjs). Bez adries webov, vetu s webom pridáva robot.
import { body } from './grafika.mjs';
const cis = (v, d = 0) => v.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });

// Popis posunutý od bodu, s vodiacou čiarou (pole body v šablóne scena)
const popisBodu = ([x, y], [dx, dy], farba) => [x + dx, y + dy, farba, [x, y]];

export const REELS = {
  'mesto/obce-od-1993': (D) => {
    const n = D.roky.length - 1, x = D.historia.filter((o) => o.r[0] && o.r[n]), hore = x.filter((o) => o.r[n] > o.r[0]).length, dole = x.filter((o) => o.r[n] < o.r[0]).length;
    return {
      kontrola: D.roky[0] === '1993' && x.length > 2800,
      text: `Slovensko od roku 1993 za 13 sekúnd. Modrou svietia obce, kde ľudí pribudlo, červenou tie, kde ubudlo.\n\nPribudlo ich v ${cis(hore)} obciach, ubudlo v ${cis(dole)}. Ako je na tom tvoja?\n\nZdroj: Štatistický úrad SR, stav k 31. 12., 1993 – ${D.roky[n]}. Obce, ktoré vznikli neskôr, v porovnaní nie sú.`,
      tagy: '#slovensko #mestovcislach #mapa #obec',
    };
  },
  'doplatky/cesta-do-lekarne': (D) => {
    const nad = D.obce.filter((o) => o.km > 5).length;
    return {
      text: `Ako ďaleko je to z tvojej obce do lekárne?\n\nNa mape sa postupne rozsvecujú obce, ktoré ju majú najbližšie. ${cis(nad)} obcí má najbližšiu lekáreň ďalej ako 5 km vzdušnou čiarou, po ceste je to ešte viac.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.lekarneDen}, vlastný výpočet od stredu obce`,
      tagy: '#slovensko #doplatkyliekov #zdravie #lekaren',
    };
  },
  'fakticka/kolko-hlasov-treba': () => ({
    text: 'Koľko hlasov treba v Národnej rade?\n\n• Bežný zákon: väčšina prítomných. Poslancov musí byť prítomných aspoň 76, stačí teda najmenej 39 hlasov.\n• Zákon, ktorý vrátil prezident: aspoň 76 hlasov.\n• Zmena ústavy: aspoň 90 hlasov.\n\nZdroj: Ústava SR, čl. 84',
    tagy: '#slovensko #parlament #narodnarada #ustava',
  }),

  // Denné videá zo všeobecných šablón (SABLONY v reels.js)
  'mesto/lesy': (D) => {
    const t = D.obce.filter((o) => o.les > 50 && o.p), sr = Math.round(D.obce.reduce((s, o) => s + (o.les ?? 0) * o.ha, 0) / D.obce.reduce((s, o) => s + o.ha, 0));
    return {
      obraz: { typ: 'mapa', nadpis: 'Kde les pokrýva viac ako polovicu obce', farba: '70,235,130', body: t.map((o) => [...o.p, (o.les - 40) / 60]), bod: 14, veta: 'obcí má les na viac ako polovici územia', zaver: `Lesy pokrývajú ${sr} % Slovenska. Koľko ich je v tvojej obci?`, zdroj: `Zdroj: ŠÚ SR, ${D.rokUzemia}` },
      text: `${cis(t.length)} slovenských obcí má les na viac ako polovici svojho územia. Celkovo lesné pozemky pokrývajú ${sr} % Slovenska.\n\nKoľko lesa je v tej tvojej?\n\nZdroj: Štatistický úrad SR, výmera územia ${D.rokUzemia}`,
      tagy: '#slovensko #mestovcislach #les #priroda',
    };
  },
  'mesto/tretie-mesto': (D) => {
    const t = [...D.obce].sort((a, b) => b.obyv - a.obyv).slice(0, 6), m = ['Žilina', 'Prešov', 'Nitra'];
    return {
      kontrola: t[2].n === 'Prešov' && t[3].n === 'Žilina',
      obraz: { typ: 'kviz3d', scena: ['r-mesta-0', 'r-mesta-1'], nadpis: 'Ktoré mesto je tretie najväčšie?', moznosti: m, spravna: 1, vysvetlenie: `Prešov má ${cis(t[2].obyv)} obyvateľov, Žilina o ${cis(t[2].obyv - t[3].obyv)} menej.`, zdroj: `Zdroj: ŠÚ SR, 31. 12. ${D.rokObyv}` },
      text: `Bratislava je prvá, Košice druhé. A tretie najväčšie mesto na Slovensku?\n\nTipol si si správne? Napíš do komentára.\n\nZdroj: Štatistický úrad SR, stav k 31. 12. ${D.rokObyv}`,
      tagy: '#slovensko #mestovcislach #presov #zilina #nitra',
    };
  },
  'mesto/narodeni-a-zomreli': (D) => {
    const n = D.narodeni, z = D.zomreli, r = D.rokyPohyb;
    return {
      kontrola: r.length === 10 && n[0] > z[0] && n.at(-1) < z.at(-1),
      obraz: { typ: 'scena', scena: ['r-rodi-0', 'r-rodi-1'], nadpis: 'Rodí sa nás viac, alebo umiera?', rada: { popisy: r }, viac: [{ nazov: 'narodení', v: n, farba: '#6fe0ff' }, { nazov: 'zomretí', v: z, farba: '#ff8e99' }], zaver: `V roku ${r.at(-1)} sa narodilo o ${cis(z.at(-1) - n.at(-1))} ľudí menej, ako zomrelo.`, zdroj: `Zdroj: ŠÚ SR, ${r[0]} – ${r.at(-1)}` },
      text: `V roku ${r[0]} sa na Slovensku narodilo ${cis(n[0])} detí a zomrelo ${cis(z[0])} ľudí. V roku ${r.at(-1)} to bolo ${cis(n.at(-1))} narodených a ${cis(z.at(-1))} zomretých.\n\nAko je to u vás v obci?\n\nZdroj: Štatistický úrad SR, súčet za obce, ${r[0]} – ${r.at(-1)}`,
      tagy: '#slovensko #mestovcislach #demografia',
    };
  },
  'mesto/cyklotrasy': (D) => {
    const t = D.obce.filter((o) => o.cyklo).sort((a, b) => b.cyklo - a.cyklo).slice(0, 5);
    return {
      obraz: { typ: 'scena', scena: ['r-cyklo-0', 'r-cyklo-1'], nadpis: 'Kde je najviac cyklotrás?', body: t.map((o, i) => [`${o.n}<br><b>${cis(o.cyklo)} km</b>`, ...popisBodu(body('r-cyklo-0')[o.n], { Bratislava: [75, -70], Košice: [0, 220], Ružomberok: [-110, -130], 'Banská Bystrica': [-90, 185], 'Vysoké Tatry': [60, -120] }[o.n], i ? '#ffffff' : '#ffc04d')]), veta: 'Čím vyšší stĺpec, tým viac kilometrov značených trás', zaver: 'Koľko kilometrov cyklotrás má tvoja obec?', zdroj: `Zdroj: OpenStreetMap, ${D.denTrasy}` },
      text: `Kde na Slovensku vedie najviac kilometrov značených cyklotrás?\n\n${t.map((o, i) => `${i + 1}. ${o.n}: ${cis(o.cyklo)} km`).join('\n')}\n\nJazdíš aj v zime?\n\nZdroj: © prispievatelia OpenStreetMap, ${D.denTrasy}, trasy na území obce`,
      tagy: '#slovensko #mestovcislach #cyklotrasy #bicykel',
    };
  },
  'mesto/kam-ide-vlak': (D) => {
    const t = D.obce.filter((o) => o.vlak && o.p), podiel = Math.round((100 * t.length) / D.obce.length);
    const den = '9. 12. 2026'; // schválený text; zastávky v tých istých 518 obciach má aj poriadok od 13. 12. 2026 (overené 28. 12.)
    return {
      kontrola: t.length === 518,
      obraz: { typ: 'film', film: { dir: `${process.env.VLAK ?? '/tmp/vlak'}/fr`, n: 360 }, nadpis: 'Do ktorých obcí ide vlak?', cislo: t.length, veta: `obcí má zastávku vlaku, teda ${podiel} % obcí`, zaver: 'Zastaví vlak aj v tvojej obci? Pozri si počet spojov.', zdroj: `Zdroj: ŽSR, grafikon k ${den}<br>Trate: © OpenStreetMap. Terén: Copernicus` },
      text: `Osobný vlak zastavuje v ${cis(t.length)} slovenských obciach, to je ${podiel} % zo všetkých. Na mape vidno, kadiaľ vedú trate.\n\nZastaví aj v tej tvojej?\n\nZdroj: ŽSR, grafikon vlakovej dopravy k ${den}, výpočet Mesto v číslach`,
      tagy: '#slovensko #mestovcislach #vlak #zeleznica',
    };
  },
  'mesto/do-50-ludi': (D) => {
    const n = D.obce.filter((o) => o.obyv < 50).length, sto = D.obce.filter((o) => o.obyv < 100).length;
    return {
      obraz: { typ: 'film', nahlad: 3.5, tien: '58', film: { dir: `${process.env.VLAK ?? '/tmp/vlak'}/silvester3d`, n: 360 }, nadpis: 'V koľkých obciach žije menej ako 50 ľudí?', cislo: n, veta: `z ${cis(D.obce.length)} slovenských obcí`, zaver: `Menej ako 100 ľudí má ${cis(sto)} obcí. Koľko vás je v tej tvojej?`, zdroj: `Zdroj: ŠÚ SR, 31. 12. ${D.rokObyv}<br>Terén: Copernicus` },
      text: `${cis(n)} slovenských obcí má menej ako 50 obyvateľov. Na silvestrovskej oslave by sa tam všetci zmestili do jednej sály.\n\nMenej ako 100 obyvateľov má ${cis(sto)} obcí. Koľko vás je v tej tvojej?\n\nZdroj: Štatistický úrad SR, stav k 31. 12. ${D.rokObyv}`,
      tagy: '#slovensko #mestovcislach #silvester #dedina',
    };
  },
  'doplatky/kosik-v-case': (D) => {
    const v = D.kosikPriemer, m = D.kosikMesiace, e = (x) => `${cis(x, 2)} €`;
    return {
      kontrola: m[0] === '1/2025' && v.at(-1) < v[0],
      obraz: { typ: 'graf', nadpis: 'Ako sa menia doplatky za bežné lieky', roky: m, rady: [{ nazov: '42 bežných liekov spolu', v }], miesta: 2, jednotka: '€', od: 80, zaver: `V januári 2025 to bolo ${e(v[0])}, v zozname od ${D.zoznamDen} už ${e(v.at(-1))}.`, zdroj: `Zdroj: MZ SR, výpočet webu, ${m[0]} – ${m.at(-1)}` },
      text: `Zobrali sme 42 bežných liekov, z každého jedno balenie, a každý mesiac spočítali ich priemerné doplatky.\n\nV januári 2025 to bolo spolu ${e(v[0])}, v zozname od ${D.zoznamDen} je to ${e(v.at(-1))}. Pri jednotlivých liekoch sa doplatky vyvíjajú rôzne.\n\nZdroj: Ministerstvo zdravotníctva SR, vlastný výpočet. Ide o najvyššie možné doplatky.`,
      tagy: '#slovensko #doplatkyliekov #zdravie #lekaren #peniaze',
    };
  },
  'doplatky/zachranky': (D) => ({
    obraz: { typ: 'scena', scena: ['r-zachranky-0', 'r-zachranky-1', 'r-sanitka-1'], nadpis: 'Odkiaľ vyrážajú záchranky?', cislo: D.stanice.length, veta: `obcí a miest má záchranku, spolu ${cis(D.zzs)} posádok`, zaver: 'Pri ohrození života volaj 155 alebo 112.', zdroj: 'Zdroj: vyhláška č. 116/2025 Z. z.' },
    text: `Sieť záchrannej služby má na Slovensku ${cis(D.zzs)} posádok v ${cis(D.stanice.length)} obciach a mestách.\n\nPri ohrození života volaj 155 alebo 112. Povedz, čo sa stalo, kde si a koľko ľudí potrebuje pomoc. Hovor neukončuj ako prvý.\n\nZdroj: vyhláška č. 116/2025 Z. z.`,
    tagy: '#slovensko #doplatkyliekov #zdravie #zachranka #155',
  }),
  'doplatky/kolko-krat-k-zubarovi': () => ({
    obraz: { typ: 'kviz3d', scena: ['r-zub-0', 'r-zub-1'], nadpis: 'Ako často máš nárok na preventívnu prehliadku u\u00a0zubára?', velkostNadpisu: 72, moznosti: ['Raz za rok', 'Raz za 2 roky', 'Raz za 5 rokov'], spravna: 0, vysvetlenie: 'Dospelí majú nárok na jednu prehliadku ročne. Platí ju poisťovňa u\u00a0zmluvného zubára.', zdroj: 'Zdroj: zákon č. 577/2004, § 2' },
    text: 'Kedy si bol naposledy na preventívnej prehliadke u zubára?\n\nDospelý má nárok na jednu za rok. Platí ju poisťovňa u zubára, ktorý s ňou má zmluvu.\n\nPošli to niekomu, kto to stále odkladá.\n\nZdroj: zákon č. 577/2004 Z. z., § 2',
    tagy: '#slovensko #doplatkyliekov #zdravie #zubar #prevencia',
  }),
  'doplatky/lekarne-v-krajoch': (D) => {
    const t = D.vKraji.slice(0, 5), z = D.vKraji.at(-1);
    return {
      obraz: { typ: 'scena', scena: ['r-kraje-0', 'r-kraje-1'], vy: 1372, nadpis: 'Ktorý kraj má najviac lekární na obyvateľa?', velkostNadpisu: 76, body: D.vKraji.map((k, i) => [`${k.n.replace(' kraj', '')}<br><b>${cis(k.na10, 1)}</b>`, ...popisBodu(body('r-kraje-0')[k.n], { Bratislavský: [75, -95], Trnavský: [-10, 165], Trenčiansky: [30, -215], Nitriansky: [65, 145], Žilinský: [60, -150], Banskobystrický: [140, 230], Prešovský: [10, -140], Košický: [75, 175] }[k.n.replace(' kraj', '')], i ? '#ffffff' : '#7dffc0')]), veta: 'Počet lekární a pobočiek na 10 000 ľudí', zaver: `Čísla sú na 10 000 ľudí. Najmenej má ${z.n}, ${cis(z.na10, 1)}.`, zdroj: `Zdroj: e-VÚC, ${D.lekarneDen}; ŠÚ SR` },
      text: `V ktorom kraji je najviac lekární na 10 000 obyvateľov?\n\n${D.vKraji.map((k, i) => `${i + 1}. ${k.n}: ${cis(k.na10, 1)}`).join('\n')}\n\nSpolu je na Slovensku ${cis(D.lekarni)} lekární a ich pobočiek.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.lekarneDen}, Štatistický úrad SR`,
      tagy: '#slovensko #doplatkyliekov #zdravie #lekaren',
    };
  },
  'doplatky/kolko-baleni': (D) => {
    const n = Math.round(D.balenia / 100) * 100;
    return {
      kontrola: n > 4000 && n < 5000,
      obraz: { typ: 'kviz3d', scena: ['r-lieky-0', 'r-lieky-1'], nadpis: 'Koľko balení liekov hradí poisťovňa?', moznosti: [`Asi ${cis(1500)}`, `Asi ${cis(3000)}`, `Asi ${cis(n)}`], spravna: 2, vysvetlenie: `V zozname ich je ${cis(D.balenia)}. Bez doplatku je z nich ${cis(D.bezDoplatku)}.`, zdroj: `Zdroj: MZ SR, zoznam od ${D.zoznamDen}` },
      text: `Zoznam hradených liekov vydáva ministerstvo každý mesiac. Koľko balení v ňom podľa teba je?\n\nV zozname od ${D.zoznamDen} ich je ${cis(D.balenia)}, bez doplatku ${cis(D.bezDoplatku)}.\n\nZdroj: Ministerstvo zdravotníctva SR`,
      tagy: '#slovensko #doplatkyliekov #zdravie #lekaren',
    };
  },
  'doplatky/nulovy-limit-2027': (D) => ({
    obraz: { typ: 'scena', scena: ['r-limit-0', 'r-limit-1'], naraz: true, nadpis: 'Do akého dôchodku má dôchodca nulový limit na doplatky?', velkostNadpisu: 76, cislo: D.limitDochodok, jednotka: '€', veta: `mesačne a všetky príjmy spolu do ${cis(D.limitPrijem)} € za štvrťrok`, zaver: 'Najlacnejší náhradný liek má bez doplatku hneď v lekárni. Pošli to rodičom.', zdroj: 'Zdroj: zákon č. 363/2011, § 87a a 87c, rok 2027' },
    text: `Od januára 2027 má nulový limit na doplatky dôchodca s dôchodkom do ${cis(D.limitDochodok)} € mesačne, ak všetky jeho príjmy nie sú vyššie ako ${cis(D.limitPrijem)} € za štvrťrok.\n\nDoplatok za najlacnejší náhradný liek potom v lekárni neplatí, uhradí ho za neho poisťovňa. Ak si vyberie drahší liek, rozdiel zaplatí.\n\nPošli to rodičom alebo starým rodičom.\n\nZdroj: zákon č. 363/2011 Z. z., § 87a a 87c`,
    tagy: '#slovensko #doplatkyliekov #zdravie #dochodca #peniaze',
  }),
  'fakticka/vek-kandidata': () => ({
    obraz: { typ: 'kviz', nadpis: 'Od koľkých rokov možno kandidovať za poslanca?', velkostNadpisu: 80, moznosti: ['Od 18 rokov', 'Od 21 rokov', 'Od 25 rokov'], spravna: 1, vysvetlenie: 'Kandidát musí mať 21 rokov, volebné právo a\u00a0trvalý pobyt na Slovensku.', zdroj: 'Zdroj: Ústava SR, čl. 74' },
    text: 'Voliť možno od 18 rokov. Od koľkých rokov však možno za poslanca Národnej rady kandidovať?\n\nZa poslanca možno zvoliť občana, ktorý má volebné právo, dosiahol 21 rokov a má trvalý pobyt na Slovensku.\n\nZdroj: Ústava SR, čl. 74',
    tagy: '#slovensko #parlament #narodnarada #ustava #volby',
  }),
  'fakticka/hlasovania-v-case': (D) => ({
    obraz: { typ: 'scena', scena: ['r-mesiace-0', 'r-mesiace-1'], vy: 1372, nadpis: 'Ako pribúdajú hlasovania v parlamente', rada: { popisy: D.mesiace, hodnoty: D.kumulativne }, body: D.mesiace.flatMap((m, i) => (body('r-mesiace-0')[`m${i}`] && m.startsWith('1/') ? [[m.slice(2), body('r-mesiace-0')[`m${i}`][0], body('r-mesiace-0')[`m${i}`][1] + 36]] : [])), veta: 'hlasovaní spolu, každý stĺpec je jeden mesiac', zaver: `Od októbra 2023 ich bolo ${cis(D.hlasovani)}. Každé nájdete na našom webe.`, zdroj: `Zdroj: nrsr.sk, stav ${D.stav}` },
    kontrola: D.kumulativne.at(-1) === D.hlasovani,
    text: `Od začiatku volebného obdobia v októbri 2023 hlasoval parlament ${cis(D.hlasovani)}-krát.\n\nKrivka stojí v mesiacoch bez schôdze a rastie, keď poslanci hlasujú o viacerých zákonoch naraz.\n\nZdroj: nrsr.sk, stav ${D.stav}, bez prezentácií`,
    tagy: '#slovensko #parlament #narodnarada #hlasovanie',
  }),
  'fakticka/kolko-navrhov-prejde': (D) => {
    const p = Math.round((100 * D.schvalenych) / D.hlasovani);
    return {
      obraz: { typ: 'scena', scena: ['r-prejde-0', 'r-prejde-1'], nadpis: 'Koľko hlasovaní v parlamente sa skončí schválením?', velkostNadpisu: 78, cislo: p, jednotka: '%', veta: 'hlasovaní sa od októbra 2023 skončilo schválením', zaver: `Ráta sa všetkých ${cis(D.hlasovani)} hlasovaní, aj o programe a pozmeňujúcich návrhoch.`, zdroj: `Zdroj: nrsr.sk, stav ${D.stav}` },
      text: `Z ${cis(D.hlasovani)} hlasovaní od októbra 2023 sa ${p} % skončilo schválením.\n\nRátajú sa všetky hlasovania: o zákonoch, pozmeňujúcich návrhoch, programe schôdze aj o postupe pri rokovaní.\n\nZdroj: nrsr.sk, 25. 10. 2023 – ${D.stav}, bez prezentácií`,
      tagy: '#slovensko #parlament #narodnarada #hlasovanie',
    };
  },
  'fakticka/kto-vrati-zakon': () => ({
    obraz: { typ: 'kviz3d', scena: ['r-zakon-0', 'r-zakon-1'], nadpis: 'Kto môže vrátiť schválený zákon parlamentu?', velkostNadpisu: 80, moznosti: ['Predseda vlády', 'Ústavný súd', 'Prezident'], spravna: 2, vysvetlenie: 'Prezident môže zákon vrátiť s\u00a0pripomienkami do 15 dní od doručenia.', zdroj: 'Zdroj: Ústava SR, čl. 102' },
    text: 'Parlament schváli zákon. Kto ho môže vrátiť na opätovné prerokovanie?\n\nPrezident, a to s pripomienkami do 15 dní od doručenia. Parlament ho potom prerokuje znova a na schválenie potrebuje aspoň 76 hlasov.\n\nZdroj: Ústava SR, čl. 84 a čl. 102',
    tagy: '#slovensko #parlament #narodnarada #ustava #zakony',
  }),
  'fakticka/v-ktory-den-sa-hlasuje': (D) => {
    const dni = ['Pondelok', 'Utorok', 'Streda', 'Štvrtok', 'Piatok'].map((n, i) => [n, `${cis((100 * D.dniTyzdna[i + 1]) / D.hlasovani, 1)} % hlasovaní`, D.dniTyzdna[i + 1]]).sort((a, b) => b[2] - a[2]);
    return {
      kontrola: D.dniTyzdna[0] === 0 && D.dniTyzdna[6] === 0,
      obraz: { typ: 'scena', scena: ['r-dni-0', 'r-dni-1'], nadpis: 'V ktorý deň sa v parlamente hlasuje najviac?', velkostNadpisu: 78, body: [1, 2, 3, 4, 5].flatMap((d) => [[`<b>${cis(D.dniTyzdna[d])}</b>`, body('r-dni-0')[`t${d - 1}`][0], body('r-dni-0')[`t${d - 1}`][1] - 44, D.dniTyzdna[d] === dni[0][2] ? '#ffc04d' : '#ffffff'], [['po', 'ut', 'st', 'št', 'pi'][d - 1], body('r-dni-0')[`d${d - 1}`][0], body('r-dni-0')[`d${d - 1}`][1] + 40]]), veta: '', zaver: `Najviac hlasovaní pripadá na ${{ Utorok: 'utorok', Streda: 'stredu', Štvrtok: 'štvrtok' }[dni[0][0]]}. Čo bolo naposledy, nájdete na webe.`, zdroj: `Zdroj: nrsr.sk, 25. 10. 2023 – ${D.stav}` },
      text: `V ktorý deň týždňa hlasuje parlament najčastejšie?\n\n${dni.map((d, i) => `${i + 1}. ${d[0].toLowerCase()}: ${cis(d[2])}`).join('\n')}\n\nZdroj: nrsr.sk, 25. 10. 2023 – ${D.stav}, bez prezentácií`,
      tagy: '#slovensko #parlament #narodnarada #hlasovanie',
    };
  },
  'fakticka/kolko-vystupeni': (D) => ({
    obraz: { typ: 'scena', scena: ['r-slovo-0', 'r-slovo-1'], naraz: true, nadpis: 'Koľkokrát sa rečníci v parlamente ujali slova?', velkostNadpisu: 80, cislo: D.vystupeni, veta: 'vystúpení zaznelo v tomto volebnom období', zaver: `Z toho ${cis(D.faktickych)} boli faktické poznámky. Prepisy nájdete na našom webe.`, zdroj: `Zdroj: nrsr.sk, stav ${D.stav}` },
    text: `Od októbra 2023 zaznelo v Národnej rade ${cis(D.vystupeni)} vystúpení poslancov, ministrov a ďalších rečníkov. Z toho ${cis(D.faktickych)} boli faktické poznámky.\n\nZdroj: nrsr.sk, 25. 10. 2023 – ${D.stav}, bez vedenia schôdze`,
    tagy: '#slovensko #parlament #narodnarada',
  }),

  // Január 2027 (scény grafika/sceny/januar-1.py, prvý obrázok s -0 je zhasnutá scéna)
  'mesto/turisticke-trasy': (D) => {
    const t = D.obce.filter((o) => o.turist > 0).sort((a, b) => b.turist - a.turist), b = body('j-trasy-2');
    return {
      kontrola: t[0].n === 'Vysoké Tatry' && t[1].n === 'Bratislava',
      obraz: { typ: 'scena', scena: ['j-trasy-2-0', 'j-trasy-2', 'j-trasy-1'], nadpis: 'Cez koľko obcí vedie turistická trasa?', cislo: t.length, body: t.slice(0, 2).map((o, i) => [`${o.n}<br><b>${cis(o.turist)} km</b>`, ...popisBodu(b[o.n], { 'Vysoké Tatry': [120, -70], Bratislava: [60, -150] }[o.n], i ? '#ffffff' : '#ffc04d')]), veta: 'obcí má aspoň kúsok značeného chodníka', zaver: 'Kam pôjdeš na prvú túru v novom roku?', zdroj: `Zdroj: OpenStreetMap, ${D.denTrasy}` },
      text: `Cez ${cis(t.length)} slovenských obcí vedie značená turistická trasa.\n\nNajviac kilometrov má mesto Vysoké Tatry (${cis(t[0].turist)} km), hneď za ním je Bratislava (${cis(t[1].turist)} km).\n\nKam pôjdeš na prvú túru v novom roku?\n\nZdroj: OpenStreetMap k ${D.denTrasy}, vlastný výpočet`,
      tagy: '#slovensko #mestovcislach #turistika #hory #tatry',
    };
  },
  'mesto/kraj-s-mestami': (D) => {
    const [a, b] = D.mestaKraje, z = D.mestaKraje.at(-1), k = (x) => x.n.replace(' kraj', ''), spolu = D.mestaKraje.reduce((s, x) => s + x.p, 0);
    return {
      kontrola: k(a) === 'Banskobystrický' && k(b) === 'Prešovský' && a.p > b.p && spolu === 141,
      obraz: { typ: 'kviz3d', scena: ['j-mesta-1-0', 'j-mesta-1'], nadpis: 'Ktorý kraj má najviac miest?', moznosti: ['Prešovský', 'Banskobystrický', 'Žilinský'], spravna: 1, vysvetlenie: `Má ich ${a.p}, Prešovský ${b.p}. Najmenej ich je v Bratislavskom, len ${z.p}.`, zdroj: `Zdroj: zoznam miest SR, ${D.mestaDen}` },
      text: `Na Slovensku je ${spolu} miest. V ktorom kraji ich je najviac?\n\n${D.mestaKraje.map((x) => `• ${x.n}: ${x.p}`).join('\n')}\n\nTipol si správne?\n\nZdroj: zoznam miest Slovenska, stav k ${D.mestaDen}`,
      tagy: '#slovensko #mestovcislach #kviz #mesto',
    };
  },
  'doplatky/zmena-doplatkov': (D) => {
    const n = D.novyRok, b = body('j-zoz-1');
    return {
      kontrola: n.rok === 2027 && n.up === 68 && n.down === 38,
      obraz: { typ: 'scena', scena: ['j-zoz-1-0', 'j-zoz-1'], nadpis: 'Koľkým liekom sa dnes mení doplatok?', body: [[`Stúpol<br><b>${n.up}</b>`, b.doluU[0], b.doluU[1] - 240, '#ff9a8c'], [`Klesol<br><b>${n.down}</b>`, b.doluD[0], b.doluD[1] - 160, '#7dffc0']], vy: 1390, veta: 'Jedna škatuľka je jedno balenie lieku.', zaver: 'Svoj doplatok si over ešte pred cestou do lekárne.', zdroj: `Zdroj: MZ SR, zoznam od 1. 1. ${n.rok}` },
      text: `Od 1. januára platí nový zoznam hradených liekov. Doplatok sa mení pri ${n.up + n.down} baleniach: pri ${n.up} stúpol a pri ${n.down} klesol.\n\nTen svoj si over ešte pred cestou do lekárne.\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam od 1. 1. ${n.rok}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #lekaren #novyrok',
    };
  },
  'doplatky/lekarne-na-mape': (D) => ({
    kontrola: D.lekarni > 2000,
    obraz: { typ: 'scena', scena: ['j-lekmapa-1-0', 'j-lekmapa-1', 'j-lek-1'], nadpis: 'Kde všade je na Slovensku lekáreň?', cislo: D.lekarni, veta: 'lekární a pobočiek. Každé svetielko je jedna z nich.', zaver: 'V noci hľadaj lekáreň s pohotovosťou. Rozpis zverejňuje tvoj kraj.', zdroj: `Zdroj: e-VÚC, ${D.lekarneDen}` },
    text: `Na Slovensku je ${cis(D.lekarni)} lekární a ich pobočiek. Na mape je každá z nich jedno svetielko.\n\nV noci a cez sviatky majú pohotovosť len niektoré. Rozpis zverejňujú samosprávne kraje a informácia má byť aj pri vchode do lekárne.\n\nKoľko ich máš v okolí ty?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.lekarneDen}, vyhláška č. 129/2012 Z. z.`,
    tagy: '#slovensko #doplatkyliekov #zdravie #lekaren #pohotovost',
  }),
  'doplatky/kolko-kupelov': (D) => {
    const K = D.kupele;
    return {
      kontrola: K.miesta.length === 26,
      obraz: { typ: 'kviz3d', scena: ['j-kup-1-0', 'j-kup-1'], nadpis: 'Na koľkých miestach Slovenska sú kúpele?', velkostNadpisu: 80, moznosti: ['Na 12', `Na ${K.miesta.length}`, 'Na 45'], spravna: 1, vysvetlenie: `Je v nich ${K.zariadeni} kúpeľov a liečební s povolením ministerstva.`, zdroj: `Zdroj: MZ SR, zoznam k ${K.den}` },
      text: `Na koľkých miestach Slovenska sú kúpele alebo kúpeľné liečebne?\n\nJe ich ${K.miesta.length} a pôsobí v nich ${K.zariadeni} zariadení s povolením ministerstva. Kúpeľnú liečbu cez poisťovňu navrhuje lekár a schvaľuje ju poisťovňa.\n\nV ktorých si bol naposledy?\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam k ${K.den}`,
      tagy: '#slovensko #doplatkyliekov #zdravie #kupele #kviz',
    };
  },
  'fakticka/schodze': (D) => {
    const n = D.schodze.length, posl = Math.max(...D.schodze.map((x) => x.c));
    return {
      kontrola: n > 40 && posl >= 67,
      obraz: { typ: 'scena', scena: ['j-sch-1-0', 'j-sch-1'], nadpis: 'Koľko schôdzí parlamentu už bolo?', cislo: n, veta: 'schôdzí, na ktorých sa od októbra 2023 hlasovalo', zaver: 'O zvolanie schôdze môže požiadať aj 30 poslancov.', zdroj: `Zdroj: nrsr.sk, stav ${D.stav}` },
      text: `Na koľkých schôdzach sa v tomto volebnom období hlasovalo?\n\nOd októbra 2023 ich bolo ${n}. Poradové čísla schôdzí siahajú po ${posl}, na niektorých sa teda nehlasovalo.\n\nSchôdzu zvoláva predseda Národnej rady. Musí to urobiť aj vtedy, keď o to písomne požiada aspoň 30 poslancov.\n\nZdroj: nrsr.sk k ${D.stav}, zákon č. 350/1996 Z. z., § 17`,
      tagy: '#slovensko #parlament #narodnarada',
    };
  },
  'fakticka/vybory': (D) => {
    const V = D.vybory, max = V.reduce((a, b) => (b.c > a.c ? b : a));
    return {
      kontrola: V.length === 19 && /európske/.test(max.n),
      obraz: { typ: 'scena', scena: ['j-vyb-1-0', 'j-vyb-1'], nadpis: 'Koľko výborov má Národná rada?', cislo: V.length, vy: 1390, veta: 'Pri každom stole sedia členovia výboru.', zaver: `Najväčší je výbor pre európske záležitosti, má ${max.c} členov.`, zdroj: `Zdroj: nrsr.sk, stav ${D.stav}` },
      text: `Národná rada má ${V.length} výborov. Posudzujú návrhy zákonov a každý má na starosti svoju oblasť, napríklad financie, zdravotníctvo alebo kultúru.\n\nNajväčší je výbor pre európske záležitosti, má ${max.c} členov. Zloženie všetkých nájdete na našom webe.\n\nZdroj: nrsr.sk, stav k ${D.stav}`,
      tagy: '#slovensko #parlament #narodnarada',
    };
  },
  'fakticka/skratene-konanie': (D) => {
    const S = D.skratene, n = S.reduce((s, [, p]) => s + p, 0), b = body('j-skr-2');
    return {
      kontrola: S.length === 4 && n === 69,
      obraz: { typ: 'scena', scena: ['j-skr-2-0', 'j-skr-2'], nadpis: 'Koľkokrát prešlo skrátené konanie?', body: S.map(([r, p], i) => [`${r}<br><b>${p}</b>`, b[`h${i}`][0], b[`h${i}`][1] + (i === 3 ? -55 : 45), ['#7fe0ff', '#ffc04d', '#b9a2ff', '#ff9fca'][i]]), vy: 1330, veta: `Spolu ${n}-krát od októbra 2023. Jeden spis je jedno schválenie.`, zaver: 'Skrátené konanie navrhuje vláda a schvaľuje parlament.', zdroj: `Zdroj: nrsr.sk, stav ${D.stav}` },
      text: `Skrátené legislatívne konanie je rýchlejšia cesta, pri ktorej pre návrh zákona neplatia bežné lehoty. Navrhuje ho vláda a hlasuje o ňom Národná rada.\n\nOd októbra 2023 ho schválila ${n}-krát:\n${S.map(([r, p]) => `• ${r}: ${p}`).join('\n')}\n\nZdroj: nrsr.sk k ${D.stav}, zákon č. 350/1996 Z. z., § 89`,
      tagy: '#slovensko #parlament #narodnarada #zakony',
    };
  },
  // 5. až 10. januára 2027 (scény grafika/sceny/januar-2.py)
  'mesto/druhe-najvyssie-mzdy': (D) => {
    const o = Object.entries(D.mzdy).sort((a, b) => b[1] - a[1]), e = (i) => `${cis(o[i][1])} €`;
    return {
      kontrola: D.rokMzdy === '2025' && o.slice(0, 4).map((x) => x[0]).join() === 'Bratislava,Trnava,Púchov,Košice',
      obraz: { typ: 'kviz3d', scena: ['j2-mzda-1-0', 'j2-mzda-1'], nadpis: 'Najvyššie mzdy má Bratislava. Kto je druhý?', velkostNadpisu: 80, moznosti: ['Okres Košice', 'Okres Trnava', 'Okres Púchov'], spravna: 1, vysvetlenie: `Trnava ${e(1)}, Púchov ${e(2)}, Košice ${e(3)}.`, zdroj: `Zdroj: ŠÚ SR, hrubé mzdy ${D.rokMzdy}` },
      text: `Najvyššiu priemernú mzdu má Bratislava. Ktorý okres je druhý?\n\n${o.slice(0, 5).map(([n, v], i) => `${i + 1}. ${n}: ${cis(v)} €`).join('\n')}\n\nTrnavu a Púchov delia len ${o[1][1] - o[2][1]} eurá. Priemer Slovenska je ${cis(D.mzdaSR)} €.\n\nTipol si správne?\n\nZdroj: Štatistický úrad SR, priemerná hrubá mesačná mzda podľa miesta práce, ${D.rokMzdy}. Bratislavu a Košice berieme ako celok.`,
      tagy: '#slovensko #mestovcislach #kviz #mzda #praca',
    };
  },
  'doplatky/lieky-bez-receptu': (D) => {
    const v = D.vydaj;
    return {
      kontrola: v.volne === 20 && v.spolu === 4532, // toľko krabičiek je v scéne
      obraz: { typ: 'scena', scena: ['j2-predpis-1-0', 'j2-predpis-1'], nadpis: 'Koľko hradených liekov kúpiš bez receptu?', cislo: v.volne, vx: 320, vy: 682, veta: `balení zo ${cis(v.spolu)}.<br>Svietia zelenou.`, zaver: 'S receptom ti časť ceny uhradí poisťovňa. Bez neho platíš celú.', zdroj: `Zdroj: MZ SR a ŠÚKL, zoznam od ${v.den}` },
      text: `V zozname hradených liekov je ${cis(v.spolu)} balení. Bez receptu z nich kúpiš len ${v.volne}, ostatné ti lekáreň vydá iba na predpis.\n\nAj pri týchto ${v.volne} sa recept oplatí: poisťovňa uhradí svoju časť. Bez receptu zaplatíš celú cenu.\n\nVedel si to?\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam od ${v.den}, spôsob výdaja podľa registra liekov ŠÚKL, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #lekaren #recept',
    };
  },
  'fakticka/na-kolko-rokov': () => ({
    obraz: { typ: 'kviz3d', scena: ['j2-roky-1-0', 'j2-roky-1'], nadpis: 'Na koľko rokov volíme poslancov?', moznosti: ['Na 3 roky', 'Na 4 roky', 'Na 5 rokov'], spravna: 1, vysvetlenie: 'Je ich 150. Prezidenta volíme na päť rokov.', zdroj: 'Zdroj: Ústava SR, čl. 73 a 101' },
    text: 'Na koľko rokov volíme poslancov Národnej rady?\n\nNa štyri. Národná rada má 150 poslancov. Prezidenta volíme na päť rokov.\n\nTipli ste si správne?\n\nZdroj: Ústava SR, čl. 73 a čl. 101',
    tagy: '#slovensko #parlament #narodnarada #kviz #volby',
  }),
  'mesto/skoly-v-obciach': (D) => ({
    kontrola: D.skoly.obci === 1385 && D.skoly.skol === 2703,
    obraz: { typ: 'scena', scena: ['j2-zs-1-0', 'j2-zs-1', 'j2-zs-2'], nadpis: 'V koľkých obciach je základná škola?', cislo: D.skoly.obci, veta: 'obcí a miest. Každé svetielko je jedna z nich.', zaver: 'V piatok 8. januára sa po prázdninách opäť začína učiť.', zdroj: 'Zdroj: CVTI SR, terén: Copernicus' },
    text: `V piatok 8. januára sa deti vracajú do škôl.\n\nZákladnú školu má ${cis(D.skoly.obci)} obcí a miest zo ${cis(D.obce.length)}. Škôl je spolu ${cis(D.skoly.skol)} a chodí do nich ${cis(D.skoly.ziakov)} žiakov.\n\nJe škola aj v tvojej obci, alebo deti dochádzajú?\n\nZdroj: Centrum vedecko-technických informácií SR, vlastný výpočet`,
    tagy: '#slovensko #mestovcislach #skola #deti #obec',
  }),
  'mesto/najnizsie-mesto': (D) => {
    const o = D.nizkeMesta, v = (n) => o.find((x) => x[0] === n)[1];
    return {
      kontrola: o[0][0] === 'Čierna nad Tisou' && o[1][0] === 'Trebišov' && o[0][1] < o[1][1] && v('Komárno') > v('Trebišov'),
      obraz: { typ: 'kviz3d', scena: ['j2-naj-1-0', 'j2-naj-1'], nadpis: 'Ktoré mesto leží najnižšie?', moznosti: ['Komárno', 'Trebišov', 'Čierna nad Tisou'], spravna: 2, vysvetlenie: `Leží ${v('Čierna nad Tisou')} metrov nad morom. Trebišov ${v('Trebišov')}, Komárno ${v('Komárno')}.`, zdroj: 'Zdroj: Wikidata' },
      text: `Ktoré slovenské mesto leží najnižšie nad morom?\n\n${o.slice(0, 5).map(([n, m], i) => `${i + 1}. ${n}: ${m} m`).join('\n')}\n\nTipol si správne? A v akej výške bývaš ty?\n\nZdroj: Wikidata, nadmorská výška miest`,
      tagy: '#slovensko #mestovcislach #kviz #zemepis #mesto',
    };
  },
  'mesto/najdazdivejsie-mesta': (D) => {
    const m = D.dazdMesta, b = body('j2-dazd-2'), z = m.at(-1);
    return {
      kontrola: m[0][0] === 'Námestovo' && m[1][0] === 'Trstená' && m[0][1] === m[1][1] && z[0] === 'Moldava nad Bodvou',
      obraz: { typ: 'scena', scena: ['j2-dazd-2-0', 'j2-dazd-2'], nadpis: 'Kde na Slovensku spadne najviac zrážok?', velkostNadpisu: 80, body: [[`Námestovo a Trstená<br><b>${cis(m[0][1])} mm</b>`, ...popisBodu(b['Námestovo'], [40, -140], '#8fe0ff')], [`Moldava nad Bodvou<br><b>${cis(z[1])} mm</b>`, ...popisBodu(b['Moldava nad Bodvou'], [0, 215], '#ffd79a')]], vy: 1372, veta: 'Z miest najviac na hornej Orave.', zaver: `Priemer Slovenska je ${cis(D.zrazkySR)} milimetrov za rok.`, zdroj: `Zdroj: Open-Meteo (ERA5), ${D.klimaObdobie}` },
      text: `Kde na Slovensku spadne najviac dažďa a snehu?\n\nZ miest sú na čele ${m[0][0]} a ${m[1][0]}, ročne tam spadne ${cis(m[0][1])} mm zrážok. Najmenej má ${z[0]}, ${cis(z[1])} mm. Priemer Slovenska je ${cis(D.zrazkySR)} mm.\n\nPrší u vás často?\n\nZdroj: Open-Meteo, model ERA5 (Copernicus), priemer rokov ${D.klimaObdobie}. Ide o výpočet z modelu pre štvorce asi 25 km, nie o meranie v meste.`,
      tagy: '#slovensko #mestovcislach #pocasie #orava #mapa',
    };
  },
  'doplatky/alkohol-v-letaku': () => ({
    obraz: { typ: 'kviz3d', scena: ['j2-letak-1-0', 'j2-letak-1'], nadpis: 'Kde v letáku lieku nájdeš, či môžeš piť alkohol?', velkostNadpisu: 76, moznosti: ['V časti 2', 'V časti 4', 'V časti 6'], spravna: 0, vysvetlenie: 'Volá sa „Čo potrebujete vedieť predtým, ako užijete liek“.', zdroj: 'Zdroj: písomné informácie, ŠÚKL' },
    text: 'Kde v letáku nájdeš, či sa liek znáša s alkoholom?\n\nPozri do časti 2, „Čo potrebujete vedieť predtým, ako užijete“ liek. Nájdeš tam aj jedlo, tehotenstvo a šoférovanie.\n\nLeták má vždy rovnakých šesť častí, takže to platí pri každom lieku. Keď si nie si istý, spýtaj sa lekárnika.\n\nVedel si to?\n\nZdroj: písomné informácie pre používateľa, Štátny ústav pre kontrolu liečiv',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #lieky',
  }),
  'doplatky/lekari-na-mape': (D) => {
    const a = D.ambulancie;
    return {
      kontrola: a.dospeli > 2000 && a.kraje.length === 8,
      obraz: { typ: 'scena', scena: ['j2-lekmapa-1-0', 'j2-lekmapa-1'], nadpis: 'Kde má Slovensko všeobecných lekárov?', cislo: a.dospeli, veta: 'ambulancií pre dospelých, každá svieti.', zaver: `Ďalších ${cis(a.deti)} ambulancií je pre deti a dorast.`, zdroj: `Zdroj: e-VÚC, ${a.den}, terén: Copernicus` },
      text: `Kde všade má Slovensko všeobecného lekára?\n\nV registroch krajov je ${cis(a.dospeli)} ambulancií pre dospelých a ${cis(a.deti)} pre deti a dorast. Každé svetielko na mape je jedna ambulancia pre dospelých.\n\nJeden lekár môže ordinovať aj na viacerých miestach.\n\nMáš svojho lekára blízko?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${a.den}`,
      tagy: '#slovensko #doplatkyliekov #zdravie #lekar #mapa',
    };
  },
  'doplatky/kolko-je-nemocnic': (D) => {
    const S = D.siet, b = body('j2-nem-1'), n = S.reduce((s, x) => s + x[1], 0);
    return {
      kontrola: n === 88,
      obraz: { typ: 'scena', scena: ['j2-nem-1-0', 'j2-nem-1'], nadpis: 'Koľko nemocníc je v sieti?', cislo: n, body: S.map(([, p], i) => [`${['I. úroveň', 'II. až V. úroveň', 'špecializované', 'partnerské'][i]} <b>${p}</b>`, b[`n${i}`][0], b[`n${i}`][1] + 32, ['#8fe0ff', '#7dffc0', '#d0adff', '#ffd27a'][i]]), vx: 320, vy: 682, veta: 'Jedna budova<br>je jedna nemocnica.', zaver: 'Čím vyššia úroveň, tým zložitejšie zákroky.', zdroj: 'Zdroj: MZ SR, zákon č. 540/2021' },
      text: `V sieti je ${n} nemocníc a nie každá robí to isté:\n\n• I. úroveň: ${S[0][1]},\n• II. až V. úroveň: ${S[1][1]},\n• špecializované: ${S[2][1]},\n• partnerské: ${S[3][1]}.\n\nČím vyššia úroveň, tým zložitejšie výkony nemocnica robí.\n\nKtorú máš najbližšie?\n\nZdroj: Ministerstvo zdravotníctva SR, sieť nemocníc, zákon č. 540/2021 Z. z.`,
      tagy: '#slovensko #doplatkyliekov #zdravie #nemocnica',
    };
  },
  'fakticka/koho-navrhy-prejdu': (D) => {
    const N = D.navrhy, b = body('j2-nav-2'), pc = ([a, z]) => Math.round((100 * z) / a);
    return {
      kontrola: N.poslanci[0] === 460 && N.vlada[0] === 299,
      obraz: { typ: 'scena', scena: ['j2-nav-2-0', 'j2-nav-2'], nadpis: 'Čie návrhy sa častejšie stanú zákonom?', velkostNadpisu: 80, body: [['poslanci', 'Poslanci', '#8fb4ff'], ['vlada', 'Vláda', '#ffd27a']].map(([k, t, f]) => [`${t}<br><b>${N[k][1]} z ${N[k][0]}</b>`, b[k][0], b[k][1] - 75, f]), vy: 650, veta: 'Zelené listy už vyšli v Zbierke zákonov.', zaver: `Vláde vyšlo ${pc(N.vlada)} % návrhov, poslancom ${pc(N.poslanci)} %.`, zdroj: `Zdroj: nrsr.sk, ${D.stav}` },
      text: `Čie návrhy sa častejšie stanú zákonom, poslancov alebo vlády?\n\nOd októbra 2023 vyšlo v Zbierke zákonov:\n• ${N.vlada[1]} z ${N.vlada[0]} návrhov vlády (${pc(N.vlada)} %),\n• ${N.poslanci[1]} z ${N.poslanci[0]} návrhov poslancov (${pc(N.poslanci)} %).\n\nRátame návrhy, o ktorých sa hlasovalo. Časť z nich sa ešte prerokúva.\n\nPrekvapil vás ten rozdiel?\n\nZdroj: nrsr.sk k ${D.stav}, vlastný výpočet`,
      tagy: '#slovensko #parlament #narodnarada #zakony #vlada',
    };
  },
  'fakticka/nikto-proti': (D) => {
    const B = D.bezProti;
    return {
      kontrola: B.spolu === 1414 && Math.round(B.podiel) === 30,
      obraz: { typ: 'scena', scena: ['j2-proti-1-0', 'j2-proti-1'], nadpis: 'Koľkokrát nebol v parlamente nikto proti?', velkostNadpisu: 80, cislo: B.spolu, vx: 560, vy: 682, veta: `hlasovaní zo ${cis(D.hlasovani)}<br>od októbra 2023`, zaver: `Je to asi ${Math.round(B.podiel)} zo 100. Poslanci sa však mohli aj zdržať.`, zdroj: `Zdroj: nrsr.sk, ${D.stav}` },
      text: `Koľkokrát nebol pri hlasovaní v parlamente nikto proti?\n\nOd októbra 2023 to bolo ${cis(B.spolu)}-krát zo ${cis(D.hlasovani)} hlasovaní, teda asi ${Math.round(B.podiel)} zo 100.\n\nNeznamená to, že boli všetci za. Poslanci sa mohli zdržať alebo nehlasovať.\n\nČakali ste viac, alebo menej?\n\nZdroj: nrsr.sk k ${D.stav}, bez prezentácií, vlastný výpočet`,
      tagy: '#slovensko #parlament #narodnarada #hlasovanie',
    };
  },
  'fakticka/remiza-v-parlamente': (D) => ({
    kontrola: D.tesne.find((x) => x.d === '2026-11-10')?.c.Z === 75,
    obraz: { typ: 'scena', scena: ['j2-tes-1-0', 'j2-tes-1'], nadpis: 'Hlasovanie sa skončí 75\u00a0:\u00a075. Prejde návrh?', velkostNadpisu: 80, body: [['Za <b>75</b>', body('j2-tes-1').za_h[0], body('j2-tes-1').za_h[1] - 40, '#7dffc0'], ['Proti <b>75</b>', body('j2-tes-1').proti_h[0], body('j2-tes-1').proti_h[1] - 40, '#ffa99c']], vy: 650, veta: 'Stalo sa to 10. novembra 2026.', zaver: 'Neprejde. Pri 150 prítomných treba 76 hlasov.', zdroj: 'Zdroj: Ústava SR, čl. 84, nrsr.sk' },
    text: 'Hlasovanie v parlamente sa skončí 75 : 75. Prejde návrh?\n\nNeprejde. Na schválenie treba nadpolovičnú väčšinu prítomných poslancov. Keď je ich v sále 150, treba 76 hlasov. Predseda nerozhoduje, má jeden hlas ako ostatní.\n\nStalo sa to 10. novembra 2026: 75 poslancov bolo za a 75 proti.\n\nVedeli ste to?\n\nZdroj: Ústava SR, čl. 84, nrsr.sk',
    tagy: '#slovensko #parlament #narodnarada #hlasovanie',
  }),
  // 12. až 17. januára 2027 (scény grafika/sceny/januar-3*.py)
  'mesto/druhe-mesto-vysokoskolakov': (D) => {
    const V = D.vysoke, p = (i) => `${cis(V[i].v, 1)} %`;
    return {
      kontrola: V.slice(0, 3).map((o) => o.n).join() === 'Bratislava,Nitra,Banská Bystrica',
      obraz: { typ: 'kviz3d', scena: ['j3-vys-1-0', 'j3-vys-1'], posun: -200, nadpis: 'Najviac vysokoškolákov má Bratislava. Kto je druhý?', velkostNadpisu: 76, moznosti: ['Košice', 'Nitra', 'Banská Bystrica'], spravna: 1, vysvetlenie: `Nitra ${p(1)}, Banská Bystrica ${p(2)}, Bratislava ${p(0)}.`, zdroj: 'Zdroj: ŠÚ SR, sčítanie 2021' },
      text: `Najväčší podiel vysokoškolákov má z krajských miest Bratislava. Ktoré je druhé?\n\nNitra. Vysokú školu tam má ${p(1)} obyvateľov, tesne za ňou je Banská Bystrica s ${p(2)}. Bratislava má ${p(0)}.\n\nTipol si správne?\n\nZdroj: Štatistický úrad SR, sčítanie obyvateľov 2021, podiel zo všetkých obyvateľov`,
      tagy: '#slovensko #mestovcislach #kviz #nitra #vzdelanie',
    };
  },
  'mesto/kolko-bytov-pribudlo': (D) => {
    const B = D.byty, x = (r) => B.find((o) => o.r === r), max = B.reduce((a, b) => (b.spolu > a.spolu ? b : a)), b = body('j3-byt-1'), n = x(2025);
    return {
      kontrola: max.r === 2020 && B.at(-1).r === 2025 && B.filter((o) => o.r > 2004).every((o) => o.spolu >= n.spolu),
      obraz: { typ: 'scena', scena: ['j3-byt-1-0', 'j3-byt-1'], nadpis: 'Koľko bytov a domov u nás ročne pribudne?', velkostNadpisu: 80, vy: 1385, veta: 'Vyššia budova znamená viac nových bytov.', body: [[2020, -105], [2025, -80]].map(([r, dy]) => [`${r}<br><b>${cis(x(r).spolu)}</b>`, b[`r${r}`][0], b[`r${r}`][1] + dy, r === 2025 ? '#ffc04d' : '#ffffff']), zaver: 'V roku 2025 ich pribudlo najmenej od roku 2004.', zdroj: 'Zdroj: ŠÚ SR, dokončené byty' },
      text: `Koľko nových bytov a domov na Slovensku ročne pribudne?\n\n• 2002: ${cis(x(2002).spolu)}\n• 2020: ${cis(max.spolu)}, najviac od roku 2002\n• 2024: ${cis(x(2024).spolu)}\n• 2025: ${cis(n.spolu)}, najmenej od roku 2004\n\nZ tých v roku 2025 bolo ${cis(n.domy)} v rodinných domoch.\n\nStavia sa u vás?\n\nZdroj: Štatistický úrad SR, dokončené byty vrátane rodinných domov`,
      tagy: '#slovensko #mestovcislach #byvanie #byty #stavba',
    };
  },
  'mesto/obce-na-ovce': (D) => {
    const O = D.ovce;
    return {
      kontrola: O.pocet === 346, // toľko oviec je v scéne
      obraz: { typ: 'scena', scena: ['j3-ovc-1-0', 'j3-ovc-1'], nadpis: 'Koľko obcí má názov, ktorý sa končí na -ovce?', velkostNadpisu: 80, cislo: O.pocet, vx: 420, vy: 682, veta: 'Každá ovca<br>je jedna obec.', zaver: 'Najväčšie z nich sú Michalovce.', zdroj: 'Zdroj: ŠÚ SR, zoznam obcí' },
      text: `Koľko slovenských obcí má názov, ktorý sa končí na „-ovce“?\n\nPresne ${O.pocet}, teda asi každá ôsma. Najviac ich je na východe:\n${O.kraje.slice(0, 3).map((k) => `• ${k.n ?? k[0]}: ${k.p ?? k.v ?? k[1]}`).join('\n')}\n\nNajväčšie z nich sú Michalovce.\n\nJe medzi nimi aj tvoja obec?\n\nZdroj: Štatistický úrad SR, zoznam obcí, vlastný výpočet`,
      tagy: '#slovensko #mestovcislach #obec #nazvyobci',
    };
  },
  'mesto/najhustejsie-mesto': (D) => {
    const m = (n) => D.hustota.find((o) => o.n === n), c = (n) => cis(m(n).v);
    return {
      kontrola: D.hustota[0].n === 'Svit' && D.hustota[1].n === 'Bratislava' && D.hustota[2].n === 'Prešov',
      obraz: { typ: 'kviz3d', scena: ['j3-hus-1-0', 'j3-hus-1'], posun: -110, nadpis: 'Ktoré mesto je najhustejšie zaľudnené?', velkostNadpisu: 84, moznosti: ['Bratislava', 'Prešov', 'Svit'], spravna: 2, vysvetlenie: `Na km² tam žije ${c('Svit')} ľudí. V Bratislave ${c('Bratislava')}, v Prešove ${c('Prešov')}.`, zdroj: `Zdroj: ŠÚ SR, ${D.rokObyv}` },
      text: `Ktoré mesto na Slovensku je najhustejšie zaľudnené?\n\nSvit pod Tatrami. Na kilometri štvorcovom tam žije ${c('Svit')} ľudí, v Bratislave ${c('Bratislava')} a v Prešove ${c('Prešov')}.\n\nSvit má len asi ${cis(m('Svit').ha / 100, 1)} km² územia, kým Bratislava má v hraniciach aj lesy, polia a Dunaj.\n\nTipol si správne?\n\nZdroj: Štatistický úrad SR, 31. 12. ${D.rokObyv}, výmera katastra, vlastný výpočet`,
      tagy: '#slovensko #mestovcislach #kviz #svit #mesto',
    };
  },
  'doplatky/mamografia-od-kolkych': () => ({
    obraz: { typ: 'kviz3d', scena: ['j3-mam-1-0', 'j3-mam-1'], posun: -190, nadpis: 'Od koľkých rokov má žena nárok na preventívnu mamografiu?', velkostNadpisu: 72, moznosti: ['Od 35 rokov', 'Od 45 rokov', 'Od 55 rokov'], spravna: 1, vysvetlenie: 'Raz za dva roky až do 74 rokov. Pozvánku posiela poisťovňa.', zdroj: 'Zdroj: zdravotné poisťovne, od 1. 7. 2026' },
    text: 'Od koľkých rokov má žena nárok na preventívnu mamografiu?\n\nOd 45 do 74 rokov, raz za dva roky. Pozývací list posiela zdravotná poisťovňa. Ak neprišiel, opýtaj sa svojej poisťovne alebo gynekológa.\n\nPri hrčke alebo inej zmene na prsníku nečakaj na pozvánku a choď k lekárovi hneď.\n\nPošli to žene, na ktorej ti záleží.\n\nZdroj: zdravotné poisťovne, podmienky skríningu prsníka od 1. 7. 2026',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #mamografia',
  }),
  'doplatky/co-este-hradi-poistovna': (D) => {
    const P = D.pomocky;
    return {
      kontrola: P.spolu === 4316,
      obraz: { typ: 'scena', scena: ['j3-pom-1-0', 'j3-pom-1'], nadpis: 'Čo všetko hradí poisťovňa okrem liekov?', velkostNadpisu: 80, cislo: P.spolu, vy: 1385, veta: 'zdravotníckych pomôcok bolo v zozname', zaver: 'Predpisuje ich lekár na poukaz.', zdroj: 'Zdroj: MZ SR, zoznam od 1. 10. 2026' },
      text: `Poisťovňa nehradí len lieky. V zozname platnom od 1. októbra 2026 bolo aj ${cis(P.spolu)} zdravotníckych pomôcok: obväzy, okuliare, ortézy, barly, načúvacie prístroje či vozíky.\n\nPredpisuje ich lekár na poukaz. Pri každej je určené, koľko zaplatí poisťovňa a ako často na ňu máš nárok.\n\nVedel si to?\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam kategorizovaných zdravotníckych pomôcok od 1. 10. 2026`,
      tagy: '#slovensko #doplatkyliekov #zdravie #pomocky #poistovna',
    };
  },
  'doplatky/sobota-poobede': (D) => {
    const H = D.hodiny;
    return {
      kontrola: Math.round(H.spolu / H.sobota15) === 6, // v scéne svieti jedna zo šiestich
      obraz: { typ: 'scena', scena: ['j3-sob-2-0', 'j3-sob-2'], nadpis: 'Koľko lekární je v sobotu otvorených aj po tretej?', velkostNadpisu: 76, cislo: H.sobota15, vy: 1385, veta: `lekární z ${cis(H.spolu)}, asi každá šiesta`, zaver: 'Pohotovosť zverejňuje na webe tvoj kraj.', zdroj: `Zdroj: e-VÚC, ${D.lekarneDen}` },
      text: `Je sobota popoludní a potrebuješ lekáreň? Po 15.00 je otvorených ${cis(H.sobota15)} z ${cis(H.spolu)} verejných lekární, ktoré majú v registri uvedené hodiny. To je asi každá šiesta.\n\nPreto sa oplatí hodiny vopred overiť. Rozpis pohotovostných služieb zverejňuje kraj.\n\nVieš o takej vo svojom okolí?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.lekarneDen}, bežné otváracie hodiny bez pobočiek, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #lekaren #sobota',
    };
  },
  'doplatky/ked-stiahnu-liek': (D) => {
    const S = D.stiahnute;
    return {
      kontrola: S.pocet === 14 && S.sarze === 13,
      obraz: { typ: 'scena', scena: ['j3-sti-1-0', 'j3-sti-1'], nadpis: 'Koľkokrát vlani sťahovali lieky z lekární?', velkostNadpisu: 80, cislo: S.pocet, posun: 70, vy: 1385, veta: `oznámení, v ${S.sarze} išlo len o vybrané šarže`, zaver: 'Číslo šarže nájdeš na krabičke.', zdroj: 'Zdroj: ŠÚKL, oznámenia 2026' },
      text: `V roku 2026 zverejnil Štátny ústav pre kontrolu liečiv ${S.pocet} oznámení o stiahnutí lieku z lekární. V ${S.sarze} z nich išlo len o vybrané šarže, teda o konkrétne výrobné dávky.\n\nMáš doma liek z oznámenia? Porovnaj šaržu na krabičke a opýtaj sa lekárnika. Liek neprestaň užívať sám.\n\nPozrel si si niekedy šaržu na krabičke?\n\nZdroj: Štátny ústav pre kontrolu liečiv, oznámenia o stiahnutí liekov z trhu, 2026`,
      tagy: '#slovensko #doplatkyliekov #zdravie #lekaren #lieky',
    };
  },
  'fakticka/rekordny-den': (D) => {
    const R = D.rekord, b = body('j3-rus-1');
    return {
      kontrola: R.dni[0][1] === 409 && R.median === 20,
      obraz: { typ: 'scena', scena: ['j3-rus-1-0', 'j3-rus-1'], nadpis: 'Koľkokrát môže parlament hlasovať za jeden deň?', velkostNadpisu: 80, body: [[`8. 2. 2024<br><b>${R.dni[0][1]}</b>`, b.rekord_d[0], b.rekord_d[1] - 5, '#ffc04d'], [`bežný deň<br><b>${R.median}</b>`, b.bezny_d[0], b.bezny_d[1] - 5, '#8fb4ff']], vy: 650, veta: 'Jeden list je jedno hlasovanie.', zaver: 'Rekord trval od rána do pol deviatej večer.', zdroj: `Zdroj: nrsr.sk, ${D.stav}` },
      text: `Najviac hlasovaní za jeden deň bolo 8. februára 2024: ${R.dni[0][1]}. Hlasovalo sa od 9.28 do 20.26 a ${R.jeden} z nich patrilo k jedinému zákonu.\n\nV bežný hlasovací deň ich je ${R.median}.\n\nVydržali by ste to?\n\nZdroj: nrsr.sk, október 2023 až ${D.stav}, vlastný výpočet`,
      tagy: '#slovensko #parlament #narodnarada #hlasovanie',
    };
  },
  'fakticka/kolko-musi-byt-v-sale': () => ({
    obraz: { typ: 'kviz3d', scena: ['j3-uzn-1-0', 'j3-uzn-1'], posun: -230, nadpis: 'Koľko poslancov musí byť v sále, aby mohli hlasovať?', velkostNadpisu: 76, moznosti: ['Aspoň 50', 'Aspoň 76', 'Všetkých 150'], spravna: 1, vysvetlenie: 'Je to viac než polovica zo 150. Bez nich sa schôdza preruší.', zdroj: 'Zdroj: Ústava SR, čl. 84' },
    text: 'Koľko poslancov musí byť v sále, aby Národná rada mohla rozhodovať?\n\nAspoň 76 zo 150. Keď sa ich toľko nezíde ani do 15 minút, predsedajúci schôdzu preruší.\n\nTipli ste si správne?\n\nZdroj: Ústava SR, čl. 84, zákon č. 350/1996 Z. z.',
    tagy: '#slovensko #parlament #narodnarada #kviz #ustava',
  }),
  'fakticka/zmeny-v-zakone': (D) => {
    const P = D.pozmenujuce, pc = ([a, c]) => Math.round((100 * c) / a);
    return {
      kontrola: P.spolu[0] === 1250 && P.spolu[1] === 514,
      obraz: { typ: 'scena', scena: ['j3-poz-1-0', 'j3-poz-1'], nadpis: 'Koľkokrát sa hlasovalo o zmene v zákone?', velkostNadpisu: 80, cislo: P.spolu[0], velkost: 120, posun: 45, vx: 430, vy: 650, veta: 'hlasovaní od<br>októbra 2023', zaver: `Prešlo ${P.spolu[1]} z nich, teda asi ${pc(P.spolu)} zo\u00a0100.`, zdroj: `Zdroj: nrsr.sk, ${D.stav}` },
      text: `Skôr než poslanci hlasujú o celom zákone, rozhodujú o jeho zmenách. Volajú sa pozmeňujúce návrhy.\n\nOd októbra 2023 o nich hlasovali ${cis(P.spolu[0])}-krát a prešlo ${cis(P.spolu[1])} z nich, teda asi ${pc(P.spolu)} zo 100. Pri návrhoch z rozpravy to bolo ${pc(P.rozprava)} zo 100, pri návrhoch z výborov ${pc(P.vybory)}.\n\nČakali ste viac, alebo menej?\n\nZdroj: nrsr.sk k ${D.stav}, vlastný výpočet`,
      tagy: '#slovensko #parlament #narodnarada #zakony',
    };
  },
  'fakticka/ked-prezident-vrati-zakon': (D) => {
    const [n, z] = D.vratene;
    return {
      kontrola: n === 13 && z === 12,
      obraz: { typ: 'scena', scena: ['j3-vra-1-0', 'j3-vra-1'], nadpis: 'Čo sa stane, keď prezident zákon vráti?', velkostNadpisu: 80, vy: 1385, veta: 'Poslanci hlasujú znova. Treba 76 hlasov.', zaver: `Z ${n} vrátených zákonov schválili znova ${z}.`, zdroj: `Zdroj: Ústava SR, nrsr.sk, ${D.stav}` },
      text: `Prezident môže schválený zákon do 15 dní vrátiť parlamentu. Poslanci potom hlasujú znova a potrebujú aspoň 76 hlasov.\n\nOd októbra 2023 takto opätovne hlasovali o ${n} zákonoch. Schválili ich ${z}, jeden neprešiel.\n\nVedeli ste to?\n\nZdroj: Ústava SR, čl. 84, 87 a 102, nrsr.sk k ${D.stav}, vlastný výpočet`,
      tagy: '#slovensko #parlament #narodnarada #prezident #zakony',
    };
  },

  // 25. až 31. januára 2027 (scény januar-5*.py)
  'mesto/mzda-od-2009': (D) => {
    const M = D.mzdaRad.filter(([r]) => [2009, 2015, 2020, 2025].includes(r)), b = body('j5-mzdy-1');
    return {
      kontrola: M.map((x) => x.join()).join(' ') === '2009,803 2015,993 2020,1324 2025,1864',
      obraz: { typ: 'scena', scena: ['j5-mzdy-1-0', 'j5-mzdy-1'], posun: -80, nadpis: 'Ako sa zmenila priemerná mzda od roku 2009?', velkostNadpisu: 80, body: M.map(([r, v], i) => [`${r}<br><b>${cis(v)} €</b>`, b[`d${i}`][0], b[`d${i}`][1] + 75, i === 3 ? '#ffc04d' : '#fff']), vy: 1385, veta: 'Jedna minca je 50 eur hrubej mzdy.', zaver: 'Za ten čas zdraželi aj tovary a služby.', zdroj: 'Zdroj: ŠÚ SR, hrubá mzda' },
      text: `Priemerná hrubá mesačná mzda na Slovensku:\n\n${M.map(([r, v]) => `• ${r}: ${cis(v)} €`).join('\n')}\n\nJe to viac než dvojnásobok. Za ten čas však zdraželi aj tovary a služby, takže kúpiť si za ňu dvakrát toľko nemôžeš.\n\nPamätáš si svoju prvú výplatu?\n\nZdroj: Štatistický úrad SR, priemerná hrubá mesačná mzda podľa miesta práce`,
      tagy: '#slovensko #mestovcislach #mzda #plat #praca',
    };
  },
  'mesto/kolko-izieb': (D) => {
    const B = D.byty;
    return {
      kontrola: cis(B.izby, 1) === '3,3',
      obraz: { typ: 'kviz3d', scena: ['j5-izb-1-0', 'j5-izb-1'], posun: -130, nadpis: 'Koľko izieb má priemerný slovenský byt?', velkostNadpisu: 84, moznosti: ['Asi dve', 'Asi tri', 'Asi štyri'], spravna: 1, vysvetlenie: 'V priemere 3,3 obytnej miestnosti, rátame aj rodinné domy.', zdroj: 'Zdroj: ŠÚ SR, sčítanie 2021' },
      text: `Koľko izieb má priemerný slovenský byt?\n\nAsi tri. Pri sčítaní v roku 2021 vychádzalo na jeden byt alebo rodinný dom ${cis(B.izby, 1)} obytnej miestnosti a asi ${Math.round(B.m2)} m².\n\nTipol si správne?\n\nZdroj: Štatistický úrad SR, sčítanie obyvateľov, domov a bytov 2021, vlastný výpočet`,
      tagy: '#slovensko #mestovcislach #kviz #byvanie #byt',
    };
  },
  'mesto/kolko-je-luciek': (D) => {
    const L = D.menovci.top.find((x) => x.n === 'Lúčka').obce;
    return {
      kontrola: L.length === 4 && D.menovci.top.length === 2,
      obraz: { typ: 'kviz3d', scena: ['j5-luckviz-1-0', 'j5-luckviz-1'], posun: 20, nadpis: 'Koľko slovenských obcí sa volá Lúčka?', velkostNadpisu: 84, moznosti: ['Jedna', 'Dve', 'Štyri'], spravna: 2, vysvetlenie: 'V okresoch Sabinov, Svidník, Rožňava a Levoča.', zdroj: `Zdroj: ŠÚ SR, ${D.rokObyv}` },
      text: `Koľko slovenských obcí sa volá Lúčka?\n\nŠtyri. Ležia v okresoch Sabinov, Svidník, Rožňava a Levoča. Štyrikrát je na mape aj Porúbka.\n\nRovnaký názov ako iná obec má spolu ${D.menovci.obci} slovenských obcí.\n\nTipol si správne?\n\nZdroj: Štatistický úrad SR, zoznam obcí ${D.rokObyv}, vlastný výpočet`,
      tagy: '#slovensko #mestovcislach #kviz #obec #lucka',
    };
  },
  'mesto/slovensko-sto-policok': (D) => {
    const p = D.poda.p, b = body('j5-pol-1'), x = (k) => Math.round(p[k]);
    return {
      kontrola: x('les') === 41 && x('orna') === 29 && x('ttp') === 17 && x('zast') === 5,
      obraz: { typ: 'scena', scena: ['j5-pol-1-0', 'j5-pol-1'], posun: -50, nadpis: 'Keby malo Slovensko sto políčok', velkostNadpisu: 90, body: [[`les <b>${x('les')}</b>`, ...b.les, '#7dffa8'], [`polia <b>${x('orna')}</b>`, ...b.orna, '#ffc04d'], [`lúky <b>${x('ttp')}</b>`, ...b.ttp, '#c6f59a'], [`zástavba <b>${x('zast')}</b>`, b.zast[0] - 70, b.zast[1] - 10, '#ffb09c']], vy: 1385, veta: 'Domy, cesty a dvory zaberú len päť.', zaver: 'Čo by na políčkach prevládalo u teba?', zdroj: `Zdroj: ŠÚ SR, ${D.poda.rok}` },
      text: `Rozdeľme Slovensko na sto rovnakých políčok:\n\n• ${x('les')} lesov\n• ${x('orna')} polí\n• ${x('ttp')} lúk a pasienkov\n• ${x('zast')} zastavaných plôch\n• zvyšok sú voda, záhrady, sady, vinice a ostatné plochy\n\nČakal si viac lesa, alebo menej?\n\nZdroj: Štatistický úrad SR, výmera územia podľa katastra ${D.poda.rok}, zaokrúhlené`,
      tagy: '#slovensko #mestovcislach #les #polia #priroda',
    };
  },
  'doplatky/gastroenterolog-mapa': (D) => {
    const G = D.gastro, a = G.kraje[0], z = G.kraje.at(-1), na = (x) => cis(x.na10 * 10, 1);
    return {
      kontrola: G.pocet === 258 && G.miest === 71 && a.n === 'Bratislavský' && z.n === 'Trnavský',
      obraz: { typ: 'scena', scena: ['j5-gas-1-0', 'j5-gas-1'], nadpis: 'Kde na Slovensku nájdeš gastroenterológa?', velkostNadpisu: 80, cislo: G.pocet, vx: 400, vy: 665, veta: `ambulancií v ${G.miest}<br>mestách a obciach`, zaver: 'Najmenej na obyvateľa ich má Trnavský kraj.', zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Gastroenterológ lieči ťažkosti so žalúdkom, črevami a pečeňou. V registroch krajov je ${G.pocet} takýchto ambulancií pre dospelých v ${G.miest} mestách a obciach.\n\nNajviac ich je v Bratislavskom kraji, ${na(a)} na stotisíc obyvateľov, najmenej v Trnavskom, ${na(z)}.\n\nAko ďaleko to máš k svojmu?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, Štatistický úrad SR, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #lekar #gastroenterologia',
    };
  },
  'doplatky/limit-s-preukazom': () => ({
    obraz: { typ: 'kviz3d', scena: ['j5-tzp-1-0', 'j5-tzp-1'], posun: -150, nadpis: 'Aký limit na doplatky máš s preukazom ŤZP?', velkostNadpisu: 80, moznosti: ['12 €', '30 €', '50 €'], spravna: 0, vysvetlenie: 'Platí na štvrťrok. Pri nízkom príjme je limit 0 €.', zdroj: 'Zdroj: zákon č. 363/2011, § 87a' },
    text: 'Aký je v roku 2027 štvrťročný limit doplatkov za lieky s preukazom ŤZP?\n\n12 €. Pri nízkom príjme je to 0 €. Do limitu sa počíta doplatok za najlacnejší náhradný liek a sumu nad limit vráti poisťovňa.\n\nTipol si správne?\n\nZdroj: zákon č. 363/2011 Z. z., § 87a, znenie od 1. 1. 2027',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #tzp',
  }),
  'doplatky/urologicka-od-kolkych': () => ({
    obraz: { typ: 'kviz3d', scena: ['j5-uro-1-0', 'j5-uro-1'], posun: -80, nadpis: 'Od koľkých rokov má muž nárok na prehliadku u urológa?', velkostNadpisu: 76, moznosti: ['Od 40 rokov', 'Od 50 rokov', 'Od 60 rokov'], spravna: 1, vysvetlenie: 'Raz za tri roky. Pri rakovine prostaty v rodine už po štyridsiatke.', zdroj: 'Zdroj: zákon č. 577/2004' },
    text: 'Od koľkých rokov má muž nárok na preventívnu prehliadku u urológa?\n\nOd 50 rokov, raz za tri roky. Hradí ju poisťovňa. Ak mal rakovinu prostaty otec, brat alebo syn, nárok je už nad 40 rokov.\n\nPri ťažkostiach nečakaj na prevenciu a choď k lekárovi hneď.\n\nPošli to otcovi alebo manželovi.\n\nZdroj: zákon č. 577/2004 Z. z., príloha č. 2, znenie od 1. 1. 2027',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #prevencia',
  }),
  'doplatky/zubna-pohotovost-mapa': (D) => {
    const M = D.zubyMesta;
    return {
      kontrola: M.length === 23,
      obraz: { typ: 'scena', scena: ['j5-zub-1-0', 'j5-zub-1'], nadpis: 'Zub ťa rozbolí cez víkend. Kam ísť?', velkostNadpisu: 84, cislo: M.length, vx: 330, vy: 665, veta: 'miest má zubnú<br>pohotovosť', zaver: 'Hodiny si pred cestou over na webe kraja.', zdroj: `Zdroj: e-VÚC, ${D.pohotovostiDen}` },
      text: `Zubnú pohotovosť majú podľa registrov krajov v ${M.length} mestách:\n\n${M.map((x) => x[0]).join(', ')}.\n\nNeslúži sa všade každý deň, preto si hodiny pred cestou over na webe svojho kraja.\n\nUlož si to, raz sa to zíde.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.pohotovostiDen}`,
      tagy: '#slovensko #doplatkyliekov #zdravie #zubar #pohotovost',
    };
  },
  'fakticka/ako-najst-hlasovanie': (D) => ({
    kontrola: D.hlasovani === 4757,
    obraz: { typ: 'scena', scena: ['j5-hla-1-0', 'j5-hla-1'], nadpis: 'Ako zistíte, ako poslanci hlasovali?', velkostNadpisu: 80, vy: 1385, veta: 'Stačí napísať jedno slovo.', zaver: `Na webe je ${cis(D.hlasovani)} hlasovaní.`, zdroj: `Zdroj: nrsr.sk, ${D.stav}` },
    text: `Ako poslanci hlasovali o rozpočte alebo o dôchodkoch? Zistíte to za pol minúty:\n\n1. otvorte na našom webe stránku Hlasovania\n2. napíšte slovo, číslo tlače alebo schôdzu\n3. vyberte hlasovanie a uvidíte, ako hlasoval každý poslanec\n\nK ${D.stav} je tam ${cis(D.hlasovani)} hlasovaní od októbra 2023.\n\nKtoré hlasovanie si pozriete ako prvé?\n\nZdroj: nrsr.sk`,
    tagy: '#slovensko #parlament #narodnarada #hlasovanie #poslanci',
  }),
  'fakticka/o-com-sa-hlasuje': (D) => {
    const T = D.oblasti.temy, b = body('j5-tem-1'), m = ['spravod-<br>livosť', 'dane<br>a rozpočet', 'ekono-<br>mika', 'rodina,<br>soc. veci', 'doprava<br>a bývanie'];
    return {
      kontrola: T.slice(0, 5).map((x) => x[1]).join() === '634,512,495,354,271',
      obraz: { typ: 'scena', scena: ['j5-tem-1-0', 'j5-tem-1'], posun: -50, nadpis: 'O čom sa v parlamente hlasuje najčastejšie?', velkostNadpisu: 80, body: T.slice(0, 5).map(([, v], i) => [`<b>${v}</b><br>${m[i]}`, b[`d${i}`][0], b[`d${i}`][1] + 75, '#fff']), vy: 1385, veta: 'Jedna zložka je desať hlasovaní.', zaver: 'Najviac hlasovaní bolo o spravodlivosti.', zdroj: `Zdroj: nrsr.sk, ${D.stav}` },
      text: `O čom sa v Národnej rade hlasuje najčastejšie? Počet hlasovaní od októbra 2023:\n\n${T.slice(0, 5).map(([n, v]) => `• ${n}: ${v}`).join('\n')}\n\nOblasti určujeme podľa názvu zákona, jedno hlasovanie môže patriť do viacerých.\n\nKtorá oblasť zaujíma vás?\n\nZdroj: nrsr.sk k ${D.stav}, vlastné triedenie`,
      tagy: '#slovensko #parlament #narodnarada #zakony #hlasovanie',
    };
  },
  'fakticka/najcastejsie-slova': (D) => {
    const S = D.slova.top;
    return {
      kontrola: S.slice(0, 5).map((x) => x[0]).join() === 'zákon,ľudia,vláda,minister,Slovensko' && Math.round(S[0][1] / 1000) === 86 && Math.round(S[1][1] / 1000) === 42,
      obraz: { typ: 'scena', scena: ['j5-slo-1-0', 'j5-slo-1'], posun: 230, nadpis: 'Ktoré slová zaznievajú v parlamente najčastejšie?', velkostNadpisu: 76, vy: 1385, veta: 'Slovo zákon zaznelo 86-tisíckrát.', zaver: 'Slovo ľudia 42-tisíckrát.', zdroj: `Zdroj: prepisy nrsr.sk, ${D.stav}` },
      text: `Prešli sme prepisy vystúpení v Národnej rade od októbra 2023. Najčastejšie v nich zaznievajú slová:\n\n${S.slice(0, 5).map(([n, v], i) => `${i + 1}. ${n}: ${cis(v)}`).join('\n')}\n\nSlovo rátame vo všetkých tvaroch. Spojky, zámená, slovesá a oslovenia sme vynechali.\n\nPrekvapilo vás poradie?\n\nZdroj: prepisy rozpravy na nrsr.sk k ${D.stav}, výber slov a výpočet vlastný`,
      tagy: '#slovensko #parlament #narodnarada #rozprava',
    };
  },
  'fakticka/kolko-treba-na-klub': () => ({
    obraz: { typ: 'kviz3d', scena: ['j5-klu-1-0', 'j5-klu-1'], posun: -110, nadpis: 'Koľko poslancov treba na poslanecký klub?', velkostNadpisu: 80, moznosti: ['Aspoň 5', 'Aspoň 8', 'Aspoň 15'], spravna: 1, vysvetlenie: 'Ak ich počas volebného obdobia zostane menej, klub zaniká.', zdroj: 'Zdroj: zákon č. 350/1996, § 64' },
    text: 'Koľko poslancov treba na poslanecký klub?\n\nAspoň osem. Ak ich počas volebného obdobia zostane menej, klub zaniká. Každý poslanec môže byť len v jednom klube.\n\nTipli ste si správne?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 64',
    tagy: '#slovensko #parlament #narodnarada #kviz #poslanci',
  }),
};
