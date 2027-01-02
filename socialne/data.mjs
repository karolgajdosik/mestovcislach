// Ukazovatele všetkých obcí pre príspevky – rovnaký výpočet ako na webe (src/lib/ukazovatele-obci.ts).
import { rolldown } from 'rolldown';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

/** Ďalšie údaje obcí, ktoré nie sú v ukazovateľoch: lesy, vlaky, cyklotrasy, lôžka, narodení a zomretí. */
export function doplnky(koren, obce) {
  const json = (f) => JSON.parse(fs.readFileSync(path.join(koren, 'data/obce', f), 'utf8'));
  const uz = json('uzemie.json'), vl = json('vlaky.json'), tr = json('trasy.json'), tu = json('turizmus.json'), po = json('pohyb.json');
  const rokLozok = Object.values(tu.obce).flatMap((o) => Object.keys(o)).sort().pop(), den = (d) => d.split('-').reverse().map(Number).join('. ');
  const sucet = (i) => po.roky.map((r) => Object.values(po.obce).reduce((s, o) => s + (o.rad[r]?.[i] ?? 0), 0));
  return {
    obce: obce.map((o) => ({ ...o, les: uz.obce[o.kod]?.p.les ?? null, ha: uz.obce[o.kod]?.ha ?? 0, vlak: Boolean(vl.obce[o.kod]?.length), cyklo: tr.obce[o.kod]?.[0] ?? null, turist: tr.obce[o.kod]?.[1] ?? null, lozka: tu.obce[o.kod]?.[rokLozok]?.lozok ?? null })),
    rokUzemia: uz.rok, denVlaky: den(vl.den), denTrasy: den(tr.datum), rokLozok, rokyPohyb: po.roky, narodeni: sucet(0), zomreli: sucet(1),
  };
}

/** Zmena počtu obyvateľov okresov za 10 rokov (Bratislava a Košice ako jeden celok), obce podľa storočia prvej písomnej zmienky a počet miest v krajoch. */
export function okresyAMesta(koren, obce) {
  const json = (f) => JSON.parse(fs.readFileSync(path.join(koren, 'data/obce', f), 'utf8'));
  const his = json('historia.json'), wiki = json('wiki.json').obce, mesta = new Set(json('mesta-statut.json').kody), n = his.roky.length - 1, okr = {}, storocia = {}, mestaKraje = {};
  for (const o of obce) {
    const r = his.obce[o.kod], z = wiki[o.kod]?.[0], k = o.okr.replace(/^(Bratislava|Košice) [IV]+$/, '$1');
    if (r?.[n] && r?.[n - 10]) { okr[k] ??= [0, 0]; okr[k][0] += r[n - 10]; okr[k][1] += r[n]; }
    if (z) storocia[Math.ceil(z / 100)] = (storocia[Math.ceil(z / 100)] ?? 0) + 1;
    if (mesta.has(o.kod)) mestaKraje[o.kraj] = (mestaKraje[o.kraj] ?? 0) + 1;
  }
  return {
    okresy: Object.entries(okr).map(([k, [a, b]]) => ({ n: k, pred: a, teraz: b, z: (100 * (b - a)) / a })).sort((a, b) => b.z - a.z),
    zmienky: Object.entries(storocia).map(([s, p]) => ({ s: Number(s), p })), najstarsie: obce.filter((o) => wiki[o.kod]?.[0]).map((o) => ({ n: o.n, okr: o.okr, rok: wiki[o.kod][0] })).sort((a, b) => a.rok - b.rok || a.n.localeCompare(b.n, 'sk')),
    mestaKraje: Object.entries(mestaKraje).map(([k, p]) => ({ n: k, p })).sort((a, b) => b.p - a.p), mestaDen: '31. 12. 2025',
  };
}

/** Miera nezamestnanosti (ÚPSVaR) a priemerná mzda (ŠÚ SR) okresov, Bratislava a Košice ako jeden celok. */
export function pracaOkresov(koren) {
  const json = (f) => JSON.parse(fs.readFileSync(path.join(koren, 'data/obce', f), 'utf8'));
  const n = json('nezamestnanost.json'), o = json('okresy.json').mzda, rokMzdy = Object.keys(o.SR).sort().pop();
  return { nezam: n.okresy, nezamSR: n.sr, nezamMesiac: n.mesiac, rokMzdy, mzdaSR: o.SR[rokMzdy], mzdy: Object.fromEntries(Object.entries(o).filter(([k]) => k !== 'SR').map(([k, r]) => [k, r[rokMzdy]])) };
}

