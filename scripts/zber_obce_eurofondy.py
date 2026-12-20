"""Eurofondy v obciach SR z databázy Európskej komisie Kohesio (projekty kohéznej politiky 2014–2020 a 2021–2027).

Kohesio preberá údaje z ITMS (zoznam operácií, ktorý musí každý členský štát zverejňovať) a ku každému projektu
uvádza miesto realizácie (kód obce LAU = kód obce ŠÚ SR), prijímateľa, celkové oprávnené výdavky a príspevok EÚ.
ITMS2014+ open data API automatický prístup odmieta, preto Kohesio.

Pri celoštátnych projektoch býva miestom realizácie sídlo prijímateľa (napr. ministerstvo v Bratislave).
GDPR: prijímateľa menom uvádzame len ak je to právnická osoba alebo inštitúcia (podľa právnej formy v názve).

Výstup: data/obce/eurofondy.json
  {obce: {kod: {n, eu, spolu, obdobia: {obdobie: [n, eu]}, obec: [n, eu], zoz: [[obdobie, nazov, prijimatel, eu, spolu, od, do, id]]}}}
"""

from __future__ import annotations

import csv
import io
import json
import re
import time
from datetime import datetime, timezone

from spolocne import DATA, s, spusti, zapis_ak_zmena
from zber_zmluvy_mc import PRAVNA_FORMA

ZDROJE = {
    "2014-2020": "https://kohesio.ec.europa.eu/api/data/object?id=data/projects-2014-2020/latest/SK-pp14-20-latest.csv",
    "2021-2027": "https://kohesio.ec.europa.eu/api/data/object?id=data/projects-2021-2027/latest/SK-pp21-27-latest.csv",
}
MIN_PROJEKTOV = {"2014-2020": 9000, "2021-2027": 1000}
VYSTUP = DATA / "obce" / "eurofondy.json"
MAX_ZOZ = 8


def cislo(x: str) -> float:
    try:
        return float(x or 0)
    except ValueError:
        return 0.0


def rok(d: str) -> int | None:
    m = re.search(r"(\d{4})$", d or "")
    return int(m.group(1)) if m else None


def stiahni(url: str, pokusy: int = 4):
    """Kohesio (CDN Európskej komisie) z GitHub Actions občas vráti 403, o chvíľu už súbor dá – skúsime znova s pauzou."""
    for i in range(1, pokusy + 1):
        r = s.get(url, timeout=(60, 600))
        if r.status_code != 403 or i == pokusy:
            r.raise_for_status()
            return r
        print(f"Kohesio vrátilo 403, pokus {i}/{pokusy} – skúsim znova o {90 * i} s", flush=True)
        time.sleep(90 * i)


def main() -> int:
    ico_obci = json.loads((DATA / "obce" / "ico.json").read_text(encoding="utf-8"))
    obce: dict[str, dict] = {}
    spolu_projektov = 0
    for obdobie, url in ZDROJE.items():
        r = stiahni(url)
        riadky = list(csv.DictReader(io.StringIO(r.content.decode("utf-8-sig"))))
        print(f"{obdobie}: {len(riadky)} projektov", flush=True)
        if len(riadky) < MIN_PROJEKTOV[obdobie]:
            raise RuntimeError(f"Kohesio {obdobie}: len {len(riadky)} projektov – neúplné dáta nezapisujem")
        spolu_projektov += len(riadky)
        for x in riadky:
            m = re.fullmatch(r"SK_(\d{6})", (x.get("LAU_IDs") or "").strip())
            if not m:
                continue
            kod = m.group(1)
            eu, celk = cislo(x.get("Project_EU_Budget")), cislo(x.get("Total_Eligible_Expenditure_amount"))
            prij = (x.get("Beneficiary_Name") or "").strip()
            ico_p = re.sub(r"\D", "", x.get("Beneficiary_Local_Identifier") or "").zfill(8)
            je_obec = (ico_obci.get(kod) and ico_p == ico_obci[kod].zfill(8)) or bool(re.match(r"^(obec|mesto)\b", prij, re.I))
            qid = (x.get("Operation_Unique_Identifier") or "").rsplit("/", 1)[-1]
            o = obce.setdefault(kod, {"n": 0, "eu": 0.0, "spolu": 0.0, "obdobia": {}, "obec": [0, 0.0], "zoz": []})
            o["n"] += 1
            o["eu"] += eu
            o["spolu"] += celk
            ob = o["obdobia"].setdefault(obdobie, [0, 0.0])
            ob[0] += 1
            ob[1] += eu
            if je_obec:
                o["obec"][0] += 1
                o["obec"][1] += eu
            nazov = re.sub(r"\s+", " ", x.get("Operation_Name_Programme_Language") or x.get("Operation_Name_English") or "").strip()[:160]
            o["zoz"].append([obdobie, nazov, prij[:100] if PRAVNA_FORMA.search(prij) else None, round(eu), round(celk),
                             rok(x.get("Operation_Start_Date")), rok(x.get("Operation_End_Date")), qid])
    for o in obce.values():
        o["eu"], o["spolu"] = round(o["eu"]), round(o["spolu"])
        o["obec"][1] = round(o["obec"][1])
        for v in o["obdobia"].values():
            v[1] = round(v[1])
        o["zoz"] = sorted(o["zoz"], key=lambda z: -z[3])[:MAX_ZOZ]
    print(f"Spolu {spolu_projektov} projektov, priradených {sum(o['n'] for o in obce.values())} v {len(obce)} obciach")
    if len(obce) < 1500:
        raise RuntimeError(f"Len {len(obce)} obcí s projektmi – podozrivo málo, nezapisujem")
    data = {
        "aktualizovane": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "zdroj": {"nazov": "Európska komisia – Kohesio (projekty kohéznej politiky EÚ, údaje z ITMS)", "url": "https://kohesio.ec.europa.eu"},
        "obce": dict(sorted(obce.items())),
    }
    print("Zapísané" if zapis_ak_zmena(VYSTUP, data, kompaktne=True) else "Bez zmeny")
    return 0


if __name__ == "__main__":
    spusti(main, "Eurofondy obcí (Kohesio)")
