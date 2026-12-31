// Obrázok s výsledkom kvízu: 1080 × 1350 (príspevok) alebo 1080 × 1920 (príbeh, okraje hore a dole ostávajú voľné pre Instagram). Kreslí sa až v prehliadači hráča, na server nič nejde a web nemá ani jeden súbor navyše.
import type { NocnaMapa } from './kviz-mapa';

export type Vysledok = { nadpis: string; tema?: string; dobre: boolean[]; mapa: NocnaMapa | null; /** poradie obce na mape, −1 = celé Slovensko */ stred: number; adresa: string; pribeh?: boolean };
const KARTA_W = 1080;
const F = '"Space Grotesk Variable", system-ui, sans-serif', L = 72, SIRKA = KARTA_W - 2 * L;

export function karta(v: Vysledok): Promise<Blob | null> {
  const KARTA_H = v.pribeh ? 1920 : 1350, c = Object.assign(document.createElement('canvas'), { width: KARTA_W, height: KARTA_H }), x = c.getContext('2d')!, b = v.dobre.filter(Boolean).length, n = v.dobre.length;
  /** text, ktorý sa zmenší, keď sa nezmestí; vráti šírku */
  const t = (s: string, px: number, y: number, vel: number, w: number, f: string, max = SIRKA) => { x.font = `${w} ${vel}px ${F}`; while (x.measureText(s).width > max && vel > 20) x.font = `${w} ${(vel -= 2)}px ${F}`; x.fillStyle = f; x.fillText(s, px, y); return x.measureText(s).width; };
  const g = x.createRadialGradient(620, KARTA_H * 0.61, 60, 540, KARTA_H * 0.56, KARTA_H * 0.73); g.addColorStop(0, '#1b3468'); g.addColorStop(0.5, '#0c1735'); g.addColorStop(1, '#060a14'); x.fillStyle = g; x.fillRect(0, 0, KARTA_W, KARTA_H);
  if (v.pribeh) x.translate(0, 235);
  if (v.mapa) x.drawImage(v.mapa.snimka(KARTA_W, 640, v.stred), 0, 545);

  // značka webu
  x.fillStyle = '#ff3b4e'; x.beginPath(); x.roundRect(L, 62, 54, 54, 13); x.fill(); x.textAlign = 'center'; t('#', L + 27, 103, 38, 700, '#0b0f18'); x.textAlign = 'left';
  let px = L + 72; for (const [s, f] of [['mesto', '#ffffff'], ['v', '#ff3b4e'], ['číslach', '#ffffff']]) px += t(s, px, 102, 36, 700, f);
  x.textAlign = 'right'; t('Kvíz', KARTA_W - L, 102, 36, 500, '#a9b9d4'); x.textAlign = 'left';

  t(v.nadpis, L, 250, 104, 700, '#ffffff');
  if (v.tema) t(v.tema, L, 304, 38, 500, '#ffbd3d');

  // výsledok
  const y = v.tema ? 580 : 560; x.save(); x.shadowColor = '#ff9f2fcc'; x.shadowBlur = 70; const w = t(String(b), L - 10, y, 340, 700, '#ffbd3d'); x.restore();
  t(`z ${n}`, L + w + 18, y, 130, 700, '#ffffff');
  const r = 19, krok = Math.min(100, (SIRKA - 2 * r) / Math.max(1, n - 1));
  v.dobre.forEach((d, k) => { x.beginPath(); x.arc(L + r + k * krok, y + 62, r, 0, 7); if (d) { x.save(); x.shadowColor = '#ff9f2f'; x.shadowBlur = 26; x.fillStyle = '#ffbd3d'; x.fill(); x.restore(); } else { x.fillStyle = '#0c1428'; x.fill(); x.strokeStyle = '#4d638d'; x.lineWidth = 4; x.stroke(); } });

  t(b === n ? 'Kto to zopakuje?' : 'Kto dá viac?', L, 1186, 78, 700, '#ffffff');
  if (v.mapa) t(b === n ? 'Za plný počet svieti celé Slovensko.' : `Každá správna odpoveď rozsvietila ${Math.ceil(v.mapa.obce.n / n)} obcí.`, L, 1246, 34, 500, '#b9c8e4');
  t(v.adresa, L, 1304, 38, 600, '#ffbd3d');
  return new Promise((ok) => (v.pribeh ? c.toBlob(ok, 'image/jpeg', 0.93) : c.toBlob(ok, 'image/png')));
}
