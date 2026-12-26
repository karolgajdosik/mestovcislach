"""Presný čas zverejnenia na sociálnych sieťach (workflow socialne.yml).

GitHub spúšťa plánované behy aj o 7 hodín neskôr, preto sa robot spúšťa s predstihom a na čas podľa plánu počká.

python scripts/socialne_cas.py plan         – vypíše, čo zverejniť hneď (čas už prešiel), čo potom a na kedy čakať
python scripts/socialne_cas.py cakaj <čas>  – počká do času v sekundách od roku 1970
"""
from __future__ import annotations

import datetime as dt
import sys
import time

# Rovnaké časy ukazuje kalendár v Riadiacom centre: 9:23 a 15:23 SEČ.
PRISPEVKY, REELS = dt.time(8, 23), dt.time(14, 23)
MAX_CAKANIE = dt.timedelta(minutes=345)  # úloha na GitHube smie trvať najviac 6 hodín


def plan(teraz: dt.datetime) -> dict[str, str]:
    """hned = režim pre to, čo už malo vyjsť; potom = režim pre najbližší čas dneška, ak sa naň dá počkať."""
    p, r = (dt.datetime.combine(teraz.date(), t, dt.timezone.utc) for t in (PRISPEVKY, REELS))
    if teraz >= r:
        return {"hned": "zverejni", "potom": "", "kedy": ""}
    hned, potom, kedy = ("", "prispevky", p) if teraz < p else ("prispevky", "reels", r)
    if kedy - teraz > MAX_CAKANIE:
        return {"hned": hned, "potom": "", "kedy": ""}
    return {"hned": hned, "potom": potom, "kedy": str(int(kedy.timestamp()))}


def cakaj(kedy: float) -> None:
    while (zostava := kedy - time.time()) > 0:
        time.sleep(min(zostava, 60))


if __name__ == "__main__":
    if sys.argv[1] == "cakaj":
        cakaj(min(float(sys.argv[2]), time.time() + MAX_CAKANIE.total_seconds()))
    else:
        print(*(f"{k}={v}" for k, v in plan(dt.datetime.now(dt.timezone.utc)).items()), sep="\n")
