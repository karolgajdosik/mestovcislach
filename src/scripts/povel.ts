// Povely vlastnými slovami (hlasom alebo písaním): z odpovede jazykového modelu (JSON so zámerom) zostaví overený cieľ.
// Model len rozpozná zámer; miesta, ukazovatele a sekcie sa tu overia oproti údajom webu – neznáme sa zahodia.
// Používa functions/api/povel.ts; čisté funkcie bez prístupu k sieti (dajú sa testovať lokálne).

export type Riadok = (string | number | null)[]; // [kod, n, okres, kraj(index), u, obyv, lat, lon, mesto]
export type Podklady = { kraje: string[]; oblasti: { id: string; n: string; polia: { k: string; n: string }[] }[]; obce: Riadok[] };
export type Zamer = {
  akcia?: string; miesta?: unknown; ukazovatel?: unknown; sekcia?: unknown; rozsah?: unknown; poradie?: unknown; stranka?: unknown; otazka?: unknown;
};
export type Vysledok =
  | { akcia: 'otazka'; rozumel: string; otazka: string }
  | { akcia: string; rozumel: string; url: string; kviz?: string };

export const AKCIE = ['obec', 'porovnaj', 'studio', 'susedia', 'rebricek', 'kviz', 'stranka', 'otazka'] as const;
// výsledky politických strán a kandidátov sa povelom nevyberajú (neutralita – rovnako ako podobnosť v štúdiu)
const STRANY = /^(n23|ep24|p24)/;

// sekcie stránky obce (id kotvy → názov), rovnaké ako rýchle odkazy vo vyhľadávaní
export const SEKCIE: Record<string, string> = {
  obyvatelia: 'obyvatelia', vek: 'vek obyvateľov', vzdelanie: 'vzdelanie', skoly: 'školy', sluzby: 'služby a doprava',
  odpad: 'odpad', volby: 'voľby a starosta', pocasie: 'počasie', podnebie: 'podnebie a ovzdušie', hospodarenie: 'rozpočet a hospodárenie',
  nezamestnanost: 'nezamestnanosť', zmluvy: 'zmluvy', eurofondy: 'eurofondy', pamiatky: 'pamiatky', eia: 'výstavba (EIA)',
  firmy: 'firmy', byvanie: 'bývanie, domy a siete', kataster: 'príroda a kataster', poda: 'polia, lúky a plodiny', 'okres-cisla': 'okres v číslach',
};
// celoštátne stránky, na ktoré sa dá poslať povelom
export const STRANKY: Record<string, [string, string]> = {
  hry: ['/hry/', 'Hry'], mapa: ['/mapa-obci/', 'Mapa obcí'], rebricky: ['/rebricky/', 'Rebríčky obcí'], 'o-datach': ['/o-datach/', 'O dátach'],
  studio: ['/datove-studio/', 'Dátové štúdio'], sutaz: ['/sutaz', 'Súťaž miest'], suboj: ['/suboj', 'Súboj miest'], 'hadaj-obec': ['/hadaj-obec/', 'Uhádni obec'],
  'stav-dat': ['/stav-dat/', 'Stav dát'], uvod: ['/', 'Úvodná stránka'],
};

// celoštátne rebríčky (kľúč ukazovateľa → stránka /rebricky/<slug>, zoznam v src/lib/rebricky.ts)
const REBRICKY: Record<string, string> = { obyv: 'najvacsie-obce', z10: 'rast-obyvatelov', vek: 'priemerny-vek', deti: 'deti', sen: 'seniori', vs: 'vysokoskolaci', nez: 'nezamestnanost', uc: 'ucast-komunalne-volby-2026', tep: 'najteplejsie-obce', zr: 'zrazky', vys: 'nadmorska-vyska', hus: 'hustota', inv: 'investicie-obci', tri: 'triedenie-odpadu' };

export const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
const t = (x: unknown, n = 80) => (typeof x === 'string' ? x.replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, n) : '');

/** Zoznam ukazovateľov pre model (kľúč: názov), bez výsledkov strán. */
export function ukazovateleProModel(p: Podklady): string {
  return p.oblasti.map((o) => `${o.n}: ${o.polia.filter((x) => !STRANY.test(x.k)).map((x) => `${x.k}=${x.n}`).join('; ')}`).join('\n');
}
function ukazovatel(p: Podklady, k: unknown) {
  const kl = t(k, 30);
  if (!kl || STRANY.test(kl)) return null;
  for (const [i, o] of p.oblasti.entries()) { const f = o.polia.find((x) => x.k === kl); if (f) return { k: f.k, n: f.n, obl: i }; }
  return null;
}

