import fs from 'node:fs';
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

const SERIA = '<div style="left:72px;top:352px;font-size:34px;font-weight:700;padding:10px 24px;border-radius:99px;background:#ffc04d;color:#0b1424">Číslo pre samosprávu</div>';
const STRED = (h) => `<div style="position:static;text-align:center;line-height:1.12">${h}</div>`;
const pasmo = (n) => (/ (až|a) /.test(n) ? n.replace(/ (až|a) /, ' $1<br>') : `${n}<br>&nbsp;`);
const PONUKA = { typ: 'g', obr: obr('p-obce-1'), hore: 280, nadpis: 'Chcete takýto obrázok<br>o svojej obci?', html: `<div class="tmd" style="height:560px;background:linear-gradient(#03050900,#030509e8 35%)"></div>${veta('Pripravíme vám grafiku s vašimi číslami a\u00a0porovnaním s\u00a0okolím. Na web, sociálne siete aj do novín.', 985)}<div style="left:72px;top:1175px;font-size:42px;font-weight:700;color:#ffc04d">Napíšte nám správu alebo e-mail</div>`, zdroj: 'info@mestovcislach.sk' };
// Séria „Pýtate sa, čísla odpovedajú“: otázka z diskusií bez mena a bez názvu skupiny; prvá snímka otázka, druhá odpoveď, tretia výzva. Scény tabula.py.
const OTAZKY = SERIA.replace('Číslo pre samosprávu', 'Pýtate sa, čísla odpovedajú');
const NASA_OTAZKA = SERIA.replace('Číslo pre samosprávu', 'Zaujímavá otázka'); // otázku sme si položili sami, nikto sa nás na to nepýtal
// Séria „Práve vyšlo“: čísla v deň, keď ich zverejní Štatistický úrad. Čísla (v tisícoch) sú v ubytovanie.json, scény hotel.py.
const VYSLO = SERIA.replace('Číslo pre samosprávu', 'Práve vyšlo');
const VYZVA = { typ: 'g', obr: obr('o-vyzva'), nadpis: 'Čo by si chcel vedieť<br>o svojom meste?', html: OTAZKY + `<div class="tmd" style="height:330px;background:linear-gradient(#03050900,#030509e0 45%)"></div>` + veta('Napíš otázku do komentára.<br>Odpoveď nájdeme vo verejných údajoch.', 1110), zdroj: 'Odpovedáme z verejných zdrojov' };
const VYZVA_NASA = { ...VYZVA, html: VYZVA.html.replace('Pýtate sa, čísla odpovedajú', 'Zaujímavá otázka') };
// Posuny popisov od bodov v scénach januar-1.py
const POSUN = {
  okresy: { Senec: [150, -230], Pezinok: [90, -130], Bratislava: [150, 240], 'Košice - okolie': [-270, 250], Medzilaborce: [-60, -210], Snina: [-90, 270] },
  senec: [215, 420], medzilaborce: [850, 560],
  trasy: { 'Vysoké Tatry': [190, -40], Bratislava: [130, 300], Ružomberok: [-60, -200], 'Banská Bystrica': [-30, 250], Košice: [20, 260], Terchová: [-190, -90] },
};
// Hodnoty nad piatimi stĺpcami scény a názvy veľkostných skupín pod nimi; vnutri = hodnota na stĺpci
const pasma5 = (l, b, f, vnutri) => l.flatMap((x, i) => [[`<b>${f(x)}</b>`, b[`k${i}`][0], b[`k${i}`][1] - (vnutri ? 0 : 40), 46, '#ffd27a'], [STRED(x.n.replace(' až ', ' až<br>').replace(' a viac', '<br>a viac').replace('do 500', 'do<br>500')), b[`d${i}`][0], b[`d${i}`][1] + 62, 30, '#fff']]);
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
  // V deň vydania: prepísať ubytovanie.json podľa správy ŠÚ SR, hotel.py okna|roky, vloz.py, vyrob.mjs; dovtedy schvalene: false.
  'hostia-v-hoteloch': () => {
    const U = JSON.parse(fs.readFileSync(new URL('./ubytovanie.json', import.meta.url), 'utf8')), b = body('hotel-roky'), K = Object.keys(U.roky).sort(), z = `Zdroj: ŠÚ SR, ${U.mesiac} ${U.rok}`;
    const lani = U.roky[U.rok - 1], zmena = (U.spolu / lani - 1) * 100, rekord = K.every((k) => +k === U.rok || U.roky[k] < U.spolu), podiel = Math.round(U.cudzinci / U.spolu * 100), min = Math.min(...Object.values(U.roky)), minRok = K.find((k) => U.roky[k] === min);
    return {
      snimky: [
        { typ: 'g', obr: obr('hotel-okna'), nadpis: `Koľko hostí mali hotely<br>a penzióny v ${U.v}?`, velkost: 66, html: VYSLO.replace('top:352px', 'top:330px') + velke(`${cis(U.spolu)} tisíc`, `Jedno okno je<br>10 000 hostí.`, { v: 120, y: 1040, tien: 90 }), legendaTop: 1185, legenda: [[`zo Slovenska ${cis(U.domaci)} tisíc`, '#ffb53a'], [`zo zahraničia ${cis(U.cudzinci)} tisíc`, '#35c4ff']], zdroj: z },
        { typ: 'g', obr: obr('hotel-roky'), nadpis: rekord ? `Najviac hostí<br>v ${U.v} od roku ${K[0]}` : `Hostia v ${U.v}<br>od roku ${K[0]}`, html: VYSLO + `<div class="tmd" style="height:330px;background:linear-gradient(#03050900,#030509e0 45%)"></div>` + veta(`Oproti vlaňajšku ${zmena >= 0 ? 'viac' : 'menej'} o ${cis(Math.abs(zmena), 1)} %. <br>Čísla sú v tisícoch hostí.`, 1090), p: K.flatMap((k) => [[`<b>${cis(U.roky[k])}</b>`, b['v' + k][0], b['v' + k][1] - 34, 40, +k === U.rok ? '#ffc04d' : '#fff'], [k, b['r' + k][0], b['r' + k][1] + 40, 32]]), zdroj: z },
      ],
      kontrola: U.roky[U.rok] === U.spolu && Math.abs(U.domaci + U.cudzinci - U.spolu) <= 1 && K.length >= 6,
      text: `Práve vyšlo: hotely, penzióny a ďalšie ubytovacie zariadenia na Slovensku mali v ${U.v} ${U.rok} približne ${cis(U.spolu)} tisíc hostí.\n\nOproti vlaňajšku je to ${zmena >= 0 ? 'viac' : 'menej'} o ${cis(Math.abs(zmena), 1)} %.${rekord ? ` Od roku ${K[0]} nebolo v ${U.v} hostí viac.` : ''}\n\n• zo Slovenska: ${cis(U.domaci)} tisíc\n• zo zahraničia: ${cis(U.cudzinci)} tisíc (${podiel} %)\n\nNajmenej ich za tie roky bolo v roku ${minRok}, len ${cis(min)} tisíc.\n\nKam by si na Slovensku poslal hostí ty?\n\nZdroj: Štatistický úrad SR, zverejnené ${U.zverejnene}`,
      tagy: `${TAGY} #cestovnyruch #hotel #dovolenka`,
      popisy: [`Hotel v zime, každé rozsvietené okno je 10 000 hostí: ${cis(U.domaci)} tisíc zo Slovenska a ${cis(U.cudzinci)} tisíc zo zahraničia.`, `Počet hostí v ${U.v} v tisícoch: ${K.map((k) => `${k} ${cis(U.roky[k])}`).join(', ')}.`],
    };
  },
  // Sčítania 1970 až 1991: mesto Trnava, Územný generel, demografia (30. 6. 2001), tabuľka II.1, územie z roku 1991. Historické čísla nie sú v našich dátach, preto sú tu napísané.
  'otazka-trnava-1980': (D) => {
    const dnes = D.obce.find((o) => o.n === 'Trnava')?.obyv, z = 'Zdroj: mesto Trnava (sčítania), ŠÚ SR';
    return {
      snimky: [
        { typ: 'g', obr: obr('o-trnava-1'), nadpis: 'Žilo v Trnave kedysi<br>80 000 ľudí?', html: OTAZKY, zdroj: z },
        { typ: 'g', obr: obr('o-trnava-2'), nadpis: 'Nie. V roku 1980 mala<br>64 062 obyvateľov', html: OTAZKY + `<div class="tmd" style="height:300px;background:linear-gradient(#03050900,#030509e8 40%)"></div>` + `<div style="left:72px;top:1130px;width:936px;font-size:33px;line-height:1.28;font-weight:700">Roky 1970 až 1991 sú za rovnaké územie, aj s Hrnčiarovcami a Bielym Kostolom. Rok 2025 je bez nich.</div>`, zdroj: z },
        VYZVA,
      ],
      kontrola: Math.abs(dnes - 63184) < 10,
      text: `Pýtate sa, čísla odpovedajú: žilo v Trnave na začiatku 80. rokov 80 000 ľudí?\n\nNežilo. Pri sčítaní v roku 1980 mala Trnava 64 062 obyvateľov.\n\nMesto však vtedy rýchlo rástlo:\n• 1970: 45 465\n• 1980: 64 062\n• 1991: 71 783\n• 2025: 63 184\n\nČísla do roku 1991 sú za rovnaké územie, aj s Hrnčiarovcami nad Parnou a Bielym Kostolom. V 80. rokoch patrili k mestu, dnes sú to samostatné obce. Bez nich mala Trnava v roku 1980 60 750 a v roku 1991 68 737 obyvateľov.\n\nČo by si chcel vedieť o svojom meste alebo obci? Napíš otázku do komentára.\n\nZdroj: mesto Trnava (sčítania obyvateľov), Štatistický úrad SR (31. 12. 2025)`,
      tagy: `${TAGY} #trnava #historia #obyvatelia`,
      popisy: ['Školská tabuľa s otázkou, či mala Trnava v roku 1980 80 000 obyvateľov.', 'Obyvatelia Trnavy: 1970 45 465, 1980 64 062, 1991 71 783, 2025 63 184. Ani v jednom z týchto rokov ich nebolo 80 000.', 'Výzva: napíš do komentára, čo by si chcel vedieť o svojom meste.'],
    };
  },
  // Vzdušná čiara po guli s polomerom 6 371 km do stredu miest; rovnaký výpočet ako kreslene/mapa-data.py. Scény: node kreslene/pozadia.mjs bratislava-ci-budapest
  'bratislava-ci-budapest': (D) => {
    const r = Math.PI / 180, km = (p, [a, o]) => 12742 * Math.asin(Math.sqrt(Math.sin((a - p[0]) * r / 2) ** 2 + Math.cos(p[0] * r) * Math.cos(a * r) * Math.sin((o - p[1]) * r / 2) ** 2));
    const S = D.obce.filter((o) => o.p).map((o) => ({ n: o.n, ba: km(o.p, [48.1486, 17.1077]), bu: km(o.p, [47.4979, 19.0402]) })), bu = S.filter((o) => o.bu < o.ba).length, ba = S.length - bu;
    const c = body('h-mesta-3'), m = (n) => S.find((o) => o.n === n), z = 'Vzdušná čiara do stredu miest<br>vlastný výpočet', MOD = '#4fdcff', ZLT = '#ffc04d', stl = (x, k, t, f) => `<div style="left:${x}px;top:965px;width:450px"><b style="position:static;font:700 128px/1 JB;letter-spacing:-.06em;color:${f}">${k.replace(/\s/g, '<span style="position:static;display:inline-block;width:.16em"></span>')}</b><div style="position:static;font-size:36px;font-weight:700;margin-top:6px">${t}</div></div>`;
    const popis = ([n, k, dx, dy]) => { const o = m(n), b = o.bu < o.ba; return [`${n} <b>${Math.round(Math.min(o.bu, o.ba))} km</b>`, c[k], dx, dy, 32, b ? ZLT : MOD]; };
    return {
      snimky: [
        { typ: 'g', obr: obr('h-mesta-1'), hore: 285, nadpis: 'Čo máš bližšie?', velkost: 92, zdroj: 'Meriame vzdušnou čiarou' },
        { typ: 'g', obr: obr('h-mesta-2'), hore: 285, nadpis: 'Dve tretiny obcí sú<br>bližšie k Budapešti', html: stl(72, cis(ba), 'obcí je bližšie<br>k Bratislave', MOD) + stl(540, cis(bu), 'obcí je bližšie<br>k Budapešti', ZLT), zdroj: z },
        { typ: 'g', obr: obr('h-mesta-3'), hore: 285, nadpis: 'Na ktorej strane<br>je tvoja obec?', ...popisy([['Žilina', 'zilina', 75, -140], ['Trenčín', 'trencin', -68, -128], ['Nitra', 'nitra', -60, 290], ['Banská Bystrica', 'bystrica', 323, 308], ['Poprad', 'poprad', 100, -155], ['Košice', 'kosice', 72, 197]].map(popis)), legendaTop: 1100, legenda: [['bližšie k Bratislave', MOD], ['bližšie k Budapešti', ZLT]], zdroj: z },
      ],
      kontrola: S.length === 2887 && bu === 1924 && ba === 963,
      text: `Dve tretiny slovenských obcí majú vzdušnou čiarou bližšie do Budapešti ako do Bratislavy.\n\n• bližšie do Budapešti: ${cis(bu)} obcí\n• bližšie do Bratislavy: ${cis(ba)} obcí\n\nPár príkladov:\n${['Banská Bystrica', 'Poprad', 'Košice', 'Nitra', 'Žilina', 'Trenčín'].map((n) => { const o = m(n); return `• ${n}: Budapešť ${Math.round(o.bu)} km, Bratislava ${Math.round(o.ba)} km`; }).join('\n')}\n\nPo ceste to môže vyjsť inak, meriame vzdušnú čiaru do stredu oboch miest.\n\nNa ktorej strane je tvoja obec?\n\nZdroj: polohy ${cis(S.length)} obcí, vlastný výpočet`,
      tagy: `${TAGY} #bratislava #budapest`,
      popisy: ['Rázcestník s tabuľami Bratislava a Budapešť, pri ňom maskot a dvaja ľudia. Otázka: Čo máš bližšie?', `Nočná 3D mapa Slovenska, každá obec je svetielko. Bližšie k Budapešti je ${cis(bu)} obcí, k Bratislave ${cis(ba)}.`, `Mapa s hranicou, kde sú obe mestá rovnako ďaleko. Do bližšieho hlavného mesta: ${['Nitra', 'Trenčín', 'Žilina', 'Banská Bystrica', 'Poprad', 'Košice'].map((n) => `${n} ${Math.round(Math.min(m(n).ba, m(n).bu))} km`).join(', ')}.`],
    };
  },
  // Séria pre starostov a zastupiteľstvá (vykanie, posledná snímka ponúka podklady). Neutrálne: pásma podľa veľkosti, žiadna obec sa nemenuje ako horšia.
  'samosprava-uver': (D) => {
    const S = D.samosprava.uver, b = body('s-uver-2'), z = `Zdroj: Register účtovných závierok, ${S.rok}`;
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('s-uver-1'), nadpis: 'Koľko obcí nemá<br>žiadny bankový úver?', html: SERIA + velke(`${cis(S.p)} %`, `Bez úveru je ${cis(S.bez)}<br>z ${cis(S.pocet)} obcí.`, { v: 170, y: 1085, f: '#ffc04d', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('s-uver-2'), nadpis: 'Podiel obcí bez úveru<br>podľa počtu obyvateľov', velkost: 68, p: S.pasma.flatMap((r, i) => [[`<b>${cis(r.p)} %</b>`, b[`h${i}`][0], b[`h${i}`][1] - [60, 40, 40, 40, 105][i], 46, '#ffd27a'], [STRED(r.n.replace(' až ', '<br>až ').replace(' a viac', '<br>a viac').replace('do ', 'do<br>')), b[`d${i}`][0], b[`d${i}`][1] + 62, 31]]), html: veta('Čím menšia obec, tým častejšie je bez úveru. Do ktorej skupiny patrí tá vaša?', 1100), zdroj: z },
        PONUKA,
      ],
      kontrola: S.pocet > 2700 && S.pasma.every((r, i, a) => !i || r.p < a[i - 1].p),
      text: `Číslo pre samosprávu: ${cis(S.p)} %\n\nToľko obcí malo na konci roka ${S.rok} v účtovnej závierke nulu v riadku bankové úvery. Je ich ${cis(S.bez)} z ${cis(S.pocet)}, ktorých závierky máme.\n\nPodiel obcí bez úveru podľa počtu obyvateľov:\n${S.pasma.map((r) => `• ${r.n}: ${cis(r.p)} %`).join('\n')}\n\nÚver sám osebe nie je dobrý ani zlý, často ním obec financuje školu, cestu alebo kanalizáciu. Iné záväzky v tomto čísle nie sú.\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Register účtovných závierok, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #obec`,
      popisy: [`${cis(S.p)} % obcí nemalo na konci roka ${S.rok} žiadny bankový úver.`, `Obce bez úveru podľa počtu obyvateľov: ${S.pasma.map((r) => `${r.n} ${cis(r.p)} %`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  'samosprava-odpad': (D) => {
    const S = D.samosprava.odpad, a = body('s-odpad-1'), b = body('s-odpad-2'), z = `Zdroj: ŠÚ SR, ${S.rok}, medián obcí`, [m, v] = [S.pasma[0], S.pasma.at(-1)];
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('s-odpad-1'), nadpis: 'Koľko zmesového odpadu<br>vyhodí jeden obyvateľ?', velkost: 70, html: SERIA + `<div class="tmd" style="height:330px"></div>` + [[m, 'k0', 'obce do 500 ľudí'], [v, 'k1', 'od 5 000 ľudí']].map(([r, k, n]) => `<div style="left:${a[k][0] - 230}px;width:460px;top:1080px;text-align:center"><b style="position:static;font:700 104px/1 JB;letter-spacing:-.06em;color:#ffc04d">${cis(r.v)}\u2009kg</b><div style="top:112px;left:0;width:460px;font-size:38px;font-weight:700">${n}</div></div>`).join(''), zdroj: z },
        { typ: 'g', obr: obr('s-odpad-2'), nadpis: 'Kde je vaša obec?', html: veta('Zmesový odpad na obyvateľa za rok. Jedno vrece je asi 10 kg.', 1140), p: S.pasma.map((r, i) => [STRED(`<b>${cis(r.v)} kg</b><br>${r.n}`), b[`k${i}`][0], b[`k${i}`][1] + 58, 34, '#fff']), zdroj: z },
        PONUKA,
      ],
      kontrola: S.pocet > 2700 && S.pasma.every((r, i, x) => !i || r.v > x[i - 1].v),
      text: `Číslo pre samosprávu: ${cis(S.v)} kg\n\nToľko zmesového odpadu na obyvateľa mala v roku ${S.rok} prostredná obec na Slovensku: polovica obcí má menej, polovica viac.\n\nS veľkosťou obce množstvo rastie:\n${S.pasma.map((r) => `• ${r.n} obyvateľov: ${cis(r.v)} kg`).join('\n')}\n\nPorovnávajte sa preto s podobne veľkými obcami. Čísla vašej obce sú na jej stránke.\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Štatistický úrad SR, medián ${cis(S.pocet)} obcí, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #odpad`,
      popisy: [`V obciach do 500 ľudí pripadá na obyvateľa ${cis(m.v)} kg zmesového odpadu ročne, v obciach od 5 000 ľudí ${cis(v.v)} kg.`, `Podľa počtu obyvateľov: ${S.pasma.map((r) => `${r.n} ${cis(r.v)} kg`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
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
    const bt = body('m29-2'), bk = body('v29-3'), km = Object.keys(bk).filter((n) => !n.endsWith('_d')).map((n) => D.obce.find((o) => o.n === n));
    return {
      snimky: [
        { typ: 'g', obr: obr('v29-1'), nadpis: 'V jednej obci prišli<br>k voľbám všetci voliči', html: velke('100 %', 'Takú účasť mala jediná obec na Slovensku. Ktorá?', { v: 150, y: 1110, f: '#ffc04d', tien: 70 }), hore: 130, zdroj: z },
        { typ: 'g', obr: obr('m29-2'), nadpis: `Je to ${x.n},<br>má ${x.obyv} obyvateľov`, ...popisy([[`${x.n} <b>100 %</b>`, bt.x, -20, -95, 38, '#ffd23e'], ...t.map((o, i) => [`${o.n} <b>${f(o)}</b>`, bt[o.n], ...[[-170, -75], [130, 200], [-30, 370], [-120, 290], [-120, 200]][i], 32])]), legendaTop: 1080, legenda: [['najvyššia účasť v obciach nad 2 000 ľudí', '#ffffff']], zdroj: 'ŠÚ SR, komunálne voľby 2026<br>Terén: Copernicus' },
        { typ: 'g', obr: obr('v29-3'), nadpis: 'A čo krajské mestá?', p: km.map((o, i) => [`${o.n === 'Banská Bystrica' ? 'B. Bystrica' : o.n}<br><b>${f(o)}</b>`, bk[`${o.n}_d`][0], bk[`${o.n}_d`][1] + 46, 30, i ? '#ffffff' : '#ffc04d', 1]), html: veta('Jedna obálka je 1 % voličov. Koľko ľudí prišlo v tvojej obci?', 1130), zdroj: z },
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

  // Január 2027, grafické príspevky (scény grafika/sceny/januar-1.py)
  'okresy-rast': (D) => {
    const o = D.okresy, hore = o.filter((x) => x.z > 0).length, a = o[0], b = o.at(-1), m = body('j-okr-1'), d = body('j-okr-2'), r = `${D.rokObyv - 10} – ${D.rokObyv}`, z = `Zdroj: ŠÚ SR, ${r}`, tis = (v) => cis(Math.round(v / 1000));
    return {
      snimky: [
        { typ: 'g', obr: obr('j-okr-1'), nadpis: 'Ktoré okresy rastú<br>a ktoré sa zmenšujú?', ...popisy([a, ...o.slice(1, 3), o.find((x) => x.n === 'Košice - okolie'), b, o.at(-2)].map((x) => [`${x.n.replace(' - ', '-')} <b>${zn(x.z)}</b>`, m[x.n], ...POSUN.okresy[x.n], 32, x.z > 0 ? '#7eeaff' : '#ff9aa4'])), html: `${popisy([a, ...o.slice(1, 3), o.find((x) => x.n === 'Košice - okolie'), b, o.at(-2)].map((x) => ['', m[x.n], ...POSUN.okresy[x.n], 32, x.z > 0 ? '#7eeaff' : '#ff9aa4'])).html}${velke(`${hore} zo ${o.length}`, 'okresov má viac ľudí ako pred 10 rokmi', { v: 100, y: 1105, f: '#7eeaff', tien: 70 })}`, zdroj: z },
        { typ: 'g', obr: obr('j-okr-2'), nadpis: 'Senec a Medzilaborce:<br>10 rokov rozdielu', velkost: 68, p: [[`${a.n}<br><b>${tis(a.pred)} → ${tis(a.teraz)} tisíc</b>`, ...POSUN.senec, 38, '#7eeaff', 1], [`${b.n}<br><b>${tis(b.pred)} → ${tis(b.teraz)} tisíc</b>`, ...POSUN.medzilaborce, 38, '#ff9aa4', 1]], html: veta('Jeden domček je tisíc ľudí. Žlté pribudli za 10 rokov, tmavý ubudol. Ako je na tom tvoj okres?', 1080), zdroj: z },
      ],
      kontrola: a.n === 'Senec' && b.n === 'Medzilaborce' && o.length === 72 && d.Senec != null,
      text: `Ktoré okresy na Slovensku rastú a ktoré sa zmenšujú?\n\nZa 10 rokov pribudli ľudia v ${hore} zo ${o.length} okresov (Bratislavu a Košice berieme ako celok).\n\nNajviac rástli:\n${o.slice(0, 3).map((x) => `• ${x.n} ${zn(x.z)}`).join('\n')}\n\nNajviac sa zmenšili:\n${o.slice(-3).reverse().map((x) => `• ${x.n} ${zn(x.z)}`).join('\n')}\n\nAko je na tom ten tvoj?\n\nZdroj: Štatistický úrad SR, ${r}, vlastný výpočet. Časť zmeny môže súvisieť s prechodom na údaje zo sčítania 2021.`,
      tagy: `${TAGY} #okres #byvanie`,
      popisy: [`Mapa okresov: ľudí pribudlo v ${hore} zo ${o.length}. Najviac Senec ${zn(a.z)}, najviac ubudlo v okrese Medzilaborce ${zn(b.z)}.`, `Okres Senec má ${tis(a.teraz)} tisíc ľudí, pred 10 rokmi ${tis(a.pred)} tisíc. Medzilaborce ${tis(b.teraz)} tisíc, predtým ${tis(b.pred)} tisíc.`],
    };
  },
  'turisticke-trasy': (D) => {
    const t = top(D, 'turist', { n: 6 }), n = D.obce.filter((o) => o.turist > 0).length, b = body('j-trasy-2'), f = (o) => `${cis(o.turist)} km`, z = `Zdroj: OpenStreetMap, ${D.denTrasy}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j-trasy-1'), nadpis: 'Ktorá obec má najviac<br>turistických chodníkov?', velkost: 68, html: `<div class="tmd" style="height:480px"></div>${veta(`Značená turistická trasa vedie cez ${cis(n)} slovenských obcí. Tipneš si víťaza?`, 1110)}`, zdroj: z },
        { typ: 'g', obr: obr('j-trasy-2'), hore: 280, nadpis: `Vysoké Tatry vyhrali<br>o necelé 3 kilometre`, ...popisy(t.map((o, i) => [`${o.n} <b>${f(o)}</b>`, [b[o.n][0], b[o.n][1] - 280], ...POSUN.trasy[o.n], 32, i ? '#ffffff' : '#ffd27a'])), zdroj: `OpenStreetMap, ${D.denTrasy}, značené trasy na území obce<br>Terén: Copernicus` },
      ],
      kontrola: t[0].n === 'Vysoké Tatry' && t[1].n === 'Bratislava' && t[0].turist - t[1].turist < 3,
      text: `Ktorá obec má na svojom území najviac značených turistických trás?\n\n${zoznam(t, f)}\n\nMesto Vysoké Tatry má pred Bratislavou náskok necelé 3 kilometre. Trasa vedie cez ${cis(n)} obcí. Kam sa vyberieš na prvú túru v tomto roku?\n\nZdroj: OpenStreetMap k ${D.denTrasy}, vlastný výpočet. Mapu dopĺňajú dobrovoľníci, dĺžky sú preto približné.`,
      tagy: `${TAGY} #turistika #tatry #hory`,
      popisy: [`Turisti pri smerovníku pod horami. Značená trasa vedie cez ${cis(n)} obcí.`, `Najviac kilometrov trás: ${t.map((o) => `${o.n} ${f(o)}`).join(', ')}.`],
    };
  },
  'prva-zmienka': (D) => {
    const s = D.zmienky.filter((x) => x.s >= 11 && x.s <= 17), spolu = D.najstarsie.length, naj = s.reduce((a, b) => (b.p > a.p ? b : a)), t = D.najstarsie.slice(0, 4), b = body('j-zmien-2'), z = 'Zdroj: Wikidata, prvá písomná zmienka';
    return {
      snimky: [
        { typ: 'g', obr: obr('j-zmien-1'), nadpis: 'Kedy sa o tvojej obci<br>písalo prvý raz?', html: `<div class="tmd" style="height:480px"></div>${veta(`Najstaršie zmienky majú ${t[0].n} (${t[0].rok}) a ${t[1].n} (${t[1].rok}), potom ${t[2].n} a ${t[3].n} (${t[2].rok}).`, 1080)}`, zdroj: z },
        { typ: 'g', obr: obr('j-zmien-2'), nadpis: 'Najviac obcí sa prvý raz<br>spomína v 13. storočí', velkost: 66, p: s.flatMap((x, i) => [[`<b>${cis(x.p)}</b>`, b[`h${i}`][0], b[`h${i}`][1] - 34, 42, x === naj ? '#ffc04d' : '#fff'], [STRED(`${x.s}.<br>storočie`), b[`d${i}`][0], b[`d${i}`][1] + 62, 28]]), html: veta('Počet obcí podľa storočia. Jeden zvitok je približne 20 obcí.', 1130), zdroj: z },
      ],
      kontrola: naj.s === 13 && t[0].n === 'Nitra' && t[2].rok === t[3].rok,
      text: `Kedy sa o tvojej obci písalo prvý raz?\n\nNajstaršie písomné zmienky:\n${t.map((x) => `• ${x.n}: ${x.rok}`).join('\n')}\n\nNajviac obcí, ${cis(naj.p)}, sa prvý raz spomína v 13. storočí. Údaj máme pre ${cis(spolu)} obcí.\n\nZ ktorého roku je tá tvoja?\n\nZdroj: Wikidata. Pri niektorých obciach historici uvádzajú aj iný rok.`,
      tagy: `${TAGY} #historia #obec #dejiny`,
      popisy: [`Stredoveké mestečko s listinou. Najstaršie zmienky: ${t.map((x) => `${x.n} ${x.rok}`).join(', ')}.`, `Počet obcí podľa storočia prvej zmienky: ${s.map((x) => `${x.s}. storočie ${cis(x.p)}`).join(', ')}.`],
    };
  },
  // 4. až 10. januára 2027 (scény grafika/sceny/januar-2.py)
  nezamestnanost: (D) => {
    const o = Object.entries(D.nezam).sort((a, b) => a[1] - b[1]), a = o[0], b = o.at(-1), m = body('j2-nez-1'), d = body('j2-nez-2'), p = (v) => `${cis(v, 1)} %`, mes = 'november 2026', z = `Zdroj: ÚPSVaR, ${mes}`;
    const P = { Trenčín: [-60, -190], Nitra: [-60, 215], 'Rimavská Sobota': [30, 270], Kežmarok: [-110, -120], 'Vranov nad Topľou': [-10, -190] }, L = Object.entries(P).map(([n, x]) => [`${n.replace(' nad Topľou', '')} <b>${p(D.nezam[n])}</b>`, m[n], ...x, 32, D.nezam[n] < 4 ? '#7ff5dd' : '#ffc977']);
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-nez-1'), nadpis: 'Koľko ľudí je bez práce<br>v tvojom okrese?', ...popisy(L), html: `${popisy(L).html}${velke(p(D.nezamSR), 'je miera nezamestnanosti na Slovensku. Čím vyšší okres, tým viac ľudí hľadá prácu.', { v: 105, y: 1095, f: '#ffc977', tien: 80 })}`, zdroj: z },
        { typ: 'g', obr: obr('j2-nez-2'), nadpis: 'Keby malo okres len 100 ľudí,<br>ktorí pracujú alebo chcú pracovať', velkost: 56, p: [a, b].map(([n, v], i) => [STRED(`${n}<br><b>${Math.round(v)} zo 100</b>`), d[`${n}_d`][0], d[`${n}_d`][1] + 75, 42, i ? '#ffc977' : '#7ff5dd']), html: veta('Svietia tí, ktorí si hľadajú prácu cez úrad.', 1165), zdroj: z },
      ],
      kontrola: D.nezamMesiac === '2026-11' && a[0] === 'Trenčín' && b[0] === 'Rimavská Sobota' && o.length === 72,
      text: `Koľko ľudí je bez práce v tvojom okrese?\n\nMiera nezamestnanosti na Slovensku bola v novembri 2026 ${cis(D.nezamSR, 2)} %.\n\nNajnižšia:\n${o.slice(0, 3).map(([n, v]) => `• ${n} ${cis(v, 2)} %`).join('\n')}\n\nNajvyššia:\n${o.slice(-3).reverse().map(([n, v]) => `• ${n} ${cis(v, 2)} %`).join('\n')}\n\nBratislavu a Košice berieme ako celok. Ako je na tom ten tvoj?\n\nZdroj: Ústredie práce, sociálnych vecí a rodiny, ${mes}, miera evidovanej nezamestnanosti`,
      tagy: `${TAGY} #praca #okres`,
      popisy: [`Mapa okresov podľa nezamestnanosti. Slovensko ${cis(D.nezamSR, 2)} %, najmenej ${a[0]} ${cis(a[1], 2)} %, najviac ${b[0]} ${cis(b[1], 2)} %.`, `Zo 100 ľudí, ktorí pracujú alebo chcú pracovať, si prácu cez úrad hľadajú ${Math.round(a[1])} v okrese ${a[0]} a ${Math.round(b[1])} v okrese ${b[0]}.`],
    };
  },
  'kralovske-obce': (D) => {
    const K = D.kralovske, b = body('j2-kral-2'), z = 'Zdroj: zoznam obcí SR';
    const P = { 'Kráľová pri Senci': [40, -250], 'Kráľovičove Kračany': [55, 200], 'Kráľov Brod': [60, 330], 'Horná Kráľová': [110, -150], 'Kráľová nad Váhom': [-10, -330], 'Kráľova Lehota': [-40, -200], 'Kráľovce - Krnišov': [60, 330], Kráľ: [-30, 180], Kráľovce: [60, -210], 'Kráľovský Chlmec': [-70, 290] };
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-kral-1'), nadpis: 'Na Troch kráľov:<br>kde majú kráľa v názve?', velkost: 70, html: velke(K.length, 'slovenských obcí má v názve kráľa. Poznáš aspoň tri?', { v: 170, y: 1040, f: '#ffd27a', tien: 110 }), zdroj: z },
        { typ: 'g', obr: obr('j2-kral-2'), nadpis: 'Tu sú všetky', velkost: 72, ...popisy(K.map(([n]) => [n.replace(' - ', '-'), b[n], ...P[n], 28, '#ffd27a'])), zdroj: `${z}<br>Terén: Copernicus` },
      ],
      kontrola: K.length === 10 && K.every(([n]) => P[n] && b[n]),
      text: `Dnes je Troch kráľov. Vieš, koľko slovenských obcí má kráľa v názve?\n\nJe ich ${K.length}:\n${K.map(([n]) => `• ${n.replace(' - ', '-')}`).join('\n')}\n\nBývaš v niektorej z nich? Alebo poznáš obec s iným zaujímavým menom?\n\nZdroj: zoznam obcí Slovenskej republiky, rátajú sa názvy, ktoré sa začínajú na Kráľ alebo Horná Kráľ`,
      tagy: `${TAGY} #trajakrali #obec`,
      popisy: [`Traja králi kráčajú zasneženou krajinou k dedine. V názve má kráľa ${K.length} obcí.`, `Mapa Slovenska s obcami: ${K.map(([n]) => n).join(', ')}.`],
    };
  },
  'najvacsie-uzemie': (D) => {
    const r = D.rozloha.slice(0, 6), [m, mh] = D.rozlohaMin, b = body('j2-roz-1'), c = body('j2-roz-2'), k2 = (h) => `${cis(h / 100)} km²`, krat = Math.floor(r[0][1] / mh / 10) * 10, z = `Zdroj: ŠÚ SR, ${D.rokUzemia}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-roz-1'), nadpis: 'Ktorá obec má najväčšie územie?', velkost: 60, p: r.map(([n, h], i) => [STRED(`${n}<br><b>${k2(h)}</b>`), b[n][0], b[n][1] + 46, 30, i ? '#fff' : '#ffd27a', 1]), html: veta('Štvorce sú v rovnakej mierke. Dve z piatich najväčších sú dediny pod horami.', 1120).replace('Dve z piatich najväčších sú dediny pod horami.', 'Východná je dedina, a predsa je štvrtá.'), zdroj: z },
        { typ: 'g', obr: obr('j2-roz-2'), nadpis: `Do Bratislavy by sa ${m}<br>zmestilo vyše ${cis(krat)}-krát`, velkost: 62, p: [[STRED(`${m}<br><b>${cis(mh / 100, 2)} km²</b>`), c.mala[0] + 215, c.mala[1] + 10, 38, '#ffd27a', 1]], html: veta('Najmenšia obec podľa výmery je ten zelený štvorček dole.', 1140), zdroj: z },
      ],
      kontrola: r[0][0] === 'Bratislava' && r[1][0] === 'Vysoké Tatry' && r[3][0] === 'Východná' && m === 'Zlatno' && D.obce.find((o) => o.n === 'Východná').obyv < 5000,
      text: `Ktorá slovenská obec má najväčšie územie?\n\n${r.map(([n, h], i) => `${i + 1}. ${n}: ${k2(h)}`).join('\n')}\n\nVysoké Tatry sú takmer také veľké ako Bratislava. Východná je pritom dedina.\n\nNajmenšiu výmeru má ${m}, len ${cis(mh / 100, 2)} km². Do Bratislavy by sa zmestila vyše ${cis(krat)}-krát.\n\nAká veľká je tá tvoja?\n\nZdroj: Štatistický úrad SR, výmera územia obcí, ${D.rokUzemia}. Bratislavu a Košice berieme ako celok.`,
      tagy: `${TAGY} #obec #priroda`,
      popisy: [`Šesť obcí s najväčším územím: ${r.map(([n, h]) => `${n} ${k2(h)}`).join(', ')}.`, `${m} má ${cis(mh / 100, 2)} km² a do Bratislavy by sa zmestilo vyše ${cis(krat)}-krát.`],
    };
  },
  'kde-najviac-prsi': (D) => {
    const [a, a2, , c, m] = D.dazdMesta, b = body('j2-dazd-2'), H = 330, z = `Zdroj: Open-Meteo (ERA5), ${D.klimaObdobie}`, L = [[a, [150, -120]], [c, [-130, -190]], [m, [20, 210]]].map(([[n, v], p]) => [`${n} <b>${cis(v)} mm</b>`, [b[n][0], b[n][1] - H], ...p, 32, v > 800 ? '#8fe0ff' : '#ffd79a']);
    return {
      snimky: [
        { typ: 'g', obr: obr('j2-dazd-1'), nadpis: 'Kde na Slovensku<br>najviac prší a sneží?', velkost: 70, html: velke(cis(D.zrazkySR), 'milimetrov zrážok spadne na Slovensku v priemere za rok', { v: 160, y: 1050, f: '#8fe0ff', tien: 110 }), zdroj: z },
        { typ: 'g', obr: obr('j2-dazd-2'), hore: H, nadpis: 'Najviac v Námestove a Trstenej,<br>najmenej v Moldave', velkost: 56, ...popisy(L), html: `${popisy(L).html}${veta(`Na severe Oravy spadne takmer dvakrát toľko vody ako v Moldave nad Bodvou.`, 1100)}`, legendaTop: 1010, legenda: [['málo zrážok', '#c9a45a'], ['veľa zrážok', '#6a3fd0']], zdroj: z },
      ],
      kontrola: a[0] === 'Námestovo' && a2[0] === 'Trstená' && a[1] === a2[1] && m[0] === 'Moldava nad Bodvou' && a[1] / m[1] > 1.75,
      text: `Kde na Slovensku najviac prší a sneží?\n\nMestá s najvyšším úhrnom zrážok za rok:\n${D.dazdMesta.slice(0, 4).map(([n, v]) => `• ${n}: ${cis(v)} mm`).join('\n')}\n\nNajmenej z miest má ${m[0]}, ${cis(m[1])} mm. Priemer Slovenska je ${cis(D.zrazkySR)} mm.\n\nPrší u vás viac alebo menej?\n\nZdroj: Open-Meteo, model ERA5 (Copernicus), priemer rokov ${D.klimaObdobie}. Ide o výpočet z modelu pre štvorce asi 25 km, nie o meranie v obci.`,
      tagy: `${TAGY} #pocasie #dazd #orava`,
      popisy: [`Ľudia s dáždnikmi v dedine pod horami. Priemer Slovenska je ${cis(D.zrazkySR)} mm zrážok za rok.`, `Mapa zrážok: ${a[0]} a ${a2[0]} ${cis(a[1])} mm, ${m[0]} ${cis(m[1])} mm.`],
    };
  },
  // Január 11. až 17., scény januar-3.py
  'najhustejsie-mesta': (D) => {
    const H = D.hustota, t = H.slice(0, 7), zad = H.at(-1), c = body('j3-hus-1'), b = body('j3-hus-2'), h = 345, z = `Zdroj: ŠÚ SR, ${D.rokObyv}, vlastný výpočet`, m = (n) => H.find((o) => o.n === n);
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-hus-1'), hore: h, nadpis: 'Najhustejšie zaľudnené<br>mesto nie je Bratislava', velkost: 68, p: ['Bratislava', 'Prešov', 'Svit'].map((n, i) => [STRED(`${n}<br><b>${cis(m(n).v)}</b>`), c[`m${i}`][0], c[`m${i}`][1] - h + 40, 44, i === 2 ? '#ffc04d' : '#fff']), html: `<div class="tmd" style="height:480px"></div>${veta(`Je ním Svit pod Tatrami. Číslo je počet obyvateľov na km², jedna postava znamená desiatich.`, 1072)}`, zdroj: z },
        { typ: 'g', obr: obr('j3-hus-2'), nadpis: 'Iné mesto má miesta<br>nadbytok', velkost: 72, p: [['Celé Slovensko', b.sr, D.hustotaSR, '#fff'], [zad.n, b.vt, zad.v, '#ffc04d']].map(([t, q, v, f]) => [STRED(`${t}<br><b>${cis(v)}</b>`), q[0], q[1] + 50, 44, f]), html: veta('Obyvatelia na km². Mesto Vysoké Tatry má v katastri celé doliny a štíty.', 1112), zdroj: z },
      ],
      kontrola: t[0].n === 'Svit' && t[1].n === 'Bratislava' && zad.n === 'Vysoké Tatry',
      text: `Ktoré mesto na Slovensku je najhustejšie zaľudnené? Bratislava to nie je.\n\nObyvatelia na kilometer štvorcový:\n${zoznam(t, (o) => cis(o.v))}\n\nSvit má ${cis(m('Svit').obyv)} obyvateľov, ale len asi ${cis(m('Svit').ha / 100, 1)} km² územia. Bratislava má v hraniciach aj lesy, polia a Dunaj.\n\nNa opačnom konci je mesto Vysoké Tatry s ${cis(zad.v)} obyvateľmi na km². Priemer Slovenska je ${cis(D.hustotaSR)}.\n\nTipoval by si Svit?\n\nZdroj: Štatistický úrad SR, 31. 12. ${D.rokObyv}, výmera katastra, vlastný výpočet`,
      tagy: `${TAGY} #svit #bratislava #mesto`,
      popisy: [`Obyvatelia na km²: Svit ${cis(m('Svit').v)}, Bratislava ${cis(m('Bratislava').v)}, Prešov ${cis(m('Prešov').v)}.`, `Celé Slovensko má ${cis(D.hustotaSR)} obyvateľov na km², mesto Vysoké Tatry ${cis(zad.v)}.`],
    };
  },
  'samosprava-eurofondy': (D) => {
    const S = D.samosprava.eurofondy, a = body('j3-euf-1'), b = body('j3-euf-2'), z = 'Zdroj: ITMS, Kohesio, vlastný výpočet', [m, v] = [S.pasma[0], S.pasma.at(-1)];
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('j3-euf-1'), dalej: 'Potiahnite →', nadpis: 'Koľko obcí získalo<br>projekt z eurofondov?', velkost: 72, html: SERIA.replace('top:352px', 'top:1110px'), p: [[m, 'mala', 'obcí do 500 ľudí'], [v, 'velka', 'obcí od 5 000 ľudí']].map(([r, k, n]) => [STRED(`<b style="font-size:92px;color:#ffc04d">${cis(r.p)} %</b><br>${n}`), a[k][0], a[k][1] + 38, 38, '#fff']), zdroj: z },
        { typ: 'g', obr: obr('j3-euf-2'), dalej: 'Potiahnite →', nadpis: 'Čím väčšia obec,<br>tým častejšie uspela', velkost: 72, html: `<div class="tmd" style="height:470px"></div>${veta('Podiel obcí s vlastným projektom od roku 2014, podľa počtu obyvateľov.', 1115)}`, p: S.pasma.map((r, i) => [STRED(`<b style="font-size:46px;color:#ffc04d">${cis(r.p)} %</b><br>${pasmo(r.n)}`), b[`d${i}`][0], b[`d${i}`][1] + 40, 30, '#fff']), zdroj: z },
        PONUKA,
      ],
      kontrola: S.pocet > 2880 && S.pasma.every((r, i, x) => !i || r.p > x[i - 1].p),
      text: `Číslo pre samosprávu: ${cis(S.p)} %\n\nToľko obcí a miest získalo od roku 2014 aspoň jeden projekt z eurofondov, v ktorom je prijímateľom sama obec. Je ich ${cis(S.ma)} z ${cis(S.pocet)}.\n\nS veľkosťou obce podiel rastie:\n${S.pasma.map((r) => `• ${r.n} obyvateľov: ${cis(r.p)} %`).join('\n')}\n\nRátame obdobia 2014 – 2020 a 2021 – 2027. Projekty škôl, firiem či združení v obci v čísle nie sú.\n\nMá vaša obec za sebou eurofondový projekt?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: ITMS a Kohesio (Európska komisia), počet obyvateľov Štatistický úrad SR, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #eurofondy`,
      popisy: [`Vlastný projekt z eurofondov má ${cis(m.p)} % obcí do 500 ľudí a ${cis(v.p)} % obcí od 5 000 ľudí.`, `Podľa počtu obyvateľov: ${S.pasma.map((r) => `${r.n} ${cis(r.p)} %`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  'najkratsie-nazvy-obci': (D) => {
    const z = 'Zdroj: ŠÚ SR, zoznam obcí', d = D.dlhe[0].n ?? D.dlhe[0];
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-naz-1'), nadpis: 'Ktorá obec má najdlhší<br>a ktorá najkratší názov?', velkost: 66, html: `<div class="tmd" style="height:430px"></div>${velke('27', `znakov má názov ${d} aj s medzerami`, { v: 160, y: 1050, f: '#ffc04d', tien: 110 })}`, zdroj: z },
        { typ: 'g', obr: obr('j3-naz-2'), nadpis: `Tri písmená stačia<br>${D.kratkych} obciam`, velkost: 72, html: `<div class="tmd" style="height:430px"></div>${veta(`Na rozcestníku je ${D.kratke.length} názvov, lebo jeden z nich majú dve obce. Kratší názov než tri písmená nemá žiadna.`, 1070)}`, zdroj: z },
      ],
      kontrola: d === 'Jastrabie pri Michalovciach' && d.length === 27 && D.kratkych === 24 && D.kratke.length === 23,
      text: `Ktorá obec má najdlhší názov a ktorá najkratší?\n\nNajdlhší: ${d}, 27 znakov aj s medzerami.\n\nNajkratší: tri písmená má hneď ${D.kratkych} obcí. Názvov je len ${D.kratke.length}, jeden majú dve obce:\n${D.kratke.join(', ')}\n\nV ktorej z nich si už bol?\n\nZdroj: Štatistický úrad SR, zoznam obcí, vlastný výpočet`,
      tagy: `${TAGY} #obec #nazvyobci`,
      popisy: [`Tabuľa s názvom ${d} a malá tabuľa s názvom Iňa. Najdlhší názov má 27 znakov.`, `Rozcestník s názvami: ${D.kratke.join(', ')}.`],
    };
  },
  'samosprava-kanalizacia': (D) => {
    const S = D.samosprava.kanal, b = body('j3-kan-2'), z = `Zdroj: ŠÚ SR, sčítanie ${S.rok}`;
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('j3-kan-1'), dalej: 'Potiahnite →', nadpis: 'V koľkých obciach nemá<br>kanalizáciu ani jeden dom?', velkost: 66, html: SERIA.replace('top:352px', 'top:912px') + velke(cis(S.nula), `obcí z ${cis(S.pocet)}. Pri sčítaní v roku ${S.rok} tam nebol na sieť pripojený žiadny dom.`, { v: 160, y: 1050, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('j3-kan-2'), dalej: 'Potiahnite →', nadpis: 'Kde je vaša obec?', velkost: 80, html: '<div class="tmd" style="top:0;bottom:auto;height:420px;background:linear-gradient(#070b16 78%,#070b1600)"></div>' + veta('Domy s prípojkou v prostrednej obci, podľa počtu obyvateľov.', 1115), p: S.pasma.map((r, i) => [STRED(`<b style="font-size:46px;color:#8fe0ff">${cis(r.v, r.v && r.v < 1 ? 1 : 0)} %</b><br>${pasmo(r.n)}`), b[`d${i}`][0], b[`d${i}`][1] + 40, 30, '#fff']), zdroj: z },
        PONUKA,
      ],
      kontrola: S.pocet === 2885 && S.nula === 1315 && S.pasma.every((r, i, x) => !i || r.v > x[i - 1].v),
      text: `Číslo pre samosprávu: ${cis(S.nula)} obcí\n\nToľko obcí nemalo pri sčítaní v roku ${S.rok} ani jeden dom pripojený na kanalizačnú sieť. Je to ${cis((100 * S.nula) / S.pocet)} % z ${cis(S.pocet)} obcí a miest.\n\nPodiel domov s prípojkou v prostrednej obci:\n${S.pasma.map((r) => `• ${r.n} obyvateľov: ${cis(r.v, r.v ? 1 : 0)} %`).join('\n')}\n\nDomy so žumpou alebo vlastnou čističkou do čísla nepatria. Odvtedy mohla sieť v niektorých obciach pribudnúť.\n\nAko je na tom vaša obec?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Štatistický úrad SR, sčítanie obyvateľov, domov a bytov ${S.rok}, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #kanalizacia`,
      popisy: [`Rez ulicou s kanalizáciou. Bez jediného pripojeného domu bolo ${cis(S.nula)} obcí.`, `Podiel domov s prípojkou podľa počtu obyvateľov: ${S.pasma.map((r) => `${r.n} ${cis(r.v, 1)} %`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  'mesta-bez-kina': (D) => {
    const K = D.kina, b = body('j3-kin-2'), z = `Zdroj: ŠÚ SR, ${K.rok}`, x = (n) => K.top.find((o) => o.n === n);
    const m = popisy([['Bratislava', 90, -190], ['Banská Bystrica', -90, -230], ['Košice', 40, 190], ['Prešov', 60, -220]].map(([n, dx, dy]) => [`${n} <b>${x(n).v}</b>`, b[n], dx, dy, 34, '#ffd27a']));
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-kin-1'), nadpis: 'Koľko miest nemá kino?', velkost: 80, html: velke(cis(K.bez), `zo ${cis(K.miest)} miest. Kino má pritom aj ${K.dediny.length} obcí, ktoré mestom nie sú.`, { v: 170, y: 1060, f: '#ffc04d', tien: 100 }), zdroj: z },
        { typ: 'g', obr: obr('j3-kin-2'), nadpis: `${cis(K.spolu)} kín v ${cis(K.obci)} mestách<br>a obciach`, velkost: 72, p: m.p, html: m.html + veta('Svetielko je mesto alebo obec s kinom, červené sú obce bez štatútu mesta.', 1090), zdroj: z },
      ],
      kontrola: K.spolu === 131 && K.obci === 92 && K.bez === 61 && K.miest === 141 && K.dediny.length === 12,
      text: `Koľko miest na Slovensku nemá kino?\n\n${K.bez} zo ${K.miest}. V roku ${K.rok} fungovalo na Slovensku ${K.spolu} kín v ${K.obci} mestách a obciach.\n\nNajviac ich má Bratislava (${x('Bratislava').v}), po ${x('Košice').v} majú Banská Bystrica, Košice a Prešov.\n\nKino však majú aj obce, ktoré mestom nie sú:\n${K.dediny.join(', ')}\n\nKde si bol v kine naposledy?\n\nZdroj: Štatistický úrad SR, ${K.rok}`,
      tagy: `${TAGY} #kino #film #kultura`,
      popisy: [`Kinosála s divákmi. Kino nemá ${K.bez} zo ${K.miest} miest.`, `Mapa miest a obcí s kinom. Bratislava ${x('Bratislava').v}, Banská Bystrica, Košice a Prešov po ${x('Košice').v}.`],
    };
  },
  // Normy kvality služieb ŽSR 2026: absolútne plnenie grafikonu osobnej dopravy 90,03 % (2025) a 87,27 % (2024). Správa hranicu meškania v minútach neuvádza.
  'otazka-vlaky-nacas': () => {
    const z = 'Zdroj: ŽSR, Normy kvality služieb 2026';
    return {
      snimky: [
        { typ: 'g', obr: obr('o-vlaky-1'), nadpis: 'Chodia vlaky na Slovensku<br>načas?', velkost: 70, html: OTAZKY, zdroj: z },
        { typ: 'g', obr: obr('o-vlaky-2'), nadpis: 'Väčšinou áno, no asi<br>každý desiaty nie', velkost: 72, html: OTAZKY + `<div class="tmd" style="height:300px;background:linear-gradient(#03050900,#030509e8 40%)"></div>` + `<div style="left:72px;top:1130px;width:936px;font-size:35px;line-height:1.28;font-weight:700">Osobné vlaky v roku 2025: grafikon dodržaný na 90,03\u00a0%. O rok skôr to bolo 87,27\u00a0%.</div>`, zdroj: z },
        VYZVA,
      ],
      kontrola: true,
      text: `Pýtate sa, čísla odpovedajú: chodia vlaky na Slovensku načas?\n\nGrafikon osobnej dopravy sa v roku 2025 plnil na 90,03 %, teda asi 90 vlakov zo 100 išlo podľa plánu.\n\n• 2024: 87,27 %\n• 2025: 90,03 %\n\nČíslo zahŕňa meškania zo všetkých príčin. Ak sa rátajú len tie, za ktoré zodpovedajú samotné Železnice SR, plnenie bolo 96,71 %.\n\nSpráva neuvádza, od koľkých minút sa vlak považuje za meškajúci.\n\nAká je tvoja skúsenosť? A čo by si chcel vedieť o svojom meste? Napíš do komentára.\n\nZdroj: Železnice Slovenskej republiky, Normy kvality služieb 2026`,
      tagy: `${TAGY} #vlaky #zeleznice #cestovanie`,
      popisy: ['Školská tabuľa s nakresleným vlakom a otázkou, či chodia vlaky načas.', 'Zo 100 vláčikov na tabuli je 90 bielych a 10 červených. Grafikon osobnej dopravy sa v roku 2025 plnil na 90,03 %.', 'Výzva: napíš do komentára, čo by si chcel vedieť o svojom meste.'],
    };
  },
  'vysokoskolaci-krajske-mesta': (D) => {
    const V = D.vysoke, a = V[0], zad = V.at(-1), b = body('j3-vys-1'), c = body("j3-vys-2"), h = 295, z = 'Zdroj: ŠÚ SR, sčítanie 2021', p = (o) => `${cis(o.v, 1)} %`;
    return {
      snimky: [
        { typ: 'g', obr: obr('j3-vys-1'), hore: h, nadpis: 'Kde žije najviac<br>vysokoškolákov?', velkost: 76, p: V.map((o, i) => [STRED(`${o.n}<br><b>${p(o)}</b>`), b[`h${i}`][0], b[`h${i}`][1] - h - [96, 96, 96, 92, 0, 92, 0, 0][i], 27, i ? '#fff' : '#ffc04d', 1]), html: veta('Podiel obyvateľov s vysokou školou v krajských mestách.', 1110), zdroj: z },
        { typ: 'g', obr: obr('j3-vys-2'), nadpis: 'Zo 100 obyvateľov<br>má vysokú školu', velkost: 76, p: [a, zad].map((o, i) => [STRED(`${o.n}<br><b>${cis(o.v)}</b>`), c[o.n][0], c[o.n][1] + 44, 50, i ? '#8fe0ff' : '#ffc04d']), html: veta('Medzi prvým a posledným krajským mestom je rozdiel dvanástich ľudí zo sto.', 1125), zdroj: z },
      ],
      kontrola: V.length === 8 && a.n === 'Bratislava' && zad.n === 'Trnava' && Math.round(a.v) === 37 && Math.round(a.v - zad.v) === 12,
      text: `V ktorom krajskom meste žije najviac vysokoškolákov?\n\nPodiel obyvateľov s vysokoškolským vzdelaním:\n${zoznam(V, p)}\n\nRátajú sa ľudia s trvalým pobytom, nie študenti na internátoch.\n\nPrekvapilo ťa poradie?\n\nZdroj: Štatistický úrad SR, sčítanie obyvateľov 2021`,
      tagy: `${TAGY} #vzdelanie #vysokaskola`,
      popisy: [`Stohy kníh pre krajské mestá: ${V.map((o) => `${o.n} ${p(o)}`).join(', ')}.`, `Zo 100 obyvateľov má vysokú školu v Bratislave ${cis(a.v)}, v Trnave ${cis(zad.v)}.`],
    };
  },
  // Január 18. až 24., scény januar-4.py a tabula.py
  'pamiatky': (D) => {
    const P = D.pamiatky, o = P.viacNezLudi[0], b = body('j4-pam-2'), T = P.top.slice(0, 6), z = 'Zdroj: MK SR, register pamiatok (2019)';
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-pam-1'), nadpis: 'Dedina, kde je viac<br>pamiatok než ľudí', velkost: 80, html: velke(cis(o.v), `pamiatkových objektov má Osturňa. Ľudí v nej žije ${cis(o.obyv)}.`, { v: 170, y: 1050, f: '#ffc04d', tien: 120 }), zdroj: z },
        { typ: 'g', obr: obr('j4-pam-2'), nadpis: 'Kde ich je najviac', velkost: 88, p: T.map((x, i) => [STRED(`${x.n.replace(' ', '<br>')}<br><b>${cis(x.v)}</b>`), i ? b[`d${i}`][0] : 172, i > 1 ? b[`d${i}`][1] + (x.n.includes(' ') ? 82 : 64) : 405, i > 1 ? 34 : 42, i === 5 ? '#ffc04d' : '#fff', 1]), html: veta('Jeden domček je dvadsať objektov.', 1168), zdroj: z },
      ],
      kontrola: P.viacNezLudi.length === 1 && o.n === 'Osturňa' && T.map((x) => x.n).join() === 'Bratislava,Košice,Levoča,Prešov,Banská Bystrica,Osturňa',
      text: `V ktorej obci je viac pamiatok než ľudí?\n\nV Osturni v okrese Kežmarok. Má ${cis(o.v)} pamiatkových objektov a ${cis(o.obyv)} obyvateľov. Sú to najmä drevenice, ktoré tvoria pamiatkovú rezerváciu ľudovej architektúry.\n\nNajviac pamiatkových objektov majú:\n${T.map((x, i) => `${i + 1}. ${x.n}: ${cis(x.v)}`).join('\n')}\n\nV celej krajine ich je ${cis(P.spolu)} v ${cis(P.obci)} obciach a mestách. Osturňa je jediná, kde ich je viac než ľudí.\n\nKtorú pamiatku by si ukázal kamarátom?\n\nZdroj: Ministerstvo kultúry SR, register nehnuteľných pamiatok (stav k 19. 12. 2019), obyvatelia ŠÚ SR ${D.rokObyv}`,
      tagy: `${TAGY} #osturna #pamiatky #drevenice`,
      popisy: [`Drevenice s kostolom pod horami. Osturňa má ${o.v} pamiatkových objektov a ${o.obyv} obyvateľov.`, `Najviac pamiatkových objektov: ${T.map((x) => `${x.n} ${cis(x.v)}`).join(', ')}.`],
    };
  },
  'samosprava-novorodenci': (D) => {
    const N = D.novorodenci, z = `Zdroj: ŠÚ SR, ${N.rok}`, m = N.pasma[0], b = body('j4-nov-2');
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('j4-nov-1'), dalej: 'Potiahnite →', nadpis: 'V koľkých obciach sa<br>nenarodilo žiadne dieťa?', velkost: 72, html: SERIA.replace('top:352px', 'top:912px') + velke(cis(N.bez), `obcí z ${cis(N.pocet)} bolo v roku ${N.rok} bez jediného novorodenca.`, { v: 160, y: 1050, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('j4-nov-2'), dalej: 'Potiahnite →', nadpis: 'Týka sa to<br>najmenších obcí', velkost: 80, html: velke(`${cis(m.p)} %`, `obcí do 500 obyvateľov. Od 500 do 999 obyvateľov je to ${cis(N.pasma[1].p, 1)} %, vo väčších obciach nula.`, { v: 150, y: 1050, f: '#8fe0ff', tien: 60 }), zdroj: z },
        PONUKA,
      ],
      kontrola: N.bez === 264 && N.pocet === 2885 && Math.round(m.p) === 23 && N.pasma.slice(2).every((x) => !x.ma) && N.najvacsia.o < 1000 && Object.keys(b).length > 0,
      text: `Číslo pre samosprávu: ${N.bez} obcí\n\nV toľkých obciach sa v roku ${N.rok} nenarodilo žiadne dieťa. V roku 2016 ich bolo ${N.pred[2016]}, v roku 2020 klesli na ${N.pred[2020]}.\n\nPodiel obcí bez novorodenca podľa počtu obyvateľov:\n• do 500: ${cis(m.p, 1)} % (${m.ma} z ${cis(m.pocet)})\n• 500 až 999: ${cis(N.pasma[1].p, 1)} % (${N.pasma[1].ma} zo ${cis(N.pasma[1].pocet)})\n• 1 000 a viac: žiadna\n\nV malej obci sa počet narodených medzi rokmi prirodzene mení. Pri plánovaní škôlky či školy preto viac povie súčet za niekoľko rokov.\n\nKoľko detí pribudlo vo vašej obci?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Štatistický úrad SR, narodení podľa trvalého pobytu ${N.rok}, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #demografia`,
      popisy: [`Zasnežená dedina s prázdnym bocianím hniezdom. Bez novorodenca bolo ${N.bez} obcí.`, `Dediny s bocianmi a jedna s prázdnym hniezdom. Do 500 obyvateľov je bez novorodenca ${cis(m.p, 1)} % obcí.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  'firmy-na-obyvatela': (D) => {
    const F = D.firmy, T = F.top.slice(0, 5), b = body('j4-fir-2'), z = `Zdroj: ŠÚ SR, ${F.rok}`, l = (v) => cis(v, 1);
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-fir-1'), nadpis: 'Kde pripadá firma<br>na každých päť ľudí?', velkost: 78, html: velke(l(T[0].ludi), 'obyvateľa na jednu firmu má Štúrovo, najmenej z miest a obcí nad 5 000 ľudí', { v: 170, y: 1060, f: '#ffc04d', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('j4-fir-2'), nadpis: 'Obyvateľov<br>na jednu firmu', velkost: 84, p: [...T, { n: 'Slovensko', ludi: F.ludiSR }].map((o, i) => [`${o.n} <b>${l(o.ludi)}</b>`, i < 5 ? 850 : 850, i < 5 ? b[`k${i}`][1] : b.d5[1] + 62, i < 5 ? 31 : 42, i ? (i === 5 ? '#ffc04d' : '#fff') : '#ffd27a', 1]), html: veta('Mestá a obce nad 5 000 obyvateľov, firmy zapísané ako právnické osoby.', 1120), zdroj: z },
      ],
      kontrola: T.map((o) => o.n).join() === 'Štúrovo,Bratislava,Komárno,Žilina,Banská Bystrica' && Math.round(F.ludiSR) === 19,
      text: `Ktoré mesto má najviac firiem na počet ľudí?\n\nŠtúrovo, ak porovnáme mestá a obce nad 5 000 obyvateľov. Na jednu firmu tam pripadá ${l(T[0].ludi)} obyvateľa, v Bratislave ${l(T[1].ludi)} a v celej krajine ${l(F.ludiSR)}.\n\nObyvateľov na jednu firmu:\n${T.map((o, i) => `${i + 1}. ${o.n}: ${l(o.ludi)}`).join('\n')}\n\nRátajú sa ziskové firmy zapísané ako právnické osoby podľa sídla, nie živnostníci. Firma môže mať v meste len adresu a pracovať inde.\n\nSpolu ich v roku ${F.rok} bolo ${cis(F.spolu)}, v roku ${F.rokPred} ${cis(F.pred)}.\n\nTipoval by si Štúrovo?\n\nZdroj: Štatistický úrad SR, ziskovo orientované právnické osoby ${F.rok}, vlastný výpočet`,
      tagy: `${TAGY} #sturovo #firmy #podnikanie`,
      popisy: [`Štúrovo s výhľadom na baziliku za Dunajom. Na firmu pripadá ${l(T[0].ludi)} obyvateľa.`, `Obyvateľov na jednu firmu: ${T.map((o) => `${o.n} ${l(o.ludi)}`).join(', ')}, Slovensko ${l(F.ludiSR)}.`],
    };
  },
  'samosprava-kniznice': (D) => {
    const K = D.kniznice, b = body('j4-kni-2'), z = `Zdroj: ŠÚ SR, ${K.rok}`, bez = K.pocet - K.ma;
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('j4-kni-1'), dalej: 'Potiahnite →', nadpis: 'Koľko obcí má<br>knižnicu?', velkost: 88, html: SERIA.replace('top:352px', 'top:912px') + velke(cis(K.ma), `obcí a miest z ${cis(K.pocet)}. Je to ${cis((100 * K.ma) / K.pocet)} zo 100.`, { v: 160, y: 1050, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('j4-kni-2'), dalej: 'Potiahnite →', nadpis: 'Čím menšia obec,<br>tým menej knižníc', velkost: 80, p: K.pasma.map((r, i) => [STRED(`<b style="font-size:48px;color:#8fe0ff">${cis(r.p)} %</b><br>${pasmo(r.n)}`), b[`d${i}`][0], b[`d${i}`][1] + 100, 30, '#fff']), html: veta('Podiel obcí s knižnicou podľa počtu obyvateľov.', 1130), zdroj: z },
        PONUKA,
      ],
      kontrola: K.ma === 1179 && K.pasma.every((r, i, x) => !i || r.p > x[i - 1].p),
      text: `Číslo pre samosprávu: ${cis(K.ma)} knižníc\n\nToľko obcí a miest malo v roku ${K.rok} aspoň jednu knižnicu. V ${cis(bez)} nebola žiadna.\n\nPodiel obcí s knižnicou podľa počtu obyvateľov:\n${K.pasma.map((r) => `• ${r.n}: ${cis(r.p)} %`).join('\n')}\n\nŠkolské knižnice do čísla nepatria.\n\nMáte vo vašej obci knižnicu? A chodia do nej ľudia?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Štatistický úrad SR, ${K.rok}, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #kniznica`,
      popisy: [`Čitáreň obecnej knižnice. Knižnicu má ${cis(K.ma)} obcí a miest.`, `Podiel obcí s knižnicou: ${K.pasma.map((r) => `${r.n} ${cis(r.p)} %`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  'najrusnejsie-stanice': (D) => {
    const S = D.stanice, T = S.top.slice(0, 5), b = body('j4-vla-2'), z = 'Zdroj: ŽSR, cestovný poriadok 2027', den = S.den.split('-').reverse().map(Number).join('. ');
    return {
      snimky: [
        { typ: 'g', obr: obr('j4-vla-1'), nadpis: 'Ktorá stanica je<br>najrušnejšia?', velkost: 88, html: velke(cis(T[0].v), 'vlakov za jeden pracovný deň má Bratislava hlavná stanica', { v: 180, y: 1050, f: '#ffc04d', tien: 110 }), zdroj: z },
        { typ: 'g', obr: obr('j4-vla-2'), nadpis: 'Vlaky za jeden<br>pracovný deň', velkost: 84, p: T.map((o, i) => [`${o.n} <b>${o.v}</b>`, i ? 890 : 840, b[`k${i}`][1] - (i ? 0 : 75), 32, i ? '#fff' : '#ffc04d', 1]), html: veta('Jeden vozeň je dvadsať vlakov.', 1120), zdroj: z },
      ],
      kontrola: T[0].v === 407 && T[1].v === T[2].v && T.map((o) => o.n).join() === 'Bratislava,Trnava,Žilina,Košice,Nové Zámky',
      text: `Na ktorej stanici zastaví najviac vlakov?\n\nNa hlavnej stanici v Bratislave. Podľa cestovného poriadku ich tam je ${T[0].v} za bežný pracovný deň, teda v priemere jeden každé tri a pol minúty.\n\nNajviac osobných vlakov za deň:\n${S.top.slice(0, 8).map((o) => `• ${o.st}: ${o.v}`).join('\n')}\n\nZ každého mesta je v zozname len jeho najrušnejšia stanica. Rátajú sa vlaky, ktoré v stanici zastavia, aj tie, čo tam končia.\n\nZ ktorej stanice cestuješ najčastejšie?\n\nZdroj: ŽSR, cestovný poriadok 2027, streda ${den}, vlastný výpočet`,
      tagy: `${TAGY} #vlaky #stanica #cestovanie`,
      popisy: [`Večerná stanica so štyrmi vlakmi. Bratislava hlavná stanica má ${T[0].v} vlakov za deň.`, `Vlaky za deň: ${T.map((o) => `${o.n} ${o.v}`).join(', ')}.`],
    };
  },
  'otazka-petrzalka': (D) => {
    const P = D.petrzalka, r = [1993, 2001, 2011, 2025], z = 'Zdroj: Štatistický úrad SR';
    return {
      snimky: [
        { typ: 'g', obr: obr('o-petrzalka-1'), nadpis: 'Je v Petržalke menej ľudí<br>než kedysi?', velkost: 72, html: OTAZKY, zdroj: z },
        { typ: 'g', obr: obr('o-petrzalka-2'), nadpis: 'Ubudlo asi 15 000 ľudí,<br>najviac po roku 2001', velkost: 72, html: OTAZKY + `<div class="tmd" style="height:300px;background:linear-gradient(#03050900,#030509e8 40%)"></div>` + `<div style="left:72px;top:1130px;width:936px;font-size:35px;line-height:1.28;font-weight:700">Obyvatelia s trvalým pobytom. Od roku 2021 čísla vychádzajú z nového sčítania.</div>`, zdroj: z },
        VYZVA,
      ],
      kontrola: P[1993] === 127544 && P[2001] === 124149 && P[2011] === 105763 && P[2025] === 112118 && Math.round((P[1993] - P[2025]) / 1000) === 15,
      text: `Pýtate sa, čísla odpovedajú: vyľudňuje sa Petržalka?\n\nOproti roku 1993 v nej žije o ${cis(P[1993] - P[2025])} ľudí menej. Najviac ich ubudlo medzi rokmi 2001 a 2011.\n\n${r.map((x) => `• ${x}: ${cis(P[x])}`).join('\n')}\n\nPozor na skok v novších číslach: v roku 2020 ich bolo ${cis(P[2020])} a v roku 2021 už ${cis(P[2021])}. Štatistici vtedy prešli na výsledky nového sčítania, takže skok neznamená, že sa sem toľko ľudí prisťahovalo.\n\nRátajú sa len ľudia s trvalým pobytom, nájomníci bez neho v čísle nie sú.\n\nČo by si chcel vedieť o svojom meste alebo štvrti? Napíš otázku do komentára.\n\nZdroj: Štatistický úrad SR, stav k 31. 12.`,
      tagy: `${TAGY} #petrzalka #bratislava #obyvatelia`,
      popisy: ['Školská tabuľa s panelákmi, mostom a otázkou, či sa Petržalka vyľudňuje.', `Obyvatelia Petržalky: ${r.map((x) => `${x} ${cis(P[x])}`).join(', ')}.`, 'Výzva: napíš do komentára, čo by si chcel vedieť o svojom meste.'],
    };
  },
  // Náhrada za bratislava-ci-budapest, scény n1.py. Termíny musia sedieť s data/prazdniny.json.
  'jarne-prazdniny': () => {
    const J = JSON.parse(fs.readFileSync(new URL('../data/prazdniny.json', import.meta.url), 'utf8')).roky.find((r) => r.skolsky_rok === '2026/2027').obdobia.filter((o) => o.nazov === 'Jarné prázdniny'), z = 'Zdroj: Ministerstvo školstva SR', b = body('n1-jar-2');
    return {
      snimky: [
        { typ: 'g', obr: obr('n1-jar-1'), nadpis: 'Kedy sú jarné prázdniny<br>v tvojom kraji?', velkost: 76, html: `<div class="tmd" style="height:420px;background:linear-gradient(#03050900,#030509e8 55%)"></div>` + veta('Kraje majú tri rôzne termíny.', 1090), zdroj: z },
        { typ: 'g', obr: obr('n1-jar-2'), nadpis: 'Tri termíny,<br>tri skupiny krajov', velkost: 84, html: [['#4db4ff', '15. až 19. 2.', 'Banskobystrický, Žilinský, Trenčiansky'], ['#ffa24d', '22. až 26. 2.', 'Košický, Prešovský'], ['#b98cff', '1. až 5. 3.', 'Bratislavský, Trnavský, Nitriansky']].map(([f, d, k], i) => `<div style="left:72px;top:${905 + i * 105}px;width:940px;font-size:32px;line-height:1.15;font-weight:700"><span style="position:static;color:${f};font-size:46px">${d}</span><br>${k}</div>`).join(''), zdroj: z },
      ],
      kontrola: J.map((o) => `${o.od} ${o.do} ${o.kraje.map((k) => k.slice(0, 2)).sort().join()}`).join('|') === '2027-02-15 2027-02-19 Ba,Tr,Ži|2027-02-22 2027-02-26 Ko,Pr|2027-03-01 2027-03-05 Br,Ni,Tr',
      text: `Plánuješ lyžovačku alebo dovolenku s deťmi? Jarné prázdniny 2027 majú kraje v troch termínoch:\n\n• 15. až 19. februára: Banskobystrický, Žilinský a Trenčiansky kraj\n• 22. až 26. februára: Košický a Prešovský kraj\n• 1. až 5. marca: Bratislavský, Trnavský a Nitriansky kraj\n\nV ktorom termíne máš prázdniny ty?\n\nZdroj: Ministerstvo školstva, výskumu, vývoja a mládeže SR, školský rok 2026/2027`,
      tagy: `${TAGY} #jarneprazdniny #skola #rodicia`,
      popisy: ['Deti na lyžiach a sánkach v zasneženej dedine, otázka, kedy sú jarné prázdniny v tvojom kraji.', 'Mapa krajov v troch farbách. 15. až 19. 2. Banskobystrický, Žilinský, Trenčiansky, 22. až 26. 2. Košický, Prešovský, 1. až 5. 3. Bratislavský, Trnavský, Nitriansky.'],
    };
  },

  // 25. až 31. januára 2027 (scény januar-5*.py)
  'samosprava-80': (D) => {
    const S = D.samosprava.stari, zo = Math.round((100 * S.ludi) / S.obyv), b = body('j5-star-2'), z = `Zdroj: ŠÚ SR, ${S.rok}`;
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('j5-star-1'), dalej: 'Potiahnite →', nadpis: 'Koľko vašich obyvateľov<br>má osemdesiat a viac?', velkost: 72, html: SERIA.replace('top:352px', 'top:912px') + velke(`${zo} zo 100`, `Na Slovensku je to ${cis(Math.floor(S.ludi / 1000))}-tisíc ľudí.`, { v: 130, y: 1055, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('j5-star-2'), dalej: 'Potiahnite →', nadpis: 'Najviac ich majú<br>najmenšie obce', velkost: 80, html: veta('Toľko ľudí na tisíc obyvateľov žije v prostrednej obci danej veľkosti.', 1115), p: S.pasma.map((r, i) => [STRED(`<b style="font-size:46px;color:#ffc04d">${cis(r.v)}</b><br>${pasmo(r.n)}`), b[`d${i}`][0], b[`d${i}`][1] + 60, 29, '#fff']), zdroj: z },
        PONUKA,
      ],
      kontrola: zo === 4 && S.pasma.every((r, i) => !i || r.v < S.pasma[0].v),
      text: `Číslo pre samosprávu: ${zo} zo 100\n\nToľko obyvateľov Slovenska má osemdesiat a viac rokov. Spolu ich je ${cis(S.ludi)}, z toho ${cis(S.zien)} žien.\n\nNa tisíc obyvateľov ich v prostrednej obci žije:\n${S.pasma.map((r) => `• ${r.n} obyvateľov: ${cis(r.v)}`).join('\n')}\n\nČíslo pomáha pri plánovaní opatrovateľskej služby, rozvozu obedov aj bezbariérových chodníkov.\n\nKoľko ich žije u vás?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Štatistický úrad SR, vekové skupiny ${S.rok}, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #seniori`,
      popisy: [`Sto obyvateľov na námestí, ${zo} z nich majú osemdesiat a viac rokov.`, `Ľudia vo veku 80 a viac rokov na tisíc obyvateľov podľa veľkosti obce: ${S.pasma.map((r) => `${r.n} ${cis(r.v)}`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  'styri-lucky': (D) => {
    const M = D.menovci, L = M.top.find((x) => x.n === 'Lúčka').obce, b = body('j5-luc-1'), c = body('j5-luc-2'), z = `Zdroj: ŠÚ SR, ${D.rokObyv}`;
    const kde = { 'L-Sabinov': [-80, -150], 'L-Svidník': [-40, 290], 'L-Rožňava': [-90, 200], 'L-Levoča': [-190, 70], 'P-Žilina': [-40, -110], 'P-Sobrance': [-10, 230], 'P-Humenné': [20, 145], 'P-Bardejov': [40, -145] };
    const m = popisy(Object.entries(kde).map(([k, [x, y]]) => [k.slice(2), c[k], x, y, 29, k[0] === 'L' ? '#ffc04d' : '#5fd6ff']));
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-luc-1'), nadpis: 'Štyri obce,<br>jedno meno', velkost: 84, html: veta('Pri Lúčke musíš vždy povedať aj okres.', 1130), p: L.map((o, i) => [STRED(`okres ${o.okr}<br><b>${cis(o.obyv)} ľudí</b>`), b[`d${i}`][0], b[`d${i}`][1] + (i < 2 ? -12 : 45), 29, '#fff']), zdroj: z },
        { typ: 'g', obr: obr('j5-luc-2'), nadpis: '<span style="position:static;color:#ffc04d">Lúčka</span> aj <span style="position:static;color:#5fd6ff">Porúbka</span><br>sú na mape štyrikrát', velkost: 72, p: m.p, html: m.html + veta(`Rovnaký názov ako iná obec má spolu ${M.obci} slovenských obcí.`, 1080), zdroj: z },
      ],
      kontrola: M.top.length === 2 && L.length === 4 && M.nazvov === 95 && M.obci === 205,
      text: `Na Slovensku sú štyri obce s názvom Lúčka a štyri s názvom Porúbka.\n\nLúčka:\n${L.map((o) => `• okres ${o.okr}, ${cis(o.obyv)} obyvateľov`).join('\n')}\n\nPorúbka:\n${M.top.find((x) => x.n === 'Porúbka').obce.map((o) => `• okres ${o.okr}, ${cis(o.obyv)} obyvateľov`).join('\n')}\n\nNie sú samé. Rovnaký názov ako iná obec má ${M.obci} z ${cis(D.obci)} slovenských obcí.\n\nPoznáš obec, ktorú si ľudia pletú s inou?\n\nZdroj: Štatistický úrad SR, obyvatelia k 31. 12. ${D.rokObyv}, vlastný výpočet`,
      tagy: `${TAGY} #lucka #porubka #obec`,
      popisy: [`Štyri dediny s tabuľou Lúčka: ${L.map((o) => `okres ${o.okr} ${cis(o.obyv)} obyvateľov`).join(', ')}.`, 'Mapa Slovenska so štyrmi Lúčkami a štyrmi Porúbkami.'],
    };
  },
  'samosprava-vodovod': (D) => {
    const S = D.samosprava.vodovod, b = body('j5-vodo-2'), z = `Zdroj: ŠÚ SR, sčítanie ${S.rok}`, nul = S.pasma.slice(0, 3).map((r) => r.nula);
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('j5-vodo-1'), dalej: 'Potiahnite →', nadpis: 'V koľkých obciach nemá<br>vodovod ani jeden dom?', velkost: 68, html: SERIA.replace('top:352px', 'top:912px') + velke(cis(S.nula), `obcí z ${cis(S.pocet)}. Pri sčítaní v roku ${S.rok} tam z verejnej siete nemal vodu žiadny dom.`, { v: 160, y: 1050, f: '#8fe0ff', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('j5-vodo-2'), dalej: 'Potiahnite →', nadpis: 'Najmenej domov s vodovodom<br>majú najmenšie obce', velkost: 64, html: veta('Domy s vodovodom v prostrednej obci', 1160), p: S.pasma.map((r, i) => [STRED(`<b style="font-size:46px;color:#8fe0ff">${cis(r.v)} %</b><br>${pasmo(r.n)}`), b[`d${i}`][0], b[`d${i}`][1] + 50, 29, '#fff']), zdroj: z },
        PONUKA,
      ],
      kontrola: S.nula === 220 && S.pocet === 2884 && S.pasma.slice(3).every((r) => r.nula === 0),
      text: `Číslo pre samosprávu: ${S.nula} obcí\n\nToľko obcí nemalo pri sčítaní v roku ${S.rok} ani jeden dom s vodou z verejného vodovodu. ${nul[0]} z nich má menej ako 500 obyvateľov.\n\nPodiel domov s vodou z verejnej siete v prostrednej obci:\n${S.pasma.map((r) => `• ${r.n} obyvateľov: ${cis(r.v)} %`).join('\n')}\n\nDomy s vlastnou studňou do čísla nepatria. Odvtedy mohla sieť v niektorých obciach pribudnúť.\n\nAko je na tom vaša obec?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Štatistický úrad SR, sčítanie obyvateľov, domov a bytov ${S.rok}, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #vodovod`,
      popisy: [`Dedina so studňou a ľuďmi s vedrami. Bez jediného domu na verejnom vodovode bolo ${S.nula} obcí.`, `Podiel domov s vodou z verejnej siete podľa veľkosti obce: ${S.pasma.map((r) => `${r.n} ${cis(r.v)} %`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  'sto-policok-slovenska': (D) => {
    const P = D.poda, h = 350, b = body('j5-pol-1'), c = body('j5-pol-2'), z = `Zdroj: ŠÚ SR, ${P.rok}`, p = P.p, x = (k) => Math.round(p[k]), mix = 100 - ['les', 'orna', 'ttp', 'zast', 'ost', 'voda'].reduce((s, k) => s + x(k), 0);
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-pol-1'), hore: h, nadpis: 'Keby malo Slovensko<br>sto políčok', velkost: 80, html: `<div class="tmd" style="height:330px;background:linear-gradient(#03050900,#030509e8 25%)"></div><div style="left:72px;top:1075px;width:936px;columns:2;column-gap:50px;font-size:36px;line-height:1.36;font-weight:700">${[['Les', x('les'), '#5fd38a'], ['Polia', x('orna'), '#ffc04d'], ['Lúky a pasienky', x('ttp'), '#a6e07a'], ['Zástavba', x('zast'), '#ffa08a'], ['Voda', x('voda'), '#7fc4ff'], ['Záhrady, sady a vinice', mix, '#e0b3ff']].map(([n, v, f]) => `<div style="position:static;display:flex;justify-content:space-between;break-inside:avoid"><span style="position:static">${n}</span><b style="position:static;color:${f}">${v}</b></div>`).join('')}</div>`, zdroj: z },
        { typ: 'g', obr: obr('j5-pol-2'), nadpis: 'Dva okresy,<br>dva svety', velkost: 84, p: [[STRED(`okres ${P.les.n}<br><b style="font-size:46px;color:#5fd38a">${Math.round(P.les.v)} políčok lesa</b>`), c[P.les.n][0], c[P.les.n][1] + 75, 34, '#fff'], [STRED(`okres ${P.orna.n}<br><b style="font-size:46px;color:#ffc04d">${Math.round(P.orna.v)} políčok polí</b>`), c[P.orna.n][0], c[P.orna.n][1] + 75, 34, '#fff']], html: veta('Prvé miesta v lesoch a v ornej pôde.', 1140), zdroj: z },
      ],
      kontrola: x('les') === 41 && x('orna') === 29 && x('ttp') === 17 && mix === 3 && P.les.n === 'Gelnica' && P.orna.n === 'Šaľa',
      text: `Rozdeľme Slovensko na sto rovnakých políčok. Čo na nich bude?\n\n• ${x('les')} lesov\n• ${x('orna')} polí\n• ${x('ttp')} lúk a pasienkov\n• ${x('zast')} zastavaných plôch\n• ${x('voda')} vody\n• ${mix} záhrad, sadov a viníc\n• ${x('ost')} ostatných plôch\n\nOkresy sa veľmi líšia. V okrese ${P.les.n} by lesy zabrali ${Math.round(P.les.v)} políčok, v okrese ${P.orna.n} polia až ${Math.round(P.orna.v)}.\n\nČo by na políčkach prevládalo u teba?\n\nZdroj: Štatistický úrad SR, výmera územia podľa katastra ${P.rok}, zaokrúhlené, vlastný výpočet`,
      tagy: `${TAGY} #les #polia #priroda`,
      popisy: [`Slovensko ako sto políčok: ${x('les')} lesov, ${x('orna')} polí, ${x('ttp')} lúk a pasienkov.`, `Okres ${P.les.n} má ${Math.round(P.les.v)} políčok lesa, okres ${P.orna.n} ${Math.round(P.orna.v)} políčok polí.`],
    };
  },
  'otazka-chodci': () => {
    const z = 'Zdroj: Polícia SR, 2025';
    return {
      snimky: [
        { typ: 'g', obr: obr('o-chodci-1'), nadpis: 'Koľko zrážok s chodcami<br>sa u nás stane za rok?', velkost: 72, html: NASA_OTAZKA, zdroj: z },
        { typ: 'g', obr: obr('o-chodci-2'), nadpis: 'V roku 2025 ich bolo 939.<br>Zomrelo 65 ľudí', velkost: 72, html: NASA_OTAZKA + `<div class="tmd" style="height:300px;background:linear-gradient(#03050900,#030509e8 40%)"></div><div style="left:72px;top:1130px;width:936px;font-size:37px;line-height:1.28;font-weight:700">Väčšina zrážok sa stala v obciach. Červení chodci na tabuli sú zrážky mimo obce.</div>`, zdroj: z },
        VYZVA_NASA,
      ],
      kontrola: Math.round((100 * 863) / 939) === 92,
      text: `Koľko zrážok s chodcami sa u nás stane za rok?\n\nV roku 2025 ich polícia zaznamenala 939, o 60 viac ako rok predtým. Zomrelo pri nich 65 ľudí a 167 sa ťažko zranilo.\n\n• v obciach: 863 zrážok, teda 92 zo 100\n• s dieťaťom: 191 zrážok\n\nZa tmy pomôže reflexný prvok na bunde alebo taške, vodič ťa zbadá skôr.\n\nKde by u vás pomohol priechod alebo lepšie svetlo? Napíš do komentára.\n\nZdroj: Ministerstvo vnútra SR, štatistika dopravnej nehodovosti za rok 2025`,
      tagy: `${TAGY} #chodci #doprava #bezpecnost`,
      popisy: ['Školská tabuľa s autom, priechodom a otázkou, koľko zrážok s chodcami sa stane za rok.', 'Zo 100 nakreslených chodcov je 92 bielych a 8 červených. V obciach sa v roku 2025 stalo 863 z 939 zrážok.', 'Výzva: napíš do komentára, čo by si chcel vedieť o svojom meste.'],
    };
  },
  'najvacsie-byty': (D) => {
    const B = D.byty, b = body('j5-izb-2'), z = 'Zdroj: ŠÚ SR, sčítanie 2021', dole = B.mesta.filter((o) => o.m2 === B.min.m2);
    return {
      snimky: [
        { typ: 'g', obr: obr('j5-izb-2'), nadpis: 'Ktoré mesto má najväčšie<br>byty a ktoré najmenšie?', velkost: 70, p: [[STRED(`<b style="font-size:54px;color:#ffc04d">${B.naj.m2} m²</b><br>${B.naj.n}`), b.naj[0], b.naj[1] + 60, 36, '#fff'], [STRED(`<b style="font-size:54px;color:#8fb4ff">${B.min.m2} m²</b><br>${B.min.n}`), b.min[0], b.min[1] + 60, 36, '#fff']], html: veta('Jeden štvorec je jeden meter štvorcový.', 1115), zdroj: z },
        { typ: 'g', obr: obr('j5-izb-1'), hore: 290, nadpis: 'Priemerný byt<br>na Slovensku', velkost: 88, html: velke(`${cis(Math.round(B.m2))} m²`, 'v priemere, rátame byty aj rodinné domy', { v: 160, y: 1050, f: '#ffc04d', tien: 90 }), zdroj: z },
      ],
      kontrola: Math.round(B.m2) === 92 && B.naj.n === 'Nesvady' && dole.map((o) => o.n).join() === 'Žiar nad Hronom,Čierna nad Tisou' && B.mesta.at(-1).m2 === B.min.m2,
      text: `Priemerný byt alebo rodinný dom na Slovensku má asi ${Math.round(B.m2)} m² a ${cis(B.izby, 1)} obytnej miestnosti.\n\nMestá s najväčšími bytmi:\n${B.mesta.slice(0, 3).map((o, i) => `${i + 1}. ${o.n}: ${o.m2} m²`).join('\n')}\n\nNajmenšie sú v mestách ${dole.map((o) => o.n).join(' a ')}, v oboch ${B.min.m2} m². V Bratislave je to ${B.mesta.find((o) => o.n === 'Bratislava').m2} m².\n\nRozhoduje najmä to, či v meste prevažujú rodinné domy alebo paneláky.\n\nKoľko miesta by ti stačilo?\n\nZdroj: Štatistický úrad SR, sčítanie obyvateľov, domov a bytov 2021, vlastný výpočet`,
      tagy: `${TAGY} #byvanie #byt #dom`,
      popisy: [`Dve podlahy zo štvorcov: ${B.naj.n} ${B.naj.m2} m², ${B.min.n} ${B.min.m2} m².`, `Byt s tromi izbami pri pohľade zhora. Priemerný byt alebo dom má asi ${Math.round(B.m2)} m².`],
    };
  },
  // Príspevky 1. až 14. 2. 2027 (scény februar-2.py a tabula.py)
  // Celoslovenské priemery z tlačovej správy NIVAM k T9 2026; t9.json má výsledky po školách, tie sú zatiaľ len za rok 2025.
  'devatiaci-matematika': () => {
    const T = { rok: 2026, mat: 55.9, sjl: 58.4 }, a = body('f2-t9b'), z = `Zdroj: NIVAM, Testovanie 9, ${T.rok}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('f2-t9a'), nadpis: 'Ako ide deviatakom<br>matematika?', velkost: 78, html: velke(`${cis(T.mat, 1)} %`, 'bola priemerná úspešnosť v celoslovenskom teste.', { v: 150, y: 1060, f: '#5ff0b0', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('f2-t9b'), nadpis: 'Slovenčina im šla<br>o trochu lepšie', velkost: 78, p: [[STRED(`<b style="font-size:84px;color:#8fd0ff">${cis(T.mat, 1)} %</b><br>matematika`), a.d0[0], a.d0[1] + 110, 42], [STRED(`<b style="font-size:84px;color:#ffc04d">${cis(T.sjl, 1)} %</b><br>slovenčina`), a.d1[0], a.d1[1] + 110, 42]], zdroj: z },
      ],
      kontrola: T.mat < T.sjl,
      text: `Ako ide deviatakom matematika?\n\nV Testovaní 9 v roku ${T.rok} dosiahli priemerne ${cis(T.mat, 1)} %. V slovenskom jazyku to bolo ${cis(T.sjl, 1)} %.\n\nTest píšu deviataci na celom Slovensku v ten istý deň. Percento hovorí, akú časť úloh žiaci priemerne vyriešili, nie je to známka.\n\nDnes majú školáci polročné prázdniny. Matematika alebo slovenčina, čo ti v škole išlo lepšie?\n\nZdroj: NIVAM, výsledky Testovania 9, ${T.rok}`,
      tagy: `${TAGY} #skola #matematika #deviataci`,
      popisy: [`Test so sto políčkami, ${Math.round(T.mat)} je správnych. Priemer z matematiky bol ${cis(T.mat, 1)} %.`, `Dva stĺpce kníh: matematika ${cis(T.mat, 1)} %, slovenčina ${cis(T.sjl, 1)} %.`],
    };
  },
  'samosprava-dane': (D) => {
    const S = D.dane, b = body('f2-dan2'), z = `Zdroj: účtovné závierky obcí, ${S.rok}`, l = S.pasma;
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('f2-dan1'), nadpis: 'Koľko dostane obec<br>z daní na obyvateľa?', velkost: 74, html: SERIA.replace('top:352px', 'top:985px') + velke(`${cis(S.v)} €`, `je prostredná hodnota ${cis(S.pocet)} obcí za rok ${S.rok}.`, { v: 150, y: 1075, f: '#ffc04d', tien: 130 }), zdroj: z },
        { typ: 'g', obr: obr('f2-dan2'), nadpis: 'Väčšia obec má na<br>obyvateľa viac z daní', velkost: 72, html: veta('Eurá na obyvateľa podľa počtu ľudí v obci, prostredná hodnota.', 1090), p: pasma5(l, b, (x) => `${cis(Math.round(x.v))} €`), zdroj: z },
        PONUKA,
      ],
      kontrola: Math.round(S.v) === 389 && l.map((x) => Math.round(x.v)).join() === '370,371,408,423,535',
      text: `Číslo pre samosprávu: ${cis(S.v)} € na obyvateľa\n\nToľko mala z daní v roku ${S.rok} prostredná slovenská obec. Najväčšiu časť tvorí podiel na dani z príjmov, zvyšok sú miestne dane.\n\nPodľa počtu obyvateľov:\n${l.map((x) => `• ${x.n}: ${cis(Math.round(x.v))} €`).join('\n')}\n\nPodielové dane sa rozdeľujú aj podľa veľkosti obce a počtu žiakov, preto vychádza väčším obciam na obyvateľa viac.\n\nKoľko pripadá na obyvateľa u vás?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Register účtovných závierok, daňové výnosy ${S.rok}, ${cis(S.pocet)} obcí, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #rozpocet`,
      popisy: [`Obecný úrad a kôpky mincí. Prostredná obec má z daní ${cis(S.v)} € na obyvateľa.`, `Stĺpce mincí podľa veľkosti obce: ${l.map((x) => `${x.n} ${cis(Math.round(x.v))} €`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  // Porovnanie mien zvolených starostov 2022 a 2026 (starosta2022.json a kraje), bez titulov; prepočet je v PR s touto témou.
  'samosprava-obhajili': () => {
    const V = [['do 500', 74], ['500 až 999', 71], ['1 000 až 1 999', 73], ['2 000 až 4 999', 67], ['5 000 a viac', 65]].map(([n, v]) => ({ n, v })), b = body('f2-sta2'), z = 'Zdroj: ŠÚ SR, voľby 2022 a 2026';
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('f2-sta1'), nadpis: 'Koľko starostov<br>obhájilo svoju funkciu?', velkost: 74, html: SERIA.replace('top:352px', 'top:1010px') + velke('72 zo 100', 'Zlatá reťaz zostala rovnakému človeku.', { v: 112, y: 1105, f: '#ffc04d', tien: 110 }), zdroj: z },
        { typ: 'g', obr: obr('f2-sta2'), nadpis: 'V malých obciach<br>sa mení menej', velkost: 78, html: veta('Podiel obcí, kde vo voľbách 2026 vyhral doterajší starosta.', 1090), p: pasma5(V, b, (x) => `${x.v} %`, true), zdroj: z },
        PONUKA,
      ],
      kontrola: Math.round((100 * 2048) / 2857) === 72,
      text: `Číslo pre samosprávu: ${cis(2048)} starostov\n\nToľko starostov a primátorov z porovnaných ${cis(2857)} obcí obhájilo vo voľbách v roku 2026 svoju funkciu. Je to 72 zo 100.\n\nPodľa počtu obyvateľov:\n${V.map((x) => `• ${x.n}: ${x.v} %`).join('\n')}\n\nPorovnali sme mená zvolených v rokoch 2022 a 2026. Kto si medzitým zmenil priezvisko, sa ráta ako nový.\n\nAko to dopadlo u vás?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Štatistický úrad SR, voľby do orgánov samosprávy obcí 2022 a 2026, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #volby`,
      popisy: ['Sto starostov, 72 z nich má zlatú reťaz a svieti pod nimi kruh. Toľko ich obhájilo funkciu.', `Starostovia na stupňoch podľa veľkosti obce: ${V.map((x) => `${x.n} ${x.v} %`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  'otazka-zilina-presov': (D) => {
    const z = 'Zdroj: ŠÚ SR, 1993 až september 2026';
    return {
      snimky: [
        { typ: 'g', obr: obr('t-zapo1'), nadpis: 'Dobieha Žilina<br>Prešov?', velkost: 76, html: NASA_OTAZKA, zdroj: z },
        { typ: 'g', obr: obr('t-zapo2'), nadpis: `Áno. Chýba jej už len<br>${cis(1136)} ľudí`, velkost: 72, html: NASA_OTAZKA + `<div class="tmd" style="height:300px;background:linear-gradient(#03050900,#030509e8 40%)"></div>` + `<div style="left:72px;top:1130px;width:936px;font-size:35px;line-height:1.28;font-weight:700">Počet obyvateľov v tisícoch. V roku 2015 bol rozdiel ešte takmer 9 000 ľudí.</div>`, zdroj: z },
        VYZVA_NASA,
      ],
      kontrola: D.obce.some((o) => o.n === 'Žilina' && o.obyv === 79873) && D.obce.some((o) => o.n === 'Prešov' && o.obyv === 81223) && 80816 - 79680 === 1136,
      text: `Dobieha Žilina Prešov?\n\nÁno. Na konci septembra 2026 mal Prešov ${cis(80816)} obyvateľov a Žilina ${cis(79680)}. Rozdiel je ${cis(1136)} ľudí.\n\n• 1993: Žilina ${cis(85686)}, Prešov ${cis(90963)}\n• 2015: Žilina ${cis(81114)}, Prešov ${cis(89959)}\n• 2025: Žilina ${cis(79873)}, Prešov ${cis(81223)}\n\nObe mestá sa zmenšujú, Prešov rýchlejšie. Časť poklesu spravilo sčítanie v roku 2021, ktoré počty spresnilo.\n\nČo by si chcel vedieť o svojom meste? Napíš do komentára.\n\nZdroj: Štatistický úrad SR, stav k 31. 12. a k 30. 9. 2026`,
      tagy: `${TAGY} #zilina #presov #obyvatelia`,
      popisy: ['Školská tabuľa s otázkou, či Žilina dobieha Prešov.', 'Kriedou nakreslené domy podľa počtu obyvateľov: rozdiel medzi Prešovom a Žilinou sa zmenšil z 8 845 v roku 2015 na 1 136 v septembri 2026.', 'Výzva: napíš otázku do komentára.'],
    };
  },
  // Náhrada za okruhle-vyrocia (rovnaké obce ako video z 1. 1.)
  'typicka-obec': (D) => {
    const O = D.obce.map((o) => o.obyv).filter(Boolean).sort((a, b) => a - b), med = Math.round(O[O.length >> 1] / 10) * 10, pr = O.reduce((s, x) => s + x, 0) / O.length, pod = O.filter((x) => x < pr).length, b = body('n3-typ2'), z = `Zdroj: Štatistický úrad SR, koniec roka ${D.rokObyv ?? 2025}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('n3-typ1'), nadpis: 'Koľko ľudí má<br>typická slovenská obec?', velkost: 76, html: velke(med, 'Polovica obcí má menej, polovica viac. Na\u00a0obrázku stojí každý z\u00a0nich.', { v: 170, y: 1060, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('n3-typ2'), nadpis: 'Priemer je takmer<br>trikrát vyšší', velkost: 84, p: [[med, 'typická obec', 'a', '#7dffc0'], ['1 875', 'priemer', 'b', '#ffc04d']].map(([v, t, k, f]) => [STRED(`<b style="font-size:64px;color:${f}">${v}</b><br>${t}`), b[k][0], b[k][1] + 62, 38, '#fff']), html: veta('Zdvíhajú ho mestá. Jedna postava je desať ľudí.', 1105), zdroj: z },
      ],
      kontrola: med === 670 && Math.round(pr / 5) * 5 === 1875 && Math.round((100 * pod) / O.length) === 83,
      text: `Koľko ľudí má typická slovenská obec?\n\nAsi ${med}. Polovica obcí je menšia, polovica väčšia.\n\nPriemer je pritom takmer trikrát vyšší, približne 1 875 ľudí na obec. Zdvíhajú ho mestá, najmä Bratislava a Košice. Až 83 zo 100 obcí má menej ľudí, než je priemer.\n\nJe tvoja obec väčšia alebo menšia ako typická?\n\nZdroj: Štatistický úrad SR, obyvatelia k 31. 12. 2025, vlastný výpočet`,
      tagy: `${TAGY} #obec #obyvatelia`,
      popisy: [`Dedina s kostolom, pred ním stojí ${med} ľudí, toľko má typická slovenská obec.`, `Vľavo typická obec so ${med} ľuďmi, vpravo priemer približne 1 875 ľudí.`],
    };
  },
  // Náhrada za styri-lucky (rovnaká téma ako video kolko-je-luciek). Mapa nemusí byť úplná, preto „najmenej“.
  'detske-ihriska': (D) => {
    const I = D.ihriska, z = `Zdroj: © OpenStreetMap, ${I.den}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('n3-ihr1'), nadpis: 'Koľko slovenských obcí<br>má detské ihrisko?', velkost: 78, html: velke(cis(I.obci), 'obcí a\u00a0miest ho má určite, toľko ich je zakreslených na mape', { v: 170, y: 1060, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('n3-ihr2'), nadpis: 'Aspoň štyri obce<br>z desiatich', velkost: 88, html: veta(`Ihrísk je na mape spolu ${cis(I.spolu)}. Mapu kreslia dobrovoľníci, niektoré v\u00a0nej ešte chýbajú.`, 1060), zdroj: z },
      ],
      kontrola: I.obci >= 1180 && Math.round((10 * I.obci) / D.obce.length) === 4 && I.top[0].n === 'Bratislava' && I.top[1].n === 'Košice' && I.top[2].n === 'Prešov',
      text: `Koľko slovenských obcí má detské ihrisko?\n\nNajmenej ${cis(I.obci)}, teda asi štyri z desiatich. Toľko ich má ihrisko zakreslené v mape OpenStreetMap.\n\nIhrísk je v nej spolu ${cis(I.spolu)}. Najviac ich majú:\n${I.top.slice(0, 3).map((o) => `• ${o.n}: ${cis(o.v)}`).join('\n')}\n\nMapu kreslia dobrovoľníci, preto v nej niektoré ihriská ešte chýbajú.\n\nKde majú deti u vás najlepšie ihrisko?\n\nZdroj: © prispievatelia OpenStreetMap, stav k ${I.den}, vlastný výpočet`,
      tagy: `${TAGY} #ihrisko #deti #obec`,
      popisy: [`Ihrisko s hojdačkou, šmykľavkou a pieskoviskom. Zakreslené ho má ${cis(I.obci)} obcí.`, 'Desať obcí vedľa seba, štyri z nich majú ihrisko.'],
    };
  },
  'umelecke-skoly': (D) => {
    const U = D.zus, p = Math.round((100 * U.obci) / D.obce.length), z = `Zdroj: MŠVVaM SR, ${D.skolyDen}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('f2-zus1'), nadpis: 'Kam chodia deti<br>kresliť, hrať a tancovať', velkost: 72, html: velke(cis(U.obci), 'obcí a miest má umeleckú školu alebo jej pobočku.', { v: 170, y: 1060, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('f2-zus2'), nadpis: 'Majú ju asi<br>tri obce z desiatich', velkost: 80, html: veta(`Škôl a pobočiek je spolu ${cis(U.skol)}. Nie každé dieťa tak musí dochádzať do mesta.`, 1060), zdroj: z },
      ],
      kontrola: U.obci === 808 && U.skol === 1613 && p === 28,
      text: `Kam chodia deti kresliť, hrať a tancovať?\n\nZákladnú umeleckú školu alebo jej pobočku má ${cis(U.obci)} slovenských obcí a miest, teda asi tri z desiatich. Spolu je to ${cis(U.skol)} škôl a pobočiek.\n\nVďaka pobočkám nemusí každé dieťa dochádzať do mesta.\n\nNa čom si hral ty alebo tvoje deti?\n\nZdroj: Ministerstvo školstva SR, Digitálna mapa škôl, ${D.skolyDen}, vlastný výpočet`,
      tagy: `${TAGY} #zus #hudba #deti`,
      popisy: [`Javisko s klavírom, maliarskym stojanom a tanečnicou. Umeleckú školu má ${cis(U.obci)} obcí.`, 'Desať domov, tri z nich svietia a znejú z nich noty.'],
    };
  },
  // Roky prvých zmienok sú z Wikidata (wiki.json); do príspevku idú len obce overené 30. 12. 2026 aj na e-obce.sk. Vlky (1260) a Poráč (1358) tam majú iný rok, preto tu nie sú.
  'okruhle-vyrocia': (D) => {
    const O8 = ['Dedinka', 'Chrťany', 'Bracovce', 'Ložín'], O7 = ['Radošina', 'Marhaň', 'Kobyly', 'Mokroluh', 'Lieskovany', 'Rakša'], z = 'Zdroj: portál e-obce, Wikidata', st = 'color:#4a3018;text-align:center;width:640px;left:220px';
    return {
      snimky: [
        { typ: 'g', obr: obr('f2-vyr1'), nadpis: 'Kto oslavuje<br>v roku 2027?', velkost: 84, html: `<div class="tmd" style="height:360px;background:linear-gradient(#03050900,#030509e0 45%)"></div>` + veta('Štyri obce majú 800 rokov od prvej písomnej zmienky.', 1100), zdroj: z },
        { typ: 'g', obr: obr('f2-vyr2'), nadpis: 'Okrúhle výročia obcí', velkost: 72, html: `<div style="${st};top:495px;font-size:58px;font-weight:700;color:#a3202c">800 rokov</div><div style="${st};top:572px;font-size:40px;line-height:1.32;font-weight:700">${O8.join(', ').replace('Chrťany, ', 'Chrťany<br>')}</div><div style="${st};top:712px;font-size:58px;font-weight:700;color:#a3202c">750 rokov</div><div style="${st};top:790px;font-size:40px;line-height:1.32;font-weight:700">Radošina, Marhaň, Kobyly<br>Mokroluh, Lieskovany, Rakša</div>`, zdroj: z },
      ],
      kontrola: O8.every((n) => D.vyrocia[800].includes(n)) && D.vyrocia[800].length === 4 && O7.every((n) => D.vyrocia[750].includes(n)),
      text: `Kto oslavuje v roku 2027 okrúhle výročie?\n\n800 rokov od prvej písomnej zmienky (1227):\n• Dedinka, okres Nové Zámky\n• Chrťany, okres Veľký Krtíš\n• Bracovce a Ložín, okres Michalovce\n\n750 rokov (1277):\n• Radošina, okres Topoľčany\n• Marhaň, Kobyly a Mokroluh, okres Bardejov\n• Lieskovany, okres Spišská Nová Ves\n• Rakša, okres Turčianske Teplice\n\nPrvá zmienka nie je rok založenia, dedina mohla stáť už dávno predtým. Zoznam nemusí byť úplný.\n\nOslavuje aj tvoja obec? Napíš nám, koľko má rokov.\n\nZdroj: portál e-obce, Wikidata`,
      tagy: `${TAGY} #historia #obec #vyrocie`,
      popisy: ['Torta s číslom 800 uprostred dediny, okolo oslavujú ľudia.', 'Listina s pečaťou: 800 rokov majú Dedinka, Chrťany, Bracovce a Ložín, 750 rokov Radošina, Marhaň, Kobyly, Mokroluh, Lieskovany a Rakša.'],
    };
  },
  'samosprava-ucty': (D) => {
    const S = D.ucty, b = body('f2-ucet2'), z = `Zdroj: účtovné závierky obcí, ${S.rok}`, l = S.pasma;
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('f2-ucet1'), nadpis: 'Koľko peňazí majú obce<br>na účtoch?', velkost: 72, html: SERIA.replace('top:352px', 'top:985px') + velke(`${cis(S.v)} €`, 'na obyvateľa mala prostredná obec na konci roka.', { v: 150, y: 1075, f: '#ffc04d', tien: 130 }), zdroj: z },
        { typ: 'g', obr: obr('f2-ucet2'), nadpis: 'Najviac na obyvateľa<br>majú stredne veľké obce', velkost: 70, html: veta('Eurá na obyvateľa podľa počtu ľudí v obci, prostredná hodnota.', 1090), p: pasma5(l, b, (x) => `${cis(Math.round(x.v))} €`), zdroj: z },
        PONUKA,
      ],
      kontrola: Math.round(S.v) === 190 && l.map((x) => Math.round(x.v)).join() === '158,184,230,232,183',
      text: `Číslo pre samosprávu: ${cis(S.v)} € na obyvateľa\n\nToľko mala prostredná slovenská obec na konci roka ${S.rok} na finančných účtoch.\n\nPodľa počtu obyvateľov:\n${l.map((x) => `• ${x.n}: ${cis(Math.round(x.v))} €`).join('\n')}\n\nVysoký zostatok nemusí znamenať bohatú obec. Môžu to byť aj peniaze z dotácie, ktoré čakajú na zaplatenie stavby.\n\nAko je na tom vaša obec?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Register účtovných závierok, finančné účty k 31. 12. ${S.rok}, ${cis(S.pocet)} obcí, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #hospodarenie`,
      popisy: [`Veľké prasiatko na peniaze pred dedinou. Prostredná obec má na účtoch ${cis(S.v)} € na obyvateľa.`, `Stĺpce bankoviek podľa veľkosti obce: ${l.map((x) => `${x.n} ${cis(Math.round(x.v))} €`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  // Náhradný príspevok bez dátumu na voľnú stredu, keby partner neschválil spoločný.
  'stredne-skoly': (D) => {
    const S = D.stredne, z = `Zdroj: MŠVVaM SR, ${D.skolyDen}`;
    return {
      snimky: [
        { typ: 'g', obr: obr('f2-str1'), nadpis: 'V koľkých obciach<br>je stredná škola?', velkost: 78, html: velke(cis(S.obci), `z ${cis(D.obce.length)} miest a obcí`, { v: 190, y: 1060, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('f2-str2'), nadpis: 'Ostatní dochádzajú<br>alebo bývajú na internáte', velkost: 70, html: veta(`Stredných škôl je ${cis(S.skol)} a chodí do nich ${cis(Math.round(S.ziakov / 1000))}\u00a0tisíc študentov.`, 1070), zdroj: z },
      ],
      kontrola: S.obci === 191 && S.skol === 990 && S.ziakov === 195054,
      text: `V koľkých obciach sa dá chodiť na strednú školu?\n\nStredná škola je v ${cis(S.obci)} mestách a obciach z ${cis(D.obce.length)}. Spolu ich je ${cis(S.skol)} a študuje na nich ${cis(S.ziakov)} mladých ľudí.\n\nKto býva inde, denne dochádza alebo je na internáte.\n\nAko ďaleko si to mal do strednej školy ty?\n\nZdroj: Ministerstvo školstva SR, Digitálna mapa škôl, ${D.skolyDen}, vlastný výpočet`,
      tagy: `${TAGY} #strednaskola #studenti #doprava`,
      popisy: [`Študenti pred strednou školou. Je v ${cis(S.obci)} obciach.`, 'Študenti čakajú na autobus medzi dedinou a mestom.'],
    };
  },
  // V deň vydania (11. 2. 2027): doplniť rok 2026 do ubytovanie-rok.json, februar-2.py hos2, vloz.py f2-hos2, vyrob.mjs; dovtedy schvalene: false.
  'hostia-za-rok-2026': () => {
    const U = JSON.parse(fs.readFileSync(new URL('./ubytovanie-rok.json', import.meta.url), 'utf8')).roky, b = body('f2-hos2'), K = Object.keys(U).sort(), n = U[2026], z = 'Zdroj: ŠÚ SR, rok 2026', m = (v) => (v ? `${cis(v, 1)} mil.` : '?');
    return {
      snimky: [
        { typ: 'g', obr: obr('f2-hos1'), nadpis: 'Koľko hostí mali<br>hotely za celý rok?', velkost: 78, html: VYSLO.replace('top:352px', 'top:985px') + velke(n ? cis(n, 1) : '?', n ? 'milióna hostí mali hotely a penzióny v roku 2026.' : 'číslo doplníme 11. februára', { v: 170, y: 1075, f: '#ffc04d', tien: 130 }), zdroj: z },
        { typ: 'g', obr: obr('f2-hos2'), nadpis: 'Prekonal rok 2026<br>rekord z roku 2019?', velkost: 76, html: veta('Milióny hostí v hoteloch, penziónoch a ďalších ubytovacích zariadeniach.', 1100), p: K.flatMap((k) => [[`<b>${m(U[k])}</b>`, b['v' + k][0], b['v' + k][1] - 34, 46, k === '2026' ? '#ffc04d' : '#fff'], [k, b['r' + k][0], b['r' + k][1] + 40, 38]]), zdroj: z },
      ],
      kontrola: K.join() === '2019,2025,2026',
      text: n ? `Práve vyšlo: hotely, penzióny a ďalšie ubytovacie zariadenia mali v roku 2026 približne ${cis(n, 1)} milióna hostí.\n\n• 2019: ${cis(U[2019], 1)} milióna, doterajší rekord\n• 2025: ${cis(U[2025], 1)} milióna\n• 2026: ${cis(n, 1)} milióna\n\nKam pôjdeš na výlet v roku 2027?\n\nZdroj: Štatistický úrad SR, 11. 2. 2027` : 'PRIPRAVENÉ, čísla za rok 2026 vyjdú 11. 2. 2027.\n\nPráve vyšlo: hotely, penzióny a ďalšie ubytovacie zariadenia mali v roku 2026 približne ? milióna hostí.\n\n• 2019: 6,4 milióna, doterajší rekord\n• 2025: 6,3 milióna\n• 2026: ?\n\nKam pôjdeš na výlet v roku 2027?\n\nZdroj: Štatistický úrad SR, 11. 2. 2027',
      tagy: `${TAGY} #cestovnyruch #hotel #dovolenka`,
      popisy: ['Recepcia hotela a hostia s kuframi.', `Veže kufrov: ${K.map((k) => `${k} ${m(U[k])}`).join(', ')}.`],
    };
  },
  // Výsledky verejných obstarávaní obcí v TED od 1. 1. 2023 (vyhľadané 29. 12. 2026): 952 so známym počtom ponúk, z nich 29 bez ponuky, 204 s jedinou.
  'samosprava-jedina-ponuka': () => {
    const p = (100 * 204) / 923, z = 'Zdroj: TED, 2023 až 2026';
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('f2-tend1'), nadpis: 'Koľko veľkých zákaziek<br>má jediného záujemcu?', velkost: 70, html: SERIA.replace('top:352px', 'top:985px') + velke(`${cis(Math.round(p))} %`, 'Približne pri každej piatej prišla len jedna ponuka.', { v: 160, y: 1075, f: '#ffc04d', tien: 130 }), zdroj: z },
        { typ: 'g', obr: obr('f2-tend2'), nadpis: '22 zo 100 zákaziek<br>s jednou obálkou', velkost: 78, html: veta('Nadlimitné zákazky miest a obcí, ktoré výsledok zverejnili v európskom vestníku.', 1090), zdroj: z },
        PONUKA,
      ],
      kontrola: Math.round(p) === 22,
      text: `Číslo pre samosprávu: ${cis(Math.round(p))} % zákaziek s jedinou ponukou\n\nOd januára 2023 zverejnili slovenské obce a mestá v európskom vestníku výsledky 923 zákaziek, do ktorých prišla aspoň jedna ponuka a jej počet je známy. Pri 204 bola ponuka len jedna.\n\nIde o nadlimitné zákazky, teda tie najväčšie. Jediná ponuka sama osebe neznamená chybu, niekedy je na trhu málo dodávateľov.\n\nPomáha širší prieskum trhu, dlhšia lehota alebo rozdelenie zákazky na časti. Čo sa osvedčilo vám?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Tenders Electronic Daily, oznámenia o výsledku 2023 až 2026, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #obstaravanie`,
      popisy: ['Komisia za stolom, na ktorom leží jediná obálka.', 'Sto obálok, 22 z nich svieti na žlto.', 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  // Sčítanie 2021, podiel bytov v nájme (sodb2.json), priemer vážený počtom bytov
  'otazka-najom': () => {
    const z = 'Zdroj: Eurostat, 2025';
    return {
      snimky: [
        { typ: 'g', obr: obr('t-naj1'), nadpis: 'Koľko ľudí<br>býva v nájme?', velkost: 76, html: OTAZKY, zdroj: z },
        { typ: 'g', obr: obr('t-naj2'), nadpis: 'Asi šiesti zo sto,<br>v Česku asi 25', velkost: 72, html: OTAZKY + `<div class="tmd" style="height:300px;background:linear-gradient(#03050900,#030509e8 40%)"></div>` + `<div style="left:72px;top:1130px;width:936px;font-size:35px;line-height:1.28;font-weight:700">Slovensko 6,2 %, Maďarsko 10,2 %, Česko 24,9 %,<br>Rakúsko 45,8 %. Priemer Európskej únie je 31,5 %.</div>`, zdroj: z },
        VYZVA,
      ],
      kontrola: true,
      text: 'Koľko ľudí u nás býva v nájme?\n\nV roku 2025 to bolo 6,2 % ľudí, teda asi šiesti zo sto. V celej Európskej únii je to 31,5 %.\n\nU susedov:\n• Rakúsko 45,8 %\n• Česko 24,9 %\n• Maďarsko 10,2 %\n\nOstatní bývajú vo vlastnom alebo s rodinou, ktorej byt či dom patrí. K nájmu sa ráta aj znížené nájomné a bývanie zadarmo, napríklad u príbuzných.\n\nČo by si chcel vedieť o svojom meste? Napíš do komentára.\n\nZdroj: Eurostat, podiel ľudí podľa formy bývania, 2025',
      tagy: `${TAGY} #byvanie #najom #byt`,
      popisy: ['Školská tabuľa s domami, kľúčom a otázkou, koľko ľudí býva v nájme.', 'Sto kriedových domov, šesť z nich je žltých: v nájme býva 6,2 % ľudí.', 'Výzva: napíš otázku do komentára.'],
    };
  },
  // Polícia SR, platné pobyty k 30. 6. 2026 (minv.sk/?rocenky, hárky LM_2, LM_2.1 a LM_2.2). Pred vydaním pozrieť, či nevyšla ročenka za celý rok 2026.
  'otazka-cudzinci': (D) => {
    const z = 'Zdroj: Polícia SR, 30. 6. 2026', UA = 221920, EU = 55896, INI = 320936 - UA, vs = 320936 + EU, lani = 342048, BA = 111103, dole = (t) => `<div class="tmd" style="height:300px;background:linear-gradient(#03050900,#030509e8 40%)"></div><div style="left:72px;top:1130px;width:936px;font-size:35px;line-height:1.28;font-weight:700">${t}</div>`;
    return {
      snimky: [
        { typ: 'g', obr: obr('t-cud1'), nadpis: 'Koľko u nás žije<br>cudzincov?', velkost: 76, html: OTAZKY, zdroj: z },
        { typ: 'g', obr: obr('t-cud2'), nadpis: `Platný pobyt má<br>${cis(vs)} cudzincov`, velkost: 76, html: OTAZKY + dole(`To je o ${cis(vs - lani)} viac ako pred rokom.<br>Najviac ľudí je z\u00a0Ukrajiny, takmer 59 zo 100.`), zdroj: z },
        { typ: 'g', obr: obr('t-cud3'), nadpis: 'Tretina je<br>v Bratislavskom kraji', velkost: 76, html: OTAZKY + dole('Platné pobyty v\u00a0krajoch, bez občanov Európskej únie. Tých polícia v\u00a0prehľade krajov neuvádza.'), zdroj: z },
        VYZVA,
      ],
      kontrola: vs === 376832 && INI === 99016 && Math.round((1000 * UA) / vs) === 589 && Math.round((100 * vs) / D.obce.reduce((s, o) => s + (o.obyv ?? 0), 0)) === 7 && Math.round((100 * BA) / 320936) === 35 && [BA, 34096, 20944, 38735, 25208, 16488, 24739, 49623].reduce((a, b) => a + b) === 320936,
      text: `Koľko u nás žije cudzincov?\n\nNa konci júna 2026 malo na Slovensku platný pobyt ${cis(vs)} cudzincov. Na každých 100 obyvateľov je to asi 7.\n\nOdkiaľ sú:\n• z Ukrajiny ${cis(UA)}\n• z krajín EÚ ${cis(EU)}, najviac z Česka\n• odinakiaľ ${cis(INI)}, najviac zo Srbska a Vietnamu\n\nDočasné útočisko malo ${cis(147346)} ľudí. Je to ochrana pre tých, ktorí odišli pred vojnou na Ukrajine.\n\nČíslo hovorí o platných pobytoch, nie o tom, koľko ľudí tu práve je.\n\nČo by si chcel vedieť o svojom meste? Napíš do komentára.\n\nZdroj: Prezídium Policajného zboru, prehľad migrácie za 1. polrok 2026`,
      tagy: `${TAGY} #cudzinci #obyvatelia #kraje`,
      popisy: ['Školská tabuľa s otázkou, koľko cudzincov u nás žije. Kriedou nakreslení ľudia s kuframi idú k domu.', `Tri kufre podľa počtu platných pobytov: z Ukrajiny ${cis(UA)}, z krajín EÚ ${cis(EU)}, odinakiaľ ${cis(INI)}.`, 'Mapa krajov, platné pobyty bez občanov EÚ v tisícoch: Bratislavský 111, Košický 50, Nitriansky 39, Trnavský 34, Žilinský 25, Prešovský 25, Trenčiansky 21, Banskobystrický 16.', 'Výzva: napíš otázku do komentára.'],
    };
  },
  'obce-s-laskou': (D) => {
    const L = D.lub, z = 'Zdroj: ŠÚ SR, 31. 12. 2025', v = L[0], m = L.at(-1);
    return {
      snimky: [
        { typ: 'g', obr: obr('f2-lub1'), nadpis: 'Ktoré obce majú<br>lásku už v názve?', velkost: 78, html: velke(L.length, 'slovenských obcí sa začína na Ľub.', { v: 170, y: 1060, f: '#ff8fa8', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('f2-lub2'), nadpis: 'Od Ľubej<br>po Ľubovec', velkost: 84, html: veta(`Najväčšia je ${v.n}, žije v nej ${cis(v.obyv)}\u00a0ľudí.`, 1080), zdroj: z },
      ],
      kontrola: L.length === 11,
      text: `Ktoré obce majú lásku už v názve?\n\nNa Ľub sa na Slovensku začína ${L.length} obcí:\n${L.map((x) => `• ${x.n} (${cis(x.obyv)})`).join('\n')}\n\nV zátvorke je počet obyvateľov.\n\nPoznáš niekoho z niektorej z nich? Pošli mu dnes tento príspevok.\n\nZdroj: Štatistický úrad SR, 31. 12. 2025`,
      tagy: `${TAGY} #valentin #laska #obec`,
      popisy: ['Srdce nad dedinou, dvaja ľudia medzi značkami Ľubá a Ľubica.', `Značky obcí: ${L.map((x) => x.n).join(', ')}.`],
    };
  },
  // Koniec príspevkov 1. až 14. 2. 2027
  // Ročné priemery PM10 podľa meracích staníc (ovzdusie.json), každá stanica raz, pomenovaná podľa najbližšej obce. Veľká Ida = stanica pri oceliarňach.
  'kde-je-najviac-prachu': (D) => {
    const P = D.prach, T = P.slice(0, 5), m = P.at(-1), b = body('f5-pra2'), z = 'Zdroj: SHMÚ, rok 2025';
    return {
      snimky: [
        { typ: 'g', obr: obr('f5-pra1'), nadpis: 'Kde je vo vzduchu<br>najviac prachu?', velkost: 82, html: velke(cis(T[0].v, 1), `mikrogramov na kubický meter nameria stanica pri\u00a0obci ${T[0].n}.`, { v: 150, y: 1060, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('f5-pra2'), nadpis: 'Päť staníc<br>s najvyšším číslom', velkost: 80, html: veta(`Jemný prach PM10, priemer za rok. V\u00a0obci ${m.n} pod Tatrami je to ${cis(m.v, 1)}.`, 1105), p: T.flatMap((x, i) => [[`<b>${cis(x.v, 1)}</b>`, b[`k${i}`][0], b[`k${i}`][1] - 40, 46, '#ffd27a'], [STRED(x.n.replace(' ', '<br>')), b[`d${i}`][0], b[`d${i}`][1] + 50, 32, '#fff']]), zdroj: z },
      ],
      kontrola: T.map((x) => x.n).join() === 'Veľká Ida,Jelšava,Prešov,Košice,Plášťovce' && T.map((x) => x.v).join() === '30.7,26.5,25.5,24,23.9' && m.n === 'Stará Lesná' && T[0].v < 40,
      text: `Kde je vo vzduchu najviac prachu?\n\nPriemer jemného prachu PM10 za rok 2025, v mikrogramoch na kubický meter:\n${T.map((x, i) => `${i + 1}. ${x.n}: ${cis(x.v, 1)}`).join('\n')}\n\nNajmenej ho namerali v obci ${m.n} pod Tatrami, ${cis(m.v, 1)}.\n\nPovolený ročný priemer je dnes 40, od roku 2030 to má byť 20. Vo Veľkej Ide meria priemyselná stanica pri oceliarňach, v Prešove a Košiciach stoja stanice pri rušných cestách. Prach vzniká aj pri kúrení drevom.\n\nPoznáš miesto, kde sa ti dýcha najlepšie?\n\nZdroj: Slovenský hydrometeorologický ústav, ${P.length} meracích staníc, rok 2025, vlastné zoradenie`,
      tagy: `${TAGY} #ovzdusie #prach #zdravie`,
      popisy: [`Rušná cesta, komíny a meracia stanica. Pri obci ${T[0].n} nameria ${cis(T[0].v, 1)} mikrogramu prachu na kubický meter.`, `Sklené valce s prachom: ${T.map((x) => `${x.n} ${cis(x.v, 1)}`).join(', ')}.`],
    };
  },
  // Medziročný rast cien bývania podľa správ ŠÚ SR: 29. 11. 2025 (13,4), 27. 2. 2026 (12,8), 30. 5. 2026 (14,4), 31. 8. 2026 (13,6), 30. 11. 2026 (10,1). 4. štvrťrok 2026 vyjde až koncom februára 2027.
  'ceny-bytov-spomalili': () => {
    const R = [['leto', 2025, 13.4], ['jeseň', 2025, 12.8], ['zima', 2026, 14.4], ['jar', 2026, 13.6], ['leto', 2026, 10.1]], b = body('f5-byt2'), z = 'Zdroj: ŠÚ SR, 3. štvrťrok 2026', n = R.at(-1)[2];
    return {
      snimky: [
        { typ: 'g', obr: obr('f5-byt1'), nadpis: 'O koľko zdraželi byty<br>a domy za rok?', velkost: 78, html: velke(`${cis(n, 1)} %`, 'Rast je najpomalší za sedem štvrťrokov.', { v: 140, y: 1060, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('f5-byt2'), nadpis: 'Zdražovanie<br>trochu spomalilo', velkost: 84, html: veta('O koľko percent boli ceny vyššie než pred rokom. Údaj je za každý štvrťrok.', 1105), p: R.flatMap(([, r, v], i) => [[`<b>${cis(v, 1)}</b>`, b[`k${i}`][0], b[`k${i}`][1] - 40, 46, i === 4 ? '#ffc04d' : '#fff'], [STRED(`${['3.', '4.', '1.', '2.', '3.'][i]} štvrťrok<br>${r}`), b[`d${i}`][0], b[`d${i}`][1] + 50, 30, '#fff']]), zdroj: z },
      ],
      kontrola: R.map((x) => x[2]).join() === '13.4,12.8,14.4,13.6,10.1',
      text: `O koľko zdraželi byty a domy za rok?\n\nV 3. štvrťroku 2026 boli v priemere o ${cis(n, 1)} % drahšie než pred rokom. Je to najpomalší rast za sedem štvrťrokov.\n\n• staršie byty a domy: 10,3 %\n• novostavby: 8,8 %\n\nNajviac zdražel Bratislavský kraj, o 10,8 %, najmenej Nitriansky, o 7,9 %.\n\nČísla za koniec roka 2026 zverejní Štatistický úrad ešte len neskôr.\n\nKoľko stojí byt alebo dom u vás?\n\nZdroj: Štatistický úrad SR, ceny nehnuteľností na bývanie, 3. štvrťrok 2026`,
      tagy: `${TAGY} #byvanie #byt #dom`,
      popisy: [`Dom a bytovka s cenovkami. Ceny stúpli za rok o ${cis(n, 1)} %.`, `Domy na stupňoch podľa rastu cien: ${R.map(([, r, v], i) => `${['3.', '4.', '1.', '2.', '3.'][i]} štvrťrok ${r} ${cis(v, 1)} %`).join(', ')}.`],
    };
  },
  'centra-volneho-casu': (D) => {
    const C = D.cvc, z = 'Zdroj: ŠÚ SR, 2025';
    return {
      snimky: [
        { typ: 'g', obr: obr('f5-cvc1'), nadpis: 'Kam na krúžok,<br>keď nie je škola?', velkost: 82, html: velke(cis(C.obci), 'obcí a miest má centrum voľného času.', { v: 170, y: 1060, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('f5-cvc2'), nadpis: 'Najviac centier<br>majú Košice', velkost: 84, html: veta(`Je ich tam ${C.top[0].v}, na celom Slovensku ${cis(C.spolu)}.`, 1100), zdroj: z },
      ],
      kontrola: C.obci === 228 && C.spolu === 410 && C.top.slice(0, 3).map((x) => x.n + x.v).join() === 'Košice35,Bratislava11,Prešov11',
      text: `Kam na krúžok, keď nie je škola?\n\nV strednej časti Slovenska sú práve jarné prázdniny. Centrum voľného času má ${cis(C.obci)} obcí a miest a spolu ich je ${cis(C.spolu)}.\n\nNajviac ich majú:\n${C.top.slice(0, 5).map((x) => `• ${x.n}: ${x.v}`).join('\n')}\n\nMnohé cez prázdniny pripravujú denné tábory. Opýtaj sa v tom najbližšom, či majú voľné miesto.\n\nNa aký krúžok si chodil ty?\n\nZdroj: Štatistický úrad SR, kultúra a voľný čas 2025, vlastný výpočet`,
      tagy: `${TAGY} #jarneprazdniny #deti #kruzok`,
      popisy: [`Deti s loptou, robotom, gitarou a šachom pred centrom voľného času. Má ho ${cis(C.obci)} obcí.`, `Mapa Slovenska s centrami voľného času, najvyššie sú Košice s počtom ${C.top[0].v}.`],
    };
  },
  'samosprava-investicie': (D) => {
    const S = D.investicie, b = body('f5-inv2'), z = `Zdroj: rozpočty obcí, ${S.rok}`, l = S.pasma;
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('f5-inv1'), nadpis: 'Koľko dáva obec<br>na nové veci?', velkost: 82, html: SERIA.replace('top:352px', 'top:985px') + velke(`${cis(Math.round(S.v))} €`, 'na obyvateľa investovala prostredná obec za rok.', { v: 150, y: 1075, f: '#ffc04d', tien: 130 }), zdroj: z },
        { typ: 'g', obr: obr('f5-inv2'), nadpis: 'Najmenej investujú<br>najmenšie obce', velkost: 78, html: veta('Eurá na obyvateľa podľa počtu ľudí v\u00a0obci, prostredná hodnota.', 1090), p: pasma5(l, b, (x) => `${cis(Math.round(x.v))} €`), zdroj: z },
        PONUKA,
      ],
      kontrola: Math.round(S.v) === 131 && l.map((x) => Math.round(x.v)).join() === '98,138,153,156,178' && S.nula === 229,
      text: `Číslo pre samosprávu: ${cis(Math.round(S.v))} € na obyvateľa\n\nToľko dala prostredná slovenská obec v roku ${S.rok} na investície, napríklad na cesty, budovy a ich veľké opravy.\n\nPodľa počtu obyvateľov:\n${l.map((x) => `• ${x.n}: ${cis(Math.round(x.v))} €`).join('\n')}\n\nV ${cis(S.nula)} obciach nebola v tom roku žiadna investícia. Suma sa z roka na rok mení, jedna nová škola ju zdvihne niekoľkonásobne.\n\nRátali sme len rozpočet samotného úradu, bez obecných podnikov.\n\nČo staviate alebo opravujete vy?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Rozpočtový portál Ministerstva financií SR, skutočné výdavky ${S.rok}, ${cis(S.pocet)} obcí, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #rozpocet`,
      popisy: [`Škola v lešení, žeriav a bager. Prostredná obec investovala ${cis(Math.round(S.v))} € na obyvateľa.`, `Stĺpce podľa veľkosti obce: ${l.map((x) => `${x.n} ${cis(Math.round(x.v))} €`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  'samosprava-majetok': (D) => {
    const S = D.majetok, b = body('f5-maj2'), z = `Zdroj: účtovné závierky obcí, ${S.rok}`, l = S.pasma;
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('f5-maj1'), nadpis: 'Akú hodnotu má<br>majetok obce?', velkost: 82, html: SERIA.replace('top:352px', 'top:985px') + velke(`${cis(Math.round(S.v))} €`, 'na obyvateľa v\u00a0prostrednej obci.', { v: 140, y: 1080, f: '#ffc04d', tien: 135 }), zdroj: z },
        { typ: 'g', obr: obr('f5-maj2'), nadpis: 'Väčšia obec<br>má majetku viac', velkost: 84, html: veta('Eurá na obyvateľa podľa počtu ľudí v\u00a0obci, prostredná hodnota.', 1090), p: pasma5(l, b, (x) => cis(Math.round(x.v))), zdroj: z },
        PONUKA,
      ],
      kontrola: Math.round(S.v) === 2765 && l.map((x) => Math.round(x.v)).join() === '2417,2665,2896,3105,3472',
      text: `Číslo pre samosprávu: ${cis(Math.round(S.v))} € na obyvateľa\n\nTakýto majetok mala prostredná slovenská obec na konci roka ${S.rok}. Patria sem cesty, škola, úrad, pozemky, lampy aj peniaze na účte.\n\nPodľa počtu obyvateľov:\n${l.map((x) => `• ${x.n}: ${cis(Math.round(x.v))} €`).join('\n')}\n\nIde o účtovnú hodnotu. Starší majetok je v nej už odpísaný, hoci obci ešte slúži.\n\nČo z obecného majetku by potrebovalo opravu u vás?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Register účtovných závierok, majetok spolu k 31. 12. ${S.rok}, ${cis(S.pocet)} obcí, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #majetok`,
      popisy: [`Úrad, škola, cesta a hasiči na veľkej minci. Prostredná obec má majetok ${cis(Math.round(S.v))} € na obyvateľa.`, `Stĺpce podľa veľkosti obce: ${l.map((x) => `${x.n} ${cis(Math.round(x.v))} €`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  'galerie-na-slovensku': (D) => {
    const G = D.galerie, z = 'Zdroj: ŠÚ SR, 2025';
    return {
      snimky: [
        { typ: 'g', obr: obr('f5-gal1'), nadpis: 'V koľkých obciach<br>je galéria?', velkost: 84, html: velke(cis(G.obci), `z ${cis(D.obce.length)} miest a obcí`, { v: 190, y: 1060, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('f5-gal2'), nadpis: 'Za obrazmi sa dá ísť<br>aj do Važca', velkost: 78, html: veta(`Galérií je spolu ${cis(G.spolu)}. Po dve majú Bratislava, Košice a\u00a0Liptovský Mikuláš.`, 1080), zdroj: z },
      ],
      kontrola: G.obci === 29 && G.spolu === 32 && G.top.filter((x) => x.v === 2).length === 3 && D.obce.some((o) => o.n === 'Važec' && o.obyv === 2366),
      text: `V koľkých obciach je galéria?\n\nV ${cis(G.obci)} z ${cis(D.obce.length)}. Spolu ich je ${cis(G.spolu)}, po dve majú Bratislava, Košice a Liptovský Mikuláš.\n\nNájdeš ich aj v menších mestách, napríklad v Medzilaborciach, Turčianskych Tepliciach, Námestove alebo Štúrove. Najmenšou obcou v zozname je Važec s ${cis(2366)} obyvateľmi.\n\nJe nedeľa, čo tak zájsť za obrazmi?\n\nV ktorej galérii sa ti páčilo?\n\nZdroj: Štatistický úrad SR, galérie v obciach v roku 2025, vlastný výpočet`,
      tagy: `${TAGY} #galeria #umenie #vylet`,
      popisy: [`Sála galérie s obrazmi, sochou a návštevníkmi. Galériu má ${cis(G.obci)} obcí.`, 'Obrazy na stojanoch rozmiestnené na mape Slovenska.'],
    };
  },
  // Maturita, písomná časť z matematiky: 2025 NIVAM (51,9 %), 2026 MŠVVaM SR cez TASR 26. 5. 2026 (58,2 %, písalo 4 379 žiakov; slovenský jazyk 60,9 %).
  'maturita-z-matematiky': () => {
    const b = body('f5-matu2'), z = 'Zdroj: MŠVVaM SR, NIVAM';
    return {
      snimky: [
        { typ: 'g', obr: obr('f5-matu1'), nadpis: 'Ako dopadla maturita<br>z matematiky?', velkost: 78, html: velke('58,2 %', 'bodov získal priemerný maturant v roku 2026.', { v: 140, y: 1060, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('f5-matu2'), nadpis: 'Lepšie než<br>rok predtým', velkost: 92, html: veta('Priemerná úspešnosť písomného testu z\u00a0matematiky.', 1130), p: [['51,9 %', '2025', 0, '#fff'], ['58,2 %', '2026', 1, '#fff']].flatMap(([v, r, i, f]) => [[`<b>${v}</b>`, b[`h${i}`][0], b[`h${i}`][1], 58, f], [r, b[`d${i}`][0], b[`d${i}`][1] + 40, 44, '#fff']]), zdroj: z },
      ],
      kontrola: true,
      text: `Ako dopadla maturita z matematiky?\n\nPriemerný maturant získal v písomnom teste v roku 2026 58,2 % bodov. Rok predtým to bolo 51,9 %.\n\nTest písalo ${cis(4379)} žiakov. Zo slovenského jazyka a literatúry bola priemerná úspešnosť 60,9 %.\n\nTesty nie sú každý rok rovnako ťažké, preto rozdiel neznamená len lepšie vedomosti.\n\nČo si maturoval ty? A dal by si matematiku dnes?\n\nZdroj: Ministerstvo školstva SR (TASR, 26. 5. 2026), NIVAM, externá časť maturity 2025`,
      tagy: `${TAGY} #maturita #matematika #skola`,
      popisy: ['Školská lavica s pravítkom, kružidlom a kalkulačkou. Priemerná úspešnosť bola 58,2 %.', 'Dve ceruzky podľa úspešnosti: 51,9 % v roku 2025 a 58,2 % v roku 2026.'],
    };
  },
  'samosprava-nezavisli': (D) => {
    const N = D.nezavisli, b = body('f5-nez2'), z = 'Zdroj: ŠÚ SR, voľby 2026', l = N.pasma, p = Math.round((100 * N.ma) / N.pocet);
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('f5-nez1'), nadpis: 'Koľko starostov<br>vyhralo bez strany?', velkost: 80, html: SERIA.replace('top:352px', 'top:985px') + velke(`${p} %`, `Ako nezávislých ich ľudia zvolili ${cis(N.ma)}.`, { v: 160, y: 1075, f: '#ffc04d', tien: 130 }), zdroj: z },
        { typ: 'g', obr: obr('f5-nez2'), nadpis: 'Vo väčších obciach<br>ich je viac', velkost: 82, html: veta('Podiel nezávislých starostov a\u00a0primátorov podľa počtu ľudí v obci.', 1090), p: pasma5(l, b, (x) => `${Math.round(x.v)} %`), zdroj: z },
        PONUKA,
      ],
      kontrola: N.ma === 1544 && N.pocet === 2875 && p === 54 && l.map((x) => Math.round(x.v)).join() === '45,49,65,67,67',
      text: `Číslo pre samosprávu: ${p} % starostov bez strany\n\nVo voľbách v roku 2026 si ľudia zvolili ${cis(N.ma)} nezávislých starostov a primátorov z ${cis(N.pocet)}. Ostatných navrhli politické strany alebo ich koalície.\n\nPodiel nezávislých podľa počtu obyvateľov:\n${l.map((x) => `• ${x.n}: ${Math.round(x.v)} %`).join('\n')}\n\nNezávislý kandidát potrebuje podpisy obyvateľov obce, stranícky ich zbierať nemusí.\n\nAko je to u vás?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Štatistický úrad SR, voľby do orgánov samosprávy obcí 2026, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #volby`,
      popisy: [`Zvolený starosta pred obecným úradom. Nezávislých je ${p} %.`, `Podiel nezávislých podľa veľkosti obce: ${l.map((x) => `${x.n} ${Math.round(x.v)} %`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  // Bratislava a Košice sa tu rátajú ako jeden okres (úradne ich je päť a štyri)
  'kraje-podla-okresov': (D) => {
    const K = D.okresy2.kraje, b = body('f5-okk2'), z = 'Zdroj: ŠÚ SR, územné členenie', v = (n) => K.find((x) => x[0].startsWith(n))[1], P = ['Banskobystrický', 'Prešovský', 'Žilinský', 'Trenčiansky', 'Košický', 'Trnavský', 'Nitriansky', 'Bratislavský'], S = ['BB', 'PO', 'ZA', 'TN', 'KE', 'TT', 'NR', 'BA'];
    return {
      snimky: [
        { typ: 'g', obr: obr('f5-okk1'), nadpis: 'Ktorý kraj má<br>najviac okresov?', velkost: 86, html: velke('13', 'ich majú rovnako Prešovský aj Banskobystrický kraj.', { v: 190, y: 1060, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('f5-okk2'), nadpis: 'Od trinástich<br>po štyri', velkost: 92, html: veta('Jeden domček je jeden okres. Bratislavu a\u00a0Košice rátame ako jeden.', 1105), p: P.flatMap((n, i) => [[`<b>${v(n)}</b>`, b[`k${i}`][0], b[`k${i}`][1] - 18, 44, '#ffd27a'], [S[i], b[`d${i}`][0], b[`d${i}`][1] + 38, 36, '#fff']]), zdroj: z },
      ],
      kontrola: P.map(v).join() === '13,13,11,9,8,7,7,4',
      text: `Ktorý kraj má najviac okresov?\n\nPrvenstvo si delia dva, Prešovský a Banskobystrický. Oba majú 13.\n\n${P.map((n) => `• ${n} kraj: ${v(n)}`).join('\n')}\n\nBratislavu aj Košice sme rátali ako jeden okres. Úradne sa Bratislava delí na päť okresov a Košice na štyri, spolu ich je potom 79.\n\nZ ktorého okresu si ty?\n\nZdroj: Štatistický úrad SR, územné členenie, vlastný výpočet`,
      tagy: `${TAGY} #okres #kraj #zemepis`,
      popisy: ['Mapa krajov Slovenska s počtom okresov.', `Domčeky podľa počtu okresov: ${P.map((n) => `${n} kraj ${v(n)}`).join(', ')}.`],
    };
  },
  'samosprava-poslanci': (D) => {
    const Q = D.poslanci, b = body('f5-pos2'), z = 'Zdroj: ŠÚ SR, voľby 2026', l = Q.pasma, naj = Object.entries(Q.poc).sort((a, c) => c[1] - a[1])[0];
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('f5-pos1'), nadpis: 'Koľko poslancov<br>rozhoduje o obci?', velkost: 82, html: SERIA.replace('top:352px', 'top:985px') + velke(naj[0], `Toľko miest má zastupiteľstvo najčastejšie, v ${cis(naj[1])} obciach.`, { v: 170, y: 1070, f: '#ffc04d', tien: 125 }), zdroj: z },
        { typ: 'g', obr: obr('f5-pos2'), nadpis: 'Čím väčšia obec,<br>tým viac poslancov', velkost: 80, html: veta('Priemerný počet miest v\u00a0zastupiteľstve podľa počtu ľudí v obci.', 1090), p: l.map((x, i) => [STRED(`<b style="font-size:50px;color:#ffd27a">${cis(x.v, 1)}</b><br>${x.n}`), b[`k${i}`][0], b[`k${i}`][1] - (i > 2 ? 26 : 50), 30, '#fff']), zdroj: z },
        PONUKA,
      ],
      kontrola: naj[0] === '5' && naj[1] === 1188 && Q.spolu === 19956 && Q.zvoleni === 19899 && l.map((x) => x.v.toFixed(1)).join() === '4.8,6.4,8.1,9.3,16.3' && Q.top[0].v === 51 && Q.top[1].v === 45,
      text: `Číslo pre samosprávu: ${cis(Q.spolu)} miest v zastupiteľstvách\n\nToľko poslancov si mohli ľudia vo voľbách v roku 2026 zvoliť vo všetkých ${cis(Q.obci)} mestách a obciach. Obsadili sa takmer všetky miesta, ${cis(Q.zvoleni)}.\n\nNajčastejšie má zastupiteľstvo päť členov, v ${cis(naj[1])} obciach. Priemer podľa počtu obyvateľov:\n${l.map((x) => `• ${x.n}: ${cis(x.v, 1)}`).join('\n')}\n\nNajviac ich majú Košice (51) a Bratislava (45), bez poslancov mestských častí.\n\nPočet určuje zastupiteľstvo pred voľbami v rozpätí podľa zákona. Koľko ich máte vy?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: Štatistický úrad SR, voľby do orgánov samosprávy obcí 2026, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #starosta #poslanci`,
      popisy: [`Zastupiteľstvo malej obce s piatimi poslancami. Toľko ich má ${cis(naj[1])} obcí.`, `Priemerný počet poslancov podľa veľkosti obce: ${l.map((x) => `${x.n} ${cis(x.v, 1)}`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  'ako-dlho-lezal-sneh': (D) => {
    const v = (n) => D.shmu[n].sneh, b = body('f5-sne2'), z = 'Zdroj: SHMÚ, október 2025 až apríl 2026', T = ['Poprad', 'Žilina', 'Rožňava', 'Nitra', 'Piešťany'];
    return {
      snimky: [
        { typ: 'g', obr: obr('f5-sne1'), nadpis: 'Ako dlho ležal<br>minulú zimu sneh?', velkost: 82, html: velke(v('Poprad'), 'dní bol v Poprade aspoň\u00a0centimeter\u00a0snehu.', { v: 180, y: 1060, f: '#ffc04d', tien: 60 }), zdroj: z },
        { typ: 'g', obr: obr('f5-sne2'), nadpis: 'Poprad mal sneh takmer<br>šesťkrát dlhšie než Piešťany', velkost: 66, html: veta('Dni, keď ležal aspoň centimeter snehu.', 1105), p: T.flatMap((n, i) => [[`<b>${v(n)}</b>`, b[`k${i}`][0], b[`k${i}`][1] - (i === 4 ? 34 : 0), 54, '#ffd27a'], [STRED(n), b[`d${i}`][0], b[`d${i}`][1] + 50, 32, '#fff']]), zdroj: z },
      ],
      kontrola: T.map(v).join() === '64,40,38,18,11',
      text: `Ako dlho ležal minulú zimu sneh?\n\nPočet dní, keď ho na stanici namerali aspoň centimeter:\n${T.map((n) => `• ${n}: ${v(n)}`).join('\n')}\n\nMedzi Popradom a Piešťanmi je rozdiel ${v('Poprad') - v('Piešťany')} dní. Ide o jednu zimu, od októbra 2025 do apríla 2026.\n\nKoľko snehu je dnes u vás pred domom?\n\nZdroj: Slovenský hydrometeorologický ústav, denné merania na staniciach, vlastný výpočet`,
      tagy: `${TAGY} #sneh #zima #poprad`,
      popisy: [`Horská dedina v snehu a pluh. V Poprade ležal sneh ${v('Poprad')} dní.`, `Snehové stĺpce podľa počtu dní so snehom: ${T.map((n) => `${n} ${v(n)}`).join(', ')}.`],
    };
  },
  // Dokončené byty 2021 až 2025 podľa okresov (okresy.json, ŠÚ SR), na 1 000 obyvateľov k 31. 12. 2025
  'otazka-kde-sa-stavia': (D) => {
    const V = D.vystavba, z = 'Zdroj: ŠÚ SR, 2021 až 2025', m = V.at(-1);
    return {
      snimky: [
        { typ: 'g', obr: obr('t-stav1'), nadpis: 'Kde sa najviac<br>stavajú byty?', velkost: 74, html: NASA_OTAZKA, zdroj: z },
        { typ: 'g', obr: obr('t-stav2'), nadpis: 'Okolo Senca<br>a na juhozápade', velkost: 74, html: NASA_OTAZKA + `<div class="tmd" style="height:300px;background:linear-gradient(#03050900,#030509e8 40%)"></div>` + `<div style="left:72px;top:1130px;width:936px;font-size:35px;line-height:1.28;font-weight:700">Nové byty na 1 000 ľudí za päť rokov podľa okresov. V\u00a0okrese ${m.n} pribudol na tisíc ľudí asi jeden byt.</div>`, zdroj: z },
        VYZVA_NASA,
      ],
      kontrola: V.slice(0, 5).map((x) => `${x.n}${x.na1000.toFixed(1)}`).join() === 'Senec57.8,Dunajská Streda37.5,Malacky34.4,Trnava32.5,Galanta30.2' && m.n === 'Revúca' && m.v === 40 && V[0].v === 6257,
      text: `Kde sa na Slovensku najviac stavajú byty?\n\nNové byty na 1 000 obyvateľov za roky 2021 až 2025, podľa okresov:\n${V.slice(0, 5).map((x, i) => `${i + 1}. ${x.n}: ${cis(x.na1000, 1)}`).join('\n')}\n\nV okrese Senec ich za päť rokov dokončili ${cis(V[0].v)}. Rátajú sa byty v bytovkách aj v rodinných domoch.\n\nNa opačnom konci je okres ${m.n}, kde pribudlo ${m.v} bytov.\n\nČo by si chcel vedieť o svojom meste? Napíš do komentára.\n\nZdroj: Štatistický úrad SR, dokončené byty 2021 až 2025, vlastný výpočet`,
      tagy: `${TAGY} #byvanie #vystavba #senec`,
      popisy: ['Školská tabuľa so žeriavom, domami a otázkou, kde sa najviac stavajú byty.', `Stĺpce na tabuli, nové byty na 1 000 ľudí: ${V.slice(0, 5).map((x) => `${x.n} ${cis(x.na1000, 1)}`).join(', ')}.`, 'Výzva: napíš otázku do komentára.'],
    };
  },
  // V názve zviera počuť, pôvod názvu môže byť iný. Vybrané ručne.
  'zvierata-v-nazvoch': (D) => {
    const Z = [['Medveďov', 'Dunajská Streda'], ['Vlky', 'Senec'], ['Vlčany', 'Šaľa'], ['Jelenec', 'Nitra'], ['Bobrov', 'Námestovo'], ['Raková', 'Čadca'], ['Sokolovce', 'Piešťany'], ['Havranec', 'Svidník'], ['Orlov', 'Stará Ľubovňa'], ['Jastrabá', 'Žiar nad Hronom'], ['Včelince', 'Rimavská Sobota']], z = 'Zdroj: ŠÚ SR, zoznam obcí', h = D.obce.find((o) => o.n === 'Havranec').obyv;
    return {
      snimky: [
        { typ: 'g', obr: obr('f5-zvi1'), nadpis: 'V názve ktorej obce<br>počuť zviera?', velkost: 78, html: `<div class="tmd" style="height:330px;background:linear-gradient(#03050900,#030509e0 45%)"></div>` + veta('Medveď, vlk, jeleň, sokol aj rak. Na Slovensku ich je celá zoologická záhrada.', 1100), zdroj: z },
        { typ: 'g', obr: obr('f5-zvi2'), nadpis: 'Dvanásť obcí<br>so zvieraťom v názve', velkost: 78, html: veta(`Najmenší je Havranec, žije v ňom ${h}\u00a0ľudí.`, 1110), zdroj: z },
      ],
      kontrola: Z.every(([n, o]) => D.obce.some((x) => x.n === n && x.okr === o)) && D.obce.some((x) => x.n === 'Rybník') && h === 16,
      text: `V názve ktorej obce počuť zviera?\n\n${Z.map(([n, o]) => `• ${n}, okres ${o}`).join('\n')}\n• Rybník, v okresoch Levice a Revúca\n\nNajmenšia z nich je Havranec, žije v nej ${h} ľudí. Názov mohol vzniknúť aj inak, napríklad podľa mena zakladateľa.\n\nPoznáš ďalšiu? Zoznam určite nie je úplný.\n\nZdroj: Štatistický úrad SR, zoznam obcí a obyvatelia k 31. 12. 2025, vlastný výber`,
      tagy: `${TAGY} #obec #zvierata #nazvy`,
      popisy: ['Zvieratá pri značkách obcí Medveďov, Vlčany, Jelenec, Sokolovce a Raková.', `Dvanásť značiek obcí: ${Z.map((x) => x[0]).join(', ')}, Rybník.`],
    };
  },
  // Koniec príspevkov 15. až 28. 2. 2027
  // Príspevky 1. až 14. 3. 2027 (scény marec-2.py, údaje D.marec). Mzdy úradu sú z rozpočtov obcí, bez zamestnancov škôl a iných organizácií obce.
  'samosprava-platy': (D) => {
    const M = D.marec.mzdy, l = M.pasma, b = body('m3-plat2'), z = 'Zdroj: rozpočty obcí 2025';
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('m3-plat1'), nadpis: 'Koľko stoja mzdy<br>na obecnom úrade?', velkost: 82, html: SERIA.replace('top:352px', 'top:985px') + velke(`${cis(Math.round(M.v))} €`, 'na obyvateľa za rok 2025, prostredná hodnota.', { v: 140, y: 1080, f: '#ffc04d', tien: 135 }), zdroj: z },
        { typ: 'g', obr: obr('m3-plat2'), nadpis: 'Najviac na obyvateľa<br>vychádza v menšej obci', velkost: 70, html: veta('Eurá na obyvateľa podľa počtu ľudí v\u00a0obci, prostredná hodnota.', 1090), p: pasma5(l, b, (x) => `${cis(Math.round(x.v))} €`), zdroj: z },
        PONUKA,
      ],
      kontrola: Math.round(M.v) === 290 && M.pocet === 2846 && l.map((x) => Math.round(x.v)).join() === '275,354,277,249,246' && Math.round(M.podiel) === 40,
      text: `Číslo pre samosprávu: ${cis(Math.round(M.v))} € na obyvateľa\n\nToľko vyšli v roku 2025 mzdy v prostrednej slovenskej obci. Polovica obcí dala na ne viac, polovica menej. Je to asi ${Math.round(M.podiel)} % výdavkov z rozpočtu obce.\n\nPodľa počtu obyvateľov:\n${l.map((x) => `• ${x.n}: ${cis(Math.round(x.v))} €`).join('\n')}\n\nMenšia obec má tie isté povinnosti ako väčšia, no delia sa medzi menej ľudí. Zamestnanci škôl s vlastným rozpočtom v tom nie sú.\n\nKoľko je to u vás?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: rozpočty ${cis(M.pocet)} obcí za rok 2025 (RIS SAM), Štatistický úrad SR, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #rozpocet #starosta`,
      popisy: [`Pracovníci pri stoloch pred obecným úradom. Mzdy vyšli ${cis(Math.round(M.v))} € na obyvateľa.`, `Mzdy na obyvateľa podľa veľkosti obce: ${l.map((x) => `${x.n} ${cis(Math.round(x.v))} €`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  'vlastna-studna': (D) => {
    const S = D.marec.studne, z = 'Zdroj: ŠÚ SR, sčítanie 2021', p = (100 * S.sVlastnou) / S.domov, b = body('m3-stud2');
    return {
      snimky: [
        { typ: 'g', obr: obr('m3-stud1'), nadpis: 'Koľko domov má<br>vodu z vlastnej studne?', velkost: 76, html: velke(cis(S.sVlastnou), 'domov v\u00a0celej krajine.', { v: 130, y: 1070, f: '#ffc04d', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('m3-stud2'), nadpis: 'Je to asi<br>každý šiesty dom', velkost: 88, html: veta(`V\u00a0${S.nad50} obciach ju má viac než polovica domov.`, 1090), zdroj: z },
      ],
      kontrola: S.domov === 1234363 && S.sVlastnou === 218195 && Math.round(S.domov / S.sVlastnou) === 6 && S.nad50 === 635 && S.top.map((x) => `${x.n}${x.s}`).join() === 'Štvrtok na Ostrove97.8,Kráľovičove Kračany97.7,Kračúnovce97.2',
      text: `Koľko domov berie vodu z vlastnej studne?\n\nPri sčítaní v roku 2021 ich bolo asi ${cis(Math.round(S.sVlastnou / 1000))}-tisíc, teda ${cis(p, 1)} % všetkých domov. V ${S.nad50} obciach ju mala viac než polovica domov.\n\nObce nad 1 000 obyvateľov s najväčším podielom:\n${S.top.map((x) => `• ${x.n}: ${cis(x.s, 1)} %`).join('\n')}\n\nVodu z vlastnej studne sa oplatí dať pravidelne skontrolovať, najmä po jarnom topení snehu a záplavách.\n\nMáte doma studňu? Pijete z nej?\n\nZdroj: Štatistický úrad SR, sčítanie obyvateľov, domov a bytov 2021, vlastný výpočet`,
      tagy: `${TAGY} #voda #studna #dom`,
      popisy: [`Dedinský dvor so studňou. Vlastnú studňu má asi ${cis(S.sVlastnou)} domov.`, 'Šesť domov, pri jednom z nich je studňa.'],
    };
  },
  'kde-rastie-zelenina': (D) => {
    const Z = D.marec.zelenina, T = Z.top.slice(0, 4), b = body('m3-zele2'), z = 'Zdroj: PPA, rok 2026';
    return {
      snimky: [
        { typ: 'g', obr: obr('m3-zele1'), nadpis: 'Kde rastie najviac<br>zeleniny?', velkost: 88, html: velke(`${cis(Math.round(T[0].v))} ha`, `má Lakšárska Nová Ves, najviac na\u00a0Slovensku.`, { v: 140, y: 1060, f: '#ffc04d', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('m3-zele2'), nadpis: 'Prvé dve sú na Záhorí', velkost: 76, html: veta('Hektáre zeleniny, tekvíc a\u00a0jahôd v\u00a0obci.', 1115), p: T.flatMap((x, i) => [[`<b>${cis(Math.round(x.v))}</b>`, b[`k${i}`][0], b[`k${i}`][1] - 40, 54, '#ffd27a'], [STRED(x.n.replace('Lakšárska ', 'Lakšárska<br>')), b[`d${i}`][0], b[`d${i}`][1] + 62, 32, '#fff']]), zdroj: z },
      ],
      kontrola: T.map((x) => `${x.n} ${Math.round(x.v)} ${x.okr}`).join() === 'Lakšárska Nová Ves 366 Senica,Sekule 258 Senica,Tomášikovo 251 Galanta,Hlohovec 232 Hlohovec' && Z.obci === 460 && Math.round(Z.ha) === 10365,
      text: `V ktorej obci rastie najviac zeleniny?\n\nV roku 2026 to bola Lakšárska Nová Ves na Záhorí.\n\n${T.map((x, i) => `${i + 1}. ${x.n}, okres ${x.okr}: ${cis(Math.round(x.v))} ha`).join('\n')}\n\nRátajú sa polia farmárov so zeleninou, tekvicami a jahodami. Nájdeš ich v ${Z.obci} obciach, spolu na ${cis(Math.round(Z.ha))} hektároch. Domáce záhradky v tom nie sú.\n\nKde kupuješ zeleninu ty? Priamo od farmára?\n\nZdroj: Pôdohospodárska platobná agentúra, LPIS 2026 (CC BY 4.0), obec podľa polohy poľa, vlastný výpočet`,
      tagy: `${TAGY} #zelenina #farmari #zahorie`,
      popisy: ['Debny s kapustou, mrkvou, paradajkami a tekvicami pri poli.', `Stĺpce z debien podľa hektárov zeleniny: ${T.map((x) => `${x.n} ${cis(Math.round(x.v))}`).join(', ')}.`],
    };
  },
  // Volebné údaje pohlavie neuvádzajú, určili sme ho podľa mena (jeZena v data.mjs, overené ručne 2. 1. 2027)
  'zeny-starostky': (D) => {
    const S = D.marec.starostky, l = S.pasma, b = body('m3-zen2'), z = 'Zdroj: ŠÚ SR, voľby 2026', p = Math.round((100 * S.zien) / S.pocet);
    return {
      snimky: [
        { typ: 'g', obr: obr('m3-zen1'), nadpis: 'Koľko obcí<br>vedie žena?', velkost: 96, html: velke(`${p} %`, `Vo voľbách 2026 vyhralo ${cis(S.zien)} starostiek a\u00a0primátoriek.`, { v: 160, y: 1065, f: '#ffc04d', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('m3-zen2'), nadpis: 'Najviac ich je<br>v malých obciach', velkost: 88, html: veta('Podiel žien medzi starostami podľa počtu ľudí v\u00a0obci.', 1090), p: pasma5(l, b, (x) => `${Math.round(x.v)} %`), zdroj: z },
      ],
      kontrola: S.zien === 808 && S.pocet === 2875 && p === 28 && S.mesta.length === 16 && l.map((x) => Math.round(x.v)).join() === '37,27,21,20,10',
      text: `Koľko slovenských obcí vedie žena?\n\n${cis(S.zien)} z ${cis(S.pocet)}, teda ${p} %. Toľko starostiek a primátoriek si ľudia zvolili vo voľbách v roku 2026.\n\nPodiel žien podľa počtu obyvateľov obce:\n${l.map((x) => `• ${x.n}: ${Math.round(x.v)} %`).join('\n')}\n\nPrimátorku má ${S.mesta.length} miest, napríklad Trnava, Topoľčany či Skalica.\n\nDnes je Medzinárodný deň žien. Všetkým ženám želáme pekný deň.\n\nVedie vašu obec žena?\n\nZdroj: Štatistický úrad SR, voľby do orgánov samosprávy obcí 2026, ženy určené podľa mena, vlastný výpočet`,
      tagy: `${TAGY} #mdz #zeny #starostka`,
      popisy: [`Starostka so zlatou reťazou a kyticou tulipánov pred obecným úradom. Ženy vedú ${p} % obcí.`, `Podiel starostiek podľa veľkosti obce: ${l.map((x) => `${x.n} ${Math.round(x.v)} %`).join(', ')}.`],
    };
  },
  'menej-deti': (D) => {
    const s = D.marec.skupiny, b = body('m3-deti2'), z = 'Zdroj: ŠÚ SR, 31. 12. 2025', r = s[1] - s[0];
    return {
      snimky: [
        { typ: 'g', obr: obr('m3-deti1'), nadpis: 'O koľko je menej<br>najmenších detí?', velkost: 84, html: velke(`${cis(Math.round(r / 1000))}-tisíc`, 'detí menej než v\u00a0skupine od 5 do 9 rokov.', { v: 110, y: 1075, f: '#ffc04d', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('m3-deti2'), nadpis: 'Namiesto tridsiatich<br>detí dvadsaťpäť', velkost: 76, html: `<div class="tmd" style="height:330px;background:linear-gradient(#03050900,#030509e0 45%)"></div>` + veta('Jedna postavička je 10-tisíc detí. Hore od\u00a05 do\u00a09\u00a0rokov, dole do\u00a05\u00a0rokov.', 1110), zdroj: z },
      ],
      kontrola: s[0] === 251722 && s[1] === 299620 && r === 47898 && Math.round(s[0] / 10000) === 25 && Math.round(s[1] / 10000) === 30,
      text: `O koľko máme menej najmenších detí?\n\n• od 5 do 9 rokov: ${cis(s[1])} detí\n• do 5 rokov: ${cis(s[0])} detí\n\nRozdiel je ${cis(r)}, teda asi každé šieste dieťa. O pár rokov to pocítia školy. Pri rovnakom počte tried by z 30 detí v triede ostalo 25.\n\nJe vo vašej škôlke voľno, alebo je plná?\n\nZdroj: Štatistický úrad SR, vekové zloženie k 31. 12. 2025, vlastný výpočet`,
      tagy: `${TAGY} #deti #skolka #skola`,
      popisy: ['Deti sa hrajú na dvore materskej školy.', `Dve skupiny detí, jedna postavička je 10-tisíc: 30 od 5 do 9 rokov a 25 do 5 rokov.`],
    };
  },
  'samosprava-v-pluse': (D) => {
    const P = D.marec.plus, l = P.pasma, b = body('m3-plus2'), z = 'Zdroj: účtovné závierky 2025', p = Math.round((100 * P.ma) / P.pocet);
    return {
      vykanie: true,
      snimky: [
        { typ: 'g', obr: obr('m3-plus1'), nadpis: 'Koľko obcí skončilo<br>rok v pluse?', velkost: 82, html: SERIA.replace('top:352px', 'top:985px') + velke(`${p} %`, `Plusový výsledok malo ${cis(P.ma)} obcí a\u00a0miest.`, { v: 160, y: 1075, f: '#ffc04d', tien: 130 }), zdroj: z },
        { typ: 'g', obr: obr('m3-plus2'), nadpis: 'Najťažšie to majú<br>najmenšie obce', velkost: 82, html: veta('Podiel obcí v\u00a0pluse podľa počtu obyvateľov.', 1100), p: pasma5(l, b, (x) => `${Math.round(x.v)} %`), zdroj: z },
        PONUKA,
      ],
      kontrola: P.ma === 1710 && P.pocet === 2844 && p === 60 && l.map((x) => Math.round(x.v)).join() === '52,58,69,76,65',
      text: `Číslo pre samosprávu: ${p} % obcí v pluse\n\nRok 2025 ukončilo s kladným výsledkom hospodárenia ${cis(P.ma)} z ${cis(P.pocet)} obcí a miest.\n\nPodľa počtu obyvateľov:\n${l.map((x) => `• ${x.n}: ${Math.round(x.v)} %`).join('\n')}\n\nVýsledok z účtovnej závierky je rozdiel výnosov a nákladov. Patria doň aj odpisy majetku, preto mínus ešte neznamená, že obci chýbajú peniaze na účte.\n\nAko skončila vaša obec?\n\nPracujete pre obec alebo mesto? Pripravíme vám grafiku s vašimi číslami a porovnaním s okolím. Napíšte nám správu.\n\nZdroj: register účtovných závierok, rok 2025, Štatistický úrad SR, vlastný výpočet`,
      tagy: `${TAGY} #samosprava #rozpocet #hospodarenie`,
      popisy: [`Veľká pokladnička v tvare prasiatka pred obecným úradom. V pluse skončilo ${p} % obcí.`, `Podiel obcí v pluse podľa veľkosti: ${l.map((x) => `${x.n} ${Math.round(x.v)} %`).join(', ')}.`, 'Ponuka: pripravíme grafiku s číslami vašej obce.'],
    };
  },
  // Stupeň urbanizácie Eurostat (DEGURBA): 1 husto osídlené mestá, 2 mestečká a predmestia, 3 vidiek
  'mesto-ci-vidiek': (D) => {
    const V = D.marec.vidiek, sp = V.reduce((a, x) => a + x.ludi, 0), p = V.map((x) => Math.round((100 * x.ludi) / sp)), b = body('m3-vid2'), z = 'Zdroj: Eurostat 2026, ŠÚ SR 2025';
    return {
      snimky: [
        { typ: 'g', obr: obr('m3-vid1'), nadpis: 'Žije nás viac v meste,<br>alebo na vidieku?', velkost: 76, html: velke(`${p[2]} %`, 'z\u00a0nás žije na vidieku, najviac zo\u00a0všetkých skupín.', { v: 160, y: 1060, f: '#ffc04d', tien: 90 }), zdroj: z },
        { typ: 'g', obr: obr('m3-vid2'), nadpis: 'Keby nás bolo<br>na Slovensku sto', velkost: 88, html: veta('Jedna postavička je jeden človek zo\u00a0sto.', 1130), p: [[2, 'd-3', 'vidiek'], [1, 'd0', 'mestečká<br>a predmestia'], [0, 'd3', 'veľké mestá']].flatMap(([i, k, n]) => [[`<b>${p[i]}</b>`, b[k][0], b[k][1] + 30, 64, '#ffd27a'], [STRED(n), b[k][0], b[k][1] + 105, 34, '#fff']]), zdroj: z },
      ],
      kontrola: p.join() === '21,37,42' && V.map((x) => x.obci).join() === '8,314,2565',
      text: `Žije nás viac v meste, alebo na vidieku?\n\nEurostat delí obce podľa toho, ako husto sú osídlené. Na Slovensku žije:\n• ${p[2]} % ľudí na vidieku, v ${cis(V[2].obci)} obciach\n• ${p[1]} % v mestečkách a na predmestiach, v ${cis(V[1].obci)} obciach\n• ${p[0]} % vo veľkých mestách, je ich ${V[0].obci}\n\nDo skupín sa teda neráta, či má obec úradne titul mesto.\n\nKde by si chcel bývať ty?\n\nZdroj: Eurostat, stupeň urbanizácie obcí 2026; Štatistický úrad SR, obyvatelia k 31. 12. 2025, vlastný výpočet`,
      tagy: `${TAGY} #vidiek #mesto #byvanie`,
      popisy: ['Vľavo dedina s kostolom a ovcami, vpravo mesto s vysokými domami.', `Sto postavičiek v troch skupinách: vidiek ${p[2]}, mestečká a predmestia ${p[1]}, veľké mestá ${p[0]}.`],
    };
  },
  'dve-obce-314': (D) => {
    const P = D.marec.pi, z = 'Zdroj: ŠÚ SR, 31. 12. 2025';
    return {
      snimky: [
        { typ: 'g', obr: obr('m3-pi1'), nadpis: 'V ktorej obci žije<br>presne 314 ľudí?', velkost: 82, html: `<div class="tmd" style="height:330px;background:linear-gradient(#03050900,#030509e0 45%)"></div>` + veta('Dnes je deň čísla pí, teda 3,14. Na\u00a0obrázku je 314 postavičiek.', 1110), zdroj: z },
        { typ: 'g', obr: obr('m3-pi2'), nadpis: 'Sú dve<br>a obe na východe', velkost: 92, html: velke('314', 'ľudí má obec Nižné Ladičkovce aj Šandal.', { v: 150, y: 1065, f: '#ffc04d', tien: 90 }), zdroj: z },
      ],
      kontrola: P.map((x) => x.join()).sort().join('|') === 'Nižné Ladičkovce,Humenné|Šandal,Stropkov',
      text: `V ktorej obci žije presne 314 ľudí?\n\n14. marec je deň čísla pí, lebo začína číslicami 3,14. Pozreli sme sa preto, kde na Slovensku žije práve 314 obyvateľov. Sú to dve obce:\n• Nižné Ladičkovce, okres Humenné\n• Šandal, okres Stropkov\n\nPočet platil na konci roka 2025, odvtedy sa mohol zmeniť.\n\nKoľko ľudí žije u vás?\n\nZdroj: Štatistický úrad SR, počet obyvateľov k 31. 12. 2025`,
      tagy: `${TAGY} #denpi #matematika #obec`,
      popisy: ['314 postavičiek tvorí znak čísla pí.', 'Dve dediny so značkami Nižné Ladičkovce a Šandal.'],
    };
  },
  'otazka-nehody': (D) => {
    const H = D.marec.nehody, T = H.okresy.slice(0, 5), z = 'Zdroj: MV SR, rok 2025', n = H.okresy.find((x) => x.n === 'Nitra');
    return {
      snimky: [
        { typ: 'g', obr: obr('t-neh1'), nadpis: 'Kde je najviac<br>nehôd?', velkost: 74, html: NASA_OTAZKA, zdroj: z },
        { typ: 'g', obr: obr('t-neh2'), nadpis: 'Najviac v Bratislave,<br>na tisíc ľudí v Nitre', velkost: 68, html: NASA_OTAZKA + `<div class="tmd" style="height:300px;background:linear-gradient(#03050900,#030509e8 40%)"></div>` + `<div style="left:72px;top:1130px;width:936px;font-size:35px;line-height:1.28;font-weight:700">Počet dopravných nehôd v\u00a0okresoch za rok. V\u00a0okrese Nitra pripadá na tisíc ľudí ${cis(n.na1000, 1)} nehody, v\u00a0Bratislave ${cis(T[0].na1000, 1)}.</div>`, zdroj: z },
        VYZVA_NASA,
      ],
      kontrola: H.rok === '2025' && H.sr.join() === '10945,220,834,4565' && T.map((x) => x.n + x.v).join() === 'Bratislava1045,Nitra691,Prešov546,Žilina515,Poprad398' && n.na1000.toFixed(1) === '4.2' && T[0].na1000.toFixed(1) === '2.2',
      text: `Kde sa stáva najviac dopravných nehôd?\n\nOkresy s najväčším počtom v roku 2025:\n${T.map((x, i) => `${i + 1}. ${x.n}: ${cis(x.v)}`).join('\n')}\n\nV prepočte na tisíc obyvateľov je na tom horšie okres Nitra (${cis(n.na1000, 1)}) než Bratislava (${cis(T[0].na1000, 1)}). Ráta sa však aj tranzit, teda autá, ktoré okresom len prechádzajú.\n\nNa celom Slovensku polícia zaznamenala ${cis(H.sr[0])} nehôd, zahynulo pri nich ${H.sr[1]} ľudí.\n\nKtoré miesto vo vašom okolí je podľa teba najnebezpečnejšie?\n\nZdroj: Ministerstvo vnútra SR, štatistika dopravnej nehodovosti 2025; Štatistický úrad SR, vlastný výpočet`,
      tagy: `${TAGY} #doprava #nehody #cesta`,
      popisy: ['Školská tabuľa s dvoma autami, výstražným trojuholníkom a otázkou, kde je najviac nehôd.', `Stĺpce na tabuli, počet nehôd v okrese: ${T.map((x) => `${x.n} ${cis(x.v)}`).join(', ')}.`, 'Výzva: napíš otázku do komentára.'],
    };
  },
  // Úbytok stromov zo satelitu: Hansen Global Forest Change 2025 v1.13 (CC BY 4.0), plochy s aspoň 30 % stromov v roku 2000, súčet 2016 až 2025, rátané 2. 1. 2027
  'otazka-ubytok-lesa': () => {
    const K = [['Žilinský', 41156], ['Banskobystrický', 26648], ['Prešovský', 16364], ['Košický', 12140], ['Trenčiansky', 6270], ['Nitriansky', 2132], ['Trnavský', 2062], ['Bratislavský', 2028]], z = 'Zdroj: Hansen/UMD, 2016 až 2025', sp = K.reduce((a, x) => a + x[1], 0);
    return {
      snimky: [
        { typ: 'g', obr: obr('t-les1'), nadpis: 'Koľko lesa<br>u nás ubudlo?', velkost: 74, html: NASA_OTAZKA, zdroj: z },
        { typ: 'g', obr: obr('t-les2'), nadpis: 'Za desať rokov<br>takmer 109-tisíc hektárov', velkost: 68, html: NASA_OTAZKA + `<div class="tmd" style="height:300px;background:linear-gradient(#03050900,#030509e8 40%)"></div>` + `<div style="left:72px;top:1130px;width:936px;font-size:35px;line-height:1.28;font-weight:700">V\u00a0tisícoch hektárov. Satelit nerozlíši ťažbu od vetra či\u00a0lykožrúta.</div>`, zdroj: z },
        VYZVA_NASA,
      ],
      kontrola: Math.abs(sp - 108797) < 10,
      text: `Koľko lesa na Slovensku ubudlo?\n\nSatelitné snímky ukazujú, že v rokoch 2016 až 2025 zmizli stromy z takmer 109-tisíc hektárov. Je to asi 4,6 % plochy, kde rástli v roku 2000.\n\nPodľa krajov, v tisícoch hektárov:\n${K.map(([n, v]) => `• ${n}: ${cis(v / 1000, 1)}`).join('\n')}\n\nPozor na dve veci. Satelit nerozlíši ťažbu od vetra, lykožrúta či výstavby. A na mnohých miestach už rastie nový les, ktorý toto číslo nezachytáva.\n\nAko vyzerá les pri vás?\n\nZdroj: Hansen/UMD/Google/USGS/NASA, Global Forest Change 2025 (CC BY 4.0), vlastný výpočet`,
      tagy: `${TAGY} #les #priroda #satelit`,
      popisy: ['Školská tabuľa so stromami, pňami a otázkou, koľko lesa ubudlo.', `Pásy na tabuli, tisíce hektárov podľa krajov: ${K.map(([n, v]) => `${n} ${cis(v / 1000, 1)}`).join(', ')}.`, 'Výzva: napíš otázku do komentára.'],
    };
  },
  // Koniec príspevkov 1. až 14. 3. 2027
};
