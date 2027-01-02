// Faktická poznámka, príspevky o 9:23 na 1. až 14. marca 2027 (scény grafika/sceny/fm1.py, po dvoch).
import { obr, body, velke, veta as veta0 } from './grafika.mjs';
const veta = (t, ...x) => veta0(t.replace(/(^|[\s\u00a0])([ksvzouaiKSVZOUAI]) /g, '$1$2\u00a0'), ...x);
const TAGY = '#slovensko #parlament #narodnarada', STRED = (h) => `<div style="position:static;text-align:center;line-height:1.2">${h}</div>`;
const popis = (b, v, t, f, y, vel = 52, m = 32) => [STRED(`<b style="font-size:${vel}px;color:${f}">${v}</b>${t ? `<br>${t}` : ''}`), b[0], y, m, '#fff'];
const s = (n, nadpis, html, zdroj, velkost = 92, p) => ({ typ: 'g', obr: obr(`fm-${n}`), nadpis, velkost, ...(p && { p }), html, zdroj });

export const MAREC = {
  'cislo-zakona': () => {
    const b = body('fm-zak2'), z = 'Zdroj: zákon č. 400/2015 Z. z., § 12';
    return {
      snimky: [
        s('zak1', 'Čo znamená toto<br>číslo zákona?', veta('Takto sa označuje každý nový zákon.', 1085), z, 92),
        s('zak2', 'Má tri časti', veta('Zákon číslo 180 z roku 2014 hovorí o voľbách.', 1120), z, 104, [popis(b.a, 'poradie', 'v tom roku', '#ffc04d', 985), popis(b.b, 'rok', 'vyhlásenia', '#7fe9cf', 985), popis(b.c, 'kde', 'vyšiel', '#a9c4ff', 985)]),
      ],
      kontrola: true,
      text: 'V správach počujete „zákon číslo 180 z roku 2014“. Čo tie čísla znamenajú?\n\n• 180 je poradie. V tom roku vyšiel v zbierke ako stoosemdesiaty predpis.\n• 2014 je rok, v ktorom ho vyhlásili.\n• Z. z. je skratka Zbierky zákonov Slovenskej republiky.\n\nPri starších predpisoch nájdete skratku Zb., tie vyšli ešte v spoločnej zbierke Česko-Slovenska. Podľa čísla zákon rýchlo nájdete na portáli Slov-Lex.\n\nVedeli ste, čo znamená Z. z.?\n\nZdroj: zákon č. 400/2015 Z. z. o tvorbe právnych predpisov a o Zbierke zákonov, § 12',
      tagy: `${TAGY} #zakony #vedeliste`,
      popisy: ['Veľká modrá tabuľa s nápisom Zákon číslo 180/2014 Z. z.', 'Tri kocky s nápismi 180, 2014 a Z. z.'],
    };
  },
  'vysledok-z-okrsku': () => {
    const z = 'Zdroj: zákon č. 180/2014 Z. z., § 30';
    return {
      snimky: [
        s('okv1', 'Ako hlasovali<br>vo vašom okrsku?', veta('Obec musí zverejniť zápisnicu s výsledkom.', 1085), z, 92),
        s('okv2', 'Kde ju nájdete?', veta('Na webe obce alebo na úradnej tabuli. Povinnosť trvá 30 dní.', 1060), z, 100),
      ],
      kontrola: true,
      text: 'Výsledky volieb poznáme za celú krajinu. Ako však dopadli v miestnosti, kde ste hlasovali vy?\n\nOkrsková komisia spíše po sčítaní zápisnicu. Obec ju musí bezodkladne zverejniť na svojom webe, a ak ho nemá, na úradnej tabuli. Povinnosť sa končí uplynutím 30 dní od zverejnenia, preto sa oplatí pozrieť čo najskôr.\n\nPozreli ste si už niekedy výsledok zo svojho okrsku?\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 30',
      tagy: `${TAGY} #volby #obec`,
      popisy: ['Úradná tabuľa pred obecným úradom, lupa je nad zápisnicou.', 'Kalendár s tridsiatimi dňami a obrazovka so stĺpcami.'],
    };
  },
  'kde-skoncili-navrhy': () => {
    const b = body('fm-kon2'), z = 'Zdroj: nrsr.sk, k 15. 12. 2026';
    return {
      snimky: [
        s('kon1', 'Kde skončia<br>návrhy zákonov?', veta('Sledovali sme ich od októbra 2023.', 1085), z, 94),
        s('kon2', 'Viac ich zastavia,<br>ako schvália', veta('Zvyšok vzali späť, vrátil ich prezident alebo čakajú.', 1135), z, 80, [popis(b.a, '364', 'prešlo všetkými čítaniami', '#7fe9cf', 1000, 62, 30), popis(b.b, '382', 'neprešlo prvým čítaním', '#ff9d90', 1000, 62, 30)]),
      ],
      kontrola: true,
      text: 'Do parlamentu príde návrh zákona. Aká je šanca, že z neho zákon aj bude?\n\nOd októbra 2023 prešlo všetkými troma čítaniami 364 návrhov. Ďalších 382 sa skončilo hneď v prvom čítaní, lebo Národná rada rozhodla, že v rokovaní nebude pokračovať.\n\nOstatné ešte čakajú, navrhovateľ ich vzal späť alebo ich vrátil prezident.\n\nČakali by ste tento pomer?\n\nZdroj: nrsr.sk, stav návrhov zákonov k 15. 12. 2026, vlastný výpočet',
      tagy: `${TAGY} #zakony #cisla`,
      popisy: ['Budova parlamentu a okolo nej poletujú návrhy zákonov.', 'Dve kopy papierov, zelená s 364 a červená s 382 návrhmi.'],
    };
  },
  'co-nie-je-zakazane': () => {
    const z = 'Zdroj: Ústava SR, čl. 2';
    return {
      snimky: [
        s('cna1', 'Čo smie občan?', veta('Všetko, čo mu zákon nezakazuje.', 1085), z, 108),
        s('cna2', 'Čo smie úrad?', veta('Len to, čo mu dovoľuje ústava a zákon.', 1085), z, 108),
      ],
      kontrola: true,
      text: 'Pre občana a pre úrad platí v ústave opačné pravidlo.\n\n• Občan môže robiť všetko, čo zákon nezakazuje. Nikto ho nesmie nútiť do niečoho, čo zákon neukladá.\n• Štátny orgán môže konať len na základe ústavy a tak, ako to ustanoví zákon.\n\nKeď teda od vás úrad niečo žiada, môžete sa opýtať, podľa ktorého zákona.\n\nPoznali ste tento rozdiel?\n\nZdroj: Ústava Slovenskej republiky, čl. 2 ods. 2 a 3',
      tagy: `${TAGY} #ustava #prava`,
      popisy: ['Človek prechádza dokorán otvorenou bránou do prírody.', 'Úradník na úzkych schodoch zo znakov paragrafu, po stranách sú krížiky.'],
    };
  },
  'staznost-na-urad': () => {
    const z = 'Zdroj: zákon č. 9/2010 Z. z., § 5 a 13';
    return {
      snimky: [
        s('sta1', 'Ako sa sťažovať<br>na úrad?', veta('Písomne. Na papieri alebo elektronicky.', 1085), z, 96),
        s('sta2', 'Kedy musia<br>odpovedať?', velke('60', 'pracovných dní má úrad. Pri náročnej sťažnosti ich môže byť o 30 viac.', { v: 170, y: 975, f: '#ffd27a' }), z, 96),
      ],
      kontrola: true,
      text: 'Úrad pochybil alebo nekoná. Ako podať sťažnosť, aby sa ňou musel zaoberať?\n\n• Musí byť písomná, na papieri alebo v elektronickej podobe.\n• Uveďte meno, priezvisko a adresu pobytu.\n• Papierovú sťažnosť vlastnoručne podpíšte.\n• Napíšte jasne, proti čomu sa sťažujete a čo žiadate.\n\nÚrad ju má vybaviť do 60 pracovných dní. Pri náročnej môže lehotu predĺžiť o ďalších 30 a musí vám to písomne oznámiť.\n\nPodávali ste už niekedy sťažnosť?\n\nZdroj: zákon č. 9/2010 Z. z. o sťažnostiach, § 5 a § 13',
      tagy: `${TAGY} #urad #prava`,
      popisy: ['List letí do žltej schránky pred úradom.', 'Dva kalendárne listy, spolu šesťdesiat políčok.'],
    };
  },
  'pamatny-den': () => {
    const z = 'Zdroj: zákon č. 241/1993 Z. z., § 3';
    return {
      snimky: [
        s('pam1', '6. marec je<br>pamätný deň', veta('Pripomíname si obete pandémie COVID-19.', 1085), z, 100),
        s('pam2', 'Spomíname', veta('Pamätný deň nie je štátny sviatok.', 1085), z, 110),
      ],
      kontrola: true,
      text: 'Dnes je Deň obetí pandémie COVID-19. Slovensko ho má v zákone medzi pamätnými dňami.\n\nPamätný deň nie je štátny sviatok ani deň pracovného pokoja. Pripomína udalosť alebo ľudí, na ktorých sa nemá zabudnúť. V tom istom zákone je aj Deň obetí banských nešťastí alebo Deň nespravodlivo stíhaných.\n\nMyslíme na všetkých, ktorým niekto chýba.\n\nZdroj: zákon č. 241/1993 Z. z. o štátnych sviatkoch, dňoch pracovného pokoja a pamätných dňoch, § 3',
      tagy: `${TAGY} #pamatnyden #spomienka`,
      popisy: ['Kalendárny list 6. marec obklopený zapálenými sviečkami.', 'Množstvo zapálených sviečok v tme.'],
    };
  },
  'poslanci-susedov': () => {
    const b = body('fm-sus2'), z = 'Zdroj: ústavy a parlamenty<br>piatich krajín';
    const k = (p, n, t, f) => [STRED(`<b style="font-size:46px;color:${f}">${n}</b> ${t}`), p[0], p[1] + 34, 30, '#fff'];
    return {
      snimky: [
        s('sus1', 'Koľko poslancov<br>majú susedia?', veta('Vybrali sme susedov v Európskej únii.', 1085), z, 94),
        s('sus2', 'Poľsko ich má 3× viac', veta('Každá postava je jeden poslanec.', 1120), z, 78, [k(b.pl, 460, 'Poľsko', '#ffc04d'), k(b.hu, 199, 'Maďarsko', '#7fe9cf'), k(b.cz, 200, 'Česko', '#c9b5ff'), k(b.sk, 150, 'Slovensko', '#a9c4ff'), k(b.at, 183, 'Rakúsko', '#ff9d90')]),
      ],
      kontrola: 460 / 150 > 3,
      text: 'Národná rada má 150 poslancov. Koľko ich majú susedia v Európskej únii?\n\n• Poľsko: 460\n• Česko: 200\n• Maďarsko: 199\n• Rakúsko: 183\n• Slovensko: 150\n\nRátame komoru, ktorú volia priamo občania. Česko, Poľsko a Rakúsko majú popri nej aj druhú komoru, senát alebo spolkovú radu.\n\nKoľko poslancov by podľa vás stačilo nám?\n\nZdroj: Ústava Slovenskej republiky, čl. 73, Medziparlamentná únia (IPU Parline) a parlamenty uvedených krajín',
      tagy: `${TAGY} #poslanci #susedia`,
      popisy: ['Budova parlamentu a vlajky Maďarska, Česka, Poľska a Rakúska.', 'Päť polkruhov z postáv: Poľsko 460, Maďarsko 199, Česko 200, Slovensko 150, Rakúsko 183.'],
    };
  },
  'zeny-a-volby': () => {
    const b = body('fm-zen2'), z = 'Zdroj: TASR a Slovenská národná knižnica';
    return {
      snimky: [
        s('zen1', 'Odkedy volia<br>ženy parlament?', veta('Prvé voľby do parlamentu Československa boli v roku 1920.', 1060), z, 94),
        s('zen2', 'Koľko ich zvolili?', veta('Toľko ich bolo v prvom zvolenom Národnom zhromaždení.', 1120), z, 96, [popis(b.a, '12', 'poslankýň', '#ffd27a', 975, 66, 34), popis(b.b, '3', 'senátorky', '#7fe9cf', 975, 66, 34)]),
      ],
      kontrola: 12 + 3 === 15,
      text: 'Dnes je Medzinárodný deň žien. Viete, odkedy môžu ženy u nás voliť parlament?\n\nPrvé voľby do Národného zhromaždenia Československa sa konali 18. apríla 1920. Voliť mohli muži aj ženy od 21 rokov a voliť bolo dokonca povinné. Československo patrilo medzi prvé krajiny, ktoré ženám toto právo dali.\n\nV novom parlamente zasadlo 12 poslankýň a 3 senátorky.\n\nRozprávala vám o tom niekedy stará mama?\n\nZdroj: TASR a Slovenská národná knižnica, Česká televízia',
      tagy: `${TAGY} #mdz #zeny #historia`,
      popisy: ['Štyri ženy v dlhých sukniach a klobúkoch čakajú pri volebnej schránke, nad nimi nápis 18. apríl 1920.', 'Dvanásť žien na väčšom a tri na menšom stupni.'],
    };
  },
  'telegraf-v-ustave': () => {
    const z = 'Zdroj: Ústava SR, čl. 22';
    return {
      snimky: [
        s('tel1', 'Prečo je v ústave<br>telegraf?', veta('Spomína ho tam, kde chráni naše správy.', 1085), z, 94),
        s('tel2', 'Chráni aj e-mail', veta('Ústava pridáva telefón a iné podobné zariadenia.', 1085), z, 100),
      ],
      kontrola: true,
      text: 'V slovenskej ústave nájdete aj slovo telegraf. Prečo?\n\nČlánok 22 zaručuje listové tajomstvo a tajomstvo správ, ktoré posielame telefónom, telegrafom alebo iným podobným zariadením. Vďaka tým posledným slovám sa ochrana týka aj moderných spôsobov, ako si píšeme.\n\nČítať cudzie správy možno len v prípadoch, ktoré ustanoví zákon.\n\nPoslali ste alebo dostali ste niekedy telegram?\n\nZdroj: Ústava Slovenskej republiky, čl. 22',
      tagy: `${TAGY} #ustava #sukromie`,
      popisy: ['Starý telegraf na podstavci, za ním stĺpy s drôtmi.', 'List, telefón a počítač, každý so zlatým zámkom.'],
    };
  },
  'ako-citat-paragraf': () => {
    const b = body('fm-par2'), z = 'Zdroj: zákon č. 180/2014 Z. z., § 24';
    return {
      snimky: [
        s('par1', 'Viete čítať<br>paragrafy?', veta('Ukážeme vám, čo znamená § 24 ods. 4 písm. a).', 1085), z, 104),
        s('par2', 'Od veľkého<br>k malému', veta('Ako adresa: najprv ulica, potom dom a byt.', 1130), z, 96, [popis(b.d0, 'paragraf', 'jedna téma', '#ffc04d', 1000, 42, 30), popis(b.d1, 'odsek', 'číslo v zátvorke', '#7fe9cf', 1000, 42, 30), popis(b.d2, 'písmeno', 'bod zoznamu', '#a9c4ff', 1000, 42, 30)]),
      ],
      kontrola: true,
      text: 'Paragraf 24, odsek 4, písmeno a. Znie to zložito, no je to len adresa v zákone.\n\n• Paragraf (§) je časť zákona o jednej téme.\n• Odsek je číslo v zátvorke, napríklad (4).\n• Písmeno označuje jednu položku zoznamu v odseku.\n\nÚstava paragrafy nemá, delí sa na články. Preto sa pri nej píše čl. 22.\n\nNa obrázku je len príklad, nie skutočné ustanovenie.\n\nUľahčí vám to čítanie zákonov?\n\nZdroj: označovanie častí zákona podľa zákona č. 180/2014 Z. z. a Ústavy Slovenskej republiky',
      tagy: `${TAGY} #zakony #vedeliste`,
      popisy: ['Veľký zlatý znak paragrafu medzi dvoma zákonmi.', 'Tri schody s kockami § 24, (4) a a).'],
    };
  },
  'koniec-starej-vlady': () => {
    const b = body('fm-dem2'), z = 'Zdroj: Ústava SR, čl. 113 a 117', k = (i, t, f) => [STRED(`<b style="font-size:34px;color:${f}">${t}</b>`), b[`d${i}`][0], 1000, 34, f];
    return {
      snimky: [
        s('dem1', 'Kedy končí<br>stará vláda?', veta('Po voľbách musí podať demisiu. Hneď však neodíde.', 1060), z, 100),
        s('dem2', 'Krajina nie je<br>bez vlády', veta('Stará vláda pracuje, kým nevznikne nová.', 1100), z, 92, [k(0, 'voľby', '#a9c4ff'), k(1, 'schôdza', '#7fe9cf'), k(2, 'demisia', '#ffd27a'), k(3, 'nová vláda', '#c9b5ff')]),
      ],
      kontrola: true,
      text: 'Sú po voľbách. Kto riadi krajinu, kým sa nová vláda nedohodne?\n\nStále tá stará. Po prvej, ustanovujúcej schôdzi nového parlamentu musí podať demisiu. Svoju funkciu však vykonáva až do utvorenia novej vlády, takže úrady fungujú ďalej.\n\nNová vláda má potom 30 dní na to, aby predstúpila pred parlament s programom a požiadala o dôveru.\n\nVedeli ste, že demisia je povinná?\n\nZdroj: Ústava Slovenskej republiky, čl. 113 a čl. 117',
      tagy: `${TAGY} #vlada #volby`,
      popisy: ['Vláda sedí za stolom, pred ním stoja zbalené kufre.', 'Štyri stupne: volebná schránka, parlament, demisia a nová vláda.'],
    };
  },
  'spravne-sudy': () => {
    const z = 'Zdroj: zákon č. 371/2004 Z. z., § 3a a 4a', b = body('fm-spr2'), k = (i, t, f, dx, dy) => [STRED(`<b style="font-size:34px;color:${f}">${t}</b>`), b[`m${i}`][0] + dx, b[`m${i}`][1] + dy, 34, f];
    return {
      snimky: [
        s('spr1', 'Kto rozhodne<br>spor s úradom?', veta('Správny súd. Na Slovensku sú tri.', 1085), z, 98),
        s('spr2', 'Ktorý je váš?', veta('Nad nimi je Najvyšší správny súd v Bratislave.', 1085), z, 108, [k(0, 'Bratislava', '#ffd27a', 75, 190), k(1, 'Banská Bystrica', '#7fe9cf', 10, -130), k(2, 'Košice', '#a9c4ff', 20, 165)]),
      ],
      kontrola: true,
      text: 'Myslíte si, že úrad rozhodol nesprávne? Jeho rozhodnutie môže preskúmať správny súd. Sú tri:\n\n• Bratislava pre Bratislavský, Trnavský a Nitriansky kraj\n• Banská Bystrica pre Banskobystrický, Žilinský a Trenčiansky kraj\n• Košice pre Košický a Prešovský kraj\n\nNad nimi stojí Najvyšší správny súd so sídlom v Bratislave. Pred žalobou treba spravidla využiť odvolanie na úrade.\n\nVedeli ste, ktorý súd patrí vám?\n\nZdroj: zákon č. 371/2004 Z. z. o sídlach a obvodoch súdov, § 3a a § 4a, zákon č. 162/2015 Z. z. Správny súdny poriadok',
      tagy: `${TAGY} #sud #urad`,
      popisy: ['Váhy, na jednej miske je človek, na druhej úrad.', 'Mapa krajov v troch farbách podľa správnych súdov.'],
    };
  },
  'statne-obcianstvo': () => {
    const z = 'Zdroj: zákon č. 40/1993 Z. z., § 7 a 8';
    return {
      snimky: [
        s('obc1', 'Ako sa stať občanom<br>Slovenska?', veta('O žiadosti rozhoduje ministerstvo vnútra.', 1085), z, 84),
        s('obc2', 'Treba tu žiť<br>osem rokov', veta('Nepretržite a s trvalým pobytom. Zákon má aj výnimky.', 1060), z, 96),
      ],
      kontrola: true,
      text: 'Čo musí splniť cudzinec, ktorý chce slovenské občianstvo?\n\n• nepretržitý trvalý pobyt aspoň osem rokov pred podaním žiadosti\n• bezúhonnosť\n• znalosť slovenčiny slovom aj písmom a základné vedomosti o krajine\n\nŽiadosť sa podáva písomne a o udelení rozhoduje ministerstvo vnútra. Pre niektorých ľudí platí kratší čas, napríklad pre manželov slovenských občanov.\n\nZvládli by ste test zo znalostí o Slovensku?\n\nZdroj: zákon č. 40/1993 Z. z. o štátnom občianstve Slovenskej republiky, § 7 a § 8',
      tagy: `${TAGY} #obcianstvo #vedeliste`,
      popisy: ['Červený preukaz so štátnym znakom medzi dvoma vlajkami.', 'Osem očíslovaných schodov k slovenskej vlajke, na šiestom stojí človek.'],
    };
  },
  'dni-v-tyzdni': () => {
    const b = body('fm-dni2'), z = 'Zdroj: prepisy rozpravy,<br>nrsr.sk, k 15. 12. 2026', D = [357, 435, 248, 292, 771, 414, 359], N = ['po', 'ut', 'st', 'št', 'pi', 'so', 'ne'];
    return {
      snimky: [
        s('dni1', 'Ktorý deň spomínajú<br>poslanci najviac?', veta('Spočítali sme všetkých sedem.', 1085), z, 80),
        s('dni2', 'Piatok', veta('Najmenej zaznela streda.', 1110), z, 120, [...D.map((n, i) => [STRED(`<b style="font-size:34px;color:${i === 4 ? '#ffd27a' : '#fff'}">${n}</b>`), b[`t${i}`][0], b[`t${i}`][1] - 52, 34, '#fff']), ...N.map((n, i) => [STRED(n), b[`d${i}`][0], 985, 36, '#cfe2ff'])]),
      ],
      kontrola: Math.max(...D) === D[4] && Math.min(...D) === D[2],
      text: 'Pondelok, streda alebo piatok? Ktorý deň zaznie v parlamente najčastejšie?\n\n• piatok: 771 • utorok: 435 • sobota: 414 • nedeľa: 359 • pondelok: 357 • štvrtok: 292 • streda: 248\n\nRátame slová vo všetkých pádoch v prepisoch rozpravy od októbra 2023, bez názvov obcí ako Dunajská Streda.\n\nKtorý deň v týždni máte najradšej vy?\n\nZdroj: prepisy rozpravy na nrsr.sk k 15. 12. 2026, vlastný výpočet',
      tagy: `${TAGY} #tyzden #cisla`,
      popisy: ['Sedem kalendárnych listov s otáznikmi.', 'Sedem stĺpcov, piatkový je zlatý a najvyšší.'],
    };
  },
};
