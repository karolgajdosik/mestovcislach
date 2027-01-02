// Faktická poznámka, videá na 1. až 14. marca 2027 (scény grafika/sceny/fm1.py). Obraz sa hýbe od prvej snímky: šablóna ziva a kvíz s pohyb: 'polohy' v reels.js.
import fs from 'node:fs';
const POHYB = new URL('./grafika/fm-pohyb.json', import.meta.url), TAGY = '#slovensko #parlament';
const Z = fs.existsSync(POHYB) ? JSON.parse(fs.readFileSync(POHYB, 'utf8')) : {};
const ziv = (f) => { const z = Z[f]; if (!z) throw new Error(`Chýba scéna fm-${f}, vyrobí ju grafika/sceny/fm1.py`); return { f, n: z.n, v: z.v, r: z.r, sv: z.sv }; };
/** Popisy pri bodoch scény: [kľúč bodu, číslo, slovo, farba, posun x, posun y] */
const pri = (f, zoznam, v = 50, m = 30) => zoznam.map(([k, n, t, farba = '#fff', dx = 0, dy = 0]) => [`${n ? `<span style="position:static;font-size:${v}px">${n}</span><br>` : ''}<span style="position:static;font-size:${m}px;font-weight:600">${t}</span>`, Z[f].an[k][0] + dx, Z[f].an[k][1] + dy, farba]);
const kviz = (f, nadpis, moznosti, spravna, vysvetlenie, zdroj, x = {}) => ({ typ: 'kviz3d', pohyb: 'polohy', ziv: ziv(f), posun: -190, nadpis, velkostNadpisu: 88, moznosti, spravna, vysvetlenie, zdroj: `Zdroj: ${zdroj}`, ...x });
const ziva = (f, nadpis, veta, zaver, zdroj, x = {}) => ({ typ: 'ziva', ziv: ziv(f), posun: 60, nadpis, velkostNadpisu: 84, veta, zaver, zdroj: `Zdroj: ${zdroj}`, ...x });
const PREPISY = 'prepisy rozpravy, nrsr.sk, k 15. 12. 2026', PREPISY_T = 'Zdroj: prepisy rozpravy na nrsr.sk od októbra 2023 do 15. 12. 2026, vlastný výpočet';

