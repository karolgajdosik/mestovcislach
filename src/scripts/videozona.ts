// Správanie Videozóny: program kina, výroba filmu o mieste, krátke videá v okne, prelety a odkazy ?film= ?m= ?kraj= ?okres= ?suboj= ?v=
import { Kino, type Format, type Snimka } from './kino';
import { oziv } from './pozri-obec';
import { FILMY } from '../lib/filmy-zoznam';
import { mestoZ, zdrojeMesta } from './prelet-mesta';

type Riadok = [string, number, string, string, number]; // názov, typ (0 obec, 1 mesto, 2 mestská časť), adresa, okres alebo mesto, počet pamiatok
const $ = <T extends Element = HTMLElement>(s: string, k: ParentNode = document): T => k.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string, k: ParentNode = document): T[] => [...k.querySelectorAll<T>(s)];
const bez = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const subor = (t: string) => bez(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const hx = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const cas = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const pokoj = matchMedia('(prefers-reduced-motion: reduce)').matches, setri = !!(navigator as any).connection?.saveData;
let index: Promise<Riadok[]> | null = null;
const nacitajIndex = () => (index ??= fetch('/data/videozona.json').then((r): Promise<Riadok[]> => r.json()).catch((e) => { index = null; throw e; }));
const adresa = (p: Record<string, string>) => { const q = new URLSearchParams(p).toString(); history.replaceState(null, '', `/videozona/${q ? `?${q}` : ''}`); };

// ---------- kino ----------
type Polozka = Snimka & { kluc: string; popis: string; odkaz: Record<string, string>; cisla?: string; miesto?: Riadok; prelet?: { u: string; n: string } };
const ram = $('#vz-ram'), posuv = $<HTMLInputElement>('#vz-cas'), hodiny = $('#vz-hod'), koniec = $('.vz-koniec'), nacitava = $('.vz-nacitava'), nahr = $('.vz-nahr');
const film = (id: string): Polozka => { const F = FILMY.find((f) => f.id === id) ?? FILMY[0]; return { kluc: F.id, nazov: F.nazov, popis: F.popis, subor: F.id, hlas: `/hlas/${F.id}.mp3`, odkaz: { film: F.id }, nacitaj: async (P) => (await import('./filmy')).pribeh(P, F) }; };
let teraz: Polozka = film(FILMY[0].id), odpocet = 0, samych = 0, pripravene = false, dotyk = false;

const kino = new Kino($<HTMLCanvasElement>('#vz-platno'), ram, {
  stav(hra) { ram.dataset.stav = hra ? 'hra' : 'stoji'; $('#vz-lista').dataset.hra = hra ? '1' : ''; $('#vz-lista [data-k="hraj"]').setAttribute('aria-label', hra ? 'Pozastaviť' : 'Prehrať'); if (hra) skryKoniec(); },
  cas(t, trv) { if (document.activeElement !== posuv || !tahanie) posuv.value = String(Math.round((1000 * t) / trv)); posuv.style.setProperty('--q', `${(100 * t) / trv}%`); const h = `${cas(t)} / ${cas(trv)}`; if (hodiny.textContent !== h) { hodiny.textContent = h; posuv.setAttribute('aria-valuetext', h); } },
  zvuk(z) { const b = $('#vz-lista [data-k="zvuk"]'); b.setAttribute('aria-pressed', String(z)); b.setAttribute('aria-label', z ? 'Vypnúť zvuk' : 'Zapnúť zvuk'); },
  postup(q) { if (teraz.prelet) nacitava.textContent = `Staviam ${teraz.prelet.n} z mapy, ${Math.round(q * 100)} %`; },
  koniec() { ponukniDalsi(); },
});

async function pusti(p: Polozka, o: { hraj?: boolean; zvuk?: boolean; t?: number; url?: boolean } = {}) {
  const { hraj = true, zvuk = false, t = 0, url = true } = o;
  skryKoniec(); teraz = p; pripravene = false;
  if (zvuk) kino.nastavZvuk(true);
  $('#vz-nazov').textContent = p.nazov; $('#vz-popis').textContent = p.popis; $('#vz-platno').setAttribute('aria-label', `Film: ${p.nazov}. ${p.popis}`);
  $$('.vz-program [data-film]').forEach((b) => { if (b.dataset.film === p.kluc) { b.setAttribute('aria-current', 'true'); const z = $('.vz-program ol'), li = b.parentElement!; if (z.scrollHeight > z.clientHeight + 4) z.scrollTo({ top: li.offsetTop - z.offsetTop - 60, behavior: 'smooth' }); else z.scrollTo({ left: li.offsetLeft - z.offsetLeft - 20, behavior: 'smooth' }); } else b.removeAttribute('aria-current'); });
  const cisla = $<HTMLAnchorElement>('#vz-cisla'); cisla.hidden = !p.cisla; if (p.cisla) cisla.href = p.cisla;
  $('.vz-info [data-k="prelet"]').hidden = !p.miesto; $('.vz-info [data-k="mapa"]').hidden = $('#vz-zdroj').hidden = !p.prelet; ukazZastavky([]); ram.toggleAttribute('data-prelet', !!p.prelet);
  if (url) { adresa(p.odkaz); document.title = `${p.nazov} – Videozóna – mestovcislach.sk`; }
  const cakaj = window.setTimeout(() => { nacitava.hidden = false; nacitava.textContent = p.prelet ? `Staviam ${p.prelet.n} z mapy` : 'Pripravujem film…'; }, 250);
  try { if (await kino.pusti(p, hraj, t)) { pripravene = true; ukazZastavky(kino.zastavky); $('#vz-ai').hidden = !kino.maRec; if (!hraj) ram.dataset.stav = 'stoji'; } } catch (e) { console.warn(e); if (teraz === p) { if (p.prelet) { clearTimeout(cakaj); nacitava.hidden = true; void ukazMiesto(p.prelet.u, p.prelet.n, true); return; } nacitava.textContent = 'Film sa nepodarilo načítať. Skúste to znova.'; nacitava.hidden = false; clearTimeout(cakaj); return; } }
  clearTimeout(cakaj); if (teraz === p) nacitava.hidden = true;
}
const naKino = () => { const r = ram.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight + 40) $('#kino').scrollIntoView({ behavior: pokoj ? 'auto' : 'smooth', block: 'start' }); };

