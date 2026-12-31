"""Počty pamiatkových objektov v obciach z úradného registra (Ministerstvo kultúry SR, CSV za každý kraj, stav 19. 12. 2019).

Wikidata, odkiaľ berieme názvy najznámejších pamiatok, majú pri niektorých mestách veľké medzery (Košice 136 z 796),
preto sa počet na webe berie z registra. Vlastnícku formu ani autorov z registra nečítame.

Použitie: python scripts/pamiatky_register.py    prepočíta uložené data/obce/pamiatky.json
"""

from __future__ import annotations

import csv
import io
import json
import re
import unicodedata
from collections import Counter

from spolocne import DATA, s, spusti

KRAJE = {"Bratislavský": "13a86d1f-c8f2-4f14-af51-a454b6e5ae8d", "Trnavský": "4148c190-1976-4c79-b40b-c303fbc436f0",
         "Trenčiansky": "586e9191-9095-4991-bfd6-fb1fd04c59f6", "Nitriansky": "a62d68df-f7be-487f-b6d9-d5293e7d84a4",
         "Žilinský": "dc413b1c-3c2e-454f-b986-d15e1c16093c", "Banskobystrický": "8b7e31d2-4273-46bd-9bee-19de81d857d5",
         "Prešovský": "a0045547-0168-4a99-9c02-03887b4efa6f", "Košický": "4f33bc43-1125-4fbc-82d4-7641476a606f"}
ZDROJ = {"nazov": "Ministerstvo kultúry SR – Register nehnuteľných národných kultúrnych pamiatok (počty), Wikidata (názvy)",
         "url": "https://data.slovensko.sk/datasety", "stav": "2019-12-19"}
MESTA = {"Bratislava": "582000", "Košice": "599981"}


def norm(x: str) -> str:
    return re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", x.lower()).encode("ascii", "ignore").decode())


def spocitaj(riadky: list[dict], obce: list[dict]) -> Counter:
    """Kód obce -> počet objektov. Okresy Bratislava I–V a Košice I–IV patria mestu, mestá s časťami („X-Y“) obci X."""
    podla = {(norm(o["okres"]), norm(o["nazov"])): o["kod"] for o in obce}
    n: Counter = Counter()
    for x in riadky:
        okres, obec = x["Okres"].strip(), x["Obec"].strip()
        mesto = re.fullmatch(r"(Bratislava|Košice)( [IV]+)?", okres)
        kod = MESTA[mesto[1]] if mesto else podla.get((norm(okres), norm(obec))) or podla.get((norm(okres), norm(obec.split("-")[0])))
        n[kod or "?"] += 1
    return n


def register() -> Counter:
    riadky: list[dict] = []
    for kraj, uid in KRAJE.items():
        r = s.get(f"https://data.slovensko.sk/download?id={uid}", timeout=300)
        r.raise_for_status()
        casti = list(csv.DictReader(io.StringIO(r.content.decode("utf-8-sig"))))
        if len(casti) < 1000:
            raise RuntimeError(f"Register pamiatok, {kraj} kraj: len {len(casti)} riadkov")
        riadky += casti
    n = spocitaj(riadky, json.loads((DATA / "obce" / "zoznam.json").read_text(encoding="utf-8"))["obce"])
    if n.pop("?", 0) > len(riadky) * 0.01:
        raise RuntimeError("Register pamiatok: priveľa riadkov bez obce, zmenila sa štruktúra súboru")
    return n


def dopln(obce: dict[str, dict], reg: Counter) -> dict[str, dict]:
    """Počet n z registra, w = počet vo Wikidata (na porovnanie v druhy_zdroj.py). Obec bez pamiatky aj bez UNESCO sa vynechá."""
    von = {}
    for kod in sorted(set(obce) | set(reg)):
        v = obce.get(kod, {})
        n = reg.get(kod, 0)
        if n or v.get("unesco"):
            von[kod] = {"n": n, "top": v.get("top", []), **({"unesco": 1} if v.get("unesco") else {}), "w": v.get("w", v.get("n", 0))}
    return von


def main() -> int:
    f = DATA / "obce" / "pamiatky.json"
    d = json.loads(f.read_text(encoding="utf-8"))
    d["zdroj"], d["obce"] = ZDROJ, dopln(d["obce"], register())
    f.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Pamiatky: {sum(v['n'] for v in d['obce'].values())} objektov v {len(d['obce'])} obciach, Košice {d['obce']['599981']['n']}")
    return 0


if __name__ == "__main__":
    spusti(main, "Register pamiatok")
