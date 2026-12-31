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

/** Porovnanie zoznamov liekov: najnovší zverejnený zoznam (`next`, po 1. dni mesiaca `full`) a archív. */
export function lieky(json) {
  const full = json('full.json'), next = json('next.json'), udaje = Object.fromEntries(full.groups.flatMap((g) => g.i.map((x) => [x.kod, x.dop])));
  const plati = next.platnostIso > full.platnostIso ? Object.fromEntries(Object.entries(next.prices).map(([k, v]) => [k, v[2]])) : udaje;
  return { den: next.platnostIso > full.platnostIso ? next.platnostIso : full.platnostIso, plati, skupiny: full.groups.map((g) => g.i.filter((x) => x.kod in plati).map((x) => plati[x.kod])).filter((g) => g.length > 1), archiv: (m) => json(`history/${m}.json`) };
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
  'mesto/polovica-slovenska': (m) => { const l = m.obce.map((o) => o.l).sort((a, b) => b - a), p = sucet(l) / 2; let s = 0, n = 0; while (s < p) s += l[n++]; return [[n, n - 1].map((x) => `žije v ${x} obciach`), `Bratislava (${cis(m.ludi('582000'))})`, `Košice (${cis(m.ludi('599981'))})`]; },
  'mesto/jeden-v-domacnosti': (m) => { const o = Object.values(m.json('sodb2.json').obce).filter((x) => x.dom?.n), n = sucet(o.map((x) => x.dom.n)), j = sucet(o.map((x) => (x.dom.n * x.dom.jedn) / 100)); return [`V ${zo100(j, n)} zo 100`, `asi ${Math.round(j / 5000) * 5}-tisíc`]; },
  'mesto/kolko-odpadu': (m) => { const o = m.json('odpad.json'), x = m.obce.map((q) => ({ l: q.l, k: o.obce[q.kod]?.[o.rok]?.kg_zmes })).filter((q) => q.k != null), p = Math.round(sucet(x.map((q) => q.l * q.k)) / sucet(x.map((q) => q.l))); return [[p, p + 1].map((x) => `za rok ${x} kg`), `ako ${Math.round(p / 5)} plných vriec`]; },
  'mesto/chranene-stromy': (m) => { const c = m.json('chranene.json').obce, t = m.obce.map((o) => [o.nazov, c[o.kod]?.stromy ?? 0]).sort((a, b) => b[1] - a[1]).slice(0, 5); return t.map(([n, x]) => `${n} ${x}`); },
  'mesto/kde-sa-zosuva-svah': (m) => { const g = m.json('geologia.json').obce, t = m.obce.map((o) => [o.nazov, g[o.kod]?.n ?? 0]).sort((a, b) => b[1] - a[1]); return [`v ${cis(t.filter((x) => x[1]).length)} obciach`, ...t.slice(0, 5).map(([n, x]) => `${n} ${x}`)]; },
  'mesto/radon-pod-nohami': (m) => { const g = Object.values(m.json('geologia.json').obce), n = (x) => g.filter((o) => o.radon === x).length; return [`vysoké riziko v ${n('vysoké')} obciach`, `stredné v ${cis(n('stredné'))} obciach`, `nízke v ${cis(n('nízke'))} obciach`]; },
  'mesto/kolko-sme-zastavali': (m) => { const u = m.json('uzemie.json').obce, z = m.obce.map((o) => [o.nazov, u[o.kod]?.zast ? u[o.kod].zast[2] - u[o.kod].zast[1] : 0]), s = sucet(z.map((x) => x[1])); return [`pribudlo ${cis(s)} hektárov`, `Priemerne ${cis(s / 3653, 1)} hektára`, ...z.sort((a, b) => b[1] - a[1]).slice(0, 4).map(([n, x]) => `${n} ${cis(x)} ha`)]; },
  'doplatky/rok-s-doplatkami': (m, d) => {
    const a = d.archiv('2026-01'), k = Object.keys(a).filter((x) => x in d.plati), r = k.map((x) => Math.round(100 * (d.plati[x] - a[x][2]))), n = (f) => k.filter((x) => f(a[x][2], d.plati[x])).length;
    return [`Zo ${cis(k.length)} balení`, `• ${cis(r.filter((x) => !x).length)} má doplatok rovnaký`, `pri ${r.filter((x) => x > 0).length} stúpol`, `pri ${r.filter((x) => x < 0).length} klesol`, `${n((x, y) => x > 0 && y === 0)} balení je po novom bez doplatku`, `pri ${n((x, y) => x === 0 && y > 0)} sa naopak`];
  },
  'doplatky/kto-plati-liek': (m, d) => { const v = Object.values(d.plati); return [`${zo100(v.filter((x) => x === 0).length, v.length)} zo 100 balení`]; },
  'doplatky/dve-krabicky': (m, d) => { const p = (100 * d.skupiny.filter((g) => Math.max(...g) - Math.min(...g) >= 1.995).length) / d.skupiny.length; return [`${p >= 45 && p < 50 ? 'Takmer v' : `NESEDÍ ${cis(p, 1)} % `} každej druhej skupine`, `najviac ${cis(d.plati['0267E'] ?? 0, 2)} €, za druhý ${cis(d.plati['8726B'] ?? 0, 2)} €`]; },
};
