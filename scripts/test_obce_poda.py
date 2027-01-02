"""Poľnohospodárska pôda: priradenie polí k obciam, skupiny plodín a súhrny (bez siete)."""

import numpy as np
from shapely.geometry import box

import zber_obce_poda as z

# dve obce vedľa seba; pole v prvej, pole cez hranicu 1 : 3, pole dotýkajúce sa hranice, pole mimo
obce = [box(0, 0, 100, 100), box(100, 0, 200, 100)]
polia = np.array([box(10, 10, 20, 20), box(90, 0, 130, 10), box(100, 50, 110, 60), box(500, 500, 510, 510)], dtype=object)
ip, io, w = z.prirad(polia, obce)
v = {(a, b): round(c, 3) for a, b, c in zip(ip.tolist(), io.tolist(), w.tolist()) if c > 0}
assert v == {(0, 0): 1.0, (1, 0): 0.25, (1, 1): 0.75, (2, 1): 1.0}, v

r = z.scitaj(polia[:3], np.array([1.0, 4.0, 2.0]), ["orna", "orna", "ttp"], obce, "test")
assert dict(r[0]) == {"orna": 2.0, "ttp": 0.0} or dict(r[0]) == {"orna": 2.0}, r
assert dict(r[1]) == {"orna": 3.0, "ttp": 2.0}, r
try:
    z.scitaj(polia, np.ones(4), ["orna"] * 4, obce, "test")
    raise SystemExit("nepriradená pôda mala skončiť chybou")
except RuntimeError:
    pass

for plodina, sk in {"Pšenica tvrdá ozimná": "psenica", "Kukurica na siláž s podsevom": "kukurica", "Kapusta repková pravá - ozimná": "repka",
                    "Kapusta hlávková": "zelenina", "Pôda ležiaca úhorom s porastom": "uhor", "Lucerna siata": "krmoviny",
                    "Repa cukrová": "cukrova", "Repa obyčajná cviklová (Cvikla)": "zelenina", "Slnečnica hľuznatá": "ine",
                    "Reďkev siata olejná (iná ako na priamy konzum)": "ine", "Mak siaty": "mak", "": "ine"}.items():
    assert z.skupina(plodina) == sk, (plodina, z.skupina(plodina))

z.OBCE = [{"kod": "1", "okres": "A"}, {"kod": "2", "okres": "A"}, {"kod": "3", "okres": "B"}]
o, ok, sr = z.zhrn(["1", "2", "3"], [{"orna": 30.04, "ttp": 0.01}, {"orna": 10}, {}], [{"psenica": 20, "mak": 0.2}, {"mak": 9.8}, {}])
assert o == {"1": {"k": {"orna": 30.0}, "vym": 20.2, "p": {"psenica": 20}}, "2": {"k": {"orna": 10}, "vym": 9.8, "p": {"mak": 9.8}}}, o
assert ok == {"A": {"mak": 33.3, "psenica": 66.7}} and sr["vym"] == 30, (ok, sr)
# mená užívateľov sa nesmú ani načítať
zdroj = open(z.__file__, encoding="utf-8").read().split('"""', 2)[2]
assert "SUBJEKT" not in zdroj and "ICO" not in zdroj
print("OK")