/** Obce s kráľovským menom, základné školy, výmera a zrážky. */
export function januar(koren, obce) {
  const json = (f) => JSON.parse(fs.readFileSync(path.join(koren, 'data/obce', f), 'utf8'));
  const mesta = new Set(json('mesta-statut.json').kody), sk = json('skoly.json').obce, kl = json('klima.json'), pl = json('uzemie.json'), osm = json('osm.json'), hr = osm.kategorie.indexOf('hasici'), zs = obce.filter((o) => sk[o.kod]?.typy?.zs?.[0]), spolu = (i) => zs.reduce((s, o) => s + sk[o.kod].typy.zs[i], 0);
  const ha = obce.filter((o) => o.ha).map((o) => [o.n, o.ha]).sort((a, b) => b[1] - a[1]), KE = /^Košice-/, BA = /^Bratislava-/;
  if (ha.some(([n]) => KE.test(n) || BA.test(n))) throw new Error('Výmera je po mestských častiach');
  const zr = obce.filter((o) => o.p && kl.obce[o.kod]).map((o) => ({ n: o.n, p: o.p, v: kl.obce[o.kod][1], sneh: kl.obce[o.kod][5], mesto: mesta.has(o.kod) })), m = zr.filter((o) => o.mesto).sort((a, b) => b.v - a.v);
  return {
    stromy: ['[Bb]rez', '[Dd]ub', '[Ll]ip(?!t)'].map((r) => obce.filter((o) => new RegExp(r).test(o.n)).length),
    chmel: { rok: pl.rok, obce: obce.filter((o) => pl.obce[o.kod]?.p.chmel).map((o) => [o.n, (pl.obce[o.kod].ha * pl.obce[o.kod].p.chmel) / 100]).sort((a, b) => b[1] - a[1]) },
    sady: obce.filter((o) => pl.obce[o.kod]?.p.sad).map((o) => ({ n: o.n, obyv: o.obyv, ha: pl.obce[o.kod].ha, sad: pl.obce[o.kod].p.sad })).sort((a, b) => b.sad - a.sad).slice(0, 3),
    hasici: { obci: Object.values(osm.obce).filter((v) => v[hr] > 0).length, den: osm.datum },
    kralovske: obce.filter((o) => o.p && /^(Horná )?Kráľ/.test(o.n)).map((o) => [o.n, o.p]), mestaKody: [...mesta],
    skoly: { obci: zs.length, skol: spolu(0), ziakov: spolu(1), body: zs.filter((o) => o.p).map((o) => o.p) },
    rozloha: ha.slice(0, 10), rozlohaMin: ha.at(-1), klimaObdobie: kl.obdobie, tropicke: { sr: kl.sr[4], ...Object.fromEntries([['nz', '503011'], ['pp', '523381']].map(([k, kod]) => [k, kl.obce[kod][4]])) }, zrazkySR: kl.sr[1], zrazky: zr.map((o) => [...o.p, o.v]),
    dazdMesta: [...m.slice(0, 4), m.at(-1)].map((o) => [o.n, o.v, o.p]), dazdMax: Math.max(...zr.map((o) => o.v)), snehMesta: [...m].sort((a, b) => b.sneh - a.sneh).slice(0, 4).map((o) => [o.n, o.sneh]), snehMin: [...m].sort((a, b) => a.sneh - b.sneh).slice(0, 3).map((o) => [o.n, o.sneh]),
    nizkeMesta: obce.filter((o) => mesta.has(o.kod) && o.vys).map((o) => [o.n, o.vys]).sort((a, b) => a[1] - b[1]),
  };
}

/** Čísla pre sériu „Číslo pre samosprávu“: obce podľa počtu obyvateľov, uver = podiel obcí bez bankového úveru (%), odpad = medián zmesového odpadu na obyvateľa (kg). */
export function samosprava(koren, obce) {
  const json = (f) => JSON.parse(fs.readFileSync(path.join(koren, 'data/obce', f), 'utf8'));
  const PASMA = [['do 500', 0, 500], ['500 až 999', 500, 1000], ['1 000 až 1 999', 1000, 2000], ['2 000 až 4 999', 2000, 5000], ['5 000 a viac', 5000, Infinity]];
  const hos = json('hospodarenie.json').obce, odp = json('odpad.json'), rokUver = '2025', median = (a) => { const s = [...a].sort((x, y) => x - y), i = s.length >> 1; return s.length % 2 ? s[i] : (s[i - 1] + s[i]) / 2; };
  const u = obce.map((o) => ({ o: o.obyv, v: hos[o.kod]?.roky?.[rokUver]?.bankove_uvery })).filter((x) => x.v != null), z = obce.map((o) => ({ o: o.obyv, v: odp.obce[o.kod]?.[odp.rok]?.kg_zmes })).filter((x) => x.v != null);
  const pasma = (a, f) => PASMA.map(([n, od, po]) => { const s = a.filter((x) => x.o >= od && x.o < po); return { n, pocet: s.length, ...f(s) }; });
  const bez = (s) => ({ bez: s.filter((x) => x.v === 0).length, p: (100 * s.filter((x) => x.v === 0).length) / s.length });
  const eur = json('eurofondy.json').obce, byv = json('byvanie.json'), e = obce.map((o) => ({ o: o.obyv, v: eur[o.kod]?.obec?.[0] ?? 0 })), k = obce.map((o) => ({ o: o.obyv, v: byv.obce[o.kod]?.kanal })).filter((x) => x.v != null);
  const mal = (s) => ({ ma: s.filter((x) => x.v > 0).length, p: (100 * s.filter((x) => x.v > 0).length) / s.length }), kan = (s) => ({ v: median(s.map((x) => x.v)), nula: s.filter((x) => x.v === 0).length });
  // Podiel ľudí vo veku 80 a viac rokov (na tisíc obyvateľov) a domy s vodou z verejnej siete
  const vek = json('vek.json'), v80 = obce.map((o) => { const x = vek.obce[o.kod], n = x && [...x.m, ...x.z].reduce((s, y) => s + y, 0), st = x && [...x.m.slice(-2), ...x.z.slice(-2)].reduce((s, y) => s + y, 0); return { o: o.obyv, v: n ? (1000 * st) / n : null, n, st, z: x && x.z.slice(-2).reduce((s, y) => s + y, 0) }; }).filter((x) => x.v != null);
  const vod = obce.map((o) => ({ o: o.obyv, v: byv.obce[o.kod]?.vodovod })).filter((x) => x.v != null), suc = (s, k) => s.reduce((q, x) => q + x[k], 0);
  if (!/^80/.test(vek.skupiny.at(-2)) || !/^85/.test(vek.skupiny.at(-1))) throw new Error('Zmenili sa vekové skupiny vo vek.json');
  return { stari: { rok: vek.rok, pocet: v80.length, ludi: suc(v80, 'st'), zien: suc(v80, 'z'), obyv: suc(v80, 'n'), v: median(v80.map((x) => x.v)), pasma: pasma(v80, (s) => ({ v: median(s.map((x) => x.v)) })) }, vodovod: { rok: byv.rok, pocet: vod.length, ...kan(vod), pasma: pasma(vod, kan) }, eurofondy: { pocet: e.length, ...mal(e), pasma: pasma(e, mal) }, kanal: { rok: byv.rok, pocet: k.length, ...kan(k), pasma: pasma(k, kan) }, uver: { rok: rokUver, pocet: u.length, ...bez(u), pasma: pasma(u, bez) }, odpad: { rok: odp.rok, pocet: z.length, v: median(z.map((x) => x.v)), pasma: pasma(z, (s) => ({ v: median(s.map((x) => x.v)) })) } };
}

