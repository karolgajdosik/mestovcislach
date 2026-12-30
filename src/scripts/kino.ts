// Premietačka Videozóny: prehráva filmy z src/scripts/filmy.ts na plátno, k tomu hudbu (hudba.ts) a hovorené slovo (public/hlas),
// a vie film nahrať ako súbor. Čas filmu určuje prehliadač, zvuk sa po posunutí alebo zaseknutí naplánuje znova od toho istého miesta.
import { Hudba } from './hudba';
import { Platno } from './film-platno';
import { nacitajObce, type Premietanie } from './filmy';

export type Snimka = { nazov: string; subor: string; hlas?: string; nacitaj: (P: Platno, postup?: (q: number) => void) => Promise<Premietanie> };
export type Format = '16x9' | '9x16';
type Udalosti = { stav: (hra: boolean) => void; cas: (t: number, trv: number) => void; postup?: (q: number) => void; koniec: () => void; zvuk: (zapnuty: boolean) => void };
const VELKOST: Record<Format, [number, number]> = { '16x9': [1600, 900], '9x16': [1080, 1920] };

export class Kino {
  t = 0; hra = false; zvuk = false; film: Snimka | null = null;
  private P: Platno | null = null; private F: Premietanie | null = null; private pred = 0; private meranie = [0, 0];
  private ac: AudioContext | null = null; private von: GainNode | null = null; private hudba: Hudba | null = null; private rec: AudioBufferSourceNode[] = [];
  private hlasy = new Map<string, Promise<AudioBuffer | null>>(); private poradie = 0; private beh = 0; private planovane = 0;

