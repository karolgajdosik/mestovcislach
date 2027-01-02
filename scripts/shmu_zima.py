"""Namerané dni so snehom a mrazom na staniciach SHMÚ -> data/shmu-zima.json

python scripts/shmu_zima.py [2025]   (rok, v ktorom zima začína; bez parametra posledná ukončená)
Zdroj: opendata.shmu.sk, denné údaje klimatologických staníc. Kódy staníc overené podľa danubehis.org (SHMÚ) a WMO.
Snehová pokrývka 995 a 999 znamená nesúvislý sneh alebo poprašok, ako deň so snehom sa neráta. Prázdna hodnota = bez snehu.
Mestá sú podľa staníc v meste alebo na jeho letisku; počasový model (data/obce/klima.json) je na porovnávanie miest príliš hrubý.
"""
import datetime as dt
import json
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

URL = "https://opendata.shmu.sk/meteorology/climate/recent/data/daily/{0}/kli-inter%20-%20{0}.json"
STANICE = {11826: "Piešťany", 11841: "Žilina", 11855: "Nitra", 11867: "Prievidza", 11880: "Dudince", 11900: "Žiar nad Hronom",
           11903: "Sliač", 11927: "Lučenec", 11934: "Poprad", 11944: "Rožňava", 11968: "Košice"}


def stiahni(mesiac):
    r = urllib.request.Request(URL.format(mesiac), headers={"User-Agent": "mestovcislach.sk (info@mestovcislach.sk)"})
    with urllib.request.urlopen(r, timeout=120) as f:
        return json.load(f)["data"]


def main():
    dnes = dt.date.today()
    rok = int(sys.argv[1]) if len(sys.argv) > 1 else dnes.year - (1 if dnes.month >= 6 else 2)
    zima = [f"{rok}-{m:02}" for m in (10, 11, 12)] + [f"{rok + 1}-{m:02}" for m in (1, 2, 3, 4)]
    mesiace = sorted({*zima, *(f"{rok}-{m:02}" for m in range(1, 13))})
    with ThreadPoolExecutor(4) as ex:
        riadky = [r for d in ex.map(stiahni, mesiace) for r in d if r["ind_kli"] in STANICE]
    sneh = lambda v: v is not None and 1 <= v < 900
    von = {}
    for kod, mesto in STANICE.items():
        z = {r["datum"][:10]: r for r in riadky if r["ind_kli"] == kod and r["datum"][:7] in zima}
        k = {r["datum"][:10]: r for r in riadky if r["ind_kli"] == kod and r["datum"][:4] == str(rok)}
        zle = [d for d, r in {**z, **k}.items() if r["t_min"] is None or (r["sneh_pokr"] or 0) < 0]
        if zle or len(z) < 212 or len(k) < 365:
            sys.exit(f"{mesto}: neúplné údaje ({len(z)} a {len(k)} dní, chýba {len(zle)}), nič neukladám")
        von[mesto] = {"sneh": sum(sneh(r["sneh_pokr"]) for r in z.values()), "sneh_max": max([r["sneh_pokr"] for r in z.values() if sneh(r["sneh_pokr"])], default=0),
                      "novy_sneh": sum(sneh(r["sneh_novy"]) for r in z.values()), "mraz_rok": sum(r["t_min"] < 0 for r in k.values())}
    Path(__file__).resolve().parent.parent.joinpath("data/shmu-zima.json").write_text(json.dumps(
        {"zdroj": "SHMÚ, opendata.shmu.sk", "zima": f"október {rok} až apríl {rok + 1}", "rok_mrazu": rok, "stanice": von}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(json.dumps(von, ensure_ascii=False))


main()
