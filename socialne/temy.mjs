// Témy príspevkov: z dát obcí vyrobia tri obrázky a texty. Všetky čísla sa počítajú z dát, nič sa nepíše ručne.
// Pravidlá: vždy uviesť zdroj s rokom a hranicu veľkosti obce; nerobiť rebríčky, ktoré obce zosmiešňujú alebo stigmatizujú.
const cis = (v, d = 0) => v.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });
const zn = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + cis(Math.abs(v), 1) + ' %';
const top = (D, k, { min = 0, smer = 1, n = 5 } = {}) => D.obce.filter((o) => o[k] != null && o.obyv >= min)
  .sort((a, b) => smer * (b[k] - a[k]) || a.n.localeCompare(b.n, 'sk')).slice(0, n);
const okr = (o) => (o.okr === o.n ? o.kraj : `okres ${o.okr}`);
const zoznam = (t, f) => t.map((o, i) => `${i + 1}. ${o.n}: ${f(o)}`).join('\n');
const TAGY = '#slovensko #mestovcislach';

export const TEMY = {
  // Na pripnutie: platí dlhodobo, preto bez čísel, ktoré rýchlo starnú. Zdroje podľa src/lib/synchronizacia.ts.
  'kto-sme': (D) => ({
    snimky: [
      { typ: 'cObal', nadpis: 'Kto sme<br>a odkiaľ máme čísla', cislo: cis(D.obce.length), velkost: 330, otazka: 'miest a obcí Slovenska na jednom webe. Aj tá tvoja.', zdroj: `Zdroj: ŠÚ SR, ${D.rokObyv}` },
      { typ: 'aRebricek', bezPoradia: true, nadpis: 'Odkiaľ sú naše čísla', riadky: [['Štatistický úrad SR', 'obyvatelia, voľby, odpad, sčítanie', ''], ['Účtovné závierky obcí', 'hospodárenie a dlh', ''], ['Centrálny register zmlúv', 'na čo obce míňajú peniaze', ''], ['Úrady práce a ministerstvá', 'nezamestnanosť, školy, služby', ''], ['SHMÚ, ŽSR, OpenStreetMap', 'ovzdušie, vlaky, cyklotrasy', '']], zdroj: 'Celý zoznam: stránka O dátach' },
      { typ: 'cOnas', nadpis: 'Ako pracujeme', riadky: [['Pri čísle je vždy zdroj', 'Na webe aj v každom príspevku.'], ['Našiel si chybu?', 'Napíš na info@mestovcislach.sk, preveríme ju.'], ['Kto web prevádzkuje', 'IT Future s. r. o., Bratislava. Nie sme úrad.']], zdroj: 'IČO 52966593' },
    ],
    text: `Kto sme a odkiaľ máme čísla?\n\nMesto v číslach je web o všetkých ${cis(D.obce.length)} mestách a obciach Slovenska. Ukazujeme, koľko ľudí v nich žije, ako hospodária, ako sa v nich volí a cestuje.\n\nČísla berieme z verejných zdrojov:\n• Štatistický úrad SR: obyvatelia, voľby, odpad\n• Register účtovných závierok: hospodárenie obcí\n• Centrálny register zmlúv: zmluvy obcí a miest\n• úrady práce, ministerstvá, SHMÚ, ŽSR a ďalšie\n\nZdroj uvádzame pri každom príspevku. Nie sme úrad, web prevádzkuje spoločnosť IT Future s. r. o.\n\nNašiel si chybu? Napíš nám správu alebo e-mail, adresa je na poslednom obrázku. Preveríme ju.`,
    tagy: `${TAGY} #obec #mesto`,
    popisy: [`Kto sme a odkiaľ máme čísla. Na webe je ${cis(D.obce.length)} miest a obcí Slovenska.`, 'Zdroje: Štatistický úrad SR, účtovné závierky obcí, Centrálny register zmlúv, úrady práce a ministerstvá, SHMÚ, ŽSR a OpenStreetMap.', 'Pri čísle je vždy zdroj, chyby preveríme, web prevádzkuje IT Future s. r. o.'],
  }),
  'kde-pribuda-ludi': (D) => {
    const t = top(D, 'z10', { min: 2000 }), dole = D.obce.filter((o) => o.z10 < 0).length, hore = D.obce.filter((o) => o.z10 > 0).length;
    const posun = [[60, -30], [90, -190], [60, -30], [-210, -250], [60, 90]], r = `${D.rokObyv - 10} – ${D.rokObyv}`, z = `Zdroj: ŠÚ SR, ${r}`;
    return {
      snimky: [
        { typ: 'bObal', farba: 'zmena', nadpis: 'Kde ľudí pribúda a kde ubúda', legenda: [['pribúda', '#7eeaff'], ['ubúda', '#ff6a78']], zdroj: z },
        { typ: 'bDetail', farba: 'zmena', nadpis: 'Najviac pribúda pri Bratislave', mierka: 12, stred: [520, 900], body: t.map((o, i) => ({ n: o.n, v: zn(o.z10), p: o.p, posun: posun[i] })), zdroj: `ŠÚ SR, ${r}, obce nad 2 000 ľudí` },
        { typ: 'bZaver', farba: 'zmena', cislo: cis(dole), farbaCisla: '#ff6a78', text: 'obcí má menej ľudí ako pred 10 rokmi. Je medzi nimi aj tvoja?', zdroj: z },
      ],
      text: `Kde na Slovensku za 10 rokov pribudlo najviac ľudí?\n\nObce nad 2 000 obyvateľov, ${r}:\n${zoznam(t, (o) => zn(o.z10))}\n\nĽudí pribudlo v ${cis(hore)} obciach, ubudlo v ${cis(dole)}. Ako je na tom tvoja?\n\nZdroj: Štatistický úrad SR. Časť zmeny môže súvisieť s prechodom na údaje zo sčítania 2021.`,
      tagy: `${TAGY} #bratislava #byvanie`,
      popisy: ['Mapa Slovenska, na ktorej svietia obce s prírastkom a úbytkom obyvateľov.', `Mapa okolia Bratislavy: ${t.map((o) => `${o.n} ${zn(o.z10)}`).join(', ')}.`, `${cis(dole)} obcí má menej ľudí ako pred 10 rokmi.`],
    };
  },
  'obce-ako-bratislava': (D) => {
    const ba = D.obce.find((o) => o.n === 'Bratislava').obyv, zor = [...D.obce].sort((a, b) => a.obyv - b.obyv);
    let s = 0, n = 0; while (s + zor[n].obyv <= ba) s += zor[n++].obyv;
    const t = zor.slice(0, 5), med = zor[zor.length >> 1].obyv, naj = zor.filter((o) => o.obyv === zor[0].obyv).map((o) => o.n), z = `Zdroj: ŠÚ SR, 31. 12. ${D.rokObyv}`;
    return {
      snimky: [
        { typ: 'cObal', nadpis: 'Toľko najmenších obcí má spolu menej ľudí ako Bratislava', cislo: cis(n), velkost: 330, otazka: `To je polovica z ${cis(D.obce.length)}.`, zdroj: z },
        { typ: 'cRebricek', nadpis: naj.length > 1 ? `Najmenšie sú ${naj.join(' a ')}` : `Najmenšia je ${naj[0]}`, velkostNadpisu: naj.length > 1 ? 60 : 84, cislo: `${t[0].obyv} ľudí`, velkost: 170, riadky: t.slice(1).map((o) => [o.n, String(o.obyv)]), zdroj: z },
        { typ: 'cZaver', nadpis: 'Koľko ľudí má tvoja obec?', cislo: cis(med), velkost: 300, text: 'obyvateľov má obec presne v strede rebríčka', zdroj: z },
      ],
      kontrola: naj.length <= 2 && Math.abs(n / D.obce.length - 0.5) < 0.01, // „polovica“ musí sedieť
      text: `Bratislava má ${cis(ba)} obyvateľov. ${cis(n)} najmenších obcí Slovenska ich má spolu o niečo menej, a to je polovica všetkých obcí.\n\nNajmenšie obce:\n${zoznam(t, (o) => `${o.obyv} obyvateľov`)}\n\nKoľko ľudí žije v tej tvojej?\n\nZdroj: Štatistický úrad SR, stav k 31. 12. ${D.rokObyv}`,
      tagy: `${TAGY} #bratislava #dedina`,
      popisy: [`${cis(n)} najmenších obcí má spolu menej ľudí ako Bratislava.`, `Najmenšie obce: ${t.map((o) => `${o.n} ${o.obyv}`).join(', ')}.`, `Obec v strede rebríčka má ${cis(med)} obyvateľov.`],
    };
  },
  'triedenie-odpadu': (D) => {
    const t = top(D, 'tri', { min: 20000 }), f = (o) => `${o.tri} %`, m = (n) => D.obce.find((o) => o.n === n), z = `Zdroj: ŠÚ SR, ${D.rokOdpad}`;
    return {
      snimky: [
        { typ: 'aObal', nadpis: 'Ktoré mesto najviac triedi odpad?', karty: t.slice(0, 3).map((o) => [o.n, okr(o), f(o)]), zdroj: z },
        { typ: 'aRebricek', nadpis: 'Koľko odpadu mestá vytriedia', riadky: t.map((o) => [o.n, okr(o), f(o)]), zdroj: `ŠÚ SR, ${D.rokOdpad}, mestá nad 20 000 ľudí` },
        { typ: 'aZaver', nadpis: 'A čo tvoje mesto?', karty: [[f(m('Bratislava')), 'Bratislava'], [f(m('Košice')), 'Košice']], zdroj: z },
      ],
      text: `Ktoré väčšie mesto na Slovensku najviac triedi odpad?\n\nPodiel vytriedeného komunálneho odpadu, mestá nad 20 000 obyvateľov, rok ${D.rokOdpad}:\n${zoznam(t, f)}\n\nBratislava má ${f(m('Bratislava'))}, Košice ${f(m('Košice'))}. A tvoje mesto?\n\nZdroj: Štatistický úrad SR`,
      tagy: `${TAGY} #triedenie #odpad`,
      popisy: [`Mesto s najvyšším podielom vytriedeného odpadu je ${t[0].n}, ${f(t[0])}.`, `Rebríček: ${t.map((o) => `${o.n} ${f(o)}`).join(', ')}.`, `Bratislava ${f(m('Bratislava'))}, Košice ${f(m('Košice'))}.`],
    };
  },
  'najchladnejsie-obce': (D) => {
    const t = top(D, 'tep', { smer: -1 }), f = (o) => `${cis(o.tep, 1)} °C`, naj = top(D, 'tep', { n: 1 })[0], z = `Zdroj: ERA5 / Open-Meteo, ${D.roky.klima}`;
    const posun = { 'Demänovská Dolina': [-420, -190], 'Tatranská Javorina': [-430, -70], Donovaly: [20, 50], 'Lom nad Rimavicou': [40, -150], 'Vysoké Tatry': [-150, 90] };
    return {
      snimky: [
        { typ: 'bObal', farba: 'teplota', nadpis: 'Kde je na Slovensku najchladnejšie?', legenda: [['chladnejšie', '#6fc4ff'], ['teplejšie', '#ff7a5c']], zdroj: z },
        { typ: 'bDetail', farba: 'teplota', nadpis: 'Päť najchladnejších obcí', mierka: 4.4, stred: [470, 740], body: t.map((o) => ({ n: o.n, v: f(o), p: o.p, posun: posun[o.n] ?? [50, -40] })), zdroj: `ERA5 / Open-Meteo, priemer ${D.roky.klima}` },
        { typ: 'bZaver', farba: 'teplota', cislo: f(naj), farbaCisla: '#ff7a5c', text: 'je priemer v najteplejších obciach na Podunajskej nížine. Kde by sa ti žilo lepšie?', zdroj: z },
      ],
      kontrola: D.obce.filter((o) => o.tep === naj.tep).every((o) => ['Dunajská Streda', 'Galanta', 'Komárno', 'Nové Zámky', 'Šaľa'].includes(o.okr)),
      text: `Kde je na Slovensku najchladnejšie?\n\nPriemerná ročná teplota ${D.roky.klima}:\n${zoznam(t, f)}\n\nNajteplejšie je na Podunajskej nížine, v priemere ${f(naj)}. Tatry alebo juh, čo je ti bližšie?\n\nZdroj: reanalýza ERA5 cez Open-Meteo, prepočítaná na nadmorskú výšku obce`,
      tagy: `${TAGY} #tatry #zima #pocasie`,
      popisy: ['Mapa Slovenska podľa priemernej ročnej teploty obcí.', `Najchladnejšie obce: ${t.map((o) => `${o.n} ${f(o)}`).join(', ')}.`, `V najteplejších obciach je priemer ${f(naj)}.`],
    };
  },
  'volebna-ucast': (D) => {
    const v = D.obce.filter((o) => o.uc === 100), t = top(D, 'uc', { min: 2000 }), f = (o) => `${cis(o.uc, 1)} %`, z = 'Zdroj: ŠÚ SR, komunálne voľby 2026', x = v[0];
    return {
      snimky: [
        { typ: 'cObal', nadpis: 'V jednej slovenskej obci prišli k voľbám všetci voliči', cislo: '100 %', velkost: 330, otazka: 'Tipneš si ktorá?', zdroj: z },
        { typ: 'cRebricek', nadpis: `Je to ${x.n} s ${x.obyv} obyvateľmi. Z väčších obcí vedie ${t[0].n}`, velkostNadpisu: 52, cislo: f(t[0]), riadky: t.slice(1).map((o) => [o.n, f(o)]), zdroj: 'ŠÚ SR, 2026, obce nad 2 000 ľudí' },
        { typ: 'cZaver', nadpis: 'A čo krajské mestá?', cislo: f(D.obce.find((o) => o.n === 'Bratislava')), velkost: 250, text: 'bola účasť v Bratislave. Koľko ľudí prišlo v tvojej obci?', zdroj: z },
      ],
      kontrola: v.length === 1,
      text: `V komunálnych voľbách 2026 mala jediná obec na Slovensku stopercentnú účasť: ${x.n} (okres ${x.okr}), ktorá má ${x.obyv} obyvateľov.\n\nZ obcí nad 2 000 obyvateľov bola účasť najvyššia tu:\n${zoznam(t, f)}\n\nAká bola u vás?\n\nZdroj: Štatistický úrad SR`,
      tagy: `${TAGY} #volby2026 #obec`,
      popisy: ['V jednej obci bola účasť v komunálnych voľbách 100 %.', `Najvyššia účasť v obciach nad 2 000 ľudí: ${t.map((o) => `${o.n} ${f(o)}`).join(', ')}.`, `Účasť v Bratislave bola ${f(D.obce.find((o) => o.n === 'Bratislava'))}.`],
    };
  },
  'najstarsie-mesta': (D) => {
    const t = top(D, 'vek', { min: 20000 }), mlad = top(D, 'vek', { min: 20000, smer: -1, n: 1 })[0], f = (o) => cis(o.vek, 1), z = `Zdroj: ŠÚ SR, ${D.rokVek}`;
    return {
      snimky: [
        { typ: 'aObal', nadpis: 'Kde žijú v priemere najstarší ľudia?', karty: t.slice(0, 3).map((o) => [o.n, okr(o), `${f(o)} r.`]), zdroj: z },
        { typ: 'aRebricek', nadpis: 'Mestá s najvyšším priemerným vekom', riadky: t.map((o) => [o.n, okr(o), f(o)]), zdroj: `ŠÚ SR, ${D.rokVek}, mestá nad 20 000 ľudí` },
        { typ: 'aZaver', nadpis: 'Najstaršie a najmladšie mesto', karty: [[f(t[0]), t[0].n], [f(mlad), mlad.n]], zdroj: z },
      ],
      text: `V ktorom väčšom meste žijú v priemere najstarší ľudia?\n\nPriemerný vek, mestá nad 20 000 obyvateľov, rok ${D.rokVek}:\n${zoznam(t, (o) => `${f(o)} roka`)}\n\nNajmladšie z nich je mesto ${mlad.n} s priemerom ${f(mlad)} roka. Kam patrí to tvoje?\n\nZdroj: Štatistický úrad SR`,
      tagy: `${TAGY} #piestany #demografia`,
      popisy: [`Najvyšší priemerný vek má mesto ${t[0].n}, ${f(t[0])} roka.`, `Rebríček: ${t.map((o) => `${o.n} ${f(o)}`).join(', ')}.`, `${t[0].n} ${f(t[0])}, ${mlad.n} ${f(mlad)}.`],
    };
  },
  'turisticke-lozka': (D) => {
    const t = top(D, 'lozka'), f = (o) => cis(o.lozka), z = `Zdroj: ŠÚ SR, ${D.rokLozok}`, spolu = D.obce.reduce((s, o) => s + (o.lozka ?? 0), 0), podiel = Math.round((100 * t.reduce((s, o) => s + o.lozka, 0)) / spolu);
    return {
      snimky: [
        { typ: 'aObal', nadpis: 'Kde sa vyspí najviac turistov?', karty: t.slice(0, 3).map((o) => [o.n, okr(o), f(o)]), zdroj: z },
        { typ: 'aRebricek', nadpis: 'Najviac lôžok v ubytovaní pre turistov', riadky: t.map((o) => [o.n, okr(o), f(o)]), zdroj: z },
        { typ: 'aZaver', nadpis: 'Päť obcí a zvyšok Slovenska', karty: [[`${podiel} %`, 'lôžok je v týchto piatich'], [cis(spolu), 'lôžok spolu v obciach s údajmi']], zdroj: z },
      ],
      kontrola: t.every((o) => o.lozka > 3000),
      text: `Kde na Slovensku prespí najviac turistov naraz?\n\nPočet lôžok v ubytovacích zariadeniach, rok ${D.rokLozok}:\n${zoznam(t, f)}\n\nV týchto piatich je ${podiel} % všetkých lôžok v obciach, za ktoré štatistický úrad údaj zverejňuje. Kde vítaš nový rok ty?\n\nZdroj: Štatistický úrad SR`,
      tagy: `${TAGY} #silvester #dovolenka`,
      popisy: [`Najviac turistických lôžok má ${t[0].n}, ${f(t[0])}.`, `Rebríček: ${t.map((o) => `${o.n} ${f(o)}`).join(', ')}.`, `V piatich obciach je ${podiel} % lôžok.`],
    };
  },
};