type Miesto = { typ: 'obec'; i: number; n: string; okres: string; u: string; kod: string } | { typ: 'okres' | 'kraj'; n: string; i: number };

/** Nájde obec, okres alebo kraj podľa názvu (bez diakritiky, pri zhode viacerých obcí tú najväčšiu). */
export function najdiMiesto(p: Podklady, nazov: string, okresHint = ''): Miesto | null {
  let q = norm(nazov).replace(/^(obec|mesto|mestecko|dedina) /, '');
  if (!q) return null;
  const obec = (i: number): Miesto => { const r = p.obce[i]; return { typ: 'obec', i, n: String(r[1]), okres: String(r[2]), u: String(r[4]), kod: String(r[0]) }; };
  const okresy = [...new Set(p.obce.map((r) => String(r[2])))];
  const mOk = q.match(/^okres(?:u|e)? (.+)$/);
  if (mOk) { const o = okresy.find((x) => norm(x) === mOk[1]) ?? okresy.find((x) => norm(x).startsWith(mOk[1].slice(0, Math.max(4, mOk[1].length - 2)))); if (o) return { typ: 'okres', n: o, i: najvacsia(p, (r) => r[2] === o) }; }
  const mKr = q.match(/^(.+?) kraj$|^kraj (.+)$/);
  if (mKr) { const w = (mKr[1] ?? mKr[2]).slice(0, 5); const k = p.kraje.findIndex((x) => norm(x).startsWith(w)); if (k >= 0) return { typ: 'kraj', n: p.kraje[k], i: najvacsia(p, (r) => r[3] === k) }; }
  const hint = norm(okresHint);
  const vyber = (f: (n: string) => boolean) => {
    let kand = p.obce.map((r, i) => [r, i] as const).filter(([r]) => f(norm(String(r[1]))));
    if (hint && kand.some(([r]) => norm(String(r[2])) === hint)) kand = kand.filter(([r]) => norm(String(r[2])) === hint);
    kand.sort((a, b) => (Number(b[0][5]) || 0) - (Number(a[0][5]) || 0));
    return kand.length ? obec(kand[0][1]) : null;
  };
  // Bratislava a Košice: mestské časti sa berú ako mesto
  return vyber((n) => n === q) ?? vyber((n) => n.replace(/ nad .*| pod .*| pri .*/, '') === q)
    // skloňovaný tvar (Krupine, Pezinku): spoločný začiatok aspoň 4 znaky, rozdiel najviac 3 znaky
    ?? (q.length >= 4 ? vyber((n) => n.length >= 4 && Math.abs(n.length - q.length) <= 3 && n.slice(0, Math.max(4, Math.min(n.length, q.length) - 2)) === q.slice(0, Math.max(4, Math.min(n.length, q.length) - 2))) : null);
}
function najvacsia(p: Podklady, f: (r: Riadok) => boolean) {
  let best = -1, max = -1;
  p.obce.forEach((r, i) => { if (f(r) && (Number(r[5]) || 0) > max) { max = Number(r[5]) || 0; best = i; } });
  return best;
}
const kodMiesta = (m: Miesto, p: Podklady) => (m.typ === 'obec' ? m.kod : `${m.typ}:${m.n}`);
const cesta = (u: string) => u.replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '') || '/';
const nazovMiesta = (m: Miesto) => (m.typ === 'obec' ? m.n : m.typ === 'okres' ? `okres ${m.n}` : m.n);

