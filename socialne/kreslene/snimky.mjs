// Snímky príbehu: node snimky.mjs <id> <priečinok s cas.json> [čas v s …]. Bez časov celé video do <priečinok>/fr v troch procesoch, s časmi kontrolné snímky do <priečinok>/n.
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'), tu = import.meta.dirname, [id, V, ...a] = process.argv.slice(2), P = 3;
const DL = JSON.parse(fs.readFileSync(`${V}/cas.json`)).dl, N = Math.round(DL * 30);
const cast = a[0] === 'cast', FR = `${V}/${!a.length || cast ? 'fr' : 'n'}`;
if (!cast) { fs.rmSync(FR, { recursive: true, force: true }); fs.mkdirSync(FR, { recursive: true }); }
if (!a.length) { await Promise.all([...Array(P).keys()].map((i) => new Promise((ok, zle) => spawn(process.execPath, [import.meta.filename, id, V, 'cast', i], { stdio: 'inherit' }).on('close', (k) => (k ? zle(new Error(`proces ${i}`)) : ok()))))); process.exit(); }
const snimky = cast ? [...Array(N).keys()].filter((f) => f % P === +a[1]) : a.map((t) => Math.round(+t * 30));
const three = process.env.THREE_DIR ?? path.resolve(tu, '../../node_modules/three');
const KDE = { '/three/': three, '/s/': tu, '/p/': path.resolve(tu, '../pisma'), '/v/': path.resolve(V) }, TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const sv = http.createServer((q, r) => { try { const u = q.url.split('?')[0], k = Object.keys(KDE).find((x) => u.startsWith(x)), f = path.join(KDE[k], u.slice(k.length)), d = fs.readFileSync(f); r.setHeader('content-type', TYP[path.extname(f)] ?? 'application/octet-stream'); r.end(d); } catch { r.statusCode = 404; r.end(); if (!q.url.includes('favicon')) console.error('chýba', q.url); } });
await new Promise((ok) => sv.listen(0, ok));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage();
p.on('pageerror', (e) => { console.error(e.stack); process.exitCode = 1; }); p.on('console', (m) => m.type() === 'error' && !m.text().includes('404') && console.error(m.text()));
await p.goto(`http://localhost:${sv.address().port}/s/scena.html?id=${id}`); await p.waitForFunction('window.ok', null, { timeout: 40000 });
const t0 = Date.now();
for (const f of snimky) fs.writeFileSync(`${FR}/${String(f).padStart(4, '0')}.jpg`, Buffer.from((await p.evaluate((t) => window.snimka(t), f / 30)).split(',')[1], 'base64'));
console.log(id, snimky.length, 'snímok,', Math.round((Date.now() - t0) / snimky.length), 'ms na snímku'); await b.close(); sv.close();
