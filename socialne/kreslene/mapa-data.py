"""Podklad 3D mapy pre svet-svetielka.js: python3 mapa-data.py <okr.js s hranicami okresov> <countries-10m.json z npm world-atlas>

Uloží mapa/teren.png (výšky, AWS elevation-tiles-prod) a mapa/mapa.json (hranice, obce a ktoré hlavné mesto majú vzdušnou čiarou bližšie).
Vzdialenosti sú po guli s polomerom 6 371 km, stredy miest sú v STRED. Potrebuje numpy a pillow.
"""
import io
import json
import math
import re
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image

TU = Path(__file__).resolve().parent
STRED = {"ba": (48.1486, 17.1077), "bu": (47.4979, 19.0402)}
LO0, LO1, LA0, LA1, NX, NY = 15.6, 23.6, 46.7, 50.1, 1000, 640
Z, N = 8, 2 ** 8


def km(a, b):
    p, q = math.radians(a[0]), math.radians(b[0])
    h = math.sin((q - p) / 2) ** 2 + math.cos(p) * math.cos(q) * math.sin(math.radians(b[1] - a[1]) / 2) ** 2
    return 2 * 6371 * math.asin(math.sqrt(h))


def teren():
    tx, ty = lambda lo: (lo + 180) / 360 * N, lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N
    x0, x1, y0, y1 = int(tx(LO0)), int(tx(LO1)), int(ty(LA1)), int(ty(LA0))

    def dlazdica(t):
        r = urllib.request.urlopen(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{t[0]}/{t[1]}.png", timeout=60).read()
        a = np.asarray(Image.open(io.BytesIO(r)).convert("RGB")).astype(np.float32)
        return t, a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768

    v = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), np.float32)
    with ThreadPoolExecutor(8) as e:
        for (x, y), a in e.map(dlazdica, [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]):
            v[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a
    px = [int((tx(lo) - x0) * 256) for lo in np.linspace(LO0, LO1, NX)]
    py = [int((ty(la) - y0) * 256) for la in np.linspace(LA1, LA0, NY)]
    (TU / "mapa").mkdir(exist_ok=True)
    Image.fromarray(np.clip(v[py][:, px] / 2600 * 255, 0, 255).astype(np.uint8)).save(TU / "mapa/teren.png", optimize=True)


def staty(subor):
    d = json.loads(Path(subor).read_text())
    s, t = d["transform"]["scale"], d["transform"]["translate"]
    obluky = []
    for a in d["arcs"]:
        x = y = 0
        o = []
        for dx, dy in a:
            x, y = x + dx, y + dy
            o.append((x * s[0] + t[0], y * s[1] + t[1]))
        obluky.append(o)
    von = []
    for a in {i if i >= 0 else ~i for g in d["objects"]["countries"]["geometries"] if g["type"] for p in ([g["arcs"]] if g["type"] == "Polygon" else g["arcs"]) for r in p for i in r}:
        c = [[round(x, 3), round(y, 3)] for x, y in obluky[a] if LO0 < x < LO1 and LA0 < y < LA1]
        if len(c) > 1:
            von.append(c)
    return von


def main():
    teren()
    okr = json.loads(re.match(r"const OKR=(\[.*?\]);?\s*(?:const|$)", Path(sys.argv[1]).read_text(), re.S)[1])
    obce, pocet = [], [0, 0]
    for o in json.loads((TU.parents[1] / "data/obce/zoznam.json").read_text(encoding="utf-8"))["obce"]:
        bu = km(o["poloha"], STRED["bu"]) < km(o["poloha"], STRED["ba"])
        pocet[bu] += 1
        obce.append([round(o["poloha"][1], 4), round(o["poloha"][0], 4), int(bu)])
    ciara = []
    for la in np.linspace(47.6, 49.75, 60):  # kde sú obe mestá rovnako ďaleko
        a, b = 16.0, 21.0
        for _ in range(40):
            m = (a + b) / 2
            a, b = (m, b) if km((la, m), STRED["ba"]) < km((la, m), STRED["bu"]) else (a, m)
        ciara.append([round(a, 4), round(float(la), 4)])
    d = {"box": [LO0, LO1, LA0, LA1, NX, NY], "stred": {k: v[::-1] for k, v in STRED.items()}, "okresy": [[[[r[i] / 1000, r[i + 1] / 1000] for i in range(0, len(r), 2)] for r in o["r"]] for o in okr],
         "staty": staty(sys.argv[2]), "ciara": ciara, "obce": obce}
    (TU / "mapa/mapa.json").write_text(json.dumps(d, separators=(",", ":")))
    print("obcí", len(obce), "bližšie do Bratislavy", pocet[0], "do Budapešti", pocet[1])


if __name__ == "__main__":
    main()
