// Čísla pre panorámu mesta (ScenaMesta.astro): štyri témy, každá rad hodnôt pre domy a jedna veta s hlavným číslom.
import fs from 'node:fs';
import path from 'node:path';
import type { TemaUlice } from '../scripts/scena-mesto';
import { kratkeMeno } from './poslanci';
import { obdobia } from './zastupitelstvo';

const citaj = (...c: string[]) => { const p = path.join(process.cwd(), ...c); return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf-8')) : null; };
const f = (n: number, d = 0) => n.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });
const MES = ['januári', 'februári', 'marci', 'apríli', 'máji', 'júni', 'júli', 'auguste', 'septembri', 'októbri', 'novembri', 'decembri'];
export type TemaMesta = { id: string; n: string; farba: string; velke: string; veta: string; popis: string; ulica: TemaUlice };

export function temyPanoramy(slug: string, nazov: string, okresy: string[]): TemaMesta[] {
  const d = citaj('data', 'mesta', `${slug}.json`) ?? {}, por: any[] = citaj('data', 'mesta', 'porovnanie.json')?.mesta ?? [], out: TemaMesta[] = [];
  // ľudia: každý tretí rok po posledný
  const roky: Record<string, number> = d.obyvatelia?.roky ?? {}, r = Object.keys(roky).sort(), posl = Number(r.at(-1));
  if (r.length > 10) {
    const v = roky[posl], z10 = roky[posl - 10] ? 100 * (v / roky[posl - 10] - 1) : null, rad = r.filter((x) => Number(x) >= 1995 && (posl - Number(x)) % 3 === 0).slice(-11);
    // dokedy dozadu sa počet mení jedným smerom (veta „od roku … rastie“)
    let od = posl; const hore = roky[posl] > roky[posl - 1]; while (roky[od - 1] != null && roky[od - 1] !== roky[od] && roky[od] > roky[od - 1] === hore) od--;
    const obrat = z10 != null && posl - od >= 2 && hore !== z10 > 0 ? `, no od roku ${od} počet opäť ${hore ? 'rastie' : 'klesá'}` : '';
    out.push({ id: 'ludia', n: 'Ľudia', farba: '#ff8a5c', velke: f(v), veta: `obyvateľov k 31. 12. ${posl}.${z10 != null ? ` Za desať rokov o ${f(Math.abs(z10), 1)} % ${z10 < 0 ? 'menej' : 'viac'}${obrat}.` : ''}`, popis: `Každý dom je jeden rok od ${rad[0]} do ${posl}, výška je počet obyvateľov.`,
      ulica: { c: '#ff8a5c', d: rad.map((x) => [x, roky[x], f(roky[x])]), ja: rad.length - 1, zn: rad.map((_, i) => i).filter((i) => (rad.length - 1 - i) % 2 === 0) } });
  }
  const byty: Record<string, any> = d.byty ?? {}, b = Object.keys(byty).filter((x) => byty[x]?.DOKONC_BYT != null).sort().slice(-11), ja = por.find((p) => p.slug === slug) ?? {};
  if (b.length > 3) {
    const y = b.at(-1)!;
    out.push({ id: 'byvanie', n: 'Bývanie', farba: '#6fd3ff', velke: f(byty[y].DOKONC_BYT), veta: `dokončených bytov v ${okresy.length > 1 ? 'okresoch mesta' : `okrese ${okresy[0] ?? nazov}`} za rok ${y}.${ja.byty_10r ? ` Priemer za desať rokov je ${f(ja.byty_10r)} ročne.` : ''}`, popis: `Každý dom je jeden rok, výška je počet dokončených bytov.${y >= '2025' ? ' Rok 2025 je z nového registra a nemusí byť porovnateľný.' : ''}`,
      ulica: { c: '#6fd3ff', d: b.map((x) => [x, byty[x].DOKONC_BYT, `${f(byty[x].DOKONC_BYT)} bytov`]), ja: b.length - 1, zn: b.map((_, i) => i).filter((i) => (b.length - 1 - i) % 2 === 0) } });
  }
  const kr = Object.keys(d.komunalne ?? {}).sort().at(-1), k = kr ? d.komunalne[kr] : null, kand: any[] = (k?.primator ?? []).slice().sort((a: any, c: any) => c.podiel - a.podiel).slice(0, 8), vit = obdobia(slug).find((o) => o.rok === kr)?.primator;
  if (kand.length > 1 && vit?.podiel != null) {
    const i = Math.max(0, kand.findIndex((x) => x.zvoleny));
    out.push({ id: 'volby', n: 'Voľby', farba: '#ffd166', velke: `${f(kand[i].podiel, 1)} %`, veta: `hlasov a víťazstvo vo voľbe primátora ${kr}: ${kratkeMeno(kand[i].meno)}.${k.ucast?.ucast_pct != null ? ` Voliť prišlo ${f(k.ucast.ucast_pct, 1)} % voličov.` : ''}`, popis: 'Každý dom je jeden kandidát, výška je podiel hlasov.',
      ulica: { c: '#ffd166', d: kand.map((x) => [kratkeMeno(x.meno), x.podiel, `${f(x.podiel, 1)} %`]), ja: i, zn: kand.map((_, j) => j) } });
  }
  const nez = por.filter((p) => p.pdu != null).sort((a, c) => a.pdu - c.pdu), m = Object.keys(d.praca?.mesacne ?? {}).sort().at(-1), sr = m ? d.praca.mesacne[m]['Slovenská republika']?.pdu : null;
  if (nez.length > 3 && ja.pdu != null) {
    const [y, mm] = (m ?? '').split('-');
    out.push({ id: 'praca', n: 'Práca', farba: '#5fe3a1', velke: `${f(ja.pdu, 2)} %`, veta: `nezamestnanosť v meste ${nazov}${mm ? ` v ${MES[Number(mm) - 1]} ${y}` : ''}.${sr != null ? ` Na Slovensku je to ${f(sr, 2)} %.` : ''}`, popis: 'Každý dom je jedno krajské mesto, výška je miera nezamestnanosti.',
      ulica: { c: '#5fe3a1', d: nez.map((p) => [p.nazov, p.pdu, `${f(p.pdu, 2)} %`]), ja: nez.findIndex((p) => p.slug === slug), zn: nez.map((_, i) => i) } });
  }
  return out;
}
