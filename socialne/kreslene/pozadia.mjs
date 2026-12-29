// Pozadia príspevku z kresleného príbehu: node socialne/kreslene/pozadia.mjs <id> → grafika/<názov>.jpg (1080 × 1920) a .json s bodmi popisov pri posune HORE.
// Príbeh musí mať window.obrazky a nahovorený hlas (vyrob.py <id> hlas), lebo stavebnica číta jeho časy.
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'), tu = import.meta.dirname, id = process.argv[2], HORE = 285;
const KDE = { '/three/': process.env.THREE_DIR ?? path.resolve(tu, '../../node_modules/three'), '/s/': tu, '/p/': path.resolve(tu, '../pisma'), '/v/': path.join(process.env.KRESLENE ?? '/tmp/kreslene', id) }, TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const sv = http.createServer((q, r) => { try { const u = q.url.split('?')[0], k = Object.keys(KDE).find((x) => u.startsWith(x)), f = path.join(KDE[k], u.slice(k.length)), d = fs.readFileSync(f); r.setHeader('content-type', TYP[path.extname(f)] ?? 'application/octet-stream'); r.end(d); } catch { r.statusCode = 404; r.end(); } });
await new Promise((ok) => sv.listen(0, ok));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage();
p.on('pageerror', (e) => { console.error(e.stack); process.exitCode = 1; });
await p.goto(`http://localhost:${sv.address().port}/s/scena.html?id=${id}`); await p.waitForFunction('window.ok&&window.obrazky', null, { timeout: 90000 });
for (const n of await p.evaluate(() => Object.keys(window.obrazky))) {
  const [obr, body] = await p.evaluate((k) => { const [f, b] = window.obrazky[k], [o, na] = window.pozadie(f); return [o, Object.fromEntries(Object.entries(b).map(([i, v]) => [i, na(v)]))]; }, n);
  fs.writeFileSync(path.join(tu, `../grafika/${n}.jpg`), Buffer.from(obr.split(',')[1], 'base64'));
  if (Object.keys(body).length) fs.writeFileSync(path.join(tu, `../grafika/${n}.json`), JSON.stringify(Object.fromEntries(Object.entries(body).map(([k, [x, y]]) => [k, [Math.round(x), Math.round(y - HORE)]]))));
  console.log(n);
}
await b.close(); sv.close();
