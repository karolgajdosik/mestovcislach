"""Presný čas zverejnenia na sociálnych sieťach (workflow socialne.yml).

GitHub spúšťa plánované behy aj o 7 hodín neskôr, preto sa robot spúšťa s predstihom a na čas podľa plánu počká.
Deň aj hodina sú vždy v slovenskom čase, rovnako ako v scripts/socialne.py.

python scripts/socialne_cas.py plan         – vypíše, čo zverejniť hneď (čas už prešiel), čo potom, na kedy čakať a pre ktorý deň
python scripts/socialne_cas.py mesto-dna    – to isté pre sériu Mesto dňa (workflow mesto-dna.yml)
python scripts/socialne_cas.py vecer        – to isté pre druhé video dňa (workflow socialne-vecer.yml)
python scripts/socialne_cas.py cakaj <čas>  – počká do času v sekundách od roku 1970
"""
from __future__ import annotations

import datetime as dt
import json
import sys
import time
from pathlib import Path
from zoneinfo import ZoneInfo

# Rovnaké časy ukazuje kalendár v Riadiacom centre.
PASMO = ZoneInfo("Europe/Bratislava")
PRISPEVKY, REELS = dt.time(9, 23), dt.time(15, 23)
MESTO_DNA, MESTO_DNA_DO = dt.time(12, 23), dt.time(14, 45)  # neskôr by sa kus miešal s videami o 15:23, vyjde až na druhý deň
VECER, VECER_DO = dt.time(19, 23), dt.time(22, 0)  # druhé video dňa; neskôr v noci už nevyjde
SOCIALNE = Path(__file__).resolve().parent.parent / "socialne"
PAUZA = SOCIALNE / "pauza.json"  # zapíše ju robot, keď Meta ohlási obmedzenie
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


def plan_serie(teraz: dt.datetime, kusy: list[dict]) -> dict[str, str]:
    """Ako plan, ale pre sériu Mesto dňa. Keď dnes nie je čo zverejniť, beh hneď skončí."""
    den = teraz.astimezone(PASMO).date().isoformat()
    caka = any(p["schvalene"] is True and p["datum"] and p["datum"] <= den and not p["ig"] for p in kusy) and all(p.get("vyslo") != den for p in kusy)
    return okno(teraz, "mesto-dna", MESTO_DNA, MESTO_DNA_DO, caka)


def plan_vecera(teraz: dt.datetime, kusy: list[dict], do: str = "") -> dict[str, str]:
    """Ako plan, ale pre druhé video dňa. `do` = posledný deň pauzy po obmedzení od Mety."""
    den = teraz.astimezone(PASMO).date().isoformat()
    caka = den > do and any(p["schvalene"] is True and p.get("cas") and p["datum"] == den and not (p["fb"] and p["ig"]) for p in kusy)
    return okno(teraz, "vecer", VECER, VECER_DO, caka)


def okno(teraz: dt.datetime, rezim: str, od_: dt.time, do_: dt.time, caka: bool) -> dict[str, str]:
    den = teraz.astimezone(PASMO).date()
    od, do = (dt.datetime.combine(den, t, PASMO).astimezone(dt.timezone.utc) for t in (od_, do_))
    v = {"hned": "", "potom": "", "kedy": "", "den": den.isoformat()}
    if not caka or teraz >= do or od - teraz > MAX_CAKANIE:
        return v
    return {**v, "hned": rezim} if teraz >= od else {**v, "potom": rezim, "kedy": str(int(od.timestamp()))}


def pauza_do() -> str:
    return json.loads(PAUZA.read_text(encoding="utf-8"))["do"] if PAUZA.exists() else ""


def cakaj(kedy: float) -> None:
    while (zostava := kedy - time.time()) > 0:
        time.sleep(min(zostava, 60))


if __name__ == "__main__":
    if sys.argv[1] == "cakaj":
        cakaj(min(float(sys.argv[2]), time.time() + MAX_CAKANIE.total_seconds()))
    else:
        teraz = dt.datetime.now(dt.timezone.utc)
        kusy = lambda vzor: [json.loads(f.read_text(encoding="utf-8")) for f in SOCIALNE.glob(vzor)]  # noqa: E731
        v = plan_serie(teraz, kusy("mesto-dna/*/prispevok.json")) if sys.argv[1] == "mesto-dna" else plan_vecera(teraz, kusy("reels*/*/reel.json"), pauza_do()) if sys.argv[1] == "vecer" else plan(teraz)
        print(*(f"{k}={x}" for k, x in v.items()), sep="\n")
