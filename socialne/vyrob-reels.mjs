// Vyrobí krátke videá: node socialne/vyrob-reels.mjs [web/téma …] [--nahlad]  →  socialne/reels[-web]/<téma>/{video.mp4,obal.jpg,reel.json}
// Schválené a zverejnené videá neprepíše. Potrebuje Playwright s Chromium a ffmpeg. Hudba sa počíta tu, nie je na ňu cudzia licencia.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { REELS } from './temy-reels.mjs';
import { odtlacokObrazu } from './prepocet.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const tu = import.meta.dirname, koren = path.dirname(tu), FPS = 30, nahlad = process.argv.includes('--nahlad'), znova = process.argv.includes('--znova'); // --znova prekreslí aj schválené nezverejnené video, ak sa jeho text nezmenil
const zadane = process.argv.slice(2).filter((a) => !['--nahlad', '--znova'].includes(a)), chcem = zadane.length ? zadane : Object.keys(REELS);

/** Pokojný podklad: štyri akordy a tiché tóny, 48 kHz stereo WAV. */
function hudba(dlzka, posun) {
  const SR = 48000, n = Math.round(dlzka * SR), b = Buffer.alloc(44 + n * 4), hz = (m) => 440 * 2 ** ((m + posun - 69) / 12);
  const akordy = [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]], takt = dlzka / 4;
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) {
    const t = i / SR, k = Math.min(3, Math.floor(t / takt)), u = t - k * takt, obal = Math.min(1, u / 0.35) * Math.min(1, (takt - u) / 0.35), kon = Math.min(1, t / 0.4) * Math.min(1, (dlzka - t) / 1.2);
    let l = 0, r = 0;
    akordy[k].forEach((m, j) => { const f = 2 * Math.PI * hz(m) * t, a = j ? 0.05 : 0.1; l += a * obal * (Math.sin(f) + 0.3 * Math.sin(2 * f + j)); r += a * obal * (Math.sin(f * 1.002 + j) + 0.3 * Math.sin(2 * f)); });
    const krok = 0.25, s = t % krok, ton = akordy[k][1 + (Math.floor(t / krok) * 2) % 3] + 12, p = 0.07 * Math.min(1, s / 0.005) * Math.exp(-s * 14) * Math.sin(2 * Math.PI * hz(ton) * s);
    const strana = Math.floor(t / krok) % 2 ? 0.75 : 0.35;
    b.writeInt16LE(Math.round(32767 * 0.75 * kon * (l + p * strana * 2)), 44 + i * 4); b.writeInt16LE(Math.round(32767 * 0.75 * kon * (r + p * (1.1 - strana) * 2)), 46 + i * 4);
  }
  return b;
}

// Naraz sa vyrábajú najviac tri videá, viac procesor nestíha.
const cakaju = []; let bezi = 0;
const volno = async () => { if (bezi >= 3) await new Promise((r) => cakaju.push(r)); else bezi++; };
const dalsi = () => { const r = cakaju.shift(); if (r) r(); else bezi--; };
const b = await chromium.launch(), data = {};
await Promise.all(chcem.map(async (kluc, poradie) => { await volno(); try {
  const [web, id] = kluc.split('/'), dir = path.join(tu, web === 'mesto' ? 'reels' : `reels-${web}`, id), subor = path.join(dir, 'reel.json');
  const stary = fs.existsSync(subor) ? JSON.parse(fs.readFileSync(subor, 'utf8')) : null;
  if (stary && (stary.fb || stary.ig || (stary.schvalene && ((!znova && !nahlad) || stary.spoluautori)))) { console.log(kluc, '– schválené alebo zverejnené, nechávam'); return; }
  data[web] ??= import(`./data${web === 'mesto' ? '' : `-${web}`}.mjs`).then((m) => m.nacitaj(koren));
  const D = await data[web], d = { ...D };
  if (web === 'mesto') {
    const h = JSON.parse(fs.readFileSync(path.join(koren, 'data/obce/historia.json'), 'utf8'));
    d.roky = h.roky; d.historia = D.obce.filter((o) => o.p && h.obce[o.kod]).map((o) => ({ p: o.p, r: h.obce[o.kod] }));
  }
  const popis = REELS[kluc](d);
  if (popis.kontrola === false || JSON.stringify(popis).match(/undefined|null|NaN/)) throw new Error(`${kluc}: dáta nesedia s textom videa`);
  if (stary?.schvalene && stary.text !== popis.text) throw new Error(`${kluc}: text sa zmenil, treba nový súhlas`);
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => { console.error(kluc, e.message); process.exitCode = 1; });
  await p.goto(pathToFileURL(path.join(tu, 'karusel.html')).href);
  await p.addScriptTag({ path: path.join(tu, 'reels.js') });
  const info = await p.evaluate(([k, x]) => window.priprav(k, x), [kluc, JSON.parse(JSON.stringify(popis.obraz ? { kraje: d.kraje, obraz: popis.obraz } : d))]);
  fs.mkdirSync(dir, { recursive: true });
  const snimka = async (t) => { if (await p.evaluate((x) => window.snimka(x), t)) { console.error(`${kluc}: v čase ${t.toFixed(1)} s text presahuje`); process.exitCode = 1; } return p.screenshot({ type: 'jpeg', quality: 92 }); };
  if (nahlad) {
    for (const [i, x] of [0.06, 0.25, 0.45, 0.65, 0.95].entries()) fs.writeFileSync(path.join(os.tmpdir(), `reel-${web}-${id}-${i}.jpg`), await snimka(info.dlzka * x));
    return p.close();
  }
  if (!stary?.titulka) fs.writeFileSync(path.join(dir, 'obal.jpg'), await snimka(info.nahlad)); // vlastný robí vyrob-titulky.mjs
  const wav = path.join(os.tmpdir(), `${web}-${id}.wav`);
  fs.writeFileSync(wav, hudba(info.dlzka, [0, 3, -2][poradie % 3]));
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(FPS), '-i', '-', '-i', wav, '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', popis.obraz?.typ === 'film' ? '23' : '20',
    '-x264-params', 'keyint=60:open-gop=0', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', path.join(dir, 'video.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < info.dlzka * FPS; i++) if (!ff.stdin.write(await snimka(i / FPS))) await once(ff.stdin, 'drain');
  ff.stdin.end();
  const [kod] = await once(ff, 'close');
  fs.rmSync(wav);
  if (kod) throw new Error(`${kluc}: ffmpeg skončil s kódom ${kod}`);
  // Ostatné polia (čas druhého videa, YouTube, téma…) ostávajú tak, ako boli.
  fs.writeFileSync(subor, JSON.stringify({ ...stary, id, datum: stary?.datum ?? null, schvalene: stary?.schvalene ?? false, nahlad_ms: Math.round(info.nahlad * 1000), text: popis.text, ...(popis.obraz && { obraz: odtlacokObrazu(popis.obraz) }), tagy: stary?.schvalene ? stary.tagy : popis.tagy, ...(stary?.tema && { tema: stary.tema }), ...(stary?.yt_nazov && { yt_nazov: stary.yt_nazov }), ...(stary?.fb_odkaz && { fb_odkaz: true }), ...(stary?.titulka && { titulka: true }), fb: null, ig: null }, null, 2) + '\n');
  await p.close();
  console.log(kluc, 'hotovo');
  } finally { dalsi(); }
}));
await b.close();
