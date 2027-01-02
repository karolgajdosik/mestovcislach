"""Druhý zdroj a register pamiatok: medzera sa nahlási, bežný rozdiel nie, Košice sa sčítajú zo svojich okresov."""

import druhy_zdroj as d
import pamiatky_register as p
import zber_obce as z

OBCE = [{"kod": "599981", "nazov": "Košice", "okres": "Košice", "obyvatelia": 2_700_000}, {"kod": "1", "nazov": "Žiar", "okres": "Žiar nad Hronom", "obyvatelia": 2_700_000}]
r = p.spocitaj([{"Okres": "Košice I", "Obec": "Košice-Staré Mesto"}, {"Okres": "Košice IV", "Obec": "Košice-Juh"}, {"Okres": "Žiar nad Hronom", "Obec": "Žiar"},
                {"Okres": "X", "Obec": "Neznáma"}], OBCE)
assert r == {"599981": 2, "1": 1, "?": 1}, r
assert p.dopln({"599981": {"n": 136, "top": ["Dóm"]}, "9": {"n": 3, "top": []}}, {"599981": 796}) == {"599981": {"n": 796, "top": ["Dóm"], "w": 136}}
vek = {"599981": {"m": [1_350_000], "z": [1_340_000]}, "1": {"m": [1_350_000], "z": [1_350_000]}}
assert d.porovnania(OBCE, vek, {"599981": {"n": 796, "w": 136}, "1": {"n": 49, "w": 59}}) == [], "úplnejší web a malý rozdiel sú v poriadku"
n = d.porovnania(OBCE, vek | {"1": {"m": [1_000_000], "z": [1_000_000]}}, {"599981": {"n": 136, "w": 796}})
assert [x["subor"].split("/")[-1] for x in n] == ["zoznam.json", "pamiatky.json"] and "Košice 136 / 796" in n[1]["co"], n
dve = [{"kod": "580309", "nazov": "Mikušovce", "okres": "Lučenec", "obyvatelia": 1044}, {"kod": "513385", "nazov": "Mikušovce", "okres": "Ilava", "obyvatelia": 1044}]
assert any("okresoch Lučenec a Ilava" in x["co"] for x in d.porovnania(OBCE + dve, vek, {})), "rovnomenná obec s cudzím číslom sa nahlási"
assert not any("rovnaký počet" in x["co"] for x in d.porovnania(d.obce("zoznam"), {}, {})), "uložené údaje sú bez zámeny"

# zber: obec, ktorá v tabuľke chýba, nesmie dostať čísla rovnomennej obce z iného okresu; jediný názov sa nájde aj pod iným okresom
v = z.rovnomenne(["Mikušovce", "Mikušovce", "Košice"])
t = {("Ilava", "mikušovce"): 1044, ("Košice I-IV", "košice"): 5}
assert z.najdi(t, "Lučenec", "Mikušovce", v) is None and z.najdi(t, "Ilava", "Mikušovce", v) == 1044 and z.najdi(t, "Košice", "Košice", v) == 5
print("Druhý zdroj: OK")
