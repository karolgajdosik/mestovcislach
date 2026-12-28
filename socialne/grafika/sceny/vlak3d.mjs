// Snímky 3D videa: node vlak3d.mjs [čas v s …] → $VLAK/fr/NNN.jpg (1080 × 1920, 30 za sekundu); bez časov celé video v troch procesoch.
// SCENA=silvester3d vyrobí silvestrovské video do $VLAK/silvester3d.
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'), KAM = process.env.VLAK ?? '/tmp/vlak', tu = import.meta.dirname, SCENA = process.env.SCENA ?? 'vlak3d', FR = `${KAM}/${SCENA === 'vlak3d' ? 'fr' : SCENA}`, DLZKA = 12, N = DLZKA * 30;
fs.mkdirSync(FR, { recursive: true });
let a = process.argv.slice(2);
if (!a.length) { await Promise.all([0, 1, 2].map((i) => new Promise((ok, zle) => spawn(process.execPath, [import.meta.filename, 'cast', i], { stdio: 'inherit' }).on('close', (k) => (k ? zle(new Error(`proces ${i}`)) : ok()))))); process.exit(); }
const snimky = a[0] === 'cast' ? [...Array(N).keys()].filter((f) => f % 3 === +a[1]) : a.map((t) => Math.round(+t * 30));
const KDE = { '/three/': path.resolve(tu, '../../../node_modules/three/build'), '/d/': KAM, '/g/': process.env.GRAFIKA ?? '/tmp/grafika', '/s/': tu }, TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const sv = http.createServer((q, r) => { try { const k = Object.keys(KDE).find((x) => q.url.startsWith(x)), f = path.join(KDE[k], q.url.slice(k.length)); r.setHeader('content-type', TYP[path.extname(f)] ?? 'application/octet-stream'); r.end(fs.readFileSync(f)); } catch { r.statusCode = 404; r.end(); } });
await new Promise((ok) => sv.listen(0, ok));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage();
p.on('pageerror', (e) => { console.error(e.message); process.exitCode = 1; }); p.on('console', (m) => m.type() === 'error' && console.error(m.text()));
await p.goto(`http://localhost:${sv.address().port}/s/${SCENA}.html`); await p.waitForFunction('window.ok', null, { timeout: 120000 });
const t0 = Date.now();
for (const f of snimky) fs.writeFileSync(`${FR}/${String(f).padStart(3, '0')}.jpg`, Buffer.from((await p.evaluate((t) => window.snimka(t), f / 30)).split(',')[1], 'base64'));
console.log(snimky.length, 'snímok,', Math.round((Date.now() - t0) / snimky.length), 'ms na snímku');
await b.close(); sv.close();
