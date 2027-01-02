// Stránka obce: zbaľovanie dlhých zoznamov, obsah sekcií (čipy) so zvýraznením aktuálnej sekcie
// a „naposledy pozreté obce“ pre hlavnú stránku (len v tomto prehliadači).

/** Zoznamy a tabuľky s data-zbal="N" ukazujú prvých N položiek (skrýva CSS pri html.js); tu pribudne tlačidlo. */
export function zbalovanie(): void {
  document.querySelectorAll<HTMLElement>('[data-zbal]').forEach((el) => {
    const n = Number(el.dataset.zbal);
    const spolu = el.children.length;
    if (!n || spolu <= n) return;
    const tl = document.createElement('button');
    tl.type = 'button';
    tl.className = 'ob-viac';
    const text = () => (el.classList.contains('rozbalene') ? 'Zobraziť menej' : `Zobraziť všetko (${spolu})`);
    tl.textContent = text();
    tl.setAttribute('aria-expanded', 'false');
    tl.addEventListener('click', () => {
      const bolo = el.classList.contains('rozbalene');
      el.classList.toggle('rozbalene');
      tl.textContent = text();
      tl.setAttribute('aria-expanded', String(!bolo));
      if (bolo) (el.closest('section') ?? el).scrollIntoView({ block: 'start' });
    });
    // za tabuľku (jej obal), nie do tbody
    const za = el.tagName === 'TBODY' ? (el.closest('.ob-obal') ?? el.closest('table')!) : el;
    za.after(tl);
  });
}

/** Obsah stránky: kliknutie posunie na sekciu tak, aby ju neprekryla hlavička ani pás čipov; aktuálna sekcia je zvýraznená. */
// ---------- karty na stránke obce (reorganizácia webu 12/2026) ----------
// 34 sekcií obce sa rozdelí do 6 kariet na tej istej stránke (žiadne nové súbory). Bez JS a pri tlači je vidno všetko.
// Kotvy sekcií (#skoly) fungujú ďalej – otvoria kartu so sekciou; karta má vlastnú kotvu #k-<karta>.
// Každá karta vedie do 3D Dátového štúdia na rovnakú tému (oblasť štúdia = index v /data/studio/obce.json).
const KARTY: { id: string; n: string; sekcie: string[]; studio: string; studioN: string }[] = [
  { id: 'prehlad', n: 'Prehľad', sekcie: ['video', 'pocasie', 'kalendar', 'rychle-odpovede'], studio: '', studioN: 'Celá obec v 3D' },
  { id: 'ludia', n: 'Ľudia', sekcie: ['obyvatelia', 'pohyb', 'vek', 'vzdelanie', 'domacnosti'], studio: '&obl=0', studioN: 'Ľudia v 3D' },
  { id: 'zivot', n: 'Život a bývanie', sekcie: ['skoly', 'sluzby', 'odpad', 'pamiatky', 'byvanie', 'nezamestnanost', 'firmy', 'podnebie', 'kataster', 'poda'], studio: '&obl=5', studioN: 'Služby v 3D' },
  { id: 'peniaze', n: 'Peniaze', sekcie: ['hospodarenie', 'eurofondy', 'zmluvy', 'eia'], studio: '&obl=3', studioN: 'Peniaze v 3D' },
  { id: 'volby', n: 'Voľby', sekcie: ['volby', 'volby-celostatne'], studio: '&obl=9', studioN: 'Voľby v 3D' },
  { id: 'okolie', n: 'Okolie', sekcie: ['okres-cisla', 'okolie'], studio: '&v=susedia', studioN: 'Susedia na mape' },
];
const BLOKY_OBCE = ['prakticky', 'zivot', 'peniaze'];

