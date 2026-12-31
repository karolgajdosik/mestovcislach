"""Vzdialené okolie (z12): Sentinel-2 cloudless 2016 od EOX (CC BY 4.0) dofarbený podľa leteckých snímok, v strede sú samotné letecké snímky.
python dal.py <priečinok s dlaždicami>"""
import sys, json, os, io, glob, time, urllib.request, numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
W = sys.argv[1]; P = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'plan.json'))); UA = 'mestovcislach.sk (info@mestovcislach.sk)'
def eox(z, x, y):
    for k in range(5):
        try: return Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(f'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg', headers={'User-Agent': UA}), timeout=40).read())).convert('RGB')
        except Exception as e: time.sleep(2 * 2 ** k)
    raise SystemExit(f'EOX {z}/{x}/{y}')
def zaklad(t):
    x, y = t; im = Image.new('RGB', (512, 512))
    for i in range(2):
        for j in range(2): im.paste(eox(13, 2 * x + i, 2 * y + j), (i * 256, j * 256))
    let = np.zeros((512, 512, 3), 'f4'); m = np.zeros((512, 512), bool)
    for i in range(4):
        for j in range(4):
            p = f'{W}/14/{4 * x + i}/{4 * y + j}.webp'
            if os.path.exists(p): a = np.asarray(Image.open(p).convert('RGB').resize((128, 128), Image.BOX), 'f4'); s = np.s_[j * 128:j * 128 + 128, i * 128:i * 128 + 128]; let[s] = a; m[s] = a.min(2) < 248
    return t, np.asarray(im, 'f4'), let, m
with ThreadPoolExecutor(6) as e: D = {t: (a, b, m) for t, a, b, m in e.map(zaklad, [tuple(t) for t in P['dal']])}
# farebný prevod podľa blízkych dlaždíc, kde sú obe snímky (priemer a rozptyl jednotlivých farieb)
S = {t: (m.sum(), a[m].sum(0), (a[m] ** 2).sum(0), b[m].sum(0), (b[m] ** 2).sum(0)) for t, (a, b, m) in D.items() if m.sum() > 2000}
def farba(t):
    a, b, m = D[t]; w = [(1 / (1 + (t[0] - u[0]) ** 2 + (t[1] - u[1]) ** 2), s) for u, s in S.items() if abs(t[0] - u[0]) < 5 and abs(t[1] - u[1]) < 5]
    n, a1, a2, b1, b2 = (sum(q * s[k] for q, s in w) for k in range(5)); ma, mb = a1 / n, b1 / n; sa, sb = np.sqrt(np.maximum(a2 / n - ma ** 2, 1)), np.sqrt(np.maximum(b2 / n - mb ** 2, 1))
    o = (a - ma) * np.clip(sb / sa, .5, 1.3) + mb; o[m] = b[m]; p = f'{W}/12/{t[0]}/{t[1]}.webp'; os.makedirs(os.path.dirname(p), exist_ok=True); Image.fromarray(np.clip(o, 0, 249).astype('u1')).save(p, quality=62, method=5)
with ThreadPoolExecutor(4) as e: list(e.map(farba, D))
print(len(D), 'vzdialených')
