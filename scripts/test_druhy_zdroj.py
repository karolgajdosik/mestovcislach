"""Druhý zdroj a register pamiatok: medzera sa nahlási, bežný rozdiel nie, Košice sa sčítajú zo svojich okresov."""

import druhy_zdroj as d
import pamiatky_register as p

OBCE = [{"kod": "599981", "nazov": "Košice", "okres": "Košice", "obyvatelia": 2_700_000}, {"kod": "1", "nazov": "Žiar", "okres": "Žiar nad Hronom", "obyvatelia": 2_700_000}]
r = p.spocitaj([{"Okres": "Košice I", "Obec": "Košice-Staré Mesto"}, {"Okres": "Košice IV", "Obec": "Košice-Juh"}, {"Okres": "Žiar nad Hronom", "Obec": "Žiar"},
                {"Okres": "X", "Obec": "Neznáma"}], OBCE)
assert r == {"599981": 2, "1": 1, "?": 1}, r
assert p.dopln({"599981": {"n": 136, "top": ["Dóm"]}, "9": {"n": 3, "top": []}}, {"599981": 796}) == {"599981": {"n": 796, "top": ["Dóm"], "w": 136}}
vek = {"599981": {"m": [1_350_000], "z": [1_340_000]}, "1": {"m": [1_350_000], "z": [1_350_000]}}
assert d.porovnania(OBCE, vek, {"599981": {"n": 796, "w": 136}, "1": {"n": 49, "w": 59}}) == [], "úplnejší web a malý rozdiel sú v poriadku"
n = d.porovnania(OBCE, vek | {"1": {"m": [1_000_000], "z": [1_000_000]}}, {"599981": {"n": 136, "w": 796}})
assert [x["subor"].split("/")[-1] for x in n] == ["zoznam.json", "pamiatky.json"] and "Košice 136 / 796" in n[1]["co"], n
print("Druhý zdroj: OK")