// ---------- 3D prelet (mesto postavené z mapy, prelet-film.ts) ----------
function ukazZastavky(z: { t: number; n: string }[]) { const b = $('#vz-zast'); b.hidden = z.length < 2; b.innerHTML = z.map((x) => `<button type="button" data-t="${x.t.toFixed(1)}" translate="no">${hx(x.n)}</button>`).join(''); }
const slabsi = matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency || 8) <= 4 || ((navigator as any).deviceMemory ?? 8) <= 4;
const udaje = new Map<string, Promise<any>>();
const udajePreletu = (u: string) => { let p = udaje.get(u); if (!p) { p = fetch(u).then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status))))).then((t) => { const el = new DOMParser().parseFromString(t, 'text/html').querySelector<HTMLElement>('[data-prelet]'); if (!el) throw new Error('prelet'); return JSON.parse(el.dataset.prelet!); }); p.catch(() => udaje.delete(u)); udaje.set(u, p); } return p; };
const preletFilm = (u: string, n: string): Polozka => ({ kluc: `prelet:${u}`, nazov: `${n}, 3D prelet`, popis: 'Letecké snímky mesta a 3D modely pamiatok s komentárom. Ťahaním po obraze sa pootočíte.', subor: `prelet-${subor(n)}`, odkaz: { m: u, prelet: '1' }, cisla: u, prelet: { u, n },
  nacitaj: async (P, postup) => { const m = mestoZ(u)!, [F, d, hlas, z, s] = await Promise.all([import('./prelet-film'), udajePreletu(u), import('./prelet-film').then((x) => x.nacitajHlas(u)), import('./prelet-film').then((x) => x.verejneZdroje()), zdrojeMesta(m, slabsi, (q) => postup(q * 0.4))]); return F.filmPreletu(P, { ...d, url: u, hlas }, { ...z, ...s }, slabsi ? 'nizka' : 'plna', (q) => postup(0.4 + q * 0.6)); } });
function prelet(u: string, n: string, o: { hraj?: boolean; zvuk?: boolean } = { zvuk: true }) { if (!/^\/[a-z0-9/-]*$/i.test(u)) return Promise.resolve(); samych = 0; if (!mestoZ(u)) return ukazMiesto(u, n, true); naKino(); return pusti(preletFilm(u, n), o); }

function dalsi() {
  if (teraz.prelet) { const k = $$<HTMLAnchorElement>('#vz-tipy a[data-prelet]'), a = k[(k.findIndex((x) => x.dataset.prelet === teraz.prelet!.u) + 1) % k.length]; if (a && mestoZ(a.dataset.prelet!)) return preletFilm(a.dataset.prelet!, a.dataset.n!); }
  const i = FILMY.findIndex((f) => f.id === teraz.kluc); return film(FILMY[(i + 1) % FILMY.length].id); }
function skryKoniec() { clearInterval(odpocet); koniec.hidden = true; }
function ponukniDalsi() {
  const d = dalsi(), text = $('p', koniec); let s = 6; koniec.hidden = false;
  // po troch filmoch bez dotyku sa ďalší sám nepustí
  const sam = samych < 3 && !document.hidden; const pis = () => { text.innerHTML = sam ? `O ${s} s nasleduje <b>${hx(d.nazov)}</b>` : `Ďalší film: <b>${hx(d.nazov)}</b>`; }; pis();
  if (sam) odpocet = window.setInterval(() => { s--; if (s <= 0) { samych++; void pusti(d); } else pis(); }, 1000);
}

