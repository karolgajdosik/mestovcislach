// Spoločná hra pre všetky kvízy (src/components/KvizHra.astro): Slovensko, krajské mesto, obec aj Súťaž miest.
// Každá správna odpoveď rozsvieti na nočnej mape ďalší diel obcí. Svetlá vidno len po odpovedi a vo výsledku, počas otázky je mapa tmavá. Odpovede ostávajú v prehliadači, do počítadla
// (functions/api/kviz.ts) ide len to, že sa kvíz začal a dohral.
import { zapocitaj } from './kviz-pocitadlo';
import { karta } from './kviz-karta';
import { NocnaMapa, vzdialenost, zMasky } from './kviz-mapa';
import type { Bod, Graf, Otazka } from '../lib/kviz-typy';

type Otz = Otazka & { ciel?: number };
export type Haky = { odpoved?: (poradie: number, text: string, dobre: boolean) => void; koniec?: (body: number) => void; /** vlastná úvodná mapa (výber mesta) */ uvod?: (m: NocnaMapa) => void; /** čo spraví tlačidlo po odpovedi (Súboj miest) */ dalej?: () => void; dalejText?: string; bezPocitadla?: boolean };
const hx = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const spoj = (t: string) => t.replace(/(\d) (?=%|€|km|kg|m²|m\b)/g, '$1\u00a0');
const tis = (n: number) => n.toLocaleString('sk-SK');
const cislo = (v: number, d = 1) => v.toLocaleString('sk-SK', { maximumFractionDigits: d, minimumFractionDigits: v % 1 && d ? Math.min(1, d) : 0 }).replace('-', '−');
/** hodnoty jedného grafu majú rovnaký počet desatinných miest */
const hodnota = (g: Extract<Graf, { typ: 'stlpce' }>) => { const d = g.polozky.some((p) => p.v % 1) ? g.des ?? 1 : 0; return (v: number) => `${v.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−')}${g.jednotka ?? ''}`; };
const miesaj = <T,>(a: T[]) => { const b = a.slice(); for (let k = b.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [b[k], b[j]] = [b[j], b[k]]; } return b; };
const pokoj = matchMedia('(prefers-reduced-motion: reduce)').matches;
const NA_MAPE = 'Na mape', TOL_KM = 25;
const obcePad = (n: number) => (n === 1 ? 'obec' : n > 1 && n < 5 ? 'obce' : 'obcí');

/** mesiace v tvaroch „január“ a „1. februára“ */
const MES = ['január', 'február', 'marec', 'apríl', 'máj', 'jún', 'júl', 'august', 'september', 'október', 'november', 'december'];
const MES_2 = ['januára', 'februára', 'marca', 'apríla', 'mája', 'júna', 'júla', 'augusta', 'septembra', 'októbra', 'novembra', 'decembra'];
const poradieM = (m: string) => Number(m.slice(5)) - 1;

export class Hra {
  el: HTMLElement; mapa: NocnaMapa | null = null; otazky: Otz[] = []; dobre: boolean[] = []; haky: Haky = {};
  private zasob: Otz[]; private kluc: string; private nazov: string; private stred: number; private naMape: boolean; private KOLO: number;
  private i = 0; private hier = 0; private cakam = false; private odp: string[] = []; private tema = ''; private posl: [Otz, string, boolean] | null = null; private vyzva: [number, number] | null = null;
  private $ = (s: string) => this.el.querySelector<HTMLElement>(s)!;

  constructor(el: HTMLElement) {
    this.el = el;
    const d = JSON.parse(el.dataset.kviz!);
    this.zasob = d.otazky; this.kluc = d.kluc; this.nazov = d.nazov; this.stred = d.stred ?? -1; this.naMape = !!d.naMape; this.KOLO = d.kolo ?? 10;
    if (d.mesiace) { this.vsetky = d.otazky; this.mesiace = d.mesiace; this.nastavMesiac(this.dnesny()); }
    NocnaMapa.vytvor(this.$('.kz-mapa')).then((m) => {
      this.mapa = m; m.ram = () => this.volne(); el.dataset.mapa = '1';
      if (el.dataset.stav === 'uvod') this.uvodnaMapa(); else this.obnovMapu();
    }).catch(() => { el.dataset.mapa = '0'; });
    el.addEventListener('click', (e) => {
      const b = (e.target as Element).closest<HTMLElement>('[data-kz]'); if (!b) return;
      const a = b.dataset.kz!;
      if (a === 'start') { this.tema = b.dataset.tema ?? ''; this.novaHra(); }
      else if (a === 'dalej') this.dalej();
      else if (a === 'znova') this.novaHra();
      else if (a === 'temy') this.naUvod();
      else if (a === 'mesiac') this.nastavMesiac(this.mesiac === this.dnesny() ? this.minuly() : this.dnesny());
      else if (a === 'zdielat') this.zdielaj();
      else if (a === 'obrazok') this.stiahni();
      else if (a === 'facebook') this.facebook();
      else if (a === 'instagram') this.instagram();
      else if (a === 'neviem') this.odpovedzMapa(null);
      else if (a === 'odhad') this.odpovedzOdhad();
    });
    document.addEventListener('keydown', (e) => {
      if (el.dataset.stav !== 'hra' || !this.cakam || e.ctrlKey || e.metaKey || e.altKey || (e.target as Element)?.closest?.('input:not([type=range]), textarea, select')) return;
      const k = '1234'.indexOf(e.key); const o = this.otazky[this.i];
      if ((o.typ ?? 'abc') === 'abc' && k >= 0 && k < o.moznosti.length) { e.preventDefault(); this.odpovedz(k); }
    });
    this.rekord(); this.nacitajVyzvu();
  }

