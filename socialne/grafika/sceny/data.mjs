// Údaje príspevkov pre 3D scény: node socialne/grafika/sceny/data.mjs → $GRAFIKA/D[-web].json
import fs from 'node:fs';
import path from 'node:path';
const koren = path.resolve(import.meta.dirname, '../../..'), kam = process.env.GRAFIKA ?? '/tmp/grafika';
fs.mkdirSync(`${kam}/o`, { recursive: true });
for (const w of ['', '-doplatky', '-fakticka']) fs.writeFileSync(`${kam}/D${w}.json`, JSON.stringify(await (await import(`../../data${w}.mjs`)).nacitaj(koren)));