let tahanie = false;
posuv.addEventListener('pointerdown', () => { tahanie = true; }); addEventListener('pointerup', () => { tahanie = false; });
posuv.addEventListener('input', () => { skryKoniec(); kino.skoc((Number(posuv.value) / 1000) * kino.trv); });
const hrajPauza = () => { samych = 0; if (!pripravene) void pusti(teraz, { zvuk: true }); else { if (!kino.hra && !dotyk) kino.nastavZvuk(true); kino.prepni(); } dotyk = true; };
const celaObrazovka = () => {
  const w = $('.vz-plocha') as any;
  if (document.fullscreenElement) void document.exitFullscreen(); else if (w.requestFullscreen) w.requestFullscreen().catch(() => w.classList.toggle('vz-cele')); else { w.classList.toggle('vz-cele'); document.documentElement.classList.toggle('vz-bez-posunu', w.classList.contains('vz-cele')); }
};
async function zdielaj(b: HTMLElement, text: string, url: string) {
  try { if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: text, url }); return; } await navigator.clipboard.writeText(url); const p = b.textContent; b.textContent = 'Odkaz je skopírovaný'; setTimeout(() => { b.textContent = p; }, 2200); } catch { /* zrušené */ }
}
$('#kino').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-k], [data-film]');
  if (!b) { if ((e.target as HTMLElement).id === 'vz-platno' && !tahane) hrajPauza(); return; }
  if (b.dataset.film) { samych = 0; dotyk = true; void pusti(film(b.dataset.film), { zvuk: true }); if (innerWidth <= 860) naKino(); return; }
  const k = b.dataset.k;
  if (k === 'hraj') hrajPauza();
  else if (k === 'zvuk') { dotyk = true; kino.nastavZvuk(!kino.zvuk); }
  else if (k === 'cela') celaObrazovka();
  else if (k === 'dalsi') { samych = 0; void pusti(dalsi()); }
  else if (k === 'znova') { samych = 0; skryKoniec(); kino.skoc(0); kino.hraj(); }
  else if (k === 'stop') skryKoniec();
  else if (k === 'zdielaj') void zdielaj(b, teraz.nazov, `${location.origin}/videozona/?${new URLSearchParams(teraz.odkaz)}`);
  else if (k === 'prelet' && teraz.miesto) void prelet(teraz.miesto[2], teraz.miesto[0]);
  else if (k === 'mapa' && teraz.prelet) void ukazMiesto(teraz.prelet.u, teraz.prelet.n, !/\/mestske-casti\//.test(teraz.prelet.u));
  else if (k === 'nahraj') void nahraj(b.dataset.format as Format);
  else if (k === 'zrus' || k === 'hotovo') zrusNahravanie();
});
$('#vz-zast').addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-t]'); if (!b || !pripravene) return; samych = 0; skryKoniec(); kino.skoc(Number(b.dataset.t)); });
// ťahaním po obraze sa prelet pootočí, krátke ťuknutie ďalej hrá a zastavuje
let tahane = false;
{ const c = $('#vz-platno'); let x = 0, y = 0, dole = false;
  c.addEventListener('pointerdown', (e) => { dole = !!teraz.prelet && pripravene; tahane = false; x = e.clientX; y = e.clientY; });
  c.addEventListener('pointermove', (e) => { if (!dole) return; if (!tahane && Math.abs(e.clientX - x) < 7) return; if (!tahane) { tahane = true; c.setPointerCapture(e.pointerId); } kino.otoc(e.clientX - x, e.pointerType === 'mouse' ? e.clientY - y : 0); x = e.clientX; y = e.clientY; });
  for (const u of ['pointerup', 'pointercancel']) c.addEventListener(u, () => { dole = false; }); }
ram.addEventListener('keydown', (e) => {
  if ((e.target as HTMLElement) !== ram) return;
  if (e.key === ' ' || e.key === 'k') hrajPauza(); else if (e.key === 'ArrowRight') kino.skoc(kino.t + 4); else if (e.key === 'ArrowLeft') kino.skoc(kino.t - 4); else if (e.key === 'm') kino.nastavZvuk(!kino.zvuk); else if (e.key === 'f') celaObrazovka(); else return;
  e.preventDefault();
});
addEventListener('keydown', (e) => { if (e.key === 'Escape') { $('.vz-plocha').classList.remove('vz-cele'); document.documentElement.classList.remove('vz-bez-posunu'); } });

