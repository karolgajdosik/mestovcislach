// 3D pozadia príspevkov: grafika/<názov>.jpg vyrobí grafika/scena.py (Blender), grafika/<názov>.json má polohy bodov pre popisy.
import fs from 'node:fs';
import path from 'node:path';

export const obr = (n) => `grafika/${n}.jpg`;
export const body = (n) => JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'grafika', `${n}.json`), 'utf8'));

// Popisy bodov s vodiacou čiarou: [[text, [x, y] bodu, dx, dy, veľkosť, farba]] → { html, p } pre snímku typu g.
export const popisy = (zoznam) => ({
  html: `<svg style="left:0;top:0;width:1080px;height:1350px" viewBox="0 0 1080 1350">${zoznam.map(([, [x, y], dx, dy, , f]) => `<line x1="${x}" y1="${y}" x2="${x + dx}" y2="${y + dy}" stroke="${f ?? '#fff'}" stroke-width="3" opacity=".75"/>`).join('')}</svg>`,
  p: zoznam.map(([t, [x, y], dx, dy, v, f]) => [t, x + dx, y + dy, v ?? 34, f ?? '#fff', 1]),
});
// Veľké číslo dole, veta vedľa neho a pod nimi stmavenie, aby sa čítali aj cez obrázok.
export const velke = (cislo, veta, { v = 160, y = 1020, f = '#fff', tien = 150 } = {}) => `<div class="tmd" style="height:auto;top:${y - tien}px;background:linear-gradient(#03050900,#030509e8 ${tien}px,#030509f5)"></div><div style="left:72px;top:${y}px;width:936px;height:${v}px;display:flex;align-items:center;gap:38px"><span style="position:static;flex:none;font:700 ${v}px/1 JB;letter-spacing:-.06em;color:${f}">${String(cislo).replace(/[\s\u00a0]/g, '<span style="position:static;display:inline-block;width:.16em"></span>')}</span><span style="position:static;font-size:41px;line-height:1.18;font-weight:700">${veta}</span></div>`;
export const veta = (t, y = 1060) => `<div style="left:72px;top:${y}px;width:936px;font-size:46px;line-height:1.2;font-weight:700">${t}</div>`;
