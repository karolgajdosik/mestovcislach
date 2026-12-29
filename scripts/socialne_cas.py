"""Presný čas zverejnenia na sociálnych sieťach (workflow socialne.yml).

GitHub spúšťa plánované behy aj o 7 hodín neskôr, preto sa robot spúšťa s predstihom a na čas podľa plánu počká.
Deň aj hodina sú vždy v slovenskom čase, rovnako ako v scripts/socialne.py.

python scripts/socialne_cas.py plan         – vypíše, čo zverejniť hneď (čas už prešiel), čo potom, na kedy čakať a pre ktorý deň
python scripts/socialne_cas.py cakaj <čas>  – počká do času v sekundách od roku 1970
"""
from __future__ import annotations

import datetime as dt
import sys
import time
from zoneinfo import ZoneInfo

# Rovnaké časy ukazuje kalendár v Riadiacom centre.
PASMO = ZoneInfo("Europe/Bratislava")
PRISPEVKY, REELS = dt.time(9, 23), dt.time(15, 23)
MAX_CAKANIE = dt.timedelta(minutes=345)  # úloha na GitHube smie trvať najviac 6 hodín


def plan(teraz: dt.datetime) -> dict[str, str]:
    """hned = režim pre to, čo už malo vyjsť; potom = režim pre najbližší čas dneška, ak sa naň dá počkať; den = slovenský deň, ktorého sa plán týka (beh sa môže pretiahnuť cez polnoc)."""
    den = teraz.astimezone(PASMO).date()
    p, r = (dt.datetime.combine(den, t, PASMO).astimezone(dt.timezone.utc) for t in (PRISPEVKY, REELS))
    den = den.isoformat()
    if teraz >= r:
        return {"hned": "zverejni", "potom": "", "kedy": "", "den": den}
    hned, potom, kedy = ("", "prispevky", p) if teraz < p else ("prispevky", "reels", r)
    if kedy - teraz > MAX_CAKANIE:
        return {"hned": hned, "potom": "", "kedy": "", "den": den}
    return {"hned": hned, "potom": potom, "kedy": str(int(kedy.timestamp())), "den": den}


def cakaj(kedy: float) -> None:
    while (zostava := kedy - time.time()) > 0:
        time.sleep(min(zostava, 60))


if __name__ == "__main__":
    if sys.argv[1] == "cakaj":
        cakaj(min(float(sys.argv[2]), time.time() + MAX_CAKANIE.total_seconds()))
    else:
        print(*(f"{k}={v}" for k, v in plan(dt.datetime.now(dt.timezone.utc)).items()), sep="\n")