// ---------- nahrávanie filmu ----------
let zrusene = false, odkazSuboru = '';
function zrusNahravanie() { zrusene = true; nahr.hidden = true; if (odkazSuboru) { URL.revokeObjectURL(odkazSuboru); odkazSuboru = ''; } }
async function nahraj(format: Format) {
  if (!nahr.hidden) return;
  const stav = $('p span', nahr), pas = $<HTMLProgressElement>('progress', nahr), ulozit = $<HTMLAnchorElement>('a', nahr), poslat = $<HTMLButtonElement>('[data-k="posli"]', nahr), text = $('.vz-nahr-p', nahr), nad = $('b', nahr);
  zrusene = false; skryKoniec(); nahr.hidden = false; naKino(); ulozit.hidden = poslat.hidden = $('[data-k="hotovo"]', nahr).hidden = true; $('[data-k="zrus"]', nahr).hidden = false; pas.value = 0; stav.textContent = '0 %'; nad.textContent = 'Nahrávam film';
  text.textContent = 'Nechajte túto kartu otvorenú, film sa nahráva v skutočnom čase.';
  const m = $('canvas', nahr) as unknown as HTMLCanvasElement; [m.width, m.height] = format === '9x16' ? [360, 640] : [640, 360]; nahr.dataset.format = format; let k = 0;
  try {
    if (!Kino.vieNahrat()) throw new Error('nevie');
    if (!pripravene) await pusti(teraz, { hraj: false });
    const f = await kino.nahraj(format, (q, c) => { pas.value = q; const s = `${Math.round(q * 100)} %`; if (stav.textContent !== s) stav.textContent = s; if (k++ % 3 === 0) m.getContext('2d')!.drawImage(c, 0, 0, m.width, m.height); }, () => zrusene);
    if (!f) return;
    odkazSuboru = URL.createObjectURL(f); ulozit.href = odkazSuboru; ulozit.download = f.name; ulozit.hidden = false; ulozit.click();
    pas.value = 1; stav.textContent = ''; nad.textContent = 'Film je hotový'; text.textContent = `Súbor ${f.name} (${(f.size / 1e6).toFixed(1).replace('.', ',')} MB) by mal byť medzi stiahnutými.`;
    if (navigator.canShare?.({ files: [f] })) { poslat.hidden = false; poslat.onclick = () => void navigator.share({ files: [f], title: teraz.nazov }).catch(() => {}); }
  } catch (e) { console.warn(e); nad.textContent = 'Nahrávanie sa nepodarilo'; stav.textContent = ''; text.textContent = 'Tento prehliadač film nahrať nevie. Skúste novší Chrome, Edge alebo Safari, prípadne pošlite odkaz na film.'; }
  $('[data-k="zrus"]', nahr).hidden = true; $('[data-k="hotovo"]', nahr).hidden = false;
}

// ---------- film o mieste ----------
const cesta = (u: string) => `/${u.replace(/^https?:\/\/[^/]+/, '').replace(/^\/+|\/+$/g, '')}/`;
async function filmMiesta(r: Riadok): Promise<Polozka> {
  return { kluc: r[2], nazov: `${r[0]} v číslach`, popis: r[1] === 1 ? 'Film o meste z úradných údajov.' : `Film o obci, ${r[3]}, z úradných údajov.`, subor: subor(r[0]), odkaz: { m: r[2] }, cisla: r[2], miesto: r,
    nacitaj: async (P) => { const F = await import('./filmy'), o = await F.nacitajObce(), i = o.findIndex((x) => cesta(x.u) === cesta(r[2])); if (i < 0) throw new Error('obec'); return F.filmObce(P, i); } };
}
async function miesto(u: string, zvuk = true) {
  const r = (await nacitajIndex()).find((x) => cesta(x[2]) === cesta(u)); if (!r) return;
  samych = 0; if (r[1] === 2) { await prelet(r[2], r[0], { zvuk }); return; } // mestské časti majú prelet, staršie video je pod tlačidlom mapy
  naKino(); await pusti(await filmMiesta(r), { zvuk }); pripravMiesto(r);
}
const uzemie = (typ: 'kraj' | 'okres', n: string): Polozka => ({ kluc: `${typ}:${n}`, nazov: typ === 'kraj' ? `${n} v číslach` : `Okres ${n} v číslach`, popis: typ === 'kraj' ? 'Najväčšie obce, najrýchlejší rast a krajina celého kraja.' : 'Najväčšie obce, najrýchlejší rast a krajina celého okresu.', subor: subor(n), odkaz: { [typ]: n }, nacitaj: async (P) => (await import('./filmy')).filmUzemia(P, typ, n) });
async function suboj(a: string, b: string, zvuk = true) {
  const d = await nacitajIndex(), A = d.find((x) => cesta(x[2]) === cesta(a)), B = d.find((x) => cesta(x[2]) === cesta(b)); if (!A || !B) return;
  naKino(); samych = 0;
  await pusti({ kluc: 'suboj', nazov: `${A[0]} proti ${B[0]}`, popis: 'Dvanásť čísel dvoch miest vedľa seba.', subor: `suboj-${subor(A[0])}-${subor(B[0])}`, odkaz: { suboj: `${A[2]},${B[2]}` },
    nacitaj: async (P) => { const F = await import('./filmy'), o = await F.nacitajObce(), i = (u: string) => o.findIndex((x) => cesta(x.u) === cesta(u)); const x = i(a), y = i(b); if (x < 0 || y < 0) throw new Error('obec'); return F.filmSuboja(P, x, y); } }, { zvuk });
}