export const MAREC = {
  'fakticka/prvy-zakon-1993': () => ({
    cas: '19:23',
    obraz: kviz('jed', 'O čom bol zákon číslo 1 z roku 1993?', ['O štátnej vlajke', 'O Zbierke zákonov', 'O platoch'], 1, 'Určil, kde sa budú zákony zverejňovať.', 'zákon č. 1/1993 Z. z.', { posun: -170 }),
    text: 'Slovensko malo prvý deň samostatnosti a v zbierke vyšiel zákon číslo 1. O čom bol?\n\nO samotnej Zbierke zákonov. Určil, že v nej budú zverejnené ústava, zákony, nariadenia vlády aj vyhlášky ministerstiev. Predpis začína platiť až vtedy, keď v zbierke vyjde.\n\nDnes namiesto neho platí novší zákon z roku 2015 a zbierka vychádza najmä elektronicky.\n\nTipli ste si správne?\n\nZdroj: zákon NR SR č. 1/1993 Z. z. o Zbierke zákonov Slovenskej republiky, zákon č. 400/2015 Z. z.',
    tagy: `${TAGY} #kviz #zakony #vedeliste`,
  }),
  'fakticka/jedlo-v-parlamente': () => ({
    obraz: ziva('jdl', 'Aké jedlo spomínajú poslanci najčastejšie?', 'Koľkokrát zaznelo od októbra 2023.', 'Vyhráva chlieb. Čakali ste to?', PREPISY, { velkostNadpisu: 80, posun: 20, kedyBody: 2.6, krokBody: 0.6, vy: 1335, velkostVety: 40, body: pri('jdl', [['mli', 120, 'mlieko', '#cfe2ff', 0, 30], ['cuk', 140, 'cukor', '#fff', 0, 30], ['kav', 144, 'káva', '#fff', 0, 30], ['mas', 169, 'maslo', '#ffe27a', 0, -8], ['roz', 187, 'rožok', '#fff', 0, -8], ['chl', 216, 'chlieb', '#ffc04d', 0, -8]], 46, 28) }),
    text: `Chlieb, rožok alebo maslo? O jedle sa v parlamente hovorí prekvapivo často.\n\n• chlieb: 216 • rožok: 187 • maslo: 169 • káva: 144 • cukor: 140 • mlieko: 120\n\nRátame slová vo všetkých pádoch v prepisoch rozpravy od októbra 2023, bez slov predsedajúceho.\n\nČo by ste na zozname čakali vy?\n\n${PREPISY_T}`,
    tagy: `${TAGY} #jedlo #cisla #vedeliste`,
  }),
  'fakticka/po-zaverecnej': () => ({
    obraz: kviz('des', 'Je 22:00 a vy stojíte v rade. Môžete ešte voliť?', ['Áno', 'Nie', 'Len so svedkom'], 0, 'Stačí byť v miestnosti alebo pred ňou.', 'zákon č. 180/2014 Z. z., § 28', { velkostNadpisu: 80, krok: true, beh: 2.3, plav: 0.035, posun: -230 }),
    text: 'Volebný deň sa končí, no pred vami je ešte desať ľudí. Stihnete to?\n\nÁno. Keď čas na hlasovanie uplynie, hlasovať môžu všetci, ktorí sú už vo volebnej miestnosti alebo pred ňou. Až potom sa miestnosť zavrie a predseda komisie vyhlási hlasovanie za skončené.\n\nKto príde neskôr, už hlasovať nemôže.\n\nTipli ste si správne?\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 28',
    tagy: `${TAGY} #kviz #volby #vedeliste`,
    cas: '19:23',
  }),
  'fakticka/milion-alebo-miliarda': () => ({
    obraz: ziva('mil', 'Zaznie v sále častejšie milión, alebo miliarda?', 'Milión. Jedna minca je 300 vyslovení.', 'Jedna miliarda je tisíc miliónov.', PREPISY, { velkostNadpisu: 78, body: pri('mil', [['MILIÓN', '8 576', 'milión', '#ffd27a', 0, 460], ['MILIARDA', '5 030', 'miliarda', '#a9c4ff', 0, 350]], 62, 34), kedyBody: 2.7, krokBody: 0.9 }),
    text: `Milión, alebo miliarda? Čo zaznie v parlamente častejšie?\n\nOd októbra 2023 padlo slovo milión 8 576-krát, slovo miliarda 5 030-krát. Jedna miliarda je pritom tisíc miliónov.\n\nRátame ich vo všetkých pádoch v prepisoch rozpravy.\n\nViete si miliardu eur predstaviť?\n\n${PREPISY_T}`,
    tagy: `${TAGY} #peniaze #cisla #vedeliste`,
    cas: '19:23',
  }),
  'fakticka/jaskyne': () => ({
    obraz: kviz('jas', 'Komu patria jaskyne na Slovensku?', ['Majiteľovi pozemku', 'Obci', 'Štátu'], 2, 'Hovorí to priamo ústava.', 'Ústava SR, čl. 4', { velkostNadpisu: 92, posun: -170 }),
    text: 'Pod vlastnou záhradou objavíte jaskyňu. Bude vaša?\n\nNebude. Podľa ústavy vlastní jaskyne Slovenská republika. Rovnako jej patrí nerastné bohatstvo, podzemné vody, prírodné liečivé zdroje a vodné toky.\n\nŠtát má tieto veci chrániť pre dnešných ľudí aj pre ďalšie generácie.\n\nKtorú jaskyňu máte najradšej?\n\nZdroj: Ústava Slovenskej republiky, čl. 4 ods. 1',
    tagy: `${TAGY} #kviz #ustava #jaskyne`,
  }),
  'fakticka/parlamentna-straz': () => ({
    obraz: ziva('str', 'Kto stráži parlament?', 'Parlamentná stráž. Dbá o poriadok v budove.', 'Do sály vstúpi na výzvu predsedu alebo podpredsedu.', 'zákon č. 350/1996 Z. z., § 144a', { velkostNadpisu: 104, kedyVeta: 2, krok: true, beh: 2 }),
    text: 'Kto sa stará o poriadok v Národnej rade?\n\nParlamentná stráž. Chráni poriadok a bezpečnosť v budove aj všade tam, kde parlament rokuje.\n\nDo rokovacej sály môže vstúpiť na výzvu predsedu alebo podpredsedu parlamentu, keď bezprostredne hrozí ohrozenie ľudí alebo škoda na majetku. Bez výzvy len vtedy, keď v sále nie sú alebo ju nemôžu dať.\n\nPočuli ste o nej už niekedy?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 144a',
    tagy: `${TAGY} #narodnarada #bezpecnost #vedeliste`,
    cas: '19:23',
  }),
  'fakticka/slub-prezidenta': () => ({
    obraz: kviz('slb', 'Do rúk koho skladá prezident sľub?', ['Predsedu vlády', 'Predsedu Ústavného súdu', 'Predsedu parlamentu'], 1, 'Koná sa to pred Národnou radou.', 'Ústava SR, čl. 104', { velkostNadpisu: 92 }),
    text: 'Nový prezident skladá sľub. Komu ho dáva do rúk?\n\nPredsedovi Ústavného súdu, a to pred Národnou radou. Sľubuje vernosť republike a to, že bude zachovávať ústavu aj ostatné zákony.\n\nAk by sľub odmietol alebo ho zložil s výhradou, jeho voľba by bola neplatná.\n\nTipli ste si správne?\n\nZdroj: Ústava Slovenskej republiky, čl. 104',
    tagy: `${TAGY} #kviz #prezident #ustava`,
    cas: '19:23',
  }),
  'fakticka/guverner-narodnej-banky': () => ({
    obraz: ziva('guv', 'Ako sa stať guvernérom Národnej banky?', 'Cesta vedie cez tri úrady.', 'Jedno obdobie trvá šesť rokov, najviac dve.', 'zákon č. 566/1992 Zb., § 7', { velkostNadpisu: 82, posun: 20, beh: 1.9, krok: true, kedyBody: 2.7, krokBody: 1.0, vy: 1345, body: pri('guv', [['t0', '', '1. vláda<br>navrhne', '#7fe9cf', 0, 130], ['t1', '', '2. parlament<br>schváli', '#a9c4ff', 0, 155], ['t2', '', '3. prezident<br>vymenuje', '#ffd27a', 0, 180]], 50, 34) }),
    text: 'Guvernér vedie Národnú banku Slovenska. Kto o ňom rozhoduje?\n\n1. Vláda navrhne kandidáta.\n2. Národná rada návrh schváli.\n3. Prezident guvernéra vymenuje.\n\nFunkčné obdobie trvá 6 rokov a ten istý človek môže mať najviac 2 také obdobia. Musí mať vysokú školu a aspoň päť rokov praxe v oblasti meny alebo financií.\n\nVedeli ste, že to ide cez tri úrady?\n\nZdroj: zákon č. 566/1992 Zb. o Národnej banke Slovenska, § 7',
    tagy: `${TAGY} #banka #peniaze #vedeliste`,
  }),
  'fakticka/bez-limitu': () => ({
    obraz: kviz('lim', 'Kto smie v parlamente hovoriť bez limitu?', ['Predseda klubu', 'Minister', 'Prezident'], 2, 'Aj predseda vlády a predseda parlamentu.', 'zákon č. 350/1996 Z. z., § 28', { velkostNadpisu: 78, posun: -210, krok: true, beh: 2.3, plav: 0.05 }),
    text: 'Poslancov v rozprave stráži časomer. Kto ho mať nemusí?\n\nPrezident, predseda vlády a predseda Národnej rady. Keď požiadajú o slovo, zákon im rečnícky čas neobmedzuje. Členovia vlády a podpredsedovia parlamentu majú k jednej veci spravidla spolu 20 minút.\n\nVýnimkou je napríklad minister, o ktorom sa rokuje pri vyslovení nedôvery. Ten limit nemá.\n\nTipli ste si správne?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 28',
    tagy: `${TAGY} #kviz #narodnarada #vedeliste`,
    cas: '19:23',
  }),
  'fakticka/umela-inteligencia': () => ({
    obraz: ziva('rob', 'Ako často sa v parlamente hovorí o umelej inteligencii?', 'Za rok viac ako trojnásobok.', 'Používate ju aj vy?', PREPISY, { velkostNadpisu: 76, body: pri('rob', [['t0', 72, 'zmienok', '#a9c4ff', 0, -10], ['t1', 65, 'zmienok', '#7fe9cf', 0, -10], ['t2', 228, 'zmienok', '#ffc04d', 0, 0]], 66, 30), kedyBody: 2.7, krokBody: 0.8, vy: 1340 }),
    text: `Koľkokrát zaznelo v parlamente spojenie umelá inteligencia?\n\nV roku 2024 to bolo 72-krát, v roku 2025 65-krát a v roku 2026 228-krát. Posledný rok je do 15. decembra.\n\nRátame celé slovné spojenie vo všetkých pádoch, skratku AI nie.\n\nPoužívate ju v práci alebo doma?\n\n${PREPISY_T}`,
    tagy: `${TAGY} #umelainteligencia #cisla #vedeliste`,
  }),
  'fakticka/nepouzite-listky': () => ({
    obraz: kviz('lis', 'Kam patria nepoužité hlasovacie lístky?', ['Vezmem si ich domov', 'Do osobitnej schránky', 'Nechám ich za plentou'], 1, 'Za iné miesto hrozí pokuta 33 eur.', 'zákon č. 180/2014 Z. z., § 24 a 40', { velkostNadpisu: 86, posun: -170 }),
    text: 'Zakrúžkovali ste a vložili lístok do obálky. Čo so zvyšnými?\n\nPatria do osobitnej schránky, ktorá stojí vo volebnej miestnosti. Vložíte tam nepoužité lístky aj tie, ktoré ste pokazili. Za pokazený lístok vám komisia na požiadanie vydá nový.\n\nKto ich do schránky neodloží, dopustí sa priestupku a môže dostať pokutu 33 eur.\n\nVedeli ste to?\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 24 a § 40',
    tagy: `${TAGY} #kviz #volby #vedeliste`,
    cas: '19:23',
  }),

  // 8. až 14. marca
  'fakticka/dva-podpisy': () => ({
    obraz: ziva('krz', 'Kedy prezidentovi nestačí vlastný podpis?', 'Amnestiu musí podpísať aj vláda.', 'Zodpovedá za to potom vláda.', 'Ústava SR, čl. 102', { velkostNadpisu: 82, kedyVeta: 2.9, krok: true }),
    text: 'Prezident rozhoduje o mnohom sám. Pri niektorých veciach však jeho podpis nestačí.\n\nDruhý podpis treba:\n• pri amnestii\n• pri prijímaní, poverovaní a odvolávaní vedúcich diplomatických misií, napríklad veľvyslancov\n• pri rozhodnutiach hlavného veliteľa ozbrojených síl\n\nPridá ho predseda vlády alebo minister, ktorého poveril. Za také rozhodnutie potom zodpovedá vláda. Odborne sa to volá kontrasignácia.\n\nPočuli ste už toto slovo?\n\nZdroj: Ústava Slovenskej republiky, čl. 102 ods. 1 a 2',
    tagy: `${TAGY} #prezident #ustava #vedeliste`,
    cas: '19:23',
  }),
  'fakticka/vlajka-vlavo': () => ({
    obraz: kviz('vla', 'Kam patrí štátna vlajka vedľa obecnej?', ['Vľavo', 'Vpravo', 'Je to jedno'], 0, 'Pri pohľade spredu. Obe majú byť rovnako vysoko.', 'zákon č. 63/1993 Z. z., § 8', { velkostNadpisu: 86, posun: -200 }),
    text: 'Pred úradom visia dve vlajky, štátna a obecná. Ktorá má byť vľavo?\n\nŠtátna. Keď sa na ne pozeráte spredu, slovenská vlajka patrí naľavo a obe majú byť v rovnakej výške.\n\nPri medzinárodnom podujatí s nepárnym počtom vlajok má byť štátna vlajka uprostred.\n\nPozrite sa, ako je to pred vaším úradom.\n\nZdroj: zákon č. 63/1993 Z. z. o štátnych symboloch, § 8',
    tagy: `${TAGY} #kviz #vlajka #vedeliste`,
  }),
  'fakticka/parlamentny-institut': () => ({
    obraz: ziva('ins', 'Kto poslancom hľadá informácie?', 'Parlamentný inštitút. Patrí ku kancelárii parlamentu.', 'Pomáha s informáciami aj vzdelávaním.', 'zákon č. 350/1996 Z. z., § 144', { velkostNadpisu: 92, kedyVeta: 2.9, krok: true }),
    text: 'Poslanec hlasuje o daniach, lesoch aj nemocniciach. Kto mu k tomu nájde informácie?\n\nNárodná rada má na to vlastné pracovisko, Parlamentný inštitút. Je súčasťou jej kancelárie a podľa zákona plní informačné a vzdelávacie úlohy, ktoré súvisia s činnosťou parlamentu a poslancov.\n\nVedeli ste, že parlament má vlastný inštitút?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 144',
    tagy: `${TAGY} #narodnarada #vedeliste`,
    cas: '19:23',
  }),
  'fakticka/na-stene': () => ({
    obraz: kviz('ste', 'Čo musí byť na stene volebnej miestnosti?', ['Vlajka a štátny znak', 'Portrét prezidenta', 'Mapa Slovenska'], 0, 'Patria na čelnú stenu.', 'zákon č. 180/2014 Z. z., § 22', { velkostNadpisu: 84, posun: -55 }),
    text: 'Prídete voliť a pozriete sa na čelnú stenu. Čo tam musí byť?\n\nŠtátna vlajka a štátny znak. Zákon presne vymenúva aj ďalšie vybavenie: volebnú schránku, prenosnú schránku, schránku na nepoužité lístky, zoznam voličov, dosť lístkov a nepriehľadné obálky.\n\nPri vchode má byť nápis volebná miestnosť a číslo okrsku.\n\nTipli ste si správne?\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 22',
    tagy: `${TAGY} #kviz #volby #vedeliste`,
    cas: '19:23',
  }),
  'fakticka/doprava-v-sale': () => ({
    obraz: ziva('dop', 'Čím sa v parlamente jazdí najviac?', 'Koľkokrát zaznelo slovo od októbra 2023.', 'Autom. Bicykel je až posledný.', PREPISY, { velkostNadpisu: 88, posun: 20, kedyBody: 2.6, krokBody: 0.6, vy: 1335, velkostVety: 40, body: pri('dop', [['bic', 163, 'bicykel', '#c9b5ff', 0, 40], ['lod', 175, 'loď', '#fff', 0, 40], ['bus', 222, 'autobus', '#7fe9cf', 0, 40], ['let', 385, 'lietadlo', '#a9c4ff', 0, 12], ['vla', 428, 'vlak', '#ff9d90', 0, 12], ['aut', '1 419', 'auto', '#ffc04d', 0, 12]], 46, 28) }),
    text: `Auto, vlak alebo bicykel? O čom poslanci hovoria najčastejšie?\n\n• auto: 1 419 • vlak: 428 • lietadlo: 385 • autobus: 222 • loď: 175 • bicykel: 163\n\nRátame slová vo všetkých pádoch v prepisoch rozpravy od októbra 2023. Spojenie vlajková loď sme vynechali.\n\nČím jazdíte do práce vy?\n\n${PREPISY_T}`,
    tagy: `${TAGY} #doprava #cisla #vedeliste`,
  }),
  'fakticka/oznamenie-o-volbach': () => ({
    obraz: kviz('ozn', 'Dokedy vám musí prísť oznámenie o voľbách?', ['5 dní vopred', '10 dní vopred', '25 dní vopred'], 2, 'Dostane ho každá domácnosť.', 'zákon č. 180/2014 Z. z., § 21', { velkostNadpisu: 82, posun: -220, beh: 3.4, krok: true }),
    text: 'Kedy najneskôr má byť oznámenie o voľbách vo vašej schránke?\n\nObec ho musí doručiť do každej domácnosti najneskôr 25 dní predo dňom volieb. Nájdete v ňom čas konania, číslo okrsku, volebnú miestnosť aj to, ako upraviť hlasovací lístok.\n\nAk vám neprišlo, opýtajte sa na obecnom úrade.\n\nTipli ste si správne?\n\nZdroj: zákon č. 180/2014 Z. z. o podmienkach výkonu volebného práva, § 21 ods. 3',
    tagy: `${TAGY} #kviz #volby #obec`,
    cas: '19:23',
  }),
  'fakticka/referendum-znova': () => ({
    obraz: kviz('ref', 'Kedy sa dá zopakovať rovnaké referendum?', ['O rok', 'O tri roky', 'O päť rokov'], 1, 'Najskôr tri roky po tom poslednom.', 'Ústava SR, čl. 99', { velkostNadpisu: 84, posun: -200, beh: 2, krok: true }),
    text: 'Referendum dopadlo inak, ako ste chceli. Kedy sa môže tá istá otázka položiť znova?\n\nNajskôr po uplynutí troch rokov od jeho vykonania. Hovorí to ústava.\n\nRovnaké tri roky chránia aj platný výsledok. Až potom ho môže Národná rada zmeniť alebo zrušiť svojím ústavným zákonom.\n\nTipli ste si správne?\n\nZdroj: Ústava Slovenskej republiky, čl. 99',
    tagy: `${TAGY} #kviz #referendum #ustava`,
    cas: '19:23',
  }),
  'fakticka/rad-bieleho-dvojkriza': () => ({
    obraz: kviz('vyz', 'Komu sa udeľuje Rad Bieleho dvojkríža?', ['Vojakom', 'Občanom iných štátov', 'Športovcom'], 1, 'Za mimoriadne zásluhy o Slovensko.', 'zákon č. 522/2008 Z. z., § 3', { velkostNadpisu: 88, posun: -165 }),
    text: 'Slovensko má vyznamenanie, ktoré Slovák podľa zákona nedostane. Ktoré?\n\nRad Bieleho dvojkríža. Udeľuje sa občanom iných štátov, ktorí sa mimoriadne zaslúžili o vzťahy so Slovenskom alebo o jeho dobré meno v zahraničí.\n\nVyznamenania udeľuje prezident. Na obrázku je voľná ilustrácia, nie presná podoba radu.\n\nTipli ste si správne?\n\nZdroj: zákon č. 522/2008 Z. z. o vyznamenaniach Slovenskej republiky, § 3, Ústava Slovenskej republiky, čl. 102',
    tagy: `${TAGY} #kviz #prezident #vedeliste`,
  }),
  'fakticka/zadrzanie-48-hodin': () => ({
    obraz: kviz('zad', 'Ako dlho môže polícia držať zadržaného?', ['24 hodín', '48 hodín', '7 dní'], 1, 'Potom ho pustia alebo odovzdajú súdu.', 'Ústava SR, čl. 17', { velkostNadpisu: 86, posun: -150, krok: true, beh: 2.3 }),
    text: 'Polícia niekoho zadrží. Ako dlho ho môže držať, kým o ňom rozhodne súd?\n\nNajviac 48 hodín, pri trestných činoch terorizmu 96 hodín. Dovtedy ho musí prepustiť alebo odovzdať súdu.\n\nZadržaný sa musí ihneď dozvedieť prečo a musí dostať možnosť vyjadriť sa. Sudca má potom ďalší čas na to, aby ho vypočul a rozhodol o väzbe.\n\nTipli ste si správne?\n\nZdroj: Ústava Slovenskej republiky, čl. 17 ods. 3',
    tagy: `${TAGY} #kviz #ustava #prava`,
    cas: '19:23',
  }),
  'fakticka/pokazene-zariadenie': () => ({
    obraz: ziva('pok', 'Čo ak sa v sále pokazí hlasovanie?', 'Hlasovať sa dá aj zdvihnutím ruky.', 'Poslanec môže podať námietku, hlasuje sa znova.', 'zákon č. 350/1996 Z. z., § 39', { velkostNadpisu: 88, kedyVeta: 2.9 }),
    text: 'V parlamente sa hlasuje tlačidlom. Čo keď zariadenie nefunguje?\n\nZákon pozná aj iné spôsoby, napríklad zdvihnutie ruky alebo hlasovacie lístky.\n\nAk sa zariadenie pokazí práve pri hlasovaní, poslanec môže hneď potom podať námietku. Rozhodne o nej Národná rada bez rozpravy. Keď jej vyhovie, hlasovanie sa opakuje.\n\nVedeli ste to?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 39',
    tagy: `${TAGY} #hlasovanie #narodnarada #vedeliste`,
  }),
  'fakticka/zapisnica-zo-schodze': () => ({
    obraz: ziva('zap', 'Zapisuje niekto každé slovo poslancov?', 'Áno, vzniká doslovná zápisnica.', 'Prepisy si môže prečítať každý.', 'zákon č. 350/1996 Z. z., § 41', { velkostNadpisu: 84, kedyVeta: 2.9, posun: 72, vy: 1340 }),
    text: 'Zostane po vystúpení v parlamente niečo aj o desať rokov?\n\nÁno. Z každej schôdze vzniká doslovná zápisnica a jej súčasťou je prepis zvukového záznamu. Je v nej aj to, kto schôdzu viedol, koľko poslancov prišlo, kto vystúpil a ako sa hlasovalo. Potom sa archivuje.\n\nPrepisy sú na webe Národnej rady. Práve z nich rátame, aké slová v sále znejú najčastejšie.\n\nČítali ste už niekedy takýto prepis?\n\nZdroj: zákon č. 350/1996 Z. z. o rokovacom poriadku, § 41, nrsr.sk',
    tagy: `${TAGY} #narodnarada #rozprava #vedeliste`,
    cas: '19:23',
  }),
};
