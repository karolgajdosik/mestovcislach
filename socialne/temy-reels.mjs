// Texty krátkych videí, obraz je v reels.js. Platia rovnaké pravidlá ako pre príspevky (pozri temy*.mjs). Bez adries webov, vetu s webom pridáva robot.
import { body } from './grafika.mjs';
import { MAREC } from './temy-fakticka-marec-reels.mjs';
const cis = (v, d = 0) => v.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });

// Popis posunutý od bodu, s vodiacou čiarou (pole body v šablóne scena)
const popisBodu = ([x, y], [dx, dy], farba) => [x + dx, y + dy, farba, [x, y]];

// Farebná legenda namiesto vety a veľké číslo s popisom pod ním (pole body)
const farby = (z) => z.map(([t, f]) => `<span style="position:static;color:${f};margin-right:30px">● ${t}</span>`).join('');
const velke = (v, t) => `<b style="font:700 68px/1 JB;letter-spacing:-.06em">${v}</b>${t && `<br>${t}`}`;

/** Počet balení v zozname MZ SR sa mení aj medzi vydaniami, preto ho videá uvádzajú zaokrúhlene. */
const ASI4500 = (n) => n > 4450 && n < 4550;

// Strihy v scénach m1-*: [od v s, x, y, priblíženie] v bodoch obrázka, [od] = celok (pozri zaber v reels.js)
const ZABERY = Object.fromEntries(Object.entries({
  ane: [[340, 1040, 1.7], [850, 980, 1.8], [400, 930, 1.2]],
  vyj: [[562, 662, 1.6], [680, 1130, 1.6], [560, 1000, 1.25]],
  neg: [[540, 900, 1.6], [520, 1210, 1.9]],
  tet: [[540, 860, 1.6], [540, 1170, 1.8], [540, 900, 1.3]],
  hep: [[280, 950, 1.8], [820, 900, 1.8]],
  pla: [[260, 950, 1.8], [820, 880, 1.8]],
  tla: [[540, 950, 1.6], [190, 1150, 1.7]],
  pat: [[540, 800, 1.6], [880, 1150, 1.6], [540, 900, 1.3]],
  mrt: [[560, 950, 1.6], [345, 1200, 1.8]],
  ekg: [[540, 800, 1.5], [540, 1100, 1.7], [540, 900, 1.3]],
  ant: [[330, 1000, 1.8], [750, 1000, 1.8]],
  bio: [[440, 990, 1.8], [705, 880, 1.8]],
  fon: [[650, 720, 1.6], [190, 1180, 1.7], [540, 900, 1.3]],
  lok: [[340, 1000, 1.7], [740, 1000, 1.7]],
  cel: [[630, 1120, 1.9], [900, 1180, 1.7], [540, 1000, 1.3]],
  tep: [[540, 880, 1.6], [530, 1260, 1.9]],
  cie: [[540, 890, 1.7], [900, 1180, 1.7], [540, 950, 1.3]],
  ron: [[540, 780, 1.8], [540, 1060, 1.9]],
  kpr: [[540, 1100, 1.7], [540, 720, 1.6], [540, 1000, 1.25]],
  atc: [[540, 700, 1.7], [840, 920, 1.9]],
  ura: [[530, 850, 1.6], [540, 1240, 1.8], [540, 950, 1.3]],
  son: [[540, 860, 1.8], [540, 1160, 1.9]],
}).map(([k, [a, b, c]]) => [k, c ? [[0], [2.3, ...a], [4.6, ...b], [6.4], [9.2, ...c]] : [[0], [2.8, ...a], [5.6, ...b], [8.3]]]));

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
      text: `Kde na Slovensku vedie najviac kilometrov značených cyklotrás?\n\n${t.map((o, i) => `${i + 1}. ${o.n}: ${cis(o.cyklo)} km`).join('\n')}\n\nRátame všetky značené trasy, teda aj tie po cestách a lesom, nielen vybudované cyklochodníky.\n\nJazdíš aj v zime?\n\nZdroj: © prispievatelia OpenStreetMap, ${D.denTrasy}, trasy na území obce`,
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
      kontrola: n.rok === 2027 && n.up === 68 && n.down === 53,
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
      kontrola: S.length === 4 && n === 70,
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
      kontrola: v.volne === 20 && ASI4500(v.spolu), // v scéne je 20 zelených zo 4 532 krabičiek, celkový počet sa v zozname mení, preto zaokrúhlene
      obraz: { typ: 'scena', scena: ['j2-predpis-1-0', 'j2-predpis-1'], nadpis: 'Koľko hradených liekov kúpiš bez receptu?', cislo: v.volne, vx: 320, vy: 682, veta: 'balení z približne 4 500.<br>Svietia zelenou.', zaver: 'S receptom ti časť ceny uhradí poisťovňa. Bez neho platíš celú.', zdroj: `Zdroj: MZ SR a ŠÚKL, zoznam od ${v.den}` },
      text: `V zozname hradených liekov je približne 4 500 balení. Bez receptu z nich kúpiš len ${v.volne}, ostatné ti lekáreň vydá iba na predpis.\n\nAj pri týchto ${v.volne} sa recept oplatí: poisťovňa uhradí svoju časť. Bez receptu zaplatíš celú cenu.\n\nVedel si to?\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam od ${v.den}, spôsob výdaja podľa registra liekov ŠÚKL, vlastný výpočet`,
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
      kontrola: N.poslanci[0] === 505 && N.vlada[0] === 300,
      obraz: { typ: 'scena', scena: ['j2-nav-2-0', 'j2-nav-2'], nadpis: 'Čie návrhy sa častejšie stanú zákonom?', velkostNadpisu: 80, body: [['poslanci', 'Poslanci', '#8fb4ff'], ['vlada', 'Vláda', '#ffd27a']].map(([k, t, f]) => [`${t}<br><b>${N[k][1]} z ${N[k][0]}</b>`, b[k][0], b[k][1] - 75, f]), vy: 608, veta: 'Zelené listy už vyšli v Zbierke zákonov.', zaver: `Vláde vyšlo ${pc(N.vlada)} % návrhov, poslancom ${pc(N.poslanci)} %.`, zdroj: `Zdroj: nrsr.sk, ${D.stav}` },
      text: `Čie návrhy sa častejšie stanú zákonom, poslancov alebo vlády?\n\nOd októbra 2023 vyšlo v Zbierke zákonov:\n• ${N.vlada[1]} z ${N.vlada[0]} návrhov vlády (${pc(N.vlada)} %),\n• ${N.poslanci[1]} z ${N.poslanci[0]} návrhov poslancov (${pc(N.poslanci)} %).\n\nRátame návrhy, o ktorých sa hlasovalo. Časť z nich sa ešte prerokúva.\n\nPrekvapil vás ten rozdiel?\n\nZdroj: nrsr.sk k ${D.stav}, vlastný výpočet`,
      tagy: '#slovensko #parlament #narodnarada #zakony #vlada',
    };
  },
  'fakticka/nikto-proti': (D) => {
    const B = D.bezProti;
    return {
      kontrola: B.spolu === 1444 && Math.round(B.podiel) === 30,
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
    const B = D.dokonceneByty, x = (r) => B.find((o) => o.r === r), max = B.reduce((a, b) => (b.spolu > a.spolu ? b : a)), b = body('j3-byt-1'), n = x(2025);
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
      kontrola: P.od === '2027-01-01' && P.spolu === 4357,
      obraz: { typ: 'scena', scena: ['j3-pom-1-0', 'j3-pom-1'], nadpis: 'Čo všetko hradí poisťovňa okrem liekov?', velkostNadpisu: 80, cislo: P.spolu, vy: 1385, veta: 'zdravotníckych pomôcok je v zozname', zaver: 'Predpisuje ich lekár na poukaz.', zdroj: 'Zdroj: MZ SR, zoznam od 1. 1. 2027' },
      text: `Poisťovňa nehradí len lieky. V zozname platnom od 1. januára 2027 je aj ${cis(P.spolu)} zdravotníckych pomôcok: obväzy, okuliare, ortézy, barly, načúvacie prístroje či vozíky.\n\nPredpisuje ich lekár na poukaz. Pri každej je určené, koľko zaplatí poisťovňa a ako často na ňu máš nárok.\n\nVedel si to?\n\nZdroj: Ministerstvo zdravotníctva SR, zoznam kategorizovaných zdravotníckych pomôcok od 1. 1. 2027`,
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
      kontrola: P.spolu[0] === 1282 && P.spolu[1] === 531,
      obraz: { typ: 'scena', scena: ['j3-poz-1-0', 'j3-poz-1'], nadpis: 'Koľkokrát sa hlasovalo o zmene v zákone?', velkostNadpisu: 80, cislo: P.spolu[0], velkost: 120, posun: 45, vx: 430, vy: 650, veta: 'hlasovaní od<br>októbra 2023', zaver: `Prešlo ${P.spolu[1]} z nich, teda asi ${pc(P.spolu)} zo\u00a0100.`, zdroj: `Zdroj: nrsr.sk, ${D.stav}` },
      text: `Skôr než poslanci hlasujú o celom zákone, rozhodujú o jeho zmenách. Volajú sa pozmeňujúce návrhy.\n\nOd októbra 2023 o nich hlasovali ${cis(P.spolu[0])}-krát a prešlo ${cis(P.spolu[1])} z nich, teda asi ${pc(P.spolu)} zo 100. Pri návrhoch z rozpravy to bolo ${pc(P.rozprava)} zo 100, pri návrhoch z výborov ${pc(P.vybory)}.\n\nČakali ste viac, alebo menej?\n\nZdroj: nrsr.sk k ${D.stav}, vlastný výpočet`,
      tagy: '#slovensko #parlament #narodnarada #zakony',
    };
  },
  'fakticka/ked-prezident-vrati-zakon': (D) => {
    const [n, z] = D.vratene;
    return {
      kontrola: n === 14 && z === 13,
      obraz: { typ: 'scena', scena: ['j3-vra-1-0', 'j3-vra-1'], nadpis: 'Čo sa stane, keď prezident zákon vráti?', velkostNadpisu: 80, vy: 1385, veta: 'Poslanci hlasujú znova. Treba 76 hlasov.', zaver: `Z ${n} vrátených zákonov schválili znova ${z}.`, zdroj: `Zdroj: Ústava SR, nrsr.sk, ${D.stav}` },
      text: `Prezident môže schválený zákon do 15 dní vrátiť parlamentu. Poslanci potom hlasujú znova a potrebujú aspoň 76 hlasov.\n\nOd októbra 2023 takto opätovne hlasovali o ${n} zákonoch. Schválili ich ${z}, jeden neprešiel.\n\nVedeli ste to?\n\nZdroj: Ústava SR, čl. 84, 87 a 102, nrsr.sk k ${D.stav}, vlastný výpočet`,
      tagy: '#slovensko #parlament #narodnarada #prezident #zakony',
    };
  },
  // Január 18. až 24.
  'mesto/najvacsia-dedina': (D) => {
    const V = D.dediny, m = (n) => V.find((o) => o.n === n)?.v;
    return {
      kontrola: V[0].n === 'Bernolákovo' && V[1].n === 'Smižany' && m('Dunajská Lužná') < V[0].v,
      obraz: { typ: 'kviz3d', scena: ['j4-ded-1-0', 'j4-ded-1'], posun: -190, nadpis: 'Ktorá dedina má najviac obyvateľov?', velkostNadpisu: 84, moznosti: ['Smižany', 'Bernolákovo', 'Dunajská Lužná'], spravna: 1, vysvetlenie: `Žije v ňom ${cis(V[0].v)} ľudí. V Smižanoch ${cis(V[1].v)}, v Dunajskej Lužnej ${cis(m('Dunajská Lužná'))}.`, zdroj: `Zdroj: ŠÚ SR, ${D.rokObyv}` },
      text: `Ktorá obec bez štatútu mesta má na Slovensku najviac obyvateľov?\n\nBernolákovo pri Bratislave, ${cis(V[0].v)}. Za ním sú:\n${V.slice(1, 4).map((o) => `• ${o.n}: ${cis(o.v)}`).join('\n')}\n\nJe väčšie než mnohé mestá. Mestom sa obec stáva až vtedy, keď ju zaň vyhlási parlament.\n\nTipol si správne?\n\nZdroj: Štatistický úrad SR, 31. 12. ${D.rokObyv}`,
      tagy: '#slovensko #mestovcislach #kviz #bernolakovo #obec',
    };
  },
  'mesto/kolko-nas-je': (D) => {
    // Počet za rok 2025 zverejnil ŠÚ SR: 5 409 407. Súčet obcí v historia.json je nižší (chýbajú Mikušovce pri Lučenci a Lúčky pri Žiari), preto sa používa len na kontrolu a na zaokrúhlené milióny.
    const SPOLU = 5409407, sucet = Object.fromEntries(D.slovensko), R = { ...sucet, 2025: SPOLU }, max = D.slovensko.reduce((a, b) => (b[1] > a[1] ? b : a)), mil = (v) => `${cis(v / 1e6, 2)} mil.`;
    return {
      kontrola: Number(max[0]) === 2020 && SPOLU >= sucet[2025] && SPOLU - sucet[2025] < 1000 && Math.abs(sucet[1993] - 5336000) < 2000,
      obraz: { typ: 'scena', scena: ['j4-oby-1-0', 'j4-oby-1'], posun: 60, nadpis: 'Koľko ľudí žije na Slovensku?', velkostNadpisu: 88, cislo: R[2025], velkost: 150, vy: 1385, veta: 'obyvateľov na konci roka 2025', zaver: 'Jedna postavička je 100 000 ľudí.', zdroj: 'Zdroj: Štatistický úrad SR' },
      text: `Koľko nás je? Na konci roka 2025 žilo na Slovensku ${cis(R[2025])} ľudí s trvalým pobytom.\n\n• 1993: ${mil(R[1993])}\n• 2020: ${mil(R[2020])}, najviac od vzniku republiky\n• 2025: ${mil(R[2025])}\n\nPokles v roku 2021 spôsobilo aj to, že štatistici prešli na výsledky nového sčítania.\n\nČakal si viac, alebo menej?\n\nZdroj: Štatistický úrad SR, stav k 31. 12.`,
      tagy: '#slovensko #mestovcislach #obyvatelia #demografia',
    };
  },
  'mesto/viac-deti-ako-seniorov': (D) => {
    const V = D.deti;
    return {
      kontrola: V.viac === 881 && V.pocet === 2885 && V.detiSR < V.senioriSR,
      obraz: { typ: 'scena', scena: ['j4-det-1-0', 'j4-det-1'], posun: 60, nadpis: 'Kde je viac detí než seniorov?', velkostNadpisu: 88, cislo: V.viac, vy: 1385, veta: `obcí a miest z ${cis(V.pocet)}`, zaver: 'V celej krajine je to naopak.', zdroj: `Zdroj: ŠÚ SR, ${V.rok}` },
      text: `V ${cis(V.viac)} obciach a mestách žije viac detí do 14 rokov než ľudí od 65 rokov. Je to asi tretina z ${cis(V.pocet)}.\n\nV celej krajine je to naopak: ${cis(V.detiSR)} detí a ${cis(V.senioriSR)} seniorov.\n\nNajviac takých obcí je v okresoch:\n${V.okresy.map(([n, v]) => `• ${n}: ${v}`).join('\n')}\n\nAko je to u vás?\n\nZdroj: Štatistický úrad SR, ${V.rok}, vlastný výpočet`,
      tagy: '#slovensko #mestovcislach #deti #seniori #demografia',
    };
  },
  'mesto/obce-v-narodnom-parku': (D) => {
    const P = D.parky;
    return {
      kontrola: P.np === 68,
      obraz: { typ: 'scena', scena: ['j4-par-1-0', 'j4-par-1'], posun: 60, nadpis: 'Koľko obcí leží priamo v národnom parku?', velkostNadpisu: 80, cislo: P.np, vy: 1385, veta: 'obcí má v parku svoj stred', zaver: `Ďalších ${P.chko} leží v chránenej krajinnej oblasti.`, zdroj: 'Zdroj: ŠOP SR, vlastný výpočet' },
      text: `${P.np} obcí na Slovensku má svoj stred priamo v národnom parku. Najviac ich je v parkoch:\n${P.poc.slice(0, 4).map(([n, v]) => `• ${n.replace(/^NP /, '')}: ${v}`).join('\n')}\n\nĎalších ${P.chko} obcí leží v chránenej krajinnej oblasti.\n\nBýval by si tam?\n\nZdroj: Štátna ochrana prírody SR, hranice chránených území, vlastný výpočet podľa stredu obce`,
      tagy: '#slovensko #mestovcislach #priroda #narodnypark #hory',
    };
  },
  'doplatky/odkial-letia-vrtulniky': (D) => {
    const V = D.vrtulniky, b = body('j4-vrt-2');
    return {
      kontrola: V.length === 7 && V.every((o) => b[o.n]),
      obraz: { typ: 'scena', scena: ['j4-vrt-1-0', 'j4-vrt-1', 'j4-vrt-2'], nadpis: 'Koľko staníc majú vrtuľníky záchranky?', velkostNadpisu: 80, cislo: V.length, vy: 1385, veta: 'staníc po celom Slovensku', zaver: 'Volá sa vždy 155 alebo 112.', zdroj: 'Zdroj: vyhláška č. 116/2025 Z. z.' },
      text: `Vrtuľníky záchranky vzlietajú zo ${V.length} miest: ${V.slice(0, -1).map((o) => o.n).join(', ')} a ${V.at(-1).n}.\n\nVrtuľník si pacient neobjednáva. Zavolaj 155 alebo 112 a operačné stredisko rozhodne, koho pošle.\n\nVedel si, kde je ten najbližší k tebe?\n\nZdroj: vyhláška č. 116/2025 Z. z.`,
      tagy: '#slovensko #doplatkyliekov #zdravie #zachranka #vrtulnik',
    };
  },
  'doplatky/na-co-caka-najviac-ludi': (D) => {
    const C = D.cakanie, S = Object.fromEntries(C.sluzby), b = body('j4-cak-1'), o = 'extrakcia a implantácia šošovky', k = 'totálna endoprotéza kolenného kĺbu', e = 'terapeutické podanie látok do oka', T = [['očná šošovka', S[o], '#8fe0ff'], ['nové koleno', S[k], '#7dffc0'], ['injekcia do oka', S[e], '#ffd27a']];
    return {
      kontrola: S[o] === 10732 && S[k] === 8706 && S[e] === 8176 && C.sluzby.slice(0, 3).map(([n]) => n).join() === [o, k, e].join(),
      obraz: { typ: 'scena', scena: ['j4-cak-1-0', 'j4-cak-1'], nadpis: 'Na aký zákrok čaká najviac ľudí?', velkostNadpisu: 84, body: T.map(([t, v, f], i) => [`${t}<br><b>${cis(v)}</b>`, b[`h${i}`][0], b[`h${i}`][1] - 60, f]), vy: 1385, veta: 'Na výmenu očnej šošovky pri sivom zákale.', zaver: 'Jedna postavička je 250 čakajúcich.', zdroj: `Zdroj: ÚDZS, ${C.k}` },
      text: `Na čo sa v slovenských nemocniciach čaká najviac?\n\nNa výmenu očnej šošovky, najčastejšie pri sivom zákale. K ${C.k} na ňu čakalo ${cis(S[o])} ľudí.\n\nPoradie plánovaných zákrokov:\n${C.sluzby.map(([n, v], i) => `${i + 1}. ${n}: ${cis(v)}`).join('\n')}\n\nSpolu čakalo ${cis(C.pacienti)} pacientov, v priemere ${C.priemer} dní.\n\nČakáš na operáciu? Termín a lehotu si over v nemocnici alebo vo svojej poisťovni.\n\nZdroj: Úrad pre dohľad nad zdravotnou starostlivosťou, ${C.k}`,
      tagy: '#slovensko #doplatkyliekov #zdravie #operacia #nemocnica',
    };
  },
  'doplatky/letak-a-volant': (D) => {
    const L = D.letaky;
    return {
      kontrola: L.spolu === 1489 && L.neved === 622,
      obraz: { typ: 'scena', scena: ['j4-sof-1-0', 'j4-sof-1'], nadpis: 'Môžeš si po lieku sadnúť za volant?', velkostNadpisu: 84, cislo: L.neved, vy: 1385, veta: `letákov z ${cis(L.spolu)} hovorí, kedy nejazdiť`, zaver: 'Hľadaj to v druhej časti letáka.', zdroj: 'Zdroj: ŠÚKL, písomné informácie' },
      text: `V ${cis(L.neved)} z ${cis(L.spolu)} písomných informácií pre pacientov sa píše, kedy nemáš viesť vozidlo. Napríklad pri závratoch alebo ospalosti.\n\nHľadaj časť 2 a nadpis „Vedenie vozidiel a obsluha strojov“. Keď si nie si istý, opýtaj sa lekára alebo lekárnika. Liek kvôli jazde sám nevynechávaj.\n\nPošli to niekomu, kto veľa jazdí.\n\nZdroj: ŠÚKL, písomné informácie pre používateľa, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #vodic #lieky',
    };
  },
  'doplatky/kam-v-chladnicke': () => ({
    obraz: { typ: 'kviz3d', scena: ['j4-chl-1-0', 'j4-chl-1'], posun: -200, nadpis: 'Kam v chladničke patrí liek?', velkostNadpisu: 88, moznosti: ['Do dverí', 'Na strednú policu', 'K mrazničke'], spravna: 1, vysvetlenie: 'Vo dverách teplota kolíše, pri mrazničke môže liek zamrznúť.', zdroj: 'Zdroj: ŠÚKL, pacjent.gov.pl' },
    text: 'Kam v chladničke patrí liek, ktorý sa má držať pri 2 až 8 °C?\n\nNa strednú policu, v pôvodnej krabičke. Vo dverách teplota kolíše pri každom otvorení a pri mrazničke môže liek zamrznúť.\n\nDo chladničky ho však daj len vtedy, keď je to napísané na krabičke alebo v letáku. Ak zamrzol alebo zostal v teple, opýtaj sa lekárnika.\n\nTipol si správne?\n\nZdroj: ŠÚKL, písomné informácie pre používateľa, poľský štátny portál pre pacientov',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #lieky',
  }),
  'fakticka/ako-dlho-vznika-zakon': (D) => {
    const T = D.trvanie;
    return {
      kontrola: T.median === 91 && T.zakonov === 280,
      obraz: { typ: 'scena', scena: ['j4-zak-1-0', 'j4-zak-1'], nadpis: 'Ako dlho trvá, kým návrh vyjde ako zákon?', velkostNadpisu: 80, cislo: T.median, vy: 1385, veta: 'dní zvyčajne od podania po vyhlásenie', zaver: `Najrýchlejší to stihol za ${T.min.v} dní.`, zdroj: `Zdroj: nrsr.sk, Slov-Lex, ${D.stav}` },
      text: `Od podania návrhu v parlamente po vyhlásenie v Zbierke zákonov prejde zvyčajne ${T.median} dní. Polovica zákonov to stihla skôr, polovica neskôr.\n\n• do 30 dní: ${T.do30} zákonov\n• viac než 180 dní: ${T.nad180}\n• najkratšie: ${T.min.v} dní\n• najdlhšie: ${T.max.v} dní\n\nRátali sme ${T.zakonov} zákonov od októbra 2023.\n\nZdá sa vám to rýchlo, alebo pomaly?\n\nZdroj: nrsr.sk a Slov-Lex k ${D.stav}, vlastný výpočet`,
      tagy: '#slovensko #parlament #narodnarada #zakony',
    };
  },
  'fakticka/podpisy-na-prezidenta': () => ({
    obraz: { typ: 'kviz3d', scena: ['j4-vol-1f-0', 'j4-vol-1f'], posun: -190, nadpis: 'Koľko podpisov treba na kandidatúru za prezidenta?', velkostNadpisu: 76, moznosti: ['1 500', '15 000', '150 000'], spravna: 1, vysvetlenie: 'Kandidáta môže navrhnúť aj aspoň 15 poslancov.', zdroj: 'Zdroj: Ústava SR, čl. 101' },
    text: 'Koľko podpisov občanov potrebuje kandidát na prezidenta?\n\nAspoň 15 000. Petíciu môžu podpísať občania, ktorí majú právo voliť do Národnej rady. Druhá možnosť je návrh aspoň 15 poslancov.\n\nTipli ste si správne?\n\nZdroj: Ústava SR, čl. 101',
    tagy: '#slovensko #parlament #kviz #prezident #ustava',
  }),
  'fakticka/kolko-faktickych-za-den': (D) => {
    const F = D.faktickePoznamky;
    return {
      kontrola: Math.round(F.priemer) === 69 && F.rekord[1] === 306 && F.rekord[0] === '2024-01-24',
      obraz: { typ: 'scena', scena: ['j4-fpo-1-0', 'j4-fpo-1'], posun: 60, nadpis: 'Koľko faktických poznámok zaznie za deň?', velkostNadpisu: 80, body: [[`<b style="font-size:130px">${Math.round(F.priemer)}</b>`, 215, 1085, '#ffc04d']], vy: 1385, veta: 'v priemere za deň, keď sa použili', zaver: `Rekord je ${F.rekord[1]} za jediný deň.`, zdroj: `Zdroj: nrsr.sk, ${D.stav}` },
      text: `Faktická poznámka je krátka reakcia na posledného rečníka, najviac dve minúty.\n\nOd októbra 2023 ich v sále zaznelo ${cis(F.spolu)}. V dňoch, keď ich poslanci použili, to bolo v priemere ${cis(Math.round(F.priemer))}. Najviac 24. januára 2024: ${F.rekord[1]}.\n\nTipovali by ste toľko?\n\nZdroj: nrsr.sk k ${D.stav}, zákon č. 350/1996 Z. z., § 33, vlastný výpočet`,
      tagy: '#slovensko #parlament #narodnarada #faktickapoznamka',
    };
  },
  'fakticka/ako-sa-delia-hlasy': (D) => {
    const P = D.priemerne, b = body('j4-hla-1'), f = (v) => cis(v, 1);
    return {
      kontrola: f(P.Z) === '71,5' && f(P.P) === '33,5' && f(P['?']) === '28,7' && f(P[0]) === '15,7',
      obraz: { typ: 'scena', scena: ['j4-hla-1-0', 'j4-hla-1'], posun: 60, nadpis: 'Ako vyzerá priemerné hlasovanie v parlamente?', velkostNadpisu: 78, body: [['za', 'Z', '#7dffb4', -20], ['zdržalo sa', '?', '#ffd27a', -30], ['proti', 'P', '#ff9a90', -20], ['chýba', 0, '#c9d3e6', 40]].map(([t, k, c, dy]) => [`${t}<br><b>${f(P[k])}</b>`, Math.min(b[k][0], 955), b[k][1] + dy, c]), vy: 1385, veta: 'Poslancov z celkového počtu 150.', zaver: 'Zákon prejde, keď je „za“ väčšina prítomných.', zdroj: `Zdroj: nrsr.sk, ${D.stav}` },
      text: `Keby sme všetky hlasovania od októbra 2023 spriemerovali do jedného, zo 150 poslancov by asi:\n\n• ${f(P.Z)} hlasovalo za,\n• ${f(P.P)} proti,\n• ${f(P['?'])} sa zdržalo,\n• ${f(P[0])} chýbalo,\n• menej než jeden bol v sále, no nehlasoval.\n\nBežný zákon prejde, keď je za väčšina prítomných. V sále ich musí byť aspoň 76.\n\nPrekvapilo vás niektoré číslo?\n\nZdroj: nrsr.sk k ${D.stav}, ${cis(D.hlasovani)} hlasovaní, vlastný výpočet`,
      tagy: '#slovensko #parlament #narodnarada #hlasovanie',
    };
  },
  // Náhrady opakovaných kusov v januári 2027 (scény n1.py), témy, ktoré v pláne ešte neboli
  'mesto/tropicke-dni': (D) => {
    const T = D.tropicke, b = body('n1-trop'), n = Math.round(T.nz), p = Math.round(T.pp);
    return {
      kontrola: n === 40 && p === 3 && Math.round(T.sr) === 19 && D.klimaObdobie === '2016–2025',
      obraz: { typ: 'scena', scena: ['n1-trop-0', 'n1-trop'], posun: 14, nadpis: 'Koľko tropických dní máme?', velkostNadpisu: 70, body: [[`Nové Zámky <b style="font-size:58px">${n}</b>`, b.nzp[0], b.nzp[1] - 4, '#ffd84d'], [`Poprad <b style="font-size:58px">${p}</b>`, b.pp[0], b.pp[1] - 52, '#9fd8ff']], vy: 1385, veta: 'Jedna slnečnica je deň s 30 °C a viac.', zaver: 'Priemer Slovenska je 19 dní.', zdroj: 'Zdroj: Open-Meteo, model ERA5, 2016 až 2025' },
      text: `Vonku je zima, tak si pripomeňme leto.\n\nTropický deň je taký, keď teplota vystúpi aspoň na 30 °C. Priemer za roky 2016 až 2025:\n• Nové Zámky: ${n} dní za rok\n• Slovensko: ${cis(T.sr)}\n• Poprad: ${p}\n\nRozdiel robí najmä nadmorská výška. Medzi mestami je to po ceste len pár hodín.\n\nKde by ti bolo v júli lepšie?\n\nZdroj: Open-Meteo, klimatický model ERA5 služby Copernicus, prepočet na nadmorskú výšku obce. Je to výpočet modelu, nie meranie na stanici.`,
      tagy: '#slovensko #mestovcislach #pocasie #novezamky #poprad',
    };
  },
  'mesto/male-a-velke': (D) => {
    const b = body('n1-male'), o = (n) => D.obce.find((x) => x.n === n).obyv, P = ['Čausa', 'Chyndice', 'Borové', 'Čepčín', 'Slivník', 'Horeš'], M = (x) => ['Malá', 'Malé', 'Malý'].map((m) => D.obce.find((y) => y.n === `${m} ${x}`)).find(Boolean), V = (x) => ['Veľká', 'Veľké', 'Veľký'].map((m) => D.obce.find((y) => y.n === `${m} ${x}`)).find(Boolean);
    const dvojice = [...new Set(D.obce.map((x) => x.n.match(/^Veľk[áéý] (.+)$/)?.[1]).filter(Boolean))].map((x) => [M(x), V(x)]).filter(([m, v]) => m && v), naopak = dvojice.filter(([m, v]) => m.obyv > v.obyv);
    return {
      kontrola: o('Malé Borové') === 112 && o('Veľké Borové') === 40 && naopak.length === 6 && dvojice.length === 38,
      obraz: { typ: 'scena', scena: ['n1-male-0', 'n1-male'], posun: 10, nadpis: 'Je Malé Borové menšie než Veľké Borové?', velkostNadpisu: 80, body: [['Veľké Borové <b style="font-size:56px">40</b>', b.V[0], b.V[1] - 22, '#ffd84d'], ['Malé Borové <b style="font-size:56px">112</b>', b.M[0], b.M[1] - 34, '#7dffb4']], vy: 1385, veta: 'Jedna postavička je jeden obyvateľ.', zaver: `Malá obec je väčšia v ${naopak.length} z ${dvojice.length} dvojíc.`, zdroj: 'Zdroj: ŠÚ SR, 31. 12. 2025' },
      text: `Názov niekedy klame. Malé Borové na Liptove má 112 obyvateľov, susedné Veľké Borové len 40.\n\nObcí a miest s menom Veľká a Malá je na Slovensku ${dvojice.length} dvojíc. V ${naopak.length} z nich je „malá“ väčšia:\n${P.map((x) => `• ${M(x).n} ${cis(M(x).obyv)}, ${V(x).n} ${cis(V(x).obyv)}`).join('\n')}\n\nPoznáš ďalšiu dvojicu Malá a Veľká vo svojom okolí?\n\nZdroj: Štatistický úrad SR, 31. 12. 2025, vlastný výpočet`,
      tagy: '#slovensko #mestovcislach #borove #liptov #obec',
    };
  },
  'doplatky/bez-odporucania': () => ({
    obraz: { typ: 'kviz3d', scena: ['n1-odp-0', 'n1-odp'], posun: -115, nadpis: 'Ku ktorému lekárovi netreba odporúčanie?', velkostNadpisu: 80, moznosti: ['Kardiológ', 'Kožný lekár', 'Ortopéd'], spravna: 1, vysvetlenie: 'Netreba ho ani k psychiatrovi a ku klinickému psychológovi.', zdroj: 'Zdroj: zákon č. 576/2004 Z. z., § 8' },
    text: 'Ku ktorému špecialistovi sa objednáš aj bez odporúčania od všeobecného lekára?\n\nZo zákona ho netreba:\n• ku kožnému lekárovi,\n• k psychiatrovi, detskému psychiatrovi a ku klinickému psychológovi,\n• k očnému lekárovi, ak ide o predpis okuliarov.\n\nOdporúčanie netreba ani do 24 hodín od úrazu alebo náhlej zmeny zdravotného stavu. Rovnako vtedy, keď ťa špecialista s tou istou diagnózou liečil v posledných dvoch rokoch.\n\nVedel si to?\n\nZdroj: zákon č. 576/2004 Z. z., § 8 ods. 4 a 5',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #lekar',
  }),
  'doplatky/rodic-v-nemocnici': () => ({
    obraz: { typ: 'scena', scena: ['n1-rod-0', 'n1-rod'], posun: 20, nadpis: 'Platí sa za rodiča pri dieťati v nemocnici?', velkostNadpisu: 78, vy: 1260, veta: 'Pri dieťati do 3 rokov rodič za svoj pobyt neplatí.', zaver: 'Pri onkologickej liečbe to platí do 18 rokov.', zdroj: 'Zdroj: zákon č. 577/2004 Z. z., § 38' },
    text: 'Dieťa musí zostať v nemocnici a ty chceš byť pri ňom. Platí sa za to?\n\nZo zákona neplatí za pobyt:\n• rodič alebo iný zákonný zástupca pri dieťati do 3 rokov,\n• sprievodca dieťaťa do 18 rokov pri onkologickej liečbe,\n• mama, ktorá dojčí.\n\nV ostatných prípadoch si nemocnica môže za sprievodcu účtovať poplatok. Cenu si preto vopred over v jej cenníku.\n\nPošli to rodičom, ktorým sa to môže hodiť.\n\nZdroj: zákon č. 577/2004 Z. z., § 38 ods. 3 a 8',
    tagy: '#slovensko #doplatkyliekov #zdravie #nemocnica #rodicia',
  }),
  'doplatky/zdravotna-dokumentacia': () => ({
    obraz: { typ: 'scena', scena: ['n1-kar-0', 'n1-kar'], posun: 60, nadpis: 'Môžeš si prečítať svoju zdravotnú kartu?', velkostNadpisu: 80, vy: 1385, veta: 'Áno, a na mieste si urobiť aj kópiu.', zaver: 'Lekár ju uchováva najmenej dvadsať rokov.', zdroj: 'Zdroj: zákon č. 576/2004 Z. z., § 22 a § 25' },
    text: 'Tvoja zdravotná dokumentácia nie je tajná. Máš právo do nej nahliadnuť a na mieste si z nej urobiť výpisky alebo kópiu.\n\nAko dlho sa uchováva?\n• u všeobecného lekára ešte 20 rokov po smrti pacienta,\n• u ostatných lekárov 20 rokov od posledného ošetrenia.\n\nVýnimka: v psychiatrii a klinickej psychológii môže lekár nahliadnutie odmietnuť, ak by pacientovi uškodilo.\n\nPozrel si si už niekedy svoju kartu?\n\nZdroj: zákon č. 576/2004 Z. z., § 22 a § 25',
    tagy: '#slovensko #doplatkyliekov #zdravie #lekar #pacient',
  }),
  'doplatky/preukaz-na-lyzovacku': () => ({
    obraz: { typ: 'scena', scena: ['n1-lyz-0', 'n1-lyz'], posun: 60, nadpis: 'Ideš lyžovať? Vezmi si európsky preukaz', velkostNadpisu: 80, vy: 1385, veta: 'Platí v celej Únii a je zadarmo.', zaver: 'Cestovné poistenie však nenahradí.', zdroj: 'Zdroj: Európska komisia' },
    text: 'Balíš lyže? Pribaľ aj európsky preukaz poistenca.\n\nPlatí vo všetkých 27 krajinách Únie a tiež na Islande, v Lichtenštajnsku, Nórsku, vo Švajčiarsku a v Spojenom kráľovstve. Je zadarmo.\n\nS preukazom dostaneš potrebnú zdravotnú starostlivosť za rovnakých podmienok ako miestni. Keď si oni doplácajú, doplatíš si aj ty.\n\nČo nepokryje:\n• súkromných lekárov a kliniky,\n• prevoz domov.\n\nPreto sa k nemu oplatí aj cestovné poistenie.\n\nMáš svoj preukaz ešte platný?\n\nZdroj: Európska komisia, európsky preukaz zdravotného poistenia',
    tagy: '#slovensko #doplatkyliekov #zdravie #lyzovanie #cestovanie',
  }),
  'doplatky/povinne-ockovanie': () => ({
    obraz: { typ: 'scena', scena: ['n1-ock-0', 'n1-ock'], posun: 74, nadpis: 'Proti koľkým chorobám sa u nás povinne očkujú deti?', velkostNadpisu: 74, body: [['<b style="font-size:92px">10</b>', 540, 545, '#ffd84d']], vy: 1385, veta: 'Jeden vírus na obrázku je jedna choroba.', zaver: 'Očkovanie celé hradí poisťovňa.', zdroj: 'Zdroj: vyhláška č. 585/2008 Z. z., § 6' },
    text: 'Deti sa na Slovensku povinne očkujú proti desiatim chorobám:\n\n1. záškrt\n2. tetanus\n3. čierny kašeľ\n4. detská obrna\n5. žltačka typu B\n6. hemofilové nákazy\n7. pneumokokové nákazy\n8. osýpky\n9. mumps\n10. ružienka\n\nPrvá dávka prichádza najskôr v desiatom týždni života. Vakcíny celé hradí zdravotná poisťovňa. Termíny povie pediater.\n\nPamätáš si, proti čomu očkovali teba?\n\nZdroj: vyhláška č. 585/2008 Z. z., § 6, zákon č. 577/2004 Z. z., § 3',
    tagy: '#slovensko #doplatkyliekov #zdravie #ockovanie #deti',
  }),
  'fakticka/ustanovujuca-schodza': () => ({
    obraz: { typ: 'kviz3d', scena: ['n1-ust-0', 'n1-ust'], posun: -60, nadpis: 'Do koľkých dní po voľbách sa zíde nový parlament?', velkostNadpisu: 78, moznosti: ['Do 10 dní', 'Do 30 dní', 'Do 60 dní'], spravna: 1, vysvetlenie: 'Dni sa rátajú od vyhlásenia výsledkov volieb.', zdroj: 'Zdroj: Ústava SR, čl. 82' },
    text: 'Kedy sa po voľbách prvýkrát stretne nový parlament?\n\nDo 30 dní od vyhlásenia výsledkov. Prvú, ustanovujúcu schôdzu zvoláva prezident. Keby ju nezvolal, poslanci sa zídu sami na tridsiaty deň.\n\nTipli ste si správne?\n\nZdroj: Ústava SR, čl. 82 ods. 2',
    tagy: '#slovensko #parlament #kviz #volby #ustava',
  }),
  'fakticka/prikazy-poslancovi': () => ({
    obraz: { typ: 'scena', scena: ['n1-prik-0', 'n1-prik'], posun: 60, nadpis: 'Môže niekto poslancovi prikázať, ako hlasovať?', velkostNadpisu: 76, vy: 1385, veta: 'Nie. Príkazmi podľa ústavy viazaný nie je.', zaver: 'Rozhodovať majú podľa svedomia a presvedčenia.', zdroj: 'Zdroj: Ústava SR, čl. 73' },
    text: 'Môže strana, klub alebo volič poslancovi prikázať, ako má hlasovať?\n\nPodľa ústavy nie. Poslanci sú zástupcovia občanov. Mandát vykonávajú osobne, podľa svojho svedomia a presvedčenia, a nie sú viazaní príkazmi.\n\nKluby sa na hlasovaní často dohodnú vopred. Konečné rozhodnutie je však na každom poslancovi.\n\nVedeli ste o tom?\n\nZdroj: Ústava SR, čl. 73 ods. 2',
    tagy: '#slovensko #parlament #narodnarada #poslanci #ustava',
  }),
  'fakticka/kto-vedie-schodzu': () => ({
    obraz: { typ: 'kviz3d', scena: ['n1-ved-0', 'n1-ved'], posun: -45, nadpis: 'Kto vedie schôdzu parlamentu?', velkostNadpisu: 88, moznosti: ['Prezident', 'Predseda parlamentu', 'Predseda vlády'], spravna: 1, vysvetlenie: 'Volia ho poslanci tajne, treba aspoň 76 hlasov.', zdroj: 'Zdroj: Ústava SR, čl. 89 a 90' },
    text: 'Kto zvoláva a vedie schôdze Národnej rady?\n\nJej predseda. Poslanci ho volia tajným hlasovaním a potrebuje hlasy nadpolovičnej väčšiny všetkých poslancov, teda aspoň 76. Zastupujú ho podpredsedovia.\n\nPodpisuje aj zákony a vyhlasuje voľby.\n\nTipli ste si správne?\n\nZdroj: Ústava SR, čl. 89 a 90',
    tagy: '#slovensko #parlament #kviz #narodnarada #ustava',
  }),
  'fakticka/nezlucitelne-funkcie': () => {
    const b = body('n1-nez');
    return {
      obraz: { typ: 'scena', scena: ['n1-nez-0', 'n1-nez'], posun: 15, nadpis: 'Čím poslanec nesmie byť?', velkostNadpisu: 92, body: ['sudca', 'prokurátor', 'ombudsman', 'vojak', 'policajt', 'europoslanec'].map((x, i) => [x, [400, 672, 388, 690, 234, 846][i], b['d' + i][1] + 12, '#fff']), vy: 1385, veta: 'Týchto šesť funkcií ústava vylučuje.', zaver: 'Ministrom byť môže, mandát sa mu vtedy neuplatňuje.', zdroj: 'Zdroj: Ústava SR, čl. 77' },
      text: 'Poslanec Národnej rady nemôže byť zároveň:\n\n• sudca,\n• prokurátor,\n• verejný ochranca práv (ombudsman),\n• príslušník ozbrojených síl, teda vojak,\n• príslušník ozbrojeného zboru, napríklad policajt,\n• poslanec Európskeho parlamentu.\n\nA minister? Keď sa poslanec stane členom vlády, mandát mu nezaniká, len sa neuplatňuje. Dovtedy ho zastupuje náhradník.\n\nKtorá funkcia vás prekvapila?\n\nZdroj: Ústava SR, čl. 77',
      tagy: '#slovensko #parlament #narodnarada #poslanci #ustava',
    };
  },
  'fakticka/milost': () => ({
    obraz: { typ: 'kviz3d', scena: ['n1-mil-0', 'n1-mil'], posun: -190, nadpis: 'Kto môže odsúdenému odpustiť trest?', velkostNadpisu: 84, moznosti: ['Minister', 'Prezident', 'Parlament'], spravna: 1, vysvetlenie: 'Volá sa to milosť. Trest môže aj zmierniť.', zdroj: 'Zdroj: Ústava SR, čl. 102' },
    text: 'Kto môže odpustiť trest, ktorý uložil súd?\n\nPrezident. Môže ho odpustiť alebo zmierniť, a to milosťou pre jedného človeka alebo amnestiou pre viacerých.\n\nPri amnestii je potrebný aj podpis predsedu vlády alebo ministra, ktorého poveril.\n\nTipli ste si správne?\n\nZdroj: Ústava SR, čl. 102 ods. 1 písm. j) a ods. 2',
    tagy: '#slovensko #parlament #kviz #prezident #ustava',
  }),
  'fakticka/prestavka-parlamentu': () => ({
    obraz: { typ: 'scena', scena: ['n1-prs-0', 'n1-prs'], posun: 90, nadpis: 'Ako dlho môže mať parlament prestávku?', velkostNadpisu: 82, vy: 1385, veta: 'Najviac 4 mesiace za rok.', zaver: 'Schôdzu si aj vtedy vyžiada vláda alebo 30 poslancov.', zdroj: 'Zdroj: Ústava SR, čl. 82' },
    text: 'Národná rada zasadá stále. Svoje zasadanie však môže uznesením prerušiť, spolu najviac na štyri mesiace v roku.\n\nAj počas prestávky pracujú výbory, predseda a podpredsedovia. Keď o to požiada vláda alebo aspoň pätina poslancov, teda 30, predseda musí schôdzu zvolať.\n\nZdá sa vám to veľa alebo málo?\n\nZdroj: Ústava SR, čl. 82 ods. 1, 3 a 4',
    tagy: '#slovensko #parlament #narodnarada #ustava',
  }),
  'fakticka/najvyssi-kontrolny-urad': () => ({
    obraz: { typ: 'scena', scena: ['n1-nku-0', 'n1-nku'], posun: 60, nadpis: 'Kto kontroluje, ako štát míňa peniaze?', velkostNadpisu: 84, vy: 1385, veta: 'Najvyšší kontrolný úrad, nezávislý od vlády.', zaver: 'Jeho predsedu volia poslanci na sedem rokov.', zdroj: 'Zdroj: Ústava SR, čl. 60 až 62' },
    text: 'Kto dohliada na to, ako štát hospodári?\n\nNajvyšší kontrolný úrad. Je to nezávislý orgán, ktorý kontroluje verejné peniaze a majetok, od ministerstiev až po obce a kraje.\n\nJeho predsedu volí Národná rada na sedem rokov, najviac dvakrát po sebe. Úrad jej aspoň raz za rok predkladá správy o svojich kontrolách.\n\nPočuli ste už o niektorej jeho kontrole?\n\nZdroj: Ústava SR, čl. 60 až 62',
    tagy: '#slovensko #parlament #narodnarada #kontrola #rozpocet',
  }),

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
  'mesto/kde-je-skolka': (D) => {
    const n = D.skolky.obci;
    return {
      kontrola: Math.round((10 * n) / D.obci) === 6,
      obraz: { typ: 'kviz3d', scena: ['j5-skl-1-0', 'j5-skl-1'], posun: -30, nadpis: 'V koľkých slovenských obciach je škôlka?', velkostNadpisu: 84, moznosti: ['Asi v tretine', 'Vo viac než polovici', 'Skoro vo všetkých'], spravna: 1, vysvetlenie: `V ${cis(n)} z ${cis(D.obci)}, teda asi v šiestich z desiatich.`, zdroj: `Zdroj: ministerstvo školstva, ${D.skolky.den}` },
      text: `V koľkých slovenských obciach je škôlka?\n\nVo viac než polovici. Aspoň jednu materskú školu má ${cis(n)} z ${cis(D.obci)} obcí, teda asi šesť z desiatich. Z ostatných deti dochádzajú do susedných obcí a miest.\n\nJe škôlka aj u vás?\n\nZdroj: ministerstvo školstva, Digitálna mapa škôl k ${D.skolky.den}, vlastný výpočet`,
      tagy: '#slovensko #mestovcislach #kviz #skolka #deti',
    };
  },
  'doplatky/odborne-ambulancie': (D) => {
    const O = D.odbornici, b = body('j5-spe-1'), m = ['gyneko-<br>lógia', 'interné', 'očné', 'neuro-<br>lógia', 'chirurgia'];
    return {
      kontrola: O.every((x, i) => i === 0 || x[1] < O[i - 1][1]) && O[0][1] > 1000 && O[1][1] < 1000,
      obraz: { typ: 'scena', scena: ['j5-spe-1-0', 'j5-spe-1'], posun: -30, nadpis: 'Ktorých odborných ambulancií je najviac?', velkostNadpisu: 84, body: O.map(([, v], i) => [`<b>${cis(v)}</b><br>${m[i]}`, b[`d${i}`][0], b[`d${i}`][1] + 75, '#fff']), vy: 1385, veta: 'Najviac je gynekologických.', zaver: 'Bez zubárov, všeobecných a detských lekárov.', zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Ktorých odborných ambulancií je na Slovensku najviac?\n\n${O.map(([n, v], i) => `${i + 1}. ${n.toLowerCase()}: ${cis(v)}`).join('\n')}\n\nZubárov, všeobecných a detských lekárov sme nerátali, tých je viac.\n\nAmbulancie v okolí aj s kontaktmi nájdeš u nás na webe.\n\nKtorého lekára sa ti hľadá najťažšie?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #lekar #ambulancia',
    };
  },
  'doplatky/dohoda-s-lekarom': () => ({
    obraz: { typ: 'kviz3d', scena: ['j5-doh-1-0', 'j5-doh-1'], posun: 25, nadpis: 'Ako dlho najmenej platí dohoda s lekárom?', velkostNadpisu: 84, moznosti: ['Jeden mesiac', 'Šesť mesiacov', 'Dva roky'], spravna: 1, vysvetlenie: 'Skôr ho zmeníš len v prípadoch, ktoré určuje zákon.', zdroj: 'Zdroj: zákon č. 576/2004, § 12' },
    text: 'Ako dlho najmenej platí dohoda s obvodným lekárom?\n\nŠesť mesiacov. Dohoda o poskytovaní zdravotnej starostlivosti sa uzatvára písomne a najmenej na tento čas. Potom môžeš od nej odstúpiť a vybrať si iného lekára. Skôr to ide len v prípadoch, ktoré určuje zákon.\n\nObvodných lekárov v okolí nájdeš u nás na webe.\n\nTipol si správne?\n\nZdroj: zákon č. 576/2004 Z. z. o zdravotnej starostlivosti, § 12',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #lekar',
  }),
  'doplatky/urologicka-od-kolkych': () => ({
    obraz: { typ: 'kviz3d', scena: ['j5-uro-3-0', 'j5-uro-3'], posun: -20, nadpis: 'Od koľkých rokov má muž nárok na prehliadku u urológa?', velkostNadpisu: 76, moznosti: ['Od 40 rokov', 'Od 50 rokov', 'Od 60 rokov'], spravna: 1, vysvetlenie: 'Raz za tri roky. Pri rakovine prostaty v rodine už po štyridsiatke.', zdroj: 'Zdroj: zákon č. 577/2004' },
    text: 'Od koľkých rokov má muž nárok na preventívnu prehliadku u urológa?\n\nOd 50 rokov, raz za tri roky. Hradí ju poisťovňa. Ak mal rakovinu prostaty otec, brat alebo syn, nárok je už nad 40 rokov.\n\nPri ťažkostiach nečakaj na prevenciu a choď k lekárovi hneď.\n\nPošli to otcovi alebo manželovi.\n\nZdroj: zákon č. 577/2004 Z. z., príloha č. 2, znenie od 1. 1. 2027',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #prevencia',
  }),
  'doplatky/grapefruit': (D) => ({
    kontrola: D.dzusy.grapefruit > 35 && D.dzusy.letakov > 1000,
    obraz: { typ: 'kviz3d', scena: ['j5-dzu-1-0', 'j5-dzu-1'], posun: -60, nadpis: 'Pred ktorým džúsom varujú letáky niektorých liekov?', velkostNadpisu: 78, moznosti: ['Jablkový', 'Pomarančový', 'Grapefruitový'], spravna: 2, vysvetlenie: `Grapefruit spomína ${D.dzusy.grapefruit} z ${cis(D.dzusy.letakov)} letákov na našom webe.`, zdroj: 'Zdroj: príbalové letáky, ŠÚKL' },
    text: `Pred ktorým džúsom varujú letáky niektorých liekov?\n\nPred grapefruitovým. Grapefruit môže zmeniť množstvo lieku v krvi, a tým aj jeho účinok. Spomína ho ${D.dzusy.grapefruit} z ${cis(D.dzusy.letakov)} príbalových letákov, ktoré máme na webe.\n\nČi sa to týka aj tvojho lieku, nájdeš v letáku, alebo sa opýtaj lekárnika.\n\nVedel si to?\n\nZdroj: príbalové letáky liekov, ŠÚKL, vlastný výpočet`,
    tagy: '#slovensko #doplatkyliekov #lieky #kviz #grapefruit',
  }),
  'fakticka/ako-najst-hlasovanie': (D) => ({
    kontrola: D.hlasovani === 4842,
    obraz: { typ: 'scena', scena: ['j5-hla-1-0', 'j5-hla-1'], nadpis: 'Ako zistíte, ako poslanci hlasovali?', velkostNadpisu: 80, vy: 1385, veta: 'Stačí napísať jedno slovo.', zaver: `Na webe je ${cis(D.hlasovani)} hlasovaní.`, zdroj: `Zdroj: nrsr.sk, ${D.stav}` },
    text: `Ako poslanci hlasovali o rozpočte alebo o dôchodkoch? Zistíte to za pol minúty:\n\n1. otvorte na našom webe stránku Hlasovania\n2. napíšte slovo, číslo tlače alebo schôdzu\n3. vyberte hlasovanie a uvidíte, ako hlasoval každý poslanec\n\nK ${D.stav} je tam ${cis(D.hlasovani)} hlasovaní od októbra 2023.\n\nKtoré hlasovanie si pozriete ako prvé?\n\nZdroj: nrsr.sk`,
    tagy: '#slovensko #parlament #narodnarada #hlasovanie #poslanci',
  }),
  'fakticka/najcastejsie-meneny-zakon': (D) => {
    const T = D.novely.top;
    return {
      kontrola: T[0][0] === '595/2003' && T[0][1] === 44 && T[1][1] === T[2][1] && D.novely.tlaci === 690,
      obraz: { typ: 'kviz3d', scena: ['j5-zak-1-0', 'j5-zak-1'], posun: -90, nadpis: 'Ktorý zákon chceli poslanci a vláda meniť najčastejšie?', velkostNadpisu: 76, moznosti: ['Trestný zákon', 'Zákon o dani z príjmov', 'Zákonník práce'], spravna: 1, vysvetlenie: `Týkalo sa ho ${T[0][1]} zo ${D.novely.tlaci} návrhov od októbra 2023.`, zdroj: `Zdroj: nrsr.sk, ${D.stav}` },
      text: `Ktorý zákon chceli poslanci a vláda meniť najčastejšie?\n\nZákon o dani z príjmov. Od októbra 2023 sa v parlamente hlasovalo o ${D.novely.tlaci} návrhoch, ktoré menia iný zákon, a tohto sa týkalo ${T[0][1]} z nich. Nasledujú Trestný zákon a zákon o sociálnom poistení, oba po ${T[1][1]}.\n\nRátame zákon, ktorý je v názve návrhu uvedený ako prvý.\n\nTipli ste si správne?\n\nZdroj: nrsr.sk k ${D.stav}, vlastný výpočet`,
      tagy: '#slovensko #parlament #narodnarada #kviz #zakony',
    };
  },
  'fakticka/prepisy-ako-knihy': (D) => {
    const n = Math.round(D.slova.slov / 80000), mil = cis(D.slova.slov / 1e6, 1);
    return {
      kontrola: n === 182 && mil === '14,5',
      obraz: { typ: 'scena', scena: ['j5-slo-4-0', 'j5-slo-4'], posun: 150, nadpis: 'Koľko kníh by vyšlo z prepisov parlamentu?', velkostNadpisu: 84, cislo: n, vx: 400, vy: 655, veta: 'kníh po 80-tisíc<br>slov', zaver: `Spolu je to ${mil} milióna slov.`, zdroj: `Zdroj: prepisy nrsr.sk, ${D.stav}` },
      text: `Koľko kníh by vyšlo z toho, čo od októbra 2023 zaznelo v Národnej rade?\n\nAsi ${n}. Prepisy vystúpení majú spolu ${mil} milióna slov a na jednu knihu sme rátali 80-tisíc.\n\nVedenie schôdze sme nerátali.\n\nKoľko kníh prečítate za rok vy?\n\nZdroj: prepisy rozpravy na nrsr.sk k ${D.stav}, vlastný výpočet`,
      tagy: '#slovensko #parlament #narodnarada #rozprava #knihy',
    };
  },
  'fakticka/ziadost-o-schodzu': () => ({
    obraz: { typ: 'kviz3d', scena: ['j5-zvo-1-0', 'j5-zvo-1'], posun: -50, nadpis: 'Koľko poslancov si môže vyžiadať schôdzu?', velkostNadpisu: 84, moznosti: ['Aspoň 15', 'Aspoň 30', 'Aspoň 76'], spravna: 1, vysvetlenie: 'Je to pätina zo 150. Predseda ju potom zvolá do siedmich dní.', zdroj: 'Zdroj: Ústava SR, čl. 83' },
    text: 'Koľko poslancov si môže vyžiadať schôdzu Národnej rady?\n\nAspoň tridsať, teda pätina zo všetkých 150. Predseda ju potom zvolá tak, aby sa začala do siedmich dní.\n\nTipli ste si správne?\n\nZdroj: Ústava Slovenskej republiky, čl. 83',
    tagy: '#slovensko #parlament #narodnarada #kviz #ustava',
  }),

  // Náhrady videí s opakovanou témou, druhé kolo (scény n2.py)
  'doplatky/chory-a-poistovna': () => ({
    obraz: { typ: 'kviz3d', scena: ['n2-poi-0', 'n2-poi'], posun: -92, nadpis: 'Môže ťa poisťovňa odmietnuť, keď si chorý?', velkostNadpisu: 80, moznosti: ['Áno', 'Nie', 'Len nad 65 rokov'], spravna: 1, vysvetlenie: 'Choroba ani vek nie sú medzi dôvodmi, ktoré uvádza zákon.', zdroj: 'Zdroj: zákon č. 580/2004 Z. z., § 6' },
    text: 'Môže zdravotná poisťovňa odmietnuť človeka, lebo je chorý alebo starý?\n\nNie. Zákon presne vymenúva, kedy prihlášku odmietne. Ide najmä o formálne veci, napríklad keď v nej chýbajú údaje alebo doklad, alebo keď si ju už podal inde. Choroba ani vek medzi nimi nie sú.\n\nZdravotnú poisťovňu si teda vyberáš ty, nie ona teba.\n\nVedel si to?\n\nZdroj: zákon č. 580/2004 Z. z., § 6 ods. 6 a § 22',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #poistovna',
  }),
  'doplatky/poistovna-novorodenca': () => ({
    obraz: { typ: 'kviz3d', scena: ['n2-nov-0', 'n2-nov'], posun: -78, nadpis: 'V ktorej poisťovni je bábätko po narodení?', velkostNadpisu: 80, moznosti: ['V maminej', 'V otcovej', 'V hociktorej'], spravna: 0, vysvetlenie: 'Prihlášku netreba, narodenie oznámi matrika.', zdroj: 'Zdroj: zákon č. 580/2004 Z. z., § 4 a 6' },
    text: 'V ktorej zdravotnej poisťovni je bábätko hneď po narodení?\n\nV tej istej ako mama. Poistenie dieťaťa s trvalým pobytom na Slovensku vzniká narodením a poisťovňa je jeho odo dňa narodenia.\n\nPrihlášku rodičia podávať nemusia, nahrádza ju oznámenie z matriky.\n\nPošli to niekomu, kto čaká bábätko.\n\nZdroj: zákon č. 580/2004 Z. z., § 4 ods. 1, § 6 ods. 4 a 5',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #babatko',
  }),
  'doplatky/co-visi-v-cakarni': () => {
    const b = body('n2-cak');
    return {
      obraz: { typ: 'scena', scena: ['n2-cak-0', 'n2-cak'], posun: 60, nadpis: 'Čo musí visieť v čakárni?', velkostNadpisu: 84, body: ['ordinačné<br>hodiny', 'cenník<br>výkonov', 'zmluvné<br>poisťovne'].map((x, i) => [x, b['abc'[i]][0], b['abc'[i]][1] + 52, '#fff']), vy: 1385, veta: 'Na viditeľnom mieste, určuje to zákon.', zaver: 'Cenník má byť aj na webe ambulancie.', zdroj: 'Zdroj: zákon č. 578/2004 Z. z., § 79' },
      text: 'Tri veci, ktoré má mať ambulancia na viditeľnom mieste:\n\n1. ordinačné hodiny schválené krajom,\n2. cenník všetkých zdravotných výkonov,\n3. zoznam poisťovní, s ktorými má zmluvu.\n\nAk má ambulancia vlastný web, cenník patrí aj tam.\n\nVisí to všetko aj u tvojho lekára?\n\nZdroj: zákon č. 578/2004 Z. z., § 79 ods. 1',
      tagy: '#slovensko #doplatkyliekov #zdravie #lekar #cakaren',
    };
  },
  'doplatky/fajcenie-na-nastupisti': () => ({
    obraz: { typ: 'kviz3d', scena: ['n2-faj-0', 'n2-faj'], posun: -85, nadpis: 'Ako ďaleko od nástupišťa sa smie fajčiť?', velkostNadpisu: 82, moznosti: ['Aspoň 1 meter', 'Aspoň 4 metre', 'Aspoň 20 metrov'], spravna: 1, vysvetlenie: 'Na zastávke a v prístrešku je fajčenie zakázané úplne.', zdroj: 'Zdroj: zákon č. 377/2004 Z. z., § 7' },
    text: 'Ako ďaleko od otvoreného nástupišťa sa smie fajčiť?\n\nViac ako štyri metre od jeho okraja. Zakázané je to aj:\n• na zastávkach a v prístreškoch,\n• v čakárňach a na krytých nástupištiach,\n• v zdravotníckych zariadeniach, okrem vyhradených fajčiarní.\n\nVedel si to?\n\nZdroj: zákon č. 377/2004 Z. z. o ochrane nefajčiarov, § 7 ods. 1',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #fajcenie',
  }),
  'doplatky/kto-moze-byt-pri-porode': () => ({
    obraz: { typ: 'scena', scena: ['n2-por-0', 'n2-por'], posun: 75, nadpis: 'Kto môže byť so ženou pri pôrode?', velkostNadpisu: 84, vy: 1385, veta: 'Ten, koho si sama určí. Je to jej právo.', zaver: 'Obmedziť to možno len v nevyhnutnej miere.', zdroj: 'Zdroj: zákon č. 576/2004 Z. z., § 11' },
    text: 'Kto môže byť so ženou pri pôrode?\n\nOsoba, ktorú si sama určí. Nemusí to byť manžel, môže to byť aj mama, sestra alebo kamarátka. Ak to podmienky v nemocnici dovoľujú, môže ich byť viac.\n\nLekár to môže obmedziť len v nevyhnutnej miere a na nevyhnutný čas.\n\nPošli to niekomu, kto čaká bábätko.\n\nZdroj: zákon č. 576/2004 Z. z., § 11 ods. 17',
    tagy: '#slovensko #doplatkyliekov #zdravie #porod #nemocnica',
  }),
  'doplatky/pediater-doma': () => ({
    obraz: { typ: 'kviz3d', scena: ['n2-ped-0', 'n2-ped'], posun: -108, nadpis: 'Dokedy má pediater prísť za novorodencom domov?', velkostNadpisu: 78, moznosti: ['Do 3 pracovných dní', 'Do 2 týždňov', 'Do 6 týždňov'], spravna: 0, vysvetlenie: 'Ráta sa to od doručenia prepúšťacej správy.', zdroj: 'Zdroj: zákon č. 578/2004 Z. z., § 79' },
    text: 'Dokedy má pediater po návrate z pôrodnice prezrieť bábätko doma?\n\nDo troch pracovných dní od doručenia prepúšťacej správy. Je to preventívna prehliadka priamo v domácnosti.\n\nPrepúšťaciu správu preto pošli alebo odovzdaj pediatrovi čo najskôr.\n\nPošli to čerstvým rodičom.\n\nZdroj: zákon č. 578/2004 Z. z., § 79 ods. 1 písm. zn)',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #pediater',
  }),
  'doplatky/preukaz-v-lekarni': () => {
    const b = body('n2-lek');
    return {
      obraz: { typ: 'scena', scena: ['n2-lek-0', 'n2-lek'], posun: 25, nadpis: 'Aký preukaz si vziať do lekárne?', velkostNadpisu: 84, body: ['občiansky<br>s čipom', 'preukaz<br>poistenca'].map((x, i) => [x, b['ab'[i]][0], b['ab'[i]][1] + 40, '#fff']), vy: 1385, veta: 'Stačí jeden z nich.', zaver: 'Ukážeš ho, keď ťa o to lekárnik požiada.', zdroj: 'Zdroj: zákon č. 362/2011 Z. z.' },
      text: 'Čo si vziať do lekárne, keď ideš po liek na recept?\n\nObčiansky preukaz s čipom, a ak ho nemáš, preukaz poistenca. Pri liekoch, ktoré celkom alebo čiastočne hradí poisťovňa, ho na požiadanie treba ukázať. Lekárnik podľa neho overí, či údaje na recepte sedia.\n\nKoľko za liek doplatíš a či má lacnejšiu náhradu, zistíš vopred u nás na webe.\n\nNosíš ho pri sebe?\n\nZdroj: zákon č. 362/2011 Z. z. o liekoch a zdravotníckych pomôckach',
      tagy: '#slovensko #doplatkyliekov #lieky #lekaren #recept',
    };
  },
  'doplatky/medici-pri-vysetreni': () => ({
    obraz: { typ: 'kviz3d', scena: ['n2-med-0', 'n2-med'], posun: -72, nadpis: 'Môžeš odmietnuť, aby sa na tebe učili medici?', velkostNadpisu: 78, moznosti: ['Nie', 'Áno', 'Len pri operácii'], spravna: 1, vysvetlenie: 'O svojej účasti na výučbe rozhoduje pacient.', zdroj: 'Zdroj: zákon č. 576/2004 Z. z., § 11' },
    text: 'Pri vyšetrení stoja okrem lekára aj medici. Môžeš to odmietnuť?\n\nÁno. Každý má právo rozhodnúť o svojej účasti na výučbe. Stačí to povedať lekárovi.\n\nNa druhej strane, práve takto sa učia budúci lekári, ktorých všetci potrebujeme.\n\nMal si už pri vyšetrení medikov?\n\nZdroj: zákon č. 576/2004 Z. z., § 11',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #medici',
  }),
  'fakticka/zamietnuty-zakon': () => ({
    obraz: { typ: 'kviz3d', scena: ['n2-zam-0', 'n2-zam'], posun: -110, nadpis: 'Kedy možno zamietnutý zákon podať znova?', velkostNadpisu: 80, moznosti: ['Hneď na ďalší deň', 'Po 6 mesiacoch', 'Až po voľbách'], spravna: 1, vysvetlenie: 'Neplatí to napríklad pre štátny rozpočet.', zdroj: 'Zdroj: zákon č. 350/1996 Z. z., § 96' },
    text: 'Parlament návrh zákona neschválil. Kedy možno prísť s novým v tej istej veci?\n\nNajskôr o šesť mesiacov odo dňa, keď neprešiel. Výnimkou je návrh štátneho rozpočtu a návrh, ktorý parlament vrátil na dopracovanie.\n\nTipli ste si správne?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 96 ods. 3',
    tagy: '#slovensko #parlament #narodnarada #kviz #zakony',
  }),
  'fakticka/zakazane-v-sale': () => {
    const b = body('n2-zak');
    return {
      obraz: { typ: 'scena', scena: ['n2-zak-0', 'n2-zak'], posun: 70, nadpis: 'Čo je v rokovacej sále zakázané?', velkostNadpisu: 84, body: ['telefo-<br>novať', 'fotiť', 'plagáty', 'jedlo'].map((x, i) => [x, b['d' + i][0] + [-14, -4, 4, 14][i], b['d' + i][1] + (i % 3 ? 22 : 22), '#fff']), vy: 1385, veta: 'Platí to aj pre poslancov.', zaver: 'Fotiť smú len novinári a kancelária parlamentu.', zdroj: 'Zdroj: zákon č. 350/1996 Z. z., § 32' },
      text: 'Čo je v rokovacej sále Národnej rady zakázané?\n\n• telefonovať mobilom,\n• fotiť, nahrávať zvuk alebo video, to smú len novinári a kancelária parlamentu,\n• nosiť transparenty, plagáty a letáky,\n• nosiť reklamu a materiály strán,\n• nosiť jedlo,\n• nosiť zbrane a výbušniny.\n\nKto zákaz poruší, toho predsedajúci vyzve na poriadok.\n\nKtorý zákaz vás prekvapil?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 32 ods. 3 a 4',
      tagy: '#slovensko #parlament #narodnarada #poslanci #pravidla',
    };
  },
  'fakticka/najdlhsia-rozprava': () => ({
    obraz: { typ: 'kviz3d', scena: ['n2-roz-0', 'n2-roz'], posun: -50, nadpis: 'Ako dlho môžu poslanci rozprávať o jednom bode?', velkostNadpisu: 78, moznosti: ['Najviac 8 hodín', 'Najviac 37,5 hodiny', 'Bez obmedzenia'], spravna: 1, vysvetlenie: 'Pri rozpočte a programe vlády je to až dvojnásobok.', zdroj: 'Zdroj: zákon č. 350/1996 Z. z., § 30' },
    text: 'Ako dlho môže trvať rozprava k jednému bodu programu?\n\nSpravidla najviac 37,5 hodiny. V treťom čítaní a pri návrhu na skrátené konanie je to tretina. Pri programovom vyhlásení vlády a pri štátnom rozpočte v druhom čítaní až dvojnásobok, teda 75 hodín.\n\nTipli ste si správne?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 30 ods. 1',
    tagy: '#slovensko #parlament #narodnarada #kviz #rozprava',
  }),
  'fakticka/hlavny-velitel': () => ({
    obraz: { typ: 'kviz3d', scena: ['n2-vel-0', 'n2-vel'], posun: -100, nadpis: 'Kto je hlavným veliteľom ozbrojených síl?', velkostNadpisu: 80, moznosti: ['Minister obrany', 'Predseda vlády', 'Prezident'], spravna: 2, vysvetlenie: 'Určuje to Ústava. Prezident vymenúva aj generálov.', zdroj: 'Zdroj: Ústava SR, čl. 102' },
    text: 'Kto je na Slovensku hlavným veliteľom ozbrojených síl?\n\nPrezident. Vymenúva a povyšuje aj generálov. Vojnu však môže vypovedať len na základe rozhodnutia Národnej rady.\n\nTipli ste si správne?\n\nZdroj: Ústava SR, čl. 102 ods. 1 písm. h), k) a l)',
    tagy: '#slovensko #kviz #prezident #ustava #armada',
  }),
  'fakticka/podklady-vopred': () => ({
    obraz: { typ: 'kviz3d', scena: ['n2-pod-0', 'n2-pod'], posun: -95, nadpis: 'Ako dlho vopred majú poslanci dostať podklady?', velkostNadpisu: 78, moznosti: ['Aspoň 1 hodinu', 'Aspoň 24 hodín', 'Aspoň 7 dní'], spravna: 1, vysvetlenie: 'Parlament môže rozhodnúť aj inak.', zdroj: 'Zdroj: zákon č. 350/1996 Z. z., § 25' },
    text: 'Koľko času majú poslanci na prečítanie podkladov?\n\nVšetky písomné materiály k bodu programu majú dostať najneskôr 24 hodín pred začiatkom rozpravy. Inak o ňom nemožno začať rokovať, ak Národná rada bez rozpravy nerozhodne inak.\n\nStačí podľa vás jeden deň?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 25',
    tagy: '#slovensko #parlament #narodnarada #kviz #poslanci',
  }),
  'mesto/stromy-v-nazvoch': (D) => {
    const [b, d, l] = D.stromy;
    return {
      kontrola: b === 27 && d === 19 && l === 15,
      obraz: { typ: 'kviz3d', scena: ['n2-str-0', 'n2-str'], posun: -80, nadpis: 'Ktorý strom je v názvoch obcí najčastejšie?', velkostNadpisu: 80, moznosti: ['Dub', 'Lipa', 'Breza'], spravna: 2, vysvetlenie: `Breza je v ${b} názvoch, dub v ${d} a lipa v ${l}.`, zdroj: 'Zdroj: ŠÚ SR, zoznam obcí, vlastný výpočet' },
      text: `Ktorý strom sa v názvoch slovenských obcí skrýva najčastejšie?\n\n1. breza: ${b} obcí, napríklad Brezno, Breznica či Podbrezová\n2. dub: ${d}, napríklad Dubnica nad Váhom či Dubovany\n3. lipa: ${l}, napríklad Lipany či Lipovec\n\nObce na Liptove sme k lipe nerátali.\n\nMá strom v názve aj tvoja obec?\n\nZdroj: Štatistický úrad SR, zoznam obcí, vlastný výpočet`,
      tagy: '#slovensko #mestovcislach #kviz #obec #stromy',
    };
  },
  'mesto/kde-rastie-chmel': (D) => {
    const C = D.chmel.obce, s = C.reduce((a, [, h]) => a + h, 0), t = Math.round(C[0][1]);
    return {
      kontrola: C[0][0] === 'Trenčín' && t === 82 && C.length === 21 && s > 395 && s < 415,
      obraz: { typ: 'scena', scena: ['n2-chm-0', 'n2-chm'], posun: 20, nadpis: 'Kde na Slovensku rastie chmeľ?', velkostNadpisu: 88, vy: 1385, veta: 'Chmeľnice má len asi 20 obcí a miest.', zaver: `Najviac Trenčín, asi ${t} hektárov.`, zdroj: `Zdroj: ŠÚ SR, ${D.chmel.rok}` },
      text: `Chmeľ dáva pivu horkosť. Kde u nás rastie?\n\nChmeľnice má v katastri len asi 20 slovenských obcí a miest, väčšina leží v okolí Trenčína. Spolu je to asi 400 hektárov.\n\nNajviac ich majú:\n${C.slice(0, 5).map(([n, h], i) => `${i + 1}. ${n}: asi ${Math.round(h)} ha`).join('\n')}\n\nVidel si už chmeľnicu zblízka?\n\nZdroj: Štatistický úrad SR, využitie pôdy ${D.chmel.rok}, vlastný prepočet na hektáre`,
      tagy: '#slovensko #mestovcislach #chmel #trencin #priroda',
    };
  },
  'mesto/obec-v-sadoch': (D) => {
    const [a, b, c] = D.sady, h = Math.round((a.ha * a.sad) / 100);
    return {
      kontrola: a.n === 'Libichava' && Math.round(a.sad) === 34 && a.obyv === 139 && h === 90,
      obraz: { typ: 'scena', scena: ['n2-sad-0', 'n2-sad'], posun: 40, nadpis: 'Ktorá obec má najväčší podiel sadov?', velkostNadpisu: 88, body: [['Libichava <b style="font-size:58px">34 %</b>', 540, 632, '#ffd84d']], vy: 1385, veta: 'Zo 100 dielov jej územia je 34 sad.', zaver: `Na obyvateľa je to ${cis(h / a.obyv, 1)} hektára.`, zdroj: `Zdroj: ŠÚ SR, ${D.chmel.rok}` },
      text: `Ktorá slovenská obec má najväčší podiel sadov?\n\n1. Libichava pri Bánovciach nad Bebravou: ${cis(a.sad, 1)} %\n2. ${b.n}: ${cis(b.sad, 1)} %\n3. ${c.n}: ${cis(c.sad, 1)} %\n\nLibichava má len ${a.obyv} obyvateľov a asi ${h} hektárov sadov. Políčka na obrázku zodpovedajú skutočnému využitiu jej územia, jedno políčko je jedno percento.\n\nKde rastú najlepšie jablká podľa teba?\n\nZdroj: Štatistický úrad SR, využitie pôdy ${D.chmel.rok}, vlastný výpočet`,
      tagy: '#slovensko #mestovcislach #libichava #sad #obec',
    };
  },
  'mesto/hasicske-zbrojnice': (D) => {
    const n = D.hasici.obci;
    return {
      kontrola: n > 1700 && n < 1800 && Math.round((10 * n) / D.obci) === 6,
      obraz: { typ: 'kviz3d', scena: ['n2-has-0', 'n2-has'], posun: -105, nadpis: 'Koľko našich obcí má hasičskú zbrojnicu?', velkostNadpisu: 82, moznosti: ['Asi 300', 'Asi 900', 'Vyše 1 700'], spravna: 2, vysvetlenie: 'Je to asi šesť obcí z desiatich.', zdroj: 'Zdroj: © prispievatelia OpenStreetMap' },
      text: `Koľko slovenských obcí má hasičskú zbrojnicu alebo stanicu?\n\nVyše 1 700, teda asi šesť z desiatich. Toľko ich je zakreslených v mape OpenStreetMap, skutočný počet môže byť vyšší.\n\nVo väčšine z nich pôsobia dobrovoľní hasiči.\n\nMáte zbrojnicu aj u vás?\n\nZdroj: © prispievatelia OpenStreetMap, stav k 29. 12. 2026, vlastný výpočet`,
      tagy: '#slovensko #mestovcislach #kviz #hasici #obec',
    };
  },
  // Doplatky na 16. až 31. januára 2027 (scény januar-6-doplatky.py)
  'doplatky/laktoza-v-liekoch': (D) => ({
    kontrola: D.letakov === 1571 && Math.round((9 * D.laktoza) / D.letakov) === 3,
    obraz: { typ: 'kviz3d', scena: ['j6-lak-0', 'j6-lak'], posun: -180, nadpis: 'Ako často je v lieku mliečny cukor?', velkostNadpisu: 84, moznosti: ['V jednom zo sto', 'V každom desiatom', 'V každom treťom'], spravna: 2, vysvetlenie: `Laktózu spomína ${D.laktoza} z ${cis(D.letakov)} letákov na našom webe.`, zdroj: 'Zdroj: príbalové letáky, ŠÚKL' },
    text: `V koľkých liekoch je laktóza, teda mliečny cukor?\n\nUpozorňuje na ňu približne každý tretí leták, ktorý máme na webe: ${D.laktoza} z ${cis(D.letakov)}. V tabletke nelieči, je to pomocná látka.\n\nVäčšine ľudí neprekáža. Ak ti však lekár povedal, že niektoré cukry neznášaš, povedz mu to skôr, než liek začneš užívať. Či je laktóza v tvojom lieku, nájdeš v druhej a šiestej časti letáka.\n\nVedel si o tom?\n\nZdroj: príbalové letáky liekov, ŠÚKL, vlastný výpočet`,
    tagy: '#slovensko #doplatkyliekov #lieky #kviz #laktoza',
  }),
  'doplatky/detsky-psychiater': (D) => {
    const O = D.odbory.psychiater;
    return {
      kontrola: O.pocet === 60 && O.miest === 35,
      obraz: { typ: 'scena', scena: ['j6-psy-0', 'j6-psy'], nadpis: 'Koľko ambulancií má detský psychiater?', velkostNadpisu: 82, vy: 1385, veta: `Má ich ${O.pocet}. Každý balónik je jedna.`, zaver: 'Odporúčanie od pediatra netreba.', zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Detského psychiatra má na Slovensku ${O.pocet} ambulancií v ${O.miest} mestách a obciach.\n\nPodľa krajov:\n${O.kraje.map(([n, p]) => `• ${n}: ${p}`).join('\n')}\n\nOdporúčanie od pediatra k nemu zo zákona netreba. Keď je dieťaťu ťažko a potrebuje sa porozprávať hneď, Linka detskej istoty 116 111 je bezplatná a funguje nepretržite.\n\nPošli to rodičom, ktorým sa to môže hodiť.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, zákon č. 576/2004 Z. z., § 8, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #deti #psychiater',
    };
  },
  'doplatky/kto-lieci-klby': (D) => ({
    kontrola: D.odbory.reuma.pocet === 145,
    obraz: { typ: 'kviz3d', scena: ['j6-kby-0', 'j6-kby'], posun: -160, nadpis: 'Ktorý lekár lieči zápal\u00a0kĺbov?', velkostNadpisu: 88, moznosti: ['Hematológ', 'Reumatológ', 'Nefrológ'], spravna: 1, vysvetlenie: `Na Slovensku má ${D.odbory.reuma.pocet} ambulancií.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
    text: `Ktorý lekár lieči zápalové choroby kĺbov?\n\nReumatológ. Na Slovensku má ${D.odbory.reuma.pocet} ambulancií, najviac v Bratislavskom (${D.odbory.reuma.kraje[0][1]}) a Košickom kraji (${D.odbory.reuma.kraje[1][1]}). Hematológ sa venuje krvi a nefrológ obličkám.\n\nPri bolesti kĺbov začni u svojho všeobecného lekára, ten rozhodne, čo ďalej. S úrazom choď na chirurgiu alebo úrazovú ambulanciu.\n\nAmbulancie v okolí nájdeš u nás na webe.\n\nTipol si správne?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #klby',
  }),
  'doplatky/na-co-je-najviac-baleni': (D) => ({
    kontrola: ASI4500(D.zoznam.spolu) && D.zoznam.srdce > 850 && D.zoznam.srdce > D.zoznam.nervy,
    obraz: { typ: 'kviz3d', scena: ['j6-srd-0', 'j6-srd'], posun: -200, nadpis: 'Na čo je v zozname liekov najviac balení?', velkostNadpisu: 80, moznosti: ['Na infekcie', 'Na dýchanie', 'Na srdce a cievy'], spravna: 2, vysvetlenie: `Je ich vyše 850 z približne 4 500 balení.`, zdroj: `Zdroj: MZ SR, zoznam od ${D.zoznam.den}` },
    text: `Na čo je v zozname liekov, ktoré prepláca poisťovňa, najviac balení?\n\nNa srdce a cievy. Je ich vyše 850 z približne 4 500. Tesne za nimi sú lieky na nervovú sústavu. Na dýchanie ich je asi 230 a na infekcie asi 260.\n\nRátame každú veľkosť balenia zvlášť.\n\nTipol si správne?\n\nZdroj: MZ SR, zoznam kategorizovaných liekov platný od ${D.zoznam.den}, vlastný výpočet`,
    tagy: '#slovensko #doplatkyliekov #lieky #kviz #srdce',
  }),
  'doplatky/pobocky-poistovni': (D) => {
    const P = D.pobocky;
    return {
      kontrola: P.pocet === 189 && P.miest === 77 && P.firmy.join() === '75,73,41',
      obraz: { typ: 'scena', scena: ['j6-pob-0', 'j6-pob'], nadpis: 'Kde nájdeš pobočku zdravotnej poisťovne?', velkostNadpisu: 80, vy: 1385, veta: `V ${P.miest} mestách a obciach, tam svieti domček.`, zaver: `Pobočiek je spolu ${P.pocet}.`, zdroj: 'Zdroj: weby zdravotných poisťovní, 12/2026' },
      text: `Zdravotné poisťovne majú na Slovensku ${P.pocet} pobočiek a kontaktných miest v ${P.miest} mestách a obciach:\n\n• VšZP: ${P.firmy[0]}\n• Dôvera: ${P.firmy[1]}\n• Union: ${P.firmy[2]}\n\nVeľa vecí vybavíš aj cez internet alebo telefón. Pred cestou si over otváracie hodiny, v menších mestách nebýva otvorené každý deň.\n\nBol si tento rok na pobočke osobne?\n\nZdroj: zoznamy pobočiek na weboch VšZP, Dôvery a Unionu, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #poistovna #mapa',
    };
  },
  'doplatky/kto-lieci-stitnu-zlazu': (D) => ({
    kontrola: D.odbory.endo.pocet === 207,
    obraz: { typ: 'kviz3d', scena: ['j6-sti-0', 'j6-sti'], posun: -160, nadpis: 'Ktorý lekár sa stará o štítnu žľazu?', velkostNadpisu: 84, moznosti: ['Endokrinológ', 'Urológ', 'Alergológ'], spravna: 0, vysvetlenie: `Má u nás ${D.odbory.endo.pocet} ambulancií v ${D.odbory.endo.miest} mestách a obciach.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
    text: `Ktorý lekár sa stará o štítnu žľazu?\n\nEndokrinológ. Venuje sa žľazám, ktoré tvoria hormóny, a štítna je jedna z nich. Leží vpredu na krku a tvarom pripomína motýľa.\n\nNa Slovensku je ${D.odbory.endo.pocet} endokrinologických ambulancií v ${D.odbory.endo.miest} mestách a obciach. Pošle ťa k nemu všeobecný lekár.\n\nTipol si správne?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #stitnazlaza',
  }),
  'doplatky/odkial-su-firmy': (D) => ({
    kontrola: D.zoznam.krajin === 25,
    obraz: { typ: 'scena', scena: ['j6-kra-0', 'j6-kra'], nadpis: 'Odkiaľ sú firmy, ktoré k nám dodávajú lieky?', velkostNadpisu: 80, vy: 1385, veta: `Z ${D.zoznam.krajin} krajín a všetky sú v Európe.`, zaver: 'Najviac balení majú firmy z Nemecka a Česka.', zdroj: 'Zdroj: MZ SR, zoznam liekov 12/2026' },
    text: `Každý liek v zozname má firmu, ktorá zaň zodpovedá. Volá sa držiteľ registrácie.\n\nTieto firmy sídlia v ${D.zoznam.krajin} krajinách a všetky sú v Európe. Najviac balení majú firmy z Nemecka, Česka a Slovinska.\n\nNeznamená to, že sa liek vyrobil v tej istej krajine. Miesto výroby býva uvedené na konci príbalového letáka.\n\nPozri sa doma na krabičku. Z ktorej krajiny je firma tvojho lieku?\n\nZdroj: MZ SR, zoznam kategorizovaných liekov, december 2026, vlastný výpočet`,
    tagy: '#slovensko #doplatkyliekov #lieky #europa #mapa',
  }),
  'doplatky/kozni-lekari': (D) => {
    const O = D.odbory.koza, b = body('j6-koz');
    return {
      kontrola: O.pocet === 472 && O.kraje[0][1] === 154,
      obraz: { typ: 'scena', scena: ['j6-koz-0', 'j6-koz'], nadpis: 'Kde je najviac kožných ambulancií?', velkostNadpisu: 84, body: O.kraje.map(([n, p], i) => [`<b>${p}</b>`, b[n][0] + (n === 'Prešovský' ? 70 : 0), b[n][1] - (n === 'Prešovský' ? 45 : -10), i ? '#fff' : '#ffc04d']), vy: 1385, veta: 'Čím vyšší kraj, tým viac ambulancií.', zaver: 'Odporúčanie ku kožnému lekárovi netreba.', zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Na Slovensku je ${O.pocet} kožných ambulancií. Takmer tretina je v Bratislavskom kraji:\n\n${O.kraje.map(([n, p]) => `• ${n}: ${p}`).join('\n')}\n\nKu kožnému lekárovi sa objednáš aj bez odporúčania od všeobecného lekára.\n\nAmbulancie v okolí nájdeš u nás na webe.\n\nAko dlho čakáš na termín ty?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, zákon č. 576/2004 Z. z., § 8, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #kozny #ambulancia',
    };
  },
  'doplatky/kto-plati-pn': () => ({
    obraz: { typ: 'scena', scena: ['j6-pn-0', 'j6-pn'], posun: 30, nadpis: 'Kto ti platí prvých štrnásť dní PN?', velkostNadpisu: 86, vy: 1385, veta: 'Tvoj zamestnávateľ, sú to oranžové dni.', zaver: 'Od pätnásteho dňa platí Sociálna poisťovňa.', zdroj: 'Zdroj: zákony č. 462/2003 a 461/2003' },
    text: 'Zamestnanec ochorie a lekár mu vystaví PN. Kto mu platí?\n\n• 1. až 3. deň: zamestnávateľ, 25 % denného vymeriavacieho základu,\n• 4. až 14. deň: zamestnávateľ, 55 %,\n• od 15. dňa: Sociálna poisťovňa, nemocenské 55 %.\n\nVymeriavací základ sa ráta z hrubej mzdy. V kolektívnej zmluve môže byť dohodnutá aj vyššia náhrada.\n\nŽivnostník, ktorý platí nemocenské poistenie, dostáva peniaze od Sociálnej poisťovne od prvého dňa.\n\nVedel si, kedy sa to mení?\n\nZdroj: zákon č. 462/2003 Z. z., § 7 a 8, zákon č. 461/2003 Z. z., § 34',
    tagy: '#slovensko #doplatkyliekov #zdravie #pn',
  }),
  'doplatky/kto-lieci-bolest': (D) => ({
    kontrola: D.odbory.bolest.pocet === 86 && D.odbory.bolest.miest === 50,
    obraz: { typ: 'kviz3d', scena: ['j6-bol-0', 'j6-bol'], posun: -165, nadpis: 'Ku komu sa chodí s dlhodobou bolesťou?', velkostNadpisu: 82, moznosti: ['Alergológ', 'Andrológ', 'Algeziológ'], spravna: 2, vysvetlenie: `Ambulancií má ${D.odbory.bolest.pocet} v ${D.odbory.bolest.miest} mestách a obciach.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
    text: `Bolesť trvá celé mesiace a bežná liečba nestačí. Kto sa jej venuje?\n\nAlgeziológ, lekár pre liečbu bolesti. Na Slovensku má ${D.odbory.bolest.pocet} ambulancií v ${D.odbory.bolest.miest} mestách a obciach.\n\nPodobné slová znamenajú niečo iné: alergológ rieši alergie a andrológ zdravie mužov.\n\nO tom, či je algeziológ vhodný pre teba, sa poraď so svojím lekárom. Náhla silná bolesť na ambulanciu bolesti nepočká, vtedy volaj 155.\n\nPoznal si toto slovo?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #bolest',
  }),
  'doplatky/magneticka-rezonancia': (D) => {
    const O = D.odbory.rezonancia;
    return {
      kontrola: O.pocet === 53 && O.miest === 24 && O.mesta[0][0] === 'Bratislava' && O.mesta[0][1] === 16 && O.mesta[1][1] === 7,
      obraz: { typ: 'scena', scena: ['j6-mri-0', 'j6-mri'], nadpis: 'Kam sa chodí na magnetickú rezonanciu?', velkostNadpisu: 84, vy: 1385, veta: `Do ${O.miest} miest. Väčší prístroj, viac pracovísk.`, zaver: `Pracovísk je spolu ${O.pocet}, najviac v Bratislave.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Magnetickú rezonanciu robia na Slovensku v ${O.miest} mestách. Pracovísk je spolu ${O.pocet}, najviac ich je tu:\n\n${O.mesta.slice(0, 4).map(([n, p]) => `• ${n}: ${p}`).join('\n')}\n\nNa vyšetrenie ťa pošle lekár. Ak máš v tele kardiostimulátor, kovový implantát alebo si tehotná, povedz to už pri objednávaní.\n\nBol si už na rezonancii?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #rezonancia #vysetrenie',
    };
  },
  'doplatky/rastlina-v-nazve-lekarne': (D) => {
    const B = D.byliny;
    return {
      kontrola: B.arnika === 20 && B.lipa === 18 && B.kamilka === 14,
      obraz: { typ: 'kviz3d', scena: ['j6-ras-0', 'j6-ras'], posun: -150, nadpis: 'Ktorú rastlinu majú lekárne v názve najčastejšie?', velkostNadpisu: 78, moznosti: ['Arnika', 'Harmanček', 'Lipa'], spravna: 0, vysvetlenie: `Arniku nesie ${B.arnika} lekární, lipu ${B.lipa} a harmanček ${B.kamilka}.`, zdroj: `Zdroj: e-VÚC, ${D.lekarneDen}` },
      text: `Lekárne sa rady volajú po liečivých rastlinách. Ktorá z týchto troch vedie?\n\n1. arnika: ${B.arnika}\n2. lipa: ${B.lipa}\n3. harmanček a kamilka: ${B.kamilka}\n\nRátali sme názvy ${cis(B.lekarni)} lekární a ich pobočiek, aj po latinsky a v rôznych tvaroch.\n\nAko sa volá lekáreň u vás?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.lekarneDen}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #lekaren #kviz #bylinky',
    };
  },
  'doplatky/kto-pomoze-s-recou': (D) => ({
    kontrola: D.odbory.logoped.pocet === 192 && D.odbory.logoped.miest === 80,
    obraz: { typ: 'scena', scena: ['j6-log-0', 'j6-log'], posun: 22, nadpis: 'Dieťa zle vyslovuje. Kto\u00a0mu\u00a0pomôže?', velkostNadpisu: 86, vy: 1385, veta: 'Klinický logopéd. Opýtaj sa pediatra.', zaver: `Ambulancií má ${D.odbory.logoped.pocet} v ${D.odbory.logoped.miest} mestách a obciach.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
    text: `Dieťa zle vyslovuje alebo mu nie je rozumieť. Kto mu pomôže?\n\nKlinický logopéd. Na Slovensku má ${D.odbory.logoped.pocet} ambulancií v ${D.odbory.logoped.miest} mestách a obciach, najviac v Bratislavskom kraji (${D.odbory.logoped.kraje[0][1]}). Pomáha aj dospelým, napríklad po mozgovej príhode.\n\nLogopédi pracujú aj v školách a v poradniach. Opýtaj sa v škôlke alebo pediatra.\n\nKtoré písmeno robilo problém tebe?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
    tagy: '#slovensko #doplatkyliekov #zdravie #logoped',
  }),
  'doplatky/lieky-od-odbornika': (D) => {
    const Z = D.zoznam;
    return {
      kontrola: ASI4500(Z.spolu) && Z.odbornik > 2850 && Z.odbornik < 2950 && Z.odbornik / Z.spolu < 2 / 3 && Z.odbornik / Z.spolu > 0.62,
      obraz: { typ: 'scena', scena: ['j6-odb-0', 'j6-odb'], nadpis: 'Prečo ti niektoré lieky predpíše len odborník?', velkostNadpisu: 80, vy: 1385, veta: 'Zoznam určuje, kto ich smie predpísať.', zaver: `Platí to pre asi 2 900 z približne 4 500 balení.`, zdroj: `Zdroj: MZ SR, zoznam od ${Z.den}` },
      text: `Pri liekoch, ktoré prepláca poisťovňa, často rozhoduje aj to, ktorý lekár ich predpíše. Volá sa to preskripčné obmedzenie.\n\nMajú ho takmer dve tretiny balení v zozname, asi 2 900 z približne 4 500.\n\nČo to znamená pre teba?\n• liek predpíše lekár s určenou odbornosťou,\n• všeobecný lekár ho často môže predpísať na odporúčanie odborníka.\n\nKto môže predpísať tvoj liek, nájdeš na jeho stránke u nás na webe.\n\nStalo sa ti, že ťa pre recept poslali k špecialistovi?\n\nZdroj: MZ SR, zoznam kategorizovaných liekov platný od ${Z.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #lieky #recept #lekar',
    };
  },
  'doplatky/oznamit-zmenu-poistovne': () => ({
    obraz: { typ: 'scena', scena: ['j6-zmp-0', 'j6-zmp'], posun: 30, nadpis: 'Zmenil si poisťovňu. Dokedy to povieš v práci?', velkostNadpisu: 80, vy: 1385, veta: 'Do ôsmich dní od zmeny.', zaver: 'Povedz to každému svojmu zamestnávateľovi.', zdroj: 'Zdroj: zákon č. 580/2004 Z. z., § 23' },
    text: 'Máš od januára novú zdravotnú poisťovňu? Nezabudni to povedať v práci.\n\nZamestnanec to musí oznámiť zamestnávateľovi do ôsmich dní od zmeny. Ak má zamestnávateľov viac, tak každému z nich. Zamestnávateľ potom posiela odvody správnej poisťovni.\n\nAk si na to zabudol, ozvi sa mzdovej učtárni čo najskôr.\n\nMenil si poisťovňu aj ty?\n\nZdroj: zákon č. 580/2004 Z. z. o zdravotnom poistení, § 23 ods. 6',
    tagy: '#slovensko #doplatkyliekov #zdravie #poistovna',
  }),
  'doplatky/sestra-pride-domov': (D) => {
    const O = D.odbory.ados;
    return {
      kontrola: O.pocet === 289 && O.miest === 150,
      obraz: { typ: 'scena', scena: ['j6-ado-0', 'j6-ado'], nadpis: 'Môže zdravotná sestra prísť až domov?', velkostNadpisu: 84, vy: 1385, veta: 'Áno. Návštevu navrhne tvoj lekár.', zaver: `Agentúry pôsobia v ${O.miest} mestách a obciach.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Blízky sa vrátil z nemocnice a potrebuje preväzy alebo injekcie? Sestra môže prísť za ním domov.\n\nZabezpečujú to agentúry domácej ošetrovateľskej starostlivosti, skrátene ADOS. Na Slovensku majú ${O.pocet} pracovísk v ${O.miest} mestách a obciach:\n\n${O.kraje.map(([n, p]) => `• ${n}: ${p}`).join('\n')}\n\nAko na to? Opýtaj sa všeobecného lekára, ten starostlivosť navrhne. Čo presne hradí poisťovňa, ti povie agentúra vopred.\n\nPošli to niekomu, kto sa doma o niekoho stará.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #ados #starostlivost',
    };
  },
  'doplatky/alergia-na-pel': (D) => ({
    kontrola: D.odbory.alergia.pocet === 251 && D.odbory.alergia.miest === 78,
    obraz: { typ: 'scena', scena: ['j6-pel-0', 'j6-pel'], posun: 10, nadpis: 'Kto zistí, z\u00a0ktorého peľu kýchaš?', velkostNadpisu: 86, vy: 1385, veta: 'Alergológ. Objednaj sa ešte pred jarou.', zaver: `Ambulancií má ${D.odbory.alergia.pocet} v ${D.odbory.alergia.miest} mestách a obciach.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
    text: `Kýchaš každú jar a nevieš, z čoho?\n\nZistí to alergológ, celým názvom lekár klinickej imunológie a alergológie. Na Slovensku má ${D.odbory.alergia.pocet} ambulancií v ${D.odbory.alergia.miest} mestách a obciach.\n\nLieska a jelša vedia kvitnúť už koncom zimy, preto sa oplatí objednať sa ešte pred sezónou.\n\nAmbulancie v okolí nájdeš u nás na webe.\n\nNa čo si alergický ty?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
    tagy: '#slovensko #doplatkyliekov #zdravie #alergia',
  }),
  'doplatky/co-je-kontraindikacia': () => ({
    obraz: { typ: 'scena', scena: ['j6-kon-0', 'j6-kon'], nadpis: 'Čo znamená slovo kontraindikácia?', velkostNadpisu: 84, vy: 1385, veta: 'Dôvod, pre ktorý liek užívať nesmieš.', zaver: 'V letáku ju hľadaj v druhej časti.', zdroj: 'Zdroj: ŠÚKL, členenie príbalového letáka' },
    text: 'Kontraindikácia je situácia, v ktorej sa liek nesmie použiť. Môže to byť alergia na niektorú zložku, choroba, tehotenstvo alebo iný liek, ktorý už užívaš.\n\nKde ju nájdeš? V druhej časti príbalového letáka, pod nadpisom „Neužívajte“.\n\nKeď sa v tom zozname spoznáš, liek neber a zavolaj lekárovi alebo lekárnikovi. Liek, ktorý už užívaš, však bez porady s lekárom sám nevysaď.\n\nKtoré slovo z letáka ti máme vysvetliť nabudúce?\n\nZdroj: ŠÚKL, členenie príbalového letáka',
    tagy: '#slovensko #doplatkyliekov #lieky #letak #lekarnik',
  }),
  'doplatky/ocni-lekari': (D) => {
    const O = D.odbory.oci;
    return {
      kontrola: O.pocet === 587 && O.kraje.map((x) => x[1]).join() === '146,81,70,69,65,58,51,47',
      obraz: { typ: 'scena', scena: ['j6-oci-0', 'j6-oci'], posun: 5, nadpis: 'Koľko očných ambulancií je v tvojom kraji?', velkostNadpisu: 82, vy: 1385, veta: 'Najviac Bratislavský, najmenej Trenčiansky.', zaver: `Na celom Slovensku ich je ${O.pocet}.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Dovidíš až do posledného riadku? Na tabuli sú počty očných ambulancií v krajoch:\n\n${O.kraje.map(([n, p]) => `• ${n}: ${p}`).join('\n')}\n\nSpolu ich je ${O.pocet}. Keď potrebuješ len predpis na okuliare, odporúčanie od všeobecného lekára netreba.\n\nKedy si bol naposledy na kontrole zraku?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, zákon č. 576/2004 Z. z., § 8, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #oci #ambulancia',
    };
  },
  'doplatky/kto-hlasi-ucinky': () => ({
    obraz: { typ: 'scena', scena: ['j6-nez-0', 'j6-nez'], posun: 5, nadpis: 'Kto hlási nežiaduce účinky liekov?', velkostNadpisu: 84, vy: 1385, veta: 'Zelených 266 poslali pacienti a rodičia.', zaver: 'Zo 784 hlásení za rok 2025 je\u00a0to\u00a0tretina.', zdroj: 'Zdroj: ŠÚKL, výročná správa 2025' },
    text: 'V roku 2025 dostal Štátny ústav pre kontrolu liečiv 784 hlásení podozrení na nežiaduce účinky liekov. Z toho 266, teda každé tretie, poslali pacienti a rodičia.\n\nHlásiť môže každý, aj keď si príčinou nie je istý. Formulár je na webe ústavu a údaje o ňom nájdeš v štvrtej časti príbalového letáka.\n\nKeď je ti po lieku zle, najprv volaj lekárovi, v ohrození života 155.\n\nVedel si, že účinky môžeš nahlásiť aj ty?\n\nZdroj: ŠÚKL, výročná správa za rok 2025',
    tagy: '#slovensko #doplatkyliekov #lieky #sukl #pacient',
  }),
  'doplatky/kolko-je-tabliet': (D) => ({
    kontrola: ASI4500(D.zoznam.spolu) && D.zoznam.tablety > 2500 && D.zoznam.tablety < 2600 && D.zoznam.tablety > D.zoznam.spolu / 2,
    obraz: { typ: 'kviz3d', scena: ['j6-tab-0', 'j6-tab'], posun: -220, nadpis: 'Akú časť zoznamu liekov tvoria tablety?', velkostNadpisu: 82, moznosti: ['Asi štvrtinu', 'Asi tretinu', 'Viac ako polovicu'], spravna: 2, vysvetlenie: `Je to vyše 2 500 z približne 4 500 balení.`, zdroj: `Zdroj: MZ SR, zoznam od ${D.zoznam.den}` },
    text: `Sirupy, masti, kvapky, kapsuly, injekcie, tablety. Akú časť zoznamu liekov, ktoré prepláca poisťovňa, tvoria tablety?\n\nViac ako polovicu, vyše 2 500 z približne 4 500 balení.\n\nNie každá tableta sa môže rozpoliť. Ryha ešte nemusí znamenať, že sa dá deliť, píše sa to v príbalovom letáku.\n\nČo sa ti užíva lepšie, tableta alebo sirup?\n\nZdroj: MZ SR, zoznam kategorizovaných liekov platný od ${D.zoznam.den}, vlastný výpočet`,
    tagy: '#slovensko #doplatkyliekov #lieky #kviz #tablety',
  }),
  'doplatky/lekar-pre-seniorov': (D) => {
    const O = D.odbory.geriater;
    return {
      kontrola: O.pocet === 100 && O.miest === 61 && O.kraje[0].join() === 'Banskobystrický,19',
      obraz: { typ: 'scena', scena: ['j6-ger-0', 'j6-ger'], nadpis: 'Vieš, že seniori majú vlastného špecialistu?', velkostNadpisu: 82, vy: 1385, veta: 'Geriatra. Jedna postavička, jedna ambulancia.', zaver: `Ambulancií je na Slovensku presne ${O.pocet}.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Deti majú pediatra a seniori geriatra. Venuje sa ľuďom vo vyššom veku, ktorí mávajú naraz viac chorôb aj viac liekov.\n\nNa Slovensku je ${O.pocet} geriatrických ambulancií v ${O.miest} mestách a obciach:\n\n${O.kraje.map(([n, p]) => `• ${n}: ${p}`).join('\n')}\n\nČi by pomohol tvojim rodičom alebo starým rodičom, to preber s ich všeobecným lekárom.\n\nPoznal si toto slovo?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #seniori #geriater',
    };
  },
  'doplatky/operacia-a-domov': () => ({
    obraz: { typ: 'scena', scena: ['j6-jed-0', 'j6-jed'], nadpis: 'Operácia ráno a večer už doma. Dá sa to?', velkostNadpisu: 84, vy: 1385, veta: 'Áno. Volá sa to jednodňová starostlivosť.', zaver: 'V zariadení si najviac dvadsaťštyri hodín.', zdroj: 'Zdroj: zákon č. 576/2004 Z. z., § 8' },
    text: 'Nie každá operácia znamená noc v nemocnici. Pri jednodňovej starostlivosti ideš domov do 24 hodín.\n\nRobia sa tak niektoré výkony v chirurgii, ortopédii, gynekológii alebo na očiach. Či je to vhodné pre teba, rozhodne lekár.\n\nNa čo myslieť vopred:\n• nechaj si presne povedať, čo pred výkonom smieš jesť a piť,\n• dohodni si niekoho, kto ťa odvezie domov,\n• pýtaj si číslo, na ktoré môžeš zavolať, keby niečo nebolo v poriadku.\n\nBol si už na takom zákroku?\n\nZdroj: zákon č. 576/2004 Z. z., § 8, zákon č. 578/2004 Z. z., § 7',
    tagy: '#slovensko #doplatkyliekov #zdravie #operacia #nemocnica',
  }),
  'doplatky/kto-dava-strojcek': (D) => ({
    kontrola: D.odbory.strojcek.pocet === 261 && D.odbory.strojcek.miest === 84,
    obraz: { typ: 'kviz3d', scena: ['j6-str-0', 'j6-str'], posun: -175, nadpis: 'Kto ti nasadí strojček na\u00a0zuby?', velkostNadpisu: 88, moznosti: ['Dentálna hygienička', 'Ortopéd', 'Čeľustný ortopéd'], spravna: 2, vysvetlenie: `Ambulancií má ${D.odbory.strojcek.pocet} v ${D.odbory.strojcek.miest} mestách a obciach.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
    text: `Kto ti nasadí strojček na zuby?\n\nČeľustný ortopéd, teda zubný lekár, ktorý sa venuje postaveniu zubov a čeľustí. Na Slovensku má ${D.odbory.strojcek.pocet} ambulancií v ${D.odbory.strojcek.miest} mestách a obciach, najviac v Bratislavskom kraji (${D.odbory.strojcek.kraje[0][1]}).\n\nObyčajný ortopéd rieši kosti a kĺby.\n\nNa cenu a na to, čo z nej uhradí poisťovňa, sa pýtaj ešte pred začiatkom liečby.\n\nNosil si strojček aj ty?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #zuby',
  }),
  'doplatky/prevoz-sanitkou': () => ({
    obraz: { typ: 'scena', scena: ['j6-pre-0', 'j6-pre'], nadpis: 'Koľko zaplatíš za prevoz k lekárovi sanitkou?', velkostNadpisu: 80, vy: 1385, veta: 'Desať centov za kilometer.', zaver: 'Niektorí pacienti neplatia nič.', zdroj: 'Zdroj: zákon č. 577/2004 Z. z., § 3' },
    text: 'Keď ti lekár napíše prevoz dopravnou zdravotnou službou, doplácaš 0,10 € za každý kilometer. Cesta dlhá 30 kilometrov teda stojí 3 €.\n\nOslobodení sú napríklad:\n• pacienti v dialyzačnom a transplantačnom programe,\n• pacienti pri onkologickej a kardiochirurgickej liečbe,\n• ľudia s ťažkým zdravotným postihnutím odkázaní na individuálnu prepravu,\n• klienti zariadení sociálnych služieb,\n• pacienti, ktorých prevážajú z nemocnice do nemocnice.\n\nZáchranka na čísle 155 je niečo iné, tá ide pri ohrození života.\n\nPošli to niekomu, kto k lekárovi cestuje ďaleko.\n\nZdroj: zákon č. 577/2004 Z. z., § 3 ods. 19',
    tagy: '#slovensko #doplatkyliekov #zdravie #sanitka #pacient',
  }),
  // Mesto v číslach, 17. až 31. 1. 2027, scény januar-6.py
  'mesto/hranica-alebo-krajske': (D) => ({
    kontrola: D.obci === 2887,
    obraz: { typ: 'scena', scena: ['j6-hran-0', 'j6-hran'], posun: 90, nadpis: 'Máš bližšie do cudziny, či do krajského mesta?', velkostNadpisu: 78, cislo: 1869, velkost: 150, vy: 1385, veta: farby([['bližšie k hranici', '#ff9a4d'], ['ku krajskému mestu', '#7f9dff']]), zaver: 'Hranicu má bližšie takmer 65\u00a0% obcí.', zdroj: 'Zdroj: hranice © OpenStreetMap, výpočet' },
    text: 'Máš to bližšie do cudziny, alebo do krajského mesta?\n\nZ 2 887 obcí má hranicu bližšie až 1 869, teda takmer 65 %. Na mape sú oranžové. Modré majú bližšie krajské mesto.\n\nNajďalej od hranice je Krahule pri Kremnici, asi 72 km.\n\nNapíš svoju obec a tipni si, na ktorej strane je.\n\nZdroj: hranice a poloha obcí © OpenStreetMap, vzdušná vzdialenosť od stredu obce, vlastný výpočet',
    tagy: '#slovensko #mestovcislach #mapa #hranica #obec',
  }),
  'mesto/najmensie-mesto': (D) => {
    const o = (n) => D.obce.find((x) => x.n === n).obyv;
    return {
      kontrola: o('Dudince') === 1377 && o('Modrý Kameň') === 1634 && o('Spišská Stará Ves') === 2131,
      obraz: { typ: 'kviz3d', scena: ['j6-dudi-0', 'j6-dudi'], posun: -125, nadpis: 'Ktoré slovenské mesto je najmenšie?', velkostNadpisu: 84, moznosti: ['Modrý Kameň', 'Spišská Stará Ves', 'Dudince'], spravna: 2, vysvetlenie: 'Dudince majú 1\u00a0377\u00a0obyvateľov, Modrý Kameň 1\u00a0634.', zdroj: 'Zdroj: ŠÚ SR, 31. 12. 2025' },
      text: `Ktoré slovenské mesto je najmenšie?\n\nDudince. Kúpeľné mestečko na juhu má ${cis(o('Dudince'))} obyvateľov. Nasleduje Modrý Kameň (${cis(o('Modrý Kameň'))}) a Spišská Stará Ves (${cis(o('Spišská Stará Ves'))}).\n\nMestom sa obec nestane sama od seba, musí ju zaň vyhlásiť parlament.\n\nVyšiel ti tip?\n\nZdroj: Štatistický úrad SR, 31. 12. 2025`,
      tagy: '#slovensko #mestovcislach #kviz #dudince #mesto',
    };
  },
  'mesto/kde-sa-zosuva-svah': () => {
    const b = body('j6-zosu');
    return {
      obraz: { typ: 'scena', scena: ['j6-zosu-0', 'j6-zosu'], posun: 90, nadpis: 'Kde sa na Slovensku zosúva svah?', velkostNadpisu: 84, body: [['Nová Bystrica<br><b>230</b>', ...popisBodu(b['Nová Bystrica'], [150, -110], '#ffd84d')], ['Oščadnica<br><b>123</b>', ...popisBodu(b['Oščadnica'], [-190, -60], '#ffffff')], ['Zázrivá<br><b>141</b>', ...popisBodu(b['Zázrivá'], [290, -60], '#ffffff')], ['Handlová<br><b>175</b>', ...popisBodu(b['Handlová'], [-200, 250], '#ffffff')], ['Stakčín<br><b>139</b>', ...popisBodu(b['Stakčín'], [-75, -130], '#ffffff')]], vy: 1385, veta: 'Čím červenšie, tým viac zosuvov.', zaver: 'Geológovia ich evidujú 16\u00a0142 v\u00a01\u00a0449\u00a0obciach.', zdroj: 'Zdroj: ŠGÚDŠ, Atlas máp stability svahov' },
      text: 'Kde sa na Slovensku zosúva svah?\n\nGeológovia evidujú 16 142 zosuvov v 1 449 obciach. Najviac ich majú:\n• Nová Bystrica 230\n• Handlová 175\n• Zázrivá 141\n• Stakčín 139\n• Oščadnica 123\n\nVäčšina zosuvov je dnes pokojná. Pred stavbou domu sa však oplatí pozrieť, či niektorý nie je pod pozemkom.\n\nMáte zosuv vo svojej obci?\n\nZdroj: Štátny geologický ústav Dionýza Štúra, Atlas máp stability svahov, vlastný výpočet podľa hraníc obcí',
      tagy: '#slovensko #mestovcislach #mapa #priroda #kysuce',
    };
  },
  'mesto/zilinsky-kraj': (D) => {
    const b = body('j6-zilk');
    return {
      kontrola: D.obce.filter((o) => o.kraj === 'Žilinský kraj').length === 315 && D.obce.filter((o) => o.kraj === 'Žilinský kraj').reduce((a, o) => a + o.obyv, 0) === 684190 && D.mestaKraje.find((k) => k.n === 'Žilinský kraj').p === 19,
      obraz: { typ: 'scena', scena: ['j6-zilk-0', 'j6-zilk'], posun: 60, nadpis: 'Žilinský kraj v\u00a0troch\u00a0číslach', velkostNadpisu: 88, body: [[velke('684 190', 'obyvateľov'), b.u[0], b.u[1] - 75, '#ffd84d'], [velke('315', 'obcí, z toho 19 miest'), b.l[0] + 20, b.l[1] + 60, '#7dffb4'], [velke('−6 244', 'ľudí za 10 rokov'), b.r[0], b.r[1] + 60, '#ff8a9a']], vy: 1395, veta: '', zaver: 'Býva tu každý ôsmy človek na Slovensku.', zdroj: 'Zdroj: ŠÚ SR, 31. 12. 2025' },
      text: 'Žilinský kraj za 15 sekúnd:\n\n• 684 190 obyvateľov, teda asi každý ôsmy človek na Slovensku\n• 315 obcí, z toho 19 miest\n• za desať rokov o 6 244 ľudí menej\n\nČasť rozdielu spravilo sčítanie v roku 2021, ktoré počty obyvateľov spresnilo.\n\nČo ešte by mal o Žilinskom kraji každý vedieť?\n\nZdroj: Štatistický úrad SR, 31. 12. 2025 a 31. 12. 2015',
      tagy: '#slovensko #mestovcislach #zilina #zilinskykraj #obec',
    };
  },
  'mesto/obce-s-vodou': (D) => {
    const b = body('j6-voda'), O = [['Hamuliakovo', '39,5'], ['Kalinkovo', '36,3'], ['Šamorín', '33,6'], ['Zalužice', '27,1']];
    return {
      kontrola: O.every(([n]) => D.obce.some((o) => o.n === n && o.obyv > 1000)),
      obraz: { typ: 'scena', scena: ['j6-voda-0', 'j6-voda'], posun: -30, nadpis: 'Kde voda zaberá aj tretinu obce?', velkostNadpisu: 84, body: O.map(([n, v], i) => [`${n} <b style="font-size:40px">${v} %</b>`, b['d' + i][0], b['d' + i][1] - (i < 2 ? 4 : -22), i ? '#ffffff' : '#ffd84d']), vy: 1378, veta: 'Sto štvorčekov je celá obec, modré sú voda.', zaver: 'Najviac vody má Hamuliakovo pri Dunaji.', zdroj: `Zdroj: ŠÚ SR, ${D.rokUzemia}` },
      text: 'Predstav si obec, kde voda zaberá viac než tretinu územia.\n\nMedzi obcami nad 1 000 obyvateľov majú najviac vody:\n• Hamuliakovo 39,5 %\n• Kalinkovo 36,3 %\n• Šamorín 33,6 %\n• Zalužice 27,1 %\n\nPrvé tri ležia pri Dunaji a vodnom diele Gabčíkovo, Zalužice pri Zemplínskej šírave.\n\nKde máš k vode najbližšie ty?\n\nZdroj: Štatistický úrad SR, druhy pozemkov, 2025',
      tagy: '#slovensko #mestovcislach #voda #dunaj #zemplinskasirava',
    };
  },
  'mesto/uhadni-mince': (D) => {
    const n = D.obce.find((x) => x.n === 'Kremnica').obyv;
    return {
      kontrola: n === 4586,
      obraz: { typ: 'kviz3d', scena: ['j6-krem-0', 'j6-krem'], posun: -135, nadpis: 'Uhádni mesto: mincovňu tu majú od roku\u00a01328', velkostNadpisu: 78, moznosti: ['Banská Štiavnica', 'Kremnica', 'Nová Baňa'], spravna: 1, vysvetlenie: 'Je to Kremnica. Má 4\u00a0586\u00a0obyvateľov a les na 68\u00a0% územia.', zdroj: 'Zdroj: Mincovňa Kremnica; ŠÚ SR, 31. 12. 2025' },
      text: `Uhádni mesto: mincovňu tu majú od roku 1328.\n\nKremnica. Mince sa tu razia aj dnes. Mesto má ${cis(n)} obyvateľov a lesy pokrývajú 68 % jeho územia.\n\nVyšiel ti tip na prvý pokus?\n\nZdroj: Mincovňa Kremnica; Štatistický úrad SR, 2025`,
      tagy: '#slovensko #mestovcislach #kviz #kremnica #mince',
    };
  },
  'mesto/kolko-ludi-sa-pristahovalo': (D) => {
    const b = body('j6-migr'), V = [3950, 3724, 3953, 3646, 4359, 2334, 998, 1393, 2412, 1455];
    return {
      kontrola: D.rokyPohyb.join() === '2016,2017,2018,2019,2020,2021,2022,2023,2024,2025',
      obraz: { typ: 'scena', scena: ['j6-migr-0', 'j6-migr'], posun: 40, nadpis: 'O koľko ľudí viac sa k nám prisťahovalo, než odišlo?', velkostNadpisu: 74, body: D.rokyPohyb.flatMap((r, i) => [[`<b style="font-size:25px;letter-spacing:-.07em;word-spacing:-.3em">${cis(V[i])}</b>`, b['h' + r][0], b['h' + r][1] - 14, i === 4 ? '#ffd84d' : '#ffffff'], [`<span style="position:static;font-size:23px">${r}</span>`, b['r' + r][0], b['r' + r][1] + 50, '#b9c6dd']]), vy: 1385, veta: 'Jeden kufor je 100\u00a0ľudí.', zaver: 'Za desať rokov spolu o 28\u00a0224\u00a0ľudí viac.', zdroj: 'Zdroj: ŠÚ SR, zmena trvalého pobytu' },
      text: 'O koľko ľudí viac sa k nám prisťahovalo, než sa odsťahovalo?\n\nNajviac v roku 2020, o 4 359. V roku 2025 to bolo 1 455. Za desať rokov spolu 28 224 ľudí.\n\nRáta sa len trvalý pobyt. Kto odišiel do zahraničia a pobyt si nezrušil, v číslach chýba.\n\nPrekvapilo ťa to?\n\nZdroj: Štatistický úrad SR, zahraničné sťahovanie 2016 až 2025',
      tagy: '#slovensko #mestovcislach #stahovanie #obyvatelia #statistika',
    };
  },
  'mesto/drevene-kostoly-unesco': () => {
    const b = body('j6-kost'), P = { Tvrdošín: [-50, -145], Leštiny: [-215, -30], Hronsek: [-120, 150], Kežmarok: [0, -165], Hervartov: [-165, 160], Ladomirová: [-55, 260], Bodružal: [-25, -135], 'Ruská Bystrá': [-85, 125] };
    return {
      obraz: { typ: 'scena', scena: ['j6-kost-0', 'j6-kost'], posun: 80, nadpis: 'Kde stojí osem drevených kostolov z UNESCO?', velkostNadpisu: 80, body: Object.entries(P).map(([n, d]) => [n, ...popisBodu(b[d[1] > 0 ? n + '_d' : n], d, '#ffd84d')]), vy: 1385, veta: 'Postavili ich od 16. do 18. storočia.', zaver: 'V zozname UNESCO sú od roku\u00a02008.', zdroj: 'Zdroj: UNESCO, Svetové dedičstvo' },
      text: 'Osem drevených kostolov zo Slovenska je v zozname svetového dedičstva UNESCO. Pribudli v roku 2008.\n\n• rímskokatolícke: Hervartov, Tvrdošín\n• evanjelické: Kežmarok, Leštiny, Hronsek\n• gréckokatolícke: Bodružal, Ladomirová, Ruská Bystrá\n\nPostavili ich od 16. do 18. storočia.\n\nKtorý z nich poznáš?\n\nZdroj: UNESCO, Drevené chrámy v slovenskej časti Karpatského oblúka',
      tagy: '#slovensko #mestovcislach #unesco #drevenekostoly #pamiatky',
    };
  },
  'mesto/jediny-kandidat': () => {
    const b = body('j6-kand');
    return {
      obraz: { typ: 'scena', scena: ['j6-kand-0', 'j6-kand'], posun: 40, nadpis: 'V 1\u00a0007\u00a0obciach bol na starostu jediný kandidát', velkostNadpisu: 80, body: [[velke('49,6 %', 'obcí do 500 ľudí'), b.l[0] - 5, b.l[1] + 25, '#ffd84d'], [velke('5,1 %', 'obcí nad 5 000 ľudí'), b.r[0], b.r[1] + 25, '#7dffb4']], vy: 1395, veta: '', zaver: 'Je to viac než tretina všetkých obcí.', zdroj: 'Zdroj: ŠÚ SR, komunálne voľby 2026' },
      text: 'V 1 007 obciach a mestách mal vo voľbách 24. októbra 2026 post starostu či primátora jediného kandidáta. Je to viac než tretina.\n\nZáleží na veľkosti:\n• do 500 obyvateľov: takmer každá druhá obec (49,6 %)\n• nad 5 000 obyvateľov: 7 zo 137 (5,1 %)\n\nKoľko kandidátov bolo u vás?\n\nZdroj: Štatistický úrad SR, výsledky volieb do orgánov samosprávy obcí 2026, 2 881 obcí',
      tagy: '#slovensko #mestovcislach #volby #starosta #obec',
    };
  },
  'mesto/susedia-vysokych-tatier': () => ({
    obraz: { typ: 'kviz3d', scena: ['j6-sus-0', 'j6-sus'], posun: -190, nadpis: 'S koľkými obcami susedia Vysoké Tatry?', velkostNadpisu: 82, moznosti: ['S deviatimi', 'S osemnástimi', 'S dvadsiatimi siedmimi'], spravna: 2, vysvetlenie: 'Je ich 27. Košice majú susedov 26, Bratislava 10.', zdroj: 'Zdroj: hranice obcí © OpenStreetMap' },
    text: 'S koľkými obcami susedí mesto Vysoké Tatry?\n\nS dvadsiatimi siedmimi, viac než hociktoré iné na Slovensku. Košice majú susedov 26 a Bratislava 10. Rátame len slovenské obce.\n\nMesto je totiž natiahnuté popod celé pohorie a má 360 km².\n\nKoľko susedov má tvoja obec?\n\nZdroj: hranice obcí © OpenStreetMap, vlastný výpočet; rozloha ŠÚ SR',
    tagy: '#slovensko #mestovcislach #kviz #vysoketatry #tatry',
  }),
  'mesto/presovsky-kraj': (D) => {
    const b = body('j6-pres'), K = D.obce.filter((o) => o.kraj === 'Prešovský kraj');
    return {
      kontrola: K.length === 664 && K.reduce((a, o) => a + o.obyv, 0) === 810075,
      obraz: { typ: 'scena', scena: ['j6-pres-0', 'j6-pres'], posun: 38, nadpis: 'Prešovský kraj v\u00a0troch\u00a0číslach', velkostNadpisu: 88, body: [[velke('810 075', 'obyvateľov'), b.u[0], b.u[1] - 65, '#ffd84d'], [velke('664', 'obcí'), b.l[0], b.l[1] - 5, '#7dffb4'], [velke('146 555', 'detí do 15 rokov'), b.deti[0], b.deti[1] + 60, '#8fd0ff']], vy: 1395, veta: '', zaver: 'Všetko tri je najviac zo všetkých krajov.', zdroj: 'Zdroj: ŠÚ SR, 31. 12. 2025' },
      text: 'Prešovský kraj za 15 sekúnd:\n\n• 810 075 obyvateľov\n• 664 obcí\n• 146 555 detí do 15 rokov, teda 18,1 % ľudí\n\nVo všetkých troch číslach je prvý medzi krajmi.\n\nČo ešte by mal o Prešovskom kraji každý vedieť?\n\nZdroj: Štatistický úrad SR, 31. 12. 2025',
      tagy: '#slovensko #mestovcislach #presov #presovskykraj #deti',
    };
  },
  'mesto/vyrobene-u-nas': () => {
    const b = body('j6-vyro'), O = ['Modranská<br>majolika', 'Piešťanské<br>bahno', 'Zázrivský<br>korbáčik', 'Trstenská<br>keramika', 'Detvianska<br>výšivka', 'Kyjatické<br>hračky', 'Bardejovský<br>med', 'Tkanina<br>z Kostolian'];
    return {
      obraz: { typ: 'scena', scena: ['j6-vyro-0', 'j6-vyro'], posun: 70, nadpis: 'Ktoré výrobky majú chránené meno?', velkostNadpisu: 84, body: O.map((t, i) => [t, Math.min(915, Math.max(150, b['d' + i][0])), b['d' + i][1] + (i < 4 ? -320 : 25), ['#ffd84d', '#ffffff', '#7dffb4', '#ffffff'][i % 4]]), vy: 1395, veta: '', zaver: 'Chráni ich slovenský alebo európsky register.', zdroj: 'Zdroj: ÚPV SR; register EÚ eAmbrosia' },
      text: 'Tieto výrobky majú v mene miesto, odkiaľ pochádzajú, a to meno je chránené:\n\n• Modranská majolika\n• Piešťanské bahno\n• Zázrivský korbáčik\n• Trstenská keramika\n• Detvianska výšivka\n• Kyjatické hračky\n• Bardejovský med\n• Tkanina z Kostolian nad Hornádom\n\nNie je to celý zoznam. Ktorý výrobok by sme mali doplniť od vás?\n\nZdroj: Úrad priemyselného vlastníctva SR; register zemepisných označení EÚ',
      tagy: '#slovensko #mestovcislach #remesla #tradicie #vyrobeneNaSlovensku',
    };
  },
  'mesto/starosta-o-jeden-hlas': () => {
    const b = body('j6-hlas');
    return {
      obraz: { typ: 'scena', scena: ['j6-hlas-0', 'j6-hlas'], posun: 40, nadpis: 'Keď na starostovi rozhodne jediný hlas', velkostNadpisu: 82, body: [[velke('145', 'hlasov'), b.a[0], b.a[1] + 55, '#ffd84d'], [velke('144', 'hlasov'), b.b[0], b.b[1] + 55, '#8fd0ff']], vy: 1395, veta: '', zaver: 'Jeden hlas rozhodol v\u00a018\u00a0obciach.', zdroj: 'Zdroj: ŠÚ SR, komunálne voľby 2026; na obrázku Šumiac' },
      text: 'Má tvoj hlas váhu? Vo voľbách 24. októbra 2026 rozhodol o starostovi jediný hlas v 18 obciach.\n\nNapríklad:\n• Šumiac 145 : 144\n• Veľké Kapušany 1 315 : 1 314\n• Jalová 19 : 18\n\nV ďalších šiestich obciach skončili prví dvaja úplne rovnako.\n\nPoznáš podobný príbeh aj zo svojho okolia?\n\nZdroj: Štatistický úrad SR, výsledky volieb do orgánov samosprávy obcí 2026, vlastný výpočet',
      tagy: '#slovensko #mestovcislach #volby #starosta #hlasovanie',
    };
  },
  'mesto/radon-pod-nohami': () => {
    const b = body('j6-rado');
    return {
      obraz: { typ: 'scena', scena: ['j6-rado-0', 'j6-rado'], posun: 80, nadpis: 'Kde je pod nohami najviac radónu?', velkostNadpisu: 84, body: [['Marianka', ...popisBodu(b.Marianka, [150, -150], '#ff9aa6')], ['Dobšiná', ...popisBodu(b['Dobšiná'], [-60, 240], '#ff9aa6')], ['Spišská Nová Ves', ...popisBodu(b['Spišská Nová Ves'], [-40, -190], '#ff9aa6')], ['Viničky', ...popisBodu(b['Viničky'], [-40, 190], '#ff9aa6')]], vy: 1385, veta: farby([['vysoké', '#ff7a86'], ['stredné', '#ffb04d'], ['nízke riziko', '#5fd0b0']]), zaver: 'Vysoké riziko prevažuje v\u00a04\u00a0obciach.', zdroj: 'Zdroj: ŠGÚDŠ, mapa radónového rizika' },
      text: 'Radón je plyn z hornín, ktorý nevidno ani necítiť. Do domu sa dostáva z podložia.\n\nPodľa geologickej mapy prevažuje:\n• vysoké riziko v 4 obciach: Marianka, Dobšiná, Spišská Nová Ves a Viničky\n• stredné v 1 808 obciach\n• nízke v 1 073 obciach\n\nMapa ukazuje podložie, nie konkrétny dom. Ten povie až meranie.\n\nMáte doma radón zmeraný?\n\nZdroj: Štátny geologický ústav Dionýza Štúra, mapa radónového rizika, prevládajúca kategória na území obce',
      tagy: '#slovensko #mestovcislach #mapa #radon #byvanie',
    };
  },
  'mesto/uhadni-pralesy': (D) => {
    const n = D.obce.find((x) => x.n === 'Snina').obyv;
    return {
      kontrola: n === 17612,
      obraz: { typ: 'kviz3d', scena: ['j6-snin-0', 'j6-snin'], posun: -200, nadpis: 'Uhádni mesto: najbližšie k pralesom Polonín', velkostNadpisu: 78, moznosti: ['Medzilaborce', 'Snina', 'Stropkov'], spravna: 1, vysvetlenie: 'Je to Snina. Má 17\u00a0612\u00a0ľudí a les na 61\u00a0% územia.', zdroj: 'Zdroj: ŠÚ SR, 2025' },
      text: `Uhádni mesto: má najbližšie k pralesom Polonín.\n\nSnina. Bukové pralesy v Národnom parku Poloniny patria do svetového dedičstva UNESCO. Samotné mesto má ${cis(n)} obyvateľov a lesy pokrývajú 61 % jeho územia.\n\nPoznáš Poloniny?\n\nZdroj: Štatistický úrad SR, 2025; UNESCO`,
      tagy: '#slovensko #mestovcislach #kviz #snina #poloniny',
    };
  },
  'mesto/most-na-jednom-pylone': () => {
    const b = body('j6-most');
    return {
      obraz: { typ: 'scena', scena: ['j6-most-0', 'j6-most'], posun: 40, nadpis: 'Most, ktorý drží na jedinom pylóne', velkostNadpisu: 84, body: [['pylón<br><b style="font-size:44px">84,6 m</b>', ...popisBodu(b.pylon, [210, -60], '#ffd84d')], ['dĺžka<br><b style="font-size:44px">430,8 m</b>', b.dlzka[0], b.dlzka[1] - 60, '#ffffff'], ['v Dunaji <b style="font-size:44px">0</b> pilierov', b.dunaj[0], b.dunaj[1] + 60, '#8fd0ff']], vy: 1395, veta: '', zaver: 'Otvorili ho 26. augusta 1972, váži 7\u00a0537\u00a0ton.', zdroj: 'Zdroj: TASR' },
      text: 'Most SNP v Bratislave drží na jedinom pylóne a v Dunaji nemá ani jeden pilier.\n\n• otvorený 26. augusta 1972\n• dĺžka 430,8 metra\n• hmotnosť ocele 7 537 ton\n• pylón vysoký 84,6 metra\n\nV jednej nohe pylónu je výťah, v druhej schodisko so 430 schodmi.\n\nVyhliadka hore, alebo pohľad z nábrežia?\n\nZdroj: TASR',
      tagy: '#slovensko #mestovcislach #bratislava #mostsnp #dunaj',
    };
  },
  'mesto/trnavsky-kraj': (D) => {
    const b = body('j6-trna'), K = D.obce.filter((o) => o.kraj === 'Trnavský kraj');
    return {
      kontrola: K.length === 251 && K.reduce((a, o) => a + o.obyv, 0) === 565462,
      obraz: { typ: 'scena', scena: ['j6-trna-0', 'j6-trna'], posun: 60, nadpis: 'Trnavský kraj v\u00a0troch\u00a0číslach', velkostNadpisu: 88, body: [[velke('565 462', 'obyvateľov'), b.u[0], b.u[1] - 65, '#ffd84d'], [velke('251', 'obcí'), b.l[0] - 60, b.l[1] + 60, '#8fd0ff'], [velke('+5 765', 'ľudí za 10 rokov'), b.r[0] + 20, b.r[1] + 60, '#7dffb4']], vy: 1395, veta: '', zaver: 'Okrem neho za 10 rokov narástol len Bratislavský.', zdroj: 'Zdroj: ŠÚ SR, 31. 12. 2025' },
      text: 'Trnavský kraj za 15 sekúnd:\n\n• 565 462 obyvateľov\n• 251 obcí\n• za desať rokov o 5 765 ľudí viac\n\nOkrem neho za ten čas narástol už len Bratislavský kraj. Časť zmien spravilo sčítanie v roku 2021, ktoré počty spresnilo.\n\nČo ešte by mal o Trnavskom kraji každý vedieť?\n\nZdroj: Štatistický úrad SR, 31. 12. 2025 a 31. 12. 2015',
      tagy: '#slovensko #mestovcislach #trnava #trnavskykraj #obec',
    };
  },
  'mesto/najsevernejsia-obec': (D) => {
    const s = D.obce.filter((o) => o.p).sort((a, b) => b.p[0] - a.p[0]);
    return {
      kontrola: s[0].n === 'Oravská Polhora' && s.at(-1).n === 'Patince',
      obraz: { typ: 'kviz3d', scena: ['j6-sev-0', 'j6-sev'], posun: -160, nadpis: 'Ktorá obec je na Slovensku najsevernejšie?', velkostNadpisu: 80, moznosti: ['Skalité', 'Oravská Polhora', 'Ždiar'], spravna: 1, vysvetlenie: 'Na opačnom konci, najjužnejšie, sú Patince.', zdroj: 'Zdroj: poloha obcí © OpenStreetMap' },
      text: 'Ktorá obec je na Slovensku najsevernejšie?\n\nOravská Polhora pod Babou horou. Najjužnejšie sú Patince pri Dunaji, najzápadnejšie Záhorská Ves a najvýchodnejšie Nová Sedlica.\n\nKtorú z týchto štyroch poznáš?\n\nZdroj: poloha obcí © OpenStreetMap',
      tagy: '#slovensko #mestovcislach #kviz #orava #oravskapolhora',
    };
  },
  'mesto/skoly-do-20-ziakov': (D) => {
    const b = body('j6-skol');
    return {
      kontrola: D.skoly.obci === 1385,
      obraz: { typ: 'scena', scena: ['j6-skol-0', 'j6-skol'], posun: 95, nadpis: 'Celá škola sa zmestí do jednej triedy', velkostNadpisu: 82, body: [[velke('102 obcí', ''), b.trieda[0], b.trieda[1] - 75, '#ffd84d']], vy: 1385, veta: 'má v základnej škole najviac 20\u00a0žiakov.', zaver: 'Vyšná Sitnica má v škole len päť žiakov.', zdroj: 'Zdroj: MŠVVaM SR, mapa škôl, 6. 11. 2026' },
      text: 'Celá škola sa zmestí do jednej triedy. V 102 obciach má základná škola najviac 20 žiakov.\n\nNajmenej ich má Vyšná Sitnica (5) a Oľšov (6). Základnú školu má spolu 1 385 obcí.\n\nKoľko vás bolo v triede?\n\nZdroj: Ministerstvo školstva SR, Digitálna mapa škôl, 6. 11. 2026, súčet za obec',
      tagy: '#slovensko #mestovcislach #skola #ziaci #obec',
    };
  },
  'mesto/uhadni-bazilika': (D) => {
    const n = D.obce.find((x) => x.n === 'Štúrovo').obyv;
    return {
      kontrola: n === 9221,
      obraz: { typ: 'kviz3d', scena: ['j6-stur-0', 'j6-stur'], posun: -105, nadpis: 'Uhádni mesto: z nábrežia vidno baziliku', velkostNadpisu: 80, moznosti: ['Komárno', 'Štúrovo', 'Šamorín'], spravna: 1, vysvetlenie: 'Je to Štúrovo. Na druhom brehu Dunaja leží Ostrihom.', zdroj: 'Zdroj: ŠÚ SR, 31. 12. 2025' },
      text: `Uhádni mesto: z nábrežia vidno baziliku v susednom štáte.\n\nŠtúrovo. Na druhom brehu Dunaja leží maďarský Ostrihom, spája ich Most Márie Valérie. Štúrovo má ${cis(n)} obyvateľov a voda zaberá 16 % jeho územia.\n\nKtorý breh máš radšej?\n\nZdroj: Štatistický úrad SR, 2025`,
      tagy: '#slovensko #mestovcislach #kviz #sturovo #dunaj',
    };
  },
  'mesto/chranene-stromy': () => ({
    obraz: { typ: 'kviz3d', scena: ['j6-stro-0', 'j6-stro'], posun: -190, nadpis: 'Ktorá obec má najviac chránených stromov?', velkostNadpisu: 80, moznosti: ['Banská Bystrica', 'Komárno', 'Ľubochňa'], spravna: 2, vysvetlenie: 'Má ich 111, Banská Bystrica 83 a Komárno 67.', zdroj: 'Zdroj: ŠOP SR, 6. 11. 2026' },
    text: 'Ktorá obec má najviac chránených stromov?\n\nĽubochňa v okrese Ružomberok, je ich tam 111. Predbehla aj krajské mestá:\n• Ľubochňa 111\n• Banská Bystrica 83\n• Komárno 67\n• Revúca 40\n• Košice 37\n\nPoznáš chránený strom vo svojom okolí?\n\nZdroj: Štátna ochrana prírody SR, chránené stromy, 6. 11. 2026',
    tagy: '#slovensko #mestovcislach #kviz #stromy #priroda',
  }),
  'mesto/kolko-sme-zastavali': () => ({
    obraz: { typ: 'scena', scena: ['j6-zast-0', 'j6-zast'], posun: 40, nadpis: 'Koľko Slovenska zastaviame za jeden deň?', velkostNadpisu: 82, vy: 1370, veta: 'Priemerne plochu troch futbalových ihrísk.', zaver: 'Za desať rokov pribudlo 7\u00a0772\u00a0hektárov.', zdroj: 'Zdroj: ŠÚ SR, 2015 až 2025' },
    text: 'Koľko Slovenska zastaviame za jeden deň?\n\nPriemerne 2,1 hektára, teda asi tri futbalové ihriská. Za desať rokov pribudlo 7 772 hektárov zastavaných plôch a nádvorí.\n\nNajviac pribudlo:\n• Bratislava 411 ha\n• Nitra 171 ha\n• Prešov 131 ha\n• Senec 124 ha\n\nKde je tá zmena najviac vidieť u vás?\n\nZdroj: Štatistický úrad SR, druhy pozemkov 2015 až 2025, vlastný výpočet. Do zastavaných plôch patria aj dvory a cesty.',
    tagy: '#slovensko #mestovcislach #vystavba #priroda #obec',
  }),
  'mesto/kam-tecie-poprad': () => ({
    obraz: { typ: 'kviz3d', scena: ['j6-popr-0', 'j6-popr'], posun: -110, nadpis: 'Do ktorého mora tečie rieka Poprad?', velkostNadpisu: 84, moznosti: ['Do Čierneho', 'Do Baltského', 'Do Severného'], spravna: 1, vysvetlenie: 'Cez Dunajec a Vislu. Ostatné veľké rieky tečú do Čierneho.', zdroj: 'Zdroj: MŽP SR; rieky © OpenStreetMap' },
    text: 'Do ktorého mora tečie rieka Poprad?\n\nDo Baltského. Poprad sa v Poľsku vlieva do Dunajca a ten do Visly. Aj časť dažďa z Tatier tak skončí pri Gdansku.\n\nVäčšina Slovenska, asi 96 % územia, patrí k Dunaju a k Čiernemu moru.\n\nVyšiel ti tip?\n\nZdroj: Ministerstvo životného prostredia SR, Plán manažmentu povodia Visly; rieky © OpenStreetMap',
    tagy: '#slovensko #mestovcislach #kviz #poprad #rieka',
  }),
  // Koniec videí 17. až 31. 1. 2027
  'mesto/najvacsia-zakladna-skola': (D) => ({
    kontrola: D.obce.length === 2887,
    obraz: { typ: 'kviz3d', scena: ['f1-stup-0', 'f1-stup'], posun: -120, nadpis: "Kde je najväčšia základná škola?", velkostNadpisu: 80, moznosti: ["V Košiciach", "V Stupave", "V Senci"], spravna: 1, vysvetlenie: "Chodí do nej 1 463 žiakov.", zdroj: "Zdroj: MŠVVaM SR, mapa škôl, 6. 11. 2026" },
    text: "Kde je najväčšia základná škola na Slovensku?\n\nV Stupave. Má 1 463 žiakov, teda viac, než koľko ľudí žije v prostrednej slovenskej obci.\n\nPre porovnanie:\n• Bernolákovo 1 163\n• Myjava 1 118\n• Senec 1 022\n\nKoľko žiakov má vaša škola?\n\nZdroj: Ministerstvo školstva SR, Digitálna mapa škôl, 6. 11. 2026",
    tagy: "#slovensko #mestovcislach #kviz #skola #stupava",
  }),
  'mesto/uhadni-kalvaria': (D) => ({
    kontrola: D.obce.some((o) => o.n === 'Banská Štiavnica' && o.obyv === 9208),
    obraz: { typ: 'kviz3d', scena: ['f1-bsti-0', 'f1-bsti'], posun: -115, nadpis: "Uhádni mesto: Kalvária a dva zámky", velkostNadpisu: 80, moznosti: ["Kremnica", "Levoča", "Banská Štiavnica"], spravna: 2, vysvetlenie: "Od roku 1993 je v zozname UNESCO.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025" },
    text: "Uhádni mesto: nad domami stojí Kalvária a v meste sú dva zámky, Starý a Nový.\n\nBanská Štiavnica. Historické mesto s technickými pamiatkami v okolí je od roku 1993 v zozname svetového dedičstva UNESCO. Dnes má 9 208 obyvateľov.\n\nTipovali ste správne?\n\nZdroj: Štatistický úrad SR, 31. 12. 2025; Pamiatkový úrad SR",
    tagy: "#slovensko #mestovcislach #kviz #banskastiavnica #unesco",
  }),
  'mesto/kto-ma-viac-poslancov': (D) => ({
    kontrola: D.obce.length === 2887,
    obraz: { typ: 'kviz3d', scena: ['f1-posl-0', 'f1-posl'], posun: -150, nadpis: "Kde majú viac mestských poslancov?", velkostNadpisu: 80, moznosti: ["V Bratislave", "V Košiciach", "Rovnako"], spravna: 1, vysvetlenie: "Košice ich majú 51, Bratislava 45.", zdroj: "Zdroj: ŠÚ SR, voľby 2026" },
    text: "Kde majú viac mestských poslancov, v Bratislave či v Košiciach?\n\nV Košiciach. Mestské zastupiteľstvo tam má 51 poslancov, v Bratislave 45, hoci má viac než dvakrát toľko obyvateľov.\n\nPočet poslancov určuje zastupiteľstvo pred voľbami, v rozpätí podľa zákona. Miestni poslanci mestských častí tu nie sú zarátaní.\n\nČakali ste to?\n\nZdroj: Štatistický úrad SR, voľby do orgánov samosprávy obcí 2026",
    tagy: "#slovensko #mestovcislach #kviz #kosice #bratislava",
  }),
  'mesto/nitriansky-kraj': (D) => {
    const b = body('f1-nitr');
    return {
      kontrola: D.obce.filter((o) => o.kraj === 'Nitriansky kraj').length === 354 && D.obce.filter((o) => o.kraj === 'Nitriansky kraj').reduce((a, o) => a + o.obyv, 0) === 661995,
      obraz: { typ: 'scena', scena: ['f1-nitr-0', 'f1-nitr'], posun: 60, nadpis: "Nitriansky kraj v troch číslach", velkostNadpisu: 88, body: [[velke('661 995', 'obyvateľov'), b.u[0], b.u[1] - 65, '#ffd84d'], [velke('354', 'obcí, z toho 16 miest'), b.l[0] + 20, b.l[1] + 60, '#7dffb4'], [velke('−20 532', 'ľudí za 10 rokov'), b.r[0] - 10, b.r[1] + 60, '#ff8a9a']], vy: 1395, veta: "", zaver: "Mestom je tu len každá 22. obec.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025" },
      text: "Nitriansky kraj za 15 sekúnd:\n\n• 661 995 obyvateľov\n• 354 obcí, z toho 16 miest\n• za desať rokov o 20 532 ľudí menej\n\nČasť rozdielu spravilo sčítanie v roku 2021, ktoré počty obyvateľov spresnilo.\n\nČo ešte by mal o Nitrianskom kraji každý vedieť?\n\nZdroj: Štatistický úrad SR, 31. 12. 2025 a 31. 12. 2015",
      tagy: "#slovensko #mestovcislach #nitra #nitrianskykraj #obec",
    };
  },
  'mesto/kde-su-nabijacky': (D) => {
    const b = body('f1-nabi');
    return {
      kontrola: D.obce.length === 2887,
      obraz: { typ: 'scena', scena: ['f1-nabi-0', 'f1-nabi'], posun: 60, nadpis: "Kde nabijú elektromobil?", velkostNadpisu: 84, body: [[velke('185', 'Bratislava'), b.Bratislava[0] + 170, b.Bratislava[1] + 150, '#7dffb4'], [velke('94', 'Košice'), b['Košice'][0], b['Košice'][1] + 140, '#ffd84d'], [velke('32', 'Prešov'), b['Prešov'][0], b['Prešov'][1] - 190, '#ffffff'], [velke('28', 'Žilina'), b['Žilina'][0] - 10, b['Žilina'][1] - 190, '#ffffff'], [velke('25', 'Ružomberok'), b['Ružomberok'][0] + 20, b['Ružomberok'][1] + 170, '#8fd0ff']], vy: 1385, veta: "Stanice sú v 316 obciach.", zaver: "Aspoň jednu má asi každá deviata obec.", zdroj: "Zdroj: © OpenStreetMap, 29. 12. 2026" },
      text: "Kde na Slovensku nabijete elektromobil?\n\nV mape OpenStreetMap je 1 171 nabíjacích staníc v 316 obciach. Najviac ich majú:\n• Bratislava 185\n• Košice 94\n• Prešov 32\n• Žilina 28\n• Ružomberok 25\n\nMapu dopĺňajú dobrovoľníci, niektorá stanica v nej preto môže chýbať.\n\nMáte nabíjačku aj vo vašej obci?\n\nZdroj: © OpenStreetMap, 29. 12. 2026, vlastný výpočet",
      tagy: "#slovensko #mestovcislach #elektromobil #nabijacka #doprava",
    };
  },
  'mesto/farby-v-nazvoch': (D) => ({
    kontrola: D.obce.length === 2887,
    obraz: { typ: 'kviz3d', scena: ['f1-farb-0', 'f1-farb'], posun: -195, nadpis: "Aká farba je v názvoch obcí najčastejšia?", velkostNadpisu: 78, moznosti: ["Zlatá", "Červená", "Čierna"], spravna: 2, vysvetlenie: "V 16 názvoch, zlatá len v piatich.", zdroj: "Zdroj: ŠÚ SR, zoznam obcí" },
    text: "Aká farba je v názvoch slovenských obcí najčastejšia?\n\nČierna, ako samostatné slovo je v 16 názvoch. Napríklad Čierny Balog, Čierna Voda alebo Čierne Kľačany.\n\n• čierna 16\n• zlatá 5\n• červená 4\n• modrá 3\n• biela 2\n\nAkú farbu by mala v názve vaša obec?\n\nZdroj: Štatistický úrad SR, zoznam obcí, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #obec #nazvy",
  }),
  'mesto/mesto-restauracii': (D) => ({
    kontrola: D.obce.some((o) => o.n === 'Bojnice' && o.obyv === 5049),
    obraz: { typ: 'kviz3d', scena: ['f1-rest-0', 'f1-rest'], posun: -120, nadpis: "Kde majú na počet ľudí najviac reštaurácií?", velkostNadpisu: 78, moznosti: ["Banská Štiavnica", "Bojnice", "Štúrovo"], spravna: 1, vysvetlenie: "Na 1 000 ľudí ich majú desať.", zdroj: "Zdroj: © OpenStreetMap, 29. 12. 2026; ŠÚ SR" },
    text: "Ktoré mesto má na počet ľudí najviac reštaurácií a kaviarní?\n\nBojnice. Na 5 049 obyvateľov ich tam pripadá 51, teda desať na tisíc ľudí. Porovnali sme mestá nad 5 000 obyvateľov:\n• Bojnice 10,1\n• Banská Štiavnica 8,7\n• Štúrovo 6,8\n\nVšetky tri žijú aj z návštevníkov.\n\nKam chodíte na kávu vy?\n\nZdroj: © OpenStreetMap, 29. 12. 2026; Štatistický úrad SR, 31. 12. 2025, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #bojnice #kaviaren",
  }),
  'mesto/kosicky-kraj': (D) => {
    const b = body('f1-kosi');
    return {
      kontrola: D.obce.filter((o) => o.kraj === 'Košický kraj').length === 440 && D.obce.filter((o) => o.kraj === 'Košický kraj').reduce((a, o) => a + o.obyv, 0) === 777933,
      obraz: { typ: 'scena', scena: ['f1-kosi-0', 'f1-kosi'], posun: 60, nadpis: "Košický kraj v štyroch číslach", velkostNadpisu: 86, body: [[velke('777 933', 'obyvateľov'), b.u[0], b.u[1] - 65, '#ffd84d'], [velke('440', 'obcí, 17 miest'), b.l[0] + 10, b.l[1] + 45, '#7dffb4'], [velke('7 517', 'narodených'), b.deti[0], b.deti[1] + 40, '#8fd0ff'], [velke('7 537', 'zomrelých'), b.r[0] + 10, b.r[1] + 45, '#e3e9f5']], vy: 1395, veta: "", zaver: "Pribudlo tu skoro toľko ľudí, koľko ubudlo.", zdroj: "Zdroj: ŠÚ SR, 2025" },
      text: "Košický kraj za 15 sekúnd:\n\n• 777 933 obyvateľov\n• 440 obcí, z toho 17 miest\n• 7 517 narodených a 7 537 zomrelých v roku 2025\n\nRozdiel medzi narodenými a zomrelými bol len 20 ľudí, najmenej zo všetkých krajov.\n\nČo ešte by mal o Košickom kraji každý vedieť?\n\nZdroj: Štatistický úrad SR, 2025",
      tagy: "#slovensko #mestovcislach #kosice #kosickykraj #obec",
    };
  },
  'mesto/uhadni-pevnost': (D) => ({
    kontrola: D.obce.some((o) => o.n === 'Komárno' && o.obyv === 31560),
    obraz: { typ: 'kviz3d', scena: ['f1-koma-0', 'f1-koma'], posun: -120, nadpis: "Uhádni mesto: pevnosť na sútoku dvoch riek", velkostNadpisu: 78, moznosti: ["Komárno", "Trenčín", "Hlohovec"], spravna: 0, vysvetlenie: "Váh sa tu vlieva do Dunaja.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025" },
    text: "Uhádni mesto: pevnosť stojí na sútoku dvoch riek.\n\nKomárno. Váh sa tu vlieva do Dunaja. Starú pevnosť začali stavať v polovici 16. storočia, neskôr k nej pribudla Nová. Mesto má 31 560 obyvateľov.\n\nVyšiel ti tip na prvý pokus?\n\nZdroj: portál Slovensko; Štatistický úrad SR, 31. 12. 2025",
    tagy: "#slovensko #mestovcislach #kviz #komarno #dunaj",
  }),
  'mesto/najvacsie-domacnosti': (D) => {
    const b = body('f1-rodi');
    return {
      kontrola: D.obce.length === 2887,
      obraz: { typ: 'scena', scena: ['f1-rodi-0', 'f1-rodi'], posun: 120, nadpis: "Kde žije pod jednou strechou najviac ľudí?", velkostNadpisu: 80, body: [[velke('2,99', 'okres Námestovo'), b['Námestovo'][0], b['Námestovo'][1] - 155, '#ffd84d'], [velke('2,76', 'okres Sabinov'), b.Sabinov[0] + 20, b.Sabinov[1] + 170, '#ffb24d'], [velke('1,83', 'Bratislava'), b.Bratislava[0] + 210, b.Bratislava[1] + 130, '#8fd0ff']], vy: 1385, veta: "Toľko ľudí má priemerná domácnosť.", zaver: "Priemer Slovenska je 2,21.", zdroj: "Zdroj: ŠÚ SR, sčítanie 2021" },
      text: "Kde žije v jednej domácnosti najviac ľudí?\n\nV okrese Námestovo, priemerne 2,99. V Bratislave je to 1,83 a priemer Slovenska je 2,21.\n\nNajväčšie domácnosti podľa okresov:\n• Námestovo 2,99\n• Sabinov 2,76\n• Kežmarok 2,75\n\nKoľko vás je doma?\n\nZdroj: Štatistický úrad SR, sčítanie obyvateľov, domov a bytov 2021, vlastný výpočet",
      tagy: "#slovensko #mestovcislach #rodina #orava #domacnost",
    };
  },
  'mesto/kde-hraju-divadlo': (D) => {
    return {
      kontrola: D.obce.length === 2887,
      obraz: { typ: 'scena', scena: ['f1-diva-0', 'f1-diva'], posun: 45, nadpis: "Kde majú najviac divadelných scén?", velkostNadpisu: 84, body: [...[['51', 'Bratislava', 540, 1130, '#ffd84d'], ['12', 'Banská Bystrica', 235, 1290, '#8fd0ff'], ['10', 'Košice', 845, 1290, '#7dffb4']].map(([v, n, x, y, f]) => [velke(v, n), x, y, f])], vy: 1395, veta: "", zaver: "Spolu ich je 115 v 18 obciach.", zdroj: "Zdroj: ŠÚ SR, 2025" },
      text: "Kde majú najviac divadelných scén?\n\n• Bratislava 51\n• Banská Bystrica 12\n• Košice 10\n• Nitra 9\n• Prešov 7\n\nSpolu ich je na Slovensku 115 a nájdete ich v 18 obciach. Jedno divadlo môže mať viac scén.\n\nNa akom predstavení ste sa najviac zasmiali?\n\nZdroj: Štatistický úrad SR, kultúra 2025",
      tagy: "#slovensko #mestovcislach #divadlo #kultura #bratislava",
    };
  },
  'mesto/uhadni-mlyn': (D) => ({
    kontrola: D.obce.some((o) => o.n === 'Holíč' && o.obyv === 10735),
    obraz: { typ: 'kvizFilm', film: { dir: `${process.env.GRAFIKA ?? '/tmp/grafika'}/film-holi`, n: 390 }, hak: 'Uhádneš mesto?', nadpis: 'Má zámok aj veterný mlyn. Ktoré je to?', moznosti: ['Skalica', 'Holíč', 'Galanta'], odpoved: 'Holíč!', vysvetlenie: 'Mlyn je z konca 19. storočia.', zdroj: 'Zdroj: TASR; ŠÚ SR, 31. 12. 2025' },
    text: "Uhádni mesto: má zámok aj veterný mlyn.\n\nHolíč. Mlyn holandského typu je jediný historický veterný mlyn, ktorý sa na Slovensku zachoval na pôvodnom mieste. Mesto má 10 735 obyvateľov.\n\nVyšiel ti tip na prvý pokus?\n\nZdroj: TASR; Štatistický úrad SR, 31. 12. 2025",
    tagy: "#slovensko #mestovcislach #kviz #holic #zahorie",
  }),
  'mesto/obce-s-bankomatom': (D) => {
    return {
      kontrola: D.obce.length === 2887,
      obraz: { typ: 'scena', scena: ['f1-bank-0', 'f1-bank'], posun: 90, nadpis: "V koľkých obciach si vyberiete peniaze z bankomatu?", velkostNadpisu: 74, body: [...[[velke('276', 'obcí z 2 887'), 250, 800, '#ffd84d']]], vy: 1385, veta: "Bankomat má asi každá desiata obec.", zaver: "Ako ďaleko to máte vy?", zdroj: "Zdroj: © OpenStreetMap, 29. 12. 2026" },
      text: "V koľkých slovenských obciach si vyberiete peniaze z bankomatu?\n\nPodľa mapy OpenStreetMap v 276 z 2 887, teda asi v každej desiatej. Spolu je v nej 2 131 bankomatov.\n\nMapu dopĺňajú dobrovoľníci, niektorý bankomat v nej preto môže chýbať.\n\nAko ďaleko to máte k najbližšiemu?\n\nZdroj: © OpenStreetMap, 29. 12. 2026, vlastný výpočet",
      tagy: "#slovensko #mestovcislach #bankomat #obec #sluzby",
    };
  },
  'mesto/meno-starostu': (D) => ({
    kontrola: D.obce.length === 2887,
    obraz: { typ: 'kviz3d', scena: ['f1-star-0', 'f1-star'], posun: -185, nadpis: "Ako sa najčastejšie volá starosta?", velkostNadpisu: 82, moznosti: ["Ján", "Jozef", "Peter"], spravna: 2, vysvetlenie: "Petrov je 176, Jánov 144.", zdroj: "Zdroj: ŠÚ SR, voľby 2026" },
    text: "Ako sa najčastejšie volá starosta alebo primátor?\n\nPeter. Vo voľbách v roku 2026 ich bolo zvolených 176.\n\n• Peter 176\n• Ján 144\n• Jozef 123\n• Martin 88\n• Michal 70\n\nAko sa volá ten váš?\n\nZdroj: Štatistický úrad SR, voľby do orgánov samosprávy obcí 2026, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #starosta #mena",
  }),
  'mesto/kde-je-najviac-zivnostnikov': (D) => ({
    kontrola: D.obce.length === 2887,
    obraz: { typ: 'kviz3d', scena: ['f1-zivn-0', 'f1-zivn'], posun: -150, nadpis: "V ktorom okrese je na počet ľudí najviac živnostníkov?", velkostNadpisu: 72, moznosti: ["Bratislava", "Námestovo", "Stará Ľubovňa"], spravna: 1, vysvetlenie: "Na 1 000 ľudí ich je 137.", zdroj: "Zdroj: ŠÚ SR, 2025" },
    text: "V ktorom okrese je na počet ľudí najviac živnostníkov?\n\nV okrese Námestovo, 137 na tisíc obyvateľov.\n\n• Námestovo 137\n• Tvrdošín 101\n• Stará Ľubovňa 101\n• Bratislava 87\n\nPoznáte šikovného remeselníka? Pokojne ho pochváľte v komentári.\n\nZdroj: Štatistický úrad SR, 2025, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #zivnostnik #orava",
  }),
  'mesto/trenciansky-kraj': (D) => {
    const b = body('f1-tren');
    return {
      kontrola: D.obce.filter((o) => o.kraj === 'Trenčiansky kraj').length === 276 && D.obce.filter((o) => o.kraj === 'Trenčiansky kraj').reduce((a, o) => a + o.obyv, 0) === 562536 && D.obce.some((o) => o.n === 'Piešťany' && o.obyv === 26086),
      obraz: { typ: 'scena', scena: ['f1-tren-0', 'f1-tren'], posun: 60, nadpis: "Trenčiansky kraj v troch číslach", velkostNadpisu: 84, body: [[velke('562 536', 'obyvateľov'), b.u[0], b.u[1] - 65, '#ffd84d'], [velke('276', 'obcí, z toho 18 miest'), b.l[0] + 20, b.l[1] + 60, '#7dffb4'], [velke('−27 399', 'ľudí za 10 rokov'), b.r[0] - 10, b.r[1] + 60, '#ff8a9a']], vy: 1395, veta: "", zaver: "Akoby zmizlo celé mesto veľké ako Piešťany.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025" },
      text: "Trenčiansky kraj za 15 sekúnd:\n\n• 562 536 obyvateľov\n• 276 obcí, z toho 18 miest\n• za desať rokov o 27 399 ľudí menej, viac, než koľko ich žije v Piešťanoch (26 086)\n\nČasť rozdielu spravilo sčítanie v roku 2021, ktoré počty obyvateľov spresnilo.\n\nČo ešte by mal o Trenčianskom kraji každý vedieť?\n\nZdroj: Štatistický úrad SR, 31. 12. 2025 a 31. 12. 2015",
      tagy: "#slovensko #mestovcislach #trencin #trencianskykraj #obec",
    };
  },
  'mesto/krajske-mesto-v-lese': (D) => ({
    kontrola: D.obce.length === 2887,
    obraz: { typ: 'kviz3d', scena: ['f1-lesk-0', 'f1-lesk'], posun: -130, nadpis: "Ktoré krajské mesto má najviac lesa?", velkostNadpisu: 80, moznosti: ["Banská Bystrica", "Trenčín", "Žilina"], spravna: 0, vysvetlenie: "Les pokrýva 45 % jej územia.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025" },
    text: "Ktoré krajské mesto má najviac lesa?\n\nBanská Bystrica, lesy pokrývajú 44,8 % jej územia.\n\n• Banská Bystrica 44,8 %\n• Trenčín 38,1 %\n• Prešov 31,3 %\n• Košice 30,8 %\n\nNa opačnom konci je Trnava, lesné pozemky tam nie sú takmer žiadne.\n\nKam chodíte do lesa vy?\n\nZdroj: Štatistický úrad SR, druhy pozemkov, 31. 12. 2025",
    tagy: "#slovensko #mestovcislach #kviz #les #banskabystrica",
  }),
  'mesto/jaskyne-vo-februari': (D) => {
    return {
      kontrola: D.obce.length === 2887,
      obraz: { typ: 'scena', scena: ['f1-jask-0', 'f1-jask'], posun: 0, nadpis: "Do ktorých jaskýň sa dá ísť aj vo februári?", velkostNadpisu: 80, body: [...['Belianska', 'Bystrianska', 'Demänovská jaskyňa slobody', 'Brestovská', 'Domica'].map((n, i) => [`<span style='position:static;font-size:40px'>${n}</span>`, 540, 690 + i * 78, i % 2 ? '#8fe0ff' : '#ffd84d'])], vy: 1430, veta: "", zaver: "V pondelok majú zatvorené.", zdroj: "Zdroj: Správa slovenských jaskýň" },
      text: "Do ktorých jaskýň sa dá ísť aj vo februári?\n\nSpráva slovenských jaskýň má v zozname otváracích hodín 13 sprístupnených jaskýň a vo februári je otvorených päť:\n• Belianska\n• Bystrianska\n• Demänovská jaskyňa slobody\n• Brestovská\n• Domica\n\nV pondelok majú zatvorené. Pred cestou si overte časy vstupov na stránke Správy slovenských jaskýň.\n\nV ktorej jaskyni sa vám páčilo najviac?\n\nZdroj: Správa slovenských jaskýň, otváracie hodiny",
      tagy: "#slovensko #mestovcislach #jaskyna #vylet #priroda",
    };
  },
  'mesto/uhadni-sturovo-mesto': (D) => ({
    kontrola: D.obce.some((o) => o.n === 'Modra' && o.obyv === 9055),
    obraz: { typ: 'kviz3d', scena: ['f1-modr-0', 'f1-modr'], posun: -130, nadpis: "Uhádni mesto: posledný domov Ľudovíta Štúra", velkostNadpisu: 80, moznosti: ["Modra", "Pezinok", "Svätý Jur"], spravna: 0, vysvetlenie: "Je tu aj pochovaný.", zdroj: "Zdroj: SNM; ŠÚ SR, 31. 12. 2025" },
    text: "Uhádni mesto: prežil v ňom posledné roky života Ľudovít Štúr.\n\nModra. Štúr tu zomrel v januári 1856 a je tu aj pochovaný. Mesto má 9 055 obyvateľov.\n\nVyšiel ti tip na prvý pokus?\n\nZdroj: Slovenské národné múzeum; Štatistický úrad SR, 31. 12. 2025",
    tagy: "#slovensko #mestovcislach #kviz #modra #stur",
  }),
  'mesto/okresy-s-jednym-mestom': (D) => ({
    kontrola: D.obce.length === 2887,
    obraz: { typ: 'kviz3d', scena: ['f1-okre-0', 'f1-okre'], posun: -50, nadpis: "Koľko okresov má len jediné mesto?", velkostNadpisu: 84, moznosti: ["8", "28", "48"], spravna: 1, vysvetlenie: "Je ich 28, viac než tretina.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025" },
    text: "Koľko slovenských okresov má len jediné mesto?\n\n28 zo 72, ak Bratislavu aj Košice rátame ako jeden okres. Patria k nim napríklad Námestovo, Ružomberok, Bardejov či Snina.\n\nKoľko miest je vo vašom okrese?\n\nZdroj: Štatistický úrad SR, 31. 12. 2025, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #okres #mesto",
  }),
  'mesto/muzi-a-zeny': (D) => {
    const b = body('f1-muzi');
    return {
      kontrola: D.obce.length === 2887,
      obraz: { typ: 'scena', scena: ['f1-muzi-0', 'f1-muzi'], posun: 60, nadpis: "Koľko mužov pripadá na sto žien?", velkostNadpisu: 84, body: [[velke('100', 'žien'), b.zh[0], b.zh[1] - 70, '#ff8fb5'], [velke('96', 'mužov'), b.mh[0], b.mh[1] - 70, '#6fc3ff']], vy: 1395, veta: "Do 54 rokov je však mužov viac.", zaver: "Po 85. roku ich je na sto žien už len 41.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025" },
      text: "Koľko mužov pripadá na Slovensku na sto žien?\n\n96. Pomer sa však s vekom mení:\n• do 54 rokov je viac mužov\n• vo veku 85 a viac rokov pripadá na sto žien len 41 mužov\n\nJe vás doma viac mužov alebo žien?\n\nZdroj: Štatistický úrad SR, vekové skupiny obyvateľov, 31. 12. 2025, vlastný výpočet",
      tagy: "#slovensko #mestovcislach #muziazeny #obyvatelia #demografia",
    };
  },
  'mesto/banskobystricky-kraj': (D) => {
    // ŠÚ SR: 607 581 ľudí k 31. 12. 2025 a 653 024 k 31. 12. 2015 (s vojenským obvodom Lešť, preto je súčet obcí o pár desiatok nižší)
    const b = body('f1-bans');
    return {
      kontrola: D.obce.filter((o) => o.kraj === 'Banskobystrický kraj').length === 515 && Math.abs(D.obce.filter((o) => o.kraj === 'Banskobystrický kraj').reduce((a, o) => a + o.obyv, 0) - 607581) < 100 && D.mestaKraje[0].n === 'Banskobystrický kraj' && D.mestaKraje[0].p === 24,
      obraz: { typ: 'scena', scena: ['f1-bans-0', 'f1-bans'], posun: 60, nadpis: "Banskobystrický kraj v troch číslach", velkostNadpisu: 76, body: [[velke('607 581', 'obyvateľov'), b.u[0], b.u[1] - 65, '#ffd84d'], [velke('515', 'obcí, z toho 24 miest'), b.l[0] + 20, b.l[1] + 60, '#7dffb4'], [velke('−45 tisíc', 'ľudí za 10 rokov'), b.r[0] - 40, b.r[1] + 60, '#ff8a9a']], vy: 1395, veta: "", zaver: "Miest má najviac zo všetkých krajov.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025" },
      text: "Banskobystrický kraj za 15 sekúnd:\n\n• 607 581 obyvateľov\n• 515 obcí, z toho 24 miest, najviac zo všetkých krajov\n• za desať rokov asi o 45 tisíc ľudí menej\n\nČasť rozdielu spravilo sčítanie v roku 2021, ktoré počty obyvateľov spresnilo.\n\nČo ešte by mal o Banskobystrickom kraji každý vedieť?\n\nZdroj: Štatistický úrad SR, 31. 12. 2025 a 31. 12. 2015",
      tagy: "#slovensko #mestovcislach #banskabystrica #banskobystrickykraj #obec",
    };
  },
  // Koniec videí 1. až 14. 2. 2027
  'mesto/kde-zije-viac-deti': (D) => ({
    kontrola: D.detiVek.Bratislava.toFixed(1) === '15.1' && D.detiVek['Košice'].toFixed(1) === '13.9',
    obraz: { typ: 'kviz3d', scena: ['f5-deti-0', 'f5-deti'], posun: -150, nadpis: "Kde žije na počet ľudí viac detí?", velkostNadpisu: 84, moznosti: ["V Bratislave", "V Košiciach", "Rovnako"], spravna: 0, vysvetlenie: "Deti do 14 rokov tvoria 15,1 % ľudí.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025" },
    text: "Kde žije na počet ľudí viac detí, v Bratislave či v Košiciach?\n\nV Bratislave. Deti do 14 rokov tam tvoria 15,1 % obyvateľov, v Košiciach 13,9 %.\n\nVeľké mesto teda nemusí byť mestom bez detí. Do Bratislavy a okolia sa sťahujú mladé rodiny.\n\nKde by si chcel vyrastať ty?\n\nZdroj: Štatistický úrad SR, vekové skupiny obyvateľov, 31. 12. 2025, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #deti #bratislava",
  }),
  'mesto/uhadni-radnicu': (D) => ({
    kontrola: D.obce.some((o) => o.n === 'Bardejov' && o.obyv === 29495),
    obraz: { typ: 'kviz3d', scena: ['f5-bard-0', 'f5-bard'], posun: -120, nadpis: "Uhádni mesto: radnica stojí v strede námestia", velkostNadpisu: 80, moznosti: ["Kežmarok", "Prešov", "Bardejov"], spravna: 2, vysvetlenie: "Od roku 2000 je v UNESCO.", zdroj: "Zdroj: Pamiatkový úrad SR" },
    text: "Uhádni mesto: stará radnica stojí uprostred námestia a vedľa nej bazilika svätého Egídia.\n\nBardejov. Historické jadro mesta je od roku 2000 v zozname svetového dedičstva UNESCO. V meste je 188 kultúrnych pamiatok a žije v ňom 29 495 ľudí.\n\nVyšiel ti tip na prvý pokus?\n\nZdroj: Pamiatkový úrad SR; Štatistický úrad SR, 31. 12. 2025",
    tagy: "#slovensko #mestovcislach #kviz #bardejov #unesco",
  }),
  'mesto/okres-s-najviac-obcami': (D) => ({
    kontrola: D.okresy2.obci.slice(0, 3).map((x) => x.join(' ')).join() === 'Košice - okolie 114,Rimavská Sobota 107,Prešov 91',
    obraz: { typ: 'kviz3d', scena: ['f5-okob-0', 'f5-okob'], posun: -140, nadpis: "Ktorý okres má najviac obcí?", velkostNadpisu: 88, moznosti: ["Rimavská Sobota", "Košice-okolie", "Prešov"], spravna: 1, vysvetlenie: "Je ich v ňom 114.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025" },
    text: "Ktorý okres má najviac obcí a miest?\n\nKošice-okolie, je ich v ňom 114.\n\n• Košice-okolie 114\n• Rimavská Sobota 107\n• Prešov 91\n\nSamotné mesto Košice doň nepatrí, tvorí vlastné okresy.\n\nKoľko obcí svojho okresu by si vymenoval?\n\nZdroj: Štatistický úrad SR, 31. 12. 2025, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #okres #kosiceokolie",
  }),
  'mesto/uhadni-tank': (D) => ({
    kontrola: D.obce.some((o) => o.n === 'Svidník' && o.obyv === 9500),
    obraz: { typ: 'kviz3d', scena: ['f5-svid-0', 'f5-svid'], posun: -150, nadpis: "Uhádni mesto: drevený kostolík a tank", velkostNadpisu: 84, moznosti: ["Snina", "Svidník", "Stropkov"], spravna: 1, vysvetlenie: "Blízko neho je Duklianske bojisko.", zdroj: "Zdroj: SNM, Vojenský historický ústav" },
    text: "Uhádni mesto: má skanzen s dreveným kostolíkom aj vojenské múzeum s tankmi.\n\nSvidník. Neďaleko sa na jeseň 1944 bojovalo o Dukliansky priesmyk a techniku z bojov vidieť v meste aj v jeho okolí. V skanzene stojí drevený kostolík a staré rusínske domy.\n\nŽije tu 9 500 ľudí a lesy pokrývajú 47 % územia mesta.\n\nVyšiel ti tip na prvý pokus?\n\nZdroj: Slovenské národné múzeum; Vojenský historický ústav; Štatistický úrad SR, 31. 12. 2025",
    tagy: "#slovensko #mestovcislach #kviz #svidnik #dukla",
  }),
  'mesto/treti-najludnatejsi-okres': (D) => ({
    kontrola: D.okresy2.obyv.slice(0, 3).map((x) => x.join(' ')).join() === 'Prešov 176096,Nitra 164220,Žilina 159997',
    obraz: { typ: 'kviz3d', scena: ['f5-ludi-0', 'f5-ludi'], posun: -190, nadpis: "Ktorý okres je po Bratislave a Košiciach najľudnatejší?", velkostNadpisu: 74, moznosti: ["Nitra", "Žilina", "Prešov"], spravna: 2, vysvetlenie: "Žije v ňom 176 096 ľudí.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025" },
    text: "Ktorý okres je po Bratislave a Košiciach najľudnatejší?\n\nPrešov, žije v ňom 176 096 ľudí.\n\n• Prešov 176 096\n• Nitra 164 220\n• Žilina 159 997\n\nBratislavu a Košice sme rátali ako celé mestá.\n\nKoľko ľudí žije v tvojom okrese?\n\nZdroj: Štatistický úrad SR, 31. 12. 2025, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #okres #presov",
  }),
  'mesto/uhadni-drevenice': (D) => ({
    kontrola: D.obce.some((o) => o.n === 'Ružomberok' && o.obyv === 26099) && Math.round(D.uzemie('Ružomberok').les) === 62,
    obraz: { typ: 'kviz3d', scena: ['f5-ruzo-0', 'f5-ruzo'], posun: -120, nadpis: "Uhádni mesto: drevenice z UNESCO a výroba papiera", velkostNadpisu: 78, moznosti: ["Ružomberok", "Dolný Kubín", "Liptovský Mikuláš"], spravna: 0, vysvetlenie: "Patrí k nemu osada Vlkolínec.", zdroj: "Zdroj: Pamiatkový úrad SR" },
    text: "Uhádni mesto: patrí k nemu osada s drevenicami zo zoznamu UNESCO a vyrába sa v ňom papier.\n\nRužomberok. Osada Vlkolínec je v zozname svetového dedičstva od roku 1993. Mesto má 26 099 obyvateľov a lesy pokrývajú 62 % jeho územia.\n\nVyšiel ti tip na prvý pokus?\n\nZdroj: Pamiatkový úrad SR; Štatistický úrad SR, 31. 12. 2025",
    tagy: "#slovensko #mestovcislach #kviz #ruzomberok #vlkolinec",
  }),
  'mesto/kde-castejsie-mrzne': (D) => ({
    kontrola: D.shmu['Sliač'].mraz_rok === 125 && D.shmu['Žilina'].mraz_rok === 106,
    obraz: { typ: 'kviz3d', scena: ['f5-mraz-0', 'f5-mraz'], posun: -150, nadpis: "Kde častejšie mrzne?", velkostNadpisu: 100, moznosti: ["V Žiline", "Na Sliači", "Rovnako"], spravna: 1, vysvetlenie: "125 dní za rok, v Žiline 106.", zdroj: "Zdroj: SHMÚ, namerané v roku 2025" },
    text: "Kde častejšie mrzne, v Žiline či na Sliači?\n\nNa Sliači. V roku 2025 tam teplota klesla pod nulu počas 125 dní, v Žiline počas 106.\n\nSliač leží v kotline, kde sa v noci drží studený vzduch. Preto je tam ráno často chladnejšie než v niektorých mestách ďalej na severe.\n\nKoľko stupňov máte dnes ráno?\n\nZdroj: Slovenský hydrometeorologický ústav, namerané na letiskách, rok 2025, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #zilina #sliac",
  }),
  'mesto/rieka-v-nazvoch': (D) => ({
    kontrola: ['Váhom', 'Hronom', 'Žitavou'].map((r) => D.obce.filter((o) => o.n.includes(`nad ${r}`)).length).join() === '13,9,7',
    obraz: { typ: 'kviz3d', scena: ['f5-riek-0', 'f5-riek'], posun: -120, nadpis: "Ktorá rieka je v názvoch obcí najčastejšie?", velkostNadpisu: 80, moznosti: ["Hron", "Váh", "Žitava"], spravna: 1, vysvetlenie: "„Nad Váhom“ má v názve 13 obcí.", zdroj: "Zdroj: ŠÚ SR, zoznam obcí" },
    text: "Ktorá rieka je v názvoch slovenských obcí najčastejšie?\n\nVáh. Slová „nad Váhom“ má v názve 13 obcí a miest.\n\n• nad Váhom 13\n• nad Hronom 9\n• nad Žitavou 7\n\nPatria k nim napríklad Nové Mesto nad Váhom, Žiar nad Hronom či Nová Ves nad Žitavou.\n\nPri ktorej rieke bývaš ty?\n\nZdroj: Štatistický úrad SR, zoznam obcí, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #vah #hron",
  }),
  'mesto/nitra-alebo-trencin-vzduch': (D) => ({
    kontrola: D.prach.some((x) => x.n === 'Nitra' && x.v === 19.1) && D.prach.some((x) => x.n === 'Trenčín' && x.v === 21),
    obraz: { typ: 'kviz3d', scena: ['f5-vzdu-0', 'f5-vzdu'], posun: -130, nadpis: "Kde je čistejší vzduch?", velkostNadpisu: 96, moznosti: ["V Nitre", "V Trenčíne", "Rovnako"], spravna: 0, vysvetlenie: "Prachu je tam 19,1, v Trenčíne 21,0.", zdroj: "Zdroj: SHMÚ, rok 2025" },
    text: "Kde je čistejší vzduch, v Nitre či v Trenčíne?\n\nV roku 2025 o kúsok v Nitre. Priemer jemného prachu PM10 v mikrogramoch na kubický meter:\n• Nitra 19,1\n• Trenčín 21,0\n\nObe stanice stoja pri rušnej ceste, preto sa dajú porovnať. Povolený ročný priemer je 40.\n\nKde sa ti dýcha najlepšie?\n\nZdroj: Slovenský hydrometeorologický ústav, stanice pri ceste, rok 2025",
    tagy: "#slovensko #mestovcislach #kviz #nitra #trencin",
  }),
  'mesto/uhadni-kupele-na-vahu': (D) => ({
    kontrola: D.obce.some((o) => o.n === 'Piešťany' && o.obyv === 26086) && D.uzemie('Piešťany').voda === 10.7,
    obraz: { typ: 'kviz3d', scena: ['f5-pies-0', 'f5-pies'], posun: -120, nadpis: "Uhádni mesto: krytý most a muž, ktorý láme barlu", velkostNadpisu: 78, moznosti: ["Trenčianske Teplice", "Bojnice", "Piešťany"], spravna: 2, vysvetlenie: "Kúpele ležia na ostrove na Váhu.", zdroj: "Zdroj: Pamiatkový úrad SR" },
    text: "Uhádni mesto: cez Váh v ňom vedie krytý most a víta ťa socha muža, ktorý láme barlu.\n\nPiešťany. Kolonádový most spája mesto s Kúpeľným ostrovom a barlolamač je symbolom liečby. Mesto má 26 086 obyvateľov a voda pokrýva 10,7 % jeho územia.\n\nVyšiel ti tip na prvý pokus?\n\nZdroj: Pamiatkový úrad SR; Štatistický úrad SR, 31. 12. 2025",
    tagy: "#slovensko #mestovcislach #kviz #piestany #kupele",
  }),
  'mesto/nova-alebo-stara': (D) => ({
    kontrola: D.zaciatky.novy === 27 && D.zaciatky.stary === 14,
    obraz: { typ: 'kviz3d', scena: ['f5-novy-0', 'f5-novy'], posun: -210, nadpis: "Je viac obcí Nových, či Starých?", velkostNadpisu: 86, moznosti: ["Nových", "Starých", "Rovnako"], spravna: 0, vysvetlenie: "Nových je 27, Starých len 14.", zdroj: "Zdroj: ŠÚ SR, zoznam obcí" },
    text: "Je na Slovensku viac obcí Nových, či Starých?\n\nNových, skoro dvojnásobne. Slovom Nová, Nový alebo Nové sa začína 27 názvov, slovom Stará, Starý alebo Staré 14.\n\nNiektoré tvoria dvojice, napríklad Nová a Stará Lesná, Nová a Stará Ľubovňa alebo Nový a Starý Tekov.\n\nPoznáš ďalšiu takú dvojicu?\n\nZdroj: Štatistický úrad SR, zoznam obcí, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #obec #nazvy",
  }),
  'mesto/uhadni-cervene-vino': (D) => ({
    kontrola: D.obce.some((o) => o.n === 'Skalica' && o.obyv === 15358) && D.uzemie('Skalica').vin === 2.9,
    obraz: { typ: 'kviz3d', scena: ['f5-skal-0', 'f5-skal'], posun: -120, nadpis: "Uhádni mesto: rotunda na kopci a červené víno", velkostNadpisu: 80, moznosti: ["Modra", "Skalica", "Pezinok"], spravna: 1, vysvetlenie: "Leží na Záhorí pri českej hranici.", zdroj: "Zdroj: Pamiatkový úrad SR" },
    text: "Uhádni mesto: nad domami stojí stará rotunda a na svahoch sa rodí červené víno.\n\nSkalica. Rotunda svätého Juraja je tu od stredoveku a vinice pokrývajú 2,9 % územia mesta. Skalický rubín patrí k najznámejším slovenským červeným vínam. Žije tu 15 358 ľudí.\n\nVyšiel ti tip na prvý pokus?\n\nZdroj: Pamiatkový úrad SR; Štatistický úrad SR, 31. 12. 2025",
    tagy: "#slovensko #mestovcislach #kviz #skalica #zahorie",
  }),
  'mesto/na-ktore-pismeno': (D) => ({
    kontrola: D.zaciatky.pismena.slice(0, 3).join() === 'K,268,B,237,V,231',
    obraz: { typ: 'kviz3d', scena: ['f5-pism-0', 'f5-pism'], posun: -130, nadpis: "Na ktoré písmeno sa začína najviac obcí?", velkostNadpisu: 82, moznosti: ["Na B", "Na K", "Na V"], spravna: 1, vysvetlenie: "Je ich 268, na B 237 a na V 231.", zdroj: "Zdroj: ŠÚ SR, zoznam obcí" },
    text: "Na ktoré písmeno sa začína najviac slovenských obcí?\n\nNa K, je ich 268. Napríklad Košice, Komárno, Krupina alebo Kežmarok.\n\n• K 268\n• B 237\n• V 231\n\nNa ktoré písmeno sa začína tá tvoja?\n\nZdroj: Štatistický úrad SR, zoznam obcí, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #obec #abeceda",
  }),
  'mesto/kde-sneh-lezal-dlhsie': (D) => ({
    kontrola: D.shmu.Dudince.sneh === 33 && D.shmu['Košice'].sneh === 27,
    obraz: { typ: 'kviz3d', scena: ['f5-snez-0', 'f5-snez'], posun: -130, nadpis: "Kde ležal minulú zimu sneh dlhšie?", velkostNadpisu: 84, moznosti: ["V Košiciach", "V Dudinciach", "Rovnako"], spravna: 1, vysvetlenie: "33 dní, v Košiciach 27.", zdroj: "Zdroj: SHMÚ, október 2025 až apríl 2026" },
    text: "Kde ležal minulú zimu sneh dlhšie, v Košiciach či v Dudinciach?\n\nPrekvapivo v Dudinciach, hoci ležia na teplom juhu. Aspoň centimeter snehu tam bol 33 dní, v Košiciach 27.\n\nJe to jedna zima, iný rok môže dopadnúť inak.\n\nKoľko dní bol sneh u vás?\n\nZdroj: Slovenský hydrometeorologický ústav, namerané na staniciach od októbra 2025 do apríla 2026, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #sneh #kosice",
  }),
  'mesto/mesta-nad-50-tisic': (D) => {
    const b = body('f5-m50'), M = D.velkeMesta, S = ['BA', 'KE', 'PO', 'ZA', 'NR', 'BB', 'TT', 'TN', 'MT'], t = (v, n, f) => `<b style="font:700 ${f}px/1 JB;letter-spacing:-.05em">${v}</b><br>${n}`;
    return {
      kontrola: M.length === 9 && M.map((x) => x.n).join() === 'Bratislava,Košice,Prešov,Žilina,Nitra,Banská Bystrica,Trnava,Trenčín,Martin' && M.at(-1).v === 50153,
      obraz: { typ: 'scena', scena: ['f5-m50-0', 'f5-m50'], posun: 60, nadpis: "Koľko miest má viac než 50-tisíc ľudí?", velkostNadpisu: 84, body: M.map((x, i) => [t(Math.round(x.v / 1000), S[i], 54), i < 2 ? b[`h${i}`][0] + (i ? 125 : 150) : b[`h${i}`][0], i < 2 ? b[`h${i}`][1] + (i ? 45 : 130) : b[`h${i}`][1] - 45, i === 8 ? '#ffd84d' : i < 2 ? '#8fd0ff' : '#fff']), vy: 1430, veta: "", zaver: "Deväť. Martin len o 153 ľudí.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025, v tisícoch" },
      text: `Koľko slovenských miest má viac než 50-tisíc ľudí?\n\nIba deväť:\n${M.map((x) => `• ${x.n}: ${cis(x.v)}`).join('\n')}\n\nMartin sa do zoznamu zmestil len o 153 ľudí a jeho počet dlhodobo klesá.\n\nV ktorom z nich si bol naposledy?\n\nZdroj: Štatistický úrad SR, 31. 12. 2025`,
      tagy: "#slovensko #mestovcislach #mesto #martin #obyvatelia",
    };
  },
  'mesto/bratislavsky-kraj': (D) => {
    const b = body('f5-brat'), k = D.obce.filter((o) => o.kraj === 'Bratislavský kraj');
    return {
      kontrola: k.length === 72 && k.reduce((a, o) => a + o.obyv, 0) === 739518 && D.mestaKraje.find((x) => x.n === 'Bratislavský kraj').p === 7,
      obraz: { typ: 'scena', scena: ['f5-brat-0', 'f5-brat'], posun: 60, nadpis: "Bratislavský kraj v troch číslach", velkostNadpisu: 82, body: [[velke('739 518', 'obyvateľov'), b.u[0], b.u[1] - 65, '#ffd84d'], [velke('72', 'obcí, z toho 7 miest'), b.l[0] + 90, b.l[1] + 60, '#7dffb4'], [velke('+106 383', 'ľudí za 10 rokov'), b.r[0] - 60, b.r[1] + 40, '#8fd0ff']], vy: 1395, veta: "", zaver: "Obcí má najmenej, ľudia však pribúdajú.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025" },
      text: "Bratislavský kraj za 15 sekúnd:\n\n• 739 518 obyvateľov\n• 72 obcí, z toho 7 miest, najmenej zo všetkých krajov\n• za desať rokov o 106 383 ľudí viac\n\nČasť rozdielu spravilo sčítanie v roku 2021, ktoré počty obyvateľov spresnilo.\n\nČo ešte by mal o Bratislavskom kraji každý vedieť?\n\nZdroj: Štatistický úrad SR, 31. 12. 2025 a 31. 12. 2015",
      tagy: "#slovensko #mestovcislach #bratislava #bratislavskykraj #obec",
    };
  },
  'mesto/obce-samych-zahrad': (D) => {
    const b = body('f5-zahr'), Z = D.zahrady;
    return {
      kontrola: Z.map((x) => `${x.n} ${x.v}`).join() === 'Zlatno 19.7,Králiky 19.1,Bočiar 18,Píla 14.9,Marianka 11.4' && Z[0].okr === 'Poltár',
      obraz: { typ: 'scena', scena: ['f5-zahr-0', 'f5-zahr'], posun: 30, nadpis: "Kde zaberajú záhrady najviac miesta?", velkostNadpisu: 84, body: Z.map((x, i) => [`<b style="font:700 56px/1 JB;letter-spacing:-.05em">${cis(x.v, 1)} %</b><br>${x.n}`, b[`d${i}`][0], b[`d${i}`][1] - 25, i ? '#fff' : '#ffd84d']), vy: 1470, veta: "", zaver: "Priemer Slovenska je 1,5 %.", zdroj: "Zdroj: ŠÚ SR, 2025, podiel z územia obce" },
      text: "Kde zaberajú záhrady najväčšiu časť obce?\n\nPodiel záhrad na území obce:\n1. Zlatno, okres Poltár: 19,7 %\n2. Králiky, okres Banská Bystrica: 19,1 %\n3. Bočiar, okres Košice-okolie: 18,0 %\n4. Píla, okres Pezinok: 14,9 %\n5. Marianka, okres Malacky: 11,4 %\n\nNa celom Slovensku je to 1,5 %. Prvé miesta majú obce s malým územím.\n\nČo budeš tento rok sadiť ako prvé?\n\nZdroj: Štatistický úrad SR, druhy pozemkov podľa katastra, 2025, vlastný výpočet",
      tagy: "#slovensko #mestovcislach #zahrada #jar #obec",
    };
  },
  'mesto/jazyky-v-obciach': (D) => {
    const b = body('f5-jazy'), J = D.jazyky.poc;
    return {
      kontrola: D.jazyky.obci === 2880 && J['Slovenský'] === 2411 && J['Maďarský'] === 385 && J['Rusínsky'] === 54 && J['Rómsky'] === 30,
      obraz: { typ: 'scena', scena: ['f5-jazy-0', 'f5-jazy'], posun: 60, nadpis: "Aký jazyk je v obci najčastejší?", velkostNadpisu: 86, body: [[velke('2 411', 'slovenčina'), 330, 615, '#8fd0ff'], [velke('385', 'maďarčina'), b.hu[0], b.hu[1] + 215, '#7dffb4'], [velke('54', 'rusínčina'), 860, 590, '#ffd84d'], [velke('30', 'rómčina'), b.ro[0] + 70, b.ro[1] + 290, '#ff9ec2']], vy: 1355, veta: "Počet obcí, kde je najčastejší.", zaver: "Ako sa hovorí u vás doma?", zdroj: "Zdroj: ŠÚ SR, sčítanie 2021" },
      text: "Aký materinský jazyk je v našich obciach najčastejší?\n\n• slovenčina v 2 411 obciach\n• maďarčina v 385\n• rusínčina v 54\n• rómčina v 30\n\nPri každej obci sme vzali jazyk, ktorý pri sčítaní uviedlo najviac ľudí. V tej istej obci sa často hovorí viacerými jazykmi. Mapa ukazuje oblasti len približne.\n\nAko sa povie „dobrý deň“ u vás doma?\n\nZdroj: Štatistický úrad SR, sčítanie obyvateľov 2021, 2 880 obcí, vlastný výpočet",
      tagy: "#slovensko #mestovcislach #jazyk #scitanie #materinskyjazyk",
    };
  },
  // Združenie automobilového priemyslu SR, predbežný údaj za rok 2025; rok 2026 vyjde v polovici januára 2027 (potom prerobiť)
  'mesto/milion-aut': (D) => {
    const b = body('f5-auta'), t = (n, z) => `<b style="font-size:42px">${n}</b><br>${z}`;
    return {
      kontrola: D.obce.length === 2887,
      obraz: { typ: 'scena', scena: ['f5-auta-0', 'f5-auta'], posun: 60, nadpis: "Koľko áut vyrobí Slovensko za rok?", velkostNadpisu: 84, body: [[`<b style="font:700 106px/1 JB;letter-spacing:-.06em">1 070 000</b><br>áut v roku 2025`, 540, 622, '#ffd84d']], vy: 1355, veta: "Vyrábajú ich štyri automobilky.", zaver: "Na tisíc ľudí je to asi 200 áut.", zdroj: "Zdroj: ZAP SR, rok 2025, predbežne" },
      text: "Koľko áut vyrobí Slovensko za rok?\n\nV roku 2025 to bolo podľa predbežných čísel približne 1 070 000 áut. Na tisíc obyvateľov je to asi 200.\n\nAutomobilky:\n• Volkswagen v Bratislave\n• Stellantis v Trnave\n• Kia v Tepličke nad Váhom pri Žiline\n• Jaguar Land Rover v Nitre\n\nKaždých tridsať sekúnd tak pribudne jedno auto.\n\nPracuje niekto z tvojej rodiny v automobilke?\n\nZdroj: Zväz automobilového priemyslu SR, predbežný údaj za rok 2025",
      tagy: "#slovensko #mestovcislach #auto #automobilka #praca",
    };
  },
  'mesto/najzastavanejsie-mesta': (D) => {
    const b = body('f5-svit'), Z = D.zastavane.slice(0, 3);
    return {
      kontrola: Z.map((x) => `${x.n} ${x.v}`).join() === 'Svit 40.6,Leopoldov 36.4,Čierna nad Tisou 32.9',
      obraz: { typ: 'scena', scena: ['f5-svit-0', 'f5-svit'], posun: 20, nadpis: "Ktoré mesto je najviac zastavané?", velkostNadpisu: 84, body: Z.map((x, i) => [velke(`${cis(x.v, 1)} %`, x.n), b[`d${i}`][0] + (i ? 0 : 340), b[`d${i}`][1] + (i ? -10 : -130), i ? '#fff' : '#ffd84d']), vy: 1470, veta: "", zaver: "Bratislava má zastavaných 22 %.", zdroj: "Zdroj: ŠÚ SR, 2025, podiel z územia mesta" },
      text: "Ktoré mesto má zastavanú najväčšiu časť územia?\n\n1. Svit: 40,6 %\n2. Leopoldov: 36,4 %\n3. Čierna nad Tisou: 32,9 %\n\nRátajú sa budovy, dvory, cesty a železnica. Všetky tri sú malé mestá pri dôležitej trati a majú len málo polí či lesov. Bratislava má zastavaných 22 % územia.\n\nChýba ti v tvojom meste zeleň?\n\nZdroj: Štatistický úrad SR, zastavané plochy a nádvoria podľa katastra, 2025, vlastný výpočet",
      tagy: "#slovensko #mestovcislach #mesto #svit #zelen",
    };
  },
  // Koniec videí 15. až 28. 2. 2027
  // Videá 1. až 14. 3. 2027 (scény marec-1.py, údaje D.marec)
  'mesto/kde-rastie-psenica': (D) => ({
    kontrola: D.marec.psenica.top[0].n === 'Bratislava' && Math.round(D.marec.psenica.top[0].v) === 3044 && Math.round(D.marec.psenica.top[1].v) === 2863 && Math.round(D.marec.psenica.top[2].v) === 1830 && D.marec.rokPoda == 2026,
    obraz: { typ: 'kviz3d', scena: ['m3-psen-0', 'm3-psen'], zivo: [560, 1000], posun: -120, nadpis: "Kde na Slovensku rastie najviac pšenice?", velkostNadpisu: 82, moznosti: ["V Kolárove", "V Dvoroch nad Žitavou", "V Bratislave"], spravna: 2, vysvetlenie: "Na jej okraji sú veľké polia.", zdroj: "Zdroj: PPA, rok 2026" },
    text: "V ktorom meste či obci rastie najviac pšenice?\n\nV Bratislave. Polia má najmä na okraji mesta a v roku 2026 tam farmári pestovali pšenicu na 3 044 hektároch.\n\n1. Bratislava: 3 044 ha\n2. Kolárovo: 2 863 ha\n3. Dvory nad Žitavou: 1 830 ha\n\nObec sme určili podľa polohy poľa.\n\nVyšiel ti tip na prvý pokus?\n\nZdroj: Pôdohospodárska platobná agentúra, LPIS 2026 (CC BY 4.0), vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #psenica #bratislava",
  }),
  'mesto/uhadni-maly-rim': (D) => ({
    kontrola: D.obce.some((o) => o.n === 'Trnava' && o.okr === 'Trnava'),
    obraz: { typ: 'kviz3d', scena: ['m3-tmal-0', 'm3-tmal'], zivo: [540, 860], posun: -130, nadpis: "Uhádni mesto: hradby a veľa kostolov", velkostNadpisu: 84, moznosti: ["Nitra", "Levoča", "Trnava"], spravna: 2, vysvetlenie: "Pre kostoly ju volajú Malý Rím.", zdroj: "Zdroj: mesto Trnava" },
    text: "Uhádni mesto: obopínajú ho tehlové hradby a pre množstvo kostolov ho volajú Malý Rím.\n\nTrnava. Slobodným kráľovským mestom sa stala už v roku 1238. Hradby z 13. storočia obklopili takmer 60 hektárov a veľká časť z nich stojí dodnes. Od roku 1635 tu pôsobila aj univerzita.\n\nKtorý trnavský kostol sa ti páči najviac?\n\nZdroj: mesto Trnava",
    tagy: "#slovensko #mestovcislach #kviz #trnava #historia",
  }),
  'mesto/najmensi-okres': (D) => ({
    kontrola: D.marec.okresyLudi.map((x) => x.join()).slice(0, 3).join() === 'Medzilaborce,10518,Banská Štiavnica,15258,Turčianske Teplice,15580',
    obraz: { typ: 'kviz3d', scena: ['m3-nokr-0', 'm3-nokr'], zivo: [540, 900], posun: -130, nadpis: "Ktorý okres má najmenej obyvateľov?", velkostNadpisu: 84, moznosti: ["Medzilaborce", "Banská Štiavnica", "Turčianske Teplice"], spravna: 0, vysvetlenie: "Žije v ňom 10 518 ľudí.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025" },
    text: "Ktorý okres má na Slovensku najmenej obyvateľov?\n\nMedzilaborce. Žije tam 10 518 ľudí.\n\nTri najmenšie okresy:\n1. Medzilaborce: 10 518\n2. Banská Štiavnica: 15 258\n3. Turčianske Teplice: 15 580\n\nKoľko ľudí žije v tvojom okrese? Tipni si.\n\nZdroj: Štatistický úrad SR, počet obyvateľov k 31. 12. 2025, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #medzilaborce #okres",
  }),
  'mesto/mestske-casti-kosic': (D) => ({
    kontrola: D.marec.casti['Košice'] === 22 && D.marec.casti.Bratislava === 17,
    obraz: { typ: 'kviz3d', scena: ['m3-kosi-0', 'm3-kosi'], zivo: [520, 870], posun: -130, nadpis: "Koľko mestských častí majú Košice?", velkostNadpisu: 86, moznosti: ["17", "22", "30"], spravna: 1, vysvetlenie: "Bratislava ich má 17.", zdroj: "Zdroj: zákon č. 401/1990 Zb." },
    text: "Koľko mestských častí majú Košice?\n\n22. Je to viac než v Bratislave, ktorá ich má 17.\n\nKaždá mestská časť má vlastného starostu a miestne zastupiteľstvo.\n\nV ktorej košickej mestskej časti by si chcel bývať?\n\nZdroj: zákon č. 401/1990 Zb. o meste Košice, zoznam mestských častí",
    tagy: "#slovensko #mestovcislach #kviz #kosice #mesto",
  }),
  'mesto/co-rastie-na-poliach': (D) => {
    const b = body('m3-pola'), P = D.marec.podiely, t = (n, z) => velke(`${cis(n, 0)} %`, z), h = (k) => [b[`${k}h`][0], 622], d = (k) => [b[`${k}d`][0], 1290];
    return {
      kontrola: P.psenica === 28.9 && P.kukurica === 17.2 && P.repka === 10.9 && P.krmoviny === 9.3 && P.jacmen === 8.8 && D.marec.pole === 1263233 && P.slnecnica === 6.6,
      obraz: { typ: 'scena', scena: ['m3-pola-0', 'm3-pola'], zivo: [500, 1000], posun: 30, nadpis: "Čo rastie na slovenských poliach?", velkostNadpisu: 84, body: [[t(29, 'pšenica'), h('pse')[0], h('pse')[1], '#ffd84d'], [t(17, 'kukurica'), d('kuk')[0], d('kuk')[1], '#7dffb4'], [t(11, 'repka'), h('rep')[0] + 15, h('rep')[1], '#fff27a'], [t(9, 'krmoviny'), d('krm')[0] + 50, d('krm')[1], '#d3b0ff'], [t(9, 'jačmeň'), h('jac')[0] + 120, h('jac')[1], '#f6e6b0'], [t(25, 'ostatné'), d('ost')[0] - 62, d('ost')[1], '#fff']], vy: 1410, veta: "", zaver: "Zemiaky majú menej než pol\u00a0percenta.", zdroj: "Zdroj: PPA, rok 2026" },
      text: "Čo rastie na slovenských poliach?\n\nPodiel z plôch, na ktoré farmári v roku 2026 žiadali podporu:\n• pšenica 28,9 %\n• kukurica 17,2 %\n• repka 10,9 %\n• ďatelina, lucerna a trávy 9,3 %\n• jačmeň 8,8 %\n• slnečnica 6,6 %\n\nZemiaky zaberajú 0,4 % a zelenina 0,8 %.\n\nČo rastie na poli pri vás?\n\nZdroj: Pôdohospodárska platobná agentúra, LPIS 2026 (CC BY 4.0), 1,26 milióna hektárov, vlastný výpočet",
      tagy: "#slovensko #mestovcislach #pole #psenica #farmari",
    };
  },
  'mesto/okres-najviac-lesa': (D) => ({
    kontrola: D.marec.okresyLes.map((x) => x.v).join() === '75.9,69.9,69.9,66.3' && D.marec.okresyLes[0].n === 'Gelnica',
    obraz: { typ: 'kviz3d', scena: ['m3-leso-0', 'm3-leso'], zivo: [360, 1020], posun: -130, nadpis: "V ktorom okrese je najviac lesa?", velkostNadpisu: 86, moznosti: ["Poprad", "Brezno", "Gelnica"], spravna: 2, vysvetlenie: "Lesy sú na 75,9 % územia.", zdroj: "Zdroj: ŠÚ SR, kataster 2025" },
    text: "V ktorom okrese pokrývajú lesy najväčšiu časť územia?\n\nV okrese Gelnica, tri štvrtiny.\n\n1. Gelnica: 75,9 %\n2. Poprad a Brezno: po 69,9 %\n4. Ružomberok: 66,3 %\n\nIde o lesné pozemky v katastri, časť z nich môže byť po ťažbe alebo víchrici dočasne bez stromov.\n\nKam chodíš do lesa najradšej?\n\nZdroj: Štatistický úrad SR, druhy pozemkov podľa katastra, 2025",
    tagy: "#slovensko #mestovcislach #kviz #les #gelnica",
  }),
  'mesto/kde-rastie-mak': (D) => ({
    kontrola: D.marec.mak.okresy.slice(0, 3).map(([n, v]) => n + Math.round(v)).join() === 'Nové Zámky1312,Dunajská Streda722,Nitra556' && D.marec.mak.obci === 188,
    obraz: { typ: 'kviz3d', scena: ['m3-makk-0', 'm3-makk'], zivo: [560, 1000], posun: -110, nadpis: "V ktorom okrese rastie najviac maku?", velkostNadpisu: 84, moznosti: ["Nové Zámky", "Trnava", "Nitra"], spravna: 0, vysvetlenie: "Mak tu rástol na 1 312 hektároch.", zdroj: "Zdroj: PPA, rok 2026" },
    text: "V ktorom okrese rastie najviac maku?\n\nV okrese Nové Zámky. V roku 2026 ho tam pestovali na 1 312 hektároch.\n\n1. Nové Zámky: 1 312 ha\n2. Dunajská Streda: 722 ha\n3. Nitra: 556 ha\n\nNa celom Slovensku rástol mak v 188 obciach.\n\nMakový koláč, šúľance alebo opekance? Čo vyhráva u vás doma?\n\nZdroj: Pôdohospodárska platobná agentúra, LPIS 2026 (CC BY 4.0), vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #mak #novezamky",
  }),
  'mesto/uhadni-vezu': (D) => ({
    kontrola: D.obce.some((o) => o.n === 'Spišská Nová Ves'),
    obraz: { typ: 'kviz3d', scena: ['m3-spis-0', 'm3-spis'], zivo: [470, 720], posun: -60, nadpis: "Uhádni mesto: kostolná veža má 87 metrov", velkostNadpisu: 82, moznosti: ["Spišská Nová Ves", "Kežmarok", "Poprad"], spravna: 0, vysvetlenie: "Najvyššia kostolná veža u nás.", zdroj: "Zdroj: slovakia.travel" },
    text: "Uhádni mesto: nad dlhým námestím stojí najvyššia kostolná veža na Slovensku.\n\nSpišská Nová Ves. Veža kostola Nanebovzatia Panny Márie meria 87 metrov.\n\nBol si už hore?\n\nZdroj: slovakia.travel",
    tagy: "#slovensko #mestovcislach #kviz #spisskanovaves #spis",
  }),
  'mesto/najmladsi-a-najstarsi-okres': (D) => {
    const b = body('m3-vekk'), V = D.marec.okresyVek;
    return {
      kontrola: V[0].n === 'Námestovo' && V[0].v === 35.8 && V.at(-1).n === 'Medzilaborce' && V.at(-1).v === 47.5 && V[1].n === 'Kežmarok' && V[1].v === 37.4 && V.at(-2).n === 'Snina' && V.at(-2).v === 47,
      obraz: { typ: 'scena', scena: ['m3-vekk-0', 'm3-vekk'], zivo: [330, 830], posun: -20, nadpis: "Kde žijú najmladší a kde najstarší ľudia?", velkostNadpisu: 82, body: [[velke('35,8 roka', 'Námestovo'), 300, b.nd[1] + 50, '#ffd84d'], [velke('47,5 roka', 'Medzilaborce'), 745, b.md[1] + 25, '#8fd0ff']], vy: 1385, veta: "Priemerný vek v okrese.", zaver: "Rozdiel je takmer dvanásť rokov.", zdroj: "Zdroj: ŠÚ SR, rok 2025" },
      text: "Kde na Slovensku žijú najmladší a kde najstarší ľudia?\n\nPriemerný vek podľa okresov, najnižší:\n• Námestovo 35,8 roka\n• Kežmarok 37,4\n\nNajvyšší:\n• Medzilaborce 47,5 roka\n• Snina 47,0\n\nRozdiel medzi prvým a posledným okresom je takmer 12 rokov.\n\nAký je podľa teba priemerný vek u vás?\n\nZdroj: Štatistický úrad SR, priemerný vek obyvateľov v okresoch, 2025",
      tagy: "#slovensko #mestovcislach #vek #namestovo #medzilaborce",
    };
  },
  'mesto/podhradie-v-nazvoch': (D) => ({
    kontrola: D.marec.podhradia.length === 11 && D.marec.podhradia.filter((n) => n === 'Podhradie').length === 3,
    obraz: { typ: 'kviz3d', scena: ['m3-podh-0', 'm3-podh'], zivo: [560, 560], posun: -110, nadpis: "Koľko obcí má v názve Podhradie?", velkostNadpisu: 86, moznosti: ["5", "11", "24"], spravna: 1, vysvetlenie: "Tri sa volajú len Podhradie.", zdroj: "Zdroj: ŠÚ SR, zoznam obcí" },
    text: "Koľko slovenských obcí má v názve Podhradie?\n\n11. Tri z nich sa volajú jednoducho Podhradie, ostatné sú:\n• Hričovské\n• Košecké\n• Krásnohorské\n• Plavecké\n• Spišské\n• Uhrovské\n• Vršatské\n• Zemianske\n\nPod ktorým hradom by si chcel bývať?\n\nZdroj: Štatistický úrad SR, zoznam obcí, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #hrad #obec",
  }),
  'mesto/najpocetnejsi-vek': (D) => ({
    kontrola: (() => { const s = D.marec.skupiny, m = Math.max(...s); return s.indexOf(m) === 9 && m === 447312 && s[8] === 426820 && s[10] === 407054 && s[0] === 251722; })(),
    obraz: { typ: 'kviz3d', scena: ['m3-vekn-0', 'm3-vekn'], zivo: [540, 900], posun: -120, nadpis: "Ktorých ľudí je u nás najviac?", velkostNadpisu: 92, moznosti: ["30 až 34 rokov", "45 až 49 rokov", "60 až 64 rokov"], spravna: 1, vysvetlenie: "Je ich 447 312.", zdroj: "Zdroj: ŠÚ SR, 31. 12. 2025" },
    text: "Ľudí v akom veku je na Slovensku najviac?\n\nOd 45 do 49 rokov. Je ich 447 312.\n\nVekové skupiny po piatich rokoch:\n1. 45 až 49 rokov: 447 312\n2. 40 až 44 rokov: 426 820\n3. 50 až 54 rokov: 407 054\n\nNajmenších detí do 5 rokov je 251 722.\n\nPatríš do najpočetnejšej skupiny?\n\nZdroj: Štatistický úrad SR, vekové zloženie k 31. 12. 2025, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #vek #obyvatelia",
  }),
  'mesto/uhadni-obuvnicke-mesto': (D) => ({
    kontrola: D.obce.some((o) => o.n === 'Partizánske'),
    obraz: { typ: 'kviz3d', scena: ['m3-part-0', 'm3-part'], zivo: [560, 940], posun: -130, nadpis: "Uhádni mesto, ktoré vyrástlo okolo továrne na topánky", velkostNadpisu: 76, moznosti: ["Partizánske", "Svit", "Handlová"], spravna: 0, vysvetlenie: "Kedysi sa volalo Baťovany.", zdroj: "Zdroj: slovensko.sk" },
    text: "Uhádni mesto: vyrástlo okolo továrne na topánky a volalo sa Baťovany.\n\nPartizánske. Prvé topánky tu vyrobili v júli 1939. Pri továrni vznikli tehlové domčeky pre robotníkov a v roku 1948 sa z osady stalo mesto. Dnešné meno má od februára 1949.\n\nMal si niekedy topánky z Partizánskeho?\n\nZdroj: Ústredný portál verejnej správy, História mesta Partizánske",
    tagy: "#slovensko #mestovcislach #kviz #partizanske #bata",
  }),
  'mesto/velky-horny-dolny': (D) => ({
    kontrola: Object.entries(D.marec.vrchol).map((x) => x.join('')).join() === 'Veľk72,Mal42,Horn47,Doln45,Vyšn36,Nižn30',
    obraz: { typ: 'kviz3d', scena: ['m3-velk-0', 'm3-velk'], zivo: [300, 880], posun: -110, nadpis: "Ktorých obcí je najviac?", velkostNadpisu: 100, moznosti: ["Horných", "Dolných", "Veľkých"], spravna: 2, vysvetlenie: "Je ich 72, Horných je 47.", zdroj: "Zdroj: ŠÚ SR, zoznam obcí" },
    text: "Ktorým slovom sa začína najviac názvov obcí: Horný, Dolný alebo Veľký?\n\nVeľký. Rátame aj tvary Veľká a Veľké.\n\n• Veľký 72\n• Horný 47\n• Dolný 45\n• Malý 42\n• Vyšný 36\n• Nižný 30\n\nPoznáš dvojicu, kde je malá obec väčšia než tá veľká?\n\nZdroj: Štatistický úrad SR, zoznam obcí, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #obec #nazvy",
  }),
  'mesto/kde-rastu-zemiaky': (D) => ({
    kontrola: D.marec.zemiaky.okresy.slice(0, 3).map(([n, v]) => n + Math.round(v)).join() === 'Senec1070,Trnava1058,Prešov362' && D.marec.zemiaky.obci === 465,
    obraz: { typ: 'kviz3d', scena: ['m3-zemi-0', 'm3-zemi'], zivo: [520, 1000], posun: -120, nadpis: "V ktorom okrese rastie najviac zemiakov?", velkostNadpisu: 82, moznosti: ["Prešov", "Senec", "Trnava"], spravna: 1, vysvetlenie: "Trnava zaostala len o 12 hektárov.", zdroj: "Zdroj: PPA, rok 2026" },
    text: "V ktorom okrese rastie najviac zemiakov?\n\nV okrese Senec, tesne pred Trnavou. V roku 2026 ich pestovali na:\n1. Senec: 1 070 ha\n2. Trnava: 1 058 ha\n3. Prešov: 362 ha\n\nRátajú sa polia farmárov, záhrady v tom nie sú.\n\nSadíte ešte doma zemiaky?\n\nZdroj: Pôdohospodárska platobná agentúra, LPIS 2026 (CC BY 4.0), vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #zemiaky #senec",
  }),
  // Podiel obcí kraja, kde podľa cestovného poriadku od 13. 12. 2026 zastaví aspoň jeden vlak
  'mesto/kde-zastavi-vlak': (D) => {
    const b = body('m3-vlak'), V = D.marec.vlak, K = { BA: 'Bratislavský', TT: 'Trnavský', TN: 'Trenčiansky', NR: 'Nitriansky', ZA: 'Žilinský', BB: 'Banskobystrický', PO: 'Prešovský', KE: 'Košický' };
    return {
      kontrola: Object.values(K).map((n) => V[n].toFixed(1)).join() === '25.0,18.7,19.9,23.4,23.5,16.7,12.0,17.0' && D.marec.vlakBez === 2369,
      obraz: { typ: 'scena', scena: ['m3-vlak-0', 'm3-vlak'], zivo: [540, 1230], posun: 30, nadpis: "V ktorom kraji zastaví vlak vo väčšine obcí? V žiadnom.", velkostNadpisu: 72, body: Object.entries(K).map(([k, n]) => [`<b style="font:700 46px/1 JB;letter-spacing:-.05em">${Math.round(V[n])} %</b><br>${k}`, b[k][0] + ({ BA: 32, TT: 25, KE: 20, ZA: 15 }[k] ?? 0), b[k][1] + ({ TT: -60, NR: 45, TN: -55, BA: 50, KE: 40, PO: -25 }[k] ?? 0), k === 'BA' ? '#7dffb4' : k === 'PO' ? '#ff9ec2' : '#fff']), vy: 1360, veta: "Podiel obcí, kde zastaví vlak.", zaver: "Bez vlaku je 2 369 obcí.", zdroj: "Zdroj: cestovný poriadok 2027" },
      text: `V ktorom kraji zastaví vlak v najväčšej časti obcí?\n\nV Bratislavskom, no aj tam len v každej štvrtej. Podiel obcí, kde zastaví aspoň jeden vlak:\n${Object.values(K).sort((x, y) => V[y] - V[x]).map((n) => `• ${n} kraj ${cis(V[n], 1)} %`).join('\n')}\n\nSpolu nezastaví vlak v 2 369 z 2 887 obcí.\n\nMáš to na stanicu ďaleko?\n\nZdroj: cestovný poriadok platný od 13. 12. 2026 (ZSSK, ŽSR), vlastný výpočet`,
      tagy: "#slovensko #mestovcislach #vlak #stanica #kraj",
    };
  },
  'mesto/obce-na-ostrove': (D) => ({
    kontrola: D.marec.ostrovy.length === 7,
    obraz: { typ: 'kviz3d', scena: ['m3-ostr-0', 'm3-ostr'], zivo: [540, 960], posun: -130, nadpis: "Koľko obcí má v názve „na Ostrove“?", velkostNadpisu: 84, moznosti: ["3", "7", "15"], spravna: 1, vysvetlenie: "Všetky sú na Žitnom ostrove.", zdroj: "Zdroj: ŠÚ SR, zoznam obcí" },
    text: "Koľko slovenských obcí má v názve „na Ostrove“?\n\nSedem a všetky sú na Žitnom ostrove:\n• Blatná na Ostrove\n• Lúč na Ostrove\n• Michal na Ostrove\n• Okoličná na Ostrove\n• Štvrtok na Ostrove\n• Trstená na Ostrove\n• Zlatná na Ostrove\n\nBol si už na Žitnom ostrove na bicykli?\n\nZdroj: Štatistický úrad SR, zoznam obcí, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #zitnyostrov #obec",
  }),
  'mesto/knihy-v-kniznici': (D) => ({
    kontrola: D.marec.kniznice.spolu === 13138180 && D.marec.kniznice.obci === 1179 && Math.round((10 * D.marec.kniznice.spolu) / D.obce.reduce((a, o) => a + o.obyv, 0)) === 24,
    obraz: { typ: 'kviz3d', scena: ['m3-knih-0', 'm3-knih'], zivo: [470, 1180], posun: -60, nadpis: "Koľko kníh majú verejné knižnice?", velkostNadpisu: 84, moznosti: ["3 milióny", "7 miliónov", "13 miliónov"], spravna: 2, vysvetlenie: "Viac než dve na každého z nás.", zdroj: "Zdroj: ŠÚ SR, rok 2025" },
    text: "Koľko kníh majú verejné knižnice na Slovensku?\n\nViac než 13 miliónov, teda vyše dvoch na každého obyvateľa. Presne 13 138 180 knižničných jednotiek, ráta sa aj hudba či mapy.\n\nKnižnicu s vlastným fondom má 1 179 obcí. Najviac majú:\n1. Bratislava: 968 432\n2. Košice: 380 163\n3. Trenčín: 210 177\n\nMarec je mesiac knihy. Čo práve čítaš?\n\nZdroj: Štatistický úrad SR, knižnice v obciach v roku 2025, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #kniznica #mesiacknihy",
  }),
  'mesto/uhadni-oltar': (D) => ({
    kontrola: D.obce.some((o) => o.n === 'Levoča'),
    obraz: { typ: 'kviz3d', scena: ['m3-levo-0', 'm3-levo'], zivo: [540, 930], posun: -10, nadpis: "Uhádni mesto: najvyšší drevený gotický oltár", velkostNadpisu: 80, moznosti: ["Bardejov", "Levoča", "Kremnica"], spravna: 1, vysvetlenie: "Oltár Majstra Pavla má 18,6 metra.", zdroj: "Zdroj: po-kraj.sk" },
    text: "Uhádni mesto: v kostole na námestí stojí najvyšší drevený gotický oltár na svete.\n\nLevoča. Hlavný oltár v Bazilike svätého Jakuba meria 18,6 metra. Majster Pavol ho so svojou dielňou vyrezal z lipového dreva začiatkom 16. storočia.\n\nVidel si ho už naživo?\n\nZdroj: Prešovský samosprávny kraj",
    tagy: "#slovensko #mestovcislach #kviz #levoca #majsterpavol",
  }),
  'mesto/najrychlejsie-rastuce-mesto': (D) => {
    const b = body('m3-rast'), R = D.marec.rast;
    return {
      kontrola: R.slice(0, 3).map((x) => `${x.n} ${x.v} ${x.pred} ${x.teraz}`).join() === 'Stupava 22.5 10597 12979,Veľký Šariš 19 5913 7035,Bratislava 13.7 422932 480902' && R.at(-1).n === 'Veľký Krtíš' && R.at(-1).v === -18,
      obraz: { typ: 'scena', scena: ['m3-rast-0', 'm3-rast'], zivo: [330, 760], posun: -15, nadpis: "Ktoré mesto rastie najrýchlejšie?", velkostNadpisu: 84, body: [['a', 20], ['b', 0], ['c', -20]].map(([k, x], i) => [velke(`+${cis(R[i].v, i === 1 ? 0 : 1)} %`, R[i].n), b[`${k}d`][0] + x, b[`${k}d`][1] + 130, ['#ffd84d', '#7dffb4', '#8fd0ff'][i]]), vy: 1400, veta: "", zaver: "Časť rozdielu spresnilo sčítanie\u00a02021.", zdroj: "Zdroj: ŠÚ SR, zmena 2015 až 2025" },
      text: "Ktoré slovenské mesto rastie najrýchlejšie?\n\nStupava. Za desať rokov pribudla viac než pätina obyvateľov.\n\n1. Stupava: z 10 597 na 12 979, teda o 22,5 %\n2. Veľký Šariš: z 5 913 na 7 035, o 19,0 %\n3. Bratislava: z 422 932 na 480 902, o 13,7 %\n\nNajviac obyvateľov ubudlo vo Veľkom Krtíši, 18 %. Časť zmien spravilo sčítanie v roku 2021, ktoré počty spresnilo.\n\nRastie tvoje mesto?\n\nZdroj: Štatistický úrad SR, 31. 12. 2015 a 31. 12. 2025, vlastný výpočet",
      tagy: "#slovensko #mestovcislach #stupava #velkysaris #mesto",
    };
  },
  'mesto/kolko-novych-vsi': (D) => ({
    kontrola: D.marec.noveVsi.length === 17,
    obraz: { typ: 'kviz3d', scena: ['m3-novs-0', 'm3-novs'], zivo: [540, 900], posun: -130, nadpis: "Koľko obcí má v názve Nová Ves?", velkostNadpisu: 86, moznosti: ["6", "17", "41"], spravna: 1, vysvetlenie: "Najväčšia je Spišská Nová Ves.", zdroj: "Zdroj: ŠÚ SR, zoznam obcí" },
    text: "Koľko slovenských obcí má v názve Nová Ves?\n\n17. Jedna sa volá len Nová Ves, ostatné majú prívlastok. Napríklad Lakšárska, Klátova, Diviacka, Tušická alebo Spišská, ktorá je dnes mestom.\n\nTaký názov zvyčajne vznikol, keď pri staršej obci založili novú dedinu.\n\nPoznáš niektorú z nich?\n\nZdroj: Štatistický úrad SR, zoznam obcí, vlastný výpočet",
    tagy: "#slovensko #mestovcislach #kviz #novaves #obec",
  }),
  // Koniec videí 1. až 14. 3. 2027

  'fakticka/plna-sala': () => ({
    obraz: { typ: 'zaciatok', pohyb: 'sala', cislo: ["Len 49-krát", "bolo v sále všetkých 150 poslancov"], velkost: 150, velkostVety: 54, veta: "Zo 4 842 hlasovaní od októbra 2023", zaver: "Podarilo sa to len v piatich dňoch.", otazka: "Čakali by ste viac alebo menej?", zdroj: "Zdroj: nrsr.sk, stav k 15. 12. 2026" },
    text: "Všetkých 150 poslancov bolo prítomných len pri 49 zo 4 842 hlasovaní od októbra 2023.\n\nPodarilo sa to v piatich dňoch. Najviac takých hlasovaní, 23, bolo 1. decembra 2026.\n\nČakali by ste viac alebo menej?\n\nZdroj: hlasovania Národnej rady na nrsr.sk, stav k 15. 12. 2026, prezentácie sa nepočítajú",
    tagy: "#slovensko #parlament #narodnarada #hlasovanie #cisla",
  }),
  'fakticka/styri-symboly': () => ({
    obraz: { typ: 'kviz3d', scena: ['f2-sym-0', 'f2-sym'], posun: -190, nadpis: "Koľko štátnych symbolov má Slovensko?", velkostNadpisu: 84, moznosti: ["Dva", "Tri", "Štyri"], spravna: 2, vysvetlenie: "Znak, vlajka, pečať a hymna.", zdroj: "Zdroj: Ústava SR, čl. 8" },
    text: "Koľko štátnych symbolov má Slovenská republika?\n\nŠtyri: štátny znak, štátnu vlajku, štátnu pečať a štátnu hymnu. Vymenúva ich ústava v článku 8.\n\nNa ktorý by ste zabudli?\n\nZdroj: Ústava SR, čl. 8",
    tagy: "#slovensko #parlament #kviz #ustava #symboly",
  }),
  'fakticka/volebne-hodiny': () => ({
    obraz: { typ: 'kviz3d', scena: ['f2-hod-0', 'f2-hod'], posun: -205, nadpis: "Do koľkej sú otvorené volebné miestnosti?", velkostNadpisu: 84, moznosti: ["Do 20.00", "Do 22.00", "Do polnoci"], spravna: 1, vysvetlenie: "Volí sa v sobotu od 7.00 do 22.00.", zdroj: "Zdroj: zákon č. 180/2014 Z. z., § 20" },
    text: "Dokedy sa dá prísť voliť?\n\nVolí sa v jeden deň, v sobotu od 7.00 do 22.00. Ak si to vyžadujú miestne podmienky, starosta môže začiatok posunúť na skoršiu hodinu, najviac o dve hodiny.\n\nChodíte voliť ráno alebo večer?\n\nZdroj: zákon č. 180/2014 Z. z., § 20 ods. 3",
    tagy: "#slovensko #parlament #kviz #volby #hlasovanie",
  }),
  'fakticka/rokovanie-po-polnoci': () => ({
    obraz: { typ: 'zaciatok', pohyb: 'noc', cislo: ["V 9 nociach", "rečnili poslanci po polnoci"], velkost: 150, veta: "Od októbra 2023 do decembra 2026", zaver: "Zaznamenali to prepisy rozpravy.", otazka: "Dokážete o polnoci ešte sústredene počúvať?", zdroj: "Zdroj: prepisy rozpravy, nrsr.sk, december 2026" },
    text: "Od októbra 2023 pokračovala rozprava v parlamente po polnoci v deviatich nociach.\n\nSpočítali sme to z časov jednotlivých vystúpení v prepisoch Národnej rady.\n\nDokážete o polnoci ešte sústredene počúvať?\n\nZdroj: prepisy rozpravy na nrsr.sk, december 2026",
    tagy: "#slovensko #parlament #narodnarada #rozprava #noc",
  }),
  'fakticka/spravodajca': () => ({
    obraz: { typ: 'scena', scena: ['f2-spr-0', 'f2-spr'], posun: 60, nadpis: "Kto hovorí hneď po autorovi zákona?", velkostNadpisu: 86, vy: 1385, veta: "Spravodajca. Určí ho gestorský výbor.", zaver: "Povie, ako návrh vidí výbor.", zdroj: "Zdroj: zákon č. 350/1996 Z. z., § 26 a 46" },
    text: "Keď sa v parlamente začne prerokúvať zákon, ako prvý hovorí jeho navrhovateľ. A po ňom?\n\nSpravodajca. Je to poslanec, ktorého určí gestorský výbor, teda výbor, ktorý má návrh na starosti. Musí byť v sále počas celej rozpravy.\n\nPočuli ste už o tejto úlohe?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 26, 27 a 46",
    tagy: "#slovensko #parlament #narodnarada #zakony #vybor",
  }),
  'fakticka/asistenti-poslanca': () => ({
    obraz: { typ: 'kviz3d', scena: ['f2-asi-0', 'f2-asi'], posun: -215, nadpis: "Koľko asistentov môže mať poslanec?", velkostNadpisu: 86, moznosti: ["Jedného", "Najviac troch", "Najviac piatich"], spravna: 1, vysvetlenie: "Asistent pracuje len pre jedného poslanca.", zdroj: "Zdroj: zákon č. 120/1993 Z. z., § 4a" },
    text: "Koľko asistentov môže mať poslanec Národnej rady?\n\nNajviac troch. Asistent musí byť bezúhonný, mať aspoň úplné stredné vzdelanie a môže pracovať len pre jedného poslanca. Zmluvu s ním uzatvára Kancelária Národnej rady.\n\nTipli ste si správne?\n\nZdroj: zákon č. 120/1993 Z. z. o platových pomeroch, § 4a ods. 2",
    tagy: "#slovensko #parlament #kviz #narodnarada #poslanci",
  }),
  'fakticka/potlesk-v-sale': () => ({
    obraz: { typ: 'zaciatok', pohyb: 'potlesk', cislo: ["5 108-krát", "zapísali v parlamente potlesk"], veta: "Od októbra 2023 do decembra 2026", zaver: "Niekedy aj dlhotrvajúci či\u00a0búrlivý.", otazka: "Kedy ste naposledy tlieskali vy?", zdroj: "Zdroj: prepisy rozpravy, nrsr.sk, december 2026" },
    text: "V prepisoch z Národnej rady je potlesk zapísaný 5 108-krát. Počítali sme od októbra 2023 do decembra 2026.\n\nZapisovatelia pritom rozlišujú aj dlhotrvajúci či búrlivý potlesk.\n\nKedy ste naposledy tlieskali vy?\n\nZdroj: prepisy rozpravy na nrsr.sk, vlastný výpočet, december 2026",
    tagy: "#slovensko #parlament #narodnarada #rozprava #cisla",
  }),
  'fakticka/volebna-kaucia': () => ({
    obraz: { typ: 'kviz3d', scena: ['f2-kau-0', 'f2-kau'], posun: -190, nadpis: "Od koľkých percent hlasov sa strane vráti kaucia?", velkostNadpisu: 78, moznosti: ["Od 2 %", "Od 3 %", "Od 5 %"], spravna: 0, vysvetlenie: "Menej ako 2 %? Peniaze ostanú štátu.", zdroj: "Zdroj: zákon č. 180/2014 Z. z., § 50" },
    text: "Strana, ktorá chce kandidovať do parlamentu, musí zložiť kauciu. Je to 25-násobok priemernej mesačnej mzdy.\n\nPeniaze sa jej vrátia, ak získa aspoň 2 % hlasov. Inak ostanú v štátnom rozpočte.\n\nTipli ste si správne?\n\nZdroj: zákon č. 180/2014 Z. z., § 50, v znení od 1. 1. 2027",
    tagy: "#slovensko #parlament #kviz #volby #kaucia",
  }),
  'fakticka/volby-v-piatok': () => ({
    obraz: { typ: 'kviz3d', scena: ['f2-pia-0', 'f2-pia'], posun: -190, nadpis: "Kde sa vo voľbách do parlamentu volí už v piatok?", velkostNadpisu: 78, moznosti: ["V nemocniciach", "V malých obciach", "Na úradoch v Amerike"], spravna: 2, vysvetlenie: "Na slovenských zastupiteľských úradoch.", zdroj: "Zdroj: zákon č. 180/2014 Z. z., § 20 ods. 4" },
    text: "Voľby do parlamentu sú v sobotu. Na jednom mieste sa však začína už v piatok.\n\nSú to slovenské zastupiteľské úrady v štátoch Ameriky. Volí sa tam v piatok od 15.00 do 22.00 a v sobotu od 6.00 do 14.00 miestneho času. V ostatných štátoch sa na úradoch volí v sobotu od 6.00 do 21.00.\n\nVolili ste už v zahraničí?\n\nZdroj: zákon č. 180/2014 Z. z., § 20 ods. 4, v znení od 1. 1. 2027",
    tagy: "#slovensko #parlament #kviz #volby #zahranicie",
  }),
  'fakticka/hymna-slohy': () => ({
    obraz: { typ: 'kviz3d', scena: ['f2-hym-0', 'f2-hym'], posun: -230, nadpis: "Koľko slôh piesne tvorí našu hymnu?", velkostNadpisu: 86, moznosti: ["Jedna", "Prvé dve", "Všetky"], spravna: 1, vysvetlenie: "Prvé dve slohy piesne Nad Tatrou sa blýska.", zdroj: "Zdroj: zákon č. 63/1993 Z. z., § 13" },
    text: "Štátnou hymnou nie je celá pieseň Nad Tatrou sa blýska, len jej prvé dve slohy.\n\nHrá sa alebo spieva napríklad pri štátnych sviatkoch, pamätných dňoch a výročiach.\n\nViete ich obe naspamäť?\n\nZdroj: zákon č. 63/1993 Z. z. o štátnych symboloch, § 13",
    tagy: "#slovensko #parlament #kviz #hymna #symboly",
  }),
  'fakticka/gestorsky-vybor': () => ({
    obraz: { typ: 'scena', scena: ['f2-ges-0', 'f2-ges'], posun: 25, nadpis: "Čo je gestorský výbor?", velkostNadpisu: 96, vy: 1385, veta: "Výbor, ktorý má návrh zákona na starosti.", zaver: "Navrhne ho predseda Národnej rady.", zdroj: "Zdroj: zákon č. 350/1996 Z. z., § 71 a 79" },
    text: "Každý návrh zákona môžu prerokovať viaceré výbory. Jeden z nich je však hlavný a volá sa gestorský.\n\nNavrhne ho predseda Národnej rady, keď návrh prideľuje výborom. Gestorský výbor rokuje o návrhu ako posledný a pripraví spoločnú správu pre plénum.\n\nPočuli ste už toto slovo?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 71 a 79",
    tagy: "#slovensko #parlament #narodnarada #vybor #zakony",
  }),
  'fakticka/desat-minut': () => ({
    obraz: { typ: 'scena', scena: ['f2-min-0', 'f2-min'], posun: 60, nadpis: "Koľko času má autor zákona na úvodnú reč?", velkostNadpisu: 82, vy: 1385, veta: "Najviac 10 minút. Rovnako aj spravodajca.", zaver: "Potom predsedajúci otvorí rozpravu.", zdroj: "Zdroj: zákon č. 350/1996 Z. z., § 26" },
    text: "Navrhovateľ zákona má na úvodné vystúpenie najviac desať minút. Rovnako dlho môže hovoriť aj spravodajca výboru, ktorý vystúpi po ňom.\n\nAž potom predsedajúci otvorí rozpravu.\n\nStačilo by vám desať minút na vysvetlenie nového zákona?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 26 ods. 1",
    tagy: "#slovensko #parlament #narodnarada #rozprava #zakony",
  }),
  'fakticka/kandidatka-150': () => ({
    obraz: { typ: 'kviz3d', scena: ['f2-kan-0', 'f2-kan'], posun: -185, nadpis: "Koľko ľudí môže strana dať na kandidátku?", velkostNadpisu: 82, moznosti: ["Najviac 100", "Najviac 150", "Bez obmedzenia"], spravna: 1, vysvetlenie: "Toľko, koľko je kresiel v parlamente.", zdroj: "Zdroj: zákon č. 180/2014 Z. z., § 50 ods. 5" },
    text: "Koľko kandidátov môže mať strana vo voľbách do parlamentu?\n\nNajviac 150, teda toľko, koľko je poslaneckých kresiel. Platí to aj pre koalíciu viacerých strán.\n\nČítate kandidátku až do konca?\n\nZdroj: zákon č. 180/2014 Z. z., § 50 ods. 5",
    tagy: "#slovensko #parlament #kviz #volby #kandidati",
  }),
  'fakticka/pokuta-za-hlas': () => ({
    obraz: { typ: 'scena', scena: ['f2-pok-0', 'f2-pok'], posun: 50, nadpis: "Čo hrozí poslancovi, ktorý hlasuje za iného?", velkostNadpisu: 80, vy: 1385, veta: "Pokarhanie a pokuta 1 000 eur.", zaver: "Navrhne ju mandátový a imunitný výbor.", zdroj: "Zdroj: zákon č. 350/1996 Z. z., § 139 ods. 2" },
    text: "Poslanec môže hlasovať len sám za seba.\n\nAk mandátový a imunitný výbor zistí, že hlasoval za iného poslanca, odporučí Národnej rade, aby mu udelila pokarhanie a pokutu 1 000 eur.\n\nJe to podľa vás primerané?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 139 ods. 2",
    tagy: "#slovensko #parlament #narodnarada #hlasovanie #pravidla",
  }),
  'fakticka/otazniky': () => ({
    obraz: { typ: 'kviz3d', pohyb: 'otazniky', scena: ['f2-ota-0', 'f2-ota'], posun: -190, nadpis: "Koľko otáznikov je v prepisoch z parlamentu?", velkostNadpisu: 82, moznosti: ["Asi 6-tisíc", "Asi 56-tisíc", "Asi 560-tisíc"], spravna: 1, vysvetlenie: "Presne 55 901 od októbra 2023.", zdroj: "Zdroj: prepisy rozpravy, nrsr.sk, december 2026" },
    text: "V prepisoch vystúpení z Národnej rady je 55 901 otáznikov. Počítali sme od októbra 2023 do decembra 2026.\n\nKoľko z tých otázok malo podľa vás odpoveď?\n\nZdroj: prepisy rozpravy na nrsr.sk, vlastný výpočet, december 2026",
    tagy: "#slovensko #parlament #kviz #narodnarada #rozprava",
  }),
  'fakticka/dovodova-sprava': () => ({
    obraz: { typ: 'scena', scena: ['f2-dov-0', 'f2-dov'], posun: 60, nadpis: "Čo musí byť pri každom návrhu zákona?", velkostNadpisu: 84, vy: 1385, veta: "Dôvodová správa. Vysvetľuje, prečo ho treba.", zaver: "Má všeobecnú a osobitnú časť.", zdroj: "Zdroj: zákony č. 350/1996 a 400/2015 Z. z." },
    text: "Ku každému návrhu zákona patrí dôvodová správa.\n\nVšeobecná časť opisuje súčasný stav a vysvetľuje, prečo je zmena potrebná. Osobitná časť zdôvodňuje jednotlivé ustanovenia.\n\nPrečítali ste si už niekedy nejakú?\n\nZdroj: zákon č. 350/1996 Z. z., § 68, a zákon č. 400/2015 Z. z., § 7",
    tagy: "#slovensko #parlament #narodnarada #zakony #legislativa",
  }),
  'fakticka/koniec-kampane': () => ({
    obraz: { typ: 'kviz3d', scena: ['f2-kon-0', 'f2-kon'], posun: -235, nadpis: "Kedy sa pred voľbami končí kampaň?", velkostNadpisu: 88, moznosti: ["24 hodín vopred", "48 hodín vopred", "Týždeň vopred"], spravna: 1, vysvetlenie: "48 hodín predo dňom volieb.", zdroj: "Zdroj: zákon č. 181/2014 Z. z., § 2" },
    text: "Kedy sa končí volebná kampaň?\n\n48 hodín predo dňom konania volieb. Začína sa dňom, keď v Zbierke zákonov vyjde rozhodnutie o vyhlásení volieb.\n\nTipli ste si správne?\n\nZdroj: zákon č. 181/2014 Z. z. o volebnej kampani, § 2 ods. 2",
    tagy: "#slovensko #parlament #kviz #volby #kampan",
  }),
  'fakticka/vlada-styri-mesiace': () => ({
    obraz: { typ: 'scena', scena: ['f2-vla-0', 'f2-vla'], posun: 30, nadpis: "Čo prebrala vláda za štyri mesiace?", velkostNadpisu: 86, cislo: 382, velkost: 150, vy: 1385, veta: "bodov na 20 schôdzach. Stĺpec je schôdza.", zaver: "Najviac, 54, ich bolo 26. augusta 2026.", zdroj: "Zdroj: rokovania.gov.sk, 19. 8. až 16. 12. 2026" },
    text: "Od 19. augusta do 16. decembra 2026 mala vláda 20 schôdzí a na nich 382 bodov.\n\nNajviac bodov, 54, bolo na programe 26. augusta. Naopak, na jednej schôdzi sa rozhodovalo len o jedinom.\n\nPozeráte si program vlády?\n\nZdroj: programy rokovaní vlády, Úrad vlády SR, 19. 8. až 16. 12. 2026",
    tagy: "#slovensko #parlament #vlada #rozhodnutia #cisla",
  }),
  'fakticka/statna-komisia': () => ({
    obraz: { typ: 'kviz3d', scena: ['f2-sta-0', 'f2-sta'], posun: -295, nadpis: "Koľko členov má štátna volebná komisia?", velkostNadpisu: 84, moznosti: ["10", "14", "20"], spravna: 1, vysvetlenie: "Desať delegujú strany, štyroch štátne inštitúcie.", zdroj: "Zdroj: zákon č. 180/2014 Z. z., § 13" },
    text: "Štátna komisia pre voľby má 14 členov.\n\nDesať delegujú politické strany zastúpené v parlamente. Po jednom vyberú predseda Ústavného súdu, predseda Najvyššieho správneho súdu, generálny prokurátor a predseda Najvyššieho kontrolného úradu.\n\nSpočítali ste ich vo videu?\n\nZdroj: zákon č. 180/2014 Z. z., § 13",
    tagy: "#slovensko #parlament #kviz #volby #komisia",
  }),
  'fakticka/krstne-mena': () => {
    const b = body('f2-men');
    return {
      obraz: { typ: 'scena', scena: ['f2-men-0', 'f2-men'], posun: -5, nadpis: 'Ktoré krstné meno je medzi poslancami najčastejšie?', velkostNadpisu: 76, body: [["Peter", 11], ["Michal", 10], ["Ján", 10], ["Jozef", 8], ["Igor", 7], ["Richard", 7]].map(([n, p], i) => [`${n} ${p}`, 172, b['r' + i][1], '#fff']), vy: 1400, veta: 'Zo 190 poslancov od októbra 2023.', zaver: 'Peter. Medzi 190 poslancami ich je 11.', zdroj: 'Zdroj: nrsr.sk, december 2026' },
      text: 'Od októbra 2023 bolo poslancom Národnej rady 190 ľudí vrátane náhradníkov. Najčastejšie krstné meno je Peter.\n\n• Peter: 11\n• Michal a Ján: po 10\n• Jozef: 8\n• Igor a Richard: po 7\n\nJe medzi nimi aj vaše meno?\n\nZdroj: zoznam poslancov na nrsr.sk, december 2026',
      tagy: '#slovensko #parlament #narodnarada #mena #poslanci',
    };
  },
  'fakticka/nova-strana': () => ({
    obraz: { typ: 'kviz3d', scena: ['f2-pod-0', 'f2-pod'], posun: -235, nadpis: "Koľko podpisov treba na novú politickú stranu?", velkostNadpisu: 80, moznosti: ["1 000", "10 000", "100 000"], spravna: 1, vysvetlenie: "Podpísať môže každý občan od 15 rokov.", zdroj: "Zdroj: zákon č. 85/2005 Z. z., § 6" },
    text: "Kto chce založiť politickú stranu, potrebuje podpisy najmenej 10 000 občanov.\n\nPodpísať sa môže každý, kto dovŕšil 15 rokov. K podpisu treba uviesť meno, adresu trvalého pobytu a číslo občianskeho preukazu.\n\nTipli ste si správne?\n\nZdroj: zákon č. 85/2005 Z. z. o politických stranách, § 6 ods. 4",
    tagy: "#slovensko #parlament #kviz #politika #obcan",
  }),
  'fakticka/casomer': () => ({
    obraz: { typ: 'zaciatok', pohyb: 'casomer', cislo: ["2 892-krát", "zastavil rečníka časomer"], veta: "Od októbra 2023 do decembra 2026", zaver: "Po vypršaní času ho preruší.", otazka: "Zmestíte sa do času vy?", zdroj: "Zdroj: prepisy rozpravy, nrsr.sk, december 2026" },
    text: "Keď poslancovi v parlamente vyprší čas, časomer ho preruší.\n\nV prepisoch od októbra 2023 do decembra 2026 je to zapísané 2 892-krát.\n\nZmestíte sa do času, keď niečo vysvetľujete?\n\nZdroj: prepisy rozpravy na nrsr.sk, vlastný výpočet, december 2026",
    tagy: "#slovensko #parlament #narodnarada #rozprava #cisla",
  }),
  'fakticka/trojvrsie': () => ({
    obraz: { typ: 'kviz3d', scena: ['f2-tro-0', 'f2-tro'], posun: -225, nadpis: "Akej farby je trojvršie v štátnom znaku?", velkostNadpisu: 84, moznosti: ["Zelené", "Modré", "Biele"], spravna: 1, vysvetlenie: "Dvojkríž na ňom je strieborný.", zdroj: "Zdroj: Ústava SR, čl. 9" },
    text: "Akú farbu má trojvršie v slovenskom štátnom znaku?\n\nModrú. Na strednom, vyvýšenom vŕšku stojí dvojitý strieborný kríž a štít je červený.\n\nTipli ste si správne bez pozerania?\n\nZdroj: Ústava SR, čl. 9",
    tagy: "#slovensko #parlament #kviz #znak #symboly",
  }),
  'fakticka/vyhlasenie-volieb': () => ({
    obraz: { typ: 'scena', scena: ['f2-dni-0', 'f2-dni'], posun: 10, body: [['110 dní', 740, 640, '#fff']], nadpis: "Koľko dní vopred sa vyhlasujú voľby?", velkostNadpisu: 88, vy: 1385, veta: "Najneskôr 110. Každý kameň je jeden deň.", zaver: "Vyhlási ich predseda Národnej rady.", zdroj: "Zdroj: zákon č. 180/2014 Z. z., § 56" },
    text: "Voľby do parlamentu vyhlasuje predseda Národnej rady, a to najneskôr 110 dní predo dňom ich konania.\n\nCesta vo videu má presne 110 kameňov, jeden za každý deň.\n\nTipli by ste si viac alebo menej?\n\nZdroj: zákon č. 180/2014 Z. z., § 56 ods. 1",
    tagy: "#slovensko #parlament #volby #narodnarada #kalendar",
  }),
  // 1. až 14. 2. 2027, scény f3.py
  'fakticka/smiech-v-sale': () => ({
    obraz: { typ: "scena", scena: ["f3-smi-0", "f3-smi"], posun: 40, body: [["rečník", 355, 600, "#fff"], ["sála", 813, 840, "#fff"]], nadpis: "Kto sa v parlamente smeje častejšie?", velkostNadpisu: 84, vy: 1385, veta: "Rečník. Prepisy to zachytili 1 413-krát.", zaver: "Smiech v sále zapísali 430-krát.", zdroj: "Zdroj: prepisy rozpravy, nrsr.sk, k 15. 12. 2026" },
    text: "Kto sa v parlamente smeje častejšie, rečník alebo sála?\n\nZapisovatelia v prepisoch značia aj smiech. Od októbra 2023 je v nich 1 413-krát poznámka, že rečník niečo povedal so smiechom. Smiech v sále zapísali 430-krát.\n\nČo naposledy rozosmialo vás?\n\nZdroj: prepisy rozpravy na nrsr.sk k 15. 12. 2026, vlastný výpočet",
    tagy: "#slovensko #parlament #narodnarada #rozprava #smiech",
  }),
  'fakticka/kolko-ministerstiev': () => ({
    obraz: { typ: "kviz3d", scena: ["f3-min-0", "f3-min"], posun: -185, nadpis: "Koľko ministerstiev má Slovensko?", velkostNadpisu: 86, moznosti: ["13", "15", "17"], spravna: 1, vysvetlenie: "Na čele každého je člen vlády.", zdroj: "Zdroj: zákon č. 575/2001 Z. z., § 3" },
    text: "Koľko ministerstiev má Slovensko?\n\nPätnásť. Vymenúva ich zákon o organizácii činnosti vlády a na čele každého je člen vlády.\n\nKoľko z nich by ste vymenovali spamäti?\n\nZdroj: zákon č. 575/2001 Z. z., § 3",
    tagy: "#slovensko #parlament #kviz #vlada #ministerstvo",
  }),
  'fakticka/overovatel': () => ({
    obraz: { typ: "scena", scena: ["f3-ove-0", "f3-ove"], posun: 50, nadpis: "Kto dáva pozor na správnosť hlasovania?", velkostNadpisu: 82, vy: 1385, veta: "Overovatelia Národnej rady.", zaver: "Podpisujú aj uznesenia parlamentu.", zdroj: "Zdroj: zákon č. 350/1996 Z. z., § 62" },
    text: "Kto v parlamente dohliada na to, či hlasovanie prebehlo správne?\n\nOverovatelia Národnej rady. Zodpovedajú aj za správnosť zápisníc zo schôdzí a podpisujú uznesenia. Keď je o výsledku pochybnosť, môžu hlasy spočítať.\n\nPočuli ste už o tejto úlohe?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 62",
    tagy: "#slovensko #parlament #narodnarada #hlasovanie #vedeliste",
  }),
  'fakticka/posledny-clanok-ustavy': () => ({
    obraz: { typ: "kviz3d", scena: ["f3-cla-0", "f3-cla"], posun: -160, nadpis: "Aké číslo má posledný článok ústavy?", velkostNadpisu: 84, moznosti: ["112", "134", "156"], spravna: 2, vysvetlenie: "Hovorí, odkedy ústava platí.", zdroj: "Zdroj: Ústava SR, čl. 156" },
    text: "Aké číslo má posledný článok slovenskej ústavy?\n\nJe to 156. Hovorí o tom, kedy ústava nadobudla účinnosť. Pribudli k nej aj články s písmenom, napríklad 7a, a tie toto číslo nezvýšili.\n\nČítali ste niekedy celú ústavu?\n\nZdroj: Ústava Slovenskej republiky č. 460/1992 Zb., čl. 156",
    tagy: "#slovensko #parlament #kviz #ustava #vedeliste",
  }),
  'fakticka/zviera-v-parlamente': () => ({
    obraz: { typ: "scena", scena: ["f3-zvi-0", "f3-zvi"], posun: 60, body: [["medveď 1 179", 171, 540, "#ffd27a"], ["pes 344", 363, 923, "#fff"], ["kôň 265", 540, 907, "#fff"], ["vlk 212", 716, 954, "#fff"], ["krava 178", 891, 994, "#fff"]], nadpis: "Ktoré zviera zaznelo v parlamente najčastejšie?", velkostNadpisu: 78, vy: 1385, veta: "Medveď. Viac ako tisíckrát.", zaver: "Vlk je až štvrtý.", zdroj: "Zdroj: prepisy rozpravy, nrsr.sk, k 15. 12. 2026" },
    text: "Ktoré zviera spomínajú rečníci v parlamente najčastejšie?\n\nMedveďa. Od októbra 2023 zaznel 1 179-krát.\n\n• medveď: 1 179\n• pes: 344\n• kôň: 265\n• vlk: 212\n• krava: 178\n\nSlová rátame vo všetkých pádoch. Zdrobneniny, priezviská a názvy nerátame. Tipli by ste si medveďa?\n\nZdroj: prepisy rozpravy na nrsr.sk k 15. 12. 2026, vlastný výpočet",
    tagy: "#slovensko #parlament #narodnarada #medved #cisla",
  }),
  'fakticka/statny-smutok': () => ({
    obraz: { typ: "kviz3d", scena: ["f3-smu-0", "f3-smu"], posun: -235, nadpis: "Kto vyhlasuje štátny smútok?", velkostNadpisu: 90, moznosti: ["Prezident", "Vláda", "Parlament"], spravna: 1, vysvetlenie: "Vlajky vtedy spúšťajú do pol žrde.", zdroj: "Zdroj: zákon č. 63/1993 Z. z., § 8 a 9a" },
    text: "Kto vyhlasuje štátny smútok?\n\nVláda. Vyhlási ho pri úmrtí prezidenta, predsedu Národnej rady alebo predsedu vlády. Môže tak urobiť aj po tragédii, ktorá otriasla celou spoločnosťou.\n\nŠtátna vlajka sa vtedy spúšťa do pol žrde.\n\nTipli ste si správne?\n\nZdroj: zákon č. 63/1993 Z. z. o štátnych symboloch, § 8 a 9a",
    tagy: "#slovensko #parlament #kviz #vlada #vlajka",
  }),
  'fakticka/statny-tajomnik': () => ({
    obraz: { typ: "scena", scena: ["f3-sta-0", "f3-sta"], posun: 50, nadpis: "Kto zastupuje ministra?", velkostNadpisu: 96, vy: 1385, veta: "Štátny tajomník. Vymenúva ho vláda.", zaver: "Na vláde má len poradný hlas.", zdroj: "Zdroj: zákon č. 575/2001 Z. z., § 4" },
    text: "Kto zastupuje ministra, keď nemôže prísť?\n\nŠtátny tajomník. Vymenúva a odvoláva ho vláda na návrh ministra. Keď zastupuje ministra na rokovaní vlády, má len poradný hlas.\n\nVedeli ste, čo táto funkcia znamená?\n\nZdroj: zákon č. 575/2001 Z. z. o organizácii činnosti vlády, § 4",
    tagy: "#slovensko #parlament #vlada #minister #vedeliste",
  }),
  'fakticka/mesto-v-parlamente': () => ({
    obraz: { typ: "scena", scena: ["f3-mes-0", "f3-mes"], posun: 60, body: [["Bratislava 1 890", 240, 765, "#ffd27a"], ["Košice 986", 891, 828, "#fff"], ["Prešov 431", 742, 874, "#fff"], ["B. Bystrica 276", 540, 1014, "#fff"], ["Nitra 164", 343, 1106, "#fff"], ["Žilina 169", 442, 872, "#fff"]], nadpis: "Ktoré mesto zaznelo v parlamente najčastejšie?", velkostNadpisu: 78, vy: 1385, veta: "Bratislava. Druhé sú Košice, tretí je Prešov.", zaver: "Takmer dvakrát častejšie než Košice.", zdroj: "Zdroj: prepisy rozpravy, nrsr.sk, k 15. 12. 2026" },
    text: "Ktoré mesto spomínajú v parlamente najčastejšie?\n\n• Bratislava: 1 890\n• Košice: 986\n• Prešov: 431\n• Banská Bystrica: 276\n• Žilina: 169\n• Nitra: 164\n\nRátame názov mesta vo všetkých tvaroch od októbra 2023.\n\nNájdete vo výbere svoje mesto?\n\nZdroj: prepisy rozpravy na nrsr.sk k 15. 12. 2026, vlastný výpočet",
    tagy: "#slovensko #parlament #narodnarada #mesta #cisla",
  }),
  'fakticka/kolko-komor': () => ({
    obraz: { typ: "kviz3d", scena: ["f3-kom-0", "f3-kom"], posun: -205, nadpis: "Koľko komôr má náš parlament?", velkostNadpisu: 88, moznosti: ["Jednu", "Dve", "Tri"], spravna: 0, vysvetlenie: "Senát na Slovensku nemáme.", zdroj: "Zdroj: Ústava SR, čl. 72 a 73" },
    text: "Koľko komôr má slovenský parlament?\n\nJednu. Národná rada má 150 poslancov a je jediným ústavodarným a zákonodarným orgánom. V niektorých krajinách, napríklad v Česku či Poľsku, je popri nej aj senát.\n\nTipli ste si správne?\n\nZdroj: Ústava Slovenskej republiky, čl. 72 a 73",
    tagy: "#slovensko #parlament #kviz #narodnarada #ustava",
  }),
  'fakticka/generalny-prokurator': () => ({
    obraz: { typ: "kviz3d", scena: ["f3-pro-0", "f3-pro"], posun: -240, nadpis: "Kto vymenúva generálneho prokurátora?", velkostNadpisu: 80, moznosti: ["Vláda", "Prezident", "Minister spravodlivosti"], spravna: 1, vysvetlenie: "Navrhuje ho Národná rada.", zdroj: "Zdroj: Ústava SR, čl. 150" },
    text: "Kto vymenúva generálneho prokurátora?\n\nPrezident, a to na návrh Národnej rady. Rovnako ho aj odvoláva.\n\nGenerálny prokurátor stojí na čele prokuratúry, ktorá chráni práva a zákonom chránené záujmy ľudí aj štátu.\n\nTipli ste si správne?\n\nZdroj: Ústava Slovenskej republiky, čl. 149 a 150",
    tagy: "#slovensko #parlament #kviz #prezident #ustava",
  }),
  'fakticka/demisia': () => ({
    obraz: { typ: "scena", scena: ["f3-dem-0", "f3-dem"], posun: 55, nadpis: "Čo sa stane, keď premiér podá demisiu?", velkostNadpisu: 82, vy: 1385, veta: "Končí celá vláda, nielen on.", zaver: "Pracuje ďalej, kým nepríde nová.", zdroj: "Zdroj: Ústava SR, čl. 115 až 117" },
    text: "Demisia je odstúpenie z funkcie. Člen vlády ju podáva prezidentovi.\n\nKeď ju podá predseda vlády, podáva ju celá vláda. Prezident ju potom poverí, aby pracovala až do vymenovania novej.\n\nVláda podá demisiu aj vždy po ustanovujúcej schôdzi nového parlamentu.\n\nVedeli ste to?\n\nZdroj: Ústava Slovenskej republiky, čl. 115 až 117",
    tagy: "#slovensko #parlament #vlada #demisia #ustava",
  }),
  'fakticka/najdlhsie-slovo': () => ({
    obraz: { typ: "scena", scena: ["f3-slo-0", "f3-slo"], posun: 40, nadpis: "Aké najdlhšie slovo zaznelo v parlamente?", velkostNadpisu: 82, vy: 1385, veta: "Má 26 písmen.", zaver: "Skúste ho povedať nahlas.", zdroj: "Zdroj: prepisy rozpravy, nrsr.sk, k 15. 12. 2026" },
    text: "Najdlhšie slovo, ktoré sme našli v prepisoch z parlamentu od októbra 2023, má 26 písmen: najkonkurencieschopnejších.\n\nHľadali sme jedno slovo bez spojovníka, číslovky vypísané slovom nerátame.\n\nPoznáte ešte dlhšie slovenské slovo?\n\nZdroj: prepisy rozpravy na nrsr.sk k 15. 12. 2026, vlastný výpočet",
    tagy: "#slovensko #parlament #narodnarada #slovencina #slova",
  }),
  'fakticka/sidlo-ustavneho-sudu': () => ({
    obraz: { typ: "kviz3d", scena: ["f3-usu-0", "f3-usu"], posun: -215, nadpis: "V ktorom meste sídli Ústavný súd?", velkostNadpisu: 86, moznosti: ["Bratislava", "Banská Bystrica", "Košice"], spravna: 2, vysvetlenie: "Sídlo mu určuje zákon.", zdroj: "Zdroj: zákon č. 314/2018 Z. z., § 2" },
    text: "V ktorom meste sídli Ústavný súd Slovenskej republiky?\n\nV Košiciach. Sídlo má určené priamo v zákone. Súd rozhoduje napríklad o tom, či sú zákony v súlade s ústavou.\n\nTipli ste si správne?\n\nZdroj: zákon č. 314/2018 Z. z. o Ústavnom súde, § 2; Ústava SR, čl. 125",
    tagy: "#slovensko #parlament #kviz #kosice #ustavnysud",
  }),
  'fakticka/parlamentna-tlac': () => ({
    obraz: { typ: "scena", scena: ["f3-tla-0", "f3-tla"], posun: 45, nadpis: "Čo je parlamentná tlač?", velkostNadpisu: 96, vy: 1385, veta: "Číslo, pod ktorým návrh nájdete.", zaver: "Dostanú ho všetci poslanci.", zdroj: "Zdroj: zákon č. 350/1996 Z. z., § 26" },
    text: "Pri návrhoch zákonov často vidíte slová „parlamentná tlač“ a číslo. Čo to znamená?\n\nKaždý návrh podaný do parlamentu označí Kancelária Národnej rady číslom a doručí ho všetkým poslancom. Podľa čísla sa dá návrh ľahko nájsť.\n\nVšimli ste si už toto označenie?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 26",
    tagy: "#slovensko #parlament #narodnarada #zakony #vedeliste",
  }),
  'fakticka/volebne-prieskumy': () => ({
    obraz: { typ: "kviz3d", scena: ["f3-pri-0", "f3-pri"], posun: -240, nadpis: "Odkedy sa pred voľbami nesmú zverejniť prieskumy?", velkostNadpisu: 76, moznosti: ["Týždeň predtým", "48 hodín predtým", "Len v deň volieb"], spravna: 1, vysvetlenie: "Zákaz trvá do konca hlasovania.", zdroj: "Zdroj: zákon č. 181/2014 Z. z., § 17" },
    text: "Odkedy sa pred voľbami nesmú zverejňovať výsledky volebných prieskumov?\n\nZákaz platí 48 hodín predo dňom volieb a v deň volieb až do skončenia hlasovania. Týka sa aj volebných ankiet.\n\nSledujete prieskumy pred voľbami?\n\nZdroj: zákon č. 181/2014 Z. z. o volebnej kampani, § 17 ods. 3",
    tagy: "#slovensko #parlament #kviz #volby #prieskum",
  }),
  'fakticka/sused-v-parlamente': () => ({
    obraz: { typ: "scena", scena: ["f3-sse-0", "f3-sse"], posun: 60, body: [["2 037", 170, 1238, "#fff"], ["2 007", 355, 1238, "#fff"], ["1 006", 540, 1238, "#fff"], ["970", 725, 1238, "#fff"], ["684", 910, 1238, "#fff"]], nadpis: "Ktorý sused zaznel v parlamente najčastejšie?", velkostNadpisu: 80, vy: 1385, veta: "Ukrajina, tesne pred Českom.", zaver: "Najmenej často Rakúsko.", zdroj: "Zdroj: prepisy rozpravy, nrsr.sk, k 15. 12. 2026" },
    text: "Ktorého zo susedov spomínajú v parlamente najčastejšie?\n\n• Ukrajina: 2 037\n• Česko: 2 007\n• Poľsko: 1 006\n• Maďarsko: 970\n• Rakúsko: 684\n\nRátame názvy krajín vo všetkých tvaroch od októbra 2023.\n\nČakali by ste iné poradie?\n\nZdroj: prepisy rozpravy na nrsr.sk k 15. 12. 2026, vlastný výpočet",
    tagy: "#slovensko #parlament #narodnarada #susedia #cisla",
  }),
  'fakticka/farby-vlajky': () => ({
    obraz: { typ: "kviz3d", scena: ["f3-vla-0", "f3-vla2"], posun: -180, nadpis: "V akom poradí idú farby na vlajke zhora?", velkostNadpisu: 82, moznosti: ["Červená, modrá, biela", "Modrá, biela, červená", "Biela, modrá, červená"], spravna: 2, vysvetlenie: "Pruhy sú rovnako široké.", zdroj: "Zdroj: zákon č. 63/1993 Z. z., § 7" },
    text: "V akom poradí idú zhora farby na slovenskej vlajke?\n\nBiela, modrá, červená. Všetky tri pruhy sú rovnako široké a na prednej časti je štátny znak.\n\nVedeli by ste ju nakresliť spamäti?\n\nZdroj: zákon č. 63/1993 Z. z. o štátnych symboloch, § 7",
    tagy: "#slovensko #parlament #kviz #vlajka #symboly",
  }),
  'fakticka/sprava-o-stave-republiky': () => ({
    obraz: { typ: "scena", scena: ["f3-spr-0", "f3-spr"], posun: 72, nadpis: "Kto podáva správu o stave republiky?", velkostNadpisu: 84, vy: 1385, veta: "Prezident. A podáva ju parlamentu.", zaver: "Určuje to ústava.", zdroj: "Zdroj: Ústava SR, čl. 102" },
    text: "Kto podáva správu o stave republiky?\n\nPrezident. Podľa ústavy podáva Národnej rade správy o stave Slovenskej republiky a o závažných politických otázkach.\n\nPočúvali ste ju už niekedy celú?\n\nZdroj: Ústava Slovenskej republiky, čl. 102 ods. 1 písm. p)",
    tagy: "#slovensko #parlament #narodnarada #prezident #ustava",
  }),
  'fakticka/co-si-vziat-k-volbam': () => ({
    obraz: { typ: "kviz3d", scena: ["f3-oby-0", "f3-oby"], posun: -200, nadpis: "Čo musíte ukázať vo volebnej miestnosti?", velkostNadpisu: 80, moznosti: ["Rodný list", "Občiansky preukaz", "Oznámenie z pošty"], spravna: 1, vysvetlenie: "Bez neho voliť nemôžete.", zdroj: "Zdroj: zákon č. 180/2014 Z. z., § 24" },
    text: "Čo si treba vziať do volebnej miestnosti?\n\nObčiansky preukaz. Volič ním preukazuje svoju totožnosť. Potom dostane hlasovací lístok a obálku. Kto totožnosť nepreukáže do skončenia hlasovania, voliť nemôže.\n\nMáte svoj preukaz platný?\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 24 ods. 2",
    tagy: "#slovensko #parlament #kviz #volby #obciansky",
  }),
  'fakticka/ratifikacia': () => ({
    obraz: { typ: "scena", scena: ["f3-rat-0", "f3-rat"], posun: 45, nadpis: "Čo je ratifikácia?", velkostNadpisu: 100, vy: 1385, veta: "Potvrdenie medzinárodnej zmluvy.", zaver: "Dôležité zmluvy najprv schváli parlament.", zdroj: "Zdroj: Ústava SR, čl. 7, 86 a 102" },
    text: "Čo je ratifikácia?\n\nZáverečné potvrdenie medzinárodnej zmluvy, ktorým sa ňou štát zaviaže. Ratifikuje ju prezident, ktorý to môže preniesť na vládu.\n\nPri dôležitých zmluvách, napríklad o ľudských právach alebo vojenských, musí najprv vysloviť súhlas Národná rada.\n\nPočuli ste už toto slovo v správach?\n\nZdroj: Ústava Slovenskej republiky, čl. 7 ods. 4, čl. 86 a 102",
    tagy: "#slovensko #parlament #narodnarada #ustava #vedeliste",
  }),
  'fakticka/sudca-ustavneho-sudu': () => ({
    obraz: { typ: "kviz3d", scena: ["f3-sud-0", "f3-sud"], posun: -240, nadpis: "Na koľko rokov je vo funkcii ústavný sudca?", velkostNadpisu: 80, moznosti: ["Na 5 rokov", "Na 12 rokov", "Doživotne"], spravna: 1, vysvetlenie: "Druhýkrát ho vymenovať nemožno.", zdroj: "Zdroj: Ústava SR, čl. 134" },
    text: "Na koľko rokov je vo funkcii sudca Ústavného súdu?\n\nNa dvanásť. Vymenúva ho prezident na návrh Národnej rady a ten istý človek ním môže byť len raz. Súd má trinásť sudcov.\n\nTipli ste si správne?\n\nZdroj: Ústava Slovenskej republiky, čl. 134",
    tagy: "#slovensko #parlament #kviz #ustava #ustavnysud",
  }),
  'fakticka/sviatky-v-praci': () => ({
    obraz: { typ: "scena", scena: ["f3-svi-0", "f3-svi"], posun: 60, nadpis: "Koľko štátnych sviatkov je pracovných?", velkostNadpisu: 84, vy: 1385, veta: "Tri zo šiestich, od septembra do novembra.", zaver: "Napríklad 17. november.", zdroj: "Zdroj: zákon č. 241/1993 Z. z., § 1 a 2" },
    text: "Štátny sviatok nemusí znamenať voľno.\n\nSlovensko má šesť štátnych sviatkov. Tri z nich sú dňami pracovného pokoja: 1. január, 5. júl a 29. august.\n\nPri zvyšných troch sa pracuje: 1. september, 28. október a 17. november.\n\nVedeli by ste povedať, čo si v tie dni pripomíname?\n\nZdroj: zákon č. 241/1993 Z. z. o štátnych sviatkoch, § 1 a 2, v znení od 29. 10. 2026",
    tagy: "#slovensko #parlament #sviatky #volno #vedeliste",
  }),
  // Doplatky na 1. až 14. februára 2027 (scény februar-1-doplatky.py). Čísla zo zoznamu liekov po 1. 2. prepočítať.
  ...Object.fromEntries([
    ['kto-lieci-migrenu', 'mig', 'neuro', -180, 'Ku komu ísť s\u00a0častou migrénou?', 88, ['Urológ', 'Dermatológ', 'Neurológ'], 2, 553, 113, 'Hlava ťa bolí tak, že ti prekáža svetlo aj hluk, a vracia sa to. Ku komu ísť?', 'Neurológ. Venuje sa chorobám mozgu a nervov a patrí k nim aj migréna.', 'Začni u svojho všeobecného lekára, na vyšetrenie ťa pošle on. Zapisuj si, kedy ťa hlava bolí a čo tomu predchádzalo, lekárovi to pomôže.\n\nNajsilnejšia bolesť hlavy v živote, ochrnutie, porucha reči alebo vedomia je dôvod volať 155.', 'Trápi migréna aj teba?', '#migrena'],
    ['kto-lieci-koleno', 'kol', 'ortoped', -195, 'Ktorý lekár sa stará o\u00a0boľavé koleno?', 86, ['Kardiológ', 'Ortopéd', 'Endokrinológ'], 1, 515, 115, 'Koleno bolí po behu, na schodoch aj v noci. Kto sa oň postará?', 'Ortopéd. Lieči kosti, kĺby, šľachy a väzy.', 'S dlhšou bolesťou začni u všeobecného lekára. Po čerstvom úraze, keď sa na nohu nevieš postaviť, choď na chirurgiu alebo úrazovú ambulanciu.', 'Čo dalo tvojmu kolenu najviac zabrať?', '#koleno'],
    ['kto-lieci-ucho', 'ucho', 'orl', -165, 'Ku komu ísť, keď ťa dlho bolí ucho?', 86, ['ORL lekár', 'Očný lekár', 'Alergológ'], 0, 354, 100, 'Ucho bolí už niekoľko dní. Ku komu ísť?', 'ORL lekár. Skratka znamená otorinolaryngológia, teda ucho, nos a hrdlo.', 'Začni u svojho všeobecného lekára, dieťa vezmi k pediatrovi. Do ucha nič nestrkaj, ani vatovú tyčinku.\n\nNáhla strata sluchu alebo opuch za uchom nepočká, k lekárovi choď ešte v ten deň.', 'Vedel si, čo znamená skratka ORL?', '#orl'],
    ['kto-lieci-pluca', 'plu', 'pneumo', -190, 'Ktorý lekár sa stará o\u00a0pľúca?', 88, ['Pneumológ', 'Hematológ', 'Nefrológ'], 0, 192, 75, 'Kašeľ trvá týždne alebo ti dochádza dych. Kto sa venuje pľúcam?', 'Pneumológ. Po starom sa mu hovorí aj pľúcny lekár.', 'Hematológ sa venuje krvi a nefrológ obličkám. S kašľom, ktorý trvá viac ako tri týždne, choď k všeobecnému lekárovi, ten rozhodne o ďalšom vyšetrení.\n\nKeď sa ti náhle zle dýcha alebo vykašliavaš krv, volaj 155.', 'Kedy si si naposledy nechal vypočuť pľúca?', '#pluca'],
    ['kto-lieci-krcove-zily', 'zil', 'angio', -185, 'Ktorý lekár sa venuje kŕčovým žilám?', 84, ['Hepatológ', 'Reumatológ', 'Angiológ'], 2, 110, 44, 'Nohy sú večer ťažké a na lýtku sa vlnia žily. Ktorý lekár sa im venuje?', 'Angiológ, lekár pre cievy.', 'Keď treba zákrok, pokračuje cievny chirurg. Hepatológ sa venuje pečeni a reumatológ kĺbom.\n\nJedna noha zrazu opuchnutá, teplá a boľavá môže znamenať zrazeninu. S tým choď k lekárovi hneď.', 'Poznal si toto slovo?', '#cievy'],
    ['co-je-fblr', 'reh', 'rehab', -205, 'Čomu sa venuje lekár so\u00a0skratkou FBLR?', 84, ['Röntgenu', 'Rehabilitácii', 'Krvi'], 1, 455, 140, 'Na dverách ambulancie visí skratka FBLR. Čo znamená?', 'Fyziatria, balneológia a liečebná rehabilitácia. Tento lekár navrhuje cvičenie, elektroliečbu aj kúpele.', 'Zájdeš k nemu napríklad po operácii, úraze alebo s bolesťou chrbta. Procedúry potom robí fyzioterapeut.', 'Bol si už na rehabilitácii?', '#rehabilitacia'],
  ].map(([id, sc, odb, posun, nadpis, velkostNadpisu, moznosti, spravna, pocet, miest, uvod, odpoved, rada, otazka, tag]) => [`doplatky/${id}`, (D) => {
    const O = D.odbory[odb];
    return {
      kontrola: O.pocet === pocet && O.miest === miest,
      obraz: { typ: 'kviz3d', scena: [`f1-${sc}-0`, `f1-${sc}`], posun, nadpis, velkostNadpisu, moznosti, spravna, vysvetlenie: `Ambulancií má ${pocet} v ${miest} mestách a obciach.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `${uvod}\n\n${odpoved} Na Slovensku má ${pocet} ambulancií v ${miest} mestách a obciach, najviac v kraji ${O.kraje[0][0].replace(/ý$/, 'om')} (${O.kraje[0][1]}) a ${O.kraje[1][0].replace(/ý$/, 'om')} (${O.kraje[1][1]}).\n\n${rada}\n\n${otazka}\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`.replace(/v kraji (\S+) \((\d+)\) a (\S+) \((\d+)\)/, 'v $1 ($2) a $3 kraji ($4)'),
      tagy: `#slovensko #doplatkyliekov #zdravie #kviz ${tag}`,
    };
  }])),
  'doplatky/kde-sa-da-rodit': (D) => {
    const P = D.februar.porodnice, m = [...new Set(P.map((x) => x.m))].sort((a, b) => a.localeCompare(b, 'sk'));
    return {
      kontrola: P.length === 42 && m.length === 40,
      obraz: { typ: 'scena', scena: ['f1-por-0', 'f1-por'], nadpis: 'Kde všade sa na Slovensku dá rodiť?', velkostNadpisu: 84, vy: 1385, veta: `V ${P.length} nemocniciach. Kočík je jedna z nich.`, zaver: `Nájdeš ich v ${m.length} mestách.`, zdroj: 'Zdroj: MZ SR, programy nemocníc 2026' },
      text: `Pôrodnícky program má na Slovensku ${P.length} nemocníc v ${m.length} mestách:\n\n${m.join(', ')}.\n\nPôrodnicu si môžeš vybrať, nemusí byť tá najbližšia. Pri rizikovom tehotenstve ti lekár odporučí väčšiu nemocnicu.\n\nV ktorej z nich si sa narodil ty?\n\nZdroj: Ministerstvo zdravotníctva SR, programy nemocníc, rok 2026, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #porodnica #mapa',
    };
  },
  'doplatky/polovica-baleni-do-eura': (D) => ({
    kontrola: D.februar.doEura > 0.5 && D.februar.doEura < 0.55,
    obraz: { typ: 'kviz3d', scena: ['f1-dop-0', 'f1-dop'], posun: -185, nadpis: 'Koľko najviac doplatíš za polovicu balení v zozname?', velkostNadpisu: 76, moznosti: ['1 euro', '5 eur', '10 eur'], spravna: 0, vysvetlenie: 'Druhá polovica balení má doplatok vyšší.', zdroj: `Zdroj: MZ SR, zoznam od ${D.zoznam.den}` },
    text: `Zoradili sme všetky balenia liekov, ktoré prepláca poisťovňa, od najnižšieho doplatku po najvyšší. Ako vyzerá prvá polovica?\n\nZa každé balenie v nej doplatíš najviac jedno euro. Pri mnohých je to rovných 0 €.\n\nAk je tvoj liek v tej drahšej polovici, spýtaj sa lekára alebo lekárnika na náhradu s rovnakou látkou.\n\nTipol si správne?\n\nZdroj: MZ SR, zoznam kategorizovaných liekov platný od ${D.zoznam.den}, vlastný výpočet`,
    tagy: '#slovensko #doplatkyliekov #lieky #kviz #doplatok',
  }),
  'doplatky/kde-lieci-onkolog': (D) => {
    const O = D.odbory.onko;
    return {
      kontrola: O.pocet === 188 && O.miest === 50,
      obraz: { typ: 'scena', scena: ['f1-onk-0', 'f1-onk'], nadpis: 'Kde má ambulanciu onkológ?', velkostNadpisu: 90, vy: 1385, veta: `V ${O.miest} mestách a obciach. Tam je stužka.`, zaver: `Ambulancií je na Slovensku ${O.pocet}.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Dnes je Svetový deň proti rakovine.\n\nKlinický onkológ má na Slovensku ${O.pocet} ambulancií v ${O.miest} mestách a obciach. Čím väčšia stužka, tým viac ich v meste je.\n\n${O.kraje.map(([n, p]) => `• ${n}: ${p}`).join('\n')}\n\nK onkológovi ťa pošle lekár. Cestu na onkologickú liečbu sanitkou ti môže navrhnúť, za ňu nedoplácaš.\n\nPošli to niekomu, kto práve potrebuje podporu.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, zákon č. 577/2004 Z. z., § 3, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #denprotirakovine #onkologia',
    };
  },
  'doplatky/velmi-caste-v-letaku': () => ({
    obraz: { typ: 'scena', scena: ['f1-vel-0', 'f1-vel'], posun: 20, nadpis: 'Čo v letáku znamená „veľmi časté“?', velkostNadpisu: 86, vy: 1385, veta: 'Účinok má viac ako jeden z desiatich ľudí.', zaver: 'Zriedkavý má menej ako jeden z tisíc.', zdroj: 'Zdroj: príbalové letáky, ŠÚKL' },
    text: 'Leták píše „veľmi časté nežiaduce účinky“. Koľko ľudí to je?\n\n• veľmi časté: viac ako 1 z 10\n• časté: najviac 1 z 10\n• menej časté: najviac 1 zo 100\n• zriedkavé: najviac 1 z 1 000\n• veľmi zriedkavé: najviac 1 z 10 000\n\nDvadsať postáv vo videu je príklad, tri z nich účinok majú. Aj pri častom účinku ho väčšina ľudí nemusí pocítiť.\n\nKeď ťa niečo v letáku vystraší, liek sám nevysaď a zavolaj lekárovi alebo lekárnikovi.\n\nČítaš leták celý?\n\nZdroj: príbalové letáky liekov, ŠÚKL',
    tagy: '#slovensko #doplatkyliekov #lieky #letak #lekarnik',
  }),
  'doplatky/najdrahsie-balenie': (D) => ({
    kontrola: D.februar.najdrahsie[0] > 300000 && D.februar.najdrahsie[0] < 320000 && D.februar.najdrahsie[1] === 0,
    obraz: { typ: 'kviz3d', scena: ['f1-naj-0', 'f1-naj'], posun: -185, nadpis: 'Koľko stojí najdrahšie balenie v zozname liekov?', velkostNadpisu: 78, moznosti: ['Vyše 3-tisíc eur', 'Vyše 30-tisíc eur', 'Vyše 300-tisíc eur'], spravna: 2, vysvetlenie: 'Pacient naň nedopláca, hradí ho poisťovňa.', zdroj: `Zdroj: MZ SR, zoznam od ${D.zoznam.den}` },
    text: `Koľko stojí najdrahšie balenie v zozname liekov, ktoré hradí poisťovňa?\n\nVyše 300-tisíc eur. Doplatok pacienta je 0 €, celú sumu platí poisťovňa z odvodov nás všetkých.\n\nTakéto lieky sú pre ľudí s vážnymi chorobami. Predpisujú ich len špecialisti a liečbu vopred schvaľuje poisťovňa.\n\nTipol si si toľko?\n\nZdroj: MZ SR, zoznam kategorizovaných liekov platný od ${D.zoznam.den}`,
    tagy: '#slovensko #doplatkyliekov #lieky #kviz #poistovna',
  }),
  'doplatky/kolko-je-latok': (D) => ({
    kontrola: D.februar.latok > 900 && D.februar.latok < 950,
    obraz: { typ: 'scena', scena: ['f1-lat-0', 'f1-lat'], posun: 40, nadpis: 'Koľko rôznych látok je v liekoch zo zoznamu?', velkostNadpisu: 80, vy: 1385, veta: 'Vyše deväťsto. Guľôčka je jedna látka.', zaver: 'Rovnaká látka býva vo viacerých liekoch.', zdroj: `Zdroj: MZ SR, zoznam od ${D.zoznam.den}` },
    text: `V zozname liekov, ktoré prepláca poisťovňa, je vyše 4 500 balení. Rôznych účinných látok a ich kombinácií je v nich však len niečo vyše 900.\n\nPrečo? Tú istú látku predáva viac výrobcov, v rôznej sile a veľkosti balenia. Názov na krabičke je iný, látka rovnaká.\n\nÚčinnú látku nájdeš na krabičke hneď pod názvom lieku. Oplatí sa ju poznať, aby si nebral to isté dvakrát.\n\nVieš, aká látka je v tvojom lieku?\n\nZdroj: MZ SR, zoznam kategorizovaných liekov platný od ${D.zoznam.den}, vlastný výpočet`,
    tagy: '#slovensko #doplatkyliekov #lieky #ucinnalatka #lekaren',
  }),
  'doplatky/zubar-len-pre-deti': (D) => {
    const O = D.odbory.detskyZubar, b = body('f1-zub');
    return {
      kontrola: O.pocet === 22 && O.miest === 10,
      obraz: { typ: 'scena', scena: ['f1-zub-0', 'f1-zub'], nadpis: 'Kde má ambulanciu zubár len pre deti?', velkostNadpisu: 84, body: O.mesta.slice(0, 2).map(([n, p]) => [`<b>${p}</b>`, b[n][0] + (n === 'Bratislava' ? 58 : 0), b[n][1] - 62, '#ffd1f0']), vy: 1385, veta: `V ${O.miest} mestách a obciach, spolu ich je ${O.pocet}.`, zaver: 'Inde deti ošetrí aj bežný zubár.', zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Detský zubár, celým názvom špecialista na detské zubné lekárstvo, má na Slovensku ${O.pocet} ambulancií:\n\n${O.mesta.map(([n, p]) => `• ${n}: ${p}`).join('\n')}\n\nAk ho nemáte nablízku, dieťa ošetrí aj bežný zubár. Prvú prehliadku netreba odkladať, najlepšie je prísť skôr, ako niečo zabolí.\n\nBojí sa tvoje dieťa zubára?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #deti #zubar',
    };
  },
  'doplatky/co-je-interakcia': () => ({
    obraz: { typ: 'scena', scena: ['f1-int-0', 'f1-int'], nadpis: 'Čo znamená slovo interakcia?', velkostNadpisu: 88, vy: 1385, veta: 'Jeden liek zmení účinok druhého.', zaver: 'Lekárovi povedz všetko, čo\u00a0užívaš.', zdroj: 'Zdroj: ŠÚKL, členenie príbalového letáka' },
    text: 'Interakcia znamená, že sa dva lieky v tele ovplyvnia. Jeden môže účinok druhého zosilniť, zoslabiť alebo pridať nežiaduci účinok.\n\nNemusí ísť len o lieky na predpis. Patria sem aj voľnopredajné lieky, bylinky, výživové doplnky a niektoré jedlá.\n\nČo pomáha:\n• maj pri sebe zoznam všetkého, čo užívaš,\n• ukáž ho každému lekárovi aj lekárnikovi,\n• v letáku si prečítaj časť „Iné lieky a…“ v druhej kapitole.\n\nMáš taký zoznam v telefóne?\n\nZdroj: ŠÚKL, členenie príbalového letáka',
    tagy: '#slovensko #doplatkyliekov #lieky #letak #lekarnik',
  }),
  'doplatky/co-znamena-rp': () => ({
    obraz: { typ: 'kviz3d', scena: ['f1-rp-0', 'f1-rp'], posun: -215, nadpis: 'Na recepte býva skratka Rp. Čo\u00a0znamená?', velkostNadpisu: 82, moznosti: ['Recept platí', 'Vezmi', 'Rýchla pomoc'], spravna: 1, vysvetlenie: 'Z latinského recipe. Je to odkaz pre lekárnika.', zdroj: 'Zdroj: latinské recipe, teda „vezmi“' },
    text: 'Skratka Rp. sa na recepty píše celé stáročia. Čo znamená?\n\n„Vezmi.“ Pochádza z latinského slova recipe. Lekár ňou kedysi hovoril lekárnikovi, aby vzal vymenované prísady a liek z nich pripravil. Od toho istého slova máme aj recept.\n\nDnes chodí väčšina receptov elektronicky a papier k nim netreba.\n\nTipol si správne?\n\nZdroj: latinské recipe, rozkazovací spôsob slovesa recipere (vziať, prijať)',
    tagy: '#slovensko #doplatkyliekov #lekaren #kviz #recept',
  }),
  'doplatky/kde-robia-ct': (D) => {
    const O = D.odbory.ct, b = body('f1-ct');
    return {
      kontrola: O.pocet === 68 && O.miest === 33 && O.mesta[0][1] === 12 && O.mesta[1][1] === 8 && O.mesta[2][1] === 7,
      obraz: { typ: 'scena', scena: ['f1-ct-0', 'f1-ct'], nadpis: 'Kam sa chodí na\u00a0CT vyšetrenie?', velkostNadpisu: 88, body: O.mesta.slice(0, 3).map(([n, p]) => [`<b>${p}</b>`, b[n][0] + (n === 'Bratislava' ? 58 : 0), b[n][1] - 34, '#ffd27a']), vy: 1385, veta: 'Každý prstenec je jedno pracovisko.', zaver: `Spolu ich je ${O.pocet} v ${O.miest} mestách.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Na počítačovú tomografiu, teda CT, sa na Slovensku chodí do ${O.miest} miest. Pracovísk je spolu ${O.pocet}:\n\n${O.mesta.slice(0, 5).map(([n, p]) => `• ${n}: ${p}`).join('\n')}\n\nČo je iné ako pri magnetickej rezonancii? CT používa röntgenové žiarenie a trvá kratšie. Na vyšetrenie ťa pošle lekár.\n\nPovedz vopred, ak si tehotná, máš choré obličky alebo alergiu na kontrastnú látku.\n\nBol si už na CT?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #ct #vysetrenie',
    };
  },
  'doplatky/lieky-bez-nahrady': (D) => ({
    kontrola: D.februar.jediny / D.zoznam.spolu > 0.33 && D.februar.jediny / D.zoznam.spolu < 0.37,
    obraz: { typ: 'scena', scena: ['f1-nah-0', 'f1-nah'], nadpis: 'Má každý liek v zozname lacnejšiu náhradu?', velkostNadpisu: 80, vy: 1385, veta: 'Nie. Asi tretina balení nemá dvojníka.', zaver: 'Ostatné sa oplatí porovnať.', zdroj: `Zdroj: MZ SR, zoznam od ${D.zoznam.den}` },
    text: `„Nemáte niečo lacnejšie?“ Pri mnohých liekoch lekárnik náhradu ponúkne, no nie pri všetkých.\n\nAsi tretina balení, ktoré prepláca poisťovňa, je v zozname jediná svojho druhu. Niet pri nich iné balenie s rovnakou látkou, silou a veľkosťou.\n\nPri zvyšných dvoch tretinách je na výber a doplatky sa môžu líšiť.\n\nO výmene lieku sa vždy poraď s lekárom alebo lekárnikom.\n\nPýtaš sa v lekárni na náhradu?\n\nZdroj: MZ SR, zoznam kategorizovaných liekov platný od ${D.zoznam.den}, vlastný výpočet`,
    tagy: '#slovensko #doplatkyliekov #lieky #nahrada #lekaren',
  }),
  'doplatky/co-je-biologicky-liek': () => ({
    obraz: { typ: 'scena', scena: ['f1-bio-0', 'f1-bio'], posun: 20, nadpis: 'Čo je to biologický liek?', velkostNadpisu: 94, vy: 1385, veta: 'Jeho účinnú látku vytvorili živé bunky.', zaver: 'Nie je to liek z byliniek.', zdroj: 'Zdroj: EMA a Európska komisia' },
    text: 'Slovo „biologický“ tu neznamená z prírody ani z byliniek.\n\nBiologický liek má účinnú látku, ktorú vytvorili živé bunky alebo organizmy. Často sú to veľké bielkoviny, oveľa zložitejšie než látka v bežnej tabletke. Pomáhajú napríklad pri niektorých zápalových a nádorových chorobách.\n\nKeď originálnemu lieku skončí ochrana, môže prísť podobný biologický liek. Aj ten musí dokázať rovnakú kvalitu, bezpečnosť a účinnosť.\n\nPočul si o nich už?\n\nZdroj: Európska agentúra pre lieky a Európska komisia, informácie pre pacientov o biologicky podobných liekoch',
    tagy: '#slovensko #doplatkyliekov #lieky #biologickaliecba #ema',
  }),
  'doplatky/reprodukcna-medicina': (D) => {
    const O = D.odbory.repro, b = body('f1-rep');
    return {
      kontrola: O.pocet === 27 && O.miest === 9,
      obraz: { typ: 'scena', scena: ['f1-rep-0', 'f1-rep'], nadpis: 'Kam ísť, keď sa\u00a0nedarí počať dieťa?', velkostNadpisu: 84, body: O.mesta.slice(0, 1).map(([n, p]) => [`<b>${p}</b>`, b[n][0] + (n === 'Bratislava' ? 58 : 0), b[n][1] - 62, '#ffb0cf']), vy: 1385, veta: `Reprodukčnú medicínu nájdeš v ${O.miest} mestách.`, zaver: `Ambulancií je spolu ${O.pocet}.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Keď sa bábätko nedarí, nie ste v tom sami. Ambulancie reprodukčnej medicíny sú na Slovensku v ${O.miest} mestách a je ich ${O.pocet}:\n\n${O.mesta.map(([n, p]) => `• ${n}: ${p}`).join('\n')}\n\nPrvý krok býva rozhovor s gynekológom, muž sa môže obrátiť na urológa. Vyšetrenie sa týka oboch.\n\nNa podmienky úhrady sa pýtaj svojej poisťovne ešte pred začiatkom liečby.\n\nPošli to niekomu, komu to môže pomôcť.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #rodina #babatko',
    };
  },
  'doplatky/darca-krvi-vaha': () => ({
    obraz: { typ: 'kvizFilm', film: { dir: `${process.env.GRAFIKA ?? '/tmp/grafika'}/film-krv`, n: 390 }, hak: 'Môžeš darovať krv?', nadpis: 'Koľko musíš aspoň vážiť?', moznosti: ['40 kilogramov', '50 kilogramov', '60 kilogramov'], odpoved: 'Aspoň 50 kg', vysvetlenie: 'Treba byť aj zdravý a mať aspoň 18\u00a0rokov.', zdroj: 'Zdroj: Slovenský Červený kríž' },
    text: 'Koľko musíš vážiť, aby si mohol darovať krv?\n\nAspoň 50 kilogramov. Darcom môže byť zdravý človek od 18 do 60 rokov.\n\nPred odberom vyplníš dotazník a krv ti skontroluje lekár, ten aj rozhodne, či môžeš darovať. Zober si doklad totožnosti a kartičku poistenca, dosť pi a ľahko sa najedz.\n\nUž si niekedy daroval? Napíš, ako to bolo prvýkrát.\n\nZdroj: Slovenský Červený kríž, informácie pre prvodarcov',
    tagy: '#slovensko #doplatkyliekov #darcovstvokrvi #kviz #pomoc',
  }),
  'doplatky/kde-je-kardiolog': (D) => {
    const O = D.odbory.kardio;
    return {
      kontrola: O.pocet === 385 && O.miest === 98,
      obraz: { typ: 'scena', scena: ['f1-kar-0', 'f1-kar'], nadpis: 'Kde sa ti lekár pozrie na\u00a0srdce?', velkostNadpisu: 88, vy: 1385, veta: `Kardiológa má ${O.miest} miest a obcí.`, zaver: `Ambulancií je na Slovensku ${O.pocet}.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Na Valentína o srdci trochu inak. Kardiológ má na Slovensku ${O.pocet} ambulancií v ${O.miest} mestách a obciach:\n\n${O.kraje.map(([n, p]) => `• ${n}: ${p}`).join('\n')}\n\nPošle ťa k nemu tvoj všeobecný lekár. Ten ti vie aj zmerať tlak a skontrolovať cholesterol.\n\nTlak na hrudi, ktorý neprechádza, dýchavica alebo studený pot je dôvod volať 155.\n\nKomu dnes pošleš srdce z tejto mapy?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #srdce #valentin',
    };
  },
  'doplatky/homeopaticky-liek': () => ({
    obraz: { typ: 'scena', scena: ['f1-hom-0', 'f1-hom'], posun: 10, nadpis: 'Čo znamená nápis „homeopatický liek“?', velkostNadpisu: 82, vy: 1385, veta: 'Úrad pri ňom často neposudzuje účinnosť.', zaver: 'Vtedy to musí byť napísané na\u00a0obale.', zdroj: 'Zdroj: zákon č. 362/2011 Z. z., § 50 a § 53' },
    text: 'Na krabičke je napísané „homeopatický liek“. Čo to znamená?\n\nTakýto liek môže získať zjednodušenú registráciu. Úrad pri nej kontroluje kvalitu a stupeň zriedenia, výrobca však nemusí dokazovať, že liek účinkuje. Na obale preto musí byť napísané „Homeopatický liek bez schválených terapeutických indikácií“.\n\nVo videu je nakreslené postupné riedenie látky.\n\nHomeopatickým liekom si nenahrádzaj liečbu, ktorú ti určil lekár. Poraď sa s ním alebo s lekárnikom.\n\nVšimol si si už tento nápis?\n\nZdroj: zákon č. 362/2011 Z. z., § 50 a § 53, stav k 30. 12. 2026',
    tagy: '#slovensko #doplatkyliekov #lieky #homeopatia #lekaren',
  }),
  // Doplatky na 15. až 28. februára 2027 (scény februar-2-doplatky.py). Po 1. 2. prepočítať: slovenske-firmy a indikacne-obmedzenie.
  ...Object.fromEntries([
    ['kto-lieci-sportovca', 'spt', 'sport', -190, 'Ktorý lekár sa špecializuje na športovcov?', 82, ['Telovýchovný lekár', 'Angiológ', 'Geriater'], 0, 53, 30, 'Pravidelne trénuješ a chceš vedieť, či to tvoje telo zvláda. Ku komu ísť?', 'K lekárovi so špecializáciou telovýchovné lekárstvo.', 'Robí športové prehliadky, posúdi záťaž a poradí s návratom k športu po zranení.\n\nKeď sa po úraze nevieš postaviť na nohu alebo rukou pohnúť, choď najprv na úrazovú ambulanciu alebo chirurgiu.', 'Aký šport robíš?', '#sport'],
    ['kto-lieci-cukrovku', 'cuk', 'diab', -185, 'Ktorý lekár sa špecializuje na cukrovku?', 82, ['Nefrológ', 'Diabetológ', 'Hematológ'], 1, 301, 104, 'Časté močenie, veľký smäd a únava môžu byť príznakom cukrovky. Kto sa na ňu špecializuje?', 'Diabetológ.', 'Začni u svojho všeobecného lekára, cukor v krvi skontroluje z odberu. K diabetológovi ťa pošle, keď treba.\n\nNefrológ sa venuje obličkám a hematológ krvi.', 'Kedy ti naposledy merali cukor?', '#cukrovka'],
    ['kto-je-pracovny-lekar', 'pra', 'praca', -150, 'Kto lieči choroby z\u00a0povolania?', 88, ['Röntgenológ', 'Pracovný lekár', 'Logopéd'], 1, 121, 51, 'Roky pracuješ v hluku, prachu alebo s vibrujúcim náradím a začali ťažkosti. Kto sa im venuje?', 'Lekár so špecializáciou pracovné lekárstvo.', 'Zisťuje, či choroba súvisí s prácou, a posudzuje aj to, či na danú prácu zdravotne stačíš.\n\nZačni u svojho všeobecného lekára a povedz mu presne, čo v práci robíš a ako dlho.', 'Čo dáva tvojmu telu v práci najviac zabrať?', '#praca'],
    ['kto-operuje-slepe-crevo', 'sle', 'chirurg', -190, 'Kto ti vyoperuje slepé črevo?', 90, ['Gastroenterológ', 'Internista', 'Chirurg'], 2, 530, 118, 'Bolesť začne okolo pupka a presunie sa doprava dole. Môže to byť zápal slepého čreva. Kto ho operuje?', 'Chirurg.', 'S takouto bolesťou nečakaj na objednanie, choď hneď k lekárovi alebo na urgentný príjem. Pri prudkej bolesti s vysokou horúčkou volaj 155.\n\nChirurg v ambulancii ošetruje aj rany, abscesy či zarastené nechty.', 'Máš ešte svoje slepé črevo?', '#chirurg'],
    ['kto-lieci-krv', 'hem', 'krvLekar', -160, 'Ktorý lekár sa venuje chorobám krvi?', 86, ['Hepatológ', 'Endokrinológ', 'Hematológ'], 2, 133, 57, 'Z odberu vyšiel zlý krvný obraz. Ktorý odborník sa mu venuje?', 'Hematológ.', 'Rieši napríklad vážnejšiu málokrvnosť alebo poruchy zrážania krvi. Pošle ťa k nemu lekár, ktorý výsledky hodnotil.\n\nHepatológ sa venuje pečeni a endokrinológ hormónom.', 'Pýtaš sa lekára, čo znamenajú tvoje výsledky?', '#krv'],
    ['kto-operuje-mozog', 'nch', 'neurochir', -155, 'Kto operuje mozog a\u00a0chrbticu?', 92, ['Neurológ', 'Neurochirurg', 'Psychiater'], 1, 50, 15, 'Vyšetrenie ukázalo, že bude treba operáciu mozgu alebo chrbtice. Kto ju robí?', 'Neurochirurg.', 'Neurológ choroby nervov lieči bez skalpela, neurochirurg operuje. Chrbticu operujú aj niektorí ortopédi.\n\nOchrnutie, porucha reči alebo strata citu v nohách nepočká, volaj 155.', 'Poznal si rozdiel medzi neurológom a neurochirurgom?', '#mozog'],
    ['detsky-neurolog', 'dne', 'detskyNeuro', -200, 'Ku komu s dieťaťom, ktoré často bolí hlava?', 80, ['Detský neurológ', 'Detský zubár', 'Alergológ'], 0, 65, 38, 'Dieťa si často pýta tíšenie na hlavu alebo malo záchvat kŕčov. Kto mu pomôže?', 'Detský neurológ.', 'Prvý krok je vždy váš pediater, ten rozhodne o ďalšom vyšetrení. Zapisujte si, kedy a ako dlho hlava bolí.\n\nNáhla prudká bolesť hlavy s vracaním, kŕče alebo porucha vedomia sú dôvod volať 155.', 'Bolieva hlava aj vaše deti?', '#deti'],
  ].map(([id, sc, odb, posun, nadpis, velkostNadpisu, moznosti, spravna, pocet, miest, uvod, odpoved, rada, otazka, tag]) => [`doplatky/${id}`, (D) => {
    const O = D.odbory[odb], kr = (i) => O.kraje[i][0].replace(/ý$/, 'om');
    return {
      kontrola: O.pocet === pocet && O.miest === miest,
      obraz: { typ: 'kviz3d', scena: [`d15-${sc}-0`, `d15-${sc}`], posun, nadpis, velkostNadpisu, moznosti, spravna, vysvetlenie: `Ambulancií má ${pocet} v ${miest} mestách a obciach.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `${uvod}\n\n${odpoved} Na Slovensku je takýchto ambulancií ${pocet}, v ${miest} mestách a obciach. Najviac v ${kr(0)} (${O.kraje[0][1]}) a ${kr(1)} kraji (${O.kraje[1][1]}).\n\n${rada}\n\n${otazka}\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: `#slovensko #doplatkyliekov #zdravie #kviz ${tag}`,
    };
  }])),
  'doplatky/kde-liecia-zavislosti': (D) => {
    const O = D.odbory.zavislosti;
    return {
      kontrola: O.pocet === 23 && O.miest === 17,
      obraz: { typ: 'scena', scena: ['d15-zav-0', 'd15-zav'], nadpis: 'Kde ti pomôžu so závislosťou?', velkostNadpisu: 88, vy: 1385, veta: `V ${O.miest} mestách. Koleso znamená ambulanciu.`, zaver: `Spolu ich je na Slovensku ${O.pocet}.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Alkohol, drogy, hazard. Závislosť je choroba a dá sa liečiť.\n\nAmbulancií, ktoré majú odbor medicína drogových závislostí, je na Slovensku ${O.pocet}:\n\n${O.mesta.map(([n, p]) => `• ${n}${p > 1 ? `: ${p}` : ''}`).join('\n')}\n\nPomôže aj psychiater alebo klinický psychológ, tých je oveľa viac. Prvý krok môže byť aj rozhovor so všeobecným lekárom, o všetkom musí mlčať.\n\nPošli to potichu niekomu, komu to môže pomôcť.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #zavislost #mapa',
    };
  },
  'doplatky/slovenske-firmy': (D) => {
    const n = D.february2.slovenske, d = Math.floor(n / 10) * 10;
    return {
      kontrola: d === 330 && n / D.february2.liekov > 0.07 && n / D.february2.liekov < 0.08,
      obraz: { typ: 'scena', scena: ['d15-fir-0', 'd15-fir'], posun: 20, nadpis: 'Koľko liekov v zozname patrí slovenským firmám?', velkostNadpisu: 78, vy: 1385, veta: `Vyše ${d} balení z približne 4 500.`, zaver: 'To je asi každé trináste balenie.', zdroj: `Zdroj: MZ SR, zoznam od ${D.zoznam.den}` },
      text: `V zozname liekov, ktoré prepláca poisťovňa, je približne 4 500 balení. Koľko z nich má registrované slovenská firma?\n\nVyše ${d}, teda asi každé trináste.\n\nPočítali sme podľa sídla držiteľa registrácie, teda firmy, ktorá za liek zodpovedá. Vyrábať sa môže aj v zahraničí.\n\nZvyšné balenia patria firmám z iných európskych krajín.\n\nTipol by si viac alebo menej?\n\nZdroj: MZ SR, zoznam kategorizovaných liekov platný od ${D.zoznam.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #lieky #lekaren #zaujimavosti',
    };
  },
  'doplatky/gynekologicka-od-kolkych': () => ({
    obraz: { typ: 'kviz3d', scena: ['d15-gyn-0', 'd15-gyn'], posun: -190, nadpis: 'Prehliadka u\u00a0gynekológa. Od koľkých rokov?', velkostNadpisu: 80, moznosti: ['Od 15 rokov', 'Od 18 rokov', 'Od 25 rokov'], spravna: 1, vysvetlenie: 'Raz za rok. Pri prvom tehotenstve aj skôr.', zdroj: 'Zdroj: zákon č. 577/2004 Z. z., príloha č. 2' },
    text: 'Od koľkých rokov má žena nárok na preventívnu prehliadku u gynekológa?\n\nOd 18 rokov, a to raz za rok. Ak otehotnie skôr, nárok má od prvého tehotenstva.\n\nČo k nej patrí:\n• gynekologické vyšetrenie aj vyšetrenie prsníkov\n• ultrazvuk malej panvy\n• ster z krčka maternice podľa pravidiel skríningu\n• rady o antikoncepcii a ochrane pred infekciami\n\nS ťažkosťami môžeš ísť v každom veku.\n\nPripomeň to kamarátke, dcére alebo sestre.\n\nZdroj: zákon č. 577/2004 Z. z., príloha č. 2, stav k 31. 12. 2026',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #prevencia',
  }),
  'doplatky/co-je-sukl-kod': () => ({
    obraz: { typ: 'scena', scena: ['d15-kod-0', 'd15-kod'], posun: 10, nadpis: 'Čo je ŠÚKL kód lieku?', velkostNadpisu: 96, vy: 1385, veta: 'Päť znakov, ktoré patria jednému baleniu.', zaver: 'Iná sila či počet tabliet má iný kód.', zdroj: 'Zdroj: ŠÚKL, databáza liekov' },
    text: 'Dva lieky s rovnakým názvom a predsa iné. Ako ich rozlíšiť? Podľa ŠÚKL kódu.\n\nJe to päť znakov, ktoré Štátny ústav pre kontrolu liečiv pridelí každému baleniu. Iná sila, iný počet tabliet, iný kód. V databáze ich je vyše 50-tisíc. Kód vo videu je vymyslený.\n\nNačo ti je:\n• nájdeš podľa neho presne svoje balenie a jeho doplatok\n• v zozname liekov sa ti nepomýlia dve podobné škatuľky\n\nVyhľadáš ho na webe ŠÚKL, na krabičke byť nemusí.\n\nVedel si o ňom?\n\nZdroj: ŠÚKL, Výročná správa 2025 a databáza registrovaných liekov',
    tagy: '#slovensko #doplatkyliekov #lieky #sukl #lekaren',
  }),
  'doplatky/dorastovy-lekar': (D) => {
    const O = D.odbory.dorast;
    return {
      kontrola: O.pocet === 156 && O.miest === 94,
      obraz: { typ: 'scena', scena: ['d15-dor-0', 'd15-dor'], nadpis: 'Kde je lekár pre dospievajúcich?', velkostNadpisu: 88, vy: 1385, veta: `V ${O.miest} mestách a obciach. Tam je ruksak.`, zaver: `Ambulancií je spolu ${O.pocet}.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Dorastové lekárstvo je samostatný odbor. Venuje sa zdraviu dospievajúcich, teda aj rastu, puberte či nálade.\n\nV registroch krajov ho má ${O.pocet} ambulancií v ${O.miest} mestách a obciach:\n\n${O.kraje.map(([n, p]) => `• ${n} kraj: ${p}`).join('\n')}\n\nVäčšinou ide o ambulancie pediatrov, ktorí majú aj tento odbor. Tínedžer teda nemusí hľadať nového lekára, pomôže mu aj jeho pediater.\n\nMáš doma tínedžera? Pošli mu to.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #tinedzer #mapa',
    };
  },
  'doplatky/nemocnice-pre-deti': (D) => {
    const P = D.february2.pediatria;
    return {
      kontrola: P.pocet === 52 && P.miest === 48,
      obraz: { typ: 'scena', scena: ['d15-ped-0', 'd15-ped'], nadpis: 'Ktoré nemocnice liečia aj deti?', velkostNadpisu: 88, vy: 1385, veta: `${P.pocet} nemocníc v ${P.miest} mestách. Tam sedí macko.`, zaver: 'Každá má program nemocničnej pediatrie.', zdroj: 'Zdroj: MZ SR, programy nemocníc 2026' },
      text: `Kam s dieťaťom, keď musí do nemocnice? Program nemocničnej pediatrie má na Slovensku ${P.pocet} nemocníc v ${P.miest} mestách:\n\n${P.mesta.map((x) => x[0]).sort((a, b) => a.localeCompare(b, 'sk')).join(', ')}.\n\nDo nemocnice posiela väčšinou pediater alebo pohotovosť. Pri ohrození života volaj 155, sanitka vezme dieťa tam, kde mu vedia pomôcť.\n\nJe tvoje mesto v zozname?\n\nZdroj: Ministerstvo zdravotníctva SR, programy nemocníc, rok 2026, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #deti #mapa',
    };
  },
  'doplatky/co-znamena-retard': () => ({
    obraz: { typ: 'scena', scena: ['d15-ret-0', 'd15-ret'], posun: 20, nadpis: 'Čo znamená „retard“ v\u00a0názve lieku?', velkostNadpisu: 88, vy: 1385, veta: 'Látka sa z neho uvoľňuje postupne.', zaver: 'Preto ho nedrv, kým sa nespýtaš.', zdroj: 'Zdroj: príbalové letáky, ŠÚKL' },
    text: 'Na krabičke je za názvom slovo retard, prípadne SR, XR alebo ER. Čo to znamená?\n\nLiek uvoľňuje účinnú látku postupne, celé hodiny. V letáku sa taká tableta volá „s predĺženým uvoľňovaním“.\n\nPreto pozor:\n• nedrv ju ani nežuj, celá dávka by sa mohla uvoľniť naraz\n• či sa dá rozpoliť, píše leták, pri rôznych liekoch je to rôzne\n• keď ju nevieš prehltnúť, povedz to lekárnikovi alebo lekárovi\n\nMáš taký liek doma? Pozri sa na krabičku.\n\nZdroj: príbalové letáky liekov, ŠÚKL',
    tagy: '#slovensko #doplatkyliekov #lieky #lekarnik #letak',
  }),
  'doplatky/indikacne-obmedzenie': (D) => {
    const k = D.february2.indikacne / D.february2.liekov;
    return {
      kontrola: k > 0.46 && k < 0.55,
      obraz: { typ: 'kviz3d', scena: ['d15-ind-0', 'd15-ind'], posun: -125, nadpis: 'Koľko liekov hradia len pri určitej chorobe?', velkostNadpisu: 84, moznosti: ['Asi desatinu', 'Asi štvrtinu', 'Asi polovicu'], spravna: 2, vysvetlenie: 'Volá sa to indikačné obmedzenie.', zdroj: `Zdroj: MZ SR, zoznam od ${D.zoznam.den}` },
      text: `Lekár ti predpíše liek zo zoznamu, no poisťovňa ho aj tak nemusí zaplatiť. Prečo?\n\nAsi polovica balení v zozname má indikačné obmedzenie. Poisťovňa ich hradí len pri určitej chorobe alebo až vtedy, keď iná liečba nestačila.\n\nKeď podmienku nespĺňaš, liek si platíš celý. Preto sa už v ambulancii spýtaj:\n• hradí mi ho poisťovňa pri mojej diagnóze?\n• ak nie, je iný, ktorý hradí?\n\nStalo sa ti to niekedy?\n\nZdroj: MZ SR, zoznam kategorizovaných liekov platný od ${D.zoznam.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #lieky #kviz #poistovna',
    };
  },
  'doplatky/co-je-genericky-liek': () => ({
    obraz: { typ: 'scena', scena: ['d15-gen-0', 'd15-gen'], posun: 0, nadpis: 'Čo je generický liek?', velkostNadpisu: 96, vy: 1385, veta: 'Má rovnaké liečivo ako originálny liek.', zaver: 'Iný je názov, výrobca a často aj cena.', zdroj: 'Zdroj: zákon č. 363/2011 Z. z.' },
    text: 'Lekárnik ponúkne inú krabičku a povie, že je to generikum. Čo to znamená?\n\nGenerický liek obsahuje rovnaké liečivo ako originálny liek. Registrovať ho musí úrad, tak ako každý iný liek.\n\nČo býva iné:\n• názov, výrobca a vzhľad\n• pomocné látky, pri alergii či neznášanlivosti si ich skontroluj\n• cena a doplatok\n\nKeď chceš ušetriť, spýtaj sa v lekárni na náhradu s rovnakou látkou a nižším doplatkom.\n\nBerieš originál alebo generikum?\n\nZdroj: zákony č. 363/2011 a č. 362/2011 Z. z., stav k 31. 12. 2026',
    tagy: '#slovensko #doplatkyliekov #lieky #generikum #lekaren',
  }),
  'doplatky/co-je-anamneza': () => ({
    obraz: { typ: 'scena', scena: ['d15-ana-0', 'd15-ana'], posun: 10, nadpis: 'Čo je anamnéza?', velkostNadpisu: 104, vy: 1385, veta: 'Otázky o tebe, o rodine aj o liekoch.', zaver: 'Lekár z nich poskladá celý príbeh.', zdroj: 'Zdroj: zákon č. 577/2004 Z. z., príloha č. 2' },
    text: 'Lekár sa pýta, na čo zomrel dedko a či fajčíš. Volá sa to anamnéza a nie je to zo zvedavosti.\n\nPriprav si na ňu:\n• aké choroby a operácie si mal\n• čo berieš, aj výživové doplnky\n• na čo máš alergiu\n• aké vážne choroby má vaša rodina\n• čo robíš v práci, či fajčíš a piješ\n\nNapíš si to do telefónu, u lekára sa na polovicu vecí zabúda. Hovor pravdu, zdravotníci o nej musia mlčať.\n\nVieš, aké choroby sa vracajú vo vašej rodine?\n\nZdroj: zákon č. 577/2004 Z. z., príloha č. 2 (obsah prehliadky), stav k 31. 12. 2026',
    tagy: '#slovensko #doplatkyliekov #zdravie #lekar #prevencia',
  }),
  'doplatky/kod-diagnozy': () => ({
    obraz: { typ: 'kviz3d', scena: ['d15-j06-0', 'd15-j06'], posun: -185, nadpis: 'Čo znamená kód J06 na papieri od lekára?', velkostNadpisu: 82, moznosti: ['Zlomenú ruku', 'Prechladnutie', 'Vysoký tlak'], spravna: 1, vysvetlenie: 'Infekcia horných dýchacích ciest.', zdroj: 'Zdroj: klasifikácia chorôb MKCH-10' },
    text: 'Na papieri od lekára je kód J06. Čo to znamená?\n\nAkútnu infekciu horných dýchacích ciest, ľudovo prechladnutie. Každá diagnóza má svoj kód z medzinárodnej klasifikácie chorôb. Písmeno určuje skupinu:\n\n• I: choroby srdca a ciev\n• J: choroby dýchacích ciest\n• K: choroby tráviacich orgánov\n• M: choroby svalov a kostí\n• S: úrazy\n\nKód ti nemusí nič hovoriť a hľadať ho na internete vie vystrašiť. Najlepšie ti ho vysvetlí lekár.\n\nMáš doma papier s kódom? Ktoré písmeno na ňom je?\n\nZdroj: Medzinárodná klasifikácia chorôb, 10. revízia (MKCH-10)',
    tagy: '#slovensko #doplatkyliekov #zdravie #kviz #diagnoza',
  }),
  'doplatky/kde-transplantuju-oblicku': () => {
    const b = body('d15-obl');
    return {
      obraz: { typ: 'scena', scena: ['d15-obl-0', 'd15-obl'], nadpis: 'Kde na Slovensku transplantujú obličky?', velkostNadpisu: 82, body: [['Bratislava', 60, 95], ['Martin', -120, -215], ['Banská Bystrica', 30, 130], ['Košice', 0, 110]].map(([n, dx, dy]) => [n, ...popisBodu(b[n], [dx, dy], '#ffd27a')]), vy: 1385, veta: 'V štyroch mestách. V každom je jedna oblička.', zaver: 'Darcom môže byť aj živý človek.', zdroj: 'Zdroj: TASR a SITA, transplantačné centrá' },
      text: 'Keď obličky zlyhajú, človek chodí na dialýzu, alebo dostane novú. Transplantácie obličiek robia na Slovensku štyri centrá:\n\n• Bratislava\n• Banská Bystrica\n• Martin\n• Košice\n\nObličku môže darovať aj živý človek, najčastejšie niekto z rodiny. Po smrti je u nás darcom každý, kto s tým za života písomne nevyjadril nesúhlas.\n\nPovedz svojim blízkym, aký je tvoj postoj. V ťažkej chvíli im to pomôže.\n\nZdroj: SITA, rozhovor s hlavnou odborníčkou pre transplantácie, a TASR, 2024. Zákon č. 317/2016 Z. z.',
      tagy: '#slovensko #doplatkyliekov #zdravie #transplantacia #oblicky',
    };
  },
  'doplatky/kde-operuju-srdce': (D) => {
    const P = D.february2.srdce, b = body('d15-srd');
    return {
      kontrola: P.pocet === 6 && P.miest === 3,
      obraz: { typ: 'scena', scena: ['d15-srd-0', 'd15-srd'], nadpis: 'Kde na Slovensku operujú srdce?', velkostNadpisu: 88, body: [['Bratislava', 70, 100], ['Banská Bystrica', 0, 130], ['Košice', 0, 120]].map(([n, dx, dy]) => [n, ...popisBodu(b[n], [dx, dy], '#ff9fae')]), vy: 1385, veta: 'V troch mestách, v šiestich nemocniciach.', zaver: 'Bolesť na hrudi? Volaj 155.', zdroj: 'Zdroj: MZ SR, programy nemocníc 2026' },
      text: `Operácia srdca sa nerobí v každej nemocnici. Kardiochirurgický program má ${P.pocet} nemocníc a všetky sú v troch mestách:\n\n${P.mesta.map(([n, p]) => `• ${n}: ${p}`).join('\n')}\n\nO operácii rozhodujú kardiológ a kardiochirurg spolu. Na plánovaný zákrok ťa objednajú, pri infarkte ťa sanitka alebo vrtuľník vezme tam, kde ti pomôžu najskôr.\n\nTlak na hrudi, ktorý neprechádza, dýchavica a studený pot: volaj 155.\n\nPošli to niekomu, na kom ti záleží.\n\nZdroj: Ministerstvo zdravotníctva SR, programy nemocníc, rok 2026, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #srdce #mapa',
    };
  },
  // Doplatky na 1. až 14. marca 2027 (scény marec-1-doplatky.py).
  ...Object.fromEntries([
    ['kto-ta-uspi', 'ane', 'anest', -190, 'Kto ťa uspí pred operáciou?', 92, ['Chirurg', 'Anestéziológ', 'Neurológ'], 1, 114, 57, 'Čaká ťa operácia v narkóze. Kto sa postará o to, aby si nič necítil?', 'Anestéziológ. Počas celej operácie je pri tebe a stráži dych, tlak aj srdce.', 'Pred plánovanou operáciou sa s ním stretneš. Povedz mu o všetkých liekoch, alergiách, fajčení aj o zlej skúsenosti s narkózou z minulosti. Pýtať sa môžeš na čokoľvek.', 'Bol si už niekedy v narkóze? Na čo si pamätáš?', '#operacia'],
    ['kto-lieci-hlas', 'fon', 'foniater', -190, 'Kto lieči poruchy hlasu?', 96, ['Foniater', 'Alergológ', 'Kardiológ'], 0, 56, 31, 'Učiteľka, speváčka či operátor. Hlas je ich nástroj a zrazu neposlúcha. Ktorý lekár sa mu venuje?', 'Foniater. Pozrie sa na hlasivky a poradí, ako hlas šetriť a cvičiť.', 'Hlas si šetríš, keď dosť piješ, nekričíš a nefajčíš. Šepkanie nepomáha, hlasivky pri ňom môžu byť v kŕči.\n\nKeď chrapot trvá dlhšie ako tri týždne, daj sa vyšetriť.', 'Stratil si už niekedy hlas?', '#hlas'],
    ['kto-operuje-celust', 'cel', 'celust', -190, 'Kto operuje zlomenú čeľusť?', 92, ['Ortopéd', 'Čeľustný chirurg', 'Dermatológ'], 1, 39, 14, 'Pád z bicykla alebo náraz pri športe a ústa sa nedajú poriadne zavrieť. Kto takúto zlomeninu operuje?', 'Čeľustný chirurg, odborne maxilofaciálny.', 'Venuje sa aj zraneniam tváre, zložitým zubom múdrosti alebo čeľusti, ktorá nerastie, ako má.\n\nS úrazom tváre choď na urgentný príjem. Pri silnom krvácaní alebo ťažkom dýchaní volaj 155.', 'Vedel si, že taký odbor existuje?', '#celust'],
    ['kto-operuje-cievy', 'cie', 'cievna', -185, 'Kto operuje upchaté cievy?', 94, ['Cievny chirurg', 'Endokrinológ', 'Reumatológ'], 0, 90, 41, 'Po pár sto metroch chôdze rozbolí lýtko, po zastavení prejde. Môžu za to byť zúžené tepny. Kto ich operuje?', 'Cievny chirurg. Zúžené miesto vie obísť, vyčistiť alebo rozšíriť.', 'Najprv ťa väčšinou vyšetrí angiológ, ktorý cievy lieči bez skalpela. Fajčenie, cukrovka a vysoký tlak cievam škodia najviac.\n\nNoha zrazu studená, bledá a veľmi boľavá je dôvod volať 155.', 'Kto by ťa napadol prvý?', '#cievy'],
    ['kto-osetri-zlomeninu', 'ura', 'uraz', -190, 'Kto ti ošetrí zlomenú ruku?', 92, ['Neurológ', 'Internista', 'Úrazový chirurg'], 2, 135, 64, 'Prvé jarné kolo a prvý pád. Zápästie opuchlo a bolí. Kto ti ruku dá do sadry?', 'Úrazový chirurg, hovorí sa mu aj traumatológ.', 'Ruku si dovtedy podlož, nehýb ňou a prilož na ňu niečo studené cez látku. Prstene daj dole hneď, kým prsty neopuchnú.\n\nPri otvorenej zlomenine alebo silnom krvácaní volaj 155.', 'Čo si mal zlomené ty?', '#uraz'],
  ].map(([id, sc, odb, posun, nadpis, velkostNadpisu, moznosti, spravna, pocet, miest, uvod, odpoved, rada, otazka, tag]) => [`doplatky/${id}`, (D) => {
    const O = D.marec[odb], kr = (i) => O.kraje[i][0].replace(/ý$/, 'om');
    return {
      kontrola: O.pocet === pocet && O.miest === miest,
      obraz: { typ: 'kviz3d', scena: [`m1-${sc}-0`, `m1-${sc}`], posun, zabery: ZABERY[sc], nadpis, velkostNadpisu, moznosti, spravna, vysvetlenie: `Ambulancií je ${pocet} v ${miest} mestách a obciach.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `${uvod}\n\n${odpoved}\n\nAmbulancií s týmto odborom je na Slovensku ${pocet}, v ${miest} mestách a obciach. Najviac v ${kr(0)} (${O.kraje[0][1]}) a ${kr(1)} kraji (${O.kraje[1][1]}).\n\n${rada}\n\n${otazka}\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: `#slovensko #doplatkyliekov #zdravie #kviz ${tag}`,
    };
  }])),
  'doplatky/vyjazd-zachranky': () => ({
    obraz: { typ: 'kviz3d', scena: ['m1-vyj-0', 'm1-vyj'], posun: -175, zabery: ZABERY.vyj, nadpis: 'Do koľkých minút musí sanitka vyraziť?', velkostNadpisu: 86, moznosti: ['Do 2 minút', 'Do 5 minút', 'Do 10 minút'], spravna: 0, vysvetlenie: 'Počíta sa od pokynu, ktorý dá operačné stredisko.', zdroj: 'Zdroj: zákon č. 579/2004 Z. z.' },
    text: 'Zavoláš 155 a operačné stredisko pošle posádku. Koľko má času, kým musí vyraziť?\n\nDve minúty od pokynu, pozemná posádka. Pre vrtuľníky platia iné pravidlá.\n\nAko im pomôžeš prísť čo najskôr:\n• povedz presnú adresu, poschodie aj meno na zvončeku\n• neskladaj, kým ti to operátor nepovie\n• pošli niekoho pred dom, nech na sanitku zamáva\n• v noci rozsvieť svetlá\n\nOperátor ti medzitým poradí, čo robiť. To, že sa pýta, sanitku nezdržuje.\n\nTipol by si správne?\n\nZdroj: zákon č. 579/2004 Z. z. o záchrannej zdravotnej službe',
    tagy: '#slovensko #doplatkyliekov #kviz #zachranka #prvapomoc',
  }),
  'doplatky/co-je-negativny-vysledok': () => ({
    obraz: { typ: 'scena', scena: ['m1-neg-0', 'm1-neg'], posun: 10, zabery: ZABERY.neg, nadpis: 'Negatívny výsledok. Je to zlé?', velkostNadpisu: 92, vy: 1385, veta: 'Nie. To, čo lekár hľadal, sa nenašlo.', zaver: 'Pozitívny znamená, že sa to našlo.', zdroj: 'Zdroj: MedlinePlus, výsledky vyšetrení' },
    text: 'V správe je napísané „negatívny“ a teba zalial pot? Väčšinou je to dobrá správa.\n\nNegatívny výsledok znamená, že vyšetrenie nenašlo to, čo hľadalo. Napríklad vírus, baktériu alebo protilátky.\n\nPozitívny znamená opak, hľadaná vec sa našla. Nemusí to však hneď znamenať chorobu.\n\nVýnimky existujú. Žiadny test nie je stopercentný a pri niektorých, napríklad na protilátky po očkovaní, si pozitívny výsledok želáš. Preto si ho nechaj vždy vysvetliť lekárom.\n\nZmiatlo ťa už niekedy toto slovo?\n\nZdroj: MedlinePlus, Národná lekárska knižnica USA',
    tagy: '#slovensko #doplatkyliekov #zdravie #vysledky #lekar',
  }),
  'doplatky/preockovanie-tetanu': () => ({
    obraz: { typ: 'kviz3d', scena: ['m1-tet-0', 'm1-tet'], posun: -190, zabery: ZABERY.tet, nadpis: 'Ako často sa dospelý preočkuje proti tetanu?', velkostNadpisu: 82, moznosti: ['Každých 5 rokov', 'Každých 15 rokov', 'Každých 30 rokov'], spravna: 1, vysvetlenie: 'Zároveň sa očkuje aj proti záškrtu.', zdroj: 'Zdroj: vyhláška č. 585/2008 Z. z., § 6' },
    text: 'Stúpil si na klinec a v ambulancii sa ťa pýtajú: kedy vás naposledy očkovali proti tetanu? Väčšina ľudí nevie.\n\nDospelí sa preočkúvajú každých 15 rokov, naraz proti tetanu aj záškrtu. Očkovanie robí tvoj všeobecný lekár a nájdeš ho aj v očkovacom preukaze.\n\nBaktéria tetanu žije v hline a prachu. Do tela sa dostane aj malou rankou, napríklad v záhrade. Hrdza sama osebe tetanus nespôsobuje.\n\nZáhradkárska sezóna sa začína, tak si skontroluj dátum.\n\nVieš, kedy si bol naposledy očkovaný?\n\nZdroj: vyhláška Ministerstva zdravotníctva SR č. 585/2008 Z. z., § 6',
    tagy: '#slovensko #doplatkyliekov #kviz #ockovanie #zahrada',
  }),
  'doplatky/kde-je-hepatolog': (D) => {
    const O = D.marec.hepato;
    return {
      kontrola: O.pocet === 28 && O.miest === 16,
      obraz: { typ: 'scena', scena: ['m1-hep-0', 'm1-hep'], zabery: ZABERY.hep, nadpis: 'Kde ordinuje lekár na\u00a0pečeň?', velkostNadpisu: 92, vy: 1385, veta: `V ${O.miest} mestách. Volá sa hepatológ.`, zaver: `Ambulancií má spolu ${O.pocet}.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Pečeň bolí málokedy, aj keď je chorá. Často na to príde až odber krvi.\n\nPečeni sa venuje hepatológ. Ambulancií hepatológie je na Slovensku ${O.pocet}:\n\n${O.mesta.map(([n, p]) => `• ${n}${p > 1 ? `: ${p}` : ''}`).join('\n')}\n\nVäčšinu ľudí so zlými pečeňovými testami vyšetrí najprv všeobecný lekár, potom internista alebo gastroenterológ. K hepatológovi ťa pošlú, keď treba.\n\nKedy si bol naposledy na odbere?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #pecen #mapa',
    };
  },
  'doplatky/co-znamena-120-80': () => ({
    obraz: { typ: 'scena', scena: ['m1-tla-0', 'm1-tla'], posun: 10, zabery: ZABERY.tla, nadpis: 'Tlak 120 na 80. Čo znamenajú tie čísla?', velkostNadpisu: 84, vy: 1385, veta: 'Horné je tlak, keď sa srdce stiahne.', zaver: 'Dolné je tlak, keď sa srdce uvoľní.', zdroj: 'Zdroj: ÚVZ SR, 16. 5. 2025' },
    text: 'Dve čísla, ktoré poznáš z každej prehliadky. Čo vlastne hovoria?\n\n• Horné číslo je tlak krvi v tepnách vo chvíli, keď sa srdce stiahne.\n• Dolné číslo je tlak, keď sa srdce uvoľní a plní krvou.\n\nZa optimálny sa považuje tlak pod 120 na 80. O vysokom tlaku sa hovorí od 140 na 90, ak ho nameriaš opakovane.\n\nAko merať doma:\n• pred meraním päť minút pokojne seď\n• nohy maj na zemi a ruku vo výške srdca\n• počas merania nerozprávaj\n\nVysoký tlak väčšinou nebolí, preto ho meraj aj vtedy, keď ti nič nie je. Hodnoty ukáž lekárovi.\n\nVieš, aký máš tlak?\n\nZdroj: Úrad verejného zdravotníctva SR, 16. 5. 2025',
    tagy: '#slovensko #doplatkyliekov #zdravie #tlak #srdce',
  }),
  'doplatky/kto-je-patolog': (D) => {
    const O = D.marec.patologia;
    return {
      kontrola: O.pocet === 59 && O.miest === 27,
      obraz: { typ: 'kviz3d', scena: ['m1-pat-0', 'm1-pat'], posun: -190, zabery: ZABERY.pat, nadpis: 'Kto skúma vzorku tkaniva pod mikroskopom?', velkostNadpisu: 84, moznosti: ['Rádiológ', 'Kardiológ', 'Patológ'], spravna: 2, vysvetlenie: `Pracovísk patológie je ${O.pocet} v ${O.miest} mestách.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Patológa väčšina ľudí pozná len zo seriálov. V skutočnosti pracuje najmä pre živých.\n\nKeď ti lekár odoberie znamienko alebo kúsok tkaniva, patológ ho skúma pod mikroskopom a určí, čo to je. Podľa jeho nálezu sa potom rozhoduje o liečbe.\n\nPracovísk s odborom patologická anatómia je na Slovensku ${O.pocet}, v ${O.miest} mestách. S patológom sa pri tom väčšinou nestretneš, výsledok ti povie lekár, ktorý vzorku odobral.\n\nVedel si to?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #kviz #patolog',
    };
  },
  'doplatky/priznaky-mrtvice': () => ({
    obraz: { typ: 'scena', scena: ['m1-mrt-0', 'm1-mrt'], posun: 10, zabery: ZABERY.mrt, nadpis: 'Ako spoznáš mŕtvicu?', velkostNadpisu: 104, vy: 1385, veta: 'Klesnutý kútik, slabá ruka, zlá reč.', zaver: 'Stačí jeden príznak a volaj 155.', zdroj: 'Zdroj: NCZI, 27. 10. 2025' },
    text: 'Toto si zapamätaj, raz to môže niekomu zachrániť život.\n\nMŕtvica prichádza náhle. Skús tri veci:\n• Povedz mu, nech sa usmeje. Klesol jeden kútik?\n• Nech zdvihne obe ruky. Padá jedna dole?\n• Nech zopakuje jednoduchú vetu. Rozumieš mu?\n\nVarovať môže aj náhla strata zraku alebo prudká bolesť hlavy.\n\nStačí jeden príznak a volaj 155. Nečakaj, či to prejde, a zapamätaj si, kedy sa to začalo. Lekárom to pomôže rozhodnúť o liečbe.\n\nV roku 2024 mŕtvicu na Slovensku dostalo vyše 11-tisíc ľudí.\n\nPošli to rodičom.\n\nZdroj: Národné centrum zdravotníckych informácií, 27. 10. 2025',
    tagy: '#slovensko #doplatkyliekov #zdravie #mrtvica #prvapomoc',
  }),
  'doplatky/ekg-od-kolkych': () => ({
    obraz: { typ: 'kviz3d', scena: ['m1-ekg-0', 'm1-ekg'], posun: -190, zabery: ZABERY.ekg, nadpis: 'Od koľkých rokov patrí k prehliadke EKG?', velkostNadpisu: 86, moznosti: ['Od 30 rokov', 'Od 40 rokov', 'Od 60 rokov'], spravna: 1, vysvetlenie: 'Je súčasťou preventívnej prehliadky dospelých.', zdroj: 'Zdroj: zákon č. 577/2004 Z. z., príloha č. 2' },
    text: 'Preventívna prehliadka nie je len tlak a odber. Od určitého veku k nej patrí aj EKG. Od koľkých rokov?\n\nOd 40. EKG zaznamená elektrickú činnosť srdca a trvá pár minút. Nebolí to, na hrudník, ruky a nohy ti len pripevnia elektródy.\n\nNa preventívnu prehliadku u všeobecného lekára máš nárok každé dva roky, darcovia krvi každý rok. Hradí ju poisťovňa.\n\nBolesť na hrudi, ktorá neprechádza, nie je na prevenciu. Vtedy volaj 155.\n\nKedy si bol naposledy na prehliadke?\n\nZdroj: zákon č. 577/2004 Z. z., príloha č. 2',
    tagy: '#slovensko #doplatkyliekov #kviz #srdce #prevencia',
  }),
  'doplatky/antibiotika-a-virusy': () => ({
    obraz: { typ: 'scena', scena: ['m1-ant-0', 'm1-ant'], posun: 10, zabery: ZABERY.ant, nadpis: 'Zaberú antibiotiká na chrípku?', velkostNadpisu: 96, vy: 1385, veta: 'Nie. Účinkujú len na baktérie.', zaver: 'Chrípku aj nádchu spôsobujú vírusy.', zdroj: 'Zdroj: ECDC, Európske centrum pre kontrolu chorôb' },
    text: 'Máš horúčku, kašeľ a v skrinke zvyšok antibiotík z minula. Nechaj ich tam.\n\nAntibiotiká účinkujú len na baktérie. Chrípku, nádchu aj väčšinu prechladnutí spôsobujú vírusy a na tie nezaberú.\n\nPrečo na tom záleží: keď sa užívajú zbytočne, baktérie si na ne zvyknú a nabudúce nemusia zabrať, keď ich budeš naozaj potrebovať.\n\n• ber ich, len keď ti ich predpíše lekár\n• užívaj ich presne tak, ako povedal\n• zvyšok nikomu nedávaj a odnes ho do lekárne\n\nČi ide o vírus alebo baktériu, zistí lekár, niekedy mu pomôže rýchly test z prsta.\n\nNašiel by si doma zvyšok antibiotík?\n\nZdroj: Európske centrum pre prevenciu a kontrolu chorôb (ECDC)',
    tagy: '#slovensko #doplatkyliekov #zdravie #antibiotika #chripka',
  }),
  'doplatky/co-je-biopsia': () => ({
    obraz: { typ: 'scena', scena: ['m1-bio-0', 'm1-bio'], posun: 10, zabery: ZABERY.bio, nadpis: 'Čo je biopsia?', velkostNadpisu: 116, vy: 1385, veta: 'Odber kúska tkaniva na vyšetrenie.', zaver: 'Neznamená to hneď, že máš rakovinu.', zdroj: 'Zdroj: American Cancer Society' },
    text: '„Spravíme biopsiu.“ Tri slová, po ktorých mnohí od strachu prestanú počúvať. Čo znamenajú?\n\nLekár odoberie malý kúsok tkaniva alebo pár buniek a pošle ich do laboratória. Tam zistia, čo presne to je. Niekedy stačí tenká ihla, inokedy sa odoberie celé znamienko.\n\nBiopsia neznamená, že máš rakovinu. Robí sa práve preto, aby sa to zistilo, a výsledok môže byť aj zápal alebo neškodný útvar.\n\nNa čo sa spýtať:\n• bude to bolieť a dostanem znecitlivenie?\n• mám pred odberom vysadiť niektoré lieky?\n• kedy a od koho sa dozviem výsledok?\n\nPošli to niekomu, kto na odber práve čaká.\n\nZdroj: American Cancer Society',
    tagy: '#slovensko #doplatkyliekov #zdravie #biopsia #prevencia',
  }),
  'doplatky/mapa-plastickych-chirurgov': (D) => {
    const O = D.marec.plasticka, B = O.mesta.find(([n]) => n === 'Bratislava')[1];
    return {
      kontrola: O.pocet === 133 && O.miest === 25 && B === 53,
      obraz: { typ: 'scena', scena: ['m1-pla-0', 'm1-pla'], zabery: ZABERY.pla, nadpis: 'Kde ordinujú plastickí chirurgovia?', velkostNadpisu: 84, vy: 1385, veta: `V ${O.miest} mestách. Tam je náplasť.`, zaver: `Zo ${O.pocet} ambulancií je ${B} v Bratislave.`, zdroj: `Zdroj: e-VÚC, ${D.ambulancie.den}` },
      text: `Plastická chirurgia nie je len o kráse. Títo lekári liečia aj popáleniny, zranenia rúk, jazvy a pomáhajú po operácii prsníka.\n\nAmbulancií plastickej chirurgie je na Slovensku ${O.pocet}, v ${O.miest} mestách. Samotná Bratislava ich má ${B}. Podľa krajov:\n\n${O.kraje.filter(([, p]) => p).map(([n, p]) => `• ${n}: ${p}`).join('\n')}\n\n${O.kraje.filter(([, p]) => !p).map(([n]) => `${n} kraj v registri nemá ani jednu.`).join(' ')}\n\nZákroky zo zdravotných dôvodov môže hradiť poisťovňa, skrášľujúce si platíš sám. Rozhoduje dôvod, nie lekár.\n\nPrekvapilo ťa to číslo?\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.ambulancie.den}, vlastný výpočet`,
      tagy: '#slovensko #doplatkyliekov #zdravie #chirurgia #mapa',
    };
  },
  'doplatky/lokalna-alebo-celkova': () => ({
    obraz: { typ: 'scena', scena: ['m1-lok-0', 'm1-lok'], posun: 10, zabery: ZABERY.lok, nadpis: 'Lokálna alebo celková anestézia?', velkostNadpisu: 88, vy: 1385, veta: 'Pri lokálnej si hore, necítiš len jedno miesto.', zaver: 'Pri celkovej spíš a necítiš nič.', zdroj: 'Zdroj: MedlinePlus, anestézia' },
    text: 'Pred zákrokom ti povedia, akú anestéziu dostaneš. Aký je medzi nimi rozdiel?\n\n• Lokálna: znecitlivie malé miesto, napríklad ďasno u zubára. Si pri vedomí.\n• Regionálna: znecitlivie väčšiu časť tela, napríklad nohy pri cisárskom reze.\n• Celková: spíš, nič necítiš a nič si nepamätáš. Dýchanie, srdce aj tlak pri tebe celý čas stráži anestéziológ.\n\nKtorá je vhodná, závisí od zákroku a od tvojho zdravia. Pred celkovou musíš byť nalačno, presný čas ti povedia v nemocnici.\n\nPovedz vopred všetky lieky, alergie a to, či niekto v rodine zle znášal narkózu.\n\nMal si už niektorú z nich?\n\nZdroj: MedlinePlus, Národná lekárska knižnica USA',
    tagy: '#slovensko #doplatkyliekov #zdravie #operacia #anestezia',
  }),
  'doplatky/ortutovy-teplomer': () => ({
    obraz: { typ: 'scena', scena: ['m1-tep-0', 'm1-tep'], posun: 10, zabery: ZABERY.tep, nadpis: 'Máš doma ešte ortuťový teplomer?', velkostNadpisu: 86, vy: 1385, veta: 'V lekárni ho už nekúpiš, je to zakázané.', zaver: 'Starý patrí na zberný dvor, nie do koša.', zdroj: 'Zdroj: zákon č. 362/2011 Z. z.' },
    text: 'Strieborný pásik v skle pozná každý. Nový ortuťový teplomer však v lekárni nekúpiš, predávať sa už nesmie. Ortuť je jedovatá a pri izbovej teplote sa vyparuje.\n\nKeď sa ti rozbije:\n• otvor okno a pošli von deti aj zvieratá\n• nevysávaj ani nezametaj, kvapky by sa rozbili na menšie\n• v rukaviciach ich pozbieraj papierom alebo lepiacou páskou do zatváracieho pohára\n• pohár odovzdaj ako nebezpečný odpad\n\nAj celý teplomer, ktorý už nechceš, odnes na zberný dvor. Do koša ani do odpadu nepatrí.\n\nNájdeš doma ešte jeden? Pozri sa do zásuvky u rodičov.\n\nZdroj: zákon č. 362/2011 Z. z. o liekoch a zdravotníckych pomôckach',
    tagy: '#slovensko #doplatkyliekov #zdravie #teplomer #domacnost',
  }),
  'doplatky/preco-su-kosti-biele': () => ({
    obraz: { typ: 'scena', scena: ['m1-ron-0', 'm1-ron'], posun: 10, zabery: ZABERY.ron, nadpis: 'Prečo sú kosti na röntgene biele?', velkostNadpisu: 88, vy: 1385, veta: 'Vápnik v nich zastaví viac lúčov.', zaver: 'Cez pľúca lúče prejdú, preto sú tmavé.', zdroj: 'Zdroj: NIBIB, röntgenové vyšetrenie' },
    text: 'Každý tú snímku pozná. Ale prečo sú kosti práve biele?\n\nRöntgenové lúče prejdú telom a na druhej strane ich zachytí detektor. Kosti obsahujú vápnik a ten veľa lúčov pohltí, preto na snímke ostane svetlé miesto. Svaly pohltia menej a sú sivé. Pľúca sú plné vzduchu, a preto takmer čierne.\n\nZlomenina sa ukáže ako tmavá čiara v bielej kosti.\n\nPred snímkou povedz, ak si alebo môžeš byť tehotná, a zlož šperky. Kov lúče neprepustí a zakryl by, čo lekár hľadá.\n\nKde všade ťa už röntgenovali?\n\nZdroj: NIBIB, Národný ústav biomedicínskeho zobrazovania USA',
    tagy: '#slovensko #doplatkyliekov #zdravie #rontgen #zaujimavosti',
  }),
  'doplatky/stlacanie-hrudnika': () => ({
    obraz: { typ: 'kviz3d', scena: ['m1-kpr-0', 'm1-kpr'], posun: -200, zabery: ZABERY.kpr, nadpis: 'Ako rýchlo stláčať hrudník pri oživovaní?', velkostNadpisu: 82, moznosti: ['30-krát za minútu', '60-krát za minútu', '100 až 120-krát za minútu'], spravna: 2, vysvetlenie: 'Do hĺbky 5 až 6 centimetrov. Volaj\u00a0155.', zdroj: 'Zdroj: Európska resuscitačná rada' },
    text: 'Človek pred tebou odpadne, nereaguje a nedýcha normálne. Čo teraz?\n\n1. Volaj 155 a zapni si hlasitý odposluch.\n2. Ruky daj na stred hrudníka.\n3. Stláčaj 100 až 120-krát za minútu, do hĺbky 5 až 6 centimetrov.\n4. Neprestávaj, kým nepríde pomoc. Keď je pri tebe niekto ďalší, striedajte sa.\n\nJe to rýchlejšie, než si väčšina ľudí myslí, skoro dva razy za sekundu. Operátor na linke ti bude rátať. Dýchať z úst do úst nemusíš, ak to nevieš.\n\nBáť sa netreba. Človeku, ktorý nedýcha, pomôže aj nedokonalé stláčanie viac než žiadne.\n\nUložil si si tento príspevok?\n\nZdroj: odporúčania Európskej resuscitačnej rady (ERC)',
    tagy: '#slovensko #doplatkyliekov #kviz #prvapomoc #resuscitacia',
  }),
  'doplatky/pismeno-atc': () => ({
    obraz: { typ: 'scena', scena: ['m1-atc-0', 'm1-atc'], posun: 10, zabery: ZABERY.atc, nadpis: 'Čo znamená prvé písmeno v ATC kóde?', velkostNadpisu: 84, vy: 1385, veta: 'Časť tela, na ktorú liek pôsobí.', zaver: 'Písmeno C je srdce a\u00a0cievy, N\u00a0sú nervy.', zdroj: 'Zdroj: WHO, ATC klasifikácia' },
    text: 'Každý liek má okrem názvu aj ATC kód. Nájdeš ho v databázach liekov aj na našom webe. Prvé písmeno ti prezradí, na čo je.\n\nSkupín je štrnásť:\n• A: trávenie a látková výmena\n• B: krv\n• C: srdce a cievy\n• D: koža\n• G: pohlavné a močové orgány\n• H: hormóny\n• J: infekcie\n• L: nádory a imunita\n• M: svaly a kosti\n• N: nervová sústava\n• P: parazity\n• R: dýchanie\n• S: oči a uši\n• V: rôzne\n\nKód je rovnaký na celom svete. Keď majú dva lieky celý kód rovnaký, majú aj rovnakú účinnú látku. O zámene sa však vždy poraď s lekárnikom.\n\nAkým písmenom sa začína ten tvoj?\n\nZdroj: Svetová zdravotnícka organizácia, ATC klasifikácia',
    tagy: '#slovensko #doplatkyliekov #lieky #atc #lekaren',
  }),
  'doplatky/ako-vidi-ultrazvuk': () => ({
    obraz: { typ: 'scena', scena: ['m1-son-0', 'm1-son'], posun: 10, zabery: ZABERY.son, nadpis: 'Ako vidí ultrazvuk?', velkostNadpisu: 104, vy: 1385, veta: 'Počúva ozvenu, podobne ako netopier.', zaver: 'Bez röntgenových lúčov, aj v tehotenstve.', zdroj: 'Zdroj: NIBIB, ultrazvuk' },
    text: 'Studený gél, sonda na bruchu a na obrazovke sivý obraz. Ako to funguje?\n\nSonda vysiela zvuk taký vysoký, že ho nepočuješ. Zvuk sa od orgánov odrazí a sonda ozvenu zachytí. Podľa toho, ako dlho sa vracala, počítač nakreslí obraz. Podobne sa v tme orientujú netopiere.\n\nNačo je gél? Medzi sondou a kožou by inak ostal vzduch a ten zvuk takmer neprepustí.\n\nUltrazvuk nepoužíva röntgenové lúče, preto sa ním sleduje aj bábätko v brušku. Vyšetrenie väčšinou nebolí.\n\nPred ultrazvukom brucha zvyčajne nemáš jesť, spýtaj sa na to pri objednaní.\n\nČo ti už vyšetrovali ultrazvukom?\n\nZdroj: NIBIB, Národný ústav biomedicínskeho zobrazovania USA',
    tagy: '#slovensko #doplatkyliekov #zdravie #ultrazvuk #zaujimavosti',
  }),
  'doplatky/co-je-placebo': () => ({
    obraz: { typ: 'scena', scena: ['d15-pla-0', 'd15-pla'], posun: 10, nadpis: 'Čo je placebo?', velkostNadpisu: 104, vy: 1385, veta: 'Vyzerá ako liek, no účinnú látku nemá.', zaver: 'V štúdiách ukáže, či liek naozaj funguje.', zdroj: 'Zdroj: nariadenie (EÚ) č. 536/2014' },
    text: 'Dve rovnaké kapsuly. V jednej je liek, v druhej nič. Tá druhá sa volá placebo.\n\nPoužíva sa v klinických štúdiách. Časť ľudí dostane liek, časť placebo a často ani lekár nevie, kto čo má. Keď sa ľuďom s liekom darí lepšie, je to dôkaz, že účinkuje.\n\nZaujímavé je, že niektorým ľuďom sa uľaví aj po placebe. Volá sa to placebo efekt.\n\nV lekárni ti placebo namiesto lieku nedajú. Do štúdie sa dá vstúpiť len s písomným súhlasom.\n\nPrihlásil by si sa do klinickej štúdie?\n\nZdroj: nariadenie (EÚ) č. 536/2014 o klinickom skúšaní liekov',
    tagy: '#slovensko #doplatkyliekov #lieky #placebo #veda',
  }),
  'doplatky/akutna-alebo-chronicka': () => ({
    obraz: { typ: 'scena', scena: ['d15-akc-0', 'd15-akc'], posun: 20, nadpis: 'Akútna alebo chronická choroba?', velkostNadpisu: 88, vy: 1385, veta: 'Akútna príde náhle a trvá krátko.', zaver: 'Chronická trvá dlho, často roky.', zdroj: 'Zdroj: klasifikácia chorôb MKCH-10' },
    text: 'V správe od lekára býva slovo akútny alebo chronický. Aký je v tom rozdiel?\n\n• Akútna choroba vznikne náhle a väčšinou trvá dni až týždne. Napríklad chrípka.\n• Chronická trvá dlho, často celé roky. Napríklad cukrovka alebo astma.\n\nSlovo nehovorí o tom, čo je horšie. Akútna choroba môže ohroziť život za pár hodín a s chronickou sa dá dobre žiť, keď ju liečiš a chodíš na kontroly.\n\nKtoré slovo z lekárskej správy by si chcel vysvetliť? Napíš do komentára.\n\nZdroj: Medzinárodná klasifikácia chorôb, 10. revízia (MKCH-10)',
    tagy: '#slovensko #doplatkyliekov #zdravie #slovnik #lekar',
  }),

  // 15. až 28. 2. 2027, scény f4.py
  'fakticka/statna-pecat': () => ({
    obraz: { typ: "kviz3d", scena: ["f4-pec-0", "f4-pec"], posun: -190, nadpis: "Kto uschováva štátnu pečať?", velkostNadpisu: 90, moznosti: ["Prezident", "Predseda vlády", "Národná rada"], spravna: 0, vysvetlenie: "V strede pečate je štátny znak.", zdroj: "Zdroj: zákon č. 63/1993 Z. z., § 12" },
    text: "Kto uschováva štátnu pečať?\n\nPrezident. Zákon hovorí, že u neho je uložené pečatidlo, teda nástroj, ktorým sa pečať odtlačí.\n\nPečať je okrúhla a má priemer 45 milimetrov. V strede je štátny znak, okolo neho nápis Slovenská republika a dole lipový lístok. Dáva sa napríklad na originál ústavy a na medzinárodné zmluvy.\n\nTipli ste si správne?\n\nZdroj: zákon č. 63/1993 Z. z. o štátnych symboloch, § 12",
    tagy: "#slovensko #parlament #kviz #prezident #vedeliste",
  }),
  'fakticka/hokej-alebo-futbal': () => ({
    obraz: { typ: "scena", scena: ["f4-hok-0", "f4-hok"], posun: 50, body: [["<span style=\"position:static;font-size:56px\">89</span><br><span style=\"position:static;font-size:30px;font-weight:600\">hokej</span>", 348, 1139, "#fff"], ["<span style=\"position:static;font-size:56px\">240</span><br><span style=\"position:static;font-size:30px;font-weight:600\">futbal</span>", 734, 1014, "#7fe9cf"]], nadpis: "Zaznel v parlamente viac hokej, alebo futbal?", velkostNadpisu: 76, vy: 1385, veta: "Futbal. Zaznel 240-krát.", zaver: "Hokej 89-krát.", zdroj: "Zdroj: prepisy rozpravy, nrsr.sk, k 15. 12. 2026" },
    text: "Hokej, alebo futbal? O čom sa v parlamente hovorí viac?\n\nFutbal vyhráva jasne. Od októbra 2023 zaznelo slovo futbal 240-krát, slovo hokej 89-krát.\n\nRátame ich vo všetkých pádoch. Slová ako futbalista či hokejový nerátame.\n\nČo by ste čakali vy?\n\nZdroj: prepisy rozpravy na nrsr.sk k 15. 12. 2026, vlastný výpočet",
    tagy: "#slovensko #parlament #hokej #futbal #cisla",
  }),
  'fakticka/dvadsat-sekund': () => ({
    obraz: { typ: "kviz3d", scena: ["f4-dva-0", "f4-dva"], posun: -160, nadpis: "Koľko sekúnd má poslanec na hlasovanie?", velkostNadpisu: 84, moznosti: ["10 sekúnd", "20 sekúnd", "60 sekúnd"], spravna: 1, vysvetlenie: "Za ten čas musí stlačiť tlačidlo.", zdroj: "Zdroj: zákon č. 350/1996 Z. z., § 39" },
    text: "Koľko sekúnd má poslanec na to, aby hlasoval?\n\nDvadsať. Toľko podľa zákona trvá interval, keď sa hlasuje cez hlasovacie zariadenie. Národná rada sa môže dohodnúť aj na inom čase.\n\nPotom predsedajúci oznámi, koľkí boli za, proti, koľkí sa zdržali a koľkí nehlasovali.\n\nStihli by ste to?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 39",
    tagy: "#slovensko #parlament #kviz #hlasovanie #narodnarada",
  }),
  'fakticka/predbezna-informacia': () => ({
    obraz: { typ: "scena", scena: ["f4-pre-0", "f4-pre"], posun: 50, nadpis: "Dá sa zistiť, aký zákon sa ešte len chystá?", velkostNadpisu: 82, vy: 1385, veta: "Áno. Volá sa to predbežná informácia.", zaver: "Je v nej cieľ zákona aj termín.", zdroj: "Zdroj: zákon č. 400/2015 Z. z., § 9" },
    text: "Dá sa zistiť, aký zákon sa ešte len chystá?\n\nÁno. Ministerstvo zverejní na portáli Slov-Lex predbežnú informáciu ešte predtým, než zákon napíše. Uvedie v nej, čo chce dosiahnuť, aký je dnešný stav a kedy budú môcť ľudia návrh pripomienkovať.\n\nJe to prvá chvíľa, keď sa verejnosť o budúcom zákone dozvie.\n\nVedeli ste o tejto možnosti?\n\nZdroj: zákon č. 400/2015 Z. z. o tvorbe právnych predpisov, § 9",
    tagy: "#slovensko #parlament #zakony #slovlex #vedeliste",
  }),
  'fakticka/vybor-s-navrhmi': () => ({
    obraz: { typ: "scena", scena: ["f4-vyb-0", "f4-vyb"], posun: 90, body: [["<span style=\"position:static;font-size:44px\">159</span><br><span style=\"position:static;font-size:24px;font-weight:600\">financie</span>", 181, 612, "#ffd27a"], ["<span style=\"position:static;font-size:44px\">136</span><br><span style=\"position:static;font-size:24px;font-weight:600\">sociálne veci</span>", 362, 672, "#fff"], ["<span style=\"position:static;font-size:44px\">127</span><br><span style=\"position:static;font-size:24px;font-weight:600\">ústavnoprávny</span>", 540, 692, "#fff"], ["<span style=\"position:static;font-size:44px\">80</span><br><span style=\"position:static;font-size:24px;font-weight:600\">hospodárstvo</span>", 716, 809, "#fff"], ["<span style=\"position:static;font-size:44px\">72</span><br><span style=\"position:static;font-size:24px;font-weight:600\">samospráva</span>", 890, 828, "#fff"]], nadpis: "Ktorý výbor má na starosti najviac návrhov zákonov?", velkostNadpisu: 76, vy: 1385, veta: "Výbor pre financie a rozpočet. Má ich 159.", zaver: "Druhý je výbor pre sociálne veci.", zdroj: "Zdroj: nrsr.sk, k 15. 12. 2026" },
    text: "Každý návrh zákona dostane jeden hlavný výbor, volá sa gestorský. Ktorý ich má najviac?\n\n• financie a rozpočet: 159\n• sociálne veci: 136\n• ústavnoprávny výbor: 127\n• hospodárske záležitosti: 80\n• verejná správa: 72\n\nPozreli sme sa na návrhy od októbra 2023, pri ktorých je gestorský výbor na stránke Národnej rady uvedený.\n\nKtorú oblasť by ste tipovali vy?\n\nZdroj: nrsr.sk, údaje k 15. 12. 2026, vlastný výpočet",
    tagy: "#slovensko #parlament #zakony #vybory #cisla",
  }),
  'fakticka/volit-vo-vazeni': () => ({
    obraz: { typ: "kviz3d", scena: ["f4-vaz-0", "f4-vaz"], posun: -150, nadpis: "Môže voliť človek vo väzení?", velkostNadpisu: 90, moznosti: ["Áno", "Nie", "Len vo väzbe"], spravna: 0, vysvetlenie: "Komisia príde s prenosnou schránkou.", zdroj: "Zdroj: zákon č. 180/2014 Z. z., § 3, 4 a 24" },
    text: "Môže voliť človek, ktorý je vo väzení?\n\nÁno. Zákon už výkon trestu medzi prekážky volebného práva neráta, jedinou je obmedzenie slobody pre ochranu verejného zdravia.\n\nÚstav dohodne s okrskovou komisiou čas, keď príde s prenosnou schránkou. Totožnosť sa overí preukazom odsúdeného alebo obvineného.\n\nTipli ste si správne?\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 3, § 4 a § 24",
    tagy: "#slovensko #parlament #kviz #volby #vedeliste",
  }),
  'fakticka/poslanecke-gremium': () => ({
    obraz: { typ: "scena", scena: ["f4-gre-0", "f4-gre"], posun: 55, nadpis: "Kde sa radia zástupcovia poslaneckých klubov?", velkostNadpisu: 80, vy: 1385, veta: "V poslaneckom grémiu.", zaver: "Jeho stanoviská sú len odporúčania.", zdroj: "Zdroj: zákon č. 350/1996 Z. z., § 66" },
    text: "Kde sa medzi schôdzami dohadujú zástupcovia poslaneckých klubov?\n\nV poslaneckom grémiu. Zvoláva ho predseda Národnej rady a preberajú sa na ňom politické a procedurálne otázky, napríklad priebeh schôdze.\n\nPočet miest závisí od veľkosti klubu, na každých pätnásť poslancov pripadá približne jeden člen. Stanoviská grémia sú len odporúčania.\n\nPočuli ste už o ňom?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 66",
    tagy: "#slovensko #parlament #narodnarada #poslanci #vedeliste",
  }),
  'fakticka/nariadenie-vlady': () => ({
    obraz: { typ: "kviz3d", scena: ["f4-nrv-0", "f4-nrv"], posun: -200, nadpis: "Kto podpisuje nariadenie vlády?", velkostNadpisu: 90, moznosti: ["Prezident", "Predseda vlády", "Minister"], spravna: 1, vysvetlenie: "Vláda ním spresňuje zákon.", zdroj: "Zdroj: Ústava SR, čl. 120" },
    text: "Kto podpisuje nariadenie vlády?\n\nPredseda vlády. Prezident ho na rozdiel od zákona nepodpisuje.\n\nNariadením môže vláda vykonať zákon, teda upresniť podrobnosti, a to len v jeho medziach.\n\nTipli ste si správne?\n\nZdroj: Ústava Slovenskej republiky, čl. 120",
    tagy: "#slovensko #parlament #kviz #vlada #ustava",
  }),
  'fakticka/zakony-za-tri-roky': () => ({
    obraz: { typ: "scena", scena: ["f4-zbi-0", "f4-zbi"], posun: 100, body: [["<span style=\"position:static;font-size:56px\">134</span><br><span style=\"position:static;font-size:30px;font-weight:600\">2024</span>", 251, 566, "#ffd27a"], ["<span style=\"position:static;font-size:56px\">108</span><br><span style=\"position:static;font-size:30px;font-weight:600\">2025</span>", 540, 657, "#fff"], ["<span style=\"position:static;font-size:56px\">111</span><br><span style=\"position:static;font-size:30px;font-weight:600\">2026</span>", 826, 646, "#fff"]], nadpis: "V ktorom roku pribudlo najviac zákonov?", velkostNadpisu: 84, vy: 1385, veta: "V roku 2024. Vyšlo ich 134.", zaver: "Vlani 111, rok predtým 108.", zdroj: "Zdroj: Slov-Lex, Zbierka zákonov, 2024 – 2026" },
    text: "Koľko zákonov vyjde v Zbierke zákonov za jeden rok?\n\n• 2024: 134\n• 2025: 108\n• 2026: 111\n\nRátame nové zákony, novely aj ústavné zákony, ktoré vyhlásili v danom roku. Jeden list v kope je jeden zákon.\n\nPripadá vám to veľa, alebo málo?\n\nZdroj: Slov-Lex, Zbierka zákonov Slovenskej republiky, vlastný výpočet",
    tagy: "#slovensko #parlament #zakony #slovlex #cisla",
  }),
  'fakticka/mesto-v-ustave': () => ({
    obraz: { typ: "kviz3d", scena: ["f4-mst-0", "f4-mst"], posun: -200, nadpis: "Ktoré mesto spomína ústava?", velkostNadpisu: 90, moznosti: ["Bratislavu", "Košice", "Obe mestá"], spravna: 0, vysvetlenie: "Je v nej ako hlavné mesto.", zdroj: "Zdroj: Ústava SR, čl. 10" },
    text: "Ktoré slovenské mesto spomína naša ústava?\n\nIba Bratislavu. V desiatom článku je napísané, že je hlavným mestom Slovenskej republiky.\n\nKošice v texte ústavy nenájdete, hoci v nich sídli Ústavný súd. Jeho sídlo určuje zákon.\n\nTipli ste si správne?\n\nZdroj: Ústava Slovenskej republiky, čl. 10",
    tagy: "#slovensko #parlament #kviz #ustava #bratislava",
  }),
  'fakticka/preambula-ustavy': () => ({
    obraz: { typ: "scena", scena: ["f4-prm-0", "f4-prm"], posun: 50, nadpis: "Akými slovami sa začína naša ústava?", velkostNadpisu: 84, vy: 1385, veta: "„My, národ slovenský“.", zaver: "Ďalej hovorí aj o menšinách a občanoch.", zdroj: "Zdroj: Ústava SR, preambula" },
    text: "Akými slovami sa začína slovenská ústava?\n\n„My, národ slovenský“. Je to úvod, ktorému sa hovorí preambula.\n\nPripomína dedičstvo predkov, hlási sa k demokratickej forme vlády a spomína aj príslušníkov národnostných menšín a etnických skupín. Končí sa slovami, že ústavu schvaľujú občania prostredníctvom svojich zástupcov.\n\nPamätáte si ju zo školy?\n\nZdroj: Ústava Slovenskej republiky č. 460/1992 Zb., preambula",
    tagy: "#slovensko #parlament #ustava #slovenskarepublika #vedeliste",
  }),
  'fakticka/clen-okrskovej-komisie': () => ({
    obraz: { typ: "kviz3d", scena: ["f4-kos-0", "f4-kos"], posun: -215, nadpis: "Od koľkých rokov môžete sedieť vo volebnej komisii?", velkostNadpisu: 78, moznosti: ["Od 18 rokov", "Od 21 rokov", "Od 25 rokov"], spravna: 0, vysvetlenie: "Rovnako ako pri práve voliť.", zdroj: "Zdroj: zákon č. 180/2014 Z. z., § 18 a 49" },
    text: "Od koľkých rokov môžete byť členom okrskovej volebnej komisie?\n\nOd osemnástich. Treba mať aj trvalý pobyt na Slovensku a spôsobilosť na právne úkony.\n\nČlenov navrhujú strany, ktoré kandidujú. Keď je ich málo, ostatných vymenuje starosta.\n\nSedeli ste už niekedy v komisii?\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 18 a 49",
    tagy: "#slovensko #parlament #kviz #volby #vedeliste",
  }),
  'fakticka/kto-ma-slovo': () => ({
    obraz: { typ: "scena", scena: ["f4-prd-0", "f4-prd"], posun: 50, nadpis: "Kto má v parlamente slovo najčastejšie?", velkostNadpisu: 84, vy: 1385, veta: "Ten, kto schôdzu vedie.", zaver: "Slovo mal približne 26-tisíckrát.", zdroj: "Zdroj: prepisy rozpravy, nrsr.sk, k 15. 12. 2026" },
    text: "Kto má v Národnej rade slovo najčastejšie? Žiadny z rečníkov v rozprave.\n\nJe to predsedajúci, teda ten, kto práve vedie schôdzu. Od októbra 2023 mal slovo približne 26-tisíckrát, často len na jednu vetu. Otvára body, udeľuje slovo, vyhlasuje hlasovania a oznamuje výsledky.\n\nPri vedení schôdze sa strieda predseda Národnej rady s podpredsedami. Vystúpenia rátame spolu, bez ohľadu na to, kto schôdzu viedol.\n\nČakali by ste to?\n\nZdroj: prepisy rozpravy na nrsr.sk k 15. 12. 2026, vlastný výpočet",
    tagy: "#slovensko #parlament #narodnarada #rozprava #cisla",
  }),
  'fakticka/co-je-uznesenie': () => ({
    obraz: { typ: "scena", scena: ["f4-uzn-0", "f4-uzn"], posun: 50, nadpis: "Aký je rozdiel medzi zákonom a uznesením?", velkostNadpisu: 82, vy: 1385, veta: "Zákonom sa musia riadiť všetci.", zaver: "Uznesenie je rozhodnutie parlamentu.", zdroj: "Zdroj: zákon č. 350/1996 Z. z., § 40, Ústava SR, čl. 84" },
    text: "Parlament neschvaľuje len zákony. Často prijíma aj uznesenia. Aký je v tom rozdiel?\n\nZákon platí pre každého a vyjde v Zbierke zákonov. Uznesenie je rozhodnutie Národnej rady o konkrétnej veci, napríklad o skrátení volebného obdobia alebo o tom, že niečo žiada od vlády.\n\nPodpisuje ho predseda Národnej rady a dvaja overovatelia.\n\nVedeli ste, v čom sa líšia?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 40, Ústava SR, čl. 84",
    tagy: "#slovensko #parlament #narodnarada #zakony #vedeliste",
  }),
  'fakticka/kolko-europoslancov': () => ({
    obraz: { typ: "kviz3d", scena: ["f4-eur-0", "f4-eur"], posun: -190, nadpis: "Koľko europoslancov má Slovensko?", velkostNadpisu: 88, moznosti: ["10", "15", "20"], spravna: 1, vysvetlenie: "Volíme ich na päť rokov.", zdroj: "Zdroj: Európsky parlament, volebné obdobie 2024 – 2029" },
    text: "Koľko poslancov má Slovensko v Európskom parlamente?\n\nPätnásť. Volíme ich na päť rokov, naposledy v júni 2024.\n\nPočet závisí od veľkosti krajiny. Malé štáty majú najmenej 6 poslancov, najväčšie najviac 96.\n\nTipli ste si správne?\n\nZdroj: Európsky parlament, volebné obdobie 2024 – 2029, Zmluva o Európskej únii, čl. 14",
    tagy: "#slovensko #parlament #kviz #europskyparlament #eu",
  }),
  'fakticka/ucast-vo-volbach': () => ({
    obraz: { typ: "scena", scena: ["f4-uca-0", "f4-uca"], posun: 70, body: [["75,7<br><span style=\"position:static;font-size:22px;font-weight:600\">1994</span>", 171, 743, "#fff"], ["84,2<br><span style=\"position:static;font-size:22px;font-weight:600\">1998</span>", 262, 699, "#ffd27a"], ["70,1<br><span style=\"position:static;font-size:22px;font-weight:600\">2002</span>", 356, 771, "#fff"], ["54,7<br><span style=\"position:static;font-size:22px;font-weight:600\">2006</span>", 449, 848, "#ff9d90"], ["58,8<br><span style=\"position:static;font-size:22px;font-weight:600\">2010</span>", 540, 827, "#fff"], ["59,1<br><span style=\"position:static;font-size:22px;font-weight:600\">2012</span>", 631, 826, "#fff"], ["59,8<br><span style=\"position:static;font-size:22px;font-weight:600\">2016</span>", 723, 822, "#fff"], ["65,8<br><span style=\"position:static;font-size:22px;font-weight:600\">2020</span>", 815, 792, "#fff"], ["68,5<br><span style=\"position:static;font-size:22px;font-weight:600\">2023</span>", 907, 779, "#7fe9cf"]], nadpis: "Kedy bola účasť v parlamentných voľbách najvyššia?", velkostNadpisu: 76, vy: 1385, veta: "V roku 1998. Prišlo 84 percent voličov.", zaver: "Najnižšia bola v roku 2006.", zdroj: "Zdroj: Štatistický úrad SR, 1994 – 2023" },
    text: "Kedy prišlo k parlamentným voľbám najviac voličov?\n\n• 1994: 75,65 %\n• 1998: 84,24 %\n• 2002: 70,06 %\n• 2006: 54,67 %\n• 2010: 58,83 %\n• 2012: 59,11 %\n• 2016: 59,82 %\n• 2020: 65,80 %\n• 2023: 68,51 %\n\nOd roku 2006 účasť pri každých voľbách rástla.\n\nPamätáte si svoje prvé voľby?\n\nZdroj: Štatistický úrad SR, výsledky volieb do Národnej rady",
    tagy: "#slovensko #parlament #volby #ucast #cisla",
  }),
  'fakticka/bod-programu': () => ({
    obraz: { typ: "scena", scena: ["f4-bod-0", "f4-bod"], posun: 50, nadpis: "Ako sa dostane nový bod na program schôdze?", velkostNadpisu: 82, vy: 1385, veta: "Poslanec ho navrhne. Má na to minútu.", zaver: "Rozhodne o tom hlasovanie.", zdroj: "Zdroj: zákon č. 350/1996 Z. z., § 24" },
    text: "Kto rozhoduje, o čom bude parlament rokovať?\n\nProgram navrhne predseda Národnej rady. Každý poslanec ho môže navrhnúť doplniť alebo zmeniť, návrh musí odovzdať písomne pred začiatkom schôdze a na jeho predstavenie má jednu minútu. O programe sa potom hlasuje.\n\nPočas schôdze môže nový bod navrhnúť už len predseda Národnej rady alebo aspoň tri poslanecké kluby spolu.\n\nČo by ste na program dali vy?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 24",
    tagy: "#slovensko #parlament #narodnarada #poslanci #vedeliste",
  }),
  'fakticka/ospravedlnenie-poslanca': () => ({
    obraz: { typ: "kviz3d", scena: ["f4-osp-0", "f4-osp"], posun: -140, nadpis: "Koľko najviac smie trvať ospravedlnenie poslanca?", velkostNadpisu: 78, moznosti: ["2 minúty", "5 minút", "10 minút"], spravna: 0, vysvetlenie: "Inak mu môže hroziť pokuta.", zdroj: "Zdroj: zákon č. 350/1996 Z. z., § 139" },
    text: "Keď poslanec vo svojom vystúpení urazí kolegu, výbor mu môže odporučiť, aby sa na najbližšej schôdzi ospravedlnil. Koľko má na to času?\n\nNajviac dve minúty. Keď to neurobí, môže mu Národná rada uložiť pokutu 1 000 eur.\n\nStačili by vám na ospravedlnenie dve minúty?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 139 ods. 1",
    tagy: "#slovensko #parlament #kviz #poslanci #narodnarada",
  }),
  'fakticka/rovnost-hlasov': () => ({
    obraz: { typ: 'kvizFilm', film: { dir: `${process.env.GRAFIKA ?? '/tmp/grafika'}/film-rov`, n: 390 }, hak: 'Nerozhodne.<br>Čo teraz?', nadpis: 'Štátna komisia pre voľby hlasuje nerozhodne.', moznosti: ['Rozhodne predseda', 'Žrebuje sa', 'Hlasuje sa znova'], odpoved: 'Rozhodne predseda', velkostOdpovede: 112, vysvetlenie: 'Jeho hlas je vtedy rozhodujúci.', zdroj: 'Zdroj: zákon č. 180/2014 Z. z., § 15' },
    text: "Čo sa stane, keď je pri hlasovaní Štátnej komisie pre voľby rovnaký počet hlasov na oboch stranách?\n\nRozhodne hlas predsedu komisie. V ostatných volebných komisiách to tak nie je, tam sa pri rovnosti hlasov návrh považuje za odmietnutý.\n\nTipli ste si správne?\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 15 a 18",
    tagy: "#slovensko #parlament #kviz #volby #vedeliste",
  }),
  'fakticka/kolko-je-volicov': () => ({
    obraz: { typ: "kviz3d", scena: ["f4-vol-0", "f4-vol"], posun: -120, nadpis: "Koľko ľudí mohlo voliť v parlamentných voľbách 2023?", velkostNadpisu: 76, moznosti: ["3,4 milióna", "4,4 milióna", "5,4 milióna"], spravna: 1, vysvetlenie: "Hlasovať prišli viac ako tri milióny.", zdroj: "Zdroj: Štatistický úrad SR, OBSE, voľby 2023" },
    text: "Koľko voličov bolo zapísaných v zoznamoch pri parlamentných voľbách v roku 2023?\n\nPribližne 4,4 milióna, presne 4 388 872. Prišlo ich 68,51 percenta, teda viac ako tri milióny.\n\nTipli ste si správne?\n\nZdroj: Štatistický úrad SR a správa pozorovateľov OBSE o voľbách do Národnej rady 30. 9. 2023",
    tagy: "#slovensko #parlament #kviz #volby #cisla",
  }),
  'fakticka/kto-vymenuva-rektorov': () => ({
    obraz: { typ: "kviz3d", scena: ["f4-rkt-0", "f4-rkt"], posun: -200, nadpis: "Kto vymenúva rektorov vysokých škôl?", velkostNadpisu: 86, moznosti: ["Prezident", "Minister školstva", "Predseda vlády"], spravna: 0, vysvetlenie: "Hovorí to priamo ústava.", zdroj: "Zdroj: Ústava SR, čl. 102" },
    text: "Kto vymenúva rektorov vysokých škôl?\n\nPrezident. Ústava mu dáva právo rektorov vymenúvať aj odvolávať a vymenúva aj vysokoškolských profesorov.\n\nTipli ste si správne?\n\nZdroj: Ústava Slovenskej republiky, čl. 102",
    tagy: "#slovensko #parlament #kviz #prezident #univerzita",
  }),
  'fakticka/kancelaria-narodnej-rady': () => ({
    obraz: { typ: "scena", scena: ["f4-kan-0", "f4-kan"], posun: 60, nadpis: "Kto sa stará, aby parlament fungoval?", velkostNadpisu: 86, vy: 1385, veta: "Kancelária Národnej rady.", zaver: "Vedie aj archív záznamov zo schôdzí.", zdroj: "Zdroj: zákon č. 350/1996 Z. z., § 143" },
    text: "Kto sa stará o to, aby schôdza parlamentu mohla prebehnúť?\n\nKancelária Národnej rady. Zabezpečuje odborné, organizačné a technické úlohy pre celú Národnú radu aj jej výbory, vedie parlamentnú dokumentáciu a tlačovú službu.\n\nNa webe má aj verejný archív, v ktorom si môžete pozrieť záznamy zo schôdzí.\n\nPozerali ste už niekedy schôdzu zo záznamu?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 143",
    tagy: "#slovensko #parlament #narodnarada #kancelaria #vedeliste",
  }),

  ...MAREC,
};