export function kartyObce(): void {
  const nav = document.querySelector<HTMLElement>('.ob-obsah');
  const kod = document.querySelector<HTMLElement>('.ob-hero')?.dataset.kod;
  if (!nav || !kod) return;
  const el = (id: string) => document.getElementById(id);
  const karty = KARTY.map((k) => ({ ...k, sekcie: k.sekcie.filter((s) => el(s)) })).filter((k) => k.sekcie.length);
  if (karty.length < 2) return;
  const kartaSekcie = new Map(karty.flatMap((k) => k.sekcie.map((s) => [s, k.id] as const)));
  // lišta kariet nad čipmi sekcií
  const lista = document.createElement('div');
  lista.className = 'ob-karty';
  lista.setAttribute('role', 'tablist');
  lista.setAttribute('aria-label', 'Témy obce');
  lista.innerHTML = karty.map((k) => `<button type="button" role="tab" data-karta="${k.id}" aria-selected="false">${k.n}</button>`).join('') +
    `<a class="ob-karty-3d" href="/datove-studio/?o=${kod}">Celá obec v 3D</a>`;
  nav.prepend(lista);
  const odkaz3d = lista.querySelector<HTMLAnchorElement>('.ob-karty-3d')!;
  document.documentElement.classList.add('ob-karty-zap');
  BLOKY_OBCE.forEach((b) => el(b)?.setAttribute('data-karta-blok', ''));
  let akt = '';
  const zobraz = (id: string) => {
    if (id === akt) return;
    akt = id;
    const k = karty.find((x) => x.id === id) ?? karty[0];
    for (const x of karty) for (const s of x.sekcie) el(s)!.toggleAttribute('data-karta-skryta', x.id !== k.id);
    lista.querySelectorAll<HTMLButtonElement>('[role="tab"]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.karta === k.id)));
    nav.querySelectorAll<HTMLAnchorElement>('ul a[href^="#"]').forEach((a) => {
      const kk = kartaSekcie.get(a.hash.slice(1));
      a.parentElement!.hidden = !!kk && kk !== k.id;
    });
    nav.querySelectorAll<HTMLElement>('ul li.sep').forEach((s) => (s.hidden = true));
    odkaz3d.href = `/datove-studio/?o=${kod}${k.studio}`;
    odkaz3d.textContent = k.studioN;
  };
  // po prepnutí karty sa obsah začína pod lištou (pri odkaze #k-… aj z vrchu stránky)
  const posunNaObsah = (vzdy = false) => {
    const y = nav.getBoundingClientRect().top + scrollY - (document.querySelector<HTMLElement>('.top')?.offsetHeight ?? 0);
    if (vzdy || scrollY > y) scrollTo({ top: y, behavior: 'auto' });
  };
  lista.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[role="tab"]'); if (!b) return;
    zobraz(b.dataset.karta!); posunNaObsah();
    history.replaceState(null, '', `#k-${b.dataset.karta}`);
  });
  lista.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const t = [...lista.querySelectorAll<HTMLButtonElement>('[role="tab"]')], i = t.findIndex((b) => b.dataset.karta === akt);
    const n = t[(i + (e.key === 'ArrowRight' ? 1 : t.length - 1)) % t.length]; n.focus(); n.click();
  });
  // odkaz na sekciu inej karty (čip, #skoly v adrese, odkaz v texte) najprv prepne kartu
  const kartaPreHash = (h: string) => (h.startsWith('#k-') ? h.slice(3) : kartaSekcie.get(h.slice(1)));
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    const k = a && kartaPreHash(a.hash); if (k) zobraz(k);
  }, true);
  const zHashu = () => {
    const k = kartaPreHash(location.hash);
    zobraz(k ?? karty[0].id);
    if (k && !location.hash.startsWith('#k-')) requestAnimationFrame(() => el(location.hash.slice(1))?.scrollIntoView());
    else if (k) requestAnimationFrame(() => posunNaObsah(true));
  };
  addEventListener('hashchange', zHashu);
  zHashu();
}