/** Zámer z modelu → overený cieľ. `kviz` = funkcia, ktorá povie, či má obec kvíz (podľa cesty). */
export function zostav(p: Podklady, z: Zamer, povodny: string, maKviz: (u: string) => boolean): Vysledok {
  const akcia = (AKCIE as readonly string[]).includes(String(z.akcia)) ? String(z.akcia) : 'otazka';
  const zoznam = (Array.isArray(z.miesta) ? z.miesta : typeof z.miesta === 'string' ? [z.miesta] : []).map((x) => t(x)).filter(Boolean).slice(0, 2);
  const miesta = zoznam.map((n) => najdiMiesto(p, n)).filter((m): m is Miesto => !!m);
  const u = ukazovatel(p, z.ukazovatel);
  const sekcia = typeof z.sekcia === 'string' && SEKCIE[z.sekcia] ? z.sekcia : null;
  const ukText = u ? ` · ${u.n.charAt(0).toLowerCase()}${u.n.slice(1)}` : '';
  const otazka = (): Vysledok => ({ akcia: 'otazka', rozumel: `Otázka pre AI asistenta: „${t(z.otazka, 200) || povodny}“`, otazka: t(z.otazka, 300) || povodny });
  // niektoré miesto sa nenašlo → radšej asistent, nie zlá stránka
  if (zoznam.length && miesta.length < zoznam.length && akcia !== 'otazka' && akcia !== 'stranka') return otazka();
  const studio = (q: Record<string, string>) => `/datove-studio/?${new URLSearchParams(q)}`;
  const [A, B] = miesta;

  switch (akcia) {
    case 'obec': {
      if (!A) return otazka();
      if (A.typ !== 'obec') return { akcia: 'studio', rozumel: `Dátové štúdio: ${nazovMiesta(A)}`, url: studio({ o: kodMiesta(A, p) }) };
      const krajske = cesta(A.u).split('/').filter(Boolean).length === 1;
      if (sekcia && !krajske) return { akcia, rozumel: `Stránka obce ${A.n} (okres ${A.okres}) · ${SEKCIE[sekcia]}`, url: `${cesta(A.u)}#${sekcia}` };
      if (u) return { akcia: 'studio', rozumel: `Dátové štúdio: ${A.n}${ukText}`, url: studio({ o: A.kod, u: u.k, obl: String(u.obl) }) };
      return { akcia, rozumel: `Stránka ${krajske ? 'mesta' : 'obce'} ${A.n}${krajske ? '' : ` (okres ${A.okres})`}`, url: cesta(A.u) };
    }
    case 'porovnaj': {
      if (!A || !B) return A ? { akcia: 'studio', rozumel: `Dátové štúdio: ${nazovMiesta(A)}${ukText}`, url: studio({ o: kodMiesta(A, p), ...(u ? { u: u.k, obl: String(u.obl) } : {}) }) } : otazka();
      if ((A.typ === 'obec') !== (B.typ === 'obec') || (A.typ !== 'obec' && A.typ !== B.typ)) return otazka();
      return { akcia, rozumel: `Porovnanie: ${nazovMiesta(A)} a ${nazovMiesta(B)}${ukText}`, url: studio({ o: kodMiesta(A, p), s: kodMiesta(B, p), ...(u ? { u: u.k, obl: String(u.obl) } : {}) }) };
    }
    case 'studio':
      if (!A) return { akcia: 'stranka', rozumel: 'Dátové štúdio', url: '/datove-studio/' };
      return { akcia, rozumel: `3D model: ${nazovMiesta(A)}${ukText}`, url: studio({ o: kodMiesta(A, p), ...(u ? { u: u.k, obl: String(u.obl) } : {}) }) };
    case 'susedia':
      if (!A || A.typ !== 'obec') return A ? { akcia: 'studio', rozumel: `Dátové štúdio: ${nazovMiesta(A)}`, url: studio({ o: kodMiesta(A, p) }) } : otazka();
      return { akcia, rozumel: `Susedia na mape: ${A.n} a okolité obce${ukText}`, url: studio({ o: A.kod, v: 'susedia', ...(u ? { u: u.k, obl: String(u.obl) } : {}) }) };
    case 'rebricek': {
      if (!u) return otazka();
      const smer = z.poradie === 'najmenej' ? 'najmenej' : 'najviac';
      const q: Record<string, string> = { v: 'rebricek', u: u.k, obl: String(u.obl) };
      if (smer === 'najmenej') q.z = 'vzostupne';
      let kde = 'na Slovensku';
      if (A) {
        const o = p.obce[A.i];
        q.o = String(o[0]);
        if (A.typ === 'kraj' || z.rozsah === 'kraj') { q.r = 'kraj'; kde = `v kraji (${p.kraje[Number(o[3])]})`; }
        else kde = `v okrese ${o[2]}`;
      } else return REBRICKY[u.k]
        ? { akcia, rozumel: `Rebríček obcí Slovenska${ukText}`, url: `/rebricky/${REBRICKY[u.k]}` }
        : { akcia, rozumel: 'Rebríčky obcí Slovenska (pre tento ukazovateľ celoštátny rebríček nemáme – vyberte okres)', url: '/rebricky/' };
      return { akcia, rozumel: `Rebríček obcí ${kde}${ukText} · ${smer === 'najmenej' ? 'od najnižšej hodnoty' : 'od najvyššej hodnoty'}`, url: studio(q) };
    }
    case 'kviz': {
      if (!A || A.typ !== 'obec') return { akcia: 'stranka', rozumel: 'Hry – kvízy, Súťaž a Súboj miest', url: '/hry/' };
      const c = cesta(A.u);
      if (maKviz(c)) return { akcia, rozumel: `Kvíz: ${A.n}`, url: `${c}/kviz` };
      return { akcia: 'stranka', rozumel: `Hry (${A.n} zatiaľ nemá vlastný kvíz)`, url: '/hry/' };
    }
    case 'stranka': {
      const s = STRANKY[t(z.stranka, 20)];
      return s ? { akcia, rozumel: `Stránka ${s[1]}`, url: s[0] } : otazka();
    }
    default:
      return otazka();
  }
}