// ---------- našepkávač ----------
function naseptavac(q: HTMLInputElement, casti: boolean, vyber: (r: Riadok) => void) {
  const nav = document.getElementById(q.getAttribute('aria-controls')!)!, TYP = ['obec', 'mesto', 'mestská časť']; let v: Riadok[] = [], akt = -1, beh = 0;
  const zavri = () => { nav.hidden = true; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); };
  const oznac = () => { [...nav.children].forEach((li, i) => { li.setAttribute('aria-selected', String(i === akt)); if (i === akt) li.scrollIntoView({ block: 'nearest' }); }); if (akt >= 0) q.setAttribute('aria-activedescendant', `${nav.id}${akt}`); };
  const ber = (r: Riadok) => { q.value = r[0]; zavri(); vyber(r); };
  const hladaj = async () => {
    const moje = ++beh, x = bez(q.value.trim()); akt = -1; if (!x) { v = []; zavri(); return; }
    const d = await nacitajIndex(); if (moje !== beh) return;
    const zac: Riadok[] = [], sl: Riadok[] = [], obs: Riadok[] = [];
    for (const r of d) { if (!casti && r[1] === 2) continue; const n = bez(r[0]); if (n.startsWith(x)) zac.push(r); else if (n.split(/[\s-]+/).some((s) => s.startsWith(x))) sl.push(r); else if (n.includes(x)) obs.push(r); }
    const po = (a: Riadok, b: Riadok) => Number(bez(b[0]) === x) - Number(bez(a[0]) === x) || Number(b[1] === 1) - Number(a[1] === 1) || a[0].localeCompare(b[0], 'sk');
    v = [...zac.sort(po), ...sl.sort(po), ...obs.sort(po)].slice(0, 8);
    nav.innerHTML = v.length ? v.map((r, i) => `<li role="option" id="${nav.id}${i}" data-i="${i}" aria-selected="false"><b translate="no">${hx(r[0])}</b><span translate="no">${TYP[r[1]]}, ${hx(r[3])}</span></li>`).join('') : '<li class="vz-nic">Takú obec sme nenašli.</li>';
    nav.hidden = false; q.setAttribute('aria-expanded', 'true');
  };
  q.addEventListener('focus', () => { void nacitajIndex(); if (q.value) q.select(); }); q.addEventListener('input', hladaj);
  q.addEventListener('keydown', (e) => { if (e.key === 'Escape') { zavri(); return; } if (nav.hidden || !v.length) return; if (e.key === 'ArrowDown') akt = Math.min(v.length - 1, akt + 1); else if (e.key === 'ArrowUp') akt = Math.max(0, akt - 1); else if (e.key === 'Enter') { e.preventDefault(); ber(v[Math.max(0, akt)]); return; } else return; e.preventDefault(); oznac(); });
  nav.addEventListener('pointerdown', (e) => e.preventDefault()); // pole nestratí kurzor skôr, než sa vyberie
  nav.addEventListener('click', (e) => { const li = (e.target as HTMLElement).closest<HTMLElement>('li[data-i]'); if (li) ber(v[Number(li.dataset.i)]); });
  q.addEventListener('blur', () => setTimeout(zavri, 120));
}
naseptavac($('#vz-q'), true, (r) => { ($('#vz-q') as HTMLInputElement).blur(); void miesto(r[2]); });
const duel: Record<string, Riadok | null> = { a: null, b: null };
for (const x of ['a', 'b']) { const q = $<HTMLInputElement>(`#vz-${x}`); q.addEventListener('input', () => { duel[x] = null; }); naseptavac(q, false, (r) => { duel[x] = r; if (x === 'a' && !duel.b) $<HTMLInputElement>('#vz-b').focus(); }); }
$('#vz-suboj').addEventListener('submit', async (e) => {
  e.preventDefault(); const chyba = $('.vz-chyba'); chyba.hidden = true; const d = await nacitajIndex();
  // napísaný názov bez výberu zo zoznamu stačí, keď je jednoznačný
  for (const x of ['a', 'b']) if (!duel[x]) { const n = bez($<HTMLInputElement>(`#vz-${x}`).value.trim()), z = d.filter((r) => r[1] !== 2 && bez(r[0]) === n); duel[x] = z.find((r) => r[1] === 1) ?? z[0] ?? null; }
  if (!duel.a || !duel.b || duel.a[2] === duel.b[2]) { chyba.textContent = 'Vyberte dve rôzne obce zo zoznamu.'; chyba.hidden = false; return; }
  void suboj(duel.a[2], duel.b[2]);
});
$('#vyrob').addEventListener('click', async (e) => {
  const b = (e.target as Element).closest<HTMLElement>('[data-miesto], [data-a], [data-vz], [data-kraj]'); if (!b) return;
  if (b.dataset.miesto) void miesto(b.dataset.miesto);
  else if (b.dataset.a) { for (const x of ['a', 'b'] as const) $<HTMLInputElement>(`#vz-${x}`).value = b.dataset[`${x}n`]!; duel.a = duel.b = null; void suboj(b.dataset.a, b.dataset.b!); }
  else if (b.dataset.vz === 'nahoda') { const d = (await nacitajIndex()).filter((r) => r[1] !== 2), r = d[Math.floor(Math.random() * d.length)]; $<HTMLInputElement>('#vz-q').value = r[0]; void miesto(r[2]); }
  else if (b.dataset.kraj) { e.preventDefault(); naKino(); samych = 0; void pusti(uzemie('kraj', b.dataset.kraj), { zvuk: true }); }
});
$$('.vz-mapa a').forEach((a) => { const n = $('.vz-kraj-n'); for (const u of ['pointerenter', 'focus']) a.addEventListener(u, () => { n.textContent = a.dataset.kraj!; }); });
$('#vz-okres').addEventListener('change', (e) => { const n = (e.target as HTMLSelectElement).value; if (n) { naKino(); samych = 0; void pusti(uzemie('okres', n), { zvuk: true }); } });
$('[data-vz="vyrob"]').addEventListener('click', (e) => { e.preventDefault(); $('#vyrob').scrollIntoView({ behavior: pokoj ? 'auto' : 'smooth', block: 'start' }); $<HTMLInputElement>('#vz-q').focus({ preventScroll: true }); });

