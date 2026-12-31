"""Výber bežného dňa pre MHD Prešov: prázdninový deň bez školských liniek sa nesmie vybrať."""

import json
from datetime import date, timedelta
from pathlib import Path

from zber_mhd_presov import bezny_den

prazdniny = [o for r in json.loads((Path(__file__).resolve().parent.parent / "data" / "prazdniny.json").read_text(encoding="utf-8"))["roky"] for o in r["obdobia"]]
dni = [date(2026, 12, 19) + timedelta(days=i) for i in range(100)]
spoje = {d.strftime("%Y%m%d"): 1466 if date(2026, 12, 23) <= d <= date(2027, 1, 7) else 1600 for d in dni}
assert bezny_den(spoje, "20261228", prazdniny) == "20270108", "cez Vianoce prvý školský deň"
assert bezny_den(spoje, "20261221", prazdniny) == "20261221", "pred prázdninami najbližší pracovný deň"
len_prazdniny = {d: n for d, n in spoje.items() if "20261223" <= d <= "20270107"}
assert bezny_den(len_prazdniny, "20261228", prazdniny) == "20261228", "keď iné dni v poriadku nie sú, stačí prázdninový"
print("MHD Prešov – výber bežného dňa: OK")