export const SYSTEM = (ukazovatele: string, tu: string) => `Si rozpoznávač povelov webu mestovcislach.sk (otvorené dáta o 2 890 slovenských obciach a mestách).
Používateľ napíše alebo povie vetu po slovensky. Urč, čo chce urobiť, a odpovedz LEN jedným JSON objektom bez ďalšieho textu:
{"akcia": "...", "miesta": ["..."], "ukazovatel": "kľúč alebo null", "sekcia": "id alebo null", "rozsah": "okres|kraj|null", "poradie": "najviac|najmenej|null", "stranka": "id alebo null", "otazka": "text alebo null"}

AKCIE:
- obec: otvoriť stránku obce či mesta (aj konkrétnu sekciu, napr. školy v Senci, odpad v Pezinku).
- porovnaj: porovnať dve miesta (2 položky v "miesta"), voliteľne podľa ukazovateľa.
- studio: ukázať miesto ako 3D model v Dátovom štúdiu („ako sa žije v…“, „ukáž v 3D“, „model“).
- susedia: obec a jej susedné obce na mape.
- rebricek: rebríček obcí podľa ukazovateľa („najteplejšie“, „najväčšie“, „kde je najviac…“); "miesta" = okres („okres Galanta“) alebo kraj („Nitriansky kraj“), pre celé Slovensko prázdne; "poradie" najviac/najmenej.
- kviz: kvíz o obci alebo hry.
- stranka: všeobecná stránka webu; "stranka" je jedno z: hry, mapa, rebricky, o-datach, studio, sutaz, suboj, hadaj-obec, stav-dat, uvod.
- otazka: všetko ostatné – otázka na konkrétny údaj, vysvetlenie, počasie dnes, „koľko…“, „prečo…“. Do "otazka" daj otázku celou vetou.

PRAVIDLÁ:
- Názvy miest vždy v 1. páde a so slovenskou diakritikou (v Krupine → Krupina, Pezinku → Pezinok, Ružomberku → Ružomberok). Okres píš „okres Názov“, kraj „Názov kraj“.
- "ukazovatel" len kľúč zo zoznamu nižšie, inak null. Výsledky politických strán nevyberaj nikdy.
- "sekcia" len jedno z: ${Object.keys(SEKCIE).join(', ')}.
- ${tu ? `„Tu“, „naša obec“, „moja obec“, „u nás“ znamená: ${tu}.` : 'Ak nie je jasné, o ktoré miesto ide, použi akciu otazka.'}
- Pri nejasnosti použi akciu otazka.

PRÍKLADY:
„porovnaj Senec a Pezinok škôlky“ → {"akcia":"porovnaj","miesta":["Senec","Pezinok"],"ukazovatel":"ms"}
„ukáž mi ako sa žije v Krupine“ → {"akcia":"studio","miesta":["Krupina"]}
„kde v okrese Galanta je najmenej nezamestnaných“ → {"akcia":"rebricek","miesta":["okres Galanta"],"ukazovatel":"nez","poradie":"najmenej"}
„aké sú školy v Šali“ → {"akcia":"obec","miesta":["Šaľa"],"sekcia":"skoly"}
„chcem si zahrať kvíz o Trnave“ → {"akcia":"kviz","miesta":["Trnava"]}
„najteplejšie obce na Slovensku“ → {"akcia":"rebricek","miesta":[],"ukazovatel":"tep","poradie":"najviac"}
„koľko obyvateľov má Martin“ → {"akcia":"otazka","otazka":"Koľko obyvateľov má Martin?"}

UKAZOVATELE (kľúč=názov):
${ukazovatele}`;

/** Prvý JSON objekt v odpovedi modelu. */
export function citajJson(text: string): Zamer | null {
  const s = text.replace(/<think>[\s\S]*?<\/think>/g, '').replace(/```(?:json)?/g, '');
  const a = s.indexOf('{'), b = s.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  try { const o = JSON.parse(s.slice(a, b + 1)); return o && typeof o === 'object' ? o : null; } catch { return null; }
}
