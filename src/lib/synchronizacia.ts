// Ako sa údaje synchronizujú: automatické zbery (GitHub Actions v .github/workflows/), ich zdroje a rozvrh.
// Rozvrh sa číta z workflowov pri zostavení webu (vždy aktuálny); popis a zdroje sú tu (pri novom zbere doplniť).
// Posledný beh každého zberu dopĺňa stránka /o-datach/ za behu z /api/zbery (functions/api/zbery.ts).
import fs from 'node:fs';
import path from 'node:path';

export type Zdroj = { n: string; u?: string };
export type Zber = { subor: string; nazov: string; co: string; zdroje: Zdroj[]; kedy: string; poradie: number };

const Z = {
  su: { n: 'Štatistický úrad SR (STATdata, DATAcube)', u: 'https://data.statistics.sk' },
  volby: { n: 'Štatistický úrad SR – volby.statistics.sk', u: 'https://volby.statistics.sk' },
  rpo: { n: 'Register právnických osôb (ŠÚ SR)', u: 'https://rpo.statistics.sk' },
  crz: { n: 'Centrálny register zmlúv', u: 'https://www.crz.gov.sk' },
  ruz: { n: 'Register účtovných závierok', u: 'https://www.registeruz.sk' },
  rozpocet: { n: 'MF SR – Rozpočtový portál', u: 'https://www.rozpocet.sk' },
  upsvar: { n: 'ÚPSVaR – nezamestnanosť podľa obcí', u: 'https://www.upsvr.gov.sk' },
  skoly: { n: 'MŠVVaM SR – školy (CVTI)', u: 'https://www.minedu.sk' },
  nivam: { n: 'NIVAM – Testovanie 9, maturity', u: 'https://dataportal.nucem.sk' },
  mpsvr: { n: 'MPSVR SR – sociálne služby', u: 'https://www.employment.gov.sk' },
  pamiatky: { n: 'Pamiatkový úrad SR / Wikidata', u: 'https://www.pamiatky.sk' },
  eia: { n: 'Enviroportál – EIA/SEA (MŽP SR)', u: 'https://www.enviroportal.sk' },
  osm: { n: 'OpenStreetMap (ODbL)', u: 'https://www.openstreetmap.org' },
  eurostat: { n: 'Eurostat – stupeň urbanizácie (LAU)', u: 'https://ec.europa.eu/eurostat/web/nuts/local-administrative-units' },
  eea: { n: 'Európska environmentálna agentúra (EEA)', u: 'https://www.eea.europa.eu' },
  shmu: { n: 'SHMÚ – ovzdušie, výstrahy, rieky', u: 'https://www.shmu.sk' },
  meteo: { n: 'Open-Meteo (ERA5, Copernicus)', u: 'https://open-meteo.com' },
  zsr: { n: 'ŽSR – cestovný poriadok vlakov (GTFS)', u: 'https://data.slovensko.sk' },
  wiki: { n: 'Wikidata, Wikipédia, Wikimedia Commons', u: 'https://www.wikidata.org' },
  sop: { n: 'ŠOP SR a ŠGÚDŠ – chránené územia, zosuvy, radón', u: 'https://www.sopsr.sk' },
  ba: { n: 'Hlavné mesto Bratislava – data.bratislava.sk', u: 'https://data.bratislava.sk' },
  ke: { n: 'Mesto Košice – opendata.kosice.sk', u: 'https://opendata.kosice.sk' },
  mesta: { n: 'Weby a úradné tabule krajských miest' },
  mhd: { n: 'Dopravné podniky – cestovné poriadky MHD (GTFS)' },
  ppa: { n: 'Pôdohospodárska platobná agentúra – LPIS', u: 'https://www.apa.sk' },
  ssc: { n: 'Slovenská správa ciest – sčítanie dopravy', u: 'https://www.ssc.sk' },
} satisfies Record<string, Zdroj>;

