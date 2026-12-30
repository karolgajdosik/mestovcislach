// Dáta pre príspevky Faktická poznámka: z repozitára faktickapoznamka (vedľajší priečinok alebo FAKTICKA_REPO).
// Definície (prezentácie, vedenie schôdze, záverečné hlasovanie) sú rovnaké ako v jeho src/lib/data.ts, aby čísla sedeli s webom.
import fs from 'node:fs';
import path from 'node:path';
import { nacitaj as nacitajObce } from './data.mjs';

const CITANIE = /\s*[-–]\s*((?:prvé|druhé|tretie)(?:\s+a\s+(?:druhé|tretie))?)\s+čítanie\b.*$/is;
const citanie = (v) => v.title.match(CITANIE)?.[1].toLowerCase().split(/\s+a\s+/).pop();
const zaverecne = (v) => /celk|celok/i.test(v.detail ?? '') ? !/uznesen/i.test(v.detail)
  : !v.detail && citanie(v) === 'tretie' && (!/pripomienk\S* prezident/i.test(v.title) || /celk|celok/i.test(v.title));

export async function nacitaj(koren) {
  const repo = path.join(process.env.FAKTICKA_REPO ?? path.join(path.dirname(koren), 'faktickapoznamka'), 'data');
  const json = (f) => JSON.parse(fs.readFileSync(path.join(repo, f), 'utf8'));
  const vsetky = (d) => fs.readdirSync(path.join(repo, d)).filter((f) => f.endsWith('.json')).map((f) => json(`${d}/${f}`));
  const { obce, kraje } = await nacitajObce(koren);

  const hlasovania = vsetky('votes').filter((v) => !/^prezentácia(\s+č\.\s*\d+)?\.?$/i.test(v.title.trim()))
    .sort((a, b) => a.datetime.localeCompare(b.datetime) || a.id - b.id);
  const reci = vsetky('speeches').flat(), VEDENIE = 'Vstup predsedajúceho', vedenie = {};
  for (const x of reci) if (x.kind === VEDENIE) vedenie[x.speaker] = (vedenie[x.speaker] ?? 0) + 1;
  const vystupenia = reci.filter((x) => !(x.kind === VEDENIE || (!x.kind && vedenie[x.speaker] >= 100)));
  const druh = (re) => vystupenia.filter((x) => re.test(x.kind)).length;

  const posledne = hlasovania.at(-1), teraz = new Date(posledne.datetime);
  const poslanci = json('mps.json').filter((m) => m.id in posledne.votes);
  const vek = (m) => { const n = new Date(m.born); return teraz.getUTCFullYear() - n.getUTCFullYear() - (teraz.toISOString().slice(5, 10) < m.born.slice(5) ? 1 : 0); };
  const vekPresny = (m) => (teraz - new Date(m.born)) / (365.25 * 864e5);

  // Bydlisko z profilu na nrsr.sk; časť mesta patrí k mestu, rovnaké názvy obcí rozlíši kraj.
  const podlaObce = {}, nezaradene = [];
  for (const m of poslanci) {
    if (!m.city) continue;
    const n = { 'Poprad- Spišská Sobota': 'Poprad', Poluvsie: 'Rajecké Teplice' }[m.city] ?? m.city, kraj = m.region?.replace(/ kraj$/, '');
    const kandidati = obce.filter((o) => o.n === n), o = kandidati.find((x) => kraj && x.kraj.startsWith(kraj)) ?? (kandidati.length === 1 ? kandidati[0] : null);
    if (o) podlaObce[o.n] = { n: o.n, p: o.p, kraj: o.kraj, pocet: (podlaObce[o.n]?.pocet ?? 0) + 1 }; else nezaradene.push(m.city);
  }
  if (nezaradene.length) throw new Error(`Bydlisko bez obce: ${nezaradene.join(', ')}`);
  const obyvatelia = obce.reduce((s, o) => s + o.obyv, 0), bsk = obce.filter((o) => o.kraj === 'Bratislavský kraj').reduce((s, o) => s + o.obyv, 0);
  const zakony = hlasovania.filter((v) => zaverecne(v) && v.passed);
  const poHodinach = {}, poDnoch = {};
  for (const v of hlasovania) { const h = v.datetime.slice(11, 13), d = v.datetime.slice(0, 10); poHodinach[h] = (poHodinach[h] ?? 0) + 1; poDnoch[d] = (poDnoch[d] ?? 0) + 1; }
  const poMesiacoch = {}, dniTyzdna = Array(7).fill(0), rok = posledne.datetime.slice(0, 4), v = hlasovania.filter((x) => x.datetime.startsWith(rok));
  for (const x of hlasovania) { const m = x.datetime.slice(0, 7); poMesiacoch[m] = (poMesiacoch[m] ?? 0) + 1; dniTyzdna[new Date(x.datetime.slice(0, 10)).getUTCDay()]++; }
  const mesiace = []; for (let r = 2023, m = 10; `${r}-${String(m).padStart(2, '0')}` <= posledne.datetime.slice(0, 7); m === 12 ? (r++, m = 1) : m++) mesiace.push(`${r}-${String(m).padStart(2, '0')}`);
  let spolu = 0;
  // Schôdze, na ktorých sa hlasovalo, výbory podľa počtu členov a návrhy vlády na skrátené konanie podľa roka schválenia
  const schodze = {}, skratene = {};
  for (const x of hlasovania) if (x.session) schodze[x.session] = (schodze[x.session] ?? 0) + 1;
  for (const x of hlasovania) if (x.passed && /^Návrh vlády na skrátené legislatívne konanie/.test(x.title) && (!x.detail || /skráten/i.test(x.detail))) skratene[x.datetime.slice(0, 4)] = (skratene[x.datetime.slice(0, 4)] ?? 0) + 1;
  // Návrhy zákonov podľa predkladateľa (o ktorých sa hlasovalo) a koľko z nich vyšlo v Zbierke
  const navrhy = { poslanci: [0, 0], vlada: [0, 0] }, tlace = {};
  for (const x of hlasovania) if (x.tlac && /^(\d+\.\s*)?(vládny )?návrh\b.*zákon/is.test(x.title) && !/skrátené legislatívne/i.test(x.title)) tlace[x.tlac] = 1;
  for (const t of Object.keys(tlace)) { const s = `extra/law/${t}.json`; if (!fs.existsSync(path.join(repo, s))) continue; const l = json(s), k = /^poslan/i.test(l.submitter) ? 'poslanci' : /^vláda/i.test(l.submitter) ? 'vlada' : null; if (k) { navrhy[k][0]++; if (l.zbierka) navrhy[k][1]++; } }
  // Prvý zákon, ktorý návrh podľa názvu mení, raz za každú tlač, o ktorej sa hlasovalo
  const novely = {}, menene = {};
  for (const x of hlasovania) { const m = x.tlac && !/skrátené legislatívne/i.test(x.title) && x.title.match(/ktorým sa (?:mení|dopĺňa)[^č]*?(?:zákon\p{L}* )?.*?č\.\s*(\d+\/\d{4})/isu); if (m) novely[x.tlac] ??= m[1]; }
  for (const z of Object.values(novely)) menene[z] = (menene[z] ?? 0) + 1;
  const mestaK = new Set(JSON.parse(fs.readFileSync(path.join(koren, 'data/obce/mesta-statut.json'), 'utf8')).kody), jeMesto = (n, kraj) => obce.some((o) => o.n === n && o.kraj === kraj && mestaK.has(o.kod));
  const byd = Object.values(podlaObce), vMeste = byd.filter((x) => jeMesto(x.n, x.kraj)), sucet = (a) => a.reduce((s, x) => s + x.pocet, 0);
  const bez = hlasovania.filter((x) => x.counts.P === 0), rozdiel = (x) => x.counts.Z - (Math.floor((x.counts.Z + x.counts.P + x.counts['?'] + x.counts.N) / 2) + 1);
  // Pozmeňujúce návrhy podľa pôvodu, prezentácie (koľko poslancov bolo v sále), zákony vrátené prezidentom, dôvera vláde a čas od hlasovania po vyhlásenie v Zbierke
  const pozm = hlasovania.filter((x) => /pozmeňuj/i.test(x.detail ?? '')), zRozpravy = pozm.filter((x) => /rozprav/i.test(x.detail)), zVyborov = pozm.filter((x) => !/rozprav/i.test(x.detail) && /spoločnej správ/i.test(x.detail)), dvoj = (a) => [a.length, a.filter((x) => x.passed).length];
  const prez = vsetky('votes').filter((x) => /^prezentáci/i.test(x.title.trim())).map((x) => x.counts.Z);
  const vratene = hlasovania.filter((x) => /opätovné prerokovanie/i.test(x.title) && /ako o celku/i.test(x.detail ?? '')), dovera = hlasovania.filter((x) => /dôver/i.test(`${x.title} ${x.detail ?? ''}`)).map((x) => ({ d: x.datetime.slice(0, 10), t: x.title, det: x.detail, ok: x.passed, z: x.counts.Z, p: x.counts.P }));
  const cakanie = zakony.map((z) => { const f = path.join(repo, `extra/law/${z.tlac}.json`), l = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null, m = l?.zbierka && l.stages.map((x) => x.text).join(' ').match(/Zbierke zákonov\.?\s*\((\d+)\. (\d+)\. (\d{4})\)/); return m ? Math.round((Date.UTC(m[3], m[2] - 1, m[1]) - Date.parse(z.datetime.slice(0, 10))) / 864e5) : null; }).filter((x) => x != null).sort((a, b) => a - b);
  const rekord = Object.entries(poDnoch).sort((a, b) => b[1] - a[1]), vRekord = hlasovania.filter((x) => x.datetime.startsWith(rekord[0][0])), jeden = Object.values(vRekord.reduce((o, x) => ({ ...o, [x.tlac]: (o[x.tlac] ?? 0) + 1 }), {})).sort((a, b) => b - a)[0], dniH = Object.values(poDnoch).sort((a, b) => a - b);
  // Oblasti hlasovaní podľa rovnakých pravidiel ako stránka Témy na webe (src/lib/temy.ts) a slová v prepisoch vo všetkých tvaroch
  const kodTem = fs.readFileSync(path.join(repo, '../src/lib/temy.ts'), 'utf8'), kodDat = fs.readFileSync(path.join(repo, '../src/lib/data.ts'), 'utf8');
  const TEMY = new Function(kodTem.slice(kodTem.indexOf('export const TEMY'), kodTem.indexOf('export const temaBySlug')).replace('export const TEMY: Tema[] =', 'return '))(), SKIP = new Function(`return ${kodTem.match(/const SKIP = (.*);/)[1]}`)(), STAGE = new Function(`return ${kodDat.match(/const STAGE_RE = (.*);/)[1]}`)();
  const nazovZ = (x) => x.replace(STAGE, '').replace(/\s*\(tl\.?\s*\d+\)|\s*\(tlač\s*\d+\)/gi, '').replace(/\.\s*$/, '').trim(), temyH = (x) => (SKIP.test(x.title) && !x.tlac ? [] : TEMY.filter((q) => q.re.test(`${nazovZ(x.title)} ${x.detail ?? ''}`)));
  const oblasti = {}; let bezTemy = 0; for (const x of hlasovania) { const q = temyH(x); if (!q.length) bezTemy++; for (const y of q) oblasti[y.name] = (oblasti[y.name] ?? 0) + 1; }
  const TVARY = { zákon: /^zákon(a|u|om|e|y|ov|och|mi)?$/, minister: /^(minister|ministr(a|ovi|om|i|ov|och|e|ami))$/, ľudia: /^ľud(ia|í|om|mi|och)$/, Slovensko: /^slovensk(o|a|u|om)$/, vláda: /^vlád(a|y|e|u|ou|am|ach|ami)?$/, peniaze: /^(peniaz(e|och|om|mi)|peňaz(í|om|och))$/, problém: /^problém(u|om|e|y|ov|och|ami)?$/, deti: /^(det(i|í)|deť(om|och|mi))$/, ústava: /^ústav(a|y|e|u|ou)$/, opozícia: /^opozíci(a|e|i|u|ou)$/, koalícia: /^koalíci(a|e|i|u|ou)$/, zdravotníctvo: /^zdravotníctv(o|a|u|e|om)$/, školstvo: /^školstv(o|a|u|e|om)$/ };
  const sTextom = vystupenia.filter((x) => x.text), slova = Object.fromEntries(Object.keys(TVARY).map((k) => [k, 0])); let slovSpolu = 0;
  for (const x of sTextom) for (const q of x.text.toLowerCase().match(/\p{L}+/gu) ?? []) { slovSpolu++; for (const k in TVARY) if (TVARY[k].test(q)) { slova[k]++; break; } }
  // Faktické poznámky po dňoch, najdlhšie schôdze, priemerné hlasovanie, trvanie zákona od podania po vyhlásenie a náhradníci (18. až 24. januára 2027)
  const fpDni = {}; for (const x of vystupenia) if (/faktick/i.test(x.kind)) fpDni[x.start.slice(0, 10)] = (fpDni[x.start.slice(0, 10)] ?? 0) + 1;
  const fpRad = Object.entries(fpDni).sort((a, b) => b[1] - a[1]), fpSpolu = fpRad.reduce((s, x) => s + x[1], 0), sch = {};
  // Rokovací deň = deň, keď na schôdzi niekto vystúpil
  for (const x of reci) if (x.session) (sch[x.session] ??= new Set()).add(x.start.slice(0, 10));
  const najdlhsie = Object.entries(sch).map(([c, x]) => { const d = [...x].sort(); return { c: Number(c), dni: d.length, od: d[0], do: d.at(-1) }; }).sort((a, b) => b.dni - a.dni || a.c - b.c).slice(0, 5);
  const priemerne = Object.fromEntries(Object.keys(posledne.counts).map((k) => [k, hlasovania.reduce((s, x) => s + (x.counts[k] ?? 0), 0) / hlasovania.length]));
  const trvanie = vsetky('extra/law').filter((l) => l.zbierka && l.delivered).map((l) => { const m = l.stages.map((x) => x.text ?? '').join(' ').match(/vyšiel v Zbierke zákonov\.?\s*\((\d+)\. ?(\d+)\. ?(\d{4})\)/); return m && { n: l.zbierka, vlada: /^vláda/i.test(l.submitter ?? ''), v: Math.round((Date.UTC(m[3], m[2] - 1, m[1]) - Date.parse(l.delivered.slice(0, 10))) / 864e5) }; }).filter(Boolean).sort((a, b) => a.v - b.v), stred = (a) => (a.length % 2 ? a[a.length >> 1] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2);
  const nahradnici = new Set(json('extra/changes.json').filter((x) => x.status === 'Mandát náhradníka získaný').map((x) => x.mpId)).size;
  return {
    novely: { tlaci: Object.keys(novely).length, top: Object.entries(menene).sort((a, b) => b[1] - a[1]).slice(0, 8) },
    oblasti: { bez: bezTemy, temy: Object.entries(oblasti).sort((a, b) => b[1] - a[1]) }, slova: { prejavov: sTextom.length, slov: slovSpolu, top: Object.entries(slova).sort((a, b) => b[1] - a[1]) },
    faktickePoznamky: { spolu: fpSpolu, dni: fpRad.length, priemer: fpSpolu / fpRad.length, median: stred(fpRad.map((x) => x[1])), rekord: fpRad[0] }, najdlhsie, priemerne, trvanie: { zakonov: trvanie.length, median: stred(trvanie.map((x) => x.v)), do30: trvanie.filter((x) => x.v <= 30).length, nad180: trvanie.filter((x) => x.v > 180).length, min: trvanie[0], max: trvanie.at(-1), vlada: stred(trvanie.filter((x) => x.vlada).map((x) => x.v)), poslanci: stred(trvanie.filter((x) => !x.vlada).map((x) => x.v)) }, nahradnici,
    pozmenujuce: { spolu: dvoj(pozm), rozprava: dvoj(zRozpravy), vybory: dvoj(zVyborov) }, prezentacie: { spolu: prez.length, pod: prez.filter((x) => x < 76).length }, vratene: dvoj(vratene), dovera, vyhlasenie: { zakonov: cakanie.length, median: cakanie[cakanie.length >> 1] },
    rekord: { dni: rekord.slice(0, 5), od: vRekord[0].datetime.slice(11, 16), do: vRekord.at(-1).datetime.slice(11, 16), jeden, median: dniH[dniH.length >> 1], hlasovacichDni: dniH.length, mesiace: Object.entries(poMesiacoch).sort((a, b) => b[1] - a[1]).slice(0, 5) },
    navrhy, byvanie: { mesta: sucet(vMeste), obce: sucet(byd) - sucet(vMeste), pocetMiest: vMeste.length, pocetObci: byd.length - vMeste.length, obyvMesta: Math.round((100 * obce.filter((o) => mestaK.has(o.kod)).reduce((s, o) => s + o.obyv, 0)) / obyvatelia) },
    bezProti: { spolu: bez.length, preslo: bez.filter((x) => x.passed).length, podiel: (100 * bez.length) / hlasovania.length, zakony: zakony.length, zakonyBez: zakony.filter((x) => x.counts.P === 0).length },
    tesne: hlasovania.filter((x) => x.counts.Z > 0).map((x) => ({ id: x.id, r: rozdiel(x), ok: x.passed, d: x.datetime.slice(0, 10), t: x.title, det: x.detail, c: x.counts })).filter((x) => (x.r === 0 && x.ok) || (x.r === -1 && !x.ok)),
    mesiace: mesiace.map((m) => m.split('-').reverse().map(Number).join('/')), kumulativne: mesiace.map((m) => (spolu += poMesiacoch[m] ?? 0)), dniTyzdna, schvalenych: hlasovania.filter((x) => x.passed).length,
    rok: { rok, hlasovani: v.length, dni: new Set(v.map((x) => x.datetime.slice(0, 10))).size, zakonov: zakony.filter((x) => x.datetime.startsWith(rok)).length },
    kraje, obce: obce.filter((o) => o.p).map(({ n, p, kraj }) => ({ n, p, posl: podlaObce[n]?.kraj === kraj ? podlaObce[n].pocet : 0 })),
    stav: posledne.datetime.slice(0, 10).split('-').reverse().map(Number).join('. '),
    hlasovani: hlasovania.length, poHodinach, poDnoch, neskoro: hlasovania.map((v) => v.datetime.slice(11, 16)).sort().pop(),
    schodze: Object.entries(schodze).map(([c, h]) => ({ c: Number(c), h })), skratene: Object.entries(skratene).sort(), vybory: json('extra/committees.json').map((x) => ({ n: x.name.replace(/ NR SR/, ''), c: x.members.length })),
    zakony: zakony.map((v) => ({ tlac: v.tlac, den: v.datetime.slice(0, 10), za: v.counts.Z })),
    vystupeni: vystupenia.length, faktickych: druh(/faktick/i), vRozprave: druh(/^Vystúpenie v rozprave$/), procedurnych: druh(/procedurál/i),
    poslancov: poslanci.length, veky: poslanci.filter((m) => m.born).map(vek).sort((a, b) => a - b), priemerVek: poslanci.filter((m) => m.born).reduce((s, m, _, a) => s + vekPresny(m) / a.length, 0),
    bydliska: Object.values(podlaObce).sort((a, b) => b.pocet - a.pocet || a.n.localeCompare(b.n, 'sk')),
    vBsk: poslanci.filter((m) => /^Bratislavsk/.test(m.region ?? '')).length, podielBsk: bsk / obyvatelia,
  };
}
