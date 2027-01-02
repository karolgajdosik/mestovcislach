// Čísla ručne písaných kusov (kreslené a statické): odkiaľ sú a ako sa rátajú. Každá položka vráti úryvky, ktoré musia byť v texte kusu presne takto (pole = stačí jeden z variantov, keď je výsledok na hranici zaokrúhlenia).
// Kontroluje ich prepocet.mjs pri PR, dvakrát denne po zmene údajov aj tesne pred vydaním. Kľúč je „web/id“, m = údaje Mesta, d = zoznam liekov, f = čítanie súboru z faktickapoznamka/data.
const cis = (x, n = 0) => { const [a, b] = Math.abs(x).toFixed(n).split('.'); return (x < 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+$)/g, ' ') + (b ? `,${b}` : ''); };
const sucet = (a) => a.reduce((s, x) => s + x, 0), zo100 = (a, b) => Math.round((100 * a) / b);

/** Údaje Mesta, ktoré ručne písané kusy potrebujú. `json` číta z data/obce. */
export function mesto(json) {
  const his = json('historia.json').obce, zoznam = json('zoznam.json').obce, ludi = (k) => his[k]?.at(-1) ?? zoznam.find((o) => o.kod === k)?.obyvatelia ?? 0;
  const vek = json('vek.json').obce, skupina = (v, a, b) => sucet([...v.m.slice(a, b), ...v.z.slice(a, b)]);
  return { json, ludi, obce: zoznam.map((o) => ({ ...o, l: ludi(o.kod) })), vek: Object.values(vek).map((v) => ({ deti: skupina(v, 0, 3), stred: skupina(v, 3, 13), stari: skupina(v, 13) })) };
}

/** Porovnanie zoznamov liekov: najnovší zverejnený zoznam a archív. `next.json` je len vtedy, keď MZ SR už zverejnilo zoznam na ďalší mesiac, inak platí `full.json`. */
export function lieky(json) {
  const full = json('full.json'), udaje = Object.fromEntries(full.groups.flatMap((g) => g.i.map((x) => [x.kod, x.dop])));
  let next = null;
  try { next = json('next.json'); } catch (e) { if (e.code !== 'ENOENT') throw e; } // poškodený súbor je chyba, chýbajúci nie
  const buduci = next && next.platnostIso > full.platnostIso, plati = buduci ? Object.fromEntries(Object.entries(next.prices).map(([k, v]) => [k, v[2]])) : udaje;
  return { den: buduci ? next.platnostIso : full.platnostIso, plati, skupiny: full.groups.map((g) => g.i.filter((x) => x.kod in plati).map((x) => plati[x.kod])).filter((g) => g.length > 1), archiv: (m) => json(`history/${m}.json`) };
}