export function obsahStranky(): void {
  const nav = document.querySelector<HTMLElement>('.ob-obsah');
  if (!nav) return;
  // čip bez cieľa na stránke (sekcia bez údajov) sa odstráni
  nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => { if (!document.getElementById(a.hash.slice(1))) a.parentElement?.remove(); });
  nav.querySelectorAll('li.sep').forEach((s) => { if (!s.previousElementSibling || s.previousElementSibling.classList.contains('sep') || !s.nextElementSibling) s.remove(); });
  const odkazy = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const ciele = odkazy.map((a) => document.getElementById(a.hash.slice(1))).filter((x): x is HTMLElement => !!x);
  const hlavicka = document.querySelector<HTMLElement>('.top');
  const mobil = () => matchMedia('(max-width: 1099px)').matches;
  odkazy.forEach((a) => a.addEventListener('click', (e) => {
    const ciel = document.getElementById(a.hash.slice(1));
    if (!ciel) return;
    e.preventDefault();
    const y = ciel.getBoundingClientRect().top + scrollY;
    // pri posune nadol sa hlavička na mobile skryje, pri posune nahor ukáže
    const hore = (mobil() && y > scrollY ? 0 : hlavicka?.offsetHeight ?? 0) + nav.offsetHeight + 10;
    scrollTo({ top: Math.max(0, y - hore), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    // sekcie mimo obrazovky majú odhadnutú výšku (content-visibility) – po dobehnutí posunu sa poloha doladí
    const dolad = () => {
      const odchylka = ciel.getBoundingClientRect().top - ((hlavicka && !document.documentElement.classList.contains('hlavicka-skryta') ? hlavicka.offsetHeight : 0) + nav.offsetHeight + 10);
      if (Math.abs(odchylka) > 6) scrollBy({ top: odchylka, behavior: 'auto' });
    };
    if ('onscrollend' in window) addEventListener('scrollend', dolad, { once: true }); else setTimeout(dolad, 700);
    history.replaceState(null, '', a.hash);
  }));
  const zoznam = nav.querySelector('ul')!;
  let akt: HTMLAnchorElement | null = null;
  const oznac = () => {
    const hranica = (hlavicka?.getBoundingClientRect().bottom ?? 0) + nav.offsetHeight + 40;
    let i = -1;
    ciele.forEach((c, j) => { if (c.offsetParent !== null && c.getBoundingClientRect().top <= hranica) i = j; });
    const a = i >= 0 ? odkazy.find((x) => x.hash === `#${ciele[i].id}`) ?? null : null;
    if (a === akt) return;
    akt?.removeAttribute('aria-current');
    akt = a;
    if (a) {
      a.setAttribute('aria-current', 'true');
      const l = a.offsetLeft - zoznam.offsetLeft - (zoznam.clientWidth - a.offsetWidth) / 2;
      zoznam.scrollTo({ left: l, behavior: 'auto' });
    }
  };
  let caka = false;
  addEventListener('scroll', () => { if (!caka) { caka = true; requestAnimationFrame(() => { caka = false; oznac(); }); } }, { passive: true });
  oznac();
}

/** Uloží obec do zoznamu naposledy pozretých (najviac 6) – hlavná stránka ho ukáže pri vyhľadávaní. */
export function ulozPoslednu(nazov: string, url: string, popis: string): void {
  try {
    const zoz: { n: string; u: string; p?: string }[] = JSON.parse(localStorage.getItem('obce-posledne') || '[]');
    const nove = [{ n: nazov, u: url, p: popis }, ...zoz.filter((x) => x.u !== url)].slice(0, 6);
    localStorage.setItem('obce-posledne', JSON.stringify(nove));
  } catch { /* bez úložiska */ }
}

/** Tlačidlo „Moja obec“ – uloží obec pre kartu na úvodnej stránke (len v tomto prehliadači). */
export function mojaObec(): void {
  const h = document.querySelector<HTMLElement>('.ob-hero');
  const tl = document.querySelector<HTMLButtonElement>('.ob-moja');
  if (!h || !tl) return;
  const citaj = () => { try { return JSON.parse(localStorage.getItem('moja-obec') || 'null'); } catch { return null; } };
  const stav = () => {
    const ano = citaj()?.u === h.dataset.url;
    tl.setAttribute('aria-pressed', String(ano));
    tl.textContent = ano ? '★ Moja obec' : '☆ Moja obec';
    tl.title = ano ? 'Uložená ako moja obec – zobrazí sa na úvodnej stránke. Kliknutím zrušíte.' : 'Uložiť ako moju obec – počasie, meniny a odkazy uvidíte na úvodnej stránke';
  };
  tl.addEventListener('click', () => {
    try {
      if (citaj()?.u === h.dataset.url) localStorage.removeItem('moja-obec');
      else localStorage.setItem('moja-obec', JSON.stringify({ n: h.dataset.nazov, u: h.dataset.url, okres: h.dataset.okres, kraj: h.dataset.kraj, poloha: h.dataset.poloha ? JSON.parse(h.dataset.poloha) : undefined }));
    } catch { /* bez úložiska */ }
    stav();
  });
  stav();
}

/** Tlač / PDF: pred tlačou rozbalí zoznamy a rozbaľovače, po tlači vráti pôvodný stav. */
export function tlac(): void {
  document.querySelector('.ob-tlac')?.addEventListener('click', () => print());
  let zatvorene: HTMLDetailsElement[] = [];
  addEventListener('beforeprint', () => {
    zatvorene = [...document.querySelectorAll<HTMLDetailsElement>('main details:not([open])')];
    zatvorene.forEach((d) => (d.open = true));
    document.documentElement.classList.add('tlacim');
  });
  addEventListener('afterprint', () => {
    zatvorene.forEach((d) => (d.open = false));
    document.documentElement.classList.remove('tlacim');
  });
}

/** Pri nadpise každej sekcie tlačidlo na zdieľanie odkazu priamo na ňu (na mobile systémové zdieľanie, inak kopírovanie). */
export function odkazySekcii(): void {
  document.querySelectorAll<HTMLElement>('main section.card[id] > h2:first-child, main .ob-dva[id] section.card > h2:first-child').forEach((h2) => {
    const sek = h2.closest<HTMLElement>('[id]');
    if (!sek?.id || h2.querySelector('.ob-zdielaj')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ob-zdielaj';
    b.title = 'Odkaz na túto časť';
    b.setAttribute('aria-label', `Odkaz na časť ${h2.textContent?.trim() ?? ''}`);
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>';
    b.addEventListener('click', async () => {
      const url = `${location.origin}${location.pathname}#${sek.id}`;
      const nazov = `${document.querySelector('.ob-hero h1')?.textContent?.trim() ?? ''} – ${h2.textContent?.trim() ?? ''}`;
      try {
        if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ title: nazov, url });
        else { await navigator.clipboard.writeText(url); b.classList.add('ok'); b.title = 'Odkaz skopírovaný'; setTimeout(() => { b.classList.remove('ok'); b.title = 'Odkaz na túto časť'; }, 1800); }
      } catch { /* zrušené */ }
    });
    h2.append(b);
  });
}

