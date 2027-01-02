// Témy príspevkov Faktická poznámka. Čísla sa počítajú z dát webu, definície sú rovnaké ako na faktickapoznamka.sk.
// Pravidlá nestrannosti: žiadne mená poslancov, strán ani klubov, žiadne hodnotenie, vždy zdroj a obdobie.
// Nepoužívať dĺžku vystúpení: v údajoch nrsr.sk sú pri niektorých zjavné chyby (faktická poznámka „8 hodín“).
const cis = (v, d = 0) => v.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });
const TAGY = '#slovensko #parlament #narodnarada';
const OBD = 'od októbra 2023';

import { obr, body, popisy, velke, veta } from './grafika.mjs';
import { MAREC } from './temy-fakticka-marec.mjs';

const STRED = (h) => `<div style="position:static;text-align:center;line-height:1.2">${h}</div>`;
const POSUN = { bezna: [250, 420], skratena: [250, 960] }; // popisy dráh v scéne j-skr-1
export const TEMY = {
  // Na pripnutie: platí dlhodobo, preto sa počet hlasovaní zaokrúhľuje nadol. Tvrdenia podľa stránok O projekte a Ochrana súkromia.
  'kto-sme': (D) => {
    const n = Math.floor(D.hlasovani / 100) * 100;
    return {
      snimky: [
        { typ: 'cObal', nadpis: 'Kto sme<br>a odkiaľ máme údaje', cislo: `${cis(n)}+`, velkost: 262, otazka: 'hlasovaní Národnej rady na jednom mieste', zdroj: `Zdroj: nrsr.sk, 25. 10. 2023 – ${D.stav}` },
        { typ: 'aRebricek', bezPoradia: true, nadpis: 'Odkiaľ sú naše údaje', riadky: [['Národná rada SR', 'hlasovania, rozprava, zákony', ''], ['Slov-Lex', 'pripravované zákony', ''], ['Rokovania vlády', 'program a materiály vlády', ''], ['Register partnerov', 'verejného sektora (RPVS)', ''], ['Centrálny register zmlúv', 'zmluvy firiem so štátom', '']], zdroj: 'Podrobne: stránka O projekte' },
        { typ: 'cOnas', nadpis: 'Ako pracujeme', riadky: [['Bez strán a bez komentára', 'Nehodnotíme a nikoho nepodporujeme.'], ['Nie sme stránka parlamentu', 'Ak sa údaj líši, platí nrsr.sk.'], ['Našli ste chybu?', 'Napíšte na kontakt@faktickapoznamka.sk']], zdroj: 'IT Future s. r. o., IČO 52966593' },
      ],
      kontrola: n >= 4000,
      text: `Kto sme a odkiaľ máme údaje?\n\nFaktická poznámka je nezávislý web o práci Národnej rady SR. Ukazujeme, ako poslanci hlasujú, o čom hovoria a čo sa deje so zákonmi.\n\nÚdaje berieme z oficiálnych zdrojov:\n• Národná rada SR: hlasovania, rozprava, zákony\n• Slov-Lex a rokovania vlády: pripravované zákony a materiály\n• Register partnerov verejného sektora\n• Centrálny register zmlúv\n\nNehodnotíme a nikoho nepodporujeme. Nemáme väzbu na parlament, vládu ani politické strany a nie sme oficiálna stránka parlamentu. Ak sa niektorý údaj líši, platí ten na stránke Národnej rady. Web prevádzkuje spoločnosť IT Future s. r. o.\n\nNašli ste chybu? Napíšte nám správu alebo e-mail, adresa je na poslednom obrázku.`,
      tagy: `${TAGY} #faktickapoznamka`,
      popisy: [`Kto sme a odkiaľ máme údaje. Na webe je viac ako ${cis(n)} hlasovaní Národnej rady.`, 'Zdroje: Národná rada SR, Slov-Lex, rokovania vlády, Register partnerov verejného sektora a Centrálny register zmlúv.', 'Nehodnotíme a nikoho nepodporujeme, nie sme stránka parlamentu, chyby nám napíšte na kontakt@faktickapoznamka.sk.'],
    };
  },
  'fakticke-poznamky': (D) => {
    const z = `Zdroj: nrsr.sk, 25. 10. 2023 – ${D.stav}`, podiel = Math.round((100 * D.faktickych) / D.vystupeni);
    return {
      snimky: [
        { typ: 'cObal', nadpis: 'Toľko faktických poznámok zaznelo v parlamente', cislo: cis(D.faktickych), velkost: 265, otazka: 'v tomto volebnom období', zdroj: z },
        { typ: 'cRebricek', bezPoradia: true, nadpis: 'Viac ako polovica vystúpení', velkostNadpisu: 66, cislo: `${podiel} %`, velkost: 220, riadky: [['Faktické poznámky', cis(D.faktickych)], ['Vystúpenia v rozprave', cis(D.vRozprave)], ['Procedurálne návrhy', cis(D.procedurnych)], ['Všetky vystúpenia', cis(D.vystupeni)]], zdroj: z },
        { typ: 'cZaver', nadpis: 'Koľko smie trvať jedna?', cislo: '2 min', velkost: 300, text: 'Poslanec ňou reaguje na posledného rečníka v rozprave.', zdroj: 'Zdroj: zákon č. 350/1996, § 33' },
      ],
      kontrola: podiel > 50,
      text: `Čo je faktická poznámka? Krátka reakcia poslanca na vystúpenie posledného rečníka v rozprave. Podľa zákona smie trvať najviac dve minúty.\n\nV tomto volebnom období ich zaznelo ${cis(D.faktickych)}, čo je ${podiel} % všetkých vystúpení poslancov, ministrov a ďalších rečníkov. Vystúpení v rozprave bolo ${cis(D.vRozprave)}.\n\nPodľa faktickej poznámky sa volá aj táto stránka. Prinášame fakty z oficiálnych zdrojov, bez komentára.\n\nZdroj: nrsr.sk, 25. 10. 2023 – ${D.stav}, zákon č. 350/1996 Z. z., § 33`,
      tagy: `${TAGY} #faktickapoznamka`,
      popisy: [`V parlamente zaznelo ${cis(D.faktickych)} faktických poznámok.`, `Faktické poznámky tvoria ${podiel} % vystúpení.`, 'Faktická poznámka smie trvať najviac dve minúty.'],
    };
  },
  'kde-byvaju-poslanci': (D) => {
    const t = D.bydliska.filter((o) => o.pocet >= 4), z = `Zdroj: nrsr.sk, ${D.stav}`, pB = Math.round((100 * D.vBsk) / D.poslancov), oB = Math.round(100 * D.podielBsk);
    const posun = { Bratislava: [-40, 60], Košice: [-90, 60], Trnava: [-90, -190], Nitra: [10, 110], 'Banská Bystrica': [-190, -200], Prešov: [-120, -210] };
    return {
      snimky: [
        { typ: 'bObal', farba: 'poslanci', nadpis: 'Odkiaľ sú poslanci Národnej rady?', legenda: [['bydlisko poslancov', '#8ab4ff']], zdroj: z },
        { typ: 'bDetail', farba: 'poslanci', nadpis: 'Mestá, kde ich býva najviac', mierka: 1.045, stred: [80, 850], body: t.map((o) => ({ n: o.n, v: String(o.pocet), p: o.p, posun: posun[o.n] ?? [30, -100] })), zdroj: z },
        { typ: 'bZaver', farba: 'poslanci', cislo: `${pB} %`, farbaCisla: '#8ab4ff', text: `poslancov býva v Bratislavskom kraji. Žije v ňom ${oB} % obyvateľov Slovenska.`, zdroj: `${z}; ŠÚ SR` },
      ],
      kontrola: t.length <= 6 && t.every((o) => posun[o.n]),
      text: `Odkiaľ sú poslanci Národnej rady?\n\nMestá, v ktorých ich podľa profilov na nrsr.sk býva najviac:\n${t.map((o) => `• ${o.n}: ${o.pocet}`).join('\n')}\n\nV Bratislavskom kraji býva ${pB} % poslancov a ${oB} % obyvateľov Slovenska. Vo voľbách do Národnej rady je celé Slovensko jeden volebný obvod, poslanci teda nezastupujú jednotlivé kraje.\n\nZdroj: nrsr.sk, ${D.poslancov} poslancov, ktorí boli v zozname pri hlasovaní ${D.stav}; Štatistický úrad SR`,
      tagy: `${TAGY} #poslanci #bratislava`,
      popisy: ['Mapa Slovenska s bydliskami poslancov.', `Najviac poslancov býva v mestách: ${t.map((o) => `${o.n} ${o.pocet}`).join(', ')}.`, `V Bratislavskom kraji býva ${pB} % poslancov a ${oB} % obyvateľov.`],
    };
  },
  'kedy-sa-hlasuje': (D) => {
    const z = `Zdroj: nrsr.sk, 25. 10. 2023 – ${D.stav}`, h = (x) => D.poHodinach[x], podiel = Math.round((100 * (h(11) + h(17))) / D.hlasovani);
    const g1 = body('f27-1'), g2 = body('f27-2'), g3 = body('f27-3');
    const [naj, najPocet] = Object.entries(D.poDnoch).sort((a, b) => b[1] - a[1])[0], den = naj.split('-').reverse().map(Number).join('. ');
    return {
      snimky: [
        { typ: 'g', obr: obr('f27-1'), nadpis: 'Kedy poslanci<br>najčastejšie hlasujú?', p: [...[0, 3, 6, 9, 12, 15, 18, 21].map((i) => [`${i}.00`, ...g1[`h${i}`], 32]), ...[11, 17].map((i) => [`o ${i}. hodine`, g1[`t${i}`][0], g1[`t${i}`][1] - 40, 40, '#ffc04d', 1])], html: `<div style="left:72px;top:1200px;width:936px;font-size:42px;line-height:1.15;font-weight:700"><span style="color:#ffc04d">${podiel} % hlasovaní</span> v týchto dvoch hodinách</div>`, zdroj: z },
        { typ: 'g', obr: obr('f27-2'), nadpis: 'Počet hlasovaní<br>podľa hodiny', p: [...[7, 9, 11, 13, 15, 17, 19, 21, 23].map((i) => [i, ...g2[`h${i}`], 34]), ...[11, 12, 13, 17, 18].map((i) => [cis(h(i)), g2[`t${i}`][0], g2[`t${i}`][1] - ([11, 17].includes(i) ? 44 : i === 12 ? 62 : 28), [11, 17].includes(i) ? 58 : 30, [11, 17].includes(i) ? '#ffc04d' : '#b9ceff'])], html: `<div style="left:72px;top:1030px;width:936px;font-size:40px;line-height:1.2;font-weight:700">Spolu ${cis(D.hlasovani)} hlasovaní ${OBD}. O&nbsp;11.&nbsp;a&nbsp;17.&nbsp;hodine sa hlasuje podľa rokovacieho poriadku.</div>`, zdroj: z },
        { typ: 'g', obr: obr('f27-3'), nadpis: 'Každý stĺpec je<br>jeden deň hlasovania', velkost: 66, p: [[`${den}<br><b>${najPocet} hlasovaní</b>`, g3.naj[0] + 210, g3.naj[1] - 6, 34, '#ffc04d', 1], ...[2024, 2025, 2026].map((r) => [r, g3[`r${r}`][0] + 40, g3[`r${r}`][1] - 4, 38]), ...[1, 3, 5, 7, 9, 11].map((m) => [['jan', 'mar', 'máj', 'júl', 'sep', 'nov'][(m - 1) / 2], g3[`m2026-${m}`][0] + 20, g3[`m2026-${m}`][1] + 6, 28])], zdroj: `Zdroj: nrsr.sk, stav ${D.stav}` },
      ],
      kontrola: Object.entries(D.poHodinach).sort((a, b) => b[1] - a[1]).slice(0, 4).map((x) => x[0]).join() === '11,17,12,13',
      text: `Kedy sa v parlamente hlasuje? Spravidla o 11. a o 17. hodine, určuje to rokovací poriadok.\n\nPotvrdzujú to aj údaje. Z ${cis(D.hlasovani)} hlasovaní ${OBD} ich v týchto dvoch hodinách prebehlo ${podiel} %.\n\nNajviac hlasovaní za jeden deň bolo ${den}, a to ${najPocet}. Najneskoršie sa hlasovalo o ${D.neskoro.replace(':', '.')}.\n\nZdroj: nrsr.sk, 25. 10. 2023 – ${D.stav}, bez prezentácií`,
      tagy: `${TAGY} #hlasovanie`,
      popisy: [`Hodiny s počtom hlasovaní: ${podiel} % prebehlo medzi 11. a 12. alebo medzi 17. a 18. hodinou.`, `Hlasovania podľa hodiny: 11. hodina ${h(11)}, 17. hodina ${h(17)}, 12. hodina ${h(12)}, 13. hodina ${h(13)}.`, `Kalendár dní, keď sa hlasovalo. Najviac hlasovaní za deň bolo ${najPocet}, ${den}.`],
    };
  },
  'vek-poslancov': (D) => {
    const z = `Zdroj: nrsr.sk, ${D.stav}`, v = D.veky, p = (a, b) => v.filter((x) => x >= a && x < b).length, sk = [['do 40 rokov', p(0, 40)], ['40 – 49 rokov', p(40, 50)], ['50 – 59 rokov', p(50, 60)], ['60 – 69 rokov', p(60, 70)], ['od 70 rokov', p(70, 200)]];
    const b = body('f28-2'), d = body('f28-3');
    return {
      snimky: [
        { typ: 'g', obr: obr('f28-1'), nadpis: 'Koľko rokov<br>majú poslanci?', html: `${velke(cis(D.priemerVek), `rokov je priemer. Každá guľôčka je jeden zo ${D.poslancov} poslancov.`)}`, legendaTop: 905, legenda: sk.map(([a], i) => [a.replace(' rokov', '').replace(/ – \d+/, '+').replace('od 70', '70+'), ['#3fd0ff', '#4f86ff', '#8f6bff', '#ff6fae', '#ffb52e'][i]]), zdroj: z },
        { typ: 'g', obr: obr('f28-2'), nadpis: 'Koľko poslancov má<br>koľko rokov', p: [...[30, 40, 50, 60, 70, 80].map((r) => [r, b[`v${r}`][0], b[`v${r}`][1] + 34, 36])], html: `<div style="left:72px;top:950px;width:936px">${sk.map(([a, n], i) => `<div style="position:absolute;left:${(i % 3) * 312}px;top:${Math.floor(i / 3) * 120}px;width:310px;font-size:32px;font-weight:700;color:${['#3fd0ff', '#7ba4ff', '#ab8fff', '#ff8fc0', '#ffb52e'][i]}"><b style="position:static;font:700 58px/1 JB">${n}</b><br>${a}</div>`).join('')}</div>`, zdroj: z },
        { typ: 'g', obr: obr('f28-3'), nadpis: 'Najmladší<br>a najstarší', velkost: 64, p: [[`<b>${v[0]}</b> rokov`, d.n25[0], d.n25[1] - 80, 60, '#7fe0ff'], [`<b>${v.at(-1)}</b> rokov`, d.n82[0], d.n82[1] - 62, 60, '#ffc04d']], html: veta('Jeden kotúč je jeden rok života. Kandidovať možno od 21 rokov.', 1090), zdroj: z },
      ],
      kontrola: v.length === D.poslancov && sk.reduce((s, x) => s + x[1], 0) === v.length,
      text: `Koľko rokov majú poslanci Národnej rady?\n\nPriemer je ${cis(D.priemerVek)} rokov. Najmladší poslanec má ${v[0]} a najstarší ${v.at(-1)} rokov.\n\nPočet poslancov podľa veku:\n${sk.map(([a, n]) => `• ${a}: ${n}`).join('\n')}\n\nZa poslanca môže kandidovať občan, ktorý má aspoň 21 rokov a trvalý pobyt na Slovensku.\n\nZdroj: nrsr.sk, ${D.poslancov} poslancov, ktorí boli v zozname pri hlasovaní ${D.stav}; Ústava SR, čl. 74`,
      tagy: `${TAGY} #poslanci #vek`,
      popisy: [`Priemerný vek poslancov je ${cis(D.priemerVek)} rokov.`, `Podľa veku: ${sk.map(([a, n]) => `${a} ${n}`).join(', ')}.`, `Najmladší má ${v[0]}, najstarší ${v.at(-1)} rokov.`],
    };
  },
  'na-com-sa-zhodli': (D) => {
    const z = `Zdroj: nrsr.sk, 25. 10. 2023 – ${D.stav}`, n = D.zakony.length, a = D.zakony.filter((x) => x.za >= 120).length;
    // Krátke názvy sú písané ručne podľa názvu tlače, počet hlasov sa overuje v dátach.
    const t = [['Zbrane a strelivo', '1247'], ['Daň z elektriny', '411'], ['Právna pomoc', '582'], ['Náhradní rodičia', '653'], ['Práca cez platformy', '1332']].map(([nazov, tlac]) => [nazov, D.zakony.find((x) => x.tlac === tlac)]);
    return {
      snimky: [
        { typ: 'g', obr: obr('f29-1'), nadpis: 'Na čom sa parlament<br>zhodol?', html: velke(cis(a), `z ${n} schválených zákonov podporilo aspoň 120 zo 150 poslancov.`), zdroj: z },
        { typ: 'g', nadpis: 'Zákony s veľkou podporou', velkost: 66, pod: t.map(([, x], i) => [obr(`f29-${x.za}`), 40, 235 + i * 190, 330]), html: t.map(([nazov, x], i) => `<div style="left:400px;top:${262 + i * 190}px;width:610px"><div style="font-size:46px;font-weight:700">${nazov}</div><div style="top:60px;font-size:36px;width:610px;color:#a9c2ff"><b style="position:static;font:700 62px/1 JB;color:#fff">${x.za}</b> hlasov za, tlač ${x.tlac}</div></div>`).join(''), zdroj: 'nrsr.sk, počet hlasov za návrh ako celok' },
        { typ: 'g', obr: obr('f29-3'), nadpis: `Všetky schválené zákony`, html: velke(`${Math.round((100 * a) / n)} %`, `z ${n} zákonov, tie oranžové, malo aspoň 120 hlasov za. Údaje sú ${OBD}.`, { v: 150, y: 1050, f: '#ffc04d' }), zdroj: `Zdroj: nrsr.sk, stav ${D.stav}` },
      ],
      kontrola: t.every(([, x]) => x && x.za >= 144),
      text: `Na čom sa parlament zhodne?\n\n${OBD[0].toUpperCase() + OBD.slice(1)} schválila Národná rada ${n} zákonov. Pri ${a} z nich hlasovalo za aspoň 120 zo 150 poslancov.\n\nMedzi zákonmi s najväčšou podporou sú:\n${t.map(([nazov, x]) => `• ${nazov.toLowerCase()} (tlač ${x.tlac}): ${x.za} hlasov za`).join('\n')}\n\nAko sa hlasovalo o ktoromkoľvek zákone, nájdete na webe.\n\nZdroj: nrsr.sk, záverečné hlasovania 25. 10. 2023 – ${D.stav}`,
      tagy: `${TAGY} #zakony`,
      popisy: [`Aspoň 120 hlasov za malo ${a} z ${n} schválených zákonov.`, `Zákony s najväčšou podporou: ${t.map(([nazov, x]) => `${nazov} ${x.za}`).join(', ')}.`, `Schválených zákonov je ${n}.`],
    };
  },
  'cesta-zakona': (D) => {
    const z = 'Zdroj: zákon č. 350/1996, Ústava SR';
    const b = body('f30-1'), d = body('f30-2'), FK = ['#3fd0ff', '#7ba4ff', '#ab8fff', '#d08fff', '#ffb52e'];
    const KROKY = [['Prvé čítanie', 'pustiť návrh ďalej, alebo nie'], ['Výbory', 'posúdia návrh a navrhnú zmeny'], ['Druhé čítanie', 'hlasuje sa o zmenách'], ['Tretie čítanie', 'hlasuje sa o celom zákone'], ['Prezident a Zbierka zákonov', 'podpis, vyhlásenie']];
    return {
      snimky: [
        { typ: 'g', obr: obr('f30-1'), nadpis: 'Ako vzniká zákon?', p: KROKY.map(([k], i) => [`<b>${i + 1}.</b> ${k}`, b[`k${i + 1}`][0] + [240, 190, 250, -290, 390][i], b[`k${i + 1}`][1] - [75, 5, 10, 10, -10][i], 38, '#fff', 1]), zdroj: z },
        { typ: 'g', obr: obr('f30-2'), nadpis: 'Čo sa v ktorom<br>kroku rozhoduje', html: KROKY.map(([k, c], i) => `<div style="left:72px;top:${965 + i * 56}px;width:960px;font-size:35px;white-space:nowrap"><b style="position:static;color:${FK[i]}">${i + 1}. ${k}:</b> ${c}</div>`).join(''), p: [1, 2, 3, 4, 5].map((i) => [`<b>${i}</b>`, d[`d${i}`][0], d[`d${i}`][1] + (i === 1 ? 14 : 0), 54, FK[i - 1]]), zdroj: z },
        { typ: 'g', obr: obr('f30-3'), nadpis: 'Koľko ich došlo do konca?', velkost: 66, html: velke(cis(D.zakony.length), `schválených zákonov ${OBD}. Každý hárok je jeden z nich.`), zdroj: `Zdroj: nrsr.sk, stav ${D.stav}` },
      ],
      text: `Ako sa z návrhu stane zákon?\n\n1. Prvé čítanie: poslanci rozhodnú, či sa návrhom budú ďalej zaoberať.\n2. Výbory návrh posúdia a môžu navrhnúť zmeny.\n3. Druhé čítanie: podrobná rozprava a hlasovanie o zmenách.\n4. Tretie čítanie: opravy chýb a hlasovanie o zákone ako o celku.\n5. Prezident zákon podpíše alebo vráti parlamentu. Platný je po vyhlásení v Zbierke zákonov.\n\n${OBD[0].toUpperCase() + OBD.slice(1)} takto parlament schválil ${D.zakony.length} zákonov.\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, Ústava SR, nrsr.sk k ${D.stav}`,
      tagy: `${TAGY} #zakony #vzdelavanie`,
      popisy: ['Návrh zákona prechádza tromi čítaniami.', 'Kroky: prvé čítanie, výbory, druhé čítanie, tretie čítanie, prezident a Zbierka zákonov.', `Od októbra 2023 bolo schválených ${D.zakony.length} zákonov.`],
    };
  },
  'rok-v-parlamente': (D) => {
    const r = D.rok, z = `Zdroj: nrsr.sk, stav ${D.stav}`;
    const b = body('f31-1');
    return {
      snimky: [
        { typ: 'g', obr: obr('f31-1'), nadpis: `Kedy sa v roku ${r.rok} hlasovalo`, velkost: 66, p: [...['január', 'február', 'marec', 'apríl', 'máj', 'jún', 'júl', 'august', 'september', 'október', 'november', 'december'].map((m, i) => [m, b[`m${i + 1}`][0] + 70, b[`m${i + 1}`][1] - 4, 28, '#b9ceff'])], html: velke(cis(r.hlasovani), `hlasovaní počas ${r.dni} dní. Vyšší stĺpec znamená viac hlasovaní.`, { v: 130, y: 1080 }), zdroj: z },
        { typ: 'g', obr: obr('f31-2'), nadpis: `Zákony schválené v roku ${r.rok}`, velkost: 62, html: velke(cis(r.zakonov), 'zákonov prešlo záverečným hlasovaním. Každý hárok je jeden z nich.'), zdroj: z },
        { typ: 'g', obr: obr('f31-3'), nadpis: 'V priemere za jeden<br>hlasovací deň', html: velke(cis(Math.round(r.hlasovani / r.dni)), 'hlasovaní. Ako dopadlo každé z nich, nájdete na webe.'), zdroj: z },
      ],
      kontrola: r.rok === '2026' && r.zakonov > 50,
      text: `Rok ${r.rok} v Národnej rade v číslach:\n\n• ${cis(r.hlasovani)} hlasovaní\n• ${r.dni} dní, keď sa hlasovalo\n• ${r.zakonov} schválených zákonov\n\nNa jeden hlasovací deň pripadá v priemere ${Math.round(r.hlasovani / r.dni)} hlasovaní.\n\nZdroj: nrsr.sk, stav ${D.stav}, bez prezentácií. Schválený zákon znamená záverečné hlasovanie, v ktorom návrh prešiel.`,
      tagy: `${TAGY} #rok2026`,
      popisy: [`V roku ${r.rok} bolo ${cis(r.hlasovani)} hlasovaní.`, `Schválených zákonov bolo ${r.zakonov}, hlasovalo sa ${r.dni} dní.`, `Na hlasovací deň pripadá v priemere ${Math.round(r.hlasovani / r.dni)} hlasovaní.`],
    };
  },

  // Január 2027, grafické príspevky (scény grafika/sceny/januar-1.py)
  schodze: (D) => {
    const n = D.schodze.length, posl = Math.max(...D.schodze.map((x) => x.c)), naj = Math.max(...D.schodze.map((x) => x.h)), z = `Zdroj: nrsr.sk, stav ${D.stav}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j-sch-1'), hore: 430, nadpis: 'Čo je schôdza parlamentu<br>a koľko ich už bolo?', velkost: 66, html: `<div class="tmd" style="height:470px"></div>${velke(n, `schôdzí, na ktorých sa ${OBD} hlasovalo. Poradové čísla schôdzí siahajú po ${posl}.`, { v: 170, y: 1050, f: '#ffc04d', tien: 90 })}`, zdroj: z },
        { typ: 'g', obr: obr('j-sch-2'), nadpis: 'Kto schôdzu zvoláva?', html: veta('Zvoláva ju predseda Národnej rady. Musí to urobiť aj vtedy, keď o to písomne požiada aspoň <span style="position:static;color:#ffc04d">30 zo 150 poslancov</span>. Vtedy sa koná do siedmich dní.', 1010), zdroj: 'Zdroj: zákon č. 350/1996, § 17' },
      ],
      kontrola: n > 40 && posl >= 67,
      text: `Čo je schôdza Národnej rady?\n\nJe to stretnutie všetkých poslancov, na ktorom sa rokuje a hlasuje. Zvoláva ju predseda Národnej rady. Ak o to písomne požiada aspoň pätina poslancov, teda 30, musí ju zvolať tak, aby sa konala do siedmich dní.\n\nVerejnosť môže schôdze sledovať, okrem neverejných častí.\n\n${OBD[0].toUpperCase() + OBD.slice(1)} sa hlasovalo na ${n} schôdzach. Najviac hlasovaní na jednej schôdzi bolo ${cis(naj)}.\n\nZdroj: zákon č. 350/1996 Z. z., § 17 a 18, nrsr.sk k ${D.stav}`,
      tagy: `${TAGY} #vzdelavanie`,
      popisy: [`Sála parlamentu so 150 poslancami. Hlasovalo sa na ${n} schôdzach.`, 'O zvolanie schôdze môže požiadať aspoň 30 zo 150 poslancov.'],
    };
  },
  vybory: (D) => {
    const V = D.vybory, max = V.reduce((a, b) => (b.c > a.c ? b : a)), min = Math.min(...V.map((x) => x.c)), z = `Zdroj: nrsr.sk, stav ${D.stav}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j-vyb-1'), hore: 430, nadpis: `Parlament má ${V.length} výborov.<br>Čo robia?`, velkost: 68, html: `<div class="tmd" style="height:400px"></div>${veta('Každý stôl je jeden výbor a pri ňom sedí toľko ľudí, koľko má členov.', 1130)}`, zdroj: z },
        { typ: 'g', obr: obr('j-vyb-2'), nadpis: 'Čo je úlohou výborov', html: `<div class="tmd" style="height:640px;background:linear-gradient(#03050900,#030509e8 30%)"></div><div style="left:72px;top:905px;width:936px;font-size:38px;line-height:1.25;font-weight:700">${[['Posudzujú', 'návrhy zákonov a navrhujú ich zmeny.'], ['Majú svoju oblasť', 'ako financie, zdravotníctvo či kultúra.'], ['Kontrolujú', 'aj SIS, NBÚ a Vojenské spravodajstvo.'], ['Členov majú', `${min} až ${max.c}, najviac výbor pre európske záležitosti.`]].map(([a, b]) => `<div style="position:static;margin-bottom:14px"><span style="position:static;color:#ffc04d">${a}</span> ${b}</div>`).join('')}</div>`, zdroj: z },
      ],
      kontrola: V.length === 19 && /európske/.test(max.n), // toľko stolov je v scéne
      text: `Národná rada má ${V.length} výborov. Čo robia?\n\n• posudzujú návrhy zákonov pred druhým čítaním a navrhujú zmeny,\n• každý má na starosti svoju oblasť, napríklad financie, zdravotníctvo alebo kultúru,\n• osobitné výbory kontrolujú SIS, NBÚ a Vojenské spravodajstvo.\n\nVýbory majú od ${min} do ${max.c} členov, najviac výbor pre európske záležitosti. Zloženie všetkých nájdete na našom webe.\n\nZdroj: nrsr.sk k ${D.stav}, zákon č. 350/1996 Z. z.`,
      tagy: `${TAGY} #vzdelavanie`,
      popisy: [`${V.length} okrúhlych stolov, každý je jeden výbor Národnej rady.`, `Výbory posudzujú návrhy zákonov, majú svoju oblasť, kontrolujú a majú ${min} až ${max.c} členov.`],
    };
  },
  'skratene-konanie': (D) => {
    const S = D.skratene, n = S.reduce((s, [, p]) => s + p, 0), b = body('j-skr-2'), z = `Zdroj: nrsr.sk, stav ${D.stav}`, H = 270;
    return {
      snimky: [
        { typ: 'g', obr: obr('j-skr-1'), nadpis: 'Čo je skrátené<br>legislatívne konanie?', html: veta('Zákon prejde parlamentom rýchlejšie, bez bežných lehôt. Navrhuje ho vláda a hlasuje o ňom Národná rada.', 1060), p: [['Bežná cesta', ...POSUN.bezna, 38, '#7ba4ff', 1], ['Skrátená cesta', ...POSUN.skratena, 38, '#ffc04d', 1]], zdroj: 'Zdroj: zákon č. 350/1996, § 89' },
        { typ: 'g', obr: obr('j-skr-2'), hore: H, nadpis: `Parlament ho schválil<br>${n}-krát ${OBD}`, velkost: 68, p: S.flatMap(([r, p], i) => [[`<b>${p}</b>`, b[`h${i}`][0], b[`h${i}`][1] - H - 38, 50, ['#7fe0ff', '#ffc04d', '#b9a2ff', '#ff9fca'][i]], [r, b[`d${i}`][0], b[`d${i}`][1] - H + 62, 38]]), html: veta('Zákon ho dovoľuje pri mimoriadnych okolnostiach, napríklad keď štátu hrozia značné hospodárske škody.', 1085), zdroj: z },
      ],
      kontrola: S.length === 4 && n === 70, // toľko spisov je v scéne
      text: `Čo je skrátené legislatívne konanie?\n\nJe to rýchlejšia cesta, pri ktorej pre návrh zákona neplatia bežné lehoty. Navrhuje ho vláda a rozhoduje o ňom hlasovaním Národná rada.\n\nZákon ho pripúšťa pri mimoriadnych okolnostiach: keď môžu byť ohrozené základné ľudské práva a slobody alebo bezpečnosť, alebo keď štátu hrozia značné hospodárske škody.\n\n${OBD[0].toUpperCase() + OBD.slice(1)} ho Národná rada schválila ${n}-krát: ${S.map(([r, p]) => `${r}: ${p}`).join(', ')}.\n\nZdroj: zákon č. 350/1996 Z. z., § 89, nrsr.sk k ${D.stav}`,
      tagy: `${TAGY} #zakony #vzdelavanie`,
      popisy: ['Dve dráhy: na bežnej čakajú návrhy na lehoty, skrátená je rýchlejšia.', `Skrátené konanie schválené po rokoch: ${S.map(([r, p]) => `${r}: ${p}`).join(', ')}.`],
    };
  },
  // 4. až 10. januára 2027 (scény grafika/sceny/januar-2.py)
  'slub-poslanca': () => {
    const z = 'Zdroj: Ústava SR, čl. 75';
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-slub-1'), nadpis: 'Čo musí poslanec urobiť,<br>kým začne hlasovať?', velkost: 66, html: `<div class="tmd" style="height:430px"></div>${veta('Zložiť sľub. Položí pravú ruku na ústavu, povie „sľubujem“ a text sľubu podpíše. Až potom môže vykonávať mandát.', 1035)}`, zdroj: 'Zdroj: zákon č. 350/1996, § 4 a 5' },
        { typ: 'g', obr: obr('j2-slub-2'), nadpis: 'Čo sľubuje', velkost: 72, html: `<div class="tmd" style="height:470px;background:linear-gradient(#03050900,#030509f0 30%)"></div><div style="left:72px;top:290px;width:936px;font-size:40px;line-height:1.28;font-weight:700;text-shadow:0 0 16px #030509">„Sľubujem na svoju česť a svedomie vernosť Slovenskej republike. Svoje povinnosti budem plniť v záujme jej občanov…“</div>${veta('Kto sľub odmietne alebo ho zloží s výhradou, <span style="position:static;color:#ffc04d">mandát stráca</span>.', 1085)}`, zdroj: z },
      ],
      text: 'Čo musí poslanec urobiť, kým začne hlasovať?\n\nZložiť sľub. Robí to na schôdzi Národnej rady: položí pravú ruku na ústavu, povie „sľubujem“, podá ruku tomu, kto schôdzu vedie, a text sľubu podpíše. Mandát môže vykonávať až od tejto chvíle.\n\nSľub sa začína slovami: „Sľubujem na svoju česť a svedomie vernosť Slovenskej republike. Svoje povinnosti budem plniť v záujme jej občanov.“ Poslanec v ňom sľubuje aj to, že bude dodržiavať ústavu a ostatné zákony.\n\nKto sľub odmietne zložiť alebo ho zloží s výhradou, mandát stráca.\n\nVedeli ste to?\n\nZdroj: Ústava SR, čl. 75, zákon č. 350/1996 Z. z., § 4 a 5',
      tagy: `${TAGY} #ustava #vzdelavanie`,
      popisy: ['Poslanec kladie pravú ruku na ústavu pred plnou sálou parlamentu.', 'Otvorená kniha s podpisom. Kto sľub odmietne alebo ho zloží s výhradou, mandát stráca.'],
    };
  },
  interpelacia: () => {
    const b = body('j2-interp-1'), z = 'Zdroj: Ústava SR, čl. 80';
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-interp-1'), nadpis: 'Čo je interpelácia?', p: [['Otázka poslanca', b.otazka[0], b.otazka[1] - 42, 36, '#ffd27a', 1], ['Povinná odpoveď', b.odpoved[0], b.odpoved[1] + 48, 36, '#8fe3ff', 1]], html: `<div class="tmd" style="height:420px"></div>${veta('Otázka, na ktorú musí vláda, minister alebo vedúci iného ústredného úradu poslancovi odpovedať.', 1060)}`, zdroj: z },
        { typ: 'g', obr: obr('j2-interp-2'), nadpis: 'Na odpoveď majú 30 dní', velkost: 66, html: `<div class="tmd" style="height:400px"></div>${veta('O odpovedi sa potom koná rozprava. Môže sa spojiť aj s hlasovaním o dôvere.', 1115)}`, zdroj: z },
      ],
      text: 'Čo je interpelácia?\n\nJe to otázka poslanca, na ktorú musí dostať odpoveď. Pýtať sa môže vlády, jej člena alebo vedúceho iného ústredného orgánu štátnej správy na veci, ktoré patria do ich pôsobnosti.\n\n• Odpoveď musí prísť do 30 dní.\n• O odpovedi sa v Národnej rade koná rozprava.\n• Rozprava sa môže spojiť s hlasovaním o dôvere.\n\nJe to jeden zo spôsobov, ako parlament kontroluje vládu. Na čo by ste sa opýtali vy?\n\nZdroj: Ústava SR, čl. 80',
      tagy: `${TAGY} #vlada #vzdelavanie`,
      popisy: ['Obálka s otázkou letí od poslanca k úradu a odpoveď sa vracia späť.', 'Kalendár s 30 dňami, posledný deň svieti. Toľko času je na odpoveď.'],
    };
  },
  'kto-navrhuje-zakony': (D) => {
    const b = body('j2-nav-1'), c = body('j2-nav-2'), N = D.navrhy, H = 330, pc = ([a, z]) => Math.round((100 * z) / a), z = `Zdroj: nrsr.sk k ${D.stav}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-nav-1'), nadpis: 'Kto môže podať<br>návrh zákona?', velkost: 74, p: [['Poslanci', 0, '#ffd27a'], ['Výbory', 1, '#8fb4ff'], ['Vláda', 2, '#7ff5d0']].map(([t, i, f]) => [t, b[`n${i}`][0], b[`n${i}`][1] - 10, 38, f, 1]), html: `<div class="tmd" style="height:360px"></div>${veta('Len oni. Návrh sa podáva v parlamente a musí byť v paragrafovom znení.', 1110)}`, zdroj: 'Zdroj: Ústava SR, čl. 87, zák. 350/1996, § 67' },
        { typ: 'g', obr: obr('j2-nav-2'), hore: H, nadpis: 'Koľko návrhov sa už stalo zákonom?', velkost: 56, p: [['poslanci', 'Poslanci', '#8fb4ff'], ['vlada', 'Vláda', '#ffd27a']].map(([k, t, f]) => [STRED(`${t}<br><b>${N[k][1]} z ${N[k][0]}</b>`), c[`${k}_d`][0], c[`${k}_d`][1] - H + 60, 44, f]), html: veta('Zelené už vyšli v Zbierke zákonov.', 1180), zdroj: z },
      ],
      kontrola: N.poslanci[0] > N.vlada[0] && N.vlada[1] > N.poslanci[1],
      text: `Kto môže podať návrh zákona?\n\nPodľa ústavy traja: poslanci, výbory Národnej rady a vláda.\n\nO koľkých návrhoch sa ${OBD} hlasovalo a koľko z nich už vyšlo v Zbierke zákonov:\n• poslanci: ${N.poslanci[1]} z ${N.poslanci[0]} (${pc(N.poslanci)} %),\n• vláda: ${N.vlada[1]} z ${N.vlada[0]} (${pc(N.vlada)} %).\n\nČasť návrhov sa ešte prerokúva, čísla sa teda menia.\n\nZdroj: Ústava SR, čl. 87, nrsr.sk k ${D.stav}, vlastný výpočet`,
      tagy: `${TAGY} #zakony #vzdelavanie`,
      popisy: ['Tri skupiny s cestou k podateľni: poslanci, výbory a vláda.', `V Zbierke zákonov vyšlo ${N.poslanci[1]} z ${N.poslanci[0]} návrhov poslancov a ${N.vlada[1]} z ${N.vlada[0]} návrhov vlády.`],
    };
  },
  'hodina-otazok': () => {
    const b = body('j2-hod-2'), z = 'Zdroj: NR SR, praktický sprievodca';
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-hod-1'), nadpis: 'Čo je hodina otázok?', velkost: 72, html: `<div class="tmd" style="height:420px"></div>${veta('Vo štvrtok o 14.00 odpovedajú členovia vlády na otázky poslancov.', 1125)}`, zdroj: z },
        { typ: 'g', obr: obr('j2-hod-2'), nadpis: 'Čas je presne odmeraný', velkost: 66, p: [[STRED('Odpoveď<br><b>najviac 5 minút</b>'), b.d0[0], b.d0[1] + 62, 36, '#8fb4ff'], [STRED('Doplňujúca otázka<br><b>2 minúty</b>'), b.d1[0] - 20, b.d1[1] + 62, 36, '#ffd27a']], html: veta('Na čo sa nedostane, na to príde písomná odpoveď do 30 dní.', 1125), zdroj: z },
      ],
      text: 'Čo je hodina otázok?\n\nČas, keď poslanci v Národnej rade dostávajú odpovede od členov vlády. Pýtať sa môžu aj generálneho prokurátora a predsedu Najvyššieho kontrolného úradu.\n\n• Býva počas schôdze vo štvrtok o 14.00 a trvá najviac 60 minút.\n• Otázky sa podávajú písomne, najneskôr v stredu do 12.00.\n• Odpoveď má trvať najviac 5 minút, doplňujúca otázka 2 minúty.\n• Na čo sa nedostane, na to príde písomná odpoveď do 30 dní.\n\nSledovali ste ju niekedy?\n\nZdroj: Národná rada SR, praktický sprievodca, zákon č. 350/1996 Z. z.',
      tagy: `${TAGY} #vlada #vzdelavanie`,
      popisy: ['Poslanec pred lavicou členov vlády, hodiny na stene ukazujú 14.00.', 'Dvoje presýpacích hodín: odpoveď najviac 5 minút, doplňujúca otázka 2 minúty.'],
    };
  },
  'mesto-alebo-dedina': (D) => {
    const B = D.byvanie, b = body('j2-byd-1'), c = body('j2-byd-2'), n = B.mesta + B.obce, z = `Zdroj: nrsr.sk, ${D.stav}, ŠÚ SR`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-byd-1'), nadpis: 'Bývajú poslanci<br>skôr v meste, či na dedine?', velkost: 66, p: [['V meste', b.mesto, B.mesta, '#8fb4ff'], ['Mimo miest', b.obec, B.obce, '#7dffb0']].map(([t, p, v, f]) => [STRED(`${t}<br><b>${v}</b>`), p[0], p[1] + 62, 44, f]), html: veta(`Bydlisko uvádza ${n} zo ${D.poslancov} poslancov.`, 1180), zdroj: z },
        { typ: 'g', obr: obr('j2-byd-2'), nadpis: 'A ako býva 100 obyvateľov<br>Slovenska?', velkost: 66, p: [['V meste', c.mesto, B.obyvMesta, '#8fb4ff'], ['Mimo miest', c.obec, 100 - B.obyvMesta, '#7dffb0']].map(([t, p, v, f]) => [STRED(`${t}<br><b>${v}</b>`), p[0], p[1] + 62, 44, f]), html: veta('V mestách žije o niečo viac než polovica.', 1180), zdroj: z },
      ],
      kontrola: B.mesta === 112 && B.obce === 35 && B.obyvMesta === 52, // toľko postáv je v scéne
      text: `Bývajú poslanci skôr v meste, alebo na dedine?\n\nBydlisko majú v profile uvedené ${n} zo ${D.poslancov} poslancov:\n• v meste ${B.mesta} (${Math.round((100 * B.mesta) / n)} %),\n• mimo miest ${B.obce} (${Math.round((100 * B.obce) / n)} %).\n\nPre porovnanie, z obyvateľov Slovenska žije v mestách ${B.obyvMesta} %.\n\nZa mesto rátame obce, ktoré majú štatút mesta. Bývate v meste, alebo na dedine?\n\nZdroj: profily poslancov na nrsr.sk k ${D.stav}, Štatistický úrad SR, vlastný výpočet`,
      tagy: `${TAGY} #poslanci`,
      popisy: [`V meste býva ${B.mesta} poslancov, mimo miest ${B.obce}.`, `Zo 100 obyvateľov Slovenska žije v meste ${B.obyvMesta}.`],
    };
  },
  'bez-hlasu-proti': (D) => {
    const B = D.bezProti, H = 430, p = Math.round(B.podiel), z = `Zdroj: nrsr.sk k ${D.stav}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-proti-1'), hore: H, nadpis: 'Koľko hlasovaní sa skončí<br>bez jediného hlasu proti?', velkost: 62, html: `<div class="tmd" style="height:470px"></div>${velke(cis(B.spolu), `hlasovaní zo ${cis(D.hlasovani)} od októbra 2023`, { v: 160, y: 1040, f: '#7dffc0', tien: 100 })}`, zdroj: z },
        { typ: 'g', obr: obr('j2-proti-2'), nadpis: `Je to ${p} zo 100 hlasovaní`, velkost: 68, html: veta(`Z ${cis(B.zakony)} schválených zákonov ich bez hlasu proti prešlo ${cis(B.zakonyBez)}, teda polovica.`, 1110), zdroj: z },
      ],
      kontrola: p === 30 && Math.abs(B.zakonyBez / B.zakony - 0.5) < 0.02,
      text: `Koľko hlasovaní v parlamente sa skončí bez jediného hlasu proti?\n\n${OBD[0].toUpperCase() + OBD.slice(1)} ich bolo ${cis(B.spolu)} zo ${cis(D.hlasovani)}, teda asi ${p} zo 100. Schválením sa z nich skončilo ${cis(B.preslo)}.\n\nPri záverečnom hlasovaní prešlo ${cis(B.zakony)} zákonov a pri ${cis(B.zakonyBez)} z nich nebol nikto proti. Poslanci sa však mohli zdržať alebo nehlasovať.\n\nČakali ste viac, alebo menej?\n\nZdroj: nrsr.sk k ${D.stav}, bez prezentácií, vlastný výpočet`,
      tagy: `${TAGY} #hlasovanie #zakony`,
      popisy: [`Sála parlamentu so zelenými svetlami. Bez hlasu proti sa skončilo ${cis(B.spolu)} hlasovaní.`, `Zo 100 spisov svieti ${p}, toľko hlasovaní zo sto nemalo nikoho proti.`],
    };
  },
  'najtesnejsie-hlasovania': (D) => {
    const o = D.tesne.filter((x) => x.r === -1), rem = D.tesne.find((x) => x.d === '2026-11-10'), b = body('j2-tes-1'), H = 330, z = `Zdroj: nrsr.sk k ${D.stav}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-tes-1'), hore: H, nadpis: 'Hlasovanie sa skončí 75 : 75.<br>Prejde návrh?', velkost: 62, p: [[STRED('Za<br><b>75</b>'), b.za_h[0], b.za_h[1] - H - 40, 46, '#7dffc0'], [STRED('Proti<br><b>75</b>'), b.proti_h[0], b.proti_h[1] - H - 40, 46, '#ffa99c']], html: veta('Neprejde. Pri 150 prítomných poslancoch treba 76 hlasov.', 1130), zdroj: 'Zdroj: Ústava SR, čl. 84, nrsr.sk, 10. 11. 2026' },
        { typ: 'g', obr: obr('j2-tes-2'), nadpis: `${o.length}-krát chýbal jediný hlas`, velkost: 68, html: veta('Toľkokrát od októbra 2023 návrhu chýbal do väčšiny prítomných jeden hlas.', 1125), zdroj: z },
      ],
      kontrola: o.length === 6 && rem?.c.Z === 75 && rem.c.P === 75,
      text: `Hlasovanie sa skončí 75 : 75. Prejde návrh?\n\nNeprejde. Na schválenie treba nadpolovičnú väčšinu prítomných poslancov. Keď je ich v sále 150, treba 76 hlasov.\n\nStalo sa to naozaj, 10. novembra 2026: 75 poslancov bolo za a 75 proti.\n\n${OBD[0].toUpperCase() + OBD.slice(1)} bolo takých hlasovaní, kde do väčšiny prítomných chýbal jediný hlas, ${o.length} zo ${cis(D.hlasovani)}.\n\nVedeli ste to?\n\nZdroj: Ústava SR, čl. 84, nrsr.sk k ${D.stav}, vlastný výpočet. Neplatné a zmätočné hlasovania nerátame.`,
      tagy: `${TAGY} #hlasovanie #vzdelavanie`,
      popisy: ['Váhy v rovnováhe, na každej strane 75 hlasov.', 'Šesť skupín poslancov, v každej je jedno kreslo prázdne.'],
    };
  },
  // Január 11. až 17., scény januar-3-fakticka.py
  'pozmenujuci-navrh': (D) => {
    const P = D.pozmenujuce, b = body('j3-poz-2'), h = 345, pc = ([a, c]) => Math.round((100 * c) / a), z = `Zdroj: nrsr.sk k ${D.stav}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-poz-1'), hore: h, nadpis: 'Čo je pozmeňujúci<br>návrh?', velkost: 84, html: `<div class="tmd" style="height:460px"></div>${veta('Mení text zákona pred záverečným hlasovaním. Hlasuje sa o ňom zvlášť.', 1095)}`, zdroj: 'Zdroj: zákon č. 350/1996 Z. z.' },
        { typ: 'g', obr: obr('j3-poz-2'), nadpis: 'Koľko ich prejde<br>zo sto?', velkost: 84, p: [['z rozpravy', 'rozprava', '#8fb4ff'], ['z výborov', 'vybory', '#7dffc0']].map(([t, k, f]) => [STRED(`<b style="font-size:84px">${pc(P[k])}</b><br>${t}`), b[k][0], b[k][1] + 40, 42, f]), html: veta('Návrhy z výborov zhŕňa spoločná správa, o ktorej sa hlasuje po bodoch.', 1120), zdroj: z },
      ],
      kontrola: pc(P.rozprava) === 20 && pc(P.vybory) === 85, // toľko svetiel je v scéne
      text: `Čo je pozmeňujúci návrh?\n\nZmena textu zákona, o ktorej sa hlasuje pred zákonom ako celkom. Poslanec ju podáva v rozprave písomne, ďalšie zmeny navrhujú výbory v spoločnej správe.\n\n${OBD[0].toUpperCase() + OBD.slice(1)} poslanci schválili:\n• ${cis(P.rozprava[1])} z ${cis(P.rozprava[0])} hlasovaní o návrhoch z rozpravy, teda ${pc(P.rozprava)} zo 100,\n• ${cis(P.vybory[1])} zo ${cis(P.vybory[0])} hlasovaní o návrhoch výborov, teda ${pc(P.vybory)} zo 100.\n\nJeden návrh môže mať viac hlasovaní, ak sa o jeho bodoch hlasuje oddelene.\n\nVedeli ste, že sa hlasuje aj o jednotlivých zmenách?\n\nZdroj: nrsr.sk k ${D.stav}, zákon č. 350/1996 Z. z., vlastný výpočet`,
      tagy: `${TAGY} #zakony #vzdelavanie`,
      popisy: ['Veľký list zákona, do ktorého ľudia na rebríkoch vkladajú nový riadok.', `Zo sto hlasovaní prejde ${pc(P.rozprava)} o návrhoch z rozpravy a ${pc(P.vybory)} o návrhoch z výborov.`],
    };
  },
  // Ústava SR čl. 84 ods. 1, zákon č. 350/1996 Z. z.
  'kedy-moze-rokovat': () => {
    const b = body('j3-uzn-2'), h = 485, z = 'Zdroj: Ústava SR, čl. 84, zákon č. 350/1996';
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-uzn-1'), hore: h, nadpis: 'Koľko poslancov<br>musí byť v sále?', velkost: 84, html: velke('76', 'zo 150. Bez nich sa nedá hlasovať ani začať schôdza.', { v: 180, y: 1040, f: '#ffc04d', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('j3-uzn-2'), nadpis: 'A keď neprídu?', velkost: 88, p: [['na začiatku', 'hodina', 'do hodiny', '#ffc04d'], ['počas schôdze', 'stvrt', 'do 15 minút', '#8fb4ff']].map(([t, k, v, f]) => [STRED(`${t}<br><b>${v}</b>`), b[k][0], b[k][1] + 52, 38, f, 1]), html: `<div class="tmd" style="height:420px"></div>${veta('Ak sa dovtedy nezíde 76 poslancov, schôdza sa odloží alebo preruší.', 1110)}`, zdroj: 'Zdroj: zákon č. 350/1996 Z. z.' },
      ],
      kontrola: true,
      text: 'Koľko poslancov musí byť v sále, aby mohol parlament rozhodovať?\n\nNadpolovičná väčšina všetkých, teda aspoň 76 zo 150. Volá sa to uznášaniaschopnosť.\n\nKeď sa ich toľko nezíde:\n• do hodiny po začiatku schôdze, predsedajúci ju odloží na ďalší rokovací deň,\n• počas schôdze ani do 15 minút, predsedajúci ju preruší.\n\nPreto sa pred hlasovaním poslanci prezentujú, aby bolo jasné, koľko ich je v sále.\n\nVedeli ste to?\n\nZdroj: Ústava SR, čl. 84, zákon č. 350/1996 Z. z.',
      tagy: `${TAGY} #ustava #vzdelavanie`,
      popisy: ['Sála parlamentu so 76 obsadenými kreslami zo 150.', 'Dvoje hodín: na začiatku sa čaká najviac hodinu, počas schôdze 15 minút.'],
    };
  },
  'zakony-vratene-prezidentom': (D) => {
    const [n, z1] = D.vratene, b = body('j3-vra-2'), h = 285, z = `Zdroj: nrsr.sk k ${D.stav}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-vra-1'), hore: h, nadpis: 'Čo sa stane, keď<br>prezident zákon vráti?', velkost: 72, html: `<div class="tmd" style="height:430px"></div>${veta('Poslanci hlasujú znova. Na schválenie potrebujú aspoň 76 hlasov.', 1090)}`, zdroj: 'Zdroj: Ústava SR, čl. 84, 87 a 102' },
        { typ: 'g', obr: obr('j3-vra-2'), nadpis: `${z1} z ${n} zákonov<br>poslanci schválili znova`, velkost: 72, ...popisy([['neprešiel <b>1</b>', b.zly, -40, 95, 36, '#ffa99c']]), zdroj: z },
      ],
      kontrola: n === 14 && z1 === 13,
      text: `Čo sa stane, keď prezident zákon nepodpíše a vráti ho parlamentu?\n\nMá na to 15 dní. Poslanci potom o zákone hlasujú znova a na schválenie potrebujú aspoň 76 hlasov, nestačí väčšina prítomných. Ak prejde, musí sa vyhlásiť aj bez podpisu prezidenta.\n\n${OBD[0].toUpperCase() + OBD.slice(1)} poslanci opätovne hlasovali o ${n} vrátených zákonoch. Schválili ich ${z1}, jeden neprešiel.\n\nČakali ste taký pomer?\n\nZdroj: Ústava SR, čl. 84, 87 a 102, nrsr.sk k ${D.stav}, vlastný výpočet`,
      tagy: `${TAGY} #prezident #zakony`,
      popisy: ['Zákon letí z prezidentského paláca späť do parlamentu.', `Štrnásť zákonov na policiach, ${z1} schválených znova a jeden neschválený.`],
    };
  },
  // Ústava SR čl. 89, 90 a 92, zákon č. 350/1996 Z. z., § 39 ods. 8
  'tajne-hlasovanie': () => {
    const b = body('j3-taj-2'), z = 'Zdroj: Ústava SR, čl. 89, 90 a 92';
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-taj-1'), nadpis: 'Kedy hlasujú poslanci<br>tajne?', velkost: 76, html: veta('Namiesto hlasovacieho zariadenia použijú lístky a urnu.', 1100), zdroj: 'Zdroj: Ústava SR, zákon č. 350/1996' },
        { typ: 'g', obr: obr('j3-taj-2'), nadpis: 'Vždy pri týchto<br>voľbách', velkost: 84, p: [['predseda', 0, '#ffc04d'], ['podpredsedovia', 1, '#8fb4ff'], ['predsedovia<br>výborov', 2, '#7dffc0']].map(([t, i, f]) => [STRED(t), b[`d${i}`][0], b[`d${i}`][1] + (i ? 25 : 75), 37, f]), html: veta('Inokedy vtedy, keď to navrhne aspoň 15 poslancov a parlament to schváli.', 1120), zdroj: z },
      ],
      kontrola: true,
      text: 'Pri väčšine hlasovaní v parlamente vidno, ako kto hlasoval. Kedy sa hlasuje tajne?\n\nÚstava to určuje pri voľbe a odvolaní:\n• predsedu Národnej rady,\n• podpredsedov Národnej rady,\n• predsedov výborov.\n\nInokedy vtedy, keď to navrhne aspoň 15 poslancov a Národná rada to schváli. Tajne sa hlasuje lístkami, ktoré sa vhadzujú do urny.\n\nPri tajnom hlasovaní preto ani na nrsr.sk nenájdete, ako hlasoval konkrétny poslanec.\n\nMali by podľa vás poslanci hlasovať tajne pri voľbe predsedu?\n\nZdroj: Ústava SR, čl. 89, 90 a 92, zákon č. 350/1996 Z. z., § 39',
      tagy: `${TAGY} #ustava #vzdelavanie`,
      popisy: ['Hlasovacia miestnosť s plentou, poslanec vhadzuje lístok do priehľadnej urny.', 'Tajne sa volí predseda, podpredsedovia a predsedovia výborov.'],
    };
  },
  'najrusnejsi-den': (D) => {
    const R = D.rekord, n = R.dni[0][1], a = body('j3-rus-1'), b = body('j3-rus-2'), h = 420, z = `Zdroj: nrsr.sk k ${D.stav}`, M = { '01': 'január', '02': 'február', '04': 'apríl', '06': 'jún', '09': 'september', 10: 'október', 12: 'december' }, m = ([d]) => `${M[d.slice(5)]} ${d.slice(0, 4)}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-rus-1'), hore: h, nadpis: 'Deň, keď poslanci<br>hlasovali 409-krát', velkost: 80, p: [['8. 2. 2024', a.rekord_d, n, '#ffc04d'], ['bežný deň', a.bezny_d, R.median, '#8fb4ff']].map(([t, q, v, f]) => [STRED(`${t}<br><b style="font-size:64px">${v}</b>`), q[0], q[1] - h + 62, 40, f]), html: veta('Jeden list je jedno hlasovanie.', 1150), zdroj: z },
        { typ: 'g', obr: obr('j3-rus-2'), nadpis: 'Mesiace s najviac<br>hlasovaniami', velkost: 80, p: R.mesiace.map(([, v], i) => [`<b>${v}</b>`, b[`d${i}`][0], b[`d${i}`][1] + 45, 48, i ? '#8fb4ff' : '#ffc04d']), html: veta(`Vo februári 2024 bolo ${R.mesiace[0][1]} hlasovaní, väčšina z nich v jediný deň.`, 1090), zdroj: z },
      ],
      kontrola: n === 409 && R.dni[0][0] === '2024-02-08' && R.median === 20 && R.mesiace[0][0] === '2024-02',
      text: `Najviac hlasovaní za jeden deň? ${n}.\n\nBolo to 8. februára 2024. Hlasovalo sa od ${R.od.replace(/^0/, '').replace(':', '.')} do ${R.do.replace(':', '.')} a ${R.jeden} hlasovaní patrilo k jedinému zákonu.\n\nV bežný hlasovací deň je ich ${R.median}: v polovici dní menej, v polovici viac.\n\nMesiace s najväčším počtom hlasovaní:\n${R.mesiace.map((x) => `• ${m(x)}: ${x[1]}`).join('\n')}\n\nTipovali by ste, že sa to dá stihnúť za deň?\n\nZdroj: nrsr.sk, október 2023 až ${D.stav}, vlastný výpočet`,
      tagy: `${TAGY} #hlasovanie`,
      popisy: [`Štyri vysoké stohy hárkov za 8. február 2024 (${n} hlasovaní) a malý stoh za bežný deň (${R.median}).`, `Mesiace s najviac hlasovaniami: ${R.mesiace.map((x) => `${m(x)} ${x[1]}`).join(', ')}.`],
    };
  },
  // Ústava SR čl. 88, 113, 114 a 115; hlasovania overené v D.dovera
  'dovera-vlade': (D) => {
    const ned = D.dovera.find((o) => o.d === '2026-02-05' && /návrhu na vyslovenie nedôvery/.test(o.det)), z = 'Zdroj: Ústava SR, čl. 88 a 113 až 115';
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-dov-1'), nadpis: 'Prečo vláda potrebuje<br>dôveru parlamentu?', velkost: 70, html: `<div class="tmd" style="height:440px"></div>${veta('Do 30 dní od vymenovania o ňu musí požiadať poslancov. Bez dôvery ju prezident odvolá.', 1070)}`, zdroj: z },
        { typ: 'g', obr: obr('j3-dov-2'), nadpis: 'Koľko hlasov treba<br>na vyslovenie nedôvery?', velkost: 70, html: velke('76', `hlasov. Pri hlasovaní 5. 2. 2026 ich bolo ${ned?.z}, návrh neprešiel.`, { v: 180, y: 1040, f: '#ffc04d', tien: 90 }), zdroj: 'Zdroj: Ústava SR, nrsr.sk, 5. 2. 2026' },
      ],
      kontrola: ned?.z === 60 && !ned.ok,
      text: `Ako funguje dôvera vláde?\n\n• Nová vláda musí do 30 dní od vymenovania predstúpiť pred Národnú radu s programom a požiadať o dôveru.\n• Aspoň 30 poslancov môže navrhnúť hlasovanie o nedôvere, vláde alebo jednému ministrovi.\n• Na vyslovenie nedôvery treba aspoň 76 hlasov.\n• Vládu, ktorá dôveru stratí, prezident odvolá.\n\nO nedôvere celej vláde sa hlasovalo 5. februára 2026. Za bolo ${ned?.z} poslancov, návrh teda neprešiel. Dôveru vláde poslanci vyslovili 21. novembra 2023 a 18. júna 2026.\n\nVedeli ste, že stačí 30 poslancov, aby sa o nej hlasovalo?\n\nZdroj: Ústava SR, čl. 88 a 113 až 115, nrsr.sk k ${D.stav}`,
      tagy: `${TAGY} #vlada #ustava`,
      popisy: ['Vláda za stolom pred poslancami, na stene štátny znak a vlajky.', 'Šesťdesiat postáv a šestnásť prázdnych miest. Na nedôveru treba 76 hlasov, 5. 2. 2026 ich bolo 60.'],
    };
  },
  // Zákon č. 400/2015 Z. z., § 19
  'kedy-zakon-plati': (D) => {
    const V = D.vyhlasenie, b = body('j3-vyh-2'), z = 'Zdroj: zákon č. 400/2015 Z. z.';
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-vyh-1'), nadpis: 'Kde nájdete každý<br>platný zákon?', velkost: 80, html: `<div class="tmd" style="height:420px"></div>${veta('V Zbierke zákonov. Kým v nej nevyjde, neplatí. Na webe Slov-Lex je zadarmo.', 1080)}`, zdroj: z },
        { typ: 'g', obr: obr('j3-vyh-2'), nadpis: 'Od hlasovania<br>po účinnosť', velkost: 80, p: [['1. hlasovanie', 0, 0, 60], ['2. podpisy', 1, 10, 62], ['3. vyhlásenie', 2, -10, -55], ['4. účinnosť', 3, 0, -80]].map(([t, i, dx, dy]) => [`<b>${t}</b>`, b[dy < 0 ? `h${i}` : `d${i}`][0] + dx, b[dy < 0 ? `h${i}` : `d${i}`][1] + dy, 34, ['#8fb4ff', '#ffc04d', '#7de8ff', '#7dffc0'][i], 1]), html: `<div class="tmd" style="height:330px"></div>${veta('Ak zákon neurčí iný deň, účinný je pätnásty deň po vyhlásení.', 1120)}`, zdroj: z },
      ],
      kontrola: V.zakonov > 200 && V.median === 22,
      text: `Poslanci zákon schválili. Platí hneď? Neplatí.\n\nNajprv ho podpíšu prezident, predseda Národnej rady a predseda vlády. Platný je až dňom, keď vyjde v Zbierke zákonov.\n\nÚčinný, teda záväzný pre všetkých, je v deň, ktorý si sám určí. Ak ho neurčí, je to pätnásty deň po vyhlásení.\n\n${OBD[0].toUpperCase() + OBD.slice(1)} trvala cesta od záverečného hlasovania po vyhlásenie zvyčajne ${V.median} dní (medián ${V.zakonov} zákonov).\n\nCelá Zbierka zákonov je zadarmo na webe Slov-Lex.\n\nHľadali ste v nej už niečo?\n\nZdroj: zákon č. 400/2015 Z. z., § 19, Ústava SR, čl. 87, nrsr.sk a Slov-Lex, vlastný výpočet`,
      tagy: `${TAGY} #zakony #vzdelavanie`,
      popisy: ['Knižnica s otvorenou Zbierkou zákonov na stole.', 'Cesta zákona: hlasovanie, podpisy, vyhlásenie a účinnosť pätnásty deň.'],
    };
  },
  // Január 18. až 24., scény januar-4-fakticka.py. Ústava SR čl. 88, 111 a 116
  'odvolanie-ministra': () => {
    const b = body('j4-min-2'), z = 'Zdroj: Ústava SR, čl. 88 a 116';
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-min-1'), nadpis: 'Kto môže odvolať<br>ministra?', velkost: 88, html: `<div class="tmd" style="height:430px"></div>${veta('Prezident. Musí to urobiť, keď ministrovi vysloví nedôveru parlament.', 1090)}`, zdroj: z },
        { typ: 'g', obr: obr('j4-min-2'), nadpis: 'Koľko poslancov<br>na to treba', velkost: 88, p: [['na podanie návrhu', '30', 'navrh', '#ffc04d'], ['na vyslovenie nedôvery', '76', 'odv', '#8fb4ff']].map(([t, v, k, f]) => [STRED(`<b style="font-size:92px">${v}</b><br>${t}`), b[k][0] + (k === 'navrh' ? 15 : 0), b[k][1] + 75, 34, f]), html: veta('Odvolanie ministra môže prezidentovi navrhnúť aj predseda vlády.', 1120), zdroj: z },
      ],
      kontrola: true,
      text: 'Ako sa odvoláva minister?\n\nSú dve cesty:\n\n1. Cez parlament. Návrh na vyslovenie nedôvery podáva aspoň 30 poslancov. Schváliť ho musí aspoň 76 zo 150. Prezident potom ministra odvolá.\n2. Cez predsedu vlády. Ten môže prezidentovi navrhnúť, aby ministra odvolal.\n\nMinister môže aj sám podať demisiu, prijíma ju prezident.\n\nKeď sa vysloví nedôvera predsedovi vlády alebo keď odstúpi on, končí celá vláda.\n\nVedeli ste, že na podanie návrhu stačí 30 poslancov?\n\nZdroj: Ústava SR, čl. 88 a 116',
      tagy: `${TAGY} #vlada #ustava`,
      popisy: ['Prázdne ministerské kreslo a minister s aktovkou odchádzajúci dverami.', 'Na podanie návrhu treba 30 poslancov, na vyslovenie nedôvery 76.'],
    };
  },
  // Ústava SR čl. 101 a 103
  'volba-prezidenta': () => {
    const b = body('j4-vol-2f'), z = 'Zdroj: Ústava SR, čl. 101 a 103';
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-vol-1f'), hore: 360, nadpis: 'Kto môže kandidovať<br>za prezidenta?', velkost: 80, html: velke('40', 'rokov musí mať najneskôr v deň voľby', { v: 190, y: 1040, f: '#ffc04d', tien: 110 }), zdroj: z },
        { typ: 'g', obr: obr('j4-vol-2f'), nadpis: 'Prečo bývajú<br>dve kolá', velkost: 88, p: [], html: veta('V prvom vyhrá len ten, koho volí viac než polovica všetkých oprávnených voličov.', 1080), zdroj: z },
      ],
      kontrola: Object.keys(b).length === 4,
      text: 'Čo musí splniť kandidát na prezidenta?\n\n• Je občanom Slovenskej republiky a môže byť volený do parlamentu.\n• V deň voľby má aspoň 40 rokov.\n• Navrhne ho aspoň 15 poslancov alebo 15 000 občanov, ktorí podpíšu petíciu.\n\nV prvom kole vyhrá len ten, komu dá hlas nadpolovičná väčšina všetkých oprávnených voličov. Inak do 14 dní nasleduje druhé kolo medzi dvoma najúspešnejšími. V ňom rozhoduje väčšina platných hlasov.\n\nPrezident je volený na päť rokov, najviac dvakrát po sebe.\n\nDali by ste niekomu podpis pod kandidatúru?\n\nZdroj: Ústava SR, čl. 101 a 103',
      tagy: `${TAGY} #prezident #volby`,
      popisy: ['Ľudia podpisujú petíciu pred prezidentským palácom.', 'Dve kolá voľby: z piatich kandidátov postupujú dvaja.'],
    };
  },
  // Zákon č. 350/1996 Z. z., § 33 a 34
  // Náhrada za fakticka-poznamka (téma už bola 25. 12.). Text podľa § 7 zákona č. 120/1993 Z. z. a § 63 zákona č. 350/1996 Z. z., znenia od 15. 5. 2026.
  'ked-poslanec-chyba': () => {
    const b = body('n3-chy2'), z = 'Zdroj: zákon č. 120/1993 Z. z., § 7';
    return {
      snimky: [
        { typ: 'g', obr: obr('n3-chy1'), nadpis: 'Čo hrozí poslancovi,<br>ktorý chýba?', velkost: 84, html: `<div class="tmd" style="height:400px"></div>${veta('Keď sa riadne neospravedlní, môže prísť o\u00a0polovicu platu alebo o\u00a0celý.', 1090)}`, zdroj: z },
        { typ: 'g', obr: obr('n3-chy2'), nadpis: 'Rozhoduje počet dní<br>v jednom mesiaci', velkost: 80, p: [['od 2 dní', 'polovica platu preč', 'a', '#ffc04d'], ['od 4 dní', 'celý plat preč', 'b', '#ff8f84']].map(([v, t, k, f]) => [STRED(`<b style="font-size:58px;color:${f}">${v}</b><br>${t}`), b[k][0], b[k][1] + 45, 38, '#fff']), html: veta('Počítajú sa len neospravedlnené dni.', 1150), zdroj: z },
      ],
      text: `Čo hrozí poslancovi, ktorý chýba na schôdzi?\n\nZáleží na tom, či sa riadne ospravedlnil. Bez ospravedlnenia mu za jeden kalendárny mesiac hrozí:\n• aspoň 2 rokovacie dni: strata polovice platu a paušálnych náhrad\n• aspoň 4 rokovacie dni: strata celého platu a paušálnych náhrad\n\nPlatí to za schôdze parlamentu aj výborov, v ktorých je členom. Strhne sa to z nasledujúceho mesiaca.\n\nChorobu alebo iný závažný dôvod oznamuje poslanec písomne vopred. Či je dôvod naozaj závažný, posúdi predseda Národnej rady, pri výbore jeho predseda.\n\nVedeli ste o tom?\n\nZdroj: zákon č. 120/1993 Z. z., § 7, a zákon č. 350/1996 Z. z., § 63`,
      tagy: `${TAGY} #poslanci #zakon`,
      popisy: ['Lavice plné poslancov, jedno kreslo vpredu je prázdne.', 'Dva kalendáre: od dvoch dní neospravedlnenej neúčasti polovica platu, od štyroch celý plat.'],
    };
  },
  'fakticka-poznamka': (D) => {
    const F = D.faktickePoznamky, b = body('j4-fpo-2'), z = 'Zdroj: zákon č. 350/1996 Z. z.';
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-fpo-1'), hore: 205, nadpis: 'Čo je faktická<br>poznámka?', velkost: 92, html: `<div class="tmd" style="height:430px"></div>${veta('Krátka reakcia poslanca na to, čo práve povedal predošlý rečník.', 1090)}`, zdroj: z },
        { typ: 'g', obr: obr('j4-fpo-2'), nadpis: 'Podobajú sa,<br>no nie sú to isté', velkost: 84, p: [['faktická<br>poznámka', 'd2', '#8fb4ff'], ['procedurálny<br>návrh', 'd1', '#ffc04d']].map(([t, k, f]) => [STRED(`<b>${t}</b>`), b[k][0], b[k][1] + 48, 44, f]), html: veta('Prvá reaguje na rečníka, druhý sa týka len postupu schôdze.', 1130), zdroj: z },
      ],
      kontrola: Math.round(F.priemer) === 69 && F.spolu === 19562,
      text: `Náš web má meno podľa nej. Čo je to vlastne faktická poznámka?\n\nFaktická poznámka:\n• poslanec ňou reaguje na posledného rečníka,\n• trvá najviac dve minúty,\n• nedá sa ňou reagovať na inú faktickú poznámku,\n• nemôže obsahovať návrh na zmenu zákona.\n\nProcedurálny návrh:\n• týka sa len postupu schôdze, nie obsahu zákona,\n• trvá najviac jednu minútu.\n\nOd októbra 2023 zaznelo v sále ${cis(F.spolu)} faktických poznámok, v priemere ${cis(Math.round(F.priemer))} za deň, keď sa vôbec použili.\n\nPočuli ste už niektorú naživo?\n\nZdroj: zákon č. 350/1996 Z. z., § 33 a 34, nrsr.sk k ${D.stav}, vlastný výpočet`,
      tagy: `${TAGY} #faktickapoznamka #vzdelavanie`,
      popisy: ['Rečník za pultom a nad ním množstvo bublín s poznámkami.', 'Dva rečnícke pulty s hodinami: faktická poznámka dve minúty, procedurálny návrh jedna minúta.'],
    };
  },
  'najdlhsie-schodze': (D) => {
    const S = D.najdlhsie.slice(0, 4), b = body('j4-sch-2'), z = `Zdroj: nrsr.sk k ${D.stav}`, d = (x) => x.split('-').reverse().map(Number).join('. '), r = (o) => o.od.slice(0, 4) === o.do.slice(0, 4) ? o.od.slice(0, 4) : `${o.od.slice(0, 4)}/${o.do.slice(2, 4)}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-sch-1'), nadpis: 'Najdlhšia schôdza<br>mala 37 dní', velkost: 88, html: `<div class="tmd" style="height:400px"></div>${veta('Rokovalo sa od 15. septembra do 15.\u00a0decembra 2026, s prestávkami.', 1100)}`, zdroj: z },
        { typ: 'g', obr: obr('j4-sch-2'), nadpis: 'Štyri najdlhšie', velkost: 92, p: S.map((o, i) => [STRED(`<b style="font-size:64px">${o.dni}</b><br>${o.c}. schôdza<br>${r(o)}`), b[`d${i}`][0], b[`d${i}`][1] + 92, 32, ['#ffc04d', '#8fb4ff', '#7dffc0', '#c3b0ff'][i]]), html: veta('Jedna kocka je jeden rokovací deň.', 1150), zdroj: z },
      ],
      kontrola: S[0].dni === 37 && S[0].od === '2026-09-15' && S[0].do === '2026-12-15' && S[3].dni > D.najdlhsie[4].dni,
      text: `Ako dlho môže trvať jedna schôdza parlamentu?\n\nAj tri mesiace. Najdlhšia od októbra 2023 bola ${S[0].c}. schôdza. Rokovalo sa na nej ${S[0].dni} dní, prvý raz ${d(S[0].od)} a naposledy ${d(S[0].do)}\n\nDni, keď sa rokovalo:\n${S.map((o) => `• ${o.c}. schôdza (${d(o.od)} až ${d(o.do)}): ${o.dni}`).join('\n')}\n\nRátame dni, v ktorých v sále na danej schôdzi niekto vystúpil.\n\nTipovali by ste toľko?\n\nZdroj: nrsr.sk, október 2023 až ${D.stav}, vlastný výpočet`,
      tagy: `${TAGY} #schodza`,
      popisy: ['Kľukatá cesta z 37 kalendárnych listov vedie k budove parlamentu.', `Najdlhšie schôdze podľa počtu rokovacích dní: ${S.map((o) => `${o.c}. schôdza ${o.dni}`).join(', ')}.`],
    };
  },
  // Ústava SR čl. 84 ods. 4
  'ustavny-zakon': () => {
    const b = body('j4-uza-2'), z = 'Zdroj: Ústava SR, čl. 84';
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-uza-1'), nadpis: 'Prečo na Ústavu<br>nestačí 76 hlasov?', velkost: 80, html: velke('90', 'hlasov zo 150 treba na jej zmenu aj na každý ústavný zákon', { v: 180, y: 1050, f: '#ffc04d', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('j4-uza-2'), nadpis: 'Na čo ešte<br>treba 90 hlasov', velkost: 88, p: [['zmena<br>Ústavy', 'd0', '#ffc04d'], ['obžaloba<br>prezidenta', 'd1', '#8fb4ff'], ['skoršie<br>voľby', 'd2', '#ffb09a']].map(([t, k, f]) => [STRED(`<b>${t}</b>`), b[k][0], b[k][1] + 95, 38, f, 1]), html: veta('Bežnému zákonu stačí väčšina prítomných poslancov.', 1130), zdroj: z },
      ],
      kontrola: true,
      text: 'Bežný zákon schváli väčšina prítomných poslancov. Pri Ústave je latka vyššie.\n\nAspoň 90 zo 150 poslancov, teda tri pätiny všetkých, treba napríklad na:\n• zmenu Ústavy alebo ústavný zákon,\n• skrátenie volebného obdobia parlamentu, teda skoršie voľby,\n• obžalobu prezidenta,\n• vyhlásenie ľudového hlasovania o jeho odvolaní,\n• vypovedanie vojny inému štátu.\n\nZa hlas sa pritom ráta len „za“. Kto chýba, výsledku nepomôže.\n\nJe podľa vás 90 hlasov správne nastavená hranica?\n\nZdroj: Ústava SR, čl. 84',
      tagy: `${TAGY} #ustava #vzdelavanie`,
      popisy: ['Sála parlamentu, 90 zo 150 kresiel je obsadených, nad nimi kniha Ústavy.', 'Deväťdesiat hlasov treba na zmenu Ústavy, obžalobu prezidenta aj skoršie voľby.'],
    };
  },
  // Zákon č. 350/1996 Z. z. (štátny rozpočet), zákon č. 523/2004 Z. z., § 11
  'statny-rozpocet': () => {
    const b = body('j4-roz-2'), z = 'Zdroj: zákon č. 523/2004 Z. z.';
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-roz-1'), nadpis: 'Kto schvaľuje<br>štátny rozpočet?', velkost: 88, html: veta('Návrh pripraví vláda, rozhodujú poslanci.', 1090), zdroj: z },
        { typ: 'g', obr: obr('j4-roz-2'), nadpis: 'Tri dátumy,<br>ktoré rozhodujú', velkost: 88, p: [['vláda ho pošle<br>poslancom', 0, '#8fb4ff', 48], ['dovtedy má<br>byť schválený', 1, '#ffc04d', 48], ['začína platiť', 2, '#ffb09a', -240]].map(([t, i, f, dy]) => [STRED(`<b>${t}</b>`), b[`d${i}`][0] + (i === 0 ? 20 : 0), b[`d${i}`][1] + dy, 35, f, 1]), html: veta('Keď ho poslanci nestihnú schváliť, štát hospodári v provizóriu.', 1130), zdroj: z },
      ],
      kontrola: true,
      text: 'Ako vzniká štátny rozpočet?\n\n1. Návrh pripraví vláda a parlamentu ho predloží do 15. októbra.\n2. Prerokujú ho výbory a potom o ňom poslanci hlasujú.\n3. Schválený má byť do konca decembra, aby od 1. januára platil.\n\nČo ak sa to nestihne? Začne sa rozpočtové provizórium. Štát ďalej funguje, no peniaze míňa podľa rozpočtu z predošlého roka a s obmedzeniami.\n\nRozpočet je zákon. Stačí mu väčšina prítomných poslancov, rovnako ako iným bežným zákonom.\n\nPozreli ste si niekedy, na čo štát míňa najviac?\n\nZdroj: zákon č. 350/1996 Z. z., zákon č. 523/2004 Z. z., § 11',
      tagy: `${TAGY} #rozpocet #vlada`,
      popisy: ['Veľký návrh rozpočtu medzi stohmi mincí.', 'Tri dátumy: 15. október predloženie, 31. december schválenie, 1. január začiatok platnosti.'],
    };
  },
  // Ústava SR čl. 77 a 81a, zákon č. 180/2014 Z. z., § 71
  'nahradnik-poslanca': (D) => {
    const z = 'Zdroj: Ústava SR, zákon č. 180/2014 Z. z., § 71';
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-nah-1'), nadpis: 'Kto si sadne na<br>uvoľnené miesto?', velkost: 84, html: `<div class="tmd" style="height:430px"></div>${veta('Náhradník z tej istej kandidátky. Nové voľby kvôli tomu nie sú.', 1090)}`, zdroj: z },
        { typ: 'g', obr: obr('j4-nah-2'), nadpis: 'Koľko náhradníkov<br>už nastúpilo', velkost: 84, html: velke(cis(D.nahradnici), 'náhradníkov získalo mandát od októbra 2023', { v: 190, y: 1050, f: '#ffc04d', tien: 100 }), zdroj: `Zdroj: nrsr.sk k ${D.stav}` },
      ],
      kontrola: D.nahradnici === 45,
      text: `Poslanec skončí alebo odíde do vlády. Kto ho nahradí?\n\n• Náhradník z kandidátky tej istej strany.\n• Prednosť majú tí, ktorí vo voľbách získali dosť prednostných hlasov, aspoň 3 % z hlasov pre stranu. Potom rozhoduje poradie na kandidátke.\n• Nastúpenie náhradníka vyhlási predseda Národnej rady do 15 dní.\n\nAk sa poslanec stane členom vlády, mandát nestráca, len ho neuplatňuje. Náhradník sedí na jeho mieste, kým sa nevráti.\n\nOd októbra 2023 získalo mandát ${D.nahradnici} náhradníkov.\n\nVedeli ste, že prednostný hlas môže rozhodnúť aj takto?\n\nZdroj: Ústava SR, čl. 77, zákon č. 180/2014 Z. z., § 71, nrsr.sk k ${D.stav}`,
      tagy: `${TAGY} #volby #vzdelavanie`,
      popisy: ['Prázdne kreslo v sále osvetlené kužeľom svetla, náhradník prichádza.', `Skupina ${D.nahradnici} ľudí pred parlamentom, toľko náhradníkov získalo mandát.`],
    };
  },

  // 25. až 31. januára 2027 (scény januar-5*.py)
  rozprava: (D) => {
    const b = body('j5-roz-2'), z = 'Zdroj: zákon č. 350/1996, § 27 až 30';
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-roz-1'), nadpis: 'Čo je rozprava<br>a kto v nej hovorí?', velkost: 72, html: veta('Rečník čaká na poradie. Kto pri vyvolaní nie je v sále, o slovo príde.', 1105), zdroj: z },
        { typ: 'g', obr: obr('j5-roz-2'), nadpis: 'Kto musí čakať<br>a kto nie', velkost: 84, p: [[STRED('<b style="color:#8fb4ff">Podľa poradia</b><br>poslanci,<br>ako sa prihlásili'), b.l[0], b.l[1] + 105, 34, '#fff'], [STRED('<b style="color:#ffd27a">Kedykoľvek</b><br>prezident, členovia vlády,<br>vedenie parlamentu'), b.p[0], b.p[1] + 105, 34, '#fff']], zdroj: z },
      ],
      kontrola: true,
      text: `Rozprava je časť schôdze, v ktorej sa o návrhu diskutuje pred hlasovaním.\n\n• Poslanci sa hlásia cez hlasovacie zariadenie a hovoria v poradí, v akom sa prihlásili.\n• Hovorí sa od rečníckeho pultu.\n• Kto nie je v sále, keď naň príde rad, príde o slovo a môže sa prihlásiť znova.\n• Kedykoľvek dostanú slovo prezident, členovia vlády, predseda a podpredsedovia Národnej rady. Počas rozpravy aj ten, kto návrh podal, a spravodajca.\n\n${OBD[0].toUpperCase() + OBD.slice(1)} zaznelo v rozprave ${cis(D.vRozprave)} vystúpení. Prepisy nájdete na našom webe.\n\nSledujete rozpravu naživo?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 27 až 30, nrsr.sk k ${D.stav}`,
      tagy: `${TAGY} #rozprava #demokracia`,
      popisy: ['Rečník pri pulte a traja ďalší čakajú v poradí.', 'Poslanci hovoria podľa poradia, prezident, členovia vlády a vedenie parlamentu kedykoľvek.'],
    };
  },
  'oblasti-hlasovani': (D) => {
    const T = D.oblasti.temy, h = 340, b = body('j5-tem-1'), c = body('j5-tem-2'), z = `Zdroj: nrsr.sk k ${D.stav}`, k = ['spravodlivosť', 'dane<br>a rozpočet', 'ekonomika', 'rodina a<br>soc. veci', 'doprava<br>a bývanie'], l = ['štát<br>a ústava', 'životné<br>prostredie', 'zdravot-<br>níctvo', 'školstvo<br>a veda', 'bezpečnosť<br>a obrana'];
    const p = (t, m, o, dy) => t.map(([, v], i) => [STRED(`<b style="font-size:42px">${v}</b><br>${m[i]}`), o[`d${i}`][0], o[`d${i}`][1] - dy + 70, 27, '#fff']);
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-tem-1'), hore: h, nadpis: 'O čom poslanci hlasujú<br>najčastejšie?', velkost: 76, p: p(T.slice(0, 5), k, b, h), html: veta('Jedna zložka je desať hlasovaní.', 1175), zdroj: z },
        { typ: 'g', obr: obr('j5-tem-2'), nadpis: 'Ďalších päť oblastí', velkost: 84, p: p(T.slice(5, 10), l, c, 0), html: veta('Jedno hlasovanie môže patriť do viacerých oblastí.', 1120), zdroj: z },
      ],
      kontrola: T.slice(0, 10).map((x) => x[0].slice(0, 5)).join() === 'Justí,Dane ,Ekono,Sociá,Dopra,Štát ,Život,Zdrav,Škols,Bezpe',
      text: `O akých oblastiach sa v parlamente hlasuje najčastejšie? Počet hlasovaní ${OBD}:\n\n${T.slice(0, 10).map(([n, v], i) => `${i + 1}. ${n}: ${v}`).join('\n')}\n\nSpolu poslanci hlasovali ${cis(D.hlasovani)}-krát. Oblasti určujeme podľa názvu zákona, jedno hlasovanie môže patriť do viacerých a asi tretina, napríklad hlasovania o programe, do žiadnej.\n\nNa webe si pri každej oblasti pozriete všetky hlasovania.\n\nKtorá oblasť zaujíma vás?\n\nZdroj: nrsr.sk, 25. 10. 2023 – ${D.stav}, vlastné triedenie podľa názvov`,
      tagy: `${TAGY} #zakony #hlasovanie`,
      popisy: [`Päť stĺpcov zložiek: ${T.slice(0, 5).map((x) => x.join(' ')).join(', ')}.`, `Ďalšie oblasti: ${T.slice(5, 10).map((x) => x.join(' ')).join(', ')}.`],
    };
  },
  'proceduralny-navrh': () => {
    const b = body('j5-pro-2'), z = 'Zdroj: zákon č. 350/1996, § 34 a 38';
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-pro-1'), nadpis: 'Čo je procedurálny<br>návrh?', velkost: 84, html: veta('Poslanec ním navrhuje, ako má schôdza pokračovať. Má na to jednu minútu.', 1090), zdroj: z },
        { typ: 'g', obr: obr('j5-pro-2'), nadpis: 'Rozhodne sa hneď<br>a bez rozpravy', velkost: 80, p: [['Návrh', 'najviac<br>jedna minúta', '#ffd27a'], ['Hlasovanie', 'hneď po<br>podaní návrhu', '#8fb4ff'], ['Zmena', 'schôdza ide<br>podľa návrhu', '#7dffc0']].map(([n, t, f], i) => [STRED(`<b style="font-size:38px;color:${f}">${n}</b><br>${t}`), b[`d${i}`][0], b[`d${i}`][1] + 90, 32, '#fff']), html: veta('Samotný zákon sa ním schváliť nedá.', 1130), zdroj: z },
      ],
      kontrola: true,
      text: `V prenosoch zo schôdze často počuť: „Mám procedurálny návrh.“ Čo to znamená?\n\n• Poslanec ním navrhuje, ako a kedy sa má o veci rokovať, napríklad iné poradie bodov.\n• Vystúpenie s návrhom smie trvať najviac jednu minútu.\n• Hlasuje sa hneď a bez rozpravy. Ak má návrh zrejmú podporu a nikto hlasovanie nežiada, netreba ani hlasovať.\n• O samotnom zákone sa ním rozhodnúť nedá.\n\nFaktická poznámka je niečo iné: reaguje na rečníka a smie trvať najviac dve minúty.\n\nVedeli ste, aký je medzi nimi rozdiel?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 33, 34 a 38`,
      tagy: `${TAGY} #schodza #vedeliste`,
      popisy: ['Poslanec navrhuje presunúť bod programu na tabuli schôdze.', 'Tri kroky: návrh najviac jednu minútu, hlasovanie hneď a bez rozpravy, zmena priebehu schôdze.'],
    };
  },
  'slova-v-rozprave': (D) => {
    const S = D.slova, b = body('j5-slo-3'), h = 195, z = `Zdroj: prepisy nrsr.sk k ${D.stav}`, mil = cis(S.slov / 1e6, 1);
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-slo-1'), hore: h, nadpis: 'Ktoré slová zaznievajú<br>v parlamente najčastejšie?', velkost: 66, html: `<div class="tmd" style="height:250px;background:linear-gradient(#03050900,#030509e8 40%)"></div>${veta(`Slovo zákon zaznelo ${cis(Math.round(S.top[0][1] / 1000))}-tisíckrát.`, 1180)}`, zdroj: z },
        { typ: 'g', obr: obr('j5-slo-3'), nadpis: 'Zákon zaznel dvakrát<br>častejšie než ľudia', velkost: 74, p: S.top.slice(0, 5).map(([n, v], i) => [STRED(`<b style="font-size:46px;color:${['#ffd27a', '#8fb4ff', '#ff9d90', '#7fe9cf', '#d3b8ff'][i]}">${Math.round(v / 1000)}-tis.</b><br>${n}`), b[`d${i}`][0], b[`d${i}`][1] + 70, 34, '#fff']), html: veta('Jedna bublina je tisíc vyslovení.', 1130), zdroj: z },
      ],
      kontrola: S.top.slice(0, 5).map((x) => x[0]).join() === 'zákon,ľudia,vláda,minister,Slovensko' && Math.round(S.top[0][1] / S.top[1][1]) === 2,
      text: `Prešli sme prepisy všetkých vystúpení v Národnej rade ${OBD}. Spolu je v nich ${mil} milióna slov.\n\nZo slov, ktoré majú význam, zaznievajú najčastejšie:\n${S.top.slice(0, 8).map(([n, v], i) => `${i + 1}. ${n}: ${cis(v)}`).join('\n')}\n\nSlovo rátame vo všetkých tvaroch, teda aj zákona či zákony. Spojky, zámená, slovesá a oslovenia sme vynechali.\n\nPrekvapilo vás poradie?\n\nZdroj: prepisy rozpravy na nrsr.sk, 25. 10. 2023 – ${D.stav}, bez vedenia schôdze, výber slov a výpočet vlastný`,
      tagy: `${TAGY} #rozprava #slova`,
      popisy: ['Rečník a nad ním slová zákon, ľudia, vláda, minister a Slovensko.', `Päť stĺpcov z bublín: ${S.top.slice(0, 5).map(([n, v]) => `${n} ${cis(v)}`).join(', ')}.`],
    };
  },
  'najdite-svojho-poslanca': () => {
    const b = body('j5-naj-2'), z = 'Zdroj: nrsr.sk, bydliská poslancov';
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-naj-1'), nadpis: 'Kto z poslancov<br>býva najbližšie k vám?', velkost: 74, html: veta('Na webe zadajte svoju obec a uvidíte poslancov z okolia aj to, ako hlasovali.', 1100), zdroj: z },
        { typ: 'g', obr: obr('j5-naj-2'), nadpis: 'Nájdete ich<br>v troch krokoch', velkost: 80, p: [['z vašej obce', '#ffd27a'], ['z okresu', '#8fb4ff'], ['z kraja', '#7fe9cf']].map(([t, f], i) => [STRED(`<b style="font-size:54px;color:${f}">${i + 1}</b><br>${t}`), b[`d${i}`][0], b[`d${i}`][1] + 75, 38, '#fff']), html: veta('Slovensko je jeden volebný obvod, poslanci zastupujú všetkých občanov.', 1110), zdroj: 'Zdroj: nrsr.sk, Ústava SR, čl. 73' },
      ],
      kontrola: true,
      text: `Viete, kto z poslancov býva vo vašej obci alebo okrese?\n\nNa našom webe je stránka Môj poslanec. Napíšte názov obce a zobrazia sa poslanci:\n1. z vašej obce\n2. z okresu\n3. z kraja\n\nPri každom uvidíte účasť na hlasovaniach a po kliknutí aj to, ako hlasoval.\n\nDo Národnej rady sa volí v jednom celoslovenskom obvode. Poslanec teda nezastupuje len svoj okres, ale všetkých občanov.\n\nKoho ste našli vo svojom okolí?\n\nZdroj: nrsr.sk, bydliská podľa profilov poslancov`,
      tagy: `${TAGY} #poslanec #volby`,
      popisy: ['Ľudia na námestí pri veľkom telefóne s vyhľadávaním poslancov podľa obce.', 'Vyhľadávanie ide od obce cez okres po kraj.'],
    };
  },
  'poslanecky-klub': () => {
    const h = 130, b = body('j5-klu-2'), z = 'Zdroj: zákon č. 350/1996, § 64';
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-klu-1'), hore: h, nadpis: 'Koľko poslancov<br>treba na klub?', velkost: 84, html: `<div class="tmd" style="height:300px"></div>${veta('Klub tvoria spravidla poslanci zvolení za tú istú stranu, hnutie alebo koalíciu.', 1135)}`, zdroj: z },
        { typ: 'g', obr: obr('j5-klu-2'), nadpis: 'Osem stačí,<br>sedem už nie', velkost: 84, p: [[STRED('<b style="font-size:60px;color:#ffd27a">8</b><br>klub môže vzniknúť'), b.d8[0], b.d8[1] + 85, 36, '#fff'], [STRED('<b style="font-size:60px;color:#aab6cc">7</b><br>klub zaniká'), b.d7[0], b.d7[1] + 85, 36, '#fff']], html: veta('Poslanec môže byť len v jednom klube.', 1130), zdroj: z },
      ],
      kontrola: true,
      text: `Poslanci sa môžu združovať v poslaneckých kluboch. Čo o nich hovorí zákon?\n\n• Na vznik treba najmenej osem poslancov.\n• Ak ich počas volebného obdobia zostane menej, klub zaniká.\n• Poslanec môže byť členom len jedného klubu.\n• Združujú sa podľa strany, hnutia alebo koalície, za ktorú boli zvolení. Iné zloženie musí schváliť Národná rada.\n\nPoslanec nemusí byť v žiadnom klube, vtedy je nezaradený.\n\nVedeli ste, že hranica je osem?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 64, znenie od 15. 5. 2026`,
      tagy: `${TAGY} #poslaneckyklub #vedeliste`,
      popisy: ['Okrúhly stôl, pri ktorom zostávajú voľné kreslá.', 'Vľavo osem poslancov tvorí klub, vpravo sedem nestačí.'],
    };
  },
  'imunita-poslanca': () => {
    const b = body('j5-imu-2'), z = 'Zdroj: Ústava SR, čl. 78';
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-imu-1'), nadpis: 'Čo dnes znamená<br>poslanecká imunita?', velkost: 66, html: veta('Chráni hlasovanie a výroky v parlamente. Za iné skutky možno poslanca stíhať.', 1070), zdroj: z },
        { typ: 'g', obr: obr('j5-imu-2'), nadpis: 'Tri pravidlá<br>z ústavy', velkost: 84, p: [['Hlasovanie', 'poslanca zaň<br>nemožno stíhať', '#7dffc0'], ['Výroky v sále', 'nemožno zaň trestne stíhať', '#8fb4ff'], ['Väzba', 'len so súhlasom<br>Národnej rady', '#ffd27a']].map(([n, t, f], i) => [STRED(`<b style="font-size:38px;color:${f}">${n}</b><br>${t.replace('nemožno zaň trestne stíhať', 'nemožno zaň<br>trestne stíhať')}`), b[`d${i}`][0], b[`d${i}`][1] + 90, 31, '#fff']), html: veta('Za výroky ho však môže disciplinárne potrestať parlament.', 1120), zdroj: z },
      ],
      kontrola: true,
      text: `Čo znamená poslanecká imunita podľa ústavy?\n\n• Za hlasovanie v parlamente alebo vo výbore nemožno poslanca stíhať, ani keď už poslancom nie je.\n• Za výroky v parlamente ho nemožno trestne stíhať. Môže ho však disciplinárne potrestať Národná rada.\n• Do väzby ho možno vziať len so súhlasom Národnej rady.\n\nZa iné skutky ho možno stíhať aj bez súhlasu parlamentu.\n\nVedeli ste to?\n\nZdroj: Ústava Slovenskej republiky, čl. 78`,
      tagy: `${TAGY} #ustava #imunita`,
      popisy: ['Poslanec hlasuje pod priehľadnou kupolou.', 'Hlasovanie, výroky v sále a väzba: tri pravidlá imunity podľa článku 78 ústavy.'],
    };
  },
  // 1. až 14. 2. 2027, scény f3.py
  'volia-prvykrat': () => {
    const b = body('f3-prv2'), z = 'Zdroj: zákon č. 180/2014 Z. z., § 3';
    return {
      snimky: [
        { typ: 'g', obr: obr('f3-prv1'), nadpis: 'Kto pôjde voliť<br>do parlamentu prvýkrát?', velkost: 72, html: veta('Najbližšie voľby majú byť v roku 2027.', 1090), zdroj: z },
        { typ: 'g', obr: obr('f3-prv2'), nadpis: 'Kto v roku 2023<br>nemal 18 rokov', velkost: 80, p: [[STRED('<b style="font-size:40px;color:#ffd27a">narodení po tomto dni</b>'), b.k[0] + 20, b.k[1] - 40, 40, '#ffd27a']], html: veta('Naposledy sa do parlamentu volilo 30. septembra 2023. V deň volieb treba mať 18 rokov.', 1050), zdroj: z },
      ],
      kontrola: true,
      text: `Kto pôjde v roku 2027 voliť do parlamentu prvýkrát?\n\nPrávo voliť má každý, kto najneskôr v deň volieb dovŕši 18 rokov. Naposledy sa do Národnej rady volilo 30. septembra 2023.\n\nPrvú možnosť teda dostanú tí, ktorí sa narodili po 30. septembri 2005 a do dňa volieb dovŕšia 18 rokov.\n\nMáte doma prvovoliča? Označte ho.\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 3; výsledky volieb 2023, Štatistický úrad SR`,
      tagy: `${TAGY} #volby #prvovolic`,
      popisy: ['Mladí ľudia s balónmi pri volebnej urne a číslo 18.', 'Kalendár s dátumom 30. september 2005 a šípka k volebnej urne.'],
    };
  },
  'nudzovy-stav': () => {
    const z = 'Zdroj: zákon č. 227/2002 Z. z., čl. 5';
    return {
      snimky: [
        { typ: 'g', obr: obr('f3-nud1'), nadpis: 'Kto vyhlasuje<br>núdzový stav?', velkost: 84, html: veta('Vláda. A len na území, ktoré je ohrozené alebo postihnuté.', 1090), zdroj: z },
        { typ: 'g', obr: obr('f3-nud2'), nadpis: 'Trvá najviac<br>90 dní', velkost: 88, html: veta('Pri pandémii ho vláda môže predĺžiť, vždy najviac o 40 dní. Súhlasiť musí parlament.', 1050), zdroj: z },
      ],
      kontrola: true,
      text: `Kto môže vyhlásiť núdzový stav a ako dlho smie trvať?\n\n• Vyhlasuje ho vláda, keď je ohrozený život a zdravie ľudí, životné prostredie alebo veľký majetok.\n• Platí len na postihnutom alebo bezprostredne ohrozenom území.\n• Trvá len nevyhnutný čas, najdlhšie 90 dní.\n• Pri pandémii ho vláda môže predĺžiť najviac o 40 dní, aj opakovane. Národná rada musí s predĺžením vysloviť súhlas do 20 dní.\n\nVedeli ste, že má pevnú hranicu?\n\nZdroj: ústavný zákon č. 227/2002 Z. z. o bezpečnosti štátu, čl. 5`,
      tagy: `${TAGY} #vlada #vedeliste`,
      popisy: ['Dedina v noci, búrkové mraky a červený maják.', 'Kalendár s deväťdesiatimi políčkami, jedno za každý deň.'],
    };
  },
  'prve-slovo': () => {
    const z = 'Zdroj: prepisy nrsr.sk k 15. 12. 2026';
    return {
      snimky: [
        { typ: 'g', obr: obr('f3-dak1'), nadpis: 'Ktorým slovom rečníci<br>začínajú najčastejšie?', velkost: 72, html: veta('Prešli sme vyše 34-tisíc vystúpení od októbra 2023.', 1090), zdroj: z },
        { typ: 'g', obr: obr('f3-dak2'), nadpis: 'Slovom<br>ďakujem', velkost: 100, html: velke('6 z 10', 'vystúpení sa začína poďakovaním za slovo.', { v: 130, y: 1050, f: '#ffd27a' }), zdroj: z },
      ],
      kontrola: Math.round(205200 / 34325) === 6,
      text: `Ako sa začína vystúpenie v parlamente? Najčastejšie slovom ďakujem.\n\nOd októbra 2023 do 15. decembra 2026 ním rečníci začali 20 520 z 34 325 vystúpení. To je 60 %, teda šesť z desiatich.\n\nVedenie schôdze sme nerátali, len vystúpenia poslancov, ministrov a ďalších rečníkov.\n\nAký začiatok by ste čakali vy?\n\nZdroj: prepisy rozpravy na nrsr.sk, vlastný výpočet`,
      tagy: `${TAGY} #rozprava #slova`,
      popisy: ['Rečník za pultom a nad ním bublina s otáznikom.', 'Desať rečníkov, šesť z nich má rozsvietenú bublinu.'],
    };
  },
  'cislo-strany-zreb': () => {
    const z = 'Zdroj: zákon č. 180/2014 Z. z., § 53';
    return {
      snimky: [
        { typ: 'g', obr: obr('f3-zre1'), nadpis: 'Ako dostane strana<br>svoje číslo vo voľbách?', velkost: 72, html: veta('Žrebom. Nerozhoduje abeceda ani to, kto sa prihlásil prvý.', 1090), zdroj: z },
        { typ: 'g', obr: obr('f3-zre2'), nadpis: 'Žrebuje<br>štátna komisia', velkost: 88, html: veta('Číslo potom nájdete na hlasovacom lístku aj v zozname, ktorý príde domov.', 1050), zdroj: z },
      ],
      kontrola: true,
      text: `Prečo má strana vo voľbách práve to číslo, ktoré má?\n\nUrčí ho žreb. Po zaregistrovaní kandidátnych listín ho vykoná Štátna komisia pre voľby a kontrolu financovania politických strán.\n\n• Číslo dostane každá strana aj koalícia.\n• Vyžrebované čísla zverejní ministerstvo vnútra na svojom webe.\n• Listina, ktorú zaregistruje až súd, dostane číslo nasledujúce za najvyšším vyžrebovaným.\n\nPamätáte si číslo podľa názvu alebo naopak?\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 53`,
      tagy: `${TAGY} #volby #vedeliste`,
      popisy: ['Žrebovací bubon plný farebných gúľ a ľudia okolo neho.', 'Štyri kandidátne listiny s číslami 1 až 4.'],
    };
  },
  'kedy-vznikla-ustava': () => {
    const b = body('f3-ust2'), z = 'Zdroj: Ústava SR, č. 460/1992 Zb.';
    return {
      snimky: [
        { typ: 'g', obr: obr('f3-ust1'), nadpis: 'Kedy vznikla<br>naša ústava?', velkost: 88, html: veta('Skôr než samostatné Slovensko, ešte v roku 1992.', 1090), zdroj: z },
        { typ: 'g', obr: obr('f3-ust2'), nadpis: 'Má dva dôležité<br>dátumy', velkost: 84, p: [['schválená', b.s, '#ff9d90'], ['účinná', b.o, '#8fb4ff']].map(([t, [x, y], f]) => [STRED(`<b style="font-size:46px;color:${f}">${t}</b>`), x, 965, 46, f]), html: veta('1. september je preto Dňom Ústavy a štátnym sviatkom.', 1060), zdroj: 'Zdroj: č. 460/1992 Zb., 241/1993 Z. z.' },
      ],
      kontrola: true,
      text: `Slovenská ústava je staršia než samostatné Slovensko.\n\n• 1. septembra 1992 ju schválila Slovenská národná rada.\n• 1. októbra 1992 bola vyhlásená v zbierke zákonov a nadobudla účinnosť.\n• Samostatná Slovenská republika vznikla 1. januára 1993.\n\nNiektoré články začali platiť až so vznikom samostatného štátu.\n\nPamätáte si september 1992?\n\nZdroj: Ústava Slovenskej republiky č. 460/1992 Zb., čl. 156; zákon č. 241/1993 Z. z. o štátnych sviatkoch`,
      tagy: `${TAGY} #ustava #historia`,
      popisy: ['Kniha ústavy na pódiu medzi dvoma vlajkami.', 'Dva kalendáre: 1. september 1992 a 1. október 1992.'],
    };
  },
  'poslanecky-prieskum': () => {
    const b = body('f3-pzk2'), z = 'Zdroj: zákon č. 350/1996 Z. z., § 63a';
    return {
      snimky: [
        { typ: 'g', obr: obr('f3-pzk1'), nadpis: 'Môže poslanec prísť<br>na úrad na kontrolu?', velkost: 74, html: veta('Áno, volá sa to poslanecký prieskum. Musí ho ním však poveriť parlament alebo výbor.', 1050), zdroj: z },
        { typ: 'g', obr: obr('f3-pzk2'), nadpis: 'Ako prebieha<br>poslanecký prieskum', velkost: 74, p: [['Poverenie', 'od Národnej rady<br>alebo výboru', '#ffd27a'], ['Podklady', 'úrad ich musí<br>poskytnúť', '#8fb4ff'], ['Zistenie', 'či sa dodržiava<br>zákon', '#7dffc0']].map(([n, t, f], i) => [STRED(`<b style="font-size:40px;color:${f}">${n}</b><br>${t}`), b[`d${i}`][0], b[`d${i}`][1] + 130, 32, '#fff']), html: veta('Zisťuje sa aj hospodárenie s verejnými peniazmi.', 1100), zdroj: z },
      ],
      kontrola: true,
      text: `Čo je poslanecký prieskum?\n\nPoslanec alebo skupina poslancov ním zisťuje, ako sa dodržiavajú zákony a ako sa hospodári s verejnými prostriedkami.\n\n• Poslanec naň nemôže ísť sám od seba. Poveriť ho musí Národná rada alebo jej výbor.\n• Kontrolovaní musia poskytnúť potrebné informácie, vysvetlenia a podklady.\n\nPočuli ste už o ňom?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 63a`,
      tagy: `${TAGY} #poslanci #vedeliste`,
      popisy: ['Dvaja poslanci s lupou pred budovou úradu.', 'Tri kroky: poverenie, podklady a zistenie.'],
    };
  },
  'kedy-veju-vlajky': () => {
    const b = body('f3-vej2'), z = 'Zdroj: zákon č. 63/1993 Z. z., § 8';
    return {
      snimky: [
        { typ: 'g', obr: obr('f3-vej1'), nadpis: 'Kedy sa vyvesujú<br>štátne vlajky?', velkost: 80, html: `<div class="tmd" style="height:300px"></div>${veta('Úrady nimi zdobia budovy najmä pri štátnych sviatkoch.', 1090)}`, zdroj: z },
        { typ: 'g', obr: obr('f3-vej2'), nadpis: 'Od večera predtým<br>do rána potom', velkost: 78, p: [['18.00', 'najneskôr,<br>deň vopred', b.a, '#d3b8ff'], ['8.00', 'najskôr,<br>deň po sviatku', b.b, '#ffd27a']].map(([n, t, [x], f]) => [STRED(`<b style="font-size:52px;color:${f}">${n}</b><br>${t}`), x, 1010, 34, '#fff']), html: veta('Obce môžu trvanie výzdoby primerane upraviť.', 1130), zdroj: 'Zdroj: zákon č. 63/1993 Z. z., § 9' },
      ],
      kontrola: true,
      text: `Kedy na úradoch vejú štátne vlajky?\n\nPri štátnych sviatkoch, a tiež keď na to vyzve ministerstvo vnútra alebo obec. Vlajkovú výzdobu treba:\n• vyvesiť najneskôr o 18.00 deň vopred,\n• zvesiť najskôr o 8.00 deň po sviatku.\n\nVlajkou označujú svoje sídla štátne orgány aj samospráva.\n\nVyvesujete vlajku aj doma?\n\nZdroj: zákon č. 63/1993 Z. z. o štátnych symboloch, § 8 a 9`,
      tagy: `${TAGY} #vlajka #symboly`,
      popisy: ['Radnica s tromi vlajkami a ľudia na námestí.', 'Hodiny o 18.00 večer a o 8.00 ráno, medzi nimi vlajka.'],
    };
  },
  'zakon-nariadenie-vyhlaska': () => {
    const b = body('f3-pra2'), z = 'Zdroj: Ústava SR, čl. 72, 120 a 123';
    return {
      snimky: [
        { typ: 'g', obr: obr('f3-pra1'), nadpis: 'Aký je rozdiel medzi<br>zákonom a vyhláškou?', velkost: 72, html: veta('Líšia sa tým, kto ich vydáva a čo smú upraviť.', 1090), zdroj: z },
        { typ: 'g', obr: obr('f3-pra2'), nadpis: 'Kto čo vydáva', velkost: 92, p: [['zákon', 'Národná rada', b.p2], ['nariadenie', 'vláda', b.p1], ['vyhláška', 'ministerstvo', b.p0]].map(([n, t, [x, y]]) => [STRED(`<b style="font-size:40px">${n}</b><br>${t}`), x, y, 32, '#fff']), html: veta('Nariadenie aj vyhláška sa musia opierať o zákon.', 1100), zdroj: z },
      ],
      kontrola: true,
      text: `Zákon, nariadenie, vyhláška. Kto ich vydáva?\n\n• Zákon schvaľuje Národná rada.\n• Nariadenie vydáva vláda, aby sa zákon dal vykonať.\n• Vyhlášku vydáva ministerstvo alebo iný ústredný úrad, a to len vtedy, keď ho na to zákon splnomocní.\n\nPravidlo je jednoduché: vyhláška ani nariadenie nemôžu ísť proti zákonu.\n\nPlietli ste si ich niekedy?\n\nZdroj: Ústava Slovenskej republiky, čl. 72, 120 a 123`,
      tagy: `${TAGY} #zakony #ustava`,
      popisy: ['Tri listiny rôznej veľkosti: zákon, nariadenie a vyhláška.', 'Tri stupne: zákon Národnej rady, nariadenie vlády a vyhláška ministerstva.'],
    };
  },
  'cenzura-sa-zakazuje': () => {
    const z = 'Zdroj: Ústava SR, čl. 26';
    return {
      snimky: [
        { typ: 'g', obr: obr('f3-cen1'), nadpis: 'Čo hovorí ústava<br>o cenzúre?', velkost: 84, html: veta('Stačia jej na to tri slová.', 1090), zdroj: z },
        { typ: 'g', obr: obr('f3-cen2'), nadpis: 'Jedna z najkratších<br>viet v ústave', velkost: 76, html: veta('Každý môže svoje názory vyjadriť slovom, písmom, tlačou, obrazom aj inak.', 1050), zdroj: z },
      ],
      kontrola: 'Cenzúra sa zakazuje.'.split(' ').length === 3,
      text: `„Cenzúra sa zakazuje.“\n\nTri slová, článok 26 ods. 3 slovenskej ústavy. Ten istý článok zaručuje:\n• slobodu prejavu a právo na informácie,\n• právo vyjadrovať názory slovom, písmom, tlačou, obrazom alebo iným spôsobom,\n• slobodne vyhľadávať, prijímať a rozširovať informácie.\n\nSloboda prejavu má aj hranice. Obmedziť ju možno len zákonom, napríklad na ochranu práv iných alebo bezpečnosti štátu.\n\nPoznali ste túto vetu?\n\nZdroj: Ústava Slovenskej republiky, čl. 26`,
      tagy: `${TAGY} #ustava #slobodaprejavu`,
      popisy: ['Tri mikrofóny s bublinami a vedľa odložené nožnice.', 'Tabuľa s vetou Cenzúra sa zakazuje.'],
    };
  },
  'navrh-na-webe': () => {
    const z = 'Zdroj: zákon č. 350/1996 Z. z., § 72';
    return {
      snimky: [
        { typ: 'g', obr: obr('f3-web1'), nadpis: 'Kde si prečítate zákon,<br>ktorý ešte neplatí?', velkost: 70, html: `<div class="tmd" style="height:300px"></div>${veta('Na webe Národnej rady. Návrh tam musí byť vopred.', 1090)}`, zdroj: z },
        { typ: 'g', obr: obr('f3-web2'), nadpis: 'Najmenej 15 dní<br>pred schôdzou', velkost: 80, html: `<div class="tmd" style="height:300px"></div>${veta('Kým lehota neuplynie, návrh sa nesmie zaradiť do programu.', 1090)}`, zdroj: z },
      ],
      kontrola: true,
      text: `Návrh zákona si môžete prečítať skôr, než sa o ňom začne rokovať.\n\nNa webe Národnej rady musí byť zverejnený najmenej 15 dní pred schôdzou, na ktorej bude jeho prvé čítanie. Kým táto lehota neuplynie, do programu sa zaradiť nemôže.\n\nVýnimkou je skrátené konanie, pri ktorom sa lehoty nepoužijú.\n\nČítali ste už niekedy celý návrh zákona?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 72 a 89`,
      tagy: `${TAGY} #zakony #vedeliste`,
      popisy: ['Ľudia pri veľkom notebooku, na ktorom je návrh zákona.', 'Pätnásť očíslovaných políčok vedie k budove parlamentu.'],
    };
  },
  'co-pripravuju-ministerstva': () => {
    const b = body('f3-mnu2'), z = 'Zdroj: Slov-Lex, stav k 29. 12. 2026', R = [['vyhlášok', 42, '#8fb4ff'], ['zákonov', 20, '#ff9d90'], ['nariadení', 9, '#ffd27a'], ['opatrení', 8, '#7fe9cf']];
    return {
      snimky: [
        { typ: 'g', obr: obr('f3-mnu1'), nadpis: 'Aké predpisy sa práve<br>pripravujú?', velkost: 76, html: velke('79', 'návrhov čakalo koncom decembra na dokončenie.', { v: 150, y: 1010, f: '#ffd27a' }), zdroj: z },
        { typ: 'g', obr: obr('f3-mnu2'), nadpis: 'Najviac je<br>vyhlášok', velkost: 88, p: R.map(([n, v, f], i) => [STRED(`<b style="font-size:54px;color:${f}">${v}</b><br>${n}`), b[`d${i}`][0], b[`d${i}`][1] + 90, 34, '#fff']), html: veta('Jeden zošit je jeden návrh.', 1100), zdroj: z },
      ],
      kontrola: R.reduce((a, x) => a + x[1], 0) === 79,
      text: `Čo sa práve pripravuje? Koncom decembra sme sledovali 79 návrhov, ktoré ešte neboli hotové:\n\n• 42 vyhlášok\n• 20 zákonov\n• 9 nariadení vlády\n• 8 opatrení\n\nNajviac návrhov, 21, malo na starosti ministerstvo zdravotníctva.\n\nNávrhy sú verejné a mnohé z nich môžete pripomienkovať aj vy.\n\nKtorú oblasť si sledujete?\n\nZdroj: Slov-Lex, stav k 29. 12. 2026, návrhy, ktoré sledujeme na našom webe`,
      tagy: `${TAGY} #zakony #slovlex`,
      popisy: ['Vyhláška, zákon a nariadenie pred budovou úradu.', 'Štyri stohy zošitov: 42 vyhlášok, 20 zákonov, 9 nariadení a 8 opatrení.'],
    };
  },
  'plat-poslanca': () => {
    const b1 = body('f3-pla1'), b2 = body('f3-pla2'), z = 'Zdroj: zákon č. 120/1993 Z. z., § 2';
    return {
      snimky: [
        { typ: 'g', obr: obr('f3-pla1'), nadpis: 'Ako sa počíta<br>plat poslanca?', velkost: 84, p: [0, 1, 2].map((i) => [STRED('<b>1 mzda</b>'), b1[`d${i}`][0], 985, 36, '#ffd27a']), html: veta('Je to trojnásobok priemernej mzdy za minulý rok.', 1090), zdroj: z },
        { typ: 'g', obr: obr('f3-pla2'), nadpis: 'Keď má štát veľký<br>schodok, plat klesne', velkost: 74, p: [['o 5 %', 'schodok<br>od 3 do 5 %', '#7fe9cf'], ['o 10 %', 'schodok<br>od 5 do 7 %', '#ffd27a'], ['o 15 %', 'schodok<br>7 % a viac', '#ff9d90']].map(([n, t, f], i) => [STRED(`<b style="font-size:46px;color:${f}">${n}</b><br>${t}`), b2[`d${i}`][0], 985, 32, '#fff']), html: veta('Schodok sa počíta z hrubého domáceho produktu.', 1110), zdroj: z },
      ],
      kontrola: true,
      text: `Plat poslanca neurčuje dohoda, ale vzorec v zákone.\n\nZáklad je trojnásobok priemernej mesačnej mzdy v hospodárstve za predchádzajúci rok. Znižuje sa podľa schodku verejných financií:\n• schodok od 3 do 5 % HDP: o 5 %\n• schodok od 5 do 7 % HDP: o 10 %\n• schodok 7 % HDP a viac: o 15 %\n\nVýsledok sa zaokrúhli nahor na celé euro. Okrem platu patria poslancovi aj náhrady, tie zákon rieši osobitne.\n\nPoznali ste tento vzorec?\n\nZdroj: zákon č. 120/1993 Z. z. o platových pomeroch niektorých ústavných činiteľov, § 2`,
      tagy: `${TAGY} #poslanci #plat`,
      popisy: ['Tri stohy mincí, každý je jedna priemerná mzda.', 'Tri stohy mincí znížené o 5, 10 a 15 percent podľa schodku.'],
    };
  },
  'mesiac-narodenia': () => {
    const b = body('f3-nar2'), z = 'Zdroj: nrsr.sk, k 15. 12. 2026', M = [13, 12, 15, 18, 16, 18, 20, 18, 17, 17, 10, 16];
    return {
      snimky: [
        { typ: 'g', obr: obr('f3-nar1'), nadpis: 'V ktorom mesiaci majú<br>poslanci narodeniny?', velkost: 72, html: veta('Pozreli sme sa na 190 ľudí, ktorí boli poslancami od októbra 2023.', 1090), zdroj: z },
        { typ: 'g', obr: obr('f3-nar2'), nadpis: 'Najčastejšie<br>v júli', velkost: 92, p: M.map((v, i) => [STRED(`<b style="font-size:32px;color:${i === 6 ? '#ffd27a' : '#fff'}">${v}</b><br>${i + 1}.`), b[`d${i}`][0], b[`d${i}`][1] + 105, 28, i === 6 ? '#ffd27a' : '#c9d6ee']), html: veta('Hore je počet poslancov, dole mesiac.', 1085), zdroj: z },
      ],
      kontrola: M.reduce((a, x) => a + x) === 190 && Math.max(...M) === M[6],
      text: `Kedy majú poslanci narodeniny? Najčastejšie v júli.\n\nOd októbra 2023 bolo v Národnej rade spolu 190 poslancov vrátane náhradníkov. V júli sa ich narodilo 20, najmenej, 10, v novembri.\n\nRozdiely medzi mesiacmi sú malé, je to teda skôr zaujímavosť než pravidlo.\n\nV ktorom mesiaci oslavujete vy?\n\nZdroj: nrsr.sk, profily poslancov, vlastný výpočet`,
      tagy: `${TAGY} #poslanci #cisla`,
      popisy: ['Trojposchodová torta so sviečkami a otáznikom.', `Dvanásť stĺpcov so sviečkami podľa mesiacov: ${M.join(', ')}.`],
    };
  },
  'laska-v-parlamente': () => {
    const b = body('f3-las2'), z = 'Zdroj: prepisy nrsr.sk k 15. 12. 2026';
    return {
      snimky: [
        { typ: 'g', obr: obr('f3-las1'), nadpis: 'Koľkokrát v parlamente<br>zaznela láska?', velkost: 72, html: veta('Spočítali sme všetky vystúpenia od októbra 2023.', 1090), zdroj: z },
        { typ: 'g', obr: obr('f3-las2'), nadpis: '227-krát láska,<br>766-krát nenávisť', velkost: 76, p: [['láska', 227, b.ld, '#ff8fa0'], ['nenávisť', 766, b.nd, '#aab6cc']].map(([n, v, [x], f]) => [STRED(`<b style="font-size:58px;color:${f}">${v}</b><br>${n}`), x, 985, 38, '#fff']), html: veta('Jedno srdce aj jedna kocka je desať vyslovení.', 1110), zdroj: z },
      ],
      kontrola: Math.round(227 / 10) === 23 && Math.round(766 / 10) === 77,
      text: `Na Valentína jedno číslo z parlamentu: slovo láska zaznelo od októbra 2023 presne 227-krát.\n\nSlovo nenávisť 766-krát, teda viac ako trikrát častejšie.\n\nSlová rátame vo všetkých tvaroch. Nehovorí to nič o tom, čo rečník myslel, len ako často ich vyslovil.\n\nKtoré slovo by ste v parlamente chceli počuť častejšie?\n\nZdroj: prepisy rozpravy na nrsr.sk k 15. 12. 2026, vlastný výpočet`,
      tagy: `${TAGY} #valentin #slova`,
      popisy: ['Rečník, nad ktorým sa vznáša veľké srdce.', 'Dvadsaťtri sŕdc a sedemdesiatsedem kociek, jedna značka je desať vyslovení.'],
    };
  },
  // 15. až 28. 2. 2027, scény f4.py
  'kto-o-com-rozhoduje': () => {
    const b1 = body('f4-obv1'), b2 = body('f4-obv2'), z = 'Zdroj: zákony č. 369/1990 Zb.<br>a 302/2001 Z. z., Ústava SR';
    return {
      snimky: [
        { typ: 'g', obr: obr('f4-obv1'), nadpis: 'Kto rozhoduje o ceste,<br>škole a dani?', velkost: 76, p: ['Obec', 'Kraj', 'Parlament'].map((t, i) => [STRED(`<b>${t}</b>`), b1[`d${i}`][0], 1022, 40, ['#7fe9cf', '#a9c4ff', '#ffd27a'][i]]), html: veta('Každý z nich má na starosti niečo iné.', 1112), zdroj: z },
        { typ: 'g', obr: obr('f4-obv2'), nadpis: 'Komu teda<br>napísať?', velkost: 92, p: [['Obec', 'odpad, osvetlenie,<br>miestne cesty', '#7fe9cf'], ['Kraj', 'stredné školy,<br>sociálne služby', '#a9c4ff'], ['Parlament', 'zákony a štátny<br>rozpočet', '#ffd27a']].map(([n, t, f], i) => [STRED(`<b style="font-size:42px;color:${f}">${n}</b><br>${t}`), b2[`d${i}`][0], 1022, 31, '#fff']), html: veta('Každú úroveň volíme v iných voľbách.', 1145), zdroj: z },
      ],
      kontrola: true,
      text: `Nesvieti lampa, zmenil sa zákon alebo riešite strednú školu? Každú vec má na starosti niekto iný.\n\n• Obec: miestne cesty, verejné osvetlenie, odpad, zeleň a miestne dane\n• Kraj: podmienky pre stredné školy, sociálne služby, kultúra a cestovný ruch\n• Parlament: zákony a štátny rozpočet\n\nPoslanci Národnej rady teda o lampe na vašej ulici nerozhodujú, tá patrí obci.\n\nKomu ste naposledy písali vy?\n\nZdroj: zákon č. 369/1990 Zb. o obecnom zriadení, § 4, zákon č. 302/2001 Z. z. o samosprávnych krajoch, § 4, Ústava SR, čl. 86`,
      tagy: `${TAGY} #obec #kraj`,
      popisy: ['Obecný úrad, krajský úrad a parlament na troch rôzne vysokých podstavcoch.', 'Pouličná lampa s košom, škola so žiakmi a zákon s mincami.'],
    };
  },
  'co-je-novela': () => {
    const b = body('f4-nov2'), z = 'Zdroj: zákon č. 400/2015 Z. z., § 6';
    return {
      snimky: [
        { typ: 'g', obr: obr('f4-nov1'), nadpis: 'Čo je novela<br>zákona?', velkost: 100, html: veta('Zákon, ktorý mení iný zákon. Ako záplata na kabáte.', 1085), zdroj: z },
        { typ: 'g', obr: obr('f4-nov2'), nadpis: 'Zákon ostáva,<br>mení sa jeho časť', velkost: 84, p: [['pred novelou', b.d0, '#a9c4ff'], ['po novele', b.d1, '#7fe9cf']].map(([t, [x], f]) => [STRED(`<b>${t}</b>`), x, 1022, 40, f]), html: veta('Novela niečo škrtne, doplní alebo prepíše.', 1112), zdroj: z },
      ],
      kontrola: true,
      text: `V správach často počujete, že parlament schválil novelu. Čo to znamená?\n\nNovela je zákon, ktorý mení alebo dopĺňa iný, už platný zákon. Pôvodný zákon ostáva, zmení sa len to, čo novela vymenuje. Spoznáte ju podľa názvu, začína sa slovami „ktorým sa mení a dopĺňa zákon“.\n\nJe to podobné ako záplata na kabáte: nový kus látky, ale ten istý kabát.\n\nPočuli ste už niekedy vysvetlenie tohto slova?\n\nZdroj: zákon č. 400/2015 Z. z. o tvorbe právnych predpisov, § 6`,
      tagy: `${TAGY} #zakony #vedeliste`,
      popisy: ['Zákon s dvoma farebnými záplatami a ihlou s niťou.', 'Dva dokumenty: vľavo prečiarknuté riadky, vpravo nové zelené riadky.'],
    };
  },
  'pokuta-za-rusenie': () => {
    const b = body('f4-rus2'), z = 'Zdroj: zákon č. 350/1996 Z. z.,<br>§ 32 a 139';
    return {
      snimky: [
        { typ: 'g', obr: obr('f4-rus1'), nadpis: 'Čo hrozí poslancovi,<br>ktorý ruší schôdzu?', velkost: 78, html: veta('Najprv výzva, potom vykázanie zo sály. A môže prísť aj pokuta.', 1085), zdroj: z },
        { typ: 'g', obr: obr('f4-rus2'), nadpis: 'Pokuta až<br>2 000 eur', velkost: 100, p: [['až 2 000 €', 'prvýkrát', b.d0, '#ffd27a'], ['až 4 000 €', 'znova do roka', b.d1, '#ff9d90']].map(([n, t, [x], f]) => [STRED(`<b style="font-size:50px;color:${f}">${n}</b><br>${t}`), x, 1022, 36, '#fff']), html: veta('Jedna bankovka v kope je sto eur.', 1140), zdroj: z },
      ],
      kontrola: true,
      text: `Čo sa stane, keď poslanec ruší schôdzu Národnej rady?\n\nPredsedajúci ho najprv vyzve, aby prestal. Keď to nepomôže, môže ho vykázať zo sály do konca dňa. Hlasovať o zákonoch však vykázaný poslanec môže ďalej.\n\nMandátový a imunitný výbor môže navrhnúť aj pokutu až do 2 000 eur. Keď poslanec poriadok naruší znova do jedného roka, môže byť dvojnásobná.\n\nPripadá vám taká pokuta vysoká, alebo nízka?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 32 a § 139 ods. 5`,
      tagy: `${TAGY} #poslanci #vedeliste`,
      popisy: ['Poslanec s megafónom a predsedajúci so zvončekom.', 'Dve kopy bankoviek, druhá je dvakrát vyššia.'],
    };
  },
  'zmluva-na-webe': () => {
    const b = body('f4-zml2'), z = 'Zdroj: Občiansky zákonník, § 47a,<br>zákon č. 211/2000 Z. z., § 5a';
    return {
      snimky: [
        { typ: 'g', obr: obr('f4-zml1'), nadpis: 'Zmluva štátu začne platiť<br>až zverejnením?', velkost: 68, html: veta('Účinná je až deň po tom, čo ju zverejnia na webe.', 1085), zdroj: z },
        { typ: 'g', obr: obr('f4-zml2'), nadpis: 'Bez zverejnenia<br>sa nedá použiť', velkost: 82, p: [['Podpis', 'ešte neúčinná', '#a9c4ff'], ['Zverejnenie', 'na webe', '#ffd27a'], ['Deň potom', 'účinná', '#7fe9cf']].map(([n, t, f], i) => [STRED(`<b style="font-size:42px;color:${f}">${n}</b><br>${t}`), b[`d${i}`][0], 1022, 34, '#fff']), html: veta('Do troch mesiacov, inak akoby nevznikla.', 1135), zdroj: z },
      ],
      kontrola: true,
      text: `Keď zmluvu podpíše ministerstvo či iný úrad, podpis väčšinou nestačí.\n\nAk zákon žiada jej zverejnenie, je účinná až deň po tom, čo sa objaví na webe. Dovtedy sa podľa nej nedá plniť. A keď ju nezverejnia do troch mesiacov, platí, že uzavretá nebola.\n\nZmluvy ministerstiev a ďalších ústredných úradov nájdete v Centrálnom registri zmlúv, ktorý je verejný. Výnimky sú len pri mimoriadnych udalostiach a v prípadoch, ktoré určuje zákon.\n\nHľadali ste už v ňom niekedy?\n\nZdroj: zákon č. 40/1964 Zb., § 47a, zákon č. 211/2000 Z. z., § 5a`,
      tagy: `${TAGY} #zmluvy #vedeliste`,
      popisy: ['Zmluva zamknutá zlatým zámkom, vedľa obrazovka so zverejnenou zmluvou.', 'Tri kalendárne listy: podpis, zverejnenie na webe a deň potom.'],
    };
  },
  'volebny-okrsok': () => {
    const z = 'Zdroj: zákon č. 180/2014 Z. z., § 8';
    return {
      snimky: [
        { typ: 'g', obr: obr('f4-okr1'), nadpis: 'Čo je volebný<br>okrsok?', velkost: 100, html: veta('Časť obce, ktorej obyvatelia volia v jednej miestnosti.', 1085), zdroj: z },
        { typ: 'g', obr: obr('f4-okr2'), nadpis: 'Koľko ľudí<br>k nemu patrí?', velkost: 96, html: velke('1 000', 'voličov má mať spravidla jeden okrsok. Presne toľko postáv je aj na obrázku.', { v: 170, y: 975, f: '#ffd27a' }), zdroj: z },
      ],
      kontrola: true,
      text: `Prečo volíte vždy v tej istej miestnosti? Lebo patríte do volebného okrsku.\n\nJe to časť obce, ktorej obyvatelia volia spolu. Okrsky utvára starosta alebo primátor a jeden má mať spravidla tisíc voličov. Malá obec má často len jeden, veľké mesto ich má desiatky.\n\nKde budete voliť, zverejní obec na úradnej tabuli aj na svojom webe.\n\nViete, kde je vaša volebná miestnosť?\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 8`,
      tagy: `${TAGY} #volby #volebnyokrsok`,
      popisy: ['Mesto rozdelené na šesť farebných častí, v každej je volebná schránka.', 'Tisíc postáv okolo jednej volebnej schránky.'],
    };
  },
  'zeny-v-parlamente': () => {
    const b = body('f4-zen2'), z = 'Zdroj: nrsr.sk, k 15. 12. 2026';
    return {
      snimky: [
        { typ: 'g', obr: obr('f4-zen1'), nadpis: 'Koľko žien sedí<br>v parlamente?', velkost: 88, html: veta('Zlatou farbou sú ženy, modrou muži.', 1085), zdroj: z },
        { typ: 'g', obr: obr('f4-zen2'), nadpis: 'Menej ako<br>každé štvrté miesto', velkost: 80, p: [['34', 'žien', b.z, '#ffd27a'], ['115', 'mužov', b.m, '#a9c4ff']].map(([n, t, [x], f]) => [STRED(`<b style="font-size:62px;color:${f}">${n}</b><br>${t}`), x, 1000, 38, '#fff']), html: veta('Každá postava je jeden človek v sále.', 1140), zdroj: z },
      ],
      kontrola: 34 + 115 === 149 && 34 / 149 < 0.25,
      text: `Koľko žien je dnes medzi poslancami Národnej rady?\n\nK 15. decembru 2026 ich bolo 34 zo 149 poslancov, ktorí mali v ten deň mandát. To je 23 percent, teda menej ako každé štvrté miesto. Mužov bolo 115.\n\nPočet sa počas volebného obdobia mení, lebo za poslancov, ktorí odídu, nastupujú náhradníci.\n\nČakali by ste viac alebo menej?\n\nZdroj: nrsr.sk, zoznam poslancov pri poslednom hlasovaní 15. 12. 2026, vlastný výpočet`,
      tagy: `${TAGY} #poslanci #cisla`,
      popisy: ['Rokovacia sála: 34 zlatých a 115 modrých postáv.', 'Dva zástupy postáv: 34 žien a 115 mužov.'],
    };
  },
  'statny-jazyk': () => {
    const z = 'Zdroj: Ústava SR, čl. 6,<br>zákon č. 270/1995 Z. z.';
    return {
      snimky: [
        { typ: 'g', obr: obr('f4-jaz1'), nadpis: 'Ktorý jazyk<br>určila ústava?', velkost: 94, html: veta('Štátnym jazykom je slovenčina, hovorí to jej šiesty článok.', 1085), zdroj: z },
        { typ: 'g', obr: obr('f4-jaz2'), nadpis: 'Úrady ho musia<br>používať', velkost: 90, html: veta('Kedy možno na úrade použiť aj jazyk menšiny, určuje zákon.', 1085), zdroj: z },
      ],
      kontrola: true,
      text: `Dnes je Medzinárodný deň materinského jazyka. Čo o jazyku hovorí naša ústava?\n\nV šiestom článku stojí, že na území Slovenskej republiky je štátnym jazykom slovenský jazyk. Štátne orgány aj samospráva ho podľa zákona musia používať v úradnom styku.\n\nPoužívanie iných jazykov v úradnom styku ustanovuje osobitný zákon, napríklad pri jazykoch národnostných menšín.\n\nKtoré slovenské slovo máte najradšej?\n\nZdroj: Ústava Slovenskej republiky, čl. 6, zákon č. 270/1995 Z. z. o štátnom jazyku, § 1 a 3`,
      tagy: `${TAGY} #ustava #slovencina`,
      popisy: ['Ústava medzi kockami s písmenami Ľ, Š, Č, Ť, Ž, Ý, Á a Ô.', 'Ľudia pred úradom, v bublinách je Dobrý deň a Ďakujem.'],
    };
  },
  'euro-za-hlas': () => {
    const b = body('f4-hla2'), z = 'Zdroj: zákon č. 85/2005 Z. z., § 26,<br>Štatistický úrad SR';
    return {
      snimky: [
        { typ: 'g', obr: obr('f4-hla1'), nadpis: 'Koľko dostane strana<br>za váš hlas?', velkost: 80, html: velke('13,04 €', 'vychádzalo za jeden hlas vo voľbách v roku 2023.', { v: 150, y: 985, f: '#ffd27a' }), zdroj: z },
        { typ: 'g', obr: obr('f4-hla2'), nadpis: 'Musí však získať<br>viac ako 3 percentá', velkost: 80, p: [[STRED('<b>3 %</b>'), 1000, b.h[1] - 34, 40, '#ff9d90'], ...['nič', 'príspevok', 'príspevok'].map((t, i) => [STRED(`<b>${t}</b>`), b[`d${i}`][0], 1022, 38, i ? '#ffd27a' : '#c9d6ee'])], html: veta('Za každý hlas je 1 % priemernej mzdy.', 1112), zdroj: z },
      ],
      kontrola: Math.abs(1304 * 0.01 - 13.04) < 1e-9,
      text: `Viete, že každý hlas vo voľbách do parlamentu má aj hodnotu v eurách?\n\nStrana, ktorá získa viac ako 3 percentá platných hlasov, dostane zo štátneho rozpočtu príspevok za každý z nich. Je to jedno percento priemernej mesačnej mzdy za rok pred voľbami.\n\nPríklad: v roku 2022 bola priemerná mzda 1 304 eur, vo voľbách 2023 teda na jeden hlas vychádzalo 13,04 eura.\n\nStrana pod 3 percentami nedostane nič. Vedeli ste o tom?\n\nZdroj: zákon č. 85/2005 Z. z. o politických stranách, § 26, Štatistický úrad SR (mzda za rok 2022)`,
      tagy: `${TAGY} #volby #financovanie`,
      popisy: ['Obálka nad volebnou schránkou, šípka vedie k veľkej minci eura.', 'Tri stĺpce s obálkami a červená čiara troch percent, mince majú len tie nad ňou.'],
    };
  },
  'ucty-stran': () => {
    const b = body('f4-uct2'), z = 'Zdroj: zákon č. 85/2005 Z. z., § 30';
    return {
      snimky: [
        { typ: 'g', obr: obr('f4-uct1'), nadpis: 'Účty politických strán<br>si môžete pozrieť', velkost: 76, html: veta('Každý rok musia zverejniť, koľko dostali a z čoho žijú.', 1085), zdroj: z },
        { typ: 'g', obr: obr('f4-uct2'), nadpis: 'Dva dátumy,<br>ktoré platia každý rok', velkost: 76, p: [['odovzdať správu', b.a, '#7fe9cf'], ['zverejniť správu', b.b, '#ffd27a']].map(([t, [x], f]) => [STRED(`<b>${t}</b>`), x, 1022, 38, f]), html: veta('Na webe potom ostane desať rokov.', 1112), zdroj: z },
      ],
      kontrola: true,
      text: `Z čoho žijú politické strany? Odpoveď musia zverejniť každý rok.\n\nVýročnú správu odovzdajú najneskôr 30. apríla. Štátna komisia ju zverejní najneskôr 31. júla a na webe ostane desať rokov.\n\nNájdete v nej príjmy, dary, pôžičky aj počet členov strany.\n\nPozreli ste si už niekedy takú správu?\n\nZdroj: zákon č. 85/2005 Z. z. o politických stranách a politických hnutiach, § 30`,
      tagy: `${TAGY} #politickestrany #financovanie`,
      popisy: ['Otvorená účtovná kniha s príjmami a výdavkami, nad ňou lupa.', 'Dva kalendárne listy: 30. apríl a 31. júl.'],
    };
  },
  'uplne-znenie': () => {
    const z = 'Zdroj: zákon č. 400/2015 Z. z.,<br>§ 7 a 14';
    return {
      snimky: [
        { typ: 'g', obr: obr('f4-knz1'), nadpis: 'Ako čítať zákon, ktorý<br>desaťkrát zmenili?', velkost: 72, html: veta('Hľadajte konsolidované znenie. Všetky zmeny sú v ňom už zapracované.', 1085), zdroj: z },
        { typ: 'g', obr: obr('f4-knz2'), nadpis: 'Vyberiete si deň<br>a vidíte, čo platilo', velkost: 78, html: veta('Znenia zákonov po dňoch ukazuje štátny portál Slov-Lex. Je zadarmo.', 1085), zdroj: z },
      ],
      kontrola: true,
      text: `Zákon sa časom mení a každá zmena vyjde zvlášť. Kto by si ich mal skladať dokopy?\n\nNemusíte. Na portáli Slov-Lex nájdete konsolidované znenie, teda text, do ktorého sú všetky novely už zapracované. Pripravuje ho ministerstvo spravodlivosti a dá sa pozrieť k rôznym dňom, takže vidíte aj to, čo platilo kedysi.\n\nKeď čítate zákon, vždy si pozrite, ku ktorému dňu je jeho znenie.\n\nKtorý zákon ste naposledy hľadali?\n\nZdroj: zákon č. 400/2015 Z. z. o tvorbe právnych predpisov, § 7 a 14`,
      tagy: `${TAGY} #zakony #slovlex`,
      popisy: ['Zákon a tri novely sa spájajú do jedného úplného znenia.', 'Obrazovka s časovou osou a tromi zneniami zákona.'],
    };
  },
  'kto-plati-bilbord': () => {
    const z = 'Zdroj: zákon č. 181/2014 Z. z., § 15';
    return {
      snimky: [
        { typ: 'g', obr: obr('f4-bil1'), nadpis: 'Kto zaplatil<br>volebný bilbord?', velkost: 92, html: veta('Musí to byť napísané priamo na ňom.', 1085), zdroj: z },
        { typ: 'g', obr: obr('f4-bil2'), nadpis: 'Hľadajte<br>malé písmená', velkost: 96, html: veta('Pri firme či strane názov, sídlo a IČO, pri človeku meno a obec.', 1085), zdroj: z },
      ],
      kontrola: true,
      text: `Volebný plagát, bilbord aj platená inzercia musia prezradiť, kto si ich objednal a kto ich dodal.\n\nPri firme, strane či inej organizácii tam má byť názov, sídlo a IČO. Pri človeku meno, priezvisko a obec, v ktorej má trvalý pobyt. Zákon to žiada pri každom spôsobe volebnej kampane, len pri drobnostiach, ako sú perá a odznaky, stačí objednávateľ.\n\nVšimli ste si niekedy tento údaj?\n\nZdroj: zákon č. 181/2014 Z. z. o volebnej kampani, § 15`,
      tagy: `${TAGY} #volby #kampan`,
      popisy: ['Bilbord pri ceste, malé písmená dole sú zakrúžkované.', 'Štítok s údajmi o objednávateľovi a dodávateľovi pod lupou.'],
    };
  },
  'pomoc-za-plentou': () => {
    const b = body('f4-ple2'), z = 'Zdroj: zákon č. 180/2014 Z. z.,<br>§ 24 ods. 6';
    return {
      snimky: [
        { typ: 'g', obr: obr('f4-ple1'), nadpis: 'Smie vám niekto<br>pomôcť za plentou?', velkost: 82, html: veta('Áno, keď si lístok nemôžete upraviť sami.', 1085), zdroj: z },
        { typ: 'g', obr: obr('f4-ple2'), nadpis: 'Kedy si môžete<br>vziať pomocníka', velkost: 86, p: ['nemôžem<br>čítať', 'nemôžem<br>písať', 'zdravotné<br>postihnutie'].map((t, i) => [STRED(`<b>${t}</b>`), b[`d${i}`][0], 1022, 37, ['#a9c4ff', '#ffd27a', '#7fe9cf'][i]]), html: veta('Nesmie to byť člen volebnej komisie.', 1140), zdroj: z },
      ],
      kontrola: true,
      text: `Za plentu chodí volič sám. Zákon však pozná výnimku.\n\nKto si hlasovací lístok nemôže upraviť sám pre zdravotné postihnutie alebo preto, že nemôže čítať či písať, smie si vziať so sebou iného človeka. Stačí to pred hlasovaním povedať komisii.\n\nPomocník upraví lístok podľa pokynov voliča. Nesmie ním byť člen okrskovej volebnej komisie a obaja dostanú vopred poučenie.\n\nPoznáte niekoho, komu táto informácia pomôže? Pošlite mu ju.\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 24 ods. 6`,
      tagy: `${TAGY} #volby #pomoc`,
      popisy: ['Dvaja ľudia spolu za plentou, vedľa je volebná schránka.', 'Kniha s okuliarmi, list s perom a invalidný vozík.'],
    };
  },
  'pozorovatelia-volieb': () => {
    const z = 'Zdroj: zákon č. 180/2014 Z. z., § 27';
    return {
      snimky: [
        { typ: 'g', obr: obr('f4-poz1'), nadpis: 'Kto môže<br>pozorovať voľby?', velkost: 94, html: veta('Aj vy. Stačí o to prejaviť záujem.', 1085), zdroj: z },
        { typ: 'g', obr: obr('f4-poz2'), nadpis: 'Môžete ostať<br>aj pri sčítaní', velkost: 94, html: veta('Vykázať vás smú, len keď rušíte priebeh alebo v miestnosti nie je dosť miesta.', 1085), zdroj: z },
      ],
      kontrola: true,
      text: `Voľby sa dajú pozorovať naživo, a nemusíte na to byť v komisii.\n\nVo volebnej miestnosti smú byť pozorovatelia medzinárodných organizácií a aj iní ľudia, ktorí prejavili záujem sledovať priebeh volieb a sčítanie hlasov.\n\nKomisia ich môže vykázať len vtedy, keď ohrozujú priebeh hlasovania či sčítania, alebo keď je v miestnosti málo miesta.\n\nZaujímalo by vás pozrieť si, ako sa hlasy počítajú?\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 27`,
      tagy: `${TAGY} #volby #vedeliste`,
      popisy: ['Pozorovateľ s ďalekohľadom vo volebnej miestnosti.', 'Komisia sčítava obálky, za šnúrou sa pozerajú ľudia.'],
    };
  },
  'zoznam-volicov': () => {
    const b = body('f4-zoz2'), z = 'Zdroj: zákon č. 180/2014 Z. z.,<br>§ 9 a 10';
    return {
      snimky: [
        { typ: 'g', obr: obr('f4-zoz1'), nadpis: 'Ste v zozname<br>voličov?', velkost: 100, html: veta('Môžete si to overiť aj mimo volieb, na obecnom úrade.', 1085), zdroj: z },
        { typ: 'g', obr: obr('f4-zoz2'), nadpis: 'Našli ste chybu?<br>Obec ju musí riešiť', velkost: 80, p: [[STRED('<b>odpoveď obce</b>'), b.d[0], 1002, 38, '#7fe9cf']], html: veta('Žiadosti vyhovie, alebo do troch dní napíše, prečo nemôže.', 1085), zdroj: z },
      ],
      kontrola: true,
      text: `Zoznam voličov vedie obec, v ktorej máte trvalý pobyt. V Bratislave a Košiciach mestská časť.\n\nV úradných hodinách si môžete overiť, či v ňom ste a či sú vaše údaje správne. Keď nájdete chybu, požiadajte o opravu. Obec vám vyhovie, alebo do troch dní písomne oznámi, prečo nemôže.\n\nOplatí sa to najmä po sťahovaní alebo po zmene priezviska.\n\nOverovali ste si to už niekedy?\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 9 a 10`,
      tagy: `${TAGY} #volby #obec`,
      popisy: ['Zoznam voličov s lupou nad jedným riadkom.', 'Okienko obecného úradu a kalendárny list s nápisom do 3 dní.'],
    };
  },
  ...MAREC,
};