  // ---------- mesiac (src/lib/kviz-mesiac.ts): stránka má otázky minulého, tohto aj budúceho mesiaca ----------
  private vsetky: Otz[] = []; private mesiace: Record<string, string[]> | null = null;
  /** mesiac, ktorého otázky sa hrajú, napríklad „2027-02“; prázdne pri kvízoch bez obmeny */
  mesiac = '';
  private dnesny() { const t = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Bratislava', year: 'numeric', month: '2-digit' }).format(new Date()), k = Object.keys(this.mesiace!).sort(); return k.filter((m) => m <= t).pop() ?? k[0]; }
  private minuly() { return Object.keys(this.mesiace!).sort().filter((m) => m < this.dnesny()).pop() ?? ''; }
  private nastavMesiac(m: string) {
    this.mesiac = m; const ids = new Set(this.mesiace![m]), dnes = this.dnesny(), min = this.minuly(), stary = m !== dnes;
    this.zasob = this.vsetky.filter((q) => ids.has(q.id));
    const p = this.el.querySelector<HTMLElement>('.kz-mesiac'), b = this.el.querySelector<HTMLElement>('[data-kz="mesiac"]');
    if (p) { p.hidden = false; p.textContent = stary ? `Hráte otázky za ${MES[poradieM(m)]}.` : `Otázky na ${MES[poradieM(m)]}, nové pribudnú 1. ${MES_2[(poradieM(m) + 1) % 12]}.`; }
    if (b) { b.hidden = !min; b.textContent = stary ? `Späť na ${MES[poradieM(dnes)]}` : min ? `Zahrať ${MES[poradieM(min)]}` : ''; }
    // téma, na ktorú je tento mesiac málo otázok, sa neponúka
    this.el.querySelectorAll<HTMLElement>('[data-tema]').forEach((t) => { t.hidden = t.dataset.tema !== NA_MAPE && this.zasob.filter((q) => q.tema === t.dataset.tema).length < 4; });
  }

  // ---------- mapa ----------
  private volne() {
    const m = this.$('.kz-mapa'), w = m.clientWidth, h = m.clientHeight, a = m.getBoundingClientRect(), p = this.$('.kz-panel').getBoundingClientRect();
    if (p.top >= a.bottom - 2) return { x: 8, y: 10, w: w - 16, h: h - 18 }; // mobil: mapa je nad otázkou
    if (this.el.dataset.typ === 'mapa' && !this.el.dataset.odpoved) { const y = p.bottom - a.top - 50; return { x: 36, y, w: w - 72, h: Math.max(180, h - y - 24) }; }
    const x = p.right - a.left + 64; return { x, y: 64, w: Math.max(220, w - x - 34), h: h - 110 };
  }
  private uvodnaMapa() { const m = this.mapa!; m.nastav(() => true); m.zvyrazni(); m.body(); if (this.haky.uvod) { m.cele(0); this.haky.uvod(m); } else if (this.stred >= 0) { const p = m.poloha(this.stred); this.blizko(p, 0); m.body([{ n: this.nazov, i: this.stred }], () => 'ine'); } else m.cele(0); }
  private blizko(p: [number, number], ms = 1300) { this.mapa!.zaber([[p[0] - 0.55, p[1] - 0.36], [p[0] + 0.55, p[1] + 0.36]], ms, 1); }
  private obnovMapu() { const m = this.mapa!; m.nastav(() => false); const cakaNaMapu = this.el.dataset.stav === 'hra' && !this.cakam && this.posl; for (const d of cakaNaMapu ? this.dobre.slice(0, -1) : this.dobre) if (d) this.svetla(this.zaciatok(), false); if (cakaNaMapu) this.ukazNaMape(...cakaNaMapu); else if (this.el.dataset.stav === 'hra') this.zaberOtazky(); else { if (this.dobre.every(Boolean)) m.nastav(() => true); else m.rozsvietVsetky(0); m.cele(0); this.nadpis(); if (this.el.dataset.stav === 'koniec') { this.obr = {}; this.ukazKartu(); } } }
  /** kde sa rozsvecuje: v kvíze obce okolo nej, inak po celej mape (kruh okolo náhodného mesta vyzeral, akoby sa týkal otázky) */
  private zaciatok(): [number, number] | null { return this.stred >= 0 ? this.mapa!.poloha(this.stred) : null; }
  private zaberOtazky() {
    const m = this.mapa; if (!m) return; const o = this.otazky[this.i];
    m.tuk = null; m.kurzor(null); m.oblukom(null); m.zvyrazni(); m.body(); m.zhasni();
    if (o.typ === 'mapa' && this.cakam) { m.cele(900); m.tuk = (p) => this.odpovedzMapa(p); return; }
    if (this.stred >= 0) { this.blizko(m.poloha(this.stred), 900); m.body([{ n: this.nazov, i: this.stred }], () => 'ine'); } else m.cele(900);
  }
  /** po odpovedi: stĺpy pri miestach, rozsvietené skupiny obcí alebo aspoň ďalší diel svetiel */
  private ukazNaMape(o: Otz, tip: string, dobre: boolean) {
    this.posl = [o, tip, dobre];
    const m = this.mapa; if (!m) return;
    const spr = o.moznosti[o.spravna];
    let body = o.body ?? null;
    if (!body && o.graf?.typ === 'stlpce') { // graf krajských miest sa dá ukázať aj na mape
      const podla = new Map([...m.obce.mesta].map(([i, [n]]) => [n, i])), p = o.graf.polozky, max = Math.max(...p.map((x) => x.v)), g = o.graf;
      if (p.length >= 5 && max > 0 && p.every((x) => podla.has(x.n))) body = p.map((x) => ({ n: x.n, i: podla.get(x.n)!, v: Math.max(0, x.v) / max, t: hodnota(g)(x.v) }));
    }
    this.$('.kz-graf').classList.toggle('na-mape', !!body?.length && !o.body); // čísla sú na mape, zoznam ostáva pre čítačky
    const a = zMasky(o.svetla), b = zMasky(o.svetla2);
    let od = this.zaciatok();
    if (body?.length) {
      const vlastne = (x: Bod) => (x.n === spr ? 'dobre' : x.n === tip ? 'zle' : o.body && o.moznosti.length && !o.moznosti.includes(x.n) && x === body![0] ? 'dobre' : 'ine') as 'dobre' | 'zle' | 'ine';
      m.body(body, vlastne); { const s = body.find((x) => vlastne(x) === 'dobre'); if (s) od = m.poloha(s.i); }
      const pts = body.map((x) => m.poloha(x.i)), sir = Math.max(...pts.map((p) => p[0])) - Math.min(...pts.map((p) => p[0]));
      if (pts.length > 1 && sir > 2.6) m.cele(1200); else m.zaber(pts.flatMap(([x, y]) => [[x - 0.45, y - 0.3], [x + 0.45, y + 0.45]] as [number, number][]), 1200, 1.2);
    }
    this.$('.kz-legenda').innerHTML = a.length && o.legenda ? `<span class="a">${hx(o.legenda[0])}</span>${o.legenda[1] ? `<span class="b">${hx(o.legenda[1])}</span>` : ''}` : '';
    if (a.length) { m.body(); m.zvyrazni(a, b); m.cele(1000); if (dobre) this.svetla(od, false); } else if (dobre) this.svetla(od);
  }
  private svetla(od: [number, number] | null, ukaz = true) {
    const m = this.mapa; if (!m) return; const n = m.rozsviet(Math.ceil(m.obce.n / this.otazky.length), od, ukaz); if (!ukaz) return;
    if (this.stred >= 0) m.rozsvietVsetky(0); // v kvíze obce rastie jeden kruh okolo nej, nie samostatné prstence
    if (n && this.otazky.length > 1) this.$('.kz-legenda').innerHTML = `<span class="a">Za správnu odpoveď ste rozsvietili ${tis(n)} ${obcePad(n)}</span>`;
  }

  // ---------- priebeh ----------
  naUvod() { this.el.dataset.stav = 'uvod'; this.$('.kz-pod').hidden = true; this.rekord(); if (this.mapa) this.uvodnaMapa(); this.el.scrollIntoView({ block: 'start', behavior: pokoj ? 'auto' : 'smooth' }); }
  private kM() { return `kviz-videne-${this.kluc}`; }
  private rekord() { try { const n = Number(localStorage.getItem(`kviz-rekord-${this.kluc}`)); const e = this.el.querySelector<HTMLElement>('.kz-rekord'); if (e) { e.hidden = !n; e.textContent = `Váš najlepší výsledok: ${n} z ${Math.min(this.KOLO, this.zasob.length)}`; } } catch { /* bez úložiska */ } }
  private vyber(): Otz[] {
    let v: Set<string>; try { v = new Set(JSON.parse(localStorage.getItem(this.kM()) || '[]')); } catch { v = new Set(); }
    const zdr = this.zasob.filter((q) => !this.tema || q.tema === this.tema), out: Otz[] = [], temy = new Map<string, number>();
    const pocetMapa = !this.naMape ? 0 : this.tema === NA_MAPE ? this.KOLO : this.tema ? 0 : 2, kolko = Math.min(this.KOLO, this.tema === NA_MAPE ? this.KOLO : zdr.length + pocetMapa);
    if (zdr.length && zdr.filter((q) => !v.has(q.id)).length < kolko - pocetMapa) for (const q of zdr) v.delete(q.id);
    const kand = [...miesaj(zdr.filter((q) => !v.has(q.id))), ...miesaj(zdr.filter((q) => v.has(q.id)))];
    for (const lim of [this.naMape ? 2 : 3, 99]) for (const q of kand) { if (out.length >= kolko - pocetMapa) break; if (out.includes(q) || (!this.tema && (temy.get(q.tema) ?? 0) >= lim)) continue; out.push(q); temy.set(q.tema, (temy.get(q.tema) ?? 0) + 1); }
    out.forEach((q) => v.add(q.id)); try { localStorage.setItem(this.kM(), JSON.stringify([...v])); } catch { /* bez úložiska */ }
    const r = miesaj(out).map((q) => { const por = miesaj(q.moznosti.map((_, k) => k)); return { ...q, moznosti: por.map((k) => q.moznosti[k]), spravna: por.indexOf(q.spravna) }; });
    if (pocetMapa && this.mapa) {
      const o = this.mapa.obce, m = miesaj([...o.mesta.keys()].sort((a, b) => o.ob[b] - o.ob[a]).slice(0, this.tema ? 141 : 60)).slice(0, pocetMapa);
      m.forEach((i, k) => { const [n, okres] = o.mesta.get(i)!; const q: Otz = { id: `mapa-${i}`, tema: NA_MAPE, typ: 'mapa', q: `Kde leží ${n}?`, moznosti: [n], spravna: 0, ciel: i, vysvetlenie: `${n}, okres ${okres}, ${tis(o.ob[i])} obyvateľov.`, zdroj: 'poloha © prispievatelia OpenStreetMap' }; if (this.tema) r.push(q); else r.splice(k ? 7 : 3, 0, q); });
    }
    return r;
  }
  novaHra() { const o = this.vyber(); if (!o.length) return; if (this.el.dataset.stav === 'koniec') this.hier++; this.spusti(o); }
  /** spustí hru s hotovým zoznamom otázok; `hotove` sú skoršie odpovede (Súťaž miest po obnovení stránky) */
  spusti(o: Otz[], hotove: boolean[] = [], odp: string[] = []) {
    this.otazky = o; this.dobre = hotove.slice(); this.odp = odp.slice(); this.i = hotove.length;
    this.obr = {}; delete this.el.dataset.obrazok; this.odkaz('');
    this.el.dataset.stav = 'hra'; this.$('.kz-pod').hidden = true;
    this.$('.kz-lampy').innerHTML = o.map(() => '<i></i>').join('');
    if (this.mapa) { this.mapa.nastav(() => false); for (const d of this.dobre) if (d) this.svetla(this.zaciatok(), false); }
    if (this.i >= o.length) this.koniec(true); else this.ukaz();
  }
  private lampy() { [...this.$('.kz-lampy').children].forEach((l, k) => { l.className = k < this.dobre.length ? (this.dobre[k] ? 'ok' : 'zle') : k === this.i ? 'teraz' : ''; }); }
  private ukaz() {
    const o = this.otazky[this.i], typ = o.typ ?? 'abc', M = this.$('.kz-moznosti');
    this.cakam = true; this.el.dataset.typ = typ; delete this.el.dataset.odpoved;
    this.$('.kz-poradie').textContent = `${this.i + 1} z ${this.otazky.length}`; this.lampy(); this.$('.kz-legenda').textContent = '';
    this.$('.kz-tema').textContent = o.tema; this.$('.kz-q').textContent = o.q.replace(/(\d) (?=\d{3})/g, '$1\u00a0');
    this.$('.kz-odp').hidden = true; this.$('.kz-graf').hidden = true; this.$('.kz-graf').classList.remove('ukaz');
    if (typ === 'abc') {
      M.innerHTML = o.moznosti.map((t) => `<button type="button" class="kz-m"><span>${hx(t)}</span></button>`).join('');
      M.querySelectorAll('button').forEach((b, k) => b.addEventListener('click', () => this.odpovedz(k)));
    } else if (typ === 'odhad') {
      const z = o.odhad!, s = Math.round((z.min + z.max) / 2);
      M.innerHTML = `<div class="kz-odhad"><output>${s}<small>${z.j === '%' ? ' %' : ` ${hx(z.j)}`}</small></output><div class="kz-pas"><input type="range" min="${z.min}" max="${z.max}" value="${s}" aria-label="Váš odhad (${hx(z.j)})"><i hidden></i></div><p>Za správny berieme odhad s odchýlkou najviac ${z.tol}.</p><button type="button" class="kz-hlavne" data-kz="odhad">Potvrdiť odhad</button></div>`;
      const inp = M.querySelector('input')!, out = M.querySelector('output')!, kr = () => { out.firstChild!.textContent = inp.value; inp.style.setProperty('--q', `${(100 * (Number(inp.value) - z.min)) / (z.max - z.min)}%`); };
      inp.addEventListener('input', kr); kr();
    } else {
      M.innerHTML = `<p class="kz-navod">Ťuknite do mapy. Za správne berieme miesto do ${TOL_KM} km.</p><button type="button" class="kz-vedl" data-kz="neviem">Neviem, ukázať</button>`;
      const box = this.$('.kz-mapa'); box.tabIndex = 0; let p: [number, number] = [19.5, 48.7];
      box.onkeydown = (e) => { const d = { ArrowLeft: [-0.06, 0], ArrowRight: [0.06, 0], ArrowUp: [0, 0.04], ArrowDown: [0, -0.04] }[e.key]; if (!this.cakam) return; if (d) { e.preventDefault(); p = [Math.min(22.6, Math.max(16.8, p[0] + d[0])), Math.min(49.65, Math.max(47.7, p[1] + d[1]))]; this.mapa?.kurzor(p); } else if (e.key === 'Enter') { e.preventDefault(); this.odpovedzMapa(p); } };
    }
    const T = this.$('.kz-otazka'); if (!pokoj) { T.classList.remove('vstup'); void T.offsetWidth; T.classList.add('vstup'); }
    this.zaberOtazky();
    if (this.i || this.hier) this.$('.kz-q').focus({ preventScroll: true });
    this.doObrazu();
  }
  /** spodný okraj prilepenej hlavičky */
  private hlavicka() { const h = document.querySelector('header'); return h && /sticky|fixed/.test(getComputedStyle(h).position) ? Math.max(0, h.getBoundingClientRect().bottom) + 8 : 8; }
  private doObrazu() { const r = this.el.getBoundingClientRect(), hl = this.hlavicka(); if (r.top < hl - 2 || r.top > innerHeight * 0.35 || (this.el.dataset.stav === 'koniec' && r.bottom > innerHeight)) window.scrollBy({ top: r.top - hl, behavior: pokoj ? 'auto' : 'smooth' }); }
  private vyhodnot(dobre: boolean, tip: string, verdikt: string, ticho = false) {
    const o = this.otazky[this.i];
    if (this.i === 0 && !this.haky.bezPocitadla) { zapocitaj('start', this.hier); if (this.vyzva && !this.hier) zapocitaj('vyzva'); }
    this.cakam = false; this.dobre.push(dobre); this.odp.push(tip); this.el.dataset.odpoved = dobre ? 'ok' : 'zle'; this.lampy();
    let seria = 0; for (let k = this.dobre.length - 1; k >= 0 && this.dobre[k]; k--) seria++;
    this.$('.kz-verdikt').textContent = dobre && seria >= 3 ? `${verdikt} ${seria}. správna odpoveď za sebou.` : verdikt;
    this.$('.kz-vysv').innerHTML = `${hx(spoj(o.vysvetlenie))}${o.zdroj ? ` <small>Zdroj: ${hx(o.zdroj)}</small>` : ''}`;
    if (o.graf) this.graf(o.graf);
    this.$('.kz-dalej').textContent = this.haky.dalejText ? this.haky.dalejText : this.i + 1 < this.otazky.length ? 'Ďalšia otázka' : 'Zobraziť výsledok';
    this.$('.kz-odp').hidden = false; if (ticho) return; this.$('.kz-dalej').focus({ preventScroll: true });
    this.haky.odpoved?.(this.i, tip, dobre);
    // až keď sa nesprávne možnosti zbalia: na mobile posunúť tlačidlo do zorného poľa, otázku však nechať vidno
    setTimeout(() => { const r = this.$('.kz-dalej').getBoundingClientRect(), dno = innerHeight - (innerWidth < 861 ? 96 : 16); if (r.bottom > dno) window.scrollBy({ top: Math.min(r.bottom - dno, Math.max(0, this.$('.kz-q').getBoundingClientRect().top - this.hlavicka())), behavior: pokoj ? 'auto' : 'smooth' }); }, 480);
  }
  /** `ticho` = len ukázať skoršiu odpoveď (Súboj miest po návrate na stránku) */
  odpovedz(k: number, ticho = false) {
    if (!this.cakam) return; const o = this.otazky[this.i], dobre = k === o.spravna;
    this.$('.kz-moznosti').querySelectorAll<HTMLButtonElement>('button').forEach((b, j) => {
      b.disabled = true; b.classList.add(j === o.spravna ? 'ok' : j === k ? 'zle' : 'prec');
    });
    this.vyhodnot(dobre, o.moznosti[k], dobre ? 'Správne.' : 'Tentoraz nie.', ticho);
    this.ukazNaMape(o, o.moznosti[k], dobre);
  }
  private odpovedzOdhad() {
    if (!this.cakam) return; const o = this.otazky[this.i], z = o.odhad!, M = this.$('.kz-moznosti'), inp = M.querySelector('input')!, v = Number(inp.value), roz = Math.abs(v - z.v), dobre = roz <= z.tol;
    inp.disabled = true; M.querySelector<HTMLElement>('.kz-hlavne')!.hidden = true; M.querySelector<HTMLElement>('.kz-odhad p')!.hidden = true;
    const zn = M.querySelector<HTMLElement>('.kz-pas i')!; zn.hidden = false; zn.style.setProperty('--v', `${(100 * (z.v - z.min)) / (z.max - z.min)}`); zn.dataset.t = `${z.v}${z.j === '%' ? ' %' : ''}`;
    const j = z.j === '%' ? ' %' : ` ${z.j}`;
    this.vyhodnot(dobre, `${v}${j}`, roz === 0 ? 'Úplne presne.' : dobre ? `Správne, vedľa ste len o ${roz}.` : `Tentoraz nie, vedľa ste o ${roz}.`);
    this.ukazNaMape({ ...o, moznosti: [`${z.v}${j}`] }, `${v}${j}`, dobre);
  }
  private odpovedzMapa(p: [number, number] | null) {
    if (!this.cakam || !this.mapa) return; const o = this.otazky[this.i], m = this.mapa, c = m.poloha(o.ciel!), km = p ? Math.round(vzdialenost(p, c)) : null, dobre = km != null && km <= TOL_KM;
    m.tuk = null; m.kurzor(null); this.$('.kz-mapa').removeAttribute('tabindex'); this.$('.kz-moznosti').innerHTML = '';
    this.vyhodnot(dobre, km == null ? 'nevedeli ste' : km <= 6 ? 'presne' : `${tis(km)} km vedľa`, km == null ? 'Je to tu.' : km <= 6 ? 'Trafili ste presne.' : dobre ? `Správne, len ${km} km vedľa.` : `Tentoraz nie, ${tis(km)} km vedľa.`);
    m.body([{ n: o.moznosti[0], i: o.ciel!, ...(km != null ? { t: `${tis(km)} km od tipu` } : {}) }], () => 'dobre'); m.oblukom(p, p ? c : null);
    if (dobre) this.svetla(c);
    const pts = p ? [p, c] : [c]; m.zaber(pts.flatMap(([x, y]) => [[x - 0.5, y - 0.35], [x + 0.5, y + 0.45]] as [number, number][]), 1100, 1.6);
  }
  private dalej() {
    if (this.cakam) return; if (this.haky.dalej) return this.haky.dalej(); this.i++;
    if (this.i < this.otazky.length) this.ukaz(); else this.koniec();
  }

  // ---------- graf ----------
  private graf(g: Graf) {
    const F = this.$('.kz-graf'); F.classList.remove('na-mape'); let h = `<figcaption>${hx(g.nadpis)}</figcaption>`;
    if (g.typ === 'stlpce') { const max = Math.max(...g.polozky.map((p) => Math.abs(p.v)), 1e-9), f = hodnota(g); h += `<ul>${g.polozky.map((p) => `<li class="${p.ja ? 'ja' : ''}${p.v < 0 ? ' min' : ''}"><span>${hx(p.n)}</span><i style="--w:${((100 * Math.abs(p.v)) / max).toFixed(1)}%"></i><b>${f(p.v)}</b></li>`).join('')}</ul>`; }
    else {
      const W = 520, H = 170, n = g.hodnoty.length, min = Math.min(...g.hodnoty), max = Math.max(...g.hodnoty), x = (k: number) => 8 + (k * (W - 16)) / (n - 1), y = (v: number) => H - 30 - ((v - min) / (max - min || 1)) * (H - 66);
      const b = g.hodnoty.map((v, k) => `${x(k).toFixed(1)},${y(v).toFixed(1)}`).join(' '), mi = g.hodnoty.indexOf(max), zv = [...new Set([0, mi, n - 1])], pod = mi !== n - 1 && x(n - 1) - x(mi) < 130 && y(g.hodnoty[n - 1]) < H - 62;
      h += `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${hx(g.nadpis)}, z ${cislo(g.hodnoty[0], 0)} na ${cislo(g.hodnoty[n - 1], 0)}"><polygon points="${x(0)},${H - 26} ${b} ${x(n - 1)},${H - 26}"/><polyline points="${b}" pathLength="1"/>${zv.map((k) => { const kot = x(k) < 70 ? 'start' : x(k) > W - 70 ? 'end' : 'middle'; return `<circle cx="${x(k)}" cy="${y(g.hodnoty[k])}" r="4.5"/><text class="h" x="${x(k)}" y="${y(g.hodnoty[k]) + (pod && k === n - 1 ? 24 : -11)}" text-anchor="${kot}">${cislo(g.hodnoty[k], 0)}</text><text x="${x(k)}" y="${H - 6}" text-anchor="${kot}">${g.roky[k]}</text>`; }).join('')}</svg>${g.pozn ? `<p>${hx(g.pozn)}</p>` : ''}`;
    }
    F.innerHTML = h; F.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => F.classList.add('ukaz')));
  }

  // ---------- výsledok ----------
  private nadpis() {
    const b = this.dobre.filter(Boolean).length, n = this.otazky.length, sv = this.mapa ? this.mapa.svieti.reduce((a, x) => a + x, 0) : 0;
    this.$('.kz-vys-q').textContent = !this.mapa ? `${b} z ${n}` : b === n ? 'Svieti celé Slovensko' : b ? `Svieti ${tis(sv)} ${obcePad(sv)}` : 'Zatiaľ je tma';
  }
  private koniec(ticho = false) {
    const b = this.dobre.filter(Boolean).length, n = this.otazky.length, p = b / n;
    if (!ticho && !this.haky.bezPocitadla) zapocitaj('koniec', this.hier);
    this.el.dataset.stav = 'koniec'; delete this.el.dataset.odpoved; this.lampy(); this.$('.kz-poradie').textContent = `${b} z ${n}`; this.$('.kz-legenda').textContent = '';
    const m = this.mapa; 
    if (m) { m.tuk = null; m.zvyrazni(); m.body(); m.oblukom(null); if (b === n) m.rozsviet(m.obce.n, null, false); m.rozsvietVsetky(); m.cele(1500); }
    this.nadpis();
    let rek = ''; try { const k = `kviz-rekord-${this.kluc}`, s = Number(localStorage.getItem(k)) || 0; if (!this.tema && b > s) { localStorage.setItem(k, String(b)); if (s) rek = ` Je to váš nový rekord, predtým ${s}.`; } } catch { /* bez úložiska */ }
    this.$('.kz-vys-p').textContent = `Správne ste odpovedali ${b} z ${n}. ${p === 1 ? 'Ani jedna obec nezostala v tme.' : p >= 0.7 ? 'To je naozaj dobrý výsledok.' : p >= 0.4 ? 'Pár čísel prekvapí aj miestnych.' : 'Skúste to znova, otázky budú iné.'}${this.poVyzve(b, n)}${rek}`;
    this.$('.kz-prehlad').innerHTML = this.otazky.map((o, k) => `<li class="${this.dobre[k] ? 'ok' : 'zle'}"><strong>${hx(o.q)}</strong><span>${this.dobre[k] ? hx(o.typ === 'mapa' ? this.odp[k] : o.moznosti[o.spravna] ?? this.odp[k]) : `Váš tip: ${hx(this.odp[k])}`}</span><small>${hx(o.vysvetlenie)}</small></li>`).join('');
    this.$('.kz-pod').hidden = false; const hra = this.dobre; setTimeout(() => { if (hra === this.dobre) this.ukazKartu(); }, ticho || pokoj ? 0 : 1700); if (ticho) return;
    this.$('.kz-vys-q').focus({ preventScroll: true }); this.doObrazu(); this.haky.koniec?.(b);
  }
  // ---------- zdieľanie ----------
  private obr: Record<string, Promise<Blob | null>> = {}; private obrUrl = '';
  /** obrázky sa pripravia vopred, aby sa ponuka na zdieľanie otvorila hneď po ťuknutí (Safari inak zdieľanie súboru odmietne) */
  private obrazok(pribeh = false) { return (this.obr[pribeh ? 'p' : 'k'] ??= karta({ pribeh, nadpis: this.el.dataset.karta ?? this.nazov, tema: [this.tema && `Téma: ${this.tema}`, this.mesiac && `${MES[poradieM(this.mesiac)]} ${this.mesiac.slice(0, 4)}`].filter(Boolean).join(', '), dobre: this.dobre, mapa: this.mapa, stred: this.stred, adresa: `mestovcislach.sk${location.pathname.split('/').filter(Boolean).length < 3 ? location.pathname.replace(/\/$/, '') : ''}` })); }
  private async ukazKartu() {
    const hra = this.dobre, b = await this.obrazok(); if (!b || hra !== this.dobre || this.el.dataset.stav !== 'koniec') return;
    const i = this.$('.kz-karta') as HTMLImageElement; if (this.obrUrl) URL.revokeObjectURL(this.obrUrl); i.src = this.obrUrl = URL.createObjectURL(b);
    i.alt = `Obrázok s výsledkom: ${this.el.dataset.karta ?? this.nazov}, ${this.dobre.filter(Boolean).length} z ${this.dobre.length}`;
    try { await i.decode(); } catch { /* starší prehliadač */ } this.el.dataset.obrazok = '1';
    if (this.mobil) setTimeout(() => { if (hra === this.dobre) this.obrazok(true); }, 900);
  }
  private mobil = matchMedia('(hover: none) and (pointer: coarse)').matches;
  private vyzvaText() {
    const b = this.dobre.filter(Boolean).length, n = this.otazky.length, u = new URL(`/vyzva/${b}-${n}${location.pathname.replace(/\/$/, '')}`, location.origin); if (this.tema) u.searchParams.set('t', this.tema);
    return { text: `${(this.el.dataset.titul ?? this.nazov).replace(': ', ', ')}${this.tema ? `, téma ${this.tema}` : ''}: ${b} z ${n}. Kto dá viac?`, url: u.href };
  }
  private odkaz(t: string) { const e = this.$('.kz-pozn'); e.hidden = !t; e.textContent = t; if (t && this.mobil) e.scrollIntoView({ block: 'center', behavior: pokoj ? 'auto' : 'smooth' }); }
  private uloz(b: Blob, meno: string) { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = meno; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
  private async stiahni() { const b = await this.obrazok(); if (!b) return; this.uloz(b, `kviz-${this.kluc}.png`); zapocitaj('zdielanie', this.hier); }
  /** okno Facebooku s odkazom na výzvu; náhľad s výsledkom skladá functions/vyzva */
  private facebook() { window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(this.vyzvaText().url)}`, '_blank', 'noopener,width=640,height=720'); zapocitaj('facebook', this.hier); }
  /** Instagram nemá odkaz na zdieľanie z webu: na mobile dostane obrázok cez ponuku telefónu, na počítači sa obrázok stiahne */
  private async instagram() {
    try {
      const { url } = this.vyzvaText(), kopia = navigator.clipboard?.writeText(url).then(() => true, () => false) ?? Promise.resolve(false);
      const b = await this.obrazok(this.mobil); if (!b) return;
      const f = new File([b], this.mobil ? 'kviz.jpg' : 'kviz.png', { type: b.type });
      if (this.mobil && navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f] }); this.odkaz((await kopia) ? 'Odkaz na kvíz máte skopírovaný. Do príbehu ho pridáte nálepkou Odkaz.' : ''); }
      else { this.uloz(b, `kviz-${this.kluc}.${this.mobil ? 'jpg' : 'png'}`); this.odkaz(`Obrázok je stiahnutý. Na Instagrame zvoľte Vytvoriť a vyberte ho.${(await kopia) ? ' Odkaz na kvíz máte skopírovaný.' : ''}`); }
      zapocitaj('instagram', this.hier);
    } catch { /* zdieľanie zrušené */ }
  }
  private async zdielaj() {
    const { text, url } = this.vyzvaText();
    try {
      const o = await this.obrazok(), f = o ? new File([o], 'kviz.png', { type: 'image/png' }) : null;
      if (this.mobil && f && navigator.canShare?.({ files: [f] })) await navigator.share({ text: `${text} ${url}`, files: [f] });
      else if (this.mobil && navigator.share) await navigator.share({ text, url });
      else { await navigator.clipboard.writeText(`${text} ${url}`); this.odkaz('Výsledok s odkazom je skopírovaný, vložte ho do správy.'); }
      zapocitaj('zdielanie', this.hier);
    } catch { /* zdieľanie zrušené */ }
  }
  /** výzva z odkazu ?v=8-10, ktorý poslal iný hráč */
  private nacitajVyzvu() {
    const m = /^(\d{1,2})-(\d{1,2})$/.exec(new URLSearchParams(location.search).get('v') ?? ''), b = Number(m?.[1]), n = Number(m?.[2]);
    if (!m || !n || n > 10 || b > n) return;
    this.vyzva = [b, n]; const e = this.$('.kz-vyzva'); e.hidden = false;
    e.innerHTML = `<b>${b} z ${n}</b><span>${b === n ? 'Niekto vám poslal výzvu s plným počtom. Dokážete to aj vy?' : 'Niekto vám poslal výzvu. Trafíte viac?'}</span>`;
  }
  private poVyzve(b: number, n: number) {
    if (!this.vyzva || this.vyzva[1] !== n) return ''; const [v] = this.vyzva;
    return b > v ? ` Výzvu ${v} z ${n} ste prekonali.` : b === v ? ` Výzvu ${v} z ${n} ste vyrovnali.` : ` Výzva bola ${v} z ${n}, tentoraz vyhral súper.`;
  }
}