// popis zberov podľa súboru workflowu (poradie = poradie na stránke)
const POPIS: Record<string, { co: string; zdroje: Zdroj[] }> = {
  'zber-dat.yml': { co: 'Bratislava: obyvatelia, doprava a sčítače, odchody MHD, hlasovania poslancov, rajonizácia škôl; rozpočty miest 2027', zdroje: [Z.ba, Z.su, Z.mhd, Z.mesta] },
  'hospodarenie-obce.yml': { co: 'Hospodárenie obcí z účtovných závierok (výnosy, náklady, dlh)', zdroje: [Z.ruz] },
  'volby.yml': { co: 'Komunálne voľby – výsledky, zastupiteľstvá, štatistiky poslancov', zdroje: [Z.volby, Z.mesta] },
  'vystavba.yml': { co: 'Výstavba a bývanie (EIA, dokončené byty), údaje krajských miest', zdroje: [Z.eia, Z.su, Z.mesta] },
  'crz.yml': { co: 'Zmluvy obcí, miest a mestských častí, dodávatelia', zdroje: [Z.crz, Z.rpo] },
  'obce-klima.yml': { co: 'Klíma obcí – teploty, zrážky, sneh za 10 rokov (postupne po obciach)', zdroje: [Z.meteo] },
  'slovensko.yml': { co: 'Celoštátne ukazovatele: obyvatelia, nezamestnanosť, školy, sociálne služby, pamiatky, EIA obcí, hluk', zdroje: [Z.su, Z.upsvar, Z.skoly, Z.mpsvr, Z.pamiatky, Z.eia, Z.ba] },
  'mesta-temy.yml': { co: 'Život v mestách: firmy, školy, ovzdušie, vlaky, mestské časti, MHD Prešov', zdroje: [Z.rpo, Z.skoly, Z.eea, Z.zsr, Z.osm, Z.mhd] },
  'obce-temy.yml': { co: 'Obce: sčítanie, nezamestnanosť, odpad, školy, vlaky, voľby, ovzdušie, príroda, erby a fotky', zdroje: [Z.su, Z.upsvar, Z.volby, Z.zsr, Z.eea, Z.sop, Z.wiki, Z.osm] },
  'katalog.yml': { co: 'Katalógy datasetov miest, mapy, faktúry, bezpečnosť, klíma Bratislavy', zdroje: [Z.ba, Z.ke, Z.osm] },
  'obce-doplnky.yml': { co: 'Výsledky Testovania 9 a plnenie rozpočtov obcí', zdroje: [Z.nivam, Z.rozpocet] },
  'obce-poda.yml': { co: 'Poľnohospodárska pôda a pestované plodiny v obciach', zdroje: [Z.ppa, Z.osm] },
  'cyklo.yml': { co: 'Cyklotrasy, turistické trasy, vybavenosť, chránená príroda', zdroje: [Z.osm, Z.eea, Z.su] },
  'obce-pamiatky-body.yml': { co: 'Pamiatky so súradnicami pre 3D prelety nad obcami', zdroje: [Z.wiki, Z.pamiatky] },
  'obce-urbanizacia.yml': { co: 'Stupeň urbanizácie obcí: mesto, menšie mesto alebo predmestie, vidiecka oblasť', zdroje: [Z.eurostat] },
  'hranice.yml': { co: 'Hranice mestských častí', zdroje: [Z.osm] },
};
// workflowy, ktoré nezbierajú dáta (kontrola, e-maily, štatistiky, Claude)
const SLUZBY = new Set(['kontrola.yml', 'odber.yml', 'statistiky.yml', 'claude.yml']);