  constructor(private platno: HTMLCanvasElement, private ram: HTMLElement, private u: Udalosti) {
    new ResizeObserver(() => { if (this.P) { this.velkost(); this.kresli(); } }).observe(ram);
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.ticho(); else if (this.hra) this.ozvuc(); });
  }
  get trv() { return this.F?.trv ?? 0; }
  get maRec() { return !!this.F?.rec; }
  get zastavky() { return this.F?.zastavky ?? []; }
  /** Prelet sa dá počas hrania aj pauzy pootočiť ťahaním. */
  otoc(dx: number, dy: number) { if (!this.F?.otoc) return false; this.F.otoc(dx, dy); if (!this.hra) this.kresli(); return true; }

  private velkost() {
    const r = this.ram.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), naVysku = r.height > r.width, max = naVysku ? 1080 : 1600;
    const w = Math.round(Math.min(max, r.width * d)), h = Math.round((w * r.height) / Math.max(1, r.width));
    if (w > 10 && (w !== this.P!.W || h !== this.P!.H)) this.P!.rozmer(w, h);
  }
  private kresli() { this.F?.snimka(Math.min(this.t, this.F.trv - 0.02)); }

  /** Načíta film a ukáže ho od času t; hrať začne len na požiadanie. */
  async pusti(f: Snimka, hraj: boolean, t = 0) {
    const moje = ++this.poradie; this.pauza();
    const obce = await nacitajObce(); if (moje !== this.poradie) return false;
    this.P ??= await Platno.vytvor(this.platno, obce.map((o) => [o.lo, o.la]));
    this.velkost();
    const F = await f.nacitaj(this.P, (q) => { if (moje === this.poradie) this.u.postup?.(q); }); if (moje !== this.poradie) { F.zrus?.(); return false; }
    this.F?.zrus?.(); this.P.kvalita = 1; this.F = F; this.film = f; this.t = t; this.kresli(); this.u.cas(t, F.trv);
    if (hraj) this.hraj();
    return true;
  }
  hraj() {
    if (!this.F || this.hra) return;
    if (this.t >= this.F.trv - 0.05) this.t = 0;
    this.hra = true; this.pred = performance.now(); this.meranie = [0, 0]; this.ozvuc(); this.u.stav(true);
    cancelAnimationFrame(this.planovane); this.planovane = requestAnimationFrame(this.slucka);
  }
  pauza() { if (!this.hra) return; this.hra = false; cancelAnimationFrame(this.planovane); this.ticho(); this.u.stav(false); }
  prepni() { if (this.hra) this.pauza(); else this.hraj(); }
  skoc(t: number) { if (!this.F) return; this.t = Math.min(this.F.trv - 0.05, Math.max(0, t)); this.kresli(); this.u.cas(this.t, this.F.trv); if (this.hra) this.ozvuc(); }

  private slucka = (teraz: number) => {
    if (!this.hra || !this.F) return;
    const dt = (teraz - this.pred) / 1000; this.pred = teraz;
    // po zaseknutí alebo návrate na kartu sa pokračuje tam, kde divák skončil
    if (dt > 0.5) this.ozvuc(); else this.t += Math.max(0, dt);
    if (this.t >= this.F.trv) { this.t = this.F.trv; this.kresli(); this.u.cas(this.t, this.F.trv); this.pauza(); this.u.koniec(); return; }
    this.kresli(); this.u.cas(this.t, this.F.trv);
    // slabšia grafika: mapa sa kreslí menšia, aby bol pohyb plynulý
    this.meranie[0] += Math.min(0.5, dt); if (++this.meranie[1] >= 40) { if (this.meranie[0] / this.meranie[1] > 0.036 && this.P!.kvalita > 0.45) { this.P!.kvalita *= 0.75; this.P!.rozmer(this.P!.W, this.P!.H); } this.meranie = [0, 0]; }
    this.planovane = requestAnimationFrame(this.slucka);
  };

  // ---------- zvuk ----------
  private hlas(url: string, ac: BaseAudioContext) {
    let p = this.hlasy.get(url); if (!p) { p = fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => ac.decodeAudioData(b)).catch(() => { this.hlasy.delete(url); return null; }); this.hlasy.set(url, p); } return p;
  }
  /** Volať z kliknutia: prehliadač dovolí zvuk až po dotyku používateľa. */
  nastavZvuk(z: boolean) {
    this.zvuk = z; this.u.zvuk(z);
    if (z && !this.ac) { this.ac = new AudioContext(); this.von = this.ac.createGain(); this.von.connect(this.ac.destination); this.hudba = new Hudba(this.ac); this.hudba.vystup.connect(this.von); }
    if (z) { void this.ac!.resume(); if (this.hra) this.ozvuc(); } else this.ticho();
  }
  private ticho() { this.hudba?.zastav(); this.rec.forEach((s) => { try { s.stop(); } catch { /* už skončil */ } }); this.rec = []; }
  /** reč: film s hlasom ju má od začiatku, prelet ju má rozdelenú na kúsky podľa zastávok */
  private kusy(film: Snimka, F: Premietanie, b: AudioBuffer) { return film.hlas ? [{ t: 0, od: 0, do: b.duration }] : F.rec?.kusy ?? []; }
  private naplanuj(ac: BaseAudioContext, b: AudioBuffer, kam: AudioNode, zac: number, od: number, film: Snimka, F: Premietanie) {
    return this.kusy(film, F, b).filter((k) => k.t + k.do - k.od > od + 0.05).map((k) => { const s = ac.createBufferSource(), pred = Math.max(0, od - k.t); s.buffer = b; s.connect(kam); s.start(zac + Math.max(0, k.t - od), k.od + pred, k.do - k.od - pred); return s; });
  }
  private ozvuc() {
    this.ticho(); if (!this.zvuk || !this.ac || !this.F || !this.film) return;
    const { ac, film, F } = this, moje = this.poradie, url = film.hlas ?? F.rec?.s, sHlasom = !!url;
    void ac.resume(); this.hudba!.vystup.gain.value = sHlasom ? 0.3 : 0.75; this.hudba!.hraj(this.t, F.trv, Math.ceil(F.trv / 4), 4);
    const beh = ++this.beh; if (url) void this.hlas(url, ac).then((b) => { if (!b || !this.hra || !this.zvuk || moje !== this.poradie || beh !== this.beh) return; this.rec = this.naplanuj(ac, b, this.von!, ac.currentTime + 0.03, this.t, film, F); });
  }

  // ---------- nahrávanie ----------
  static vieNahrat = () => typeof MediaRecorder !== 'undefined' && 'captureStream' in HTMLCanvasElement.prototype;
  /** Prehrá film na skrytom plátne a vráti súbor. Trvá toľko, koľko film. */
  async nahraj(format: Format, priebeh: (q: number, c: HTMLCanvasElement) => void, zrusene: () => boolean): Promise<File | null> {
    const film = this.film; if (!film) return null; this.pauza();
    const c = document.createElement('canvas'); [c.width, c.height] = VELKOST[format];
    const ac = new AudioContext(), ciel = ac.createMediaStreamDestination(), hudba = new Hudba(ac), obce = await nacitajObce(), P = await Platno.vytvor(c, obce.map((o) => [o.lo, o.la]));
    let F: Premietanie | null = null;
    try {
      F = await film.nacitaj(P); const url = film.hlas ?? F.rec?.s, b = url ? await this.hlas(url, ac) : null; F.snimka(0); hudba.vystup.gain.value = b ? 0.3 : 0.75; hudba.vystup.connect(ciel);
      const typ = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find((x) => MediaRecorder.isTypeSupported(x)); if (!typ) throw new Error('format');
      const prud = c.captureStream(30); prud.addTrack(ciel.stream.getAudioTracks()[0]);
      const m = new MediaRecorder(prud, { mimeType: typ, videoBitsPerSecond: 9e6, audioBitsPerSecond: 128000 }), kusy: Blob[] = []; m.ondataavailable = (e) => { if (e.data.size) kusy.push(e.data); };
      const hotovo = new Promise<void>((ok, zle) => { m.onstop = () => ok(); m.onerror = () => zle(new Error('nahravanie')); });
      await ac.resume(); m.start(1000); hudba.hraj(0, F.trv, Math.ceil(F.trv / 4), 4); const zac = ac.currentTime + 0.05; if (b) this.naplanuj(ac, b, ciel, zac, 0, film, F);
      await new Promise<void>((ok) => { const krok = () => { const t = ac.currentTime - zac; if (t >= F!.trv || zrusene()) { ok(); return; } F!.snimka(Math.max(0, t)); priebeh(t / F!.trv, c); requestAnimationFrame(krok); }; requestAnimationFrame(krok); });
      m.stop(); await hotovo; hudba.zastav(); if (zrusene()) return null;
      const mp4 = typ.startsWith('video/mp4'); return new File(kusy, `mestovcislach-${film.subor}${format === '9x16' ? '-na-vysku' : ''}.${mp4 ? 'mp4' : 'webm'}`, { type: mp4 ? 'video/mp4' : 'video/webm' });
    } finally { F?.zrus?.(); P.zrus(); void ac.close(); }
  }
}
