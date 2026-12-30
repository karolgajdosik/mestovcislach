// Dlhšie video na šírku pre YouTube z filmov Videozóny (src/lib/filmy-zoznam.ts), každá snímka sa vypočíta presne (1920 × 1080, 30 za sekundu).
// Pri bežiacom `npx astro dev --port 4400`: NODE_PATH=$(npm root -g) node socialne/film-youtube.mjs <id> [snimka <čas>]
//   →  socialne/filmy/<id>/{video.mp4,obal.jpg}   (texty, poradie filmov a obal sú v DIELY; „snimka“ uloží len jeden záber do /tmp)
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
// filmy = kapitoly; obal: [veľký text, druhý riadok, film, čas záberu]
export const DIELY = {
  ludia: { filmy: ['polovica', 'rast', 'narodeni', 'vek'], obal: ['Kde sme', 'a kam ideme?', 'polovica', 20] },
  krajina: { filmy: ['vyska', 'lesy', 'horucavy', 'mraz'], obal: ['Od rovín', 'až pod Tatry', 'vyska', 16] },
  mesta: { filmy: ['vznik', 'preteky', 'volby'], obal: ['1 000 rokov', 'slovenských obcí', 'vznik', 18] },
  cesty: { filmy: ['vlaky', 'cyklotrasy', 'triedenie'], obal: ['Vlaky, bicykle', 'a triedenie', 'vlaky', 16] },
};
const tu = import.meta.dirname, [id, rezim, cas] = process.argv.slice(2), D = DIELY[id];
if (!D) throw new Error(`Použitie: node socialne/film-youtube.mjs <${Object.keys(DIELY).join('|')}>`);
const FPS = 30, PRELET = 0.6, KONIEC = 5, W = 1920, H = 1080, ADRESA = process.env.ADRESA ?? 'http://localhost:4400';
const dir = path.join(tu, 'filmy', id), tmp = fs.mkdtempSync('/tmp/film-'); fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });

async function strana() {
  const p = await b.newPage(); p.on('pageerror', (e) => { console.error(e.message); process.exitCode = 1; });
  await p.route('**/@vite/client*', (r) => r.abort()); await p.goto(`${ADRESA}/podmienky-pouzivania/`);
  await p.evaluate(async ([filmy, W, H, PRELET, KONIEC]) => {
    const { Platno, css } = await import('/src/scripts/film-platno.ts'), F = await import('/src/scripts/filmy.ts'), { FILMY } = await import('/src/lib/filmy-zoznam.ts'), obce = await F.nacitajObce();
    const c = document.createElement('canvas'); c.width = W; c.height = H; const P = await Platno.vytvor(c, obce.map((o) => [o.lo, o.la])); P.rozmer(W, H);
    const casti = []; let od = 0;
    for (const x of filmy) { const f = FILMY.find((q) => q.id === x), film = await F.pribeh(P, f); casti.push({ x, od, trv: f.trv, nazov: f.nazov, film }); od += f.trv; }
    const posl = casti.at(-1), trv = od + KONIEC;
    const koniec = (t) => { // mapa z posledného filmu ostane v pozadí, výzva je veľká a v strede
      posl.film.snimka(posl.trv - 0.02); const { g, U } = P, a = Math.min(1, t / 0.7); g.globalAlpha = 0.86 * a; g.fillStyle = '#060a15'; g.fillRect(0, 0, W, H); g.globalAlpha = a;
      P.text('Ako je na tom vaša obec?', W / 2, H * 0.43, 96 * U, { kam: 'center', vaha: 700 });
      P.font(64 * U, 700); const s = ['mesto', 'v', 'číslach.sk'], w = s.map((q) => g.measureText(q).width); let x = (W - w[0] - w[1] - w[2]) / 2; s.forEach((q, i) => { P.text(q, x, H * 0.55, 64 * U, { vaha: 700, farba: i === 1 ? '#ff3b4e' : '#eef3fb' }); x += w[i]; });
      P.text('Nájdete tam všetky slovenské mestá a obce.', W / 2, H * 0.63, 34 * U, { kam: 'center', vaha: 500, farba: '#a9b9d4' }); g.globalAlpha = 1; };
    const k2 = document.createElement('canvas'); k2.width = W; k2.height = H; const g2 = k2.getContext('2d');
    window.D = { trv, casti: casti.map(({ x, od, trv, nazov }) => ({ x, od, trv, nazov })), snimka(t) {
      if (t >= od) koniec(t - od); else { const i = casti.findLastIndex((q) => t >= q.od), q = casti[i], v = t - q.od;
        if (i && v < PRELET) { const m = casti[i - 1]; m.film.snimka(m.trv - 0.02); g2.drawImage(c, 0, 0); } q.film.snimka(v);
        if (i && v < PRELET) { P.g.globalAlpha = 1 - v / PRELET; P.g.drawImage(k2, 0, 0); P.g.globalAlpha = 1; } }
      return c.toDataURL('image/jpeg', 0.96).slice(23);
    }, async obal(riadky, film, t) { const f = FILMY.find((q) => q.id === film), o = {}; for (const k of ['text', 'popisy', 'zavoj', 'odsek']) o[k] = P[k];
      P.text = () => 0; P.popisy = () => {}; P.zavoj = () => {}; P.odsek = () => 0; (await F.pribeh(P, { ...f, vety: [] })).snimka(t); Object.assign(P, o); P.zavoj(1.15); P.g.shadowColor = 'rgba(4,8,18,.95)'; P.g.shadowBlur = 46;
      const { g, U } = P; riadky.forEach((r, i) => P.text(r, 84 * U, H * (0.42 + i * 0.17), 150 * U, { vaha: 700, farba: i ? '#ffd23f' : '#fff', sirka: W * 0.9 })); P.text('Slovensko v číslach', 84 * U, H * 0.2, 50 * U, { vaha: 700, farba: css([0.24, 0.84, 1]) }); g.shadowBlur = 0; return c.toDataURL('image/jpeg', 0.9).slice(23); },
    async zvuk() { // hudba beží plynulo cez celé video, hlas každej kapitoly na svojom mieste
      const { Hudba } = await import('/src/scripts/hudba.ts'), ac = new OfflineAudioContext(2, Math.ceil(trv * 48000), 48000), h = new Hudba(ac); h.vystup.gain.value = 0.3; h.vystup.connect(ac.destination); h.hraj(0, trv, Math.ceil(trv / 4), 4);
      for (const q of casti) { const s = ac.createBufferSource(); s.buffer = await ac.decodeAudioData(await (await fetch(`/hlas/${q.x}.mp3`)).arrayBuffer()); s.connect(ac.destination); s.start(q.od); }
      const z = await ac.startRendering(), l = z.getChannelData(0), r = z.getChannelData(1), v = new Float32Array(l.length * 2); for (let i = 0; i < l.length; i++) { v[2 * i] = l[i]; v[2 * i + 1] = r[i]; }
      const u = new Uint8Array(v.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); } };
  }, [D.filmy, W, H, PRELET, KONIEC]);
  return p;
}
const buf = (s) => Buffer.from(s, 'base64'), p0 = await strana(), { trv, casti } = await p0.evaluate(() => ({ trv: D.trv, casti: D.casti }));
if (rezim === 'snimka') { for (const t of cas.split(',')) fs.writeFileSync(`/tmp/film-${id}-${t}.jpg`, buf(await p0.evaluate((t) => D.snimka(t), +t))); fs.writeFileSync(`/tmp/film-${id}-obal.jpg`, buf(await p0.evaluate(([r, f, t]) => D.obal(r, f, t), [D.obal.slice(0, 2), D.obal[2], D.obal[3]]))); await b.close(); process.exit(); }
fs.writeFileSync(path.join(dir, 'obal.jpg'), buf(await p0.evaluate(([r, f, t]) => D.obal(r, f, t), [D.obal.slice(0, 2), D.obal[2], D.obal[3]])));
fs.writeFileSync(`${tmp}/z.raw`, buf(await p0.evaluate(() => D.zvuk())));
// úseky počíta naraz viac kariet, každý ide rovno do ffmpegu; spoja sa bez straty kvality
const N = Math.round(trv * FPS), KARIET = +(process.env.KARIET ?? 3), DIEL = Math.ceil(N / KARIET);
await Promise.all([...Array(KARIET).keys()].map(async (k) => {
  const p = k ? await strana() : p0, ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '19', '-maxrate', '7M', '-bufsize', '14M', '-threads', '1', '-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p', `${tmp}/${k}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const koniec = new Promise((ok, zle) => ff.on('close', (x) => (x ? zle(new Error('ffmpeg')) : ok())));
  for (let i = k * DIEL; i < Math.min(N, (k + 1) * DIEL); i++) { if (!ff.stdin.write(buf(await p.evaluate((t) => D.snimka(t), i / FPS)))) await new Promise((ok) => ff.stdin.once('drain', ok)); if (i % 300 === 0) console.log(`${k}: ${i}/${N}`); }
  ff.stdin.end(); await koniec;
}));
await b.close();
fs.writeFileSync(`${tmp}/z.txt`, [...Array(KARIET).keys()].map((k) => `file '${tmp}/${k}.mp4'`).join('\n'));
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', `${tmp}/z.txt`, '-f', 'f32le', '-ar', '48000', '-ac', '2', '-i', `${tmp}/z.raw`, '-c:v', 'copy', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', path.join(dir, 'video.mp4')], { stdio: 'inherit' });
fs.rmSync(tmp, { recursive: true });
console.log(casti.map((q) => `${Math.floor(q.od / 60)}:${String(q.od % 60).padStart(2, '0')} ${q.nazov}`).join('\n'), `\n${id}: ${trv} s, ${(fs.statSync(path.join(dir, 'video.mp4')).size / 1e6).toFixed(1)} MB`);