/** Stiahnutie dát obce (CSV/JSON) z objektu vloženého do stránky – bez ďalšej požiadavky na server. */
export function stiahnutieDat(): void {
  const el = document.getElementById('ob-data');
  if (!el) return;
  const d = JSON.parse(el.textContent || '{}');
  const meno = String(d.obec?.nazov ?? 'obec').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const uloz = (obsah: string, typ: string, pripona: string) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([obsah], { type: typ }));
    a.download = `${meno}-v-cislach.${pripona}`;
    document.body.append(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  };
  const csv = () => {
    const r: (string | number | null)[][] = [['oblasť', 'položka', 'hodnota']];
    for (const [k, v] of Object.entries(d.obec ?? {})) r.push(['obec', k, Array.isArray(v) ? v.join(' ') : (v as any)]);
    for (const [k, v] of Object.entries(d.ukazovatele ?? {})) r.push(['ukazovatele', k, v as number]);
    for (const [k, v] of Object.entries(d.obyvatelia_k_31_12 ?? {})) r.push(['obyvatelia k 31. 12.', k, v as number]);
    for (const [t, tab] of Object.entries(d.scitanie_2021 ?? {})) for (const [k, v] of Object.entries(tab as Record<string, number>)) r.push([`sčítanie 2021 – ${t}`, k, v]);
    const kv = d.komunalne_volby_2026;
    if (kv?.ucast) for (const [k, v] of Object.entries(kv.ucast)) r.push(['komunálne voľby 2026 – účasť', k, v as number]);
    for (const m of kv?.mandaty_podla_stran ?? []) r.push(['komunálne voľby 2026 – mandáty', m.strany, m.mandaty]);
    r.push(['zdroj', 'zdroj', d.zdroj], ['zdroj', 'stiahnuté', d.stiahnute]);
    const pole = (x: unknown) => { const s = x == null ? '' : String(x); return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
    // bodkočiarka a BOM – Excel so slovenským nastavením otvorí súbor správne
    return '﻿' + r.map((x) => x.map(pole).join(';')).join('\r\n');
  };
  document.querySelectorAll<HTMLButtonElement>('[data-stiahni]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.stiahni === 'json') uloz(JSON.stringify(d, null, 2), 'application/json', 'json');
    else uloz(csv(), 'text/csv;charset=utf-8', 'csv');
  }));
}