/** Hustota a VŠ miest, dĺžka názvov, obce na -ovce, kiná a dokončené byty (11. až 17. januára 2027). */
export function januar2(koren, obce) {
  const json = (f) => JSON.parse(fs.readFileSync(path.join(koren, 'data/obce', f), 'utf8'));
  const mk = new Set(json('mesta-statut.json').kody), mesta = obce.filter((o) => mk.has(o.kod)), ha = (a) => a.reduce((s, o) => s + o.ha, 0), ludi = (a) => a.reduce((s, o) => s + o.obyv, 0);
  const hus = mesta.filter((o) => o.ha).map((o) => ({ n: o.n, v: (100 * o.obyv) / o.ha, obyv: o.obyv, ha: o.ha })).sort((a, b) => b.v - a.v);
  const ku = json('kultura.json'), kino = obce.filter((o) => ku.obce[o.kod]?.kino).map((o) => ({ n: o.n, p: o.p, v: ku.obce[o.kod].kino, mesto: mk.has(o.kod) })).sort((a, b) => b.v - a.v || a.n.localeCompare(b.n, 'sk'));
  const ovce = obce.filter((o) => /ovce$/.test(o.n)), dl = [...obce].sort((a, b) => b.n.length - a.n.length || a.n.localeCompare(b.n, 'sk')), KRAJSKE = ['Bratislava', 'Trnava', 'Trenčín', 'Nitra', 'Žilina', 'Banská Bystrica', 'Prešov', 'Košice'];
  const byty = json('okresy.json').byty.SR, poKrajoch = {};
  for (const o of ovce) poKrajoch[o.kraj] = (poKrajoch[o.kraj] ?? 0) + 1;
  return {
    hustota: [...hus.slice(0, 7), hus.at(-1)], hustotaSR: (100 * ludi(obce)) / ha(obce),
    kratke: [...new Set(obce.filter((o) => o.n.length === 3).map((o) => o.n))].sort((a, b) => a.localeCompare(b, 'sk')), kratkych: obce.filter((o) => o.n.length === 3).length, dlhe: dl.slice(0, 4).map((o) => o.n),
    ovce: { pocet: ovce.length, body: ovce.filter((o) => o.p).map((o) => o.p), kraje: Object.entries(poKrajoch).sort((a, b) => b[1] - a[1]), najvacsia: [...ovce].sort((a, b) => b.obyv - a.obyv)[0].n },
    kina: { rok: ku.rok, spolu: kino.reduce((s, o) => s + o.v, 0), obci: kino.length, bez: mesta.filter((o) => !ku.obce[o.kod]?.kino).length, miest: mesta.length, top: kino, dediny: kino.filter((o) => !o.mesto).map((o) => o.n) },
    vysoke: KRAJSKE.map((n) => ({ n, v: mesta.find((o) => o.n === n).vs })).sort((a, b) => b.v - a.v), dokonceneByty: Object.entries(byty).sort().map(([r, [spolu, domy]]) => ({ r: Number(r), spolu, domy })),
  };
}

/** Obce s rovnakým názvom, využitie pôdy, byty, škôlky a mzda od roku 2009 (25. až 31. januára 2027). */
export function januar5(koren, obce) {
  const json = (f) => JSON.parse(fs.readFileSync(path.join(koren, 'data/obce', f), 'utf8'));
  const podla = {}, uz = json('uzemie.json'), mz = json('okresy.json').mzda.SR, bt = json('sodb2.json').obce, poc = json('byvanie.json').obce, mst = new Set(json('mesta-statut.json').kody), sk = json('skoly.json');
  for (const o of obce) (podla[o.n] ??= []).push({ okr: o.okr, obyv: o.obyv, p: o.p });
  const viac = Object.entries(podla).filter(([, a]) => a.length > 1).map(([n, a]) => ({ n, obce: a.sort((x, y) => y.obyv - x.obyv) })).sort((a, b) => b.obce.length - a.obce.length || a.n.localeCompare(b.n, 'sk'));
  let ha = 0; const p = {};
  for (const o of obce) { const u = uz.obce[o.kod]; if (!u) continue; ha += u.ha; for (const [k, v] of Object.entries(u.p)) p[k] = (p[k] ?? 0) + (u.ha * v) / 100; }
  // Priemer za Slovensko vážený počtom bytov, sčítanie 2021 (byty aj rodinné domy)
  const by = obce.map((o) => ({ n: o.n, okr: o.okr, mesto: mst.has(o.kod), kusov: poc[o.kod]?.bytov ?? 0, ...bt[o.kod]?.byty })).filter((o) => o.m2 && o.kusov), vaz = (k) => by.reduce((s, o) => s + o[k] * o.kusov, 0) / by.reduce((s, o) => s + o.kusov, 0);
  const mb = by.filter((o) => o.mesto).map(({ n, okr, m2, izby }) => ({ n, okr, m2, izby })).sort((a, b) => b.m2 - a.m2 || a.izby - b.izby || a.n.localeCompare(b.n, 'sk'));
  const naj = (k) => Object.entries(uz.okresy).map(([n, v]) => ({ n, v: v[k] ?? 0, p: v })).sort((a, b) => b.v - a.v)[0];
  return {
    menovci: { nazvov: viac.length, obci: viac.reduce((s, x) => s + x.obce.length, 0), top: viac.filter((x) => x.obce.length > 3) }, obci: obce.length,
    poda: { rok: uz.rok, ha: Math.round(ha), p: Object.fromEntries(Object.entries(p).map(([k, v]) => [k, (100 * v) / ha])), les: naj('les'), orna: naj('orna') },
    skolky: { obci: obce.filter((o) => sk.obce[o.kod]?.typy.ms?.[0]).length, den: sk.aktualizovane.slice(0, 10).split('-').reverse().map(Number).join('. ') },
    byty: { obci: by.length, izby: vaz('izby'), m2: vaz('m2'), mesta: mb, naj: mb[0], min: mb.find((o) => o.n === 'Žiar nad Hronom') }, mzdaRad: Object.entries(mz).sort().map(([r, v]) => [Number(r), v]),
  };
}

