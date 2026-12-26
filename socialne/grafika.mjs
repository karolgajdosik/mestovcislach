// 3D pozadia príspevkov: grafika/<názov>.jpg vyrobí grafika/scena.py (Blender), grafika/<názov>.json má polohy bodov pre popisy.
import fs from 'node:fs';
import path from 'node:path';

export const obr = (n) => `grafika/${n}.jpg`;
export const body = (n) => JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'grafika', `${n}.json`), 'utf8'));
