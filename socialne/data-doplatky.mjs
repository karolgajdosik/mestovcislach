// Dáta pre príspevky Doplatky liekov: z repozitára doplatkyliekov (vedľajší priečinok alebo DOPLATKY_REPO).
// Predtým v ňom treba spustiť `python3 scripts/build_pages.py` (index doplatkov sa počíta pri výrobe stránok).
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { nacitaj as nacitajObce } from './data.mjs';

const KRUZ = Math.PI / 180;
const km = (a, b) => 6371 * KRUZ * Math.hypot((b[1] - a[1]) * Math.cos(((a[0] + b[0]) / 2) * KRUZ), b[0] - a[0]);
const den = (iso) => iso.split('-').reverse().map(Number).join('. ');

export async function nacitaj(koren) {
  const repo = process.env.DOPLATKY_REPO ?? path.join(path.dirname(koren), 'doplatkyliekov');
  const citaj = (f) => fs.readFileSync(path.join(repo, f), 'utf8'), json = (f) => JSON.parse(citaj(f));
  const { obce, kraje } = await nacitajObce(koren);
  const reg = json('data/lekarne_reg.json');
  // Lekárne, ich pobočky a nemocničné lekárne s výdajom verejnosti; výdajne pomôcok nie.
  const lekarne = Object.values(reg.lekarne).filter((l) => /lekáreň|pobočka/i.test(l.d));
  const body = lekarne.filter((l) => l.g).map((l) => l.g);
  const full = json('data/full.json'), skupiny = full.groups.map((g) => g.i.map((x) => x.dop).filter((d) => d != null)), balenia = skupiny.flat();
  const rozdiely = skupiny.filter((s) => s.length > 1).map((s) => Math.max(...s) - Math.min(...s));
  const PRIEMER_2025 = 14.102367831541219; // priemer 4 464 balení v zozname z januára 2025; história v repozitári drží len 24 mesiacov, súbor tam už nie je
  const priemer = (a) => a.reduce((s, x) => s + x, 0) / a.length;
  const mzda = Number(citaj('scripts/build_pages.py').match(/^ {4}2027: ([\d.]+),/m)[1]);
  const lekari = json('data/lekari.json'), pohot = (re) => lekari.pohotovosti.filter((x) => re.test(x[5]) && !/do 31\.10\.2017/.test(x[5])).length;
  const siet = json('data/nemocnice_extra.json').zzs, stanice = Object.values(Object.fromEntries(siet.filter((x) => x.g).map((x) => [x.obec, x.g])));
  const riadky = citaj('site/data/index-doplatkov.csv').trim().split('\n').slice(1).map((r) => r.replace('\r', '').split(';')).filter((r) => !r[4]);
  const kosik = riadky.at(-1); // posledný platný mesiac, nie dopredu zverejnený
  const KRAJ = { bsk: 'Bratislavský kraj', ttsk: 'Trnavský kraj', tsk: 'Trenčiansky kraj', nsk: 'Nitriansky kraj', zsk: 'Žilinský kraj', bbsk: 'Banskobystrický kraj', psk: 'Prešovský kraj', ksk: 'Košický kraj' };
  const kup = json('data/kupele.json');
  // Spôsob výdaja balení z najnovšieho zoznamu a hlásené výpadky dodávok. next.json je len vtedy, keď MZ SR už zverejnilo zoznam na ďalší mesiac; inak platí full.json aj s jeho dátumom
  const dalsi = fs.existsSync(path.join(repo, 'data/next.json')) ? json('data/next.json') : null, akt = dalsi && dalsi.platnostIso > full.platnostIso ? { iso: dalsi.platnostIso, kody: Object.keys(dalsi.prices) } : { iso: full.platnostIso, kody: full.groups.flatMap((g) => g.i.map((x) => x.kod)) };
  const spVydaj = json('data/register.json').vydaj, vyp = json('data/vypadky.json'), chyba = (k) => /^[RZ]$/.test(vyp.lieky[k]?.stav ?? '');
  const vypadli = full.groups.flatMap((g) => g.i.filter((x) => chyba(x.kod)).map(() => g.i.some((y) => !chyba(y.kod))));
  // Ambulancie z e-VÚC podľa odboru a sieť nemocníc podľa kategórie ministerstva
  // Koľko rôznych príbalových letákov spomína grapefruit
  const pilPocet = new Set(fs.readdirSync(path.join(repo, 'data/pil')).filter((f) => f.endsWith('.gz')).flatMap((f) => Object.keys(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(repo, 'data/pil', f))))))).size;
  const texty = new Set(fs.readdirSync(path.join(repo, 'data/pil')).filter((f) => f.endsWith('.gz')).flatMap((f) => Object.values(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(repo, 'data/pil', f)))))).map((l) => [l.s].flat().join(' ')));
  const odb = (re) => lekari.lekari.filter((l) => re.test(lekari.odbory[l[4]])), LUDI = (n) => obce.filter((o) => o.kraj === n).reduce((s, o) => s + o.obyv, 0);
  const vKrajoch = (l) => Object.entries(KRAJ).map(([k, n]) => ({ n: n.replace(' kraj', ''), p: l.filter((x) => x.includes(k)).length, na10: (10000 * l.filter((x) => x.includes(k)).length) / LUDI(n) })).sort((a, b) => b.na10 - a.na10);
  const dosp = odb(/všeobecné lekárstvo/i), dorast = odb(/všeobecná starostlivosť o deti a dorast/i), zub = odb(/zubné lekárstvo/i), kat = (k) => json('data/nemocnice.json').siet.nemocnice.filter((x) => x.kat === k).length;
  // Gastroenterológia pre dospelých (bez jednodňovej starostlivosti a pracovísk pre deti) a mestá so zubnou pohotovosťou; poloha mesta, nie adresy, lebo adresy bývajú zle zamerané
  const mestoZ = (a) => a.replace(/^.*\d{5} /, '').replace(/^(Bratislava|Košice)-.*$/, '$1').trim();
  const gas = odb(/gastroenterol/i).filter((l) => !/pediatr/i.test(lekari.odbory[l[4]] + l[2]) && /ambulanc/i.test(l[2].split(',')[0])), zubPoh = lekari.pohotovosti.filter((x) => /zubno/.test(x[5]) && !/do 31\.10\.2017/.test(x[5]));
  const zubyMesta = [...new Set(zubPoh.map((x) => mestoZ(x[3])))].sort((a, b) => a.localeCompare(b, 'sk')).map((n) => { const o = obce.filter((q) => q.n === n && q.p).sort((q, w) => w.obyv - q.obyv)[0]; if (!o) throw new Error(`Zubná pohotovosť v neznámej obci: ${n}`); return [n, o.p, o.kraj]; });
  const nove = json('data/nove_ambulancie.json'), odbory = {};
  for (const x of nove.zaznamy) odbory[x[1]] = (odbory[x[1]] ?? 0) + 1;
  // Otváracie hodiny verejných lekární: len začiatok poľa, za ním býva text o pohotovosti s inými časmi. Pomôcky na poukaz a oznámenia ŠÚKL o sťahovaní liekov.
  const okna = (h) => [...((h ?? '').trim().match(/^(?:\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2}[\s,;]*)+/)?.[0] ?? '').matchAll(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/g)].map((m) => [+m[1] + m[2] / 60, +m[3] + m[4] / 60]).filter(([a, b]) => b > a);
  const vsetky = Object.values(reg.lekarne), verejne = vsetky.filter((l) => /^(Verejná|Nemocničná) lekáreň/.test(l.d) && l.hod?.length === 7 && l.hod.some((h) => okna(h).length)), otvDen = (i, po = 0) => verejne.filter((l) => okna(l.hod[i]).some(([, b]) => b > po)).length;
  const zp = json('data/zp.json'), stiahnute = json('data/sukl_oznamy.json').stiahnutia.filter((x) => x.date?.startsWith('2026')), druhL = (re) => vsetky.filter((l) => re.test(l.d)).length;
  // Deti na jedného pediatra, stanice vrtuľníkov záchranky a písomné informácie o vedení vozidla (18. až 24. januára 2027)
  const vek = JSON.parse(fs.readFileSync(path.join(koren, 'data/obce/vek.json'), 'utf8')), DETI = (n) => obce.filter((o) => o.kraj === n).reduce((s, o) => s + (vek.obce[o.kod] ? [...vek.obce[o.kod].m.slice(0, 4), ...vek.obce[o.kod].z.slice(0, 4)].reduce((a, b) => a + b, 0) : 0), 0);
  const letaky = Object.values(json('data/pil_pozor.json')), sofer = letaky.filter((x) => x.s), NEVED = /neveďte|nevedzte|nešoféruj|neriaďte|nesmiete|nemali by ste viesť|nesmú viesť|nejazdi|nemôžete viesť|nemáte viesť/i;
  const pediatri = Object.entries(KRAJ).map(([k, n]) => { const p = dorast.filter((x) => x.includes(k)).length, d = DETI(n); return { n: n.replace(' kraj', ''), p, deti: d, na1: d / p }; }).sort((x, y) => x.na1 - y.na1);
  // Odborné ambulancie na 16. až 31. januára 2027: odbor sa berie ako celá položka, ráta sa len zariadenie s „ambulanciou“ v názve (bez jednodňovej starostlivosti, stacionárov a laboratórií), časti Bratislavy a Košíc sú jedno mesto
  const poloha = (n) => { const o = obce.filter((q) => (q.n === n || q.n.replace(' - ', '-') === n) && q.p).sort((q, w) => w.obyv - q.obyv)[0]; return o ? o.p : null; };
  // Ambulancia bez adresy: obec je v názve medzi čiarkami, pred ňou však býva aj ulica („ADOS, Riečna, Tomášovce“) alebo zvyšok odboru („…, balneológie a liečebnej rehabilitácie, …“).
  const nazvyObci = new Set(obce.map((o) => o.n)), zNazvu = (t) => t.split(',').slice(1).map((c) => mestoZ(c.trim())).find((c) => nazvyObci.has(c)) ?? '';
  const odbor = (n, vsetko = false) => {
    const l = lekari.lekari.filter((x) => (lekari.odbory[x[4]] ?? '').split(/,\s*/).some((y) => y.toLowerCase() === n) && (vsetko || /ambulanc/i.test(x[2].split(',')[0]))), m = {};
    for (const x of l) { const n2 = mestoZ(x[3]) || zNazvu(x[2]); if (n2) m[n2] = (m[n2] ?? 0) + 1; }
    return { pocet: l.length, miest: Object.keys(m).length, kraje: Object.entries(KRAJ).map(([k, n2]) => [n2.replace(' kraj', ''), l.filter((x) => x.includes(k)).length]).sort((x, y) => y[1] - x[1]), mesta: Object.entries(m).sort((x, y) => y[1] - x[1]).map(([n2, p]) => [n2, p, poloha(n2)]) };
  };
  const odbory2 = { psychiater: odbor('detská psychiatria'), reuma: odbor('reumatológia'), endo: odbor('endokrinológia'), koza: odbor('dermatovenerológia'), bolest: odbor('algeziológia'), logoped: odbor('klinická logopédia'), alergia: odbor('klinická imunológia a alergológia'), oci: odbor('oftalmológia'), geriater: odbor('geriatria'), strojcek: odbor('čeľustná ortopédia'), ados: odbor('domáca ošetrovateľská starostlivosť', true), rezonancia: odbor('magnetická rezonancia', true),
    neuro: odbor('neurológia'), ortoped: odbor('ortopédia'), onko: odbor('klinická onkológia'), orl: odbor('otorinolaryngológia a chirurgia hlavy a krku'), pneumo: odbor('pneumológia a ftizeológia'), angio: odbor('angiológia'), rehab: odbor('fyziatria'), ct: odbor('počítačová tomografia - ct', true), hygiena: odbor('dentálna hygiena'), kardio: odbor('kardiológia'), repro: odbor('reprodukčná medicína'), detskyZubar: odbor('detské zubné lekárstvo'), hospic: odbor('domáca hospicová starostlivosť', true),
    // Február 2027, druhá polovica
    sport: odbor('telovýchovné lekárstvo'), zavislosti: odbor('medicína drogových závislostí'), dorast: odbor('dorastové lekárstvo'), diab: odbor('diabetológia'), nefro: odbor('nefrológia'), psycholog: odbor('klinická psychológia'), praca: odbor('pracovné lekárstvo'), chirurg: odbor('chirurgia'), detskeSrdce: odbor('pediatrická kardiológia'), krvLekar: odbor('hematológia a transfuziológia'), neurochir: odbor('neurochirurgia'), infekt: odbor('infektológia'), genetik: odbor('lekárska genetika'), detskyNeuro: odbor('pediatrická neurológia') };
  // Február 2027: nemocnice s pôrodníckym programom, zloženie zoznamu liekov a pomôcky podľa skupín
  const extra = json('data/nemocnice_extra.json'), porodnice = Object.entries(extra.programy).filter(([, v]) => v.prog.some((x) => /pôrodníc/i.test(x[0]))).map(([n, v]) => {
    const KDE = { Wintera: 'Piešťany', Ľubovnianska: 'Stará Ľubovňa', Prievidza: 'Bojnice', 'Žiar nad': 'Žiar nad Hronom', 'Štefana Kukuru': 'Michalovce', 'F.D. Roosevelta': 'Banská Bystrica' }, k = Object.keys(KDE).find((x) => n.includes(x)), text = `${n} ${v.sidlo || (extra.geo[n]?.sidlo ?? '')}`;
    const m = k ? KDE[k] : obce.filter((o) => o.p && o.obyv > 4000 && text.includes(o.n)).sort((x, y) => y.n.length - x.n.length)[0]?.n;
    if (!m) throw new Error(`Pôrodnica v neznámom meste: ${n}`);
    return { n, m, p: poloha(m) };
  });
  const ceny = full.groups.flatMap((g) => g.i.map((x) => [x.uzp + x.dop, x.dop])).filter(([c, d]) => Number.isFinite(c) && d != null).sort((x, y) => y[0] - x[0]), dopl = balenia.slice().sort((x, y) => x - y), pomocka = (re) => zp.groups.filter((g) => re.test(g.k)).reduce((s, g) => s + g.i.length, 0);
  // 15. až 28. februára 2027: nemocnice s daným programom podľa miest, pomôcky platné od 1. 1. 2027, dietetiká, výpadky a indikačné obmedzenia
  const programMesta = (re) => {
    const KDE = { Wintera: 'Piešťany', Ľubovnianska: 'Stará Ľubovňa', Prievidza: 'Bojnice', 'Žiar nad': 'Banská Štiavnica', 'Štefana Kukuru': 'Michalovce', 'F.D. Roosevelta': 'Banská Bystrica', Dolnooravská: 'Dolný Kubín', 'Národný ústav': 'Bratislava', 'Stredoslovenský ústav': 'Banská Bystrica', 'Východoslovenský ústav': 'Košice', Kysucká: 'Čadca', Hornooravská: 'Trstená' }, m = {};
    for (const [n, v] of Object.entries(extra.programy)) {
      if (!v.prog.some((x) => re.test(x[0]))) continue;
      const k = Object.keys(KDE).find((x) => n.includes(x)), text = `${n} ${v.sidlo || (extra.geo[n]?.sidlo ?? '')}`, w = k ? KDE[k] : obce.filter((o) => o.p && o.obyv > 4000 && text.includes(o.n)).sort((x, y) => y.n.length - x.n.length)[0]?.n;
      if (!w) throw new Error(`Nemocnica v neznámom meste: ${n}`);
      m[w] = (m[w] ?? 0) + 1;
    }
    return { pocet: Object.values(m).reduce((x, y) => x + y, 0), miest: Object.keys(m).length, mesta: Object.entries(m).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0], 'sk')).map(([n, p]) => [n, p, poloha(n)]) };
  };
  // Štvrťročné zoznamy pomôcok a potravín: nový je do začiatku platnosti v *_next.json, potom ho prevezme hlavný súbor a *_next.json zmizne
  const stvrtrok = (f) => { const h = json(`data/${f}.json`), d = fs.existsSync(path.join(repo, `data/${f}_next.json`)) ? json(`data/${f}_next.json`) : null; return d && d.od > h.od && d.od <= '2027-02-28' ? d : { od: h.od, prices: Object.fromEntries(h.groups.flatMap((g) => g.i).map((x) => [x.kod, x.dop])) }; };
  const zpS = stvrtrok('zp'), zpN = zpS.prices, pomN = (re) => { const l = zp.groups.filter((g) => re.test(g.k)).flatMap((g) => g.i).filter((x) => x.kod in zpN).map((x) => zpN[x.kod]); return { p: l.length, bez: l.filter((x) => x === 0).length, max: Math.max(...l) }; };
  const dpN = Object.keys(stvrtrok('dp').prices).length, vsetkyL = full.groups.flatMap((g) => g.i).filter((x) => akt.kody.includes(x.kod));
  const february2 = { pomOd: den(zpS.od), pediatria: programMesta(/nemocničnej pediat/i), srdce: programMesta(/kardiochirurg/i), barly: [/^K2\.1$/, /^K2\.2$/, /^K2\.[345]$/, /^K2\.[1-5]$/].map(pomN), pancuchy: pomN(/^G[1-5]\./), inhalacia: [pomN(/^A12$/), pomN(/^K9\.[23]$/)], lupy: pomN(/^O5\.[12]/), dalekohlady: pomN(/^O6/), dietetika: dpN, indikacne: vsetkyL.filter((x) => x.io).length, liekov: vsetkyL.length, slovenske: vsetkyL.filter((x) => x.stat === 'SK').length, prerusene: vsetkyL.filter((x) => vyp.lieky[x.kod]?.stav === 'R').length, ukoncene: vsetkyL.filter((x) => vyp.lieky[x.kod]?.stav === 'Z').length };
  // Príspevky a videá na 1. až 14. marca 2027
  const marec = { koleno: pomN(/^J4\.3/), clenok: pomN(/^J4\.1/), postel: pomN(/^L9\.2$/), chodulky: pomN(/^L7\.[12]$/), urgent: programMesta(/urgentn/i), anest: odbor('anestéziológia a intenzívna medicína'), foniater: odbor('foniatria'), cievna: odbor('cievna chirurgia'), plasticka: odbor('plastická chirurgia'), uraz: odbor('úrazová chirurgia'), celust: odbor('maxilofaciálna chirurgia'), hepato: odbor('hepatológia'), gerontopsych: odbor('gerontopsychiatria'), patologia: odbor('patologická anatómia', true) };
  const lekarneSvate = Object.fromEntries([['Michal', /sv\w*\.? ?michal/], ['Jakub', /sv\w*\.? ?jakub/], ['Martin', /sv\w*\.? ?martin/], ['Anna', /sv\w*\.? ?an(na|ny)\b/]].map(([k, re]) => [k, vsetky.filter((l) => !/^Výdajňa/.test(l.d) && re.test(l.n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase())).length]));
  const pobM = json('data/pobocky.json').pobocky.map((x) => [x[0], x[1], x[4].replace(/^(Bratislava|Košice|Žilina)\b.*$/, '$1').trim(), x[7]]), pob = { pocet: pobM.length, miest: new Set(pobM.map((x) => x[2])).size, body: pobM, firmy: ['vszp', 'dovera', 'union'].map((k) => pobM.filter((x) => x[3] === k).length) };
  // Zoznam liekov: čo platí v decembrovom aj januárovom zozname (januárové nové kódy ešte nemajú skupinu, preto „vyše“)
  const maly = full.groups.flatMap((g) => g.i.filter((x) => akt.kody.includes(x.kod)).map((x) => ({ ...x, atc: g.a }))), krajiny = new Set(full.groups.flatMap((g) => g.i.map((x) => x.stat)).filter((x) => x && x !== 'SR')); // SR je kód Surinamu, v zozname je omylom pri slovenskej firme
  const bylina = (re) => vsetky.filter((l) => !/^Výdajňa/.test(l.d) && re.test(l.n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase())).length;
  return {
    inkont: [/^B1\./, /^B2\./, /^B3\./].map((re) => { const a = zp.groups.filter((g) => re.test(g.k)).flatMap((g) => g.i); return { p: a.length, bez: a.filter((x) => x.dop === 0).length }; }),
    maleLekarne: ['Vyšná Slaná', 'Rakovo', 'Vojka nad Dunajom', 'Šišov'].map((n) => ({ n, v: obce.find((o) => o.n === n).obyv, je: Object.values(reg.lekarne).some((l) => l.d === 'Verejná lekáreň' && l.a.endsWith(` ${n}`)) })),
    zmeny: ((z) => ({ den: den(z.platnost), up: z.up.length, down: z.down.length, gone: z.gone.length, nove: z.nove }))(json('data/zmeny_posledne.json')),
    februar: { porodnice, latok: new Set(full.groups.map((g) => g.s)).size, skupin: full.groups.length, jediny: full.groups.filter((g) => g.i.length === 1).length, najdrahsie: ceny[0], stred: dopl[Math.floor(dopl.length / 2)], doEura: dopl.filter((x) => x <= 1).length / dopl.length, cukrovka: pomocka(/^D/), sluch: pomocka(/^N1\./), voziky: [pomocka(/^L[12]\./), pomocka(/^L3\./)], svati: lekarneSvate, svatych: vsetky.filter((l) => !/^Výdajňa/.test(l.d) && /\bsv(\.|at[eyoiaé])/i.test(l.n.normalize('NFD').replace(/[\u0300-\u036f]/g, '')) && !/svaty duch|sv\.? ?ducha/i.test(l.n.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))).length },
    february2, marec, odbory: odbory2, pobocky: pob, zoznam: { spolu: akt.kody.length, den: den(akt.iso), srdce: maly.filter((x) => x.atc[0] === 'C').length, nervy: maly.filter((x) => x.atc[0] === 'N').length, infekcie: maly.filter((x) => x.atc[0] === 'J').length, tablety: maly.filter((x) => x.pack.startsWith('tbl')).length, odbornik: maly.filter((x) => x.po?.length).length, krajin: krajiny.size },
    laktoza: letaky.filter((x) => x.l).length, letakov: pilPocet, byliny: { arnika: bylina(/\barnik|\barnic/), lipa: bylina(/\blip[ay]\b|pod lipou|tilia|lipov|lipka/), kamilka: bylina(/kamilk|harmanc|camil|kamilla/), lekarni: vsetky.filter((l) => !/^Výdajňa/.test(l.d)).length },
    pediatri: { kraje: pediatri, spolu: pediatri.reduce((s, x) => s + x.p, 0), na1: pediatri.reduce((s, x) => s + x.deti, 0) / pediatri.reduce((s, x) => s + x.p, 0) }, vrtulniky: json('data/nemocnice_extra.json').vzzs.map((x) => ({ n: x.obec.replace('Bratislava-Ružinov', 'Bratislava').replace('Košice-Západ', 'Košice'), p: x.g })), letaky: { spolu: letaky.length, sofer: sofer.length, neved: sofer.filter((x) => NEVED.test(x.s)).length },
    hodiny: { spolu: verejne.length, sobota: otvDen(5), sobota15: otvDen(5, 15), nedela: otvDen(6) }, vydajne: { lekarne: druhL(/^(Verejná|Nemocničná) lekáreň/), pobocky: druhL(/^Pobočka/), zp: druhL(/^Výdajňa zdravotníckych/), orto: druhL(/^Výdajňa ortopedicko/), audio: druhL(/^Výdajňa audio/) },
    pomocky: { spolu: zp.pocet, od: zp.od, skupiny: Object.entries(zp.skupiny).map(([k, n]) => ({ k, n, p: zp.groups.filter((g) => g.k[0] === k).reduce((s, g) => s + g.i.length, 0) })).sort((a, b) => b.p - a.p) },
    stiahnute: { pocet: stiahnute.length, sarze: stiahnute.filter((x) => !x.vsetky).length, trieda2: stiahnute.filter((x) => /II$/.test(x.trieda) && !/III/.test(x.trieda)).length },
    vKraji: Object.entries(KRAJ).map(([k, n]) => { const l = lekarne.filter((x) => x.k === k).length, ludi = obce.filter((o) => o.kraj === n).reduce((s, o) => s + o.obyv, 0); return { n, l, na10: (10000 * l) / ludi }; }).sort((a, b) => b.na10 - a.na10),
    pohotovosti: { dospeli: pohot(/dospel/), deti: pohot(/deti/), zuby: pohot(/zubno/) }, pohotovostiDen: den(lekari.datum),
    zzs: siet.length, stanice, cakanie: json('data/nemocnice.json').cakanie,
    kosikMesiace: riadky.map((r) => r[0].split('-').reverse().map(Number).join('/')), kosikPriemer: riadky.map((r) => Number(r[2].replace(',', '.'))),
    nove: { pocet: nove.zaznamy.length, od: den(nove.od), do: den(nove.datum), odbory: Object.entries(odbory).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'sk')) },
    kraje, obce: obce.filter((o) => o.p).map((o) => ({ ...o, km: Math.min(...body.map((b) => km(o.p, b))) })),
    lekarni: lekarne.length, lekarneDen: den(reg.datum), zoznamDen: den(full.platnostIso), zoznamIso: full.platnostIso, novyRok: json('data/novy_rok.json'),
    balenia: full.groups.reduce((s, g) => s + g.i.length, 0), bezDoplatku: balenia.filter((d) => d === 0).length, priemer: priemer(balenia), priemer2025: PRIEMER_2025,
    skupin: rozdiely.length, rozdielAspon: (eur) => rozdiely.filter((r) => r >= eur - 1e-9).length, kosik,
    kupele: { den: den(kup.datum), zariadeni: kup.kupele.length, miesta: [...new Set(kup.kupele.map((x) => x.m))].sort((a, b) => a.localeCompare(b, 'sk')) },
    ambulancie: { den: den(lekari.datum), dospeli: dosp.length, deti: dorast.length, body: dosp.filter((l) => l[0]).map((l) => [l[0], l[1]]), kraje: vKrajoch(dosp) }, zubov: zub.length, zubariKraje: vKrajoch(zub), zubari: vKrajoch(zub).map((x) => [x.n, x.na10]),
    dzusy: { letakov: texty.size, grapefruit: [...texty].filter((t) => /grapefruit|grapefr|grepov/i.test(t)).length, jablko: [...texty].filter((t) => /jablkov/i.test(t)).length, pomaranc: [...texty].filter((t) => /pomaranč/i.test(t)).length },
    // Odborné ambulancie bez všeobecných lekárov, zubárov a pediatrov; ambulancia s viacerými odbormi sa počíta v každom z nich
    odbornici: [['Gynekológia a pôrodníctvo'], ['Vnútorné lekárstvo'], ['Oftalmológia'], ['Neurológia'], ['Chirurgia']].map(([n]) => [n, lekari.lekari.filter((l) => /ambulanc/i.test(l[2].split(',')[0]) && (lekari.odbory[l[4]] ?? '').split(/,\s*/).includes(n)).length]),
    gastro: { pocet: gas.length, miest: new Set(gas.map((l) => mestoZ(l[3]))).size, body: gas.filter((l) => l[0]).map((l) => [l[0], l[1]]), kraje: vKrajoch(gas) }, zubyMesta,
    siet: [['I', kat('I')], ['II-V', kat('II-V')], ['S', kat('S')], ['P', kat('P')]],
    vydaj: { den: den(akt.iso), spolu: akt.kody.length, volne: akt.kody.filter((k) => spVydaj[k] === 'F').length }, vypadky: { den: den(vyp.datum), spolu: vypadli.length, sNahradou: vypadli.filter(Boolean).length },
    limitDochodok: mzda * 0.6, limitPrijem: mzda * 1.8,
  };
}
