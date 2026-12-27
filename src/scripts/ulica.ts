// „Ulica rokov“: deväť domov, každý je jeden rok (1993 až 2025 po štyroch), výška domu zodpovedá počtu obyvateľov.
// Kreslí sa v prehliadači, aby stránky 2 887 obcí nenarástli. Používa ju PasPodklady.astro a /podklady-pre-samospravy/.
export type Rad = (number | null)[];
export const cislo = (n: number) => n.toLocaleString('sk-SK');
const FARBY = ['#fff1dc', '#ffd8b5', '#f3dfee', '#fce7b8', '#dfe6f7', '#ffd0c4', '#fff1dc', '#f3dfee', '#fff4e2'];

/** Koľko ľudí je jedno poschodie: okrúhle číslo, aby mal najvyšší dom najviac 16 poschodí. */
export function poschodie(rad: Rad): number {
  const c = Math.max(...rad.map((x) => x ?? 0)) / 16, m = 10 ** Math.floor(Math.log10(c));
  return Math.max(1, [1, 2, 2.5, 5, 10].map((k) => k * m).find((k) => k >= c && Number.isInteger(k)) ?? Math.ceil(c));
}

function svg(rad: Rad, roky: string[], w: number, h: number): string {
  const P = poschodie(rad), max = Math.max(...rad.map((x) => x ?? 0)), n = rad.length, r = w / n, b = r * 0.7, bok = r * 0.12;
  const zem = h - 34, vys = zem - b * 0.45 - 34, maly = w < 600;
  let o = '';
  for (let i = 0; i < 14; i++) {
    const x = (((i * 73) % 100) / 100) * w, s = h * (0.09 + 0.05 * (i % 3));
    o += `<path d="M${x} ${zem - s * 1.5}l${s * 0.42} ${s * 1.5}h${-s * 0.84}z" fill="${i % 2 ? '#2f7d55' : '#246a49'}"/>`;
  }
  o += `<rect y="${zem}" width="${w}" height="${h - zem}" fill="#2b2350"/><rect y="${zem}" width="${w}" height="3" fill="#c4adc0"/>`;
  const prvy = rad.findIndex(Boolean);
  rad.forEach((p, i) => {
    const x = i * r + (r - b - bok) / 2 + bok, posl = i === n - 1;
    o += `<text x="${x + b / 2}" y="${h - 11}" font-size="${maly ? 10.5 : 13}">${roky[i]}</text>`;
    if (!p) return;
    const H = Math.max(3, (p / max) * vys), y = zem - H, f = (P / max) * vys, k = b * 0.45, stena = FARBY[i % FARBY.length];
    let q = `<path d="M${x} ${y}h${b}v${H}h${-b}z" fill="${stena}"/><path d="M${x} ${y}l${-bok} ${-bok * 0.5}v${H + bok * 0.5}h${bok}z" fill="#8a62a5"/><path d="M${x} ${y + 0.5}l${b / 2} ${-k}l${b / 2} ${k}z" fill="${stena}"/>`
      + `<path d="M${x - bok * 1.5} ${y + 1}L${x + b / 2 - bok * 0.6} ${y - k - 3}h${bok * 0.6}L${x + b + 4} ${y + 2}l-4 4L${x + b / 2} ${y - k + 5}L${x - 2} ${y + 6}z" fill="${posl ? '#e8243c' : '#c3303f'}"/>`;
    for (let j = 0; j < Math.floor(p / P + 0.02); j++) for (let a = 0; a < 3; a++) {
      q += j === 0 && a === 1
        ? `<rect x="${x + b * 0.41}" y="${zem - f * 0.75}" width="${b * 0.18}" height="${f * 0.75}" fill="#7a3b2e"/>`
        : `<rect x="${x + b * (0.14 + a * 0.27)}" y="${zem - (j + 1) * f + f * 0.28}" width="${b * 0.18}" height="${f * 0.46}" fill="${(i * 7 + j * 5 + a * 3) % 4 ? '#ffc94d' : '#5b5f93'}"/>`;
    }
    o += `<g class="ulica-dom" style="animation-delay:${i * 70}ms">${q}</g>`;
    if (i === prvy || posl || (w > 620 && p === max && i - prvy > 1 && n - 1 - i > 1)) o += `<text x="${Math.max(40, Math.min(w - 40, x + b / 2))}" y="${y - k - 11}" font-size="${maly ? 14 : 18}" font-weight="700">${cislo(p)}</text>`;
  });
  return o;
}

const kresby = new WeakMap<SVGSVGElement, () => void>();
const velkost = new ResizeObserver((z) => z.forEach((e) => kresby.get(e.target as SVGSVGElement)?.()));
/** Nakreslí ulicu do prvku <svg> a prekreslí ju pri zmene veľkosti. */
export function ulica(el: SVGSVGElement, nazov: string, rad: Rad, roky: string[]) {
  let sirka = 0;
  kresby.set(el, () => {
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h || w === sirka) return;
    sirka = w;
    el.setAttribute('viewBox', `0 0 ${w} ${h}`);
    el.innerHTML = svg(rad, roky, w, h);
  });
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', `${nazov}: počet obyvateľov v rokoch ${roky[rad.findIndex(Boolean)]} až ${roky.at(-1)} ako ulica domov`);
  kresby.get(el)!();
  velkost.observe(el);
}
