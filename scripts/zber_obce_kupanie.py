"""Kvalita vody na kúpanie – ročné hodnotenie prírodných kúpacích lokalít (EEA, smernica 2006/7/ES) → data/obce/kupanie.json.

Spúšťa sa RAZ ROČNE RUČNE (nová verzia vychádza začiatkom júna) – EEA blokuje behy z GitHub Actions, preto nemá workflow:
  1. na stránke ZDROJ stiahnuť Excel „Status of bathing water“ (Direct download),
  2. python scripts/zber_obce_kupanie.py cesta/k/suboru.xlsx
  3. skontrolovať výpis a zmenu poslať cez pull request.

Obec v súbore nie je: lokalita sa priradí podľa polohy do hraníc obce (OpenStreetMap); bod mimo všetkých hraníc
(napr. na štátnej hranici) najbližšej obci do 1 km. Ukladá sa len názov lokality, poloha a trieda kvality.
"""

from __future__ import annotations

import re
import sys
from collections import defaultdict
from datetime import datetime, timezone

from spolocne import DATA, spusti, zapis_ak_zmena

ZDROJ = "https://www.eea.europa.eu/en/datahub/datahubitem-view/c3858959-90da-4c1b-b9ca-492db0e514df"
# poradie od najlepšej; kľúč sa ukladá, slovenský názov je v src/lib/obce.ts
TRIEDY = {"excellent": "vyborna", "good": "dobra", "sufficient": "dostatocna", "poor": "nevyhovujuca"}
MAX_MIMO_KM = 1.0
ROKOV = 5


def trieda(x: object) -> str | None:
    """„1 - Excellent“, „Excellent“ → „vyborna“; „Not classified…“ → „neklasifikovana“; prázdne → None (lokalita v tom roku nebola)."""
    t = re.sub(r"^\s*\d+\s*-\s*", "", str(x or "")).strip().lower()
    if not t:
        return None
    for k, v in TRIEDY.items():
        if t.startswith(k):
            return v
    if "not classified" in t or "insufficient" in t:
        return "neklasifikovana"
    raise RuntimeError(f"neznáma trieda kvality: {x!r}")


def stlpec(hlavicka: list[str], *vzory: str) -> int:
    for v in vzory:
        for i, h in enumerate(hlavicka):
            if re.fullmatch(v, h, re.I):
                return i
    raise RuntimeError(f"chýba stĺpec {vzory[0]}; hlavička: {hlavicka[:40]}")


def lokality(subor: str) -> tuple[int, list[dict]]:
    """(posledný rok, slovenské lokality z Excelu)"""
    import openpyxl
    wb = openpyxl.load_workbook(subor, read_only=True, data_only=True)
    for ws in wb.worksheets:
        it = ws.iter_rows(values_only=True)
        hl = [str(x or "").strip() for x in next(it, ())]
        roky = {int(m.group(1)): i for i, h in enumerate(hl) if (m := re.fullmatch(r"quality_?(20\d\d)", h, re.I))}
        if roky:
            break
    else:
        raise RuntimeError("v súbore nie je hárok so stĺpcami quality<rok>")
    ik, iid, inz = stlpec(hl, "countryCode", "country"), stlpec(hl, "bathingWaterIdentifier"), stlpec(hl, "nameText", "bathingWaterName", "name")
    ila, ilo = stlpec(hl, "lat", "latitude"), stlpec(hl, "lon", "longitude")
    rok = max(roky)
    out = []
    for r in it:
        if str(r[ik] or "").strip().upper() not in ("SK", "SLOVAKIA"):
            continue
        q = {y: t for y in sorted(roky)[-ROKOV:] if (t := trieda(r[roky[y]]))}
        if rok not in q:  # lokalita sa už nesleduje
            continue
        out.append({"id": str(r[iid]).strip(), "nazov": re.sub(r"\s+", " ", str(r[inz])).strip(), "lat": float(r[ila]), "lon": float(r[ilo]), "q": q})
    return rok, out


def prirad(loc: list[dict]) -> dict[str, list]:
    from shapely.geometry import Point
    from zber_obce_ovzdusie import km
    from zber_obce_wiki_osm import hranice
    hr = hranice()
    if len(hr) < 2500:
        raise RuntimeError(f"len {len(hr)} hraníc obcí")
    obce = defaultdict(list)
    for x in loc:
        bod = Point(x["lon"], x["lat"])
        kod = next((k for k, g in hr.items() if g.covers(bod)), None)
        if kod is None:
            k2, g2 = min(hr.items(), key=lambda t: t[1].distance(bod))
            from shapely.ops import nearest_points
            n = nearest_points(g2, bod)[0]
            d = km((x["lat"], x["lon"]), (n.y, n.x))
            if d > MAX_MIMO_KM:
                print(f"  VYNECHANÉ {x['nazov']}: {d:.1f} km od najbližšej obce")
                continue
            kod = k2
        obce[kod].append({"n": x["nazov"], "p": [round(x["lat"], 5), round(x["lon"], 5)], "q": {str(k): v for k, v in x["q"].items()}})
    return {k: sorted(v, key=lambda t: t["n"]) for k, v in sorted(obce.items())}


def main() -> int:
    if len(sys.argv) != 2:
        raise RuntimeError("použitie: python scripts/zber_obce_kupanie.py subor.xlsx (postup je v hlavičke skriptu)")
    rok, loc = lokality(sys.argv[1])
    if not 20 <= len(loc) <= 100:
        raise RuntimeError(f"nezvyčajný počet slovenských lokalít: {len(loc)}")
    obce = prirad(loc)
    nazvy = {o["kod"]: o["nazov"] for o in __import__("zber_obce_temy").OBCE}
    for k, v in obce.items():
        print(f"  {nazvy.get(k, k)}: " + "; ".join(f"{x['n']} ({x['q'][str(rok)]})" for x in v))
    print(f"Kúpanie {rok}: {len(loc)} lokalít, priradených {sum(map(len, obce.values()))} v {len(obce)} obciach")
    zapis_ak_zmena(DATA / "obce" / "kupanie.json", {
        "aktualizovane": datetime.now(timezone.utc).isoformat(timespec="seconds"), "rok": rok,
        "zdroj": {"nazov": "Európska environmentálna agentúra (EEA) a GR pre životné prostredie – Status of bathing water", "url": ZDROJ, "licencia": "CC BY 4.0"},
        "obce": obce}, kompaktne=True)
    return 0


if __name__ == "__main__":
    spusti(main, "Obce – kvalita vody na kúpanie (EEA)")
