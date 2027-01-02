"""Overí profily na Instagrame pred oslovením: či existujú, aký web uvádzajú, koľko majú sledovateľov a kedy naposledy pridali príspevok.

python scripts/socialne_overenie.py <výstupný súbor .cms>
Prostredie: META_TOKEN, FB_STRANKA_ID (nepovinné), GITHUB_EVENT_PATH (vstup `profily`, mená oddelené čiarkou)

Číta len cez Business Discovery (oficiálne rozhranie Mety, len firemné a tvorcovské účty), nič nezverejňuje ani neposiela.
Mená sa neberú z argumentov ani z prostredia kroku, aby neboli vo verejnom logu; výsledok je zašifrovaný ako ostatné neverejné čísla.
"""
from __future__ import annotations

import json
import os
import sys
import time
from pathlib import Path

import socialne as s
import socialne_neverejne as neverejne
import socialne_sledovane as sledovane

NAJVIAC = 100  # 2. 1. 2027 Meta po asi 230 profiloch za pol hodiny čítanie zastavila; limit je spoločný s robotom na zverejňovanie
PAUZA = 1.0  # sekundy medzi profilmi
POLIA = "username,name,biography,website,followers_count,media_count,media.limit(3){timestamp,like_count,comments_count}"


def mena(udalost: dict) -> list[str]:
    zoznam = list(dict.fromkeys(x.strip().lstrip("@").lower() for x in ((udalost.get("inputs") or {}).get("profily") or "").split(",") if x.strip()))
    if not zoznam or len(zoznam) > NAJVIAC or any(not sledovane.MENO.fullmatch(x) for x in zoznam):
        raise s.Chyba(f"Vstup profily musí mať 1 až {NAJVIAC} platných mien")
    return zoznam


def over(u: dict, meno: str) -> dict:
    r = s.volaj("GET", u["ig"], u["token"], fields=f"business_discovery.username({meno}){{{POLIA}}}")["business_discovery"]
    casy = sorted((sledovane.s_casom(p.get("timestamp")) or "" for p in (r.get("media") or {}).get("data", [])), reverse=True)
    return {"nazov": r.get("name"), "popis": r.get("biography"), "web": r.get("website"), "sledovatelia": r.get("followers_count"),
            "prispevkov": r.get("media_count"), "posledny": casy[0] if casy else None}


def zbierka(u: dict, zoznam: list[str], pauza: float = PAUZA) -> dict:
    """Pri obmedzení od Mety hneď prestane, zvyšok ostane neoverený (nie „neexistuje“)."""
    von: dict = {}
    for i, m in enumerate(zoznam):
        if i:
            time.sleep(pauza)
        try:
            von[m] = {"stav": "ok", **over(u, m)}
        except s.Chyba as e:
            # Kód 110 dostane neexistujúci aj súkromný či osobný účet, rozlíšiť sa to nedá.
            von[m] = {"stav": "nedostupny" if getattr(e, "kod", None) in s.ZLY_UDAJ else "chyba", "chyba": str(e)}
            if s.obmedzenia:
                break
    return von


def main() -> int:
    zoznam = mena(json.loads(Path(os.environ["GITHUB_EVENT_PATH"]).read_text(encoding="utf-8")))
    u = s.ucty(os.environ.get("META_TOKEN", "").strip(), s.WEBY[0], os.environ.get("FB_STRANKA_ID", "").strip())
    von = zbierka(u, zoznam)
    neverejne.uloz(von, Path(sys.argv[1]))
    print(f"Profilov {len(zoznam)}, overených {sum(x['stav'] == 'ok' for x in von.values())}, nedostupných {sum(x['stav'] == 'nedostupny' for x in von.values())}, nečítaných {len(zoznam) - len(von)}")
    if s.obmedzenia:
        print("::warning::Meta obmedzila čítanie, zvyšok profilov ostal neoverený")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except s.Chyba as e:
        sys.exit(f"Overenie sa nepodarilo: {e}")
