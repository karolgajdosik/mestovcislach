"""Druhý zdroj: dôležité čísla webu porovná s číslami z iného, nezávislého zdroja (beží po zbere Obce – nezamestnanosť, odpad, školy).

Web nič neprepisuje. Nálezy zapíše do data/strazca/druhy-zdroj.json, odkiaľ ich číta Kontrola webu (issue a e-mail)
a Riadiace centrum. Dôvod: Košice mali na webe 136 pamiatok, úradný register ich má 796 (31. 12. 2026).
Overený a správny rozdiel patrí do POVOLENE aj s dôvodom.
"""

from __future__ import annotations

import json
import subprocess
from datetime import datetime, timezone

from spolocne import DATA

POVOLENE: dict[tuple[str, str], str] = {}   # (porovnanie, kód obce): dôvod


def rozdiely(web: dict[str, float], druhy: dict[str, float], podiel: float, najmenej: float, len_menej: bool = False) -> list[tuple[str, float, float]]:
    """Obce, kde sa čísla líšia o viac než podiel aj najmenej; len_menej = iba keď má web menej (chýbajúce údaje)."""
    von = []
    for k in set(web) | set(druhy):
        a, b = web.get(k, 0), druhy.get(k, 0)
        r = b - a if len_menej else abs(a - b)
        if r > najmenej and r > podiel * max(a, b):
            von.append((k, a, b))
    return sorted(von, key=lambda x: -abs(x[1] - x[2]))


def obce(f: str) -> dict:
    return json.loads((DATA / "obce" / f"{f}.json").read_text(encoding="utf-8"))["obce"]


def porovnania(zoznam: list[dict], vek: dict, pam: dict) -> list[dict]:
    mena = {o["kod"]: o["nazov"] for o in zoznam}
    obyv = {o["kod"]: o["obyvatelia"] for o in zoznam if o.get("obyvatelia") and o["kod"] in vek}
    sucty = {k: sum(v["m"]) + sum(v["z"]) for k, v in vek.items() if k in obyv}
    ulohy = [("obyvatelia", "data/obce/zoznam.json", "obyvateľov oproti vekovým skupinám ŠÚ SR", rozdiely(obyv, sucty, 0.15, 50)),
             ("pamiatky", "data/obce/pamiatky.json", "pamiatok oproti Wikidata", rozdiely({k: v["n"] for k, v in pam.items()}, {k: v.get("w", 0) for k, v in pam.items()}, 0.3, 10, True))]
    von = []
    for idp, subor, popis, zle in ulohy:
        zle = [x for x in zle if (idp, x[0]) not in POVOLENE]
        if zle:
            text = ", ".join(f"{mena.get(k, k)} {a:g} / {b:g}" for k, a, b in zle[:5]) + (f" a ďalšie obce ({len(zle) - 5})" if len(zle) > 5 else "")
            von.append({"subor": subor, "co": f"{popis}: {text}", "vratene": False})
    # rovnomenné obce s úplne rovnakým počtom ľudí: jedna zrejme dostala čísla druhej (Mikušovce pri Lučenci a pri Ilave, 2. 1. 2027)
    videne: dict[tuple, str] = {}
    for o in zoznam:
        if (o.get("obyvatelia") or 0) > 50 and videne.setdefault((o["nazov"], o["obyvatelia"]), o["okres"]) != o["okres"]:
            von.append({"subor": "data/obce/zoznam.json", "co": f"{o['nazov']}: rovnaký počet obyvateľov ({o['obyvatelia']}) v okresoch {videne[(o['nazov'], o['obyvatelia'])]} a {o['okres']}", "vratene": False})
    celkom = sum(obyv.values())
    if not 5_200_000 < celkom < 5_700_000:
        von.append({"subor": "data/obce/zoznam.json", "co": f"súčet obyvateľov obcí je {celkom:,}".replace(",", " ") + ", čo nesedí so Slovenskom", "vratene": False})
    return von


def main() -> int:
    nalezy = porovnania(obce("zoznam"), obce("vek"), obce("pamiatky"))
    for n in nalezy:
        print(f"::warning title=Druhý zdroj::{n['subor']}: {n['co']}")
    f = DATA / "strazca" / "druhy-zdroj.json"
    stare = json.loads(f.read_text(encoding="utf-8")).get("nalezy") if f.exists() else []
    if nalezy or stare:
        f.parent.mkdir(exist_ok=True)
        f.write_text(json.dumps({"kedy": datetime.now(timezone.utc).isoformat(timespec="seconds"), "nalezy": nalezy}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        subprocess.run(["git", "add", str(f)], check=False)
    print(f"Druhý zdroj: nálezov {len(nalezy)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
