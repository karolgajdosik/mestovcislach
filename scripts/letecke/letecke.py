"""Vlastné kópie leteckých snímok z otvorených súborov GKÚ Bratislava a NLC (CC BY 4.0) pre živé prelety obcí.
python letecke.py kus <i> <n> <vystup>   spracuje i-tu časť hárkov, hotové dlaždice do <vystup>/w, okrajové časti do <vystup>/c
python letecke.py zloz <vstup> <vystup>  spojí okrajové časti z viacerých strojov"""
import sys, json, math, os, struct, time, zlib, glob, threading, queue, urllib.request, warnings
from concurrent.futures import ThreadPoolExecutor
import numpy as np
try:
    from rasterio.io import MemoryFile
    from rasterio.transform import Affine
    from rasterio.warp import reproject, Resampling
except ImportError: pass  # pri skladaní netreba
from PIL import Image
warnings.filterwarnings('ignore'); OB = 40075016.68557849; KROK = 0.15
B = 'https://opendata.skgeodesy.sk/static/Ortofotomozaika_SR/3_cyklus_2023-2025/'; UA = 'mestovcislach.sk (info@mestovcislach.sk)'
KV = {1024: 60, 2048: 58}
def rozsah(u, a, b):
    for k in range(6):
        try:
            d = urllib.request.urlopen(urllib.request.Request(u, headers={'Range': f'bytes={a}-{b}', 'User-Agent': UA}), timeout=90).read()
            if len(d) == b - a + 1: return d
        except Exception as e: print('znova', type(e).__name__, flush=True)
        time.sleep(5 * 2 ** k)
    raise SystemExit('server neodpovedá')
def stiahni(h):
    u = B + h['m'] + '.zip'; d = rozsah(u, h['o'], h['o'] + 30 + 400 + h['c'] - 1); n, e = struct.unpack('<HH', d[26:30]); s = 30 + n + e; return zlib.decompress(d[s:s + h['c']], -15)
def vyrez(t):
    z, x, y, R = t; e = .125 if z == 16 else 0; s = OB / 2 ** z; d = s * (1 + 2 * e); return Affine(d / R, 0, (x - e) * s - OB / 2, 0, -d / R, OB / 2 - (y - e) * s)
meno = lambda t: f'{t[0]}/{t[1]}/{t[2]}' + ('-2' if t[3] == 2048 else '')
def uloz(a, m, p, kv):
    a = np.moveaxis(a, 0, -1).copy(); a[~m] = 255; os.makedirs(os.path.dirname(p), exist_ok=True); Image.fromarray(a).save(p, quality=kv, method=5)
def kus(i, n, von):
    P = json.load(open(os.path.join(os.path.dirname(__file__), 'plan.json'))); H = P['harky']; T = [tuple(t) for t in P['dlazdice']]; K = [k for j, k in enumerate(H) if j * n // len(H) == i]; moje = set(K)
    kto = {}; [kto.setdefault(t, set()).add(k) for k in H for t in H[k]['t']]; stav = {}; zam = threading.Lock(); t0 = time.time(); rad = queue.Queue(2); st = {'h': 0}
    def tahaj(k): rad.put((k, stiahni(H[k])))
    def koniec(t, uplne):
        a, m, _ = stav.pop(t); nm = meno(T[t])
        if uplne: uloz(a, m, f'{von}/w/{nm}.webp', KV[T[t][3]])
        elif m.any(): os.makedirs(os.path.dirname(f'{von}/c/{nm}'), exist_ok=True); Image.fromarray(np.dstack([np.moveaxis(a, 0, -1), m.astype('u1') * 255])).save(f'{von}/c/{nm}.{i}.webp', lossless=True, exact=True, method=1)
    def spracuj(q):
        k, d = q; h = H[k]
        with MemoryFile(d) as f, f.open() as o: A = o.read()
        D = None
        def jedna(t):
            nonlocal D
            tr = vyrez(T[t]); R = T[t][3]; f = 4 if T[t][0] == 14 else 1; src = D if f == 4 else A; dst = np.zeros((3, R, R), 'u1'); mm = np.zeros((R, R), 'u1'); st = Affine(KROK * f, 0, h['x'], 0, -KROK * f, h['y'])
            kw = dict(src_transform=st, src_crs='EPSG:8353', dst_transform=tr, dst_crs='EPSG:3857', resampling=Resampling.average)
            reproject(src, dst, **kw); reproject(np.full(src.shape[1:], 1, 'u1')[::1], mm, **{**kw, 'resampling': Resampling.nearest}); m = mm > 0; m2 = (dst.max(0) > 0) & ~m; m |= m2
            with zam:
                a, M, z = stav.setdefault(t, (np.zeros((3, R, R), 'u1'), np.zeros((R, R), bool), set())); w = m & ~M; a[:, w] = dst[:, w]; M |= m; z.add(k); hot = z >= (kto[t] & moje)
            if hot: koniec(t, kto[t] <= moje)
        if any(T[t][0] == 14 for t in h['t']): v, s = A.shape[1] // 4 * 4, A.shape[2] // 4 * 4; D = A[:, :v, :s].reshape(3, v // 4, 4, s // 4, 4).mean((2, 4), dtype='f4').round().astype('u1')
        with ThreadPoolExecutor(4) as e: list(e.map(jedna, h['t']))
        st['h'] += 1; print(f"{st['h']}/{len(K)} {round(time.time() - t0)} s", flush=True)
    # sťahovače sú démoni, aby chyba pri spracovaní program ukončila a nezostal visieť
    zoz = queue.Queue(); [zoz.put(k) for k in K]
    def praca():
        try:
            while True: tahaj(zoz.get_nowait())
        except queue.Empty: pass
        except BaseException as x: rad.put((None, x))
    for _ in range(int(os.environ.get('SPOJENI', 1))): threading.Thread(target=praca, daemon=True).start()
    for _ in K:
        q = rad.get()
        if q[0] is None: raise SystemExit(f'sťahovanie: {q[1]!r}')
        spracuj(q)
    assert not stav, len(stav)
def zloz(z, von):
    S = {}
    for p in glob.glob(f'{z}/**/c/**/*.webp', recursive=True): S.setdefault(p.split('/c/', 1)[1].rsplit('.', 2)[0], []).append(p)
    def g(k):
        a = None
        for p in S[k]:
            q = np.asarray(Image.open(p).convert('RGBA')); 
            if a is None: a, m = q[..., :3].copy(), q[..., 3] > 0; continue
            w = (q[..., 3] > 0) & ~m; a[w] = q[..., :3][w]; m |= w
        uloz(np.moveaxis(a, -1, 0), m, f'{von}/{k}.webp', KV[a.shape[0]])
    with ThreadPoolExecutor(4) as e: list(e.map(g, S))
    print(len(S), 'zložených')
if __name__ == '__main__': kus(int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]) if sys.argv[1] == 'kus' else zloz(sys.argv[2], sys.argv[3])