// ---------- prelet a dátové mesto (obsah zo stránky obce) ----------
const sekM = $('#vz-miesto'), stavM = $('#vz-stav'), prehravac = $('#vz-prehravac'), sekcia = $('#video', prehravac), mriezka = $('.pv-mriezka', sekcia);
let poradie = 0, dmU = '', dmN = '', dmOv: import('./studio3d').Ovladac | null = null, dmBezi = false;
function zastavStare() {
  $$('.pv-video', mriezka).forEach((b) => (b as any).__zastav?.());
  $$('.pr', mriezka).forEach((el) => { el.querySelector<HTMLButtonElement>('.pr-okno:not([hidden]) [data-pr="zavriet"]')?.click(); try { (el as any).__mapa?.remove(); } catch { /* nič */ } });
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}
/** po filme o obci ponúkne pod kinom dátové mesto; prelet sa načíta až na požiadanie */
function pripravMiesto(r: Riadok) { if (dmU === r[2]) return; zastavStare(); mriezka.innerHTML = ''; sekcia.hidden = true; sekM.hidden = false; $('#vz-miesto-h').textContent = `${r[0]} v 3D`; dmMiesto(r[2], r[0]); }
async function ukazMiesto(u: string, n: string, lenPrelet: boolean) {
  if (!/^\/[a-z0-9/-]*$/i.test(u)) return; // len vlastné stránky webu
  const moje = ++poradie; kino.pauza(); skryKoniec(); sekM.hidden = false; $('#vz-miesto-h').textContent = n; stavM.hidden = false; stavM.textContent = `Načítavam ${n}…`; sekM.scrollIntoView({ behavior: pokoj ? 'auto' : 'smooth', block: 'start' });
  try {
    const r = await fetch(u); if (!r.ok) throw new Error(String(r.status));
    const doc = new DOMParser().parseFromString(await r.text(), 'text/html'); if (moje !== poradie) return;
    const zdroj = doc.querySelector('#video .pv-mriezka'); if (lenPrelet) zdroj?.querySelector('.pv-video')?.remove();
    if (!zdroj?.children.length) { stavM.textContent = `Pre ${n} prelet zatiaľ nemáme.`; return; }
    zastavStare(); mriezka.innerHTML = zdroj.innerHTML; sekcia.hidden = false; stavM.hidden = true; oziv(sekcia);
    adresa({ m: u, prelet: '1' }); document.title = `${n}, 3D prelet – Videozóna – mestovcislach.sk`;
    if (lenPrelet) sekcia.querySelector<HTMLButtonElement>('.pr-start')?.click();
    const mc = /\/mestske-casti\//.test(u); if (mc) $('#vz-dm').hidden = true; else dmMiesto(u, n);
  } catch { if (moje === poradie) { stavM.hidden = false; stavM.textContent = `${n} sa nepodarilo načítať. Skúste to znova.`; } }
}
function dmMiesto(u: string, n: string) { if (dmU === u) return; dmU = u; dmN = n; dmOv?.zrus(); dmOv = null; $('#vz-dm-model').innerHTML = ''; $('#vz-dm').hidden = false; }
async function dmSpusti(nahrat: boolean) {
  if (dmBezi) return; dmBezi = true; kino.pauza(); const st = $('#vz-dm-stav');
  try {
    st.textContent = 'Načítavam čísla obce…';
    const [{ nacitajData, model }, mod] = await Promise.all([import('./studio-data'), import('./studio3d')]), D = await nacitajData();
    let i = D.OBCE.findIndex((o) => cesta(o.u) === cesta(dmU)); if (i < 0) i = D.OBCE.findIndex((o) => o.n === dmN); if (i < 0) { st.textContent = `Pre ${dmN} dátové mesto nemáme.`; return; }
    dmOv ??= mod.zobraz3D($('#vz-dm-model'), model(D, { typ: 'obec', n: D.OBCE[i].n, obce: [i] }, true), { otacat: false });
    $('#vz-dm-model').scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (nahrat && !('MediaRecorder' in window)) nahrat = false;
    st.textContent = nahrat ? 'Nahrávam, asi 20 sekúnd…' : 'Prehliadka beží…';
    const video = await dmOv.prehliadka(nahrat, (t) => { st.textContent = `${nahrat ? 'Nahrávam' : 'Prehliadka'}: ${t}`; });
    if (video) { const a = document.createElement('a'); a.href = URL.createObjectURL(video); a.download = `datove-mesto-${subor(dmN)}.${video.type.includes('mp4') ? 'mp4' : 'webm'}`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); st.textContent = 'Video je stiahnuté.'; } else st.textContent = 'Prehliadka skončila. Modelom môžete otáčať aj sami.';
  } catch { st.textContent = 'Dátové mesto sa nepodarilo načítať. Skúste to znova.'; } finally { dmBezi = false; }
}
$('#vz-dm-hraj').addEventListener('click', () => dmSpusti(false)); $('#vz-dm-nahraj').addEventListener('click', () => dmSpusti(true));

