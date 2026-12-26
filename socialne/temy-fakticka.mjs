// Témy príspevkov Faktická poznámka. Čísla sa počítajú z dát webu, definície sú rovnaké ako na faktickapoznamka.sk.
// Pravidlá nestrannosti: žiadne mená poslancov, strán ani klubov, žiadne hodnotenie, vždy zdroj a obdobie.
// Nepoužívať dĺžku vystúpení: v údajoch nrsr.sk sú pri niektorých zjavné chyby (faktická poznámka „8 hodín“).
const cis = (v, d = 0) => v.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });
const TAGY = '#slovensko #parlament #narodnarada';
const OBD = 'od októbra 2023';

import { obr, body } from './grafika.mjs';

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
    return {
      snimky: [
        { typ: 'aObal', nadpis: 'Koľko rokov majú poslanci?', karty: [['Priemerný vek', `${D.poslancov} poslancov`, `${cis(D.priemerVek)} r.`], ['Najstarší poslanec', 'potiahnite ďalej'], ['Najmladší poslanec', 'potiahnite ďalej']], zdroj: z },
        { typ: 'aRebricek', bezPoradia: true, nadpis: 'Poslanci podľa veku', riadky: sk.map(([a, n]) => [a, `${cis((100 * n) / v.length)} % poslancov`, String(n)]), zdroj: z },
        { typ: 'aZaver', nadpis: 'Najmladší a najstarší', karty: [[`${v[0]} r.`, 'najmladší poslanec'], [`${v.at(-1)} r.`, 'najstarší poslanec']], zdroj: z },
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
        { typ: 'aObal', nadpis: 'Na čom sa parlament zhodol?', karty: [['Aspoň 120 hlasov za', `z ${n} schválených zákonov`, cis(a)], ['150 poslancov', 'plný počet'], ['Schválené zákony', OBD]], zdroj: z },
        { typ: 'aRebricek', bezPoradia: true, nadpis: 'Medzi zákonmi s najväčšou podporou', riadky: t.map(([nazov, x]) => [nazov, `tlač ${x.tlac}, ${x.den.split('-').reverse().map(Number).join('. ')}`, String(x.za)]), zdroj: 'nrsr.sk, počet hlasov za návrh ako celok' },
        { typ: 'aZaver', nadpis: `Schválené zákony ${OBD}`, karty: [[cis(n), 'schválených zákonov'], [`${Math.round((100 * a) / n)} %`, 'malo aspoň 120 hlasov za']], zdroj: `Zdroj: nrsr.sk, stav ${D.stav}` },
      ],
      kontrola: t.every(([, x]) => x && x.za >= 144),
      text: `Na čom sa parlament zhodne?\n\n${OBD[0].toUpperCase() + OBD.slice(1)} schválila Národná rada ${n} zákonov. Pri ${a} z nich hlasovalo za aspoň 120 zo 150 poslancov.\n\nMedzi zákonmi s najväčšou podporou sú:\n${t.map(([nazov, x]) => `• ${nazov.toLowerCase()} (tlač ${x.tlac}): ${x.za} hlasov za`).join('\n')}\n\nAko sa hlasovalo o ktoromkoľvek zákone, nájdete na webe.\n\nZdroj: nrsr.sk, záverečné hlasovania 25. 10. 2023 – ${D.stav}`,
      tagy: `${TAGY} #zakony`,
      popisy: [`Aspoň 120 hlasov za malo ${a} z ${n} schválených zákonov.`, `Zákony s najväčšou podporou: ${t.map(([nazov, x]) => `${nazov} ${x.za}`).join(', ')}.`, `Schválených zákonov je ${n}.`],
    };
  },
  'cesta-zakona': (D) => {
    const z = 'Zdroj: zákon č. 350/1996, Ústava SR';
    return {
      snimky: [
        { typ: 'aObal', nadpis: 'Ako sa z návrhu stane zákon?', karty: [['Prvé čítanie', 'má návrh pokračovať?', '1.'], ['Druhé čítanie', 'výbory a zmeny'], ['Tretie čítanie', 'hlasovanie o celku']], zdroj: z },
        { typ: 'aRebricek', nadpis: 'Päť krokov', riadky: [['Prvé čítanie', 'pustiť návrh ďalej, alebo nie', ''], ['Výbory', 'posúdia návrh a navrhnú zmeny', ''], ['Druhé čítanie', 'hlasuje sa o zmenách', ''], ['Tretie čítanie', 'hlasuje sa o celom zákone', ''], ['Prezident a Zbierka zákonov', 'podpis a vyhlásenie', '']], zdroj: z },
        { typ: 'aZaver', nadpis: 'Koľko ich došlo do konca?', karty: [[cis(D.zakony.length), `schválených ${OBD}`], [cis(D.hlasovani), 'hlasovaní dokopy']], zdroj: `Zdroj: nrsr.sk, stav ${D.stav}` },
      ],
      text: `Ako sa z návrhu stane zákon?\n\n1. Prvé čítanie: poslanci rozhodnú, či sa návrhom budú ďalej zaoberať.\n2. Výbory návrh posúdia a môžu navrhnúť zmeny.\n3. Druhé čítanie: podrobná rozprava a hlasovanie o zmenách.\n4. Tretie čítanie: opravy chýb a hlasovanie o zákone ako o celku.\n5. Prezident zákon podpíše alebo vráti parlamentu. Platný je po vyhlásení v Zbierke zákonov.\n\n${OBD[0].toUpperCase() + OBD.slice(1)} takto parlament schválil ${D.zakony.length} zákonov.\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, Ústava SR, nrsr.sk k ${D.stav}`,
      tagy: `${TAGY} #zakony #vzdelavanie`,
      popisy: ['Návrh zákona prechádza tromi čítaniami.', 'Kroky: prvé čítanie, výbory, druhé čítanie, tretie čítanie, prezident a Zbierka zákonov.', `Od októbra 2023 bolo schválených ${D.zakony.length} zákonov.`],
    };
  },
  'rok-v-parlamente': (D) => {
    const r = D.rok, z = `Zdroj: nrsr.sk, stav ${D.stav}`;
    return {
      snimky: [
        { typ: 'cObal', nadpis: `Koľkokrát hlasoval parlament v roku ${r.rok}?`, cislo: cis(r.hlasovani), velkost: 290, otazka: `Hlasovalo sa počas ${r.dni} dní.`, zdroj: z },
        { typ: 'aZaver', nadpis: `Rok ${r.rok} v Národnej rade`, karty: [[cis(r.zakonov), 'schválených zákonov'], [cis(r.dni), 'dní, keď sa hlasovalo']], zdroj: z },
        { typ: 'cZaver', nadpis: 'V priemere za jeden hlasovací deň', cislo: cis(Math.round(r.hlasovani / r.dni)), velkost: 400, text: 'hlasovaní. Ako dopadlo každé z nich, nájdete na webe.', zdroj: z },
      ],
      kontrola: r.rok === '2026' && r.zakonov > 50,
      text: `Rok ${r.rok} v Národnej rade v číslach:\n\n• ${cis(r.hlasovani)} hlasovaní\n• ${r.dni} dní, keď sa hlasovalo\n• ${r.zakonov} schválených zákonov\n\nNa jeden hlasovací deň pripadá v priemere ${Math.round(r.hlasovani / r.dni)} hlasovaní.\n\nZdroj: nrsr.sk, stav ${D.stav}, bez prezentácií. Schválený zákon znamená záverečné hlasovanie, v ktorom návrh prešiel.`,
      tagy: `${TAGY} #rok2026`,
      popisy: [`V roku ${r.rok} bolo ${cis(r.hlasovani)} hlasovaní.`, `Schválených zákonov bolo ${r.zakonov}, hlasovalo sa ${r.dni} dní.`, `Na hlasovací deň pripadá v priemere ${Math.round(r.hlasovani / r.dni)} hlasovaní.`],
    };
  },
};