export const CISLA = {
  'mesto/ma-tvoja-obec-postu': (m) => { const p = m.json('sluzby.json').obce, n = m.obce.filter((o) => p[o.kod]?.posta).length; return [`v ${zo100(n, m.obce.length)} zo 100`, `v ${cis(n)} z ${cis(m.obce.length)}`]; },
  'mesto/deti-a-seniori': (m) => { const n = m.vek.filter((v) => v.stari > v.deti).length; return [`${zo100(sucet(m.vek.map((v) => v.stari)), sucet(m.vek.map((v) => v.deti)))} ľudí vo veku`, `v ${cis(n)} z ${cis(m.vek.length)} obcí`]; },
  'mesto/sto-obyvatelov': (m) => {
    const [d, s, t] = ['deti', 'stred', 'stari'].map((k) => sucet(m.vek.map((v) => v[k]))), v = d + s + t, vs = sucet(m.obce.map((o) => o.l));
    return [`${zo100(d, v)} by bolo detí`, `${zo100(s, v)} ľudí by malo 15`, `${zo100(t, v)} by bolo seniorov`, `obyvateľov by žilo ${zo100(sucet(m.obce.filter((o) => o.l < 2000).map((o) => o.l)), vs)} ľudí`, `spolu ${zo100(m.ludi('582000') + m.ludi('599981'), vs)}.`];
  },
  'mesto/z-mesta-na-dedinu': (m) => {
    const po = m.json('pohyb.json'), saldo = (a) => sucet(a.map((o) => sucet(Object.values(po.obce[o.kod]?.rad ?? {}).map((r) => r[2] ?? 0)))), a = m.obce.filter((o) => o.l > 20000 && o.l < 100000), b = m.obce.filter((o) => o.l < 5000);
    return [`${a.length} miest`, `obyvateľmi: ${cis(saldo(a))} ľudí`, `obyvateľov: +${cis(saldo(b))} ľudí`];
  },
  'mesto/kosice-hlavne-mesto': (m) => {
    const r = Math.PI / 180, km = ([a, b], [c, d]) => 12742 * Math.asin(Math.sqrt(Math.sin(((c - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2));
    const BA = [48.1486, 17.1077], blizsie = (s) => m.obce.filter((o) => km(o.poloha, s) < km(o.poloha, BA)), l = (a) => sucet(a.map((o) => o.l)), vs = l(m.obce), ke = blizsie([48.7203, 21.2581]), bb = blizsie([48.7363, 19.1462]);
    return [`ako do Bratislavy: ${cis(l(ke) / 1e6, 1)} milióna ľudí a ${cis(ke.length)} obcí z ${cis(m.obce.length)}`, `bližšie do Bratislavy: ${cis(Math.round((vs - l(ke)) / 1e5) / 10)} milióny ľudí, teda ${zo100(vs - l(ke), vs)} zo 100`, `ako Bratislavu ${zo100(l(bb), vs)} ľudí zo 100`];
  },
  'mesto/polovica-slovenska': (m) => { const l = m.obce.map((o) => o.l).sort((a, b) => b - a), p = sucet(l) / 2; let s = 0, n = 0; while (s < p) s += l[n++]; return [[n, n - 1].map((x) => `žije v ${x} obciach`), `Bratislava (${cis(m.ludi('582000'))})`, `Košice (${cis(m.ludi('599981'))})`]; },
  'mesto/jeden-v-domacnosti': (m) => { const o = Object.values(m.json('sodb2.json').obce).filter((x) => x.dom?.n), n = sucet(o.map((x) => x.dom.n)), j = sucet(o.map((x) => (x.dom.n * x.dom.jedn) / 100)); return [`V ${zo100(j, n)} zo 100`, `asi ${Math.round(j / 5000) * 5}-tisíc`]; },
  'mesto/kolko-odpadu': (m) => { const o = m.json('odpad.json'), x = m.obce.map((q) => ({ l: q.l, k: o.obce[q.kod]?.[o.rok]?.kg_zmes })).filter((q) => q.k != null), p = Math.round(sucet(x.map((q) => q.l * q.k)) / sucet(x.map((q) => q.l))); return [[p, p + 1].map((x) => `za rok ${x} kg`), `ako ${Math.round(p / 5)} plných vriec`]; },
  'mesto/pezinok-vinice': (m) => {
    const u = m.json('uzemie.json'), t = m.obce.map((o) => [o.kod, u.obce[o.kod]]).filter(([, x]) => x?.p).map(([k, x]) => [k, (x.ha * (x.p.vin ?? 0)) / 100, x.p]).sort((a, b) => b[1] - a[1]), i = t.findIndex((x) => x[0] === '508179'), [, ha, p] = t[i], spolu = p.vin + p.les;
    return [`približne ${cis(ha)} hektárov viníc, ${i ? `NESEDÍ ${i + 1}. ` : 'najviac'} zo`, `tvoria ${cis(p.vin, 1)} % územia`, `zaberajú ${cis(p.les, 1)} %, sú to ${Math.abs(spolu - 200 / 3) < 2 ? 'približne dve tretiny' : `NESEDÍ ${cis(spolu, 1)} %`}`, `za rok ${u.rok}`];
  },
  'mesto/myjava-triedenie': (m) => {
    const o = m.json('odpad.json'), k = new Set(m.json('mesta-statut.json').kody), v = (q) => o.obce[q.kod]?.[o.rok], x = m.obce.filter((q) => v(q)?.triedene != null);
    const t = x.filter((q) => k.has(q.kod) && q.kraj === 'Trenčiansky kraj').sort((a, b) => v(b).triedene - v(a).triedene), i = t.findIndex((q) => q.kod === '504581');
    return [`v roku ${o.rok} vytriedila ${cis(v(t[i]).triedene, 1)} %`, `Z ${t.length} miest Trenčianskeho kraja je to ${['', 'druhý ', 'tretí '][i] ?? `NESEDÍ ${i + 1}. `}najlepší`, `Slovensko je to ${cis(sucet(x.map((q) => v(q).t * v(q).triedene)) / sucet(x.map((q) => v(q).t)), 1)} %`];
  },
  'mesto/chranene-stromy': (m) => { const c = m.json('chranene.json').obce, t = m.obce.map((o) => [o.nazov, c[o.kod]?.stromy ?? 0]).sort((a, b) => b[1] - a[1]).slice(0, 5); return t.map(([n, x]) => `${n} ${x}`); },
  'mesto/kde-sa-zosuva-svah': (m) => { const g = m.json('geologia.json').obce, t = m.obce.map((o) => [o.nazov, g[o.kod]?.n ?? 0]).sort((a, b) => b[1] - a[1]); return [`v ${cis(t.filter((x) => x[1]).length)} obciach`, ...t.slice(0, 5).map(([n, x]) => `${n} ${x}`)]; },
  'mesto/radon-pod-nohami': (m) => { const g = Object.values(m.json('geologia.json').obce), n = (x) => g.filter((o) => o.radon === x).length; return [`vysoké riziko v ${n('vysoké')} obciach`, `stredné v ${cis(n('stredné'))} obciach`, `nízke v ${cis(n('nízke'))} obciach`]; },
  'mesto/kolko-sme-zastavali': (m) => { const u = m.json('uzemie.json').obce, z = m.obce.map((o) => [o.nazov, u[o.kod]?.zast ? u[o.kod].zast[2] - u[o.kod].zast[1] : 0]), s = sucet(z.map((x) => x[1])); return [`pribudlo ${cis(s)} hektárov`, `Priemerne ${cis(s / 3653, 1)} hektára`, ...z.sort((a, b) => b[1] - a[1]).slice(0, 4).map(([n, x]) => `${n} ${cis(x)} ha`)]; },
  'mesto/odkial-ma-obec-peniaze': (m) => {
    const h = Object.values(m.json('hospodarenie.json').obce).map((o) => o.roky?.['2025']).filter((x) => x?.vynosy != null), s = (k) => sucet(h.map((x) => x[k] ?? 0)), v = s('vynosy'), d = zo100(s('danove_vynosy'), v), t = zo100(s('transfery_prijate'), v);
    return [`• ${d} eur z daní`, `• ${t} eur z transferov`, `• ${100 - d - t} eur z poplatkov`, `závierky ${cis(h.length)} obcí`];
  },
  'mesto/voda-z-kohutika': (m) => {
    const b = m.json('byvanie.json'), o = Object.values(b.obce).filter((x) => x.studna != null && x.domov), n = sucet(o.map((x) => x.domov)), p = (k) => sucet(o.map((x) => x.domov * x[k])) / n;
    return [`sčítaní v roku ${b.rok}`, `takmer ${Math.ceil(p('studna'))} domov zo 100`, `Vlastný zdroj: ${cis(p('studna'), 1)} % domov`, `Verejná sieť: ${cis(p('vodovod'), 1)} % domov`, `V ${cis(o.filter((x) => x.studna > 50).length)} obciach`, `Štvrtok na Ostrove: ${cis(b.obce['501913'].studna, 1)} % domov`];
  },
  'mesto/obce-ktore-sa-osamostatnili': (m) => { const o = Object.values(m.json('odclenene.json').obce), n = o.filter((x) => x[1] === '2002-12-07').length; return [`osamostatnilo ${o.length} obcí`, `7. decembra 2002, ${n === 8 ? 'osem' : 'NESEDÍ'}`]; },
  'doplatky/rok-s-doplatkami': (m, d) => {
    const a = d.archiv('2026-01'), k = Object.keys(a).filter((x) => x in d.plati), r = k.map((x) => Math.round(100 * (d.plati[x] - a[x][2]))), n = (f) => k.filter((x) => f(a[x][2], d.plati[x])).length;
    return [`Zo ${cis(k.length)} balení`, `• ${cis(r.filter((x) => !x).length)} má doplatok rovnaký`, `pri ${r.filter((x) => x > 0).length} stúpol`, `pri ${r.filter((x) => x < 0).length} klesol`, `${n((x, y) => x > 0 && y === 0)} balení je po novom bez doplatku`, `pri ${n((x, y) => x === 0 && y > 0)} sa naopak`];
  },
  'doplatky/kto-plati-liek': (m, d) => { const v = Object.values(d.plati); return [`${zo100(v.filter((x) => x === 0).length, v.length)} zo 100 balení`]; },
  'doplatky/dve-krabicky': (m, d) => { const p = (100 * d.skupiny.filter((g) => Math.max(...g) - Math.min(...g) >= 1.995).length) / d.skupiny.length; return [`${p >= 45 && p < 50 ? 'Takmer v' : `NESEDÍ ${cis(p, 1)} % `} každej druhej skupine`, `najviac ${cis(d.plati['0267E'] ?? 0, 2)} €, za druhý ${cis(d.plati['8726B'] ?? 0, 2)} €`]; },
};

// Faktická, prepisy a hlasovania. Slová sa rátajú z vystúpení bez vstupov predsedajúceho, poznámky zapisovateľov zo všetkých prepisov (rovnako ako v data-fakticka.mjs a na webe).
const zapamataj = (g) => { let v; return (...a) => (v ??= g(...a)); };
const SLOVOM = ['nula', 'jeden', 'dvoch', 'troch', 'štyroch', 'piatich', 'šiestich', 'siedmich', 'ôsmich', 'deviatich', 'desiatich', 'jedenástich', 'dvanástich'];
/** Očíslované súbory z faktickapoznamka/data; diery v číslovaní preskočí, poškodený súbor je chyba. */
function rad(f, nazov, od, diera) {
  const a = [];
  for (let i = od, chyba = 0; chyba < diera; i++) { let x; try { x = f(`${nazov}/${i}.json`); } catch (e) { if (e.code !== 'ENOENT') throw e; chyba++; continue; } a.push(x); chyba = 0; }
  if (!a.length) throw new Error(`Faktická: v ${nazov} nie sú údaje`);
  return a;
}
const prepisy = zapamataj((f) => {
  const reci = rad(f, 'speeches', 1, 30).flat(), VEDENIE = 'Vstup predsedajúceho', vedie = {}, slova = {}, poznamky = [];
  for (const x of reci) if (x.kind === VEDENIE) vedie[x.speaker] = (vedie[x.speaker] ?? 0) + 1;
  for (const x of reci) for (const [p] of (x.text ?? '').matchAll(/\([^()]*\)/g)) poznamky.push(p.toLowerCase());
  const text = reci.filter((x) => !(x.kind === VEDENIE || (!x.kind && vedie[x.speaker] >= 100))).map((x) => x.text ?? '').join('\n');
  const zaciatky = {}; // slovo s veľkým písmenom na začiatku vety, teda nie priezvisko, obec ani názov združenia
  for (const m of text.matchAll(/\p{L}+/gu)) {
    const w = m[0], i = m.index; slova[w] = (slova[w] ?? 0) + 1;
    if (/^\p{Lu}/u.test(w) && text[i + w.length] !== '-' && /(^|[.!?…:]["“”)]?\s+["„“]?|\n)$/.test(text.slice(Math.max(0, i - 4), i))) zaciatky[w] = (zaciatky[w] ?? 0) + 1;
  }
  return { reci, slova, zaciatky, poznamok: (re, okrem) => poznamky.filter((p) => re.test(okrem ? p.replace(okrem, '') : p)).length,
    tvary: (kmen, konce) => sucet(konce.split(' ').map((k) => slova[kmen + k.replace('-', '')] ?? 0)), dvojice: (re) => [...text.matchAll(re)].length };
});
const hlasovania = zapamataj((f) => rad(f, 'votes', 51426, 2000).filter((v) => !/^prezentácia(\s+č\.\s*\d+)?\.?$/i.test(v.title.trim())));
const krajina = (p, k) => p.tvary(k, 'o a u om') + p.dvojice(new RegExp(`(?<!\\p{L})${k}(?:á|ej|ú|ou) republik`, 'gu'));
const zviera = (p, kmen, konce, nie) => p.tvary(kmen, konce) + sucet(konce.split(' ').map((k) => p.zaciatky[kmen[0].toUpperCase() + kmen.slice(1) + k] ?? 0)) - p.dvojice(nie);
const poradie = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([n, x]) => `${n}: ${cis(x)}`).join(' • ');

Object.assign(CISLA, {
  'fakticka/potlesk-v-sale': (m, d, f) => [`zapísaný ${cis(prepisy(f).poznamok(/potlesk/, /[^]*doznie[^]*/))}-krát`],
  'fakticka/smiech-v-sale': (m, d, f) => { const p = prepisy(f); return [`${cis(p.poznamok(/so smiechom/))}-krát poznámka`, `v sále zapísali ${cis(p.poznamok(/smiech/, /so smiechom/g))}-krát`]; },
  'fakticka/casomer': (m, d, f) => [`zapísané ${cis(prepisy(f).poznamok(/preruš.*časomerom/))}-krát`],
  'fakticka/otazniky': (m, d, f) => [`${cis(sucet(prepisy(f).reci.map((x) => (x.text ?? '').split('?').length - 1)))} otáznikov`],
  // Všetky pády, aj na začiatku vety. Nerátajú sa priezviská, obec Medveďov, združenie Vlk, gang Noční vlci, prezývky, výkon motora ani privlastňovacie „koňov“ a zajaknutia.
  'fakticka/zviera-v-parlamente': (m, d, f) => { const p = prepisy(f); return [`• ${poradie({
    medveď: zviera(p, 'medve', 'ď ďa ďovi ďom de di ďov ďoch ďmi ďou', /medveďou službou/g),
    pes: zviera(p, 'p', 'es sa sovi som si sy sov soch sami', /Červený pes|mačko[- ]pes|psov povinnosť/g),
    kôň: zviera(p, 'k', 'ôň oňa oňovi oni oňom one oní oňov oňoch oňmi', /otcov koňov|koňov otcov|\d koní| kon[ie]\.\.\. /g),
    vlk: zviera(p, 'vl', 'k ka kovi kom ci ky kov koch kmi', /Nočn\p{L}+ vl[kc]/gu),
    krava: zviera(p, 'kr', 'ava avy ave avu avou áv avám avách avami', /$^/g) })}`]; },
  'fakticka/mesto-v-parlamente': (m, d, f) => { const p = prepisy(f), t = (k) => p.tvary(k, 'a y e u ou'); return [`• ${poradie({ Bratislava: t('Bratislav'), Košice: p.tvary('Koš', 'ice íc iciam iciach icami'), Prešov: p.tvary('Prešov', '- a u e om'), 'Banská Bystrica': p.dvojice(/(?<!\p{L})Bansk(?:á|ej|ú|ou) Bystric(?:a|e|i|u|ou)(?!\p{L})/gu), Žilina: t('Žilin'), Nitra: t('Nitr') })}`]; },
  'fakticka/sused-v-parlamente': (m, d, f) => { const p = prepisy(f); return [`• ${poradie({ Ukrajina: p.tvary('Ukrajin', 'a y e u ou'), Česko: krajina(p, 'Česk') + p.tvary('', 'Čechy Čiech Čechách Čechám Čechami'), Poľsko: krajina(p, 'Poľsk'), Maďarsko: krajina(p, 'Maďarsk'), Rakúsko: krajina(p, 'Rakúsk') })}`]; },
  'fakticka/najdlhsie-slovo': (m, d, f) => { const s = Object.keys(prepisy(f).slova).filter((w) => !/tisíc|sto|desiat/i.test(w)).sort((a, b) => b.length - a.length); return [`má ${s[0].length} písmen: ${s[0]}.`]; },
  'fakticka/rokovanie-po-polnoci': (m, d, f) => { const n = new Set(prepisy(f).reci.filter((x) => /T0[0-4]:/.test(x.start)).map((x) => x.start.slice(0, 10))).size; return [`v ${SLOVOM[n] ?? n} nociach`]; },
  'fakticka/plna-sala': (m, d, f) => {
    const h = hlasovania(f), p = h.filter((v) => Object.keys(v.votes).length === 150 && !v.counts['0']), dni = {};
    for (const v of p) dni[v.datetime.slice(0, 10)] = (dni[v.datetime.slice(0, 10)] ?? 0) + 1;
    const naj = Object.entries(dni).sort((a, b) => b[1] - a[1])[0];
    return [`pri ${p.length} zo ${cis(h.length)} hlasovaní`, `v ${SLOVOM[Object.keys(dni).length] ?? Object.keys(dni).length} dňoch`, `hlasovaní, ${naj[1]}, bolo ${Number(naj[0].slice(8))}.`];
  },
  'fakticka/krstne-mena': (m, d, f) => {
    const l = f('mps.json'), n = {}; for (const x of l) { const k = (x.first ?? x.name).split(' ')[0]; n[k] = (n[k] ?? 0) + 1; }
    return [`${l.length} ľudí`, `Peter: ${n.Peter}`, `Michal a Ján: po ${n.Michal === n['Ján'] ? n.Michal : 'NESEDÍ'}`, `Jozef: ${n.Jozef}`, `Igor a Richard: po ${n.Igor === n.Richard ? n.Igor : 'NESEDÍ'}`];
  },
});

// Faktická, 15. až 28. 2. 2027.
const zakonyRoka = (f, rok) => { const z = f('zbierka.json').zakony; return (Array.isArray(z) ? z : Object.values(z)).filter((x) => x.vyhlaseny?.startsWith(rok)).length; };
/** Koľko návrhov má na starosti každý gestorský výbor (len návrhy, pri ktorých ho nrsr.sk uvádza). */
const gestori = zapamataj((f) => { const n = {}; for (const l of rad(f, 'extra/law', 1, 400)) if (l.gestor) n[l.gestor.replace(/ ?NR SR( pre)? ?/, ' ').trim()] = (n[l.gestor.replace(/ ?NR SR( pre)? ?/, ' ').trim()] ?? 0) + 1; return n; });
Object.assign(CISLA, {
  // Podstatné mená futbal a hokej vo všetkých pádoch, aj na začiatku vety. Futbalista, futbalový či hokejový sa nerátajú.
  'fakticka/hokej-alebo-futbal': (m, d, f) => { const p = prepisy(f), n = (a, k) => sucet(k.split(' ').map((x) => (p.slova[a + x.replace('-', '')] ?? 0) + (p.zaciatky[a[0].toUpperCase() + a.slice(1) + x.replace('-', '')] ?? 0))); return [`futbal ${n('futbal', '- u e om y')}-krát`, `hokej ${n('hokej', '- a i u om e')}-krát`]; },
  'fakticka/vybor-s-navrhmi': (m, d, f) => { const g = Object.entries(gestori(f)).sort((a, b) => b[1] - a[1]).slice(0, 5), N = { 'Výbor financie a rozpočet': 'financie a rozpočet', 'Výbor sociálne veci': 'sociálne veci', 'Ústavnoprávny výbor': 'ústavnoprávny výbor', 'Výbor hospodárske záležitosti': 'hospodárske záležitosti', 'Výbor verejnú správu a regionálny rozvoj': 'verejná správa' }; return g.map(([k, n]) => `• ${N[k] ?? k}: ${n}`); },
  'fakticka/zakony-za-tri-roky': (m, d, f) => ['2024', '2025', '2026'].map((r) => `• ${r}: ${zakonyRoka(f, r)}`),
  'fakticka/kto-ma-slovo': (m, d, f) => {
    const r = prepisy(f).reci, V = 'Vstup predsedajúceho', vedie = {}, ini = {}; for (const x of r) if (x.kind === V) vedie[x.speaker] = (vedie[x.speaker] ?? 0) + 1;
    const n = r.filter((x) => x.kind === V || (!x.kind && vedie[x.speaker] >= 100)).length; for (const x of r) if (x.kind && x.kind !== V) ini[x.speaker] = (ini[x.speaker] ?? 0) + 1;
    return [`približne ${Math.round(n / 1000)}-tisíckrát`, Math.max(...Object.values(ini)) < n ? 'Žiadny z rečníkov v rozprave.' : 'NESEDÍ, niektorý rečník hovoril častejšie'];
  },
  'fakticka/zeny-v-parlamente': (m, d, f) => {
    const p = hlasovania(f).filter((v) => v.datetime < '2026-12-16').sort((a, b) => a.datetime.localeCompare(b.datetime)).at(-1), l = f('mps.json').filter((x) => x.id in p.votes), z = l.filter((x) => /á( |$)/.test(x.name) || /a$/.test(x.name.split(' ')[0])).length;
    return [`${z} zo ${l.length} poslancov`, `To je ${zo100(z, l.length)} percent`, `Mužov bolo ${l.length - z}.`];
  },
});

// 1. až 14. marca 2027. Slovo = tvary s malým písmenom a to isté slovo s veľkým na začiatku vety.
const slovo = (p, kmen, konce) => p.tvary(kmen, konce) + sucet(konce.split(' ').map((k) => p.zaciatky[kmen[0].toUpperCase() + kmen.slice(1) + k.replace('-', '')] ?? 0));
const umela = zapamataj((f) => { const o = {}; for (const x of prepisy(f).reci) if (x.kind !== 'Vstup predsedajúceho') o[x.start.slice(0, 4)] = (o[x.start.slice(0, 4)] ?? 0) + [...(x.text ?? '').matchAll(/(?<!\p{L})umel(?:á|ej|ú|ou) inteligenci(?:a|e|i|u|ou)(?!\p{L})/giu)].length; return o; });
Object.assign(CISLA, {
  'fakticka/jedlo-v-parlamente': (m, d, f) => { const p = prepisy(f); return [`• ${poradie({ chlieb: slovo(p, 'chl', 'ieb eba ebu ebe ebom eby ebov ebmi eboch'), maslo: slovo(p, 'masl', 'o a u e om á'), rožok: slovo(p, 'rož', 'ok ka ku kom ky kov kami koch kom'), káva: slovo(p, 'káv', 'a y e u ou -'), cukor: slovo(p, 'cuk', 'or ru re rom'), mlieko: slovo(p, 'mliek', 'o a u om') })}`]; },
  'fakticka/milion-alebo-miliarda': (m, d, f) => { const p = prepisy(f); return [`milión ${cis(slovo(p, 'milión', '- a u e om y ov mi och'))}-krát`, `miliarda ${cis(slovo(p, 'miliar', 'da dy de du dou d dám dách dami') + slovo(p, 'miliárd', '- a y'))}-krát`]; },
  'fakticka/umela-inteligencia': (m, d, f) => { const o = umela(f); return [`V roku 2024 to bolo ${o[2024]}-krát`, `v roku 2025 ${o[2025]}-krát`, `v roku 2026 ${o[2026]}-krát`]; },
  'fakticka/doprava-v-sale': (m, d, f) => { const p = prepisy(f); return [`• ${poradie({ auto: slovo(p, 'aut', 'o a u e om á ám ách ami') + slovo(p, 'áut', '-'), vlak: slovo(p, 'vlak', '- u om y ov och mi'), lietadlo: slovo(p, 'lietadl', 'o a u e om á ám ách ami') + slovo(p, 'lietadiel', '-'), autobus: slovo(p, 'autobus', '- u e om y ov och mi'), bicykel: slovo(p, 'bicyk', 'el la li lom le lov loch lami lu'), loď: slovo(p, 'lo', 'ď de di ďou dí diam diach ďami') - p.dvojice(/vlajkov(?:á|ej|ú|ou) lo(?:ď|de|di|ďou)(?!\p{L})/giu) })}`]; },
  'fakticka/kde-skoncili-navrhy': (m, d, f) => { const l = rad(f, 'extra/law', 1, 400), n = (g) => l.filter(g).length; return [`prešlo všetkými troma čítaniami ${n((x) => x.state === 'Redakcia' || x.stateNote === 'Zákon vyšiel v Zbierke zákonov')} návrhov`, `Ďalších ${n((x) => /nebude pokračovať/.test(x.stateNote ?? ''))} sa skončilo hneď v prvom čítaní`]; },
  'fakticka/dni-v-tyzdni': (m, d, f) => {
    const p = prepisy(f), bez = (o, k) => p.dvojice(new RegExp(`(?<!\\p{L})${o}(?:á|ej|ú|ou) (?:${k})(?!\\p{L})`, 'gu'));
    return [`• ${poradie({ pondelok: slovo(p, 'pondel', 'ok ka ku kom ky kov kami koch'), utorok: slovo(p, 'utor', 'ok ka ku kom ky kov kami koch'), streda: slovo(p, 'stred', 'a u y ou') , štvrtok: slovo(p, 'štvrt', 'ok ka ku kom ky kov kami koch'), piatok: slovo(p, 'piat', 'ok ka ku kom ky kov kami koch'), sobota: slovo(p, 'sobot', 'a y e u ou ách ám ami') + slovo(p, 'sobôt', '-'), nedeľa: slovo(p, 'nede', 'ľa le ľu li ľou liach ľami') + slovo(p, 'nedieľ', '-') })}`];
  },
});