// ---------- filtre ----------
function filter(tl: HTMLElement[], polozky: HTMLElement[], kluc: 'tema' | 'krajp', hodnota: (li: HTMLElement) => string, naZaciatok: number, viac?: HTMLElement | null) {
  let vsetko = !viac; const pouzi = (v: string) => { let n = 0; for (const li of polozky) { const ok = !v || hodnota(li) === v; li.hidden = !ok || (!v && !vsetko && n >= naZaciatok) || (kluc === 'krajp' && !v && n >= naZaciatok); if (ok) n++; } if (viac) viac.hidden = !!v || vsetko; };
  tl.forEach((b) => b.addEventListener('click', () => { tl.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); pouzi(b.dataset[kluc] ?? ''); }));
  viac?.addEventListener('click', () => { vsetko = true; pouzi(''); });
}
filter($$('[data-tema][aria-pressed]'), $$('#vz-reg > li'), 'tema', (li) => li.dataset.tema!, 12, document.getElementById('vz-viac'));
filter($$('[data-krajp]'), $$('#vz-tipy > li'), 'krajp', (li) => li.dataset.kraj!, 12);
$('#vz-tipy').addEventListener('click', (e) => { const a = (e.target as HTMLElement).closest<HTMLElement>('a[data-prelet]'); if (!a || (e as MouseEvent).metaKey || (e as MouseEvent).ctrlKey || (e as MouseEvent).shiftKey) return; e.preventDefault(); void prelet(a.dataset.prelet!, a.dataset.n!); });

