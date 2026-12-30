// Terén Slovenska zo súboru public/data/studio-relief.json: súradnice, výška a sieť trojuholníkov (nočná mapa v kvízoch a filmy vo Videozóne).
export type Relief = { w: number; h: number; lo: number; la: number; dlo: number; dla: number; v: string; okraj: number[]; hranica: number[]; kraje: number[][]; okresy: number[][]; krajeN: string[]; okresyN: string[] };
export const KX = Math.cos((48.7 * Math.PI) / 180), VYS = 0.000085; // výška terénu je zveličená
export const X = (lo: number) => (lo - 19.7) * KX, Z = (la: number) => 48.7 - la;

const _v = new WeakMap<Relief, Uint16Array>();
const vysky = (r: Relief) => { let v = _v.get(r); if (!v) _v.set(r, (v = new Uint16Array(Uint8Array.from(atob(r.v), (c) => c.charCodeAt(0)).buffer))); return v; };

/** Výška terénu v mieste [lo, la] v jednotkách scény. */
export function vyskaTerenu(r: Relief) {
  const v = vysky(r);
  return (lo: number, la: number) => {
    const x = (lo - r.lo) / r.dlo, y = (r.la - la) / r.dla, i = Math.max(0, Math.min(r.w - 2, Math.floor(x))), j = Math.max(0, Math.min(r.h - 2, Math.floor(y)));
    const q = [v[j * r.w + i], v[j * r.w + i + 1], v[(j + 1) * r.w + i], v[(j + 1) * r.w + i + 1]].filter((a) => a < 65535);
    return q.length ? (q.reduce((a, b) => a + b, 0) / q.length) * VYS : 0.02;
  };
}

/** Vrcholy P, normály N, nadmorské výšky H a trojuholníky I, aj s bočnou stenou. */
export function geometriaTerenu(r: Relief) {
  const v = vysky(r), vyska = vyskaTerenu(r);
  const n = r.w * r.h, id = new Int32Array(n).fill(-1), P: number[] = [], H: number[] = [], kraj = new Map<number, [number, number]>();
  for (let q = 0; q < r.okraj.length; q += 3) kraj.set(r.okraj[q], [r.okraj[q + 1], r.okraj[q + 2]]);
  for (let i = 0; i < n; i++) { if (v[i] === 65535) continue; const k = kraj.get(i); id[i] = P.length / 3; P.push(X(k ? k[0] : r.lo + (i % r.w) * r.dlo), v[i] * VYS, Z(k ? k[1] : r.la - Math.floor(i / r.w) * r.dla)); H.push(v[i]); }
  const I: number[] = [];
  for (let j = 0; j < r.h - 1; j++) for (let i = 0; i < r.w - 1; i++) { const a = id[j * r.w + i], b = id[j * r.w + i + 1], d = id[(j + 1) * r.w + i], e = id[(j + 1) * r.w + i + 1]; if (a >= 0 && b >= 0 && d >= 0) I.push(a, d, b); if (b >= 0 && d >= 0 && e >= 0) I.push(b, d, e); }
  const N = new Float32Array(P.length);
  for (let i = 0; i < I.length; i += 3) {
    const [a, b, c] = [I[i] * 3, I[i + 1] * 3, I[i + 2] * 3], ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], wx = P[c] - P[a], wy = P[c + 1] - P[a + 1], wz = P[c + 2] - P[a + 2];
    const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
    for (const q of [a, b, c]) { N[q] += nx; N[q + 1] += ny; N[q + 2] += nz; }
  }
  // bočná stena, aby krajina vyzerala ako doska v priestore
  const hr = r.hranica, S = P.length / 3, NS: number[] = [];
  for (let i = 0; i < hr.length; i += 2) { const y = vyska(hr[i], hr[i + 1]); P.push(X(hr[i]), y, Z(hr[i + 1]), X(hr[i]), -0.13, Z(hr[i + 1])); H.push(120, 0); NS.push(0, 0.35, 0.9, 0, 0.35, 0.9); }
  let plocha = 0; for (let i = 0; i + 3 < hr.length; i += 2) plocha += hr[i] * hr[i + 3] - hr[i + 2] * hr[i + 1]; // smer obiehania hranice, aby stenu bolo vidno len zvonka
  for (let i = 0; i < hr.length / 2 - 1; i++) { const a = S + 2 * i; if (plocha > 0) I.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); else I.push(a, a + 2, a + 1, a + 2, a + 3, a + 1); }
  const NN = new Float32Array(P.length); NN.set(N.subarray(0, S * 3)); NN.set(NS, S * 3);
  return { P: new Float32Array(P), N: NN, H: new Float32Array(H), I: new Uint32Array(I) };
}