/** Pamiatky, obce bez narodených detí, firmy, knižnice, vlaky, Petržalka, dediny, vek a národné parky (18. až 24. januára 2027). */
export function januar3(koren, obce) {
  const json = (f) => JSON.parse(fs.readFileSync(path.join(koren, 'data/obce', f), 'utf8'));
  const mk = new Set(json('mesta-statut.json').kody), PASMA = [['do 500', 0, 500], ['500 až 999', 500, 1000], ['1 000 až 1 999', 1000, 2000], ['2 000 až 4 999', 2000, 5000], ['5 000 a viac', 5000, Infinity]];
  const pam = json('pamiatky.json').obce, po = json('pohyb.json'), fi = json('firmy.json'), sl = json('sluzby.json'), vl = json('vlaky.json'), ve = json('vek.json'), ch = json('chranene.json').obce, his = json('historia.json'), mc = json('mc.json').historia;
  const pasma = (a) => PASMA.map(([n, od, d]) => { const s = a.filter((x) => x.o >= od && x.o < d), m = s.filter((x) => x.v).length; return { n, pocet: s.length, ma: m, p: (100 * m) / s.length }; });
  const rad = (a, k, n) => [...a].sort((x, y) => y[k] - x[k] || x.n.localeCompare(y.n, 'sk')).slice(0, n), rokP = po.roky.at(-1), rokF = fi.roky.at(-1), sucF = (r) => Object.values(fi.obce).reduce((s, o) => s + (o[r]?.[0] ?? 0), 0);
  const nov = obce.filter((o) => po.obce[o.kod]?.rad?.[rokP]).map((o) => ({ n: o.n, o: o.obyv, v: po.obce[o.kod].rad[rokP][0] === 0 })), bezV = (r) => Object.values(po.obce).filter((x) => x.rad[r]?.[0] === 0).length;
  const f = obce.filter((o) => o.obyv >= 5000 && fi.obce[o.kod]?.[rokF]).map((o) => ({ n: o.n, f: fi.obce[o.kod][rokF][0], obyv: o.obyv, na1000: (1000 * fi.obce[o.kod][rokF][0]) / o.obyv, ludi: o.obyv / fi.obce[o.kod][rokF][0] })), spolu = obce.reduce((s, o) => s + o.obyv, 0);
  const kn = obce.map((o) => ({ o: o.obyv, v: Boolean(sl.obce[o.kod]?.kniznica?.[0]) })), vek = obce.filter((o) => ve.obce[o.kod]).map((o) => { const x = ve.obce[o.kod], s = (a, b) => [...x.m.slice(a, b), ...x.z.slice(a, b)].reduce((q, w) => q + w, 0); return { n: o.n, p: o.p, okr: o.okr, deti: s(0, 3), seniori: s(13) }; });
  const SR = his.roky.map((r, i) => Object.values(his.obce).reduce((s, x) => s + (x[i] ?? 0), 0)), np = obce.filter((o) => ch[o.kod]?.np), chko = obce.filter((o) => !ch[o.kod]?.np && ch[o.kod]?.chko?.some((x) => !x.startsWith('OP'))), poc = {};
  for (const o of np) poc[ch[o.kod].np[0]] = (poc[ch[o.kod].np[0]] ?? 0) + 1;
  return {
    pamiatky: { top: rad(obce.filter((o) => pam[o.kod]).map((o) => ({ n: o.n, v: pam[o.kod].n, obyv: o.obyv })), 'v', 12), spolu: Object.values(pam).reduce((s, x) => s + x.n, 0), obci: Object.keys(pam).length, viacNezLudi: obce.filter((o) => (pam[o.kod]?.n ?? 0) > o.obyv).map((o) => ({ n: o.n, v: pam[o.kod].n, obyv: o.obyv })) },
    novorodenci: { rok: rokP, pocet: nov.length, bez: nov.filter((x) => x.v).length, pasma: pasma(nov), pred: Object.fromEntries(po.roky.map((r) => [r, bezV(r)])), najvacsia: nov.filter((x) => x.v).sort((a, b) => b.o - a.o)[0] },
    firmy: { rok: rokF, top: rad(f, 'na1000', 8), spolu: sucF(rokF), pred: sucF(fi.roky[0]), rokPred: fi.roky[0], ludiSR: spolu / sucF(rokF) },
    kniznice: { rok: sl.roky.kniznica, pocet: kn.length, ma: kn.filter((x) => x.v).length, pasma: pasma(kn) },
    stanice: { den: vl.den, top: rad(obce.filter((o) => vl.obce[o.kod]?.length).map((o) => { const s = [...vl.obce[o.kod]].sort((a, b) => b[1] - a[1])[0]; return { n: o.n, st: s[0], v: s[1] }; }), 'v', 12) },
    petrzalka: Object.fromEntries(his.roky.map((r, i) => [r, mc.casti['529460'][i]])), dediny: rad(obce.filter((o) => !mk.has(o.kod)).map((o) => ({ n: o.n, v: o.obyv })), 'v', 6), slovensko: his.roky.map((r, i) => [r, SR[i]]),
    deti: { rok: ve.rok, pocet: vek.length, viac: vek.filter((o) => o.deti > o.seniori).length, body: vek.filter((o) => o.deti > o.seniori && o.p).map((o) => o.p), okresy: Object.entries(vek.filter((o) => o.deti > o.seniori).reduce((r, o) => ({ ...r, [o.okr]: (r[o.okr] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1]).slice(0, 3), detiSR: vek.reduce((s, o) => s + o.deti, 0), senioriSR: vek.reduce((s, o) => s + o.seniori, 0) },
    parky: { np: np.length, chko: chko.length, poc: Object.entries(poc).sort((a, b) => b[1] - a[1]), body: np.filter((o) => o.p).map((o) => o.p) },
  };
}

/** Dane a účty obcí, umelecké a stredné školy, výročia, názvy na Ľub a Testovanie 9 (1. až 14. februára 2027). */
export function februar(koren, obce) {
  const json = (f) => JSON.parse(fs.readFileSync(path.join(koren, 'data/obce', f), 'utf8')), PASMA = [['do 500', 0, 500], ['500 až 999', 500, 1000], ['1 000 až 1 999', 1000, 2000], ['2 000 až 4 999', 2000, 5000], ['5 000 a viac', 5000, Infinity]];
  const hos = json('hospodarenie.json').obce, sk = json('skoly.json'), wiki = json('wiki.json').obce, mes = json('mesacne.json'), rok = '2025';
  const median = (a) => { const s = [...a].sort((x, y) => x - y), i = s.length >> 1; return s.length % 2 ? s[i] : (s[i - 1] + s[i]) / 2; };
  const naOsobu = (k) => { const a = obce.map((o) => ({ o: o.obyv, v: hos[o.kod]?.roky?.[rok]?.[k] })).filter((x) => x.v != null).map((x) => ({ o: x.o, v: x.v / x.o })); return { rok, pocet: a.length, v: median(a.map((x) => x.v)), pasma: PASMA.map(([n, od, po]) => { const s = a.filter((x) => x.o >= od && x.o < po); return { n, pocet: s.length, v: median(s.map((x) => x.v)) }; }) }; };
  const typ = (t) => { const a = obce.map((o) => sk.obce[o.kod]?.typy[t]).filter((x) => x?.[0]); return { obci: a.length, skol: a.reduce((q, x) => q + x[0], 0), ziakov: a.reduce((q, x) => q + x[1], 0) }; }, zm = (r) => obce.filter((o) => wiki[o.kod]?.[0] === r).map((o) => o.n);
  return {
    dane: naOsobu('danove_vynosy'), ucty: naOsobu('financne_ucty'), zus: typ('zus'), stredne: typ('ss'), skolyDen: sk.aktualizovane.slice(0, 10).split('-').reverse().map(Number).join('. '),
    vyrocia: { 800: zm(1227), 750: zm(1277) }, lub: obce.filter((o) => o.n.startsWith('Ľub')).map((o) => ({ n: o.n, obyv: o.obyv })).sort((a, b) => b.obyv - a.obyv),
  };
}

/** Investície, majetok, starostovia a poslanci, kultúra, jazyky, okresy, byty, vzduch a sneh (15. až 28. februára 2027). */
export function februar2(koren, obce) {
  const json = (f) => JSON.parse(fs.readFileSync(path.join(koren, 'data/obce', f), 'utf8')), PASMA = [['do 500', 0, 500], ['500 až 999', 500, 1000], ['1 000 až 1 999', 1000, 2000], ['2 000 až 4 999', 2000, 5000], ['5 000 a viac', 5000, Infinity]];
  const median = (a) => { const s = [...a].sort((x, y) => x - y), i = s.length >> 1; return s.length % 2 ? s[i] : (s[i - 1] + s[i]) / 2; };
  const hos = json('hospodarenie.json').obce, roz = json('rozpocet.json').obce, kul = json('kultura.json').obce, ob = json('obyvatelia.json').obce, kl = json('klima.json').obce, uz = json('uzemie.json'), okB = json('okresy.json').byty, od = json('odclenene.json').obce, ovz = json('ovzdusie.json').obce, mst = new Set(json('mesta-statut.json').kody), rok = '2025';
  const pasma = (a, f) => PASMA.map(([n, o1, o2]) => { const s = a.filter((x) => x.o >= o1 && x.o < o2); return { n, pocet: s.length, v: f(s) }; });
  const naOsobu = (h) => { const a = obce.map((o) => ({ o: o.obyv, v: h(o.kod) })).filter((x) => x.v != null).map((x) => ({ o: x.o, v: x.v / x.o })); return { rok, pocet: a.length, nula: a.filter((x) => !x.v).length, v: median(a.map((x) => x.v)), pasma: pasma(a, (q) => median(q.map((x) => x.v))) }; };
  const volby = Object.fromEntries(['banskobystricky', 'bratislavsky', 'kosicky', 'nitriansky', 'presovsky', 'trenciansky', 'trnavsky', 'zilinsky'].flatMap((k) => json(`${k}-kraj.json`).obce.map((o) => [o.kod, { v: o.volby2026, n: o.poslancov_volenych }])));
  const st = obce.map((o) => ({ o: o.obyv, s: volby[o.kod]?.v?.starosta?.find((x) => x.zvoleny) })).filter((x) => x.s).map((x) => ({ o: x.o, v: /^nezávisl/i.test(x.s.strany) })), ps = obce.map((o) => ({ n: o.n, o: o.obyv, v: volby[o.kod]?.n, zv: volby[o.kod]?.v?.poslanci?.length ?? 0 })).filter((x) => x.v), poc = {};
  for (const x of ps) poc[x.v] = (poc[x.v] ?? 0) + 1;
  const kultura = (k) => { const a = obce.map((o) => ({ n: o.n, v: kul[o.kod]?.[k] ?? 0 })).filter((x) => x.v).sort((x, y) => y.v - x.v || x.n.localeCompare(y.n, 'sk')); return { obci: a.length, spolu: a.reduce((q, x) => q + x.v, 0), top: a.slice(0, 5) }; };
  const jaz = {}, dn = (n) => obce.filter((o) => o.n === n).map((o) => kl[o.kod]), okrObyv = {}, okrObci = {}, okrKraj = {};
  let jazObci = 0; for (const o of obce) { const j = ob[o.kod]?.jaz?.[0]?.[0]; if (j) { jazObci++; jaz[j] = (jaz[j] ?? 0) + 1; } okrObyv[o.okr] = (okrObyv[o.okr] ?? 0) + o.obyv; okrObci[o.okr] = (okrObci[o.okr] ?? 0) + 1; (okrKraj[o.kraj] ??= new Set()).add(o.okr); }
  const mesta = obce.filter((o) => mst.has(o.kod)), R5 = ['2021', '2022', '2023', '2024', '2025'], bez = (n) => /^(košice|bratislava)/i.test(n);
  const H = Object.values(hos).map((x) => x.roky?.[rok]).filter((x) => x?.vynosy != null), su = (k) => H.reduce((q, x) => q + (x[k] ?? 0), 0), zac = (r) => obce.filter((o) => r.test(o.n)).length, pis = {}; for (const o of obce) pis[o.n[0]] = (pis[o.n[0]] ?? 0) + 1;
  const zahr = obce.map((o) => ({ n: o.n, okr: o.okr, v: uz.obce[o.kod]?.p.zahr ?? 0 })).sort((a, b) => b.v - a.v).slice(0, 5), zast = mesta.map((o) => ({ n: o.n, v: uz.obce[o.kod]?.p.zast ?? 0 })).sort((a, b) => b.v - a.v).slice(0, 5);
  return {
    investicie: naOsobu((k) => (String(roz[k]?.rok) === rok && Object.keys(roz[k].vy ?? {}).length ? roz[k].vy.investicie ?? 0 : null)), majetok: naOsobu((k) => hos[k]?.roky?.[rok]?.majetok), nezavisli: { pocet: st.length, ma: st.filter((x) => x.v).length, pasma: pasma(st, (q) => (100 * q.filter((x) => x.v).length) / q.length) },
    poslanci: { spolu: ps.reduce((q, x) => q + x.v, 0), zvoleni: ps.reduce((q, x) => q + x.zv, 0), obci: ps.length, poc, pasma: pasma(ps, (q) => q.reduce((w, x) => w + x.v, 0) / q.length), top: [...ps].sort((a, b) => b.v - a.v).slice(0, 2) },
    galerie: kultura('galeria'), cvc: kultura('cvc'), jazyky: { obci: jazObci, poc: jaz }, zahrady: zahr, zastavane: zast, shmu: JSON.parse(fs.readFileSync(path.join(koren, 'data/shmu-zima.json'), 'utf8')).stanice,
    okresy2: { obyv: Object.entries(okrObyv).filter(([n]) => !bez(n) || /okolie/.test(n)).sort((a, b) => b[1] - a[1]).slice(0, 4), obci: Object.entries(okrObci).sort((a, b) => b[1] - a[1]).slice(0, 4), kraje: Object.entries(okrKraj).map(([n, x]) => [n, x.size]).sort((a, b) => b[1] - a[1]) },
    vystavba: Object.entries(okB).filter(([n]) => okrObyv[n]).map(([n, r]) => ({ n, v: R5.reduce((q, y) => q + (r[y]?.[0] ?? 0), 0), o: okrObyv[n] })).map((x) => ({ ...x, na1000: (1000 * x.v) / x.o })).sort((a, b) => b.na1000 - a.na1000),
    velkeMesta: obce.filter((o) => o.obyv > 50000).map((o) => ({ n: o.n, v: o.obyv })).sort((a, b) => b.v - a.v), prijmy: { obci: H.length, dane: (100 * su('danove_vynosy')) / su('vynosy'), transfery: (100 * su('transfery_prijate')) / su('vynosy') }, odclenene: { spolu: Object.keys(od).length, naraz: Object.values(od).filter((x) => x[1] === '2002-12-07').length },
    detiVek: Object.fromEntries(['Bratislava', 'Košice'].map((n) => { const v = json('vek.json').obce[obce.find((o) => o.n === n).kod], s = (a, b) => [...v.m.slice(a, b), ...v.z.slice(a, b)].reduce((q, x) => q + x, 0); return [n, (100 * s(0, 3)) / s(0)]; })),
    prach: (() => { const s = {}; for (const o of obce) { const x = ovz[o.kod]?.pm10; if (x && (!s[x[2]] || x[1] < s[x[2]].km)) s[x[2]] = { n: o.n, v: x[0], km: x[1], typ: x[3] }; } return Object.values(s).sort((a, b) => b.v - a.v); })(),
    zaciatky: { novy: zac(/^Nov(á|ý|é|í) /), stary: zac(/^Star(á|ý|é|í) /), pismena: Object.entries(pis).sort((a, b) => b[1] - a[1]).slice(0, 4) }, uzemie: (n) => uz.obce[obce.find((o) => o.n === n)?.kod]?.p, rokUzemie: uz.rok,
  };
}

/** Starostka podľa krstného mena (voľby pohlavie neuvádzajú): ženské krstné meno, mužské výnimky na -a/-e a ženské mená bez -a sú vymenované. */
const TITUL = new Set('ing mgr phdr judr mudr bc rndr paeddr mvdr thdr thlic pharmdr mba emba phd mpa mha llm dis art artd et dr rer nat csc doc prof th lic arch dba ll m sc msc akad ph d h c icdr ma ba b a bsc st ml amb'.split(' '));
export function jeZena(meno) {
  const w = meno.split(/[ ,.]+/).filter((x) => x && !TITUL.has(x.toLowerCase())), k = (w[0] ?? '').toLowerCase(), pr = (w.at(-1) ?? '').toLowerCase();
  if (['atila', 'attila', 'béla', 'csaba', 'gejza', 'gyula', 'levente'].includes(k)) return false;
  if (k === 'nikola') return /á$/.test(pr);
  return /[aeá]$/.test(k) || ['anikó', 'edit', 'ildikó', 'ingrid', 'ágnes'].includes(k) || /(ová|ská|cká)$/.test(pr);
}

/** Poľnohospodárske plodiny, studne, nehody, starostky, mzdy úradu, výsledok hospodárenia, vek, rast miest a názvy (1. až 14. marca 2027). */
export function marec(koren, obce) {
  const json = (f) => JSON.parse(fs.readFileSync(path.join(koren, 'data/obce', f), 'utf8')), sucet = (a) => a.reduce((q, x) => q + x, 0), rok = '2025';
  const PASMA = [['do 500', 0, 500], ['500 až 999', 500, 1000], ['1 000 až 1 999', 1000, 2000], ['2 000 až 4 999', 2000, 5000], ['5 000 a viac', 5000, Infinity]];
  const median = (a) => { const s = [...a].sort((x, y) => x - y), i = s.length >> 1; return s.length % 2 ? s[i] : (s[i - 1] + s[i]) / 2; };
  const pasma = (a, f) => PASMA.map(([n, o1, o2]) => { const s = a.filter((x) => x.o >= o1 && x.o < o2); return { n, pocet: s.length, v: f(s) }; });
  const pod = json('poda.json'), by = json('byvanie.json').obce, neh = json('okresy.json').nehody, roz = json('rozpocet.json').obce, hos = json('hospodarenie.json').obce, urb = json('urbanizacia.json'), uz = json('uzemie.json'), poh = json('pohyb.json').okresy, sl = json('sluzby.json').obce, vl = json('vlaky.json').obce, vek = json('vek.json').obce, his = json('historia.json'), mst = new Set(json('mesta-statut.json').kody);
  const volby = Object.fromEntries(['banskobystricky', 'bratislavsky', 'kosicky', 'nitriansky', 'presovsky', 'trenciansky', 'trnavsky', 'zilinsky'].flatMap((k) => json(`${k}-kraj.json`).obce.map((o) => [o.kod, o.volby2026])));
  const plodina = (c) => { const a = obce.map((o) => ({ n: o.n, okr: o.okr, v: pod.obce[o.kod]?.p?.[c] ?? 0 })).filter((x) => x.v > 0).sort((x, y) => y.v - x.v), ok = {}; for (const x of a) ok[x.okr] = (ok[x.okr] ?? 0) + x.v; return { obci: a.length, ha: sucet(a.map((x) => x.v)), top: a.slice(0, 5), okresy: Object.entries(ok).sort((x, y) => y[1] - x[1]).slice(0, 4) }; };
  const okrObyv = {}; for (const o of obce) { const k = o.okr.replace(/ [IV]+$/, ''); okrObyv[k] = (okrObyv[k] ?? 0) + o.obyv; }
  const st = obce.map((o) => ({ o: o.obyv, n: o.n, mesto: mst.has(o.kod), s: volby[o.kod]?.starosta?.find((x) => x.zvoleny) })).filter((x) => x.s).map((x) => ({ o: x.o, n: x.n, mesto: x.mesto, z: jeZena(x.s.meno) }));
  const mz = obce.map((o) => ({ o: o.obyv, r: roz[o.kod] })).filter((x) => String(x.r?.rok) === rok && x.r.vy?.mzdy).map((x) => ({ o: x.o, v: x.r.vy.mzdy / x.o, p: (100 * x.r.vy.mzdy) / sucet(Object.values(x.r.vy)) }));
  const vy = obce.map((o) => ({ o: o.obyv, v: hos[o.kod]?.roky?.[rok]?.vysledok })).filter((x) => x.v != null), kratkeKraje = {};
  for (const o of obce) { const k = (kratkeKraje[o.kraj] ??= [0, 0]); k[1]++; if (vl[o.kod]?.length) k[0]++; }
  const nazov = (r) => obce.filter((o) => r.test(o.n)).map((o) => o.n), dom = obce.map((o) => ({ n: o.n, o: o.obyv, d: by[o.kod]?.domov ?? 0, s: by[o.kod]?.studna ?? 0 })), domov = sucet(dom.map((x) => x.d)), kn = obce.map((o) => ({ n: o.n, v: sl[o.kod]?.kniznica?.[1] ?? 0 })).filter((x) => x.v);
  return { marec: {
    podiely: pod.sr.p, pole: pod.sr.vym, rokPoda: pod.rok, psenica: plodina('psenica'), mak: plodina('mak'), zemiaky: plodina('zemiaky'), zelenina: plodina('zelenina'),
    okresyLudi: Object.entries(okrObyv).sort((a, b) => a[1] - b[1]).slice(0, 4), okresyLes: Object.entries(uz.okresy).map(([n, x]) => ({ n, v: x.les })).sort((a, b) => b.v - a.v).slice(0, 4), okresyVek: Object.entries(poh).filter(([, x]) => x.vek).map(([n, x]) => ({ n, v: x.vek })).sort((a, b) => a.v - b.v),
    skupiny: Array.from({ length: 18 }, (_, i) => sucet(Object.values(vek).map((v) => (v.m[i] ?? 0) + (v.z[i] ?? 0)))),
    rast: obce.filter((o) => mst.has(o.kod) && o.z10 != null).map((o) => ({ n: o.n, v: o.z10, teraz: o.obyv, pred: his.obce[o.kod][his.roky.length - 11] })).sort((a, b) => b.v - a.v),
    studne: { domov, sVlastnou: Math.round(sucet(dom.map((x) => (x.d * x.s) / 100))), nad50: dom.filter((x) => x.s > 50).length, top: dom.filter((x) => x.o > 1000).sort((a, b) => b.s - a.s).slice(0, 3) },
    nehody: { rok: neh.rok, sr: [0, 1, 2, 3].map((i) => sucet(Object.values(neh.okresy).map((x) => x[i]))), okresy: Object.entries(neh.okresy).map(([n, x]) => ({ n, v: x[0], na1000: okrObyv[n] ? (1000 * x[0]) / okrObyv[n] : null })).sort((a, b) => b.v - a.v) },
    starostky: { pocet: st.length, zien: st.filter((x) => x.z).length, mesta: st.filter((x) => x.z && x.mesto).map((x) => x.n), pasma: pasma(st, (q) => (100 * q.filter((x) => x.z).length) / q.length) },
    mzdy: { pocet: mz.length, v: median(mz.map((x) => x.v)), podiel: median(mz.map((x) => x.p)), pasma: pasma(mz, (q) => median(q.map((x) => x.v))) },
    plus: { pocet: vy.length, ma: vy.filter((x) => x.v > 0).length, nula: vy.filter((x) => x.v === 0).length, pasma: pasma(vy, (q) => (100 * q.filter((x) => x.v > 0).length) / q.length) },
    vidiek: [1, 2, 3].map((t) => { const a = obce.filter((o) => urb.obce[o.kod] === t); return { t, obci: a.length, ludi: sucet(a.map((o) => o.obyv)) }; }), rokUrb: urb.rok,
    vlak: Object.fromEntries(Object.entries(kratkeKraje).map(([k, [a, b]]) => [k.replace(' kraj', ''), (100 * a) / b])), vlakBez: obce.filter((o) => !vl[o.kod]?.length).length,
    casti: (() => { const k = Object.keys(json('mc.json').historia.casti), ba = k.filter((x) => x < '530000').length; return { Bratislava: ba, 'Košice': k.length - ba }; })(),
    podhradia: nazov(/podhradie/i), noveVsi: nazov(/Nová Ves/), ostrovy: nazov(/ na Ostrove$/), pi: obce.filter((o) => o.obyv === 314).map((o) => [o.n, o.okr]), vrchol: Object.fromEntries(['Veľk', 'Mal', 'Horn', 'Doln', 'Vyšn', 'Nižn'].map((a) => [a, nazov(new RegExp(`^${a}(á|ý|é|í|ie)? `)).length])),
    kniznice: { obci: kn.length, spolu: sucet(kn.map((x) => x.v)), top: kn.sort((a, b) => b.v - a.v).slice(0, 3) },
  } };
}

export async function nacitaj(koren) {
  process.chdir(koren); // webové moduly čítajú data/ podľa pracovného priečinka
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'socialne-'));
  const b = await rolldown({ input: path.join(koren, 'src/lib/ukazovatele-obci.ts'), platform: 'node', logLevel: 'silent' });
  await b.write({ file: path.join(dir, 'u.mjs'), format: 'esm' });
  await b.close();
  const { ukazovatele, rokyUkazovatelov } = await import(pathToFileURL(path.join(dir, 'u.mjs')));
  // Počet obyvateľov a zmena za 10 rokov z historia.json (ŠÚ SR om7101rr) – má novší rok než krajské súbory.
  const his = JSON.parse(fs.readFileSync(path.join(koren, 'data/obce/historia.json'), 'utf8'));
  const p = his.roky.length - 1, bezRoka = [];
  const obce = ukazovatele().map(({ o, kraj, h }) => {
    const rad = his.obce[o.kod], teraz = rad?.[p], pred = rad?.[p - 10];
    if (!teraz) bezRoka.push(o.nazov);
    return { kod: o.kod, n: o.nazov, okr: o.okres, kraj, p: o.poloha ?? null, ...h, obyv: teraz ?? h.obyv, z10: teraz && pred ? Math.round((1000 * (teraz - pred)) / pred) / 10 : null };
  });
  if (!obce.length) throw new Error('Nenačítala sa žiadna obec');
  // Pár obcí v historia.json chýba (dve k 12/2026): počet majú z krajského súboru, zmena za 10 rokov sa im nepočíta.
  if (bezRoka.length > 5) throw new Error(`Chýba počet obyvateľov: ${bezRoka.join(', ')}`);
  const mapa = JSON.parse(fs.readFileSync(path.join(koren, 'data/obce/mapa.json'), 'utf8'));
  const kraje = mapa.kraje.map((k) => ({ n: k.nazov, r: (k.geom.type === 'Polygon' ? [k.geom.coordinates] : k.geom.coordinates).map((p) => p[0]) }));
  fs.rmSync(dir, { recursive: true, force: true });
  const osm = JSON.parse(fs.readFileSync(path.join(koren, 'data/obce/osm.json'), 'utf8')), ih = osm.kategorie.indexOf('ihriska'), sIhr = obce.map((o) => ({ n: o.n, v: osm.obce[o.kod]?.[ih] ?? 0 })).filter((o) => o.v);
  const ihriska = { obci: sIhr.length, spolu: sIhr.reduce((s, o) => s + o.v, 0), top: sIhr.sort((x, y) => y.v - x.v).slice(0, 5), den: osm.datum.split('-').reverse().map(Number).join('. ') };
  const dop = doplnky(koren, obce);
  return { ihriska, ...dop, ...januar(koren, dop.obce), ...januar2(koren, dop.obce), ...januar3(koren, dop.obce), ...januar5(koren, dop.obce), ...februar(koren, dop.obce), ...februar2(koren, dop.obce), ...marec(koren, dop.obce), samosprava: samosprava(koren, obce), ...okresyAMesta(koren, obce), ...pracaOkresov(koren), kraje, roky: rokyUkazovatelov(), rokObyv: Number(his.roky[p]) };
}