export const ZIVE: { n: string; co: string; zdroj: Zdroj; ako: string }[] = [
  { n: 'Výstrahy', co: 'platné meteorologické a hydrologické výstrahy', zdroj: { n: 'SHMÚ cez MeteoAlarm', u: 'https://meteoalarm.org' }, ako: 'pri otvorení stránky, najviac 10 min staré' },
  { n: 'Rieky', co: 'vodný stav Dunaja a Moravy', zdroj: Z.shmu, ako: 'pri otvorení stránky, najviac 10 min staré' },
  { n: 'Ovzdušie', co: 'index kvality ovzdušia zo staníc', zdroj: Z.shmu, ako: 'pri otvorení stránky, najviac 10 min staré' },
  { n: 'Počasie', co: 'aktuálne počasie a predpoveď na 7 dní', zdroj: Z.meteo, ako: 'priamo z prehliadača pri otvorení stránky' },
  { n: 'Uzávierky', co: 'uzávierky, rozkopávky a poruchy v Bratislave', zdroj: Z.ba, ako: 'pri otvorení stránky' },
  { n: 'AI asistent, povely a preklad', co: 'odpovede len z údajov webu, porozumenie vete a prepis reči vo vyhľadávaní, preklad do 4 jazykov', zdroj: { n: 'Cloudflare Workers AI', u: 'https://developers.cloudflare.com/workers-ai/' }, ako: 'na požiadanie' },
];

// ---------- rozvrh z cron (UTC) do slovenčiny, čas v Bratislave ----------
const DNI = ['v nedeľu', 'v pondelok', 'v utorok', 'v stredu', 'vo štvrtok', 'v piatok', 'v sobotu'];
const posun = (() => { const d = new Date(); const h = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bratislava', hour: 'numeric', hourCycle: 'h23' }).format(d)); return (h - d.getUTCHours() + 24) % 24; })();
function cronText(c: string): string {
  const [m, h, dom, mes, dow] = c.trim().split(/\s+/);
  const cas = (hh: number) => `${(hh + posun) % 24}:${m.padStart(2, '0')}`;
  const kazdych = h.match(/^\*\/(\d+)$/);
  if (kazdych) { const n = Number(kazdych[1]); return `každé ${n} ${n < 5 ? 'hodiny' : 'hodín'}`; }
  if (!/^\d+$/.test(h)) return c;
  if (dom !== '*' && /^[\d,]+$/.test(mes)) return `ročne ${mes.split(',').map((x) => `${dom}. ${x}.`).join(' a ')} o ${cas(Number(h))}`;
  if (dom !== '*' && dow === '*') return `mesačne ${dom}. o ${cas(Number(h))}`;
  if (dow !== '*') return `${dow.split(',').map((d) => DNI[Number(d) % 7]).join(' a ')} o ${cas(Number(h))}`;
  return `denne o ${cas(Number(h))}`;
}

let cache: Zber[] | null = null;
export function zbery(): Zber[] {
  if (cache) return cache;
  const dir = path.join(process.cwd(), '.github/workflows');
  let subory: string[] = [];
  try { subory = fs.readdirSync(dir).filter((f) => f.endsWith('.yml')); } catch { /* bez workflowov */ }
  const poradie = Object.keys(POPIS);
  cache = subory.filter((f) => !SLUZBY.has(f)).map((f) => {
    const t = fs.readFileSync(path.join(dir, f), 'utf-8');
    const nazov = t.match(/^name:\s*(.+)$/m)?.[1].trim().replace(/^["']|["']$/g, '') ?? f;
    const crony = [...t.matchAll(/cron:\s*["']([^"']+)["']/g)].map((x) => x[1]);
    const p = POPIS[f];
    return {
      subor: f, nazov, co: p?.co ?? '', zdroje: p?.zdroje ?? [],
      kedy: crony.length ? crony.map(cronText).join(' a ') : 'pri zmene (ručne)',
      poradie: poradie.includes(f) ? poradie.indexOf(f) : 99,
    };
  }).sort((a, b) => a.poradie - b.poradie);
  return cache;
}

/** Všetky inštitúcie, z ktorých web čerpá (bez opakovania). */
export function vsetkyZdroje(): Zdroj[] {
  const m = new Map<string, Zdroj>();
  for (const z of [...zbery().flatMap((x) => x.zdroje), ...ZIVE.map((x) => x.zdroj)]) if (!m.has(z.n)) m.set(z.n, z);
  return [...m.values()];
}
