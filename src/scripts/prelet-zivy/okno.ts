// Okno živého preletu: skutočná krajina z úradných leteckých snímok, oblet pamiatok, mužský hlas, hudba a popisky.
// Svet (Three.js) aj zvuk sa načítajú až po otvorení. Údaje pripravuje src/lib/prelety-obce.ts.
import type { Zivy as Svet } from './svet';
import '../../styles/prelet-zivy.css';
import { os, type DataPreletu } from './os';
const G = Math.PI / 180, mix = (a: number, b: number, q: number) => a + (b - a) * q, ease = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * x * (x * (x * 6 - 15) + 10); };
const IK = { hraj: '<path d="M8 5.2v13.6L19 12z"/>', stoj: '<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/>', zvuk: '<path d="M4 9v6h4l5 4V5L8 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" class="c"/>', ticho: '<path d="M4 9v6h4l5 4V5L8 9zM16.5 9.5l5 5M21.5 9.5l-5 5" class="c"/>', cela: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" class="c"/>', x: '<path d="m6 6 12 12M18 6 6 18" class="c"/>' };
const ik = (k: keyof typeof IK) => `<svg viewBox="0 0 24 24" aria-hidden="true">${IK[k]}</svg>`;
const cas = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

let otvorene: (() => void) | null = null;
export async function otvorZivy(d: DataPreletu, von?: { nadpis?: HTMLElement; poZavreti?: () => void; dalej?: { n: string; f: () => void }; strana?: boolean }) {
  otvorene?.();
  const O = os(d), D = document.createElement('dialog'), malo = innerWidth <= 760, stop = new AbortController(); D.className = 'pz'; D.setAttribute('aria-label', `${d.n} z výšky`);
  D.innerHTML = `<div class="pz-telo"><div class="pz-scena"><canvas></canvas><div class="pz-tien"></div><div class="pz-piny" aria-hidden="true"></div><div class="pz-uvod" aria-hidden="true"><i></i><b translate="no"></b><span></span></div><div class="pz-popis"><b translate="no"></b><span></span></div><p class="pz-kredit">Snímky: GKÚ Bratislava, NLC (CC BY 4.0). Budovy: © OpenStreetMap. Terén: Terrain Tiles. Steny a výšky domov sú dokreslené.${d.k ? ' Hlas: umelá inteligencia.' : ''}</p><div class="pz-tma"></div><div class="pz-cakaj" role="status"><b translate="no"></b><span>Načítavam letecké snímky</span><progress max="1" value="0"></progress></div><button type="button" class="pz-velke" data-a="hraj" aria-label="Prehrať" hidden>${ik('hraj')}</button><button type="button" class="pz-x" data-a="zavri" aria-label="Zavrieť">${ik('x')}</button></div>
  <div class="pz-ovl"><button type="button" data-a="hraj" aria-label="Pozastaviť" disabled>${ik('stoj')}</button><span class="pz-cas">0:00 / ${cas(O.T)}</span><input type="range" min="0" max="${O.T.toFixed(1)}" step="0.1" value="0" aria-label="Čas preletu" disabled><button type="button" data-a="zvuk" aria-label="Vypnúť zvuk" aria-pressed="true">${ik('zvuk')}</button><button type="button" data-a="cela" aria-label="Na celú obrazovku">${ik('cela')}</button></div>
  <div class="pz-text"><h2 translate="no"></h2><div class="pz-akcie"><button type="button" data-a="zdielaj">Zdieľať</button></div><div class="pz-cipy" role="group" aria-label="Zastávky preletu"></div></div></div>`;
  const $ = <E extends HTMLElement = HTMLElement>(s: string) => D.querySelector<E>(s)!, plocha = $<HTMLCanvasElement>('canvas'), scena = $('.pz-scena'), velke = $<HTMLButtonElement>('.pz-velke'), tl = $<HTMLButtonElement>('.pz-ovl [data-a=hraj]'), posuv = $<HTMLInputElement>('input'), cakaj = $('.pz-cakaj'), popis = $('.pz-popis'), uvod = $('.pz-uvod');
  $('h2').textContent = `${d.n} z výšky`; $('.pz-cakaj b').textContent = d.n; $('.pz-uvod b').textContent = d.n; $('.pz-uvod span').textContent = d.pod;
  const akcie = $('.pz-akcie'); if (von?.strana) { const a = document.createElement('a'); a.href = d.u; a.textContent = 'Všetky čísla obce'; akcie.append(a); } if (von?.dalej) { const b = document.createElement('button'); b.type = 'button'; b.dataset.a = 'dalej'; b.className = 'pz-hl'; b.textContent = von.dalej.n; akcie.append(b); }
  const cipy = d.z.map((z, i) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.z = String(i); b.textContent = z.n; b.translate = false; $('.pz-cipy').append(b); return b; });
  const piny = d.z.map((z) => { const e = document.createElement('div'), b = document.createElement('b'); b.textContent = z.n; e.append(b, document.createElement('i')); $('.pz-piny').append(e); return e; });
  document.body.append(D); D.showModal(); document.documentElement.classList.add('pz-otvorene');

  // zvuk: hlas aj hudba bežia podľa času preletu, pri pauze a posune sa plánujú znova
  let zvuk = (() => { try { return localStorage.getItem('video-zvuk') !== 'nie'; } catch { return true; } })(), ac: AudioContext | null = null, hlavny: GainNode | null = null, hudba: GainNode | null = null, zdroje: AudioBufferSourceNode[] = [], hlas: AudioBuffer | null = null, koniec: AudioBuffer | null = null, hud: AudioBuffer | null = null;
  try { ac = new AudioContext(); hlavny = ac.createGain(); hlavny.connect(ac.destination); hudba = ac.createGain(); hudba.connect(hlavny); void ac.resume(); } catch { ac = null; }
  const sklad = async (u: string) => { try { const r = await fetch(u, { signal: stop.signal }); return r.ok && ac ? await ac.decodeAudioData(await r.arrayBuffer()) : null; } catch { return null; } };
  const zvuky = Promise.all([d.k ? sklad(`/hlas/obce/${d.k}.m4a`) : null, d.k ? sklad('/hlas/obce/0.m4a') : null, sklad('/hlas/obce/hudba.m4a')]).then(([a, b, c]) => { hlas = a; koniec = b; hud = c; });
  const vety = () => [...(d.h ?? []).map(([a, b], i) => ({ od: i ? O.z[i - 1]?.a + 0.7 : 1.6, a, dl: b - a, b: hlas })), ...(koniec ? [{ od: O.zaver + 1.4, a: 0, dl: koniec.duration, b: koniec }] : [])];
  const umlc = () => { for (const s of zdroje) try { s.stop(); } catch { /* už skončil */ } zdroje = []; };
  const spusti = (t: number) => {
    umlc(); if (!ac || !hlavny || !hudba) return; const n = ac.currentTime + 0.06, pusti = (b: AudioBuffer, kedy: number, od: number, dl: number, kam: AudioNode, dokola = false) => { const s = ac!.createBufferSource(); s.buffer = b; s.loop = dokola; s.connect(kam); s.start(kedy, od, dl); zdroje.push(s); };
    const V = vety().filter((v) => v.b && v.od + v.dl > t); for (const v of V) { const po = Math.max(0, t - v.od); pusti(v.b!, n + Math.max(0, v.od - t), v.a + po, v.dl - po, hlavny); }
    const g = hudba.gain, H = 0.5, L = 0.17; g.cancelScheduledValues(0); g.setValueAtTime(0, n); g.linearRampToValueAtTime(V.some((v) => v.od <= t) ? L : H, n + 0.6);
    for (const v of V) { const a = n + v.od - t, b = a + v.dl; if (a > n + 0.7) { g.setValueAtTime(H, a - 0.5); g.linearRampToValueAtTime(L, a); } if (b > n + 0.7) { g.setValueAtTime(L, b); g.linearRampToValueAtTime(H, b + 0.9); } }
    if (O.T - 1.8 > t) { g.setValueAtTime(H, n + O.T - 1.8 - t); g.linearRampToValueAtTime(0, n + O.T - t); }
    if (hud) pusti(hud, n, t % hud.duration, O.T - t, hudba, true);
  };
  const ukazZvuk = () => { const b = $<HTMLButtonElement>('[data-a=zvuk]'); b.innerHTML = ik(zvuk ? 'zvuk' : 'ticho'); b.setAttribute('aria-pressed', String(zvuk)); b.setAttribute('aria-label', zvuk ? 'Vypnúť zvuk' : 'Zapnúť zvuk'); if (hlavny) hlavny.gain.value = zvuk ? 1 : 0; }; ukazZvuk();

  // premietanie
  let Z: Svet | null = null, t = 0, hra = false, posl = 0, snim = 0, pomer = Math.min(devicePixelRatio || 1, malo ? 1.5 : 1.5), kresli = (_: number) => {}, dobre = 0, pomale = 0;
  const tlacidla = () => { tl.innerHTML = ik(hra ? 'stoj' : 'hraj'); tl.setAttribute('aria-label', hra ? 'Pozastaviť' : 'Prehrať'); velke.hidden = hra || !Z || !!cakaj.isConnected; };
  const hraj = () => { if (!Z || cakaj.isConnected) return; if (t >= O.T - 0.05) t = 0; void ac?.resume(); hra = true; posl = performance.now(); spusti(t); tlacidla(); }, pauza = () => { hra = false; umlc(); tlacidla(); }, chod = (x: number) => { t = Math.min(O.T, Math.max(0, x)); if (hra) spusti(t); kresli(t); };
  const rozmer = () => { const r = scena.getBoundingClientRect(); if (Z && r.width) { Z.rozmer(Math.round(r.width), Math.round(r.height), pomer); scena.style.setProperty('--v', `${Math.max(r.width / 160, 3.2)}px`); kresli(t); } }, sleduj = new ResizeObserver(rozmer);
  const krok = (n: number) => {
    snim = requestAnimationFrame(krok); if (!hra) return; const dt = n - posl; posl = n; t += Math.min(0.25, dt / 1000); if (dt > 42) pomale++; else dobre++; if (pomale + dobre > 45) { if (pomale > 22 && pomer > 0.6) { pomer *= 0.8; rozmer(); } pomale = dobre = 0; }
    if (t >= O.T) { t = O.T; pauza(); } kresli(t);
  };
  let hotovo = false;
  const zavri = () => { if (hotovo) return; hotovo = true; otvorene = null; hra = false; stop.abort(); umlc(); cancelAnimationFrame(snim); sleduj.disconnect(); Z?.zahod(); void ac?.close(); document.removeEventListener('visibilitychange', skryte); document.documentElement.classList.remove('pz-otvorene'); D.remove(); von?.poZavreti?.(); }, skryte = () => { if (document.hidden && hra) pauza(); };
  otvorene = zavri; D.addEventListener('close', zavri); document.addEventListener('visibilitychange', skryte);
  D.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-a], [data-z]'), a = b?.dataset.a; if (e.target === D) return D.close(); if (e.target === plocha && !cakaj.isConnected) return hra ? pauza() : hraj(); if (!b) return;
    if (b.dataset.z) { chod(O.z[Number(b.dataset.z)].a + 0.05); hraj(); } else if (a === 'zavri') { if (document.fullscreenElement) void document.exitFullscreen(); D.close(); } else if (a === 'hraj') hra ? pauza() : hraj(); else if (a === 'dalej') von!.dalej!.f();
    else if (a === 'zvuk') { zvuk = !zvuk; try { localStorage.setItem('video-zvuk', zvuk ? 'ano' : 'nie'); } catch { /* bez pamäte */ } ukazZvuk(); }
    else if (a === 'cela') { const telo = $('.pz-telo'); if (document.fullscreenElement) void document.exitFullscreen(); else if (telo.requestFullscreen) void telo.requestFullscreen().catch(() => {}); else D.classList.toggle('pz-max'); }
    else if (a === 'zdielaj') { const url = `${location.origin}/videozona/?m=${encodeURIComponent(d.u)}&prelet=1`; if (navigator.share && malo) void navigator.share({ title: `${d.n} z výšky`, url }).catch(() => {}); else void navigator.clipboard?.writeText(url).then(() => { b.textContent = 'Odkaz skopírovaný'; setTimeout(() => (b.textContent = 'Zdieľať'), 2200); }).catch(() => {}); }
  });
  D.addEventListener('keydown', (e) => { if (e.key === ' ' && !(e.target as HTMLElement).closest('button, a')) { e.preventDefault(); hra ? pauza() : hraj(); } });
  posuv.addEventListener('input', () => chod(Number(posuv.value)));

  const zle = (s: string) => { cakaj.classList.add('pz-zle'); $('.pz-cakaj span').textContent = s; $('.pz-cakaj progress').remove(); };
  try {
    const probe = document.createElement('canvas').getContext('webgl2'); if (!probe) return zle('Tento prehliadač nevie zobraziť 3D prelet. Skúste iný prehliadač alebo počítač.'); probe.getExtension('WEBGL_lose_context')?.loseContext();
    const [{ Zivy }, { najdiZdroj, stahovac, kopie, vZahranici }] = await Promise.all([import('./svet'), import('./snimky')]); if (hotovo) return;
    const R = 6378137, y = R * Math.log(Math.tan(Math.PI / 4 + (d.s[0] * G) / 2)), x = R * d.s[1] * G, zd = d.o && (await vZahranici()) ? null : await najdiZdroj(x, y), foto = zd ? stahovac(zd, stop.signal) : d.o ? kopie(d.o, stop.signal) : null; if (hotovo) return; if (!foto) {
      if (!(await vZahranici())) return zle('Úrad geodézie teraz letecké snímky neposiela. Skúste to, prosím, neskôr.');
      zle('Tento prelet zatiaľ ide len na Slovensku, lebo úrad geodézie posiela letecké snímky len tam. Tieto prelety miest si pozriete odkiaľkoľvek:');
      const n = document.createElement('nav'); n.className = 'pz-filmy'; n.setAttribute('aria-label', 'Prelety miest'); for (const [s, m] of FILMY) { const a = document.createElement('a'); a.href = `/videozona/?prelet=/${s}/`; a.textContent = m; n.append(a); } cakaj.append(n); return;
    }
    if (!zd) $('.pz-kredit').append(' Vzdialené okolie: Sentinel-2 cloudless, EOX (obsahuje upravené údaje Copernicus Sentinel 2016).');
    const tj = (await fetch('https://tiles.openfreemap.org/planet', { signal: stop.signal }).then((r) => r.json())) as { tiles: string[] };
    Z = new Zivy(plocha, d.s, { dlazdica: (z, a, b) => tj.tiles[0].replace('{z}', `${z}`).replace('{x}', `${a}`).replace('{y}', `${b}`), vyska: (z, a, b) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${a}/${b}.png`, foto }, malo ? { px: 512, siet: 64, dal: 512, okruh: 420 } : { px: 1024, siet: 110, dal: 1024, okruh: 520 });
    const pr = $<HTMLProgressElement>('.pz-cakaj progress'); await Promise.all([Z.postav(d.z.map((z) => ({ n: z.n, p: z.p, druh: z.d, veza: z.v, helma: z.f, ruina: !!z.r, drevo: !!z.w })), (q) => { pr.value = q; }), zvuky]); if (hotovo) return;
    if (Z.chyby > Z.poziadavky * 0.3) return zle('Letecké snímky sa nepodarilo načítať celé. Skúste to, prosím, neskôr.');
    kresli = kamera(Z, d, O, { uvod, popis, piny, cipy, scena, tma: $('.pz-tma'), cas: $('.pz-cas'), posuv });
    rozmer(); sleduj.observe(scena); cakaj.remove(); tl.disabled = posuv.disabled = false; (window as any).__prelet = { chod, hraj, pauza, Z, O, stav: () => ({ t, hra, pomer, zdroje: zdroje.length }) };
    snim = requestAnimationFrame(krok); if (!ac || ac.state === 'running' || !zvuk) hraj(); else { kresli(0.7); tlacidla(); }
  } catch (e) { if (!hotovo) { console.warn(e); zle('Prelet sa nepodarilo načítať. Skontrolujte pripojenie a skúste to znova.'); } }
}

const FILMY = [['bratislava', 'Bratislava'], ['trnava', 'Trnava'], ['trencin', 'Trenčín'], ['nitra', 'Nitra'], ['zilina', 'Žilina'], ['banska-bystrica', 'Banská Bystrica']];
type Prvky = { uvod: HTMLElement; popis: HTMLElement; piny: HTMLElement[]; cipy: HTMLElement[]; scena: HTMLElement; tma: HTMLElement; cas: HTMLElement; posuv: HTMLInputElement };
function kamera(Z: Svet, d: DataPreletu, O: ReturnType<typeof os>, E: Prvky) {
  const Q = d.z.map((z) => { const v = Z.vrchy.get(z.n), [x, y] = Z.xz(z.p), h = Z.h(x, y), o = v ?? { x, z: y, y: h, top: h + 14, r: 22, vx: x, vz: y }, r = Math.min(46, Math.max(17, o.r + 4)); return { ...o, r, S: v ? Math.min(2.15, Math.max(1.5, 54 / r)) : 1.35 }; });
  type K = { x: number; z: number; y: number; vzd: number; el: number }; const pre: K = { x: 0, z: 0, y: Z.h(0, 0), vzd: 1500, el: 50 * G }, uz: { t: number; k: K; i: number }[] = [{ t: 0, k: { ...pre, vzd: 1750, el: 54 * G }, i: -1 }, { t: O.U - (Q.length ? O.PR : 0), k: { ...pre, vzd: Q.length ? 1150 : 900, el: 46 * G }, i: -1 }];
  Q.forEach((q, i) => { const k: K = { x: q.x, z: q.z, y: q.y + (q.top - q.y) * q.S * 0.47, vzd: 108 + q.r * q.S * 3.05, el: 40 * G }; uz.push({ t: O.z[i].a, k, i }, { t: O.z[i].b, k: { ...k, vzd: k.vzd * 0.92, el: 37 * G }, i }); }); uz.push({ t: O.T, k: { ...pre, vzd: 1700, el: 52 * G }, i: -1 });
  let ktora = -2;
  return (t: number) => {
    let j = 0; while (j < uz.length - 2 && t >= uz[j + 1].t) j++; const a = uz[j], b = uz[j + 1], stat = a.i === b.i && a.i >= 0, r0 = Math.min(1, (t - a.t) / (b.t - a.t)), q = stat ? r0 : ease(r0), nad = !stat && a.i >= 0 && b.i >= 0 ? Math.sin(Math.PI * q) * Math.min(900, Math.hypot(a.k.x - b.k.x, a.k.z - b.k.z) * 0.5) : 0, W = E.scena.clientWidth, H = E.scena.clientHeight, uzke = Math.max(1, 1.5 / (W / H)) ** 0.75;
    const k = { x: mix(a.k.x, b.k.x, q), z: mix(a.k.z, b.k.z, q), y: mix(a.k.y, b.k.y, q), vzd: (Math.exp(mix(Math.log(a.k.vzd), Math.log(b.k.vzd), q)) + nad) * uzke, el: mix(a.k.el, b.k.el, q), az: 0.4 + 15 * G * t }, i = stat ? a.i : q < 0.5 ? a.i : b.i;
    let L; if (i >= 0) { const o = Q[i], s = stat ? 1 : q < 0.5 ? 1 - ease(q * 2) : ease(q * 2 - 1); L = { x: o.x, z: o.z, y: o.y, r: o.r, S: 1 + (o.S - 1) * s }; }
    Z.snimka(k, L); const al = (od: number, po: number) => Math.min(1, Math.max(0, Math.min((t - od) / 0.45, (po - t) / 0.45)));
    E.uvod.style.opacity = String(al(0.4, O.U - (Q.length ? O.PR - 0.6 : 0))); const n = O.z.findIndex((z) => t > z.a - 1 && t < z.b + 0.6); E.popis.style.opacity = String(n < 0 ? 0 : al(O.z[n].a - 0.8, O.z[n].b + 0.4));
    if (n !== ktora) { ktora = n; if (n >= 0) { E.popis.querySelector('b')!.textContent = d.z[n].n; E.popis.querySelector('span')!.textContent = d.z[n].t; } E.cipy.forEach((c, m) => c.setAttribute('aria-pressed', String(m === n))); }
    E.piny.forEach((e, m) => { const o = Q[m], [x, y, z] = Z.bod(o.vx, o.top, o.vz), A = O.z[m].a, pr = Math.max(al(4.2, O.U - 1.4), al(O.zaver + 1, O.T + 9)), v = Math.max(pr, al(A - 0.6, A + 3.2)); e.style.opacity = z < 1 && x * W > 84 && x * W < W - 84 && y * H > 92 && y < 0.86 ? String(v) : '0'; e.classList.toggle('m', pr > 0); e.style.transform = `translate(${x * W}px,${y * H}px)`; });
    E.tma.style.opacity = String(1 - Math.min(1, Math.max(0, t / 0.6), Math.max(0, (O.T - t) / 0.9 + 0.35))); E.posuv.value = String(t); E.cas.textContent = `${cas(t)} / ${cas(O.T)}`;
  };
}
