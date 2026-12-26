import { obr, body, popisy, velke, veta } from './grafika.mjs';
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
    const b = body('t1-2'), d = body('t1-3'), posun = [[95, -211], [60, 256], [237, 170], [150, -166], [260, -75]];
    return {
      snimky: [
        { typ: 'g', obr: obr('t1-1'), nadpis: 'Ktoré mesto najviac<br>triedi odpad?', html: veta('Tipneš si víťaza medzi mestami nad 20 000 ľudí?', 1060), zdroj: z },
        { typ: 'g', obr: obr('t1-2'), nadpis: `Najviac vytriedi ${t[0].n}`, velkost: 68, ...popisy(t.map((o, i) => [`${o.n} <b>${f(o)}</b>`, b[o.n], ...posun[i], 34])), legendaTop: 1080, legenda: [['málo', '#b8643a'], ['stredne', '#d9b53a'], ['veľa', '#1fd8a0']], zdroj: `ŠÚ SR, ${D.rokOdpad}, mestá nad 20 000 ľudí<br>Terén: Copernicus` },
        { typ: 'g', obr: obr('t1-3'), nadpis: 'A čo tvoje mesto?', p: ['Bratislava', 'Košice'].map((n) => [`${n} <b>${f(m(n))}</b>`, d[n][0], d[n][1] + 10, 42]), html: veta('Jedna guľôčka je 1 % odpadu, zelené sú vytriedené.', 1060), zdroj: z },
      ],
      text: `Ktoré väčšie mesto na Slovensku najviac triedi odpad?\n\nPodiel vytriedeného komunálneho odpadu, mestá nad 20 000 obyvateľov, rok ${D.rokOdpad}:\n${zoznam(t, f)}\n\nBratislava má ${f(m('Bratislava'))}, Košice ${f(m('Košice'))}. A tvoje mesto?\n\nZdroj: Štatistický úrad SR`,
      tagy: `${TAGY} #triedenie #odpad`,
      popisy: [`Mesto s najvyšším podielom vytriedeného odpadu je ${t[0].n}, ${f(t[0])}.`, `Rebríček: ${t.map((o) => `${o.n} ${f(o)}`).join(', ')}.`, `Bratislava ${f(m('Bratislava'))}, Košice ${f(m('Košice'))}.`],
    };
  },
  'najchladnejsie-obce': (D) => {
    const t = top(D, 'tep', { smer: -1 }), f = (o) => `${cis(o.tep, 1)} °C`, naj = top(D, 'tep', { n: 1 })[0], z = `Zdroj: ERA5 / Open-Meteo, ${D.roky.klima}`;
    const posun = [[-176, 300], [-290, -16], [-75, -110], [136, 176], [100, 110]];
    const b = body('t2-2'), d = body('t2-3');
    return {
      snimky: [
        { typ: 'g', obr: obr('t2-1'), nadpis: 'Kde je na Slovensku<br>najchladnejšie?', html: veta(`Farba ukazuje priemernú ročnú teplotu ${D.roky.klima}.`, 960), legendaTop: 1120, legenda: [['chladno', '#7cc7ff'], ['stredne', '#7a4fb0'], ['teplo', '#ffae3a']], zdroj: `${z}<br>Terén: Copernicus` },
        { typ: 'g', obr: obr('t2-2'), nadpis: 'Päť najchladnejších obcí', velkost: 70, ...popisy(t.map((o, i) => [`${o.n} <b>${f(o)}</b>`, b[o.n], ...posun[i], 34])), zdroj: `ERA5 / Open-Meteo, priemer ${D.roky.klima}<br>Terén: Copernicus` },
        { typ: 'g', obr: obr('t2-3'), nadpis: 'Najchladnejšie<br>a najteplejšie', p: [[`<b>${f(t[0])}</b>`, d.zima[0], 1010, 56, '#8fd0ff'], [`<b>${f(naj)}</b>`, d.teplo[0], 1010, 56, '#ff9a7c']], html: veta(`Vľavo ${t[0].n}, vpravo najteplejšie obce na Podunajskej nížine. Kde by sa ti žilo lepšie?`, 1080), zdroj: z },
      ],
      kontrola: D.obce.filter((o) => o.tep === naj.tep).every((o) => ['Dunajská Streda', 'Galanta', 'Komárno', 'Nové Zámky', 'Šaľa'].includes(o.okr)),
      text: `Kde je na Slovensku najchladnejšie?\n\nPriemerná ročná teplota ${D.roky.klima}:\n${zoznam(t, f)}\n\nNajteplejšie je na Podunajskej nížine, v priemere ${f(naj)}. Tatry alebo juh, čo je ti bližšie?\n\nZdroj: reanalýza ERA5 cez Open-Meteo, prepočítaná na nadmorskú výšku obce`,
      tagy: `${TAGY} #tatry #zima #pocasie`,
      popisy: ['Mapa Slovenska podľa priemernej ročnej teploty obcí.', `Najchladnejšie obce: ${t.map((o) => `${o.n} ${f(o)}`).join(', ')}.`, `V najteplejších obciach je priemer ${f(naj)}.`],
    };
  },
  'volebna-ucast': (D) => {
    const v = D.obce.filter((o) => o.uc === 100), t = top(D, 'uc', { min: 2000 }), f = (o) => `${cis(o.uc, 1)} %`, z = 'Zdroj: ŠÚ SR, komunálne voľby 2026', x = v[0];
    const bx = body('m29-1'), bt = body('m29-2'), bk = body('m29-3'), KM = ['Bratislava', 'Trnava', 'Nitra', 'Trenčín', 'Žilina', 'Banská Bystrica', 'Prešov', 'Košice'];
    const KP = [[42, -215], [-10, -75], [50, 270], [0, -70], [50, -112], [140, -66], [0, -86], [60, 220]];
    const pk = popisy(KM.map((n, i) => [`${n === 'Banská Bystrica' ? 'B. Bystrica' : n}<br><b>${f(D.obce.find((o) => o.n === n))}</b>`, bk[n], ...KP[i], 30, i ? '#ffffff' : '#ffc04d']));
    return {
      snimky: [
        { typ: 'g', obr: obr('m29-1'), nadpis: 'V jednej obci prišli<br>k voľbám všetci voliči', ...popisy([['<b>100 %</b>', bx.x, -190, -50, 56]]), html: popisy([['', bx.x, -190, -50]]).html + veta('Tipneš si, ktorá to je?', 960), legendaTop: 1060, legenda: [['nižšia účasť', '#1f6f9c'], ['stredná', '#23b39a'], ['vyššia', '#ff8a1f']], zdroj: `${z}<br>Terén: Copernicus` },
        { typ: 'g', obr: obr('m29-2'), nadpis: `Je to ${x.n},<br>má ${x.obyv} obyvateľov`, ...popisy([[`${x.n} <b>100 %</b>`, bt.x, -20, -95, 38, '#ffd23e'], ...t.map((o, i) => [`${o.n} <b>${f(o)}</b>`, bt[o.n], ...[[-170, -75], [130, 200], [-30, 370], [-120, 290], [-120, 200]][i], 32])]), legendaTop: 1080, legenda: [['najvyššia účasť v obciach nad 2 000 ľudí', '#ffffff']], zdroj: 'ŠÚ SR, komunálne voľby 2026<br>Terén: Copernicus' },
        { typ: 'g', obr: obr('m29-3'), nadpis: 'A čo krajské mestá?', ...pk, html: pk.html + veta(`V Bratislave prišlo ${f(D.obce.find((o) => o.n === 'Bratislava'))} voličov. Koľko ľudí prišlo v tvojej obci?`, 1090), zdroj: `${z}<br>Terén: Copernicus` },
      ],
      kontrola: v.length === 1,
      text: `V komunálnych voľbách 2026 mala jediná obec na Slovensku stopercentnú účasť: ${x.n} (okres ${x.okr}), ktorá má ${x.obyv} obyvateľov.\n\nZ obcí nad 2 000 obyvateľov bola účasť najvyššia tu:\n${zoznam(t, f)}\n\nAká bola u vás?\n\nZdroj: Štatistický úrad SR`,
      tagy: `${TAGY} #volby2026 #obec`,
      popisy: ['V jednej obci bola účasť v komunálnych voľbách 100 %.', `Najvyššia účasť v obciach nad 2 000 ľudí: ${t.map((o) => `${o.n} ${f(o)}`).join(', ')}.`, `Účasť v Bratislave bola ${f(D.obce.find((o) => o.n === 'Bratislava'))}.`],
    };
  },
  'najstarsie-mesta': (D) => {
    const t = top(D, 'vek', { min: 20000 }), mlad = top(D, 'vek', { min: 20000, smer: -1, n: 1 })[0], f = (o) => cis(o.vek, 1), z = `Zdroj: ŠÚ SR, ${D.rokVek}`;
    const b = body('t3-2'), d = body('t3-3'), posun = [[-6, -145], [86, -167], [203, 221], [350, 284], [-50, 332]];
    return {
      snimky: [
        { typ: 'g', obr: obr('t3-1'), nadpis: 'Kde žijú v priemere<br>najstarší ľudia?', html: veta('Tipneš si mesto? Vyberaj z tých, ktoré majú nad 20 000 obyvateľov.', 1070), zdroj: z },
        { typ: 'g', obr: obr('t3-2'), nadpis: 'Mestá s najvyšším<br>priemerným vekom', ...popisy(t.map((o, i) => [`${o.n} <b>${f(o)}</b>`, b[o.n], ...posun[i], 34])), legendaTop: 1100, legenda: [['mladšie obce', '#ff8a4a'], ['stredné', '#d8487e'], ['staršie', '#5a45cc']], zdroj: `ŠÚ SR, ${D.rokVek}, mestá nad 20 000 ľudí<br>Terén: Copernicus` },
        { typ: 'g', obr: obr('t3-3'), nadpis: 'Najstaršie a najmladšie', velkost: 70, p: [[`${t[0].n} <b>${f(t[0])}</b>`, d.naj[0], d.naj[1] - 60, 44, '#b9a2ff'], [`${mlad.n} <b>${f(mlad)}</b>`, d.ml[0], d.ml[1] - 60, 44, '#ffc04d']], html: veta('Priemerný vek v rokoch. Jeden kotúč je jeden rok.', 1080), zdroj: z },
      ],
      text: `V ktorom väčšom meste žijú v priemere najstarší ľudia?\n\nPriemerný vek, mestá nad 20 000 obyvateľov, rok ${D.rokVek}:\n${zoznam(t, (o) => `${f(o)} roka`)}\n\nNajmladšie z nich je mesto ${mlad.n} s priemerom ${f(mlad)} roka. Kam patrí to tvoje?\n\nZdroj: Štatistický úrad SR`,
      tagy: `${TAGY} #piestany #demografia`,
      popisy: [`Najvyšší priemerný vek má mesto ${t[0].n}, ${f(t[0])} roka.`, `Rebríček: ${t.map((o) => `${o.n} ${f(o)}`).join(', ')}.`, `${t[0].n} ${f(t[0])}, ${mlad.n} ${f(mlad)}.`],
    };
  },
  'turisticke-lozka': (D) => {
    const t = top(D, 'lozka'), f = (o) => cis(o.lozka), z = `Zdroj: ŠÚ SR, ${D.rokLozok}`, spolu = D.obce.reduce((s, o) => s + (o.lozka ?? 0), 0), podiel = Math.round((100 * t.reduce((s, o) => s + o.lozka, 0)) / spolu);
    const b = body('m31-2');
    return {
      snimky: [
        { typ: 'g', obr: obr('m31-1'), nadpis: 'Kde sa vyspí<br>najviac turistov?', html: veta('Čím vyšší stĺpec, tým viac lôžok v hoteloch, penziónoch a kempoch. Spoznáš tie najvyššie?', 1000), zdroj: `${z}<br>Terén: Copernicus` },
        { typ: 'g', obr: obr('m31-2'), nadpis: 'Najviac lôžok<br>pre turistov', ...popisy(t.map((o, i) => [`${o.n}<br><b>${f(o)}</b>`, b[o.n], ...[[95, -110], [30, -110], [90, 330], [-60, 165], [60, 400]][i], 36, '#ffc04d'])), zdroj: `${z}<br>Terén: Copernicus` },
        { typ: 'g', obr: obr('m31-3'), nadpis: `Zo 100 lôžok je v týchto<br>piatich obciach ${podiel}`, velkost: 64, html: velke(cis(spolu), 'lôžok spolu v obciach, za ktoré je údaj zverejnený.', { v: 130, y: 1080 }), zdroj: z },
      ],
      kontrola: podiel === 26 && t.every((o) => o.lozka > 3000),
      text: `Kde na Slovensku prespí najviac turistov naraz?\n\nPočet lôžok v ubytovacích zariadeniach, rok ${D.rokLozok}:\n${zoznam(t, f)}\n\nV týchto piatich je ${podiel} % všetkých lôžok v obciach, za ktoré štatistický úrad údaj zverejňuje. Kde vítaš nový rok ty?\n\nZdroj: Štatistický úrad SR`,
      tagy: `${TAGY} #silvester #dovolenka`,
      popisy: [`Najviac turistických lôžok má ${t[0].n}, ${f(t[0])}.`, `Rebríček: ${t.map((o) => `${o.n} ${f(o)}`).join(', ')}.`, `V piatich obciach je ${podiel} % lôžok.`],
    };
  },
};
