// Malý čítač vektorových dlaždíc (Mapbox Vector Tile). Číta len vrstvy, ktoré prelet kreslí, aby na to nebolo treba ďalší balík.
export type Prvok = { t: number; g: number[][]; v: Record<string, string | number | boolean> };
export type Dlazdica = Record<string, Prvok[]>;
const text = new TextDecoder();

export function citaj(b: Uint8Array, chcem: Set<string>): Dlazdica {
  let i = 0; const dv = new DataView(b.buffer, b.byteOffset, b.byteLength), von: Dlazdica = {};
  const cislo = () => { let x = 0, s = 1, c: number; do { c = b[i++]; x += (c & 127) * s; s *= 128; } while (c > 127); return x; };
  const cele = (k: number) => { const w = k & 7; if (w === 0) cislo(); else if (w === 1) i += 8; else if (w === 2) { const n = cislo(); i += n; } else i += 4; };
  while (i < b.length) {
    const k = cislo(); if (k !== 26) { cele(k); continue; }
    const kon = cislo() + i, kluce: string[] = [], hod: (string | number | boolean)[] = [], pr: [number, number][] = []; let meno = '', rozsah = 4096;
    while (i < kon) {
      const q = cislo(), c = q >> 3;
      if (c === 1) { const n = cislo(); meno = text.decode(b.subarray(i, i + n)); i += n; }
      else if (c === 2) { const n = cislo(); pr.push([i, i + n]); i += n; }
      else if (c === 3) { const n = cislo(); kluce.push(text.decode(b.subarray(i, i + n))); i += n; }
      else if (c === 4) {
        const e = cislo() + i; let h: string | number | boolean = '';
        while (i < e) { const p = cislo(), d = p >> 3; if (d === 1) { const n = cislo(); h = text.decode(b.subarray(i, i + n)); i += n; } else if (d === 2) { h = dv.getFloat32(i, true); i += 4; } else if (d === 3) { h = dv.getFloat64(i, true); i += 8; } else if (d === 6) { const z = cislo(); h = z % 2 ? -(z + 1) / 2 : z / 2; } else if (d === 7) h = cislo() > 0; else h = cislo(); }
        hod.push(h);
      } else if (c === 5) rozsah = cislo(); else cele(q);
    }
    if (!chcem.has(meno)) { i = kon; continue; }
    const f = 4096 / rozsah;
    von[meno] = pr.map(([od, po]) => {
      i = od; const v: Prvok['v'] = {}, g: number[][] = []; let t = 0;
      while (i < po) {
        const q = cislo(), c = q >> 3;
        if (c === 2) { const e = cislo() + i; while (i < e) { const a = cislo(), h = cislo(); v[kluce[a]] = hod[h]; } }
        else if (c === 3) t = cislo();
        else if (c === 4) {
          const e = cislo() + i; let x = 0, y = 0, r: number[] = [];
          while (i < e) {
            const p = cislo(), id = p & 7; let n = p >> 3;
            if (id === 7) { if (r.length) { g.push(r); r = []; } continue; }
            while (n--) { const a = cislo(), h = cislo(); x += a % 2 ? -(a + 1) / 2 : a / 2; y += h % 2 ? -(h + 1) / 2 : h / 2; if (id === 1 && r.length) { g.push(r); r = []; } r.push(x * f, y * f); }
          }
          if (r.length) g.push(r);
        } else cele(q);
      }
      return { t, g, v };
    });
    i = kon;
  }
  return von;
}
/** Dvojnásobok plochy kruhu so znamienkom (v dlaždiciach je vonkajší obrys kladný, diera záporná). */
export const plocha = (r: number[]) => { let s = 0; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) s += (r[j] - r[i]) * (r[j + 1] + r[i + 1]); return s; };
