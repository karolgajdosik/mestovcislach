"""Stupeň urbanizácie obcí (DEGURBA) – Eurostat, zoznam miestnych správnych jednotiek LAU → data/obce/urbanizacia.json.

  Zdroj: https://ec.europa.eu/eurostat/web/nuts/local-administrative-units – súbor XLSX za celú EÚ, raz ročne (neskôr sa opravuje).
  Kódy: 1 = mestá, 2 = menšie mestá a predmestia, 3 = vidiecke oblasti.
  Bratislava a Košice sú v zozname len po mestských častiach; mesto dostane kód, ktorý majú všetky jeho časti.
  Zverejní sa len ročník, ktorý Eurostat označil pri Slovensku ako overený („validated“), a len keď kód majú všetky obce.
Použitie údajov je dovolené s uvedením zdroja (https://ec.europa.eu/eurostat/help/copyright-notice).
"""

from __future__ import annotations

import io
import json
import re
from datetime import datetime, timezone
from urllib.parse import urljoin

import openpyxl

from spolocne import DATA, s, spusti, zapis_ak_zmena

STRANKA = "https://ec.europa.eu/eurostat/web/nuts/local-administrative-units"
SUBOR = DATA / "obce" / "urbanizacia.json"
MESTA_Z_CASTI = {"582000": "Bratislava", "599981": "Košice"}


def najnovsi(html: str) -> tuple[int, str]:
    """(rok, odkaz) najnovšieho zoznamu LAU za EÚ."""
    odkazy = {int(r): u for u, r in re.findall(r'href="([^"]*/eu-27-lau-(\d{4})-nuts-\d{4}[^"]*)"', html, re.I)}
    if not odkazy:
        raise RuntimeError("na stránke Eurostatu nie je odkaz na zoznam LAU")
    rok = max(odkazy)
    return rok, urljoin(STRANKA, odkazy[rok])


def overene(prehlad: list[tuple]) -> bool:
    """Hárok Overview: v riadku SK je pri DEGURBA „validated“."""
    hlavicka = next((r for r in prehlad if "DEGURBA" in r), None)
    if hlavicka is None:
        raise RuntimeError("v hárku Overview chýba stĺpec DEGURBA")
    i = hlavicka.index("DEGURBA")
    return any("SK" in r and r[i] == "validated" for r in prehlad)


def spracuj(riadky: list[tuple], kody_obci: set[str]) -> dict[str, dict[str, int]]:
    """Riadky hárka SK (prvý je hlavička) → {"obce": {kód: stupeň}, "casti": {kód mestskej časti: stupeň}}."""
    h = [str(x or "").strip().upper() for x in riadky[0]]
    ik, inaz, ist = h.index("LAU CODE"), h.index("LAU NAME NATIONAL"), h.index("DEGURBA")
    obce: dict[str, int] = {}
    casti: dict[str, int] = {}
    podla_mesta: dict[str, set[int]] = {k: set() for k in MESTA_Z_CASTI}
    for r in riadky[1:]:
        if not r[ik]:
            continue
        kod, stupen = str(r[ik]).strip(), r[ist]
        if stupen not in (1, 2, 3):
            raise RuntimeError(f"neznámy stupeň urbanizácie {stupen!r} pri {r[inaz]} ({kod})")
        if kod in kody_obci:
            obce[kod] = int(stupen)
            continue
        for mesto, nazov in MESTA_Z_CASTI.items():
            if str(r[inaz]).startswith(f"{nazov} - mestská časť"):
                casti[kod] = int(stupen)
                podla_mesta[mesto].add(int(stupen))
    for mesto, stupne in podla_mesta.items():
        if mesto in kody_obci and mesto not in obce:
            if len(stupne) != 1:
                raise RuntimeError(f"{MESTA_Z_CASTI[mesto]}: mestské časti nemajú jeden spoločný stupeň ({sorted(stupne)})")
            obce[mesto] = stupne.pop()
    chyba = kody_obci - obce.keys()
    if chyba:
        raise RuntimeError(f"bez stupňa urbanizácie je {len(chyba)} obcí, napr. {sorted(chyba)[:5]}")
    return {"obce": dict(sorted(obce.items())), "casti": dict(sorted(casti.items()))}


def main() -> int:
    r = s.get(STRANKA, timeout=60)
    r.raise_for_status()
    rok, url = najnovsi(r.text)
    r = s.get(url, timeout=300)
    r.raise_for_status()
    wb = openpyxl.load_workbook(io.BytesIO(r.content), read_only=True, data_only=True)
    if not overene(list(wb["Overview"].iter_rows(values_only=True, max_row=100))):
        print(f"LAU {rok}: Slovensko ešte nie je overené, ostáva predošlý ročník.")
        return 0
    kody = {o["kod"] for o in json.loads((DATA / "obce" / "zoznam.json").read_text(encoding="utf-8"))["obce"]}
    d = spracuj(list(wb["SK"].iter_rows(values_only=True)), kody)
    zmena = zapis_ak_zmena(SUBOR, {"zdroj": STRANKA, "rok": rok, "aktualizovane": datetime.now(timezone.utc).strftime("%Y-%m-%d"), **d}, kompaktne=True)
    pocty = {k: list(d["obce"].values()).count(k) for k in (1, 2, 3)}
    print(f"LAU {rok}: {len(d['obce'])} obcí {pocty}, {len(d['casti'])} mestských častí, {'zapísané' if zmena else 'bez zmeny'}")
    return 0


if __name__ == "__main__":
    spusti(main, "Stupeň urbanizácie (Eurostat)")
