// Príbeh ako video so zvukom (1080 × 1920, 30 fps). Statický obrázok hudbu mať nemôže, preto každý príbeh ide von ako video (Karol 31. 12. 2026).
// Hudba je schválený podklad z vyrob-reels.mjs, len so zosilnenými výškami, aby ho bolo počuť aj z reproduktora mobilu (scripts/zvuk.py).
import fs from 'node:fs'; import path from 'node:path'; import { once } from 'node:events'; import { spawn, execFileSync } from 'node:child_process';
const FPS = 30, tu = import.meta.dirname;
const zdroj = fs.readFileSync(path.join(tu, 'vyrob-reels.mjs'), 'utf8');
const hudba = new Function(`${zdroj.slice(zdroj.indexOf('function hudba'), zdroj.indexOf('// Naraz sa'))};return hudba`)();
const r = (i) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

/** Častice na oživenie scény: sneh padá, svetielka stúpajú, konfety padajú a točia sa. Vložiť pod texty. */
export const castice = (druh, n, farby = ['#fff']) => Array.from({ length: n }, (_, i) => {
  const v = druh === 'konfety' ? 12 + 14 * r(i + 5) : 5 + 11 * r(i + 5) ** 2, t = (druh === 'svetielka' ? 7 : druh === 'sneh' ? 6 : 4) + 5 * r(i + 9), hore = druh === 'svetielka';
  return `<b class="cast" style="position:absolute;left:${(1080 * r(i)).toFixed(0)}px;top:${hore ? 1940 : -40}px;width:${v.toFixed(1)}px;height:${(druh === 'konfety' ? v * 0.55 : v).toFixed(1)}px;border-radius:${druh === 'konfety' ? 3 : 50}${druh === 'konfety' ? 'px' : '%'};background:${farby[i % farby.length]};opacity:${(0.35 + 0.55 * r(i + 3)).toFixed(2)};--x:${(160 * (r(i + 2) - 0.5)).toFixed(0)}px;--r:${druh === 'konfety' ? 900 : 0}deg;animation:${hore ? 'stupa' : 'pada'} ${t.toFixed(2)}s linear ${(-t * r(i + 7)).toFixed(2)}s infinite"></b>`;
}).join('');
export const POHYB = `@keyframes pada{to{transform:translate(var(--x),2000px) rotate(var(--r))}}@keyframes stupa{to{transform:translate(var(--x),-2000px)}}
@keyframes pulz{50%{transform:scale(1.035)}}@keyframes vlna{0%{box-shadow:0 0 0 0 var(--v)}80%,100%{box-shadow:0 0 0 60px #0000}}@keyframes blizi{to{transform:scale(1.07)}}`;

/** Natočí stránku snímku po snímke (čas animácií CSS nastavuje presne) a pridá hudbu. `pred(t)` pripraví snímku, napr. vymení pozadie. */
export async function natoc(p, von, dl, { poradie = 0, pred } = {}) {
  const wav = `${von}.wav`; fs.writeFileSync(wav, hudba(dl, [0, 3, -2][poradie % 3]));
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(FPS), '-i', '-', '-i', wav, '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-af', 'highshelf=f=400:g=8,loudnorm=I=-15:TP=-1.5,aresample=48000', '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-x264-params', 'keyint=60:open-gop=0', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-color_range', 'tv', '-c:a', 'aac', '-ac', '2', '-b:a', '160k', '-t', String(dl), '-movflags', '+faststart', von], { stdio: ['pipe', 'inherit', 'inherit'] });
  const koniec = once(ff, 'close');
  for (let i = 0; i < Math.round(dl * FPS); i++) {
    if (pred) await pred(i / FPS);
    await p.evaluate((t) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = t; }), (1000 * i) / FPS);
    if (!ff.stdin.write(await p.screenshot({ type: 'jpeg', quality: 93 }))) await once(ff.stdin, 'drain');
  }
  ff.stdin.end(); const [kod] = await koniec; fs.rmSync(wav);
  if (kod) throw new Error(`${von}: ffmpeg skončil s kódom ${kod}`);
  execFileSync('python3', [path.join(tu, '../scripts/zvuk.py'), von], { stdio: 'inherit' });
}

/** Zapíše pribeh.json. Schválenému a ešte nezverejnenému príbehu s nezmeneným obsahom ostane dátum aj súhlas. */
export function zapis(subor, udaje) {
  const stary = fs.existsSync(subor) ? JSON.parse(fs.readFileSync(subor, 'utf8')) : null;
  fs.writeFileSync(subor, JSON.stringify(stary?.schvalene ? { ...stary, video: true } : { ...udaje, video: true }, null, 2) + '\n');
}
/** Zverejnené sa neprepisuje nikdy, schválené len s --znova (rovnaký obsah, nový pohyb alebo hudba). */
export function smie(subor, id) {
  if (!fs.existsSync(subor)) return;
  const s = JSON.parse(fs.readFileSync(subor, 'utf8'));
  if (s.fb || s.ig || (s.schvalene && !process.argv.includes('--znova'))) throw new Error(`${id}: už schválené alebo zverejnené`);
}