// ---------- krátke videá ----------
const okno = $<HTMLDialogElement>('#vz-okno'), video = $<HTMLVideoElement>('video', okno), karty = () => $$<HTMLAnchorElement>('#vz-reg > li a').filter((a) => !filtrovane(a)); let karta: HTMLAnchorElement | null = null;
// v okne sa listuje v rámci vybranej témy, aj keď sú ďalšie videá ešte skryté za „Ukázať všetky“
const filtrovane = (a: HTMLElement) => { const t = $('[data-tema][aria-pressed="true"]').dataset.tema; return !!t && a.closest('li')!.dataset.tema !== t; };
function otvor(a: HTMLAnchorElement) {
  karta = a; kino.pauza(); skryKoniec(); const d = a.dataset;
  $('#vz-o-n').textContent = $('b', a).textContent; $('.vz-o-popis', okno).textContent = d.popis!; $('.vz-o-zdroj', okno).textContent = `${d.zdroj ? `Zdroj: ${d.zdroj}. ` : ''}${d.hlas ? 'Hlas: umelá inteligencia. ' : ''}Zverejnené ${d.den}`.replace(/\.\. /g, '. ');
  video.poster = $<HTMLImageElement>('img', a).src; video.src = a.href; $<HTMLAnchorElement>('[data-o="stiahni"]', okno).href = a.href; $<HTMLAnchorElement>('[data-o="stiahni"]', okno).download = `mestovcislach-${d.video}.mp4`;
  const yt = $<HTMLAnchorElement>('[data-o="yt"]', okno); yt.hidden = !d.yt; if (d.yt) yt.href = `https://www.youtube.com/shorts/${d.yt}`;
  if (!okno.open) okno.showModal(); adresa({ v: d.video! }); void video.play().catch(() => {});
}
const posun = (o: number) => { const k = karty(); if (k.length) otvor(k[(k.indexOf(karta!) + o + k.length) % k.length]); };
$('#vz-reg').addEventListener('click', (e) => { const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a'); if (!a || (e as MouseEvent).metaKey || (e as MouseEvent).ctrlKey || (e as MouseEvent).shiftKey) return; e.preventDefault(); otvor(a); });
okno.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-o]'); if (e.target === okno || b?.dataset.o === 'zavri') okno.close(); else if (b?.dataset.o === 'dalej') posun(1); else if (b?.dataset.o === 'spat') posun(-1); else if (b?.dataset.o === 'zdielaj') void zdielaj(b, $('#vz-o-n').textContent!, `${location.origin}/videozona/?v=${karta!.dataset.video}`); });
okno.addEventListener('keydown', (e) => { if (e.target === video) return; if (e.key === 'ArrowRight') posun(1); else if (e.key === 'ArrowLeft') posun(-1); });
okno.addEventListener('close', () => { video.pause(); video.removeAttribute('src'); video.load(); adresa({}); karta?.focus({ preventScroll: true }); });
video.addEventListener('ended', () => posun(1));
// na počítači video pod kurzorom potichu ožije
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !pokoj && !setri) $$<HTMLAnchorElement>('#vz-reg a').forEach((a) => {
  let c = 0; a.addEventListener('pointerenter', () => { c = window.setTimeout(() => { const v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.src = a.href; v.onplaying = () => v.classList.add('ide'); $('.vz-reel', a).append(v); void v.play().catch(() => {}); }, 220); });
  a.addEventListener('pointerleave', () => { clearTimeout(c); $$('video', a).forEach((v) => { (v as HTMLVideoElement).removeAttribute('src'); v.remove(); }); });
});
// najbližšie tri premiéry podľa času návštevníka
{ const box = document.getElementById('vz-premiery'), dnes = new Date(); let n = 0;
  for (const li of box ? $$('li', box) : []) { const k = new Date(li.dataset.kedy!), dni = Math.round((new Date(k).setHours(0, 0, 0, 0) - new Date(dnes).setHours(0, 0, 0, 0)) / 864e5); if (k <= dnes || n >= 3) continue; n++; li.hidden = false; $('time', li).textContent = `${dni === 0 ? 'dnes' : dni === 1 ? 'zajtra' : `${k.getDate()}. ${k.getMonth() + 1}.`} o ${k.getHours()}:${String(k.getMinutes()).padStart(2, '0')}`; }
  if (box && n) box.hidden = false; }

// ---------- odkazy a prvé spustenie ----------
const q = new URLSearchParams(location.search), sam = !pokoj && !setri;
void (async () => {
  const m = q.get('m'), v = q.get('v'), s = q.get('suboj')?.split(',');
  if (v) { const a = $$<HTMLAnchorElement>('#vz-reg a').find((x) => x.dataset.video === v); if (a) { otvor(a); return; } }
  if (m && q.get('prelet')) { const r = (await nacitajIndex()).find((x) => cesta(x[2]) === cesta(m)); const n = r?.[0] ?? (await udajePreletu(m).catch(() => null))?.nazov; if (n) { await prelet(r?.[2] ?? m, n, { hraj: sam }); return; } }
  if (m) { await miesto(m, false); return; }
  if (s?.length === 2) { await suboj(s[0], s[1], false); return; }
  for (const t of ['kraj', 'okres'] as const) if (q.get(t)) { await pusti(uzemie(t, q.get(t)!), { hraj: sam }); return; }
  if (q.get('film')) { await pusti(film(q.get('film')!), { hraj: sam }); return; }
  // bez odkazu: na počítači sa prvý film rozbehne potichu sám, na mobile čaká na ťuknutie
  if (sam && matchMedia('(min-width: 861px)').matches) { const start = () => setTimeout(() => { if (!dotyk && !pripravene && !okno.open && teraz.kluc === FILMY[0].id && ram.getBoundingClientRect().bottom > 0) void pusti(teraz, { url: false }); }, 500); if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true }); }
})();
