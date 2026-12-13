"""Nadlimitné verejné obstarávania obcí a miest SR z vestníka EÚ (TED, api.ted.europa.eu).

TED obsahuje oznámenia o výsledku obstarávania nad finančnými limitmi EÚ (pri obciach najmä stavby nad ~5,5 mil. €
a tovary či služby nad ~220 tis. €, pri sektorových a sociálnych službách iné limity). Podlimitné zákazky a zákazky
s nízkou hodnotou sú len vo vestníku ÚVO, ktorého vyhľadávanie je chránené captchou – tie preto nezbierame.

Obec spoznáme podľa IČO verejného obstarávateľa (data/obce/ico.json). Víťaza uvádzame menom len ak je to
právnická osoba alebo inštitúcia (podľa právnej formy v názve) – fyzické osoby a živnostníkov len započítame.

Výstup: data/obce/obstaravanie.json  {obce: {kod: {n, suma, jedna, zoz: [[datum, nazov, suma, ponuk, [vitazi], cislo]]}}}
"""

from __future__ import annotations

import json
import re
import time
from datetime import date, datetime, timezone

from spolocne import DATA, s, spusti, zapis_ak_zmena
from zber_zmluvy_mc import PRAVNA_FORMA

API = "https://api.ted.europa.eu/v3/notices/search"
OD = "20230101"
VYSTUP = DATA / "obce" / "obstaravanie.json"
POLIA = ["publication-number", "publication-date", "organisation-identifier-buyer", "notice-title", "total-value",
         "total-value-cur", "winner-name", "winner-identifier", "received-submissions-type-code",
         "received-submissions-type-val", "contract-nature"]
MAX_ZOZ = 8


def ico(x: str) -> str | None:
    i = re.sub(r"\D", "", x or "")
    return i.zfill(8) if 6 <= len(i) <= 8 else None


def stiahni() -> list[dict]:
    """Všetky oznámenia o výsledku so slovenským obstarávateľom od OD (stránkovanie ITERATION)."""
    vsetky: list[dict] = []
    token = None
    while True:
        telo = {"query": f"buyer-country=SVK AND form-type=result AND publication-date>={OD}", "fields": POLIA,
                "limit": 250, "paginationMode": "ITERATION", "checkQuerySyntax": False}
        if token:
            telo["iterationNextToken"] = token
        for pokus in range(5):
            r = s.post(API, json=telo, timeout=120)
            if r.status_code < 500 and r.status_code != 429:
                break
            time.sleep(10 * (pokus + 1))
        r.raise_for_status()
        j = r.json()
        dav = j.get("notices", [])
        vsetky.extend(dav)
        token = j.get("iterationNextToken")
        celkom = j.get("totalNoticeCount")
        print(f"  {len(vsetky)}/{celkom}", flush=True)
        if not dav or not token:
            break
        time.sleep(0.5)
    if celkom and len(vsetky) < celkom * 0.98:
        raise RuntimeError(f"TED vrátil len {len(vsetky)} z {celkom} oznámení – neúplné dáta nezapisujem")
    return vsetky


def slk(x) -> str:
    if isinstance(x, dict):
        v = x.get("slk") or next(iter(x.values()), "")
        return (v[0] if isinstance(v, list) else v) or ""
    return x or ""


def nazov_zakazky(n: dict) -> str:
    t = slk(n.get("notice-title"))
    # „Slovensko – CPV popis – vlastný názov“ → vlastný názov
    casti = t.split(" – ", 2)
    t = casti[2] if len(casti) == 3 else t
    return re.sub(r"\s+", " ", t).strip()[:160]


def ponuk(n: dict) -> int | None:
    kody, hodnoty = n.get("received-submissions-type-code") or [], n.get("received-submissions-type-val") or []
    p = [int(v) for k, v in zip(kody, hodnoty) if k == "tenders" and str(v).isdigit()]
    return max(p) if p else None


def vitazi(n: dict) -> tuple[list[str], int]:
    """Mená víťazov – právnické osoby; fyzické osoby len spočíta."""
    w = n.get("winner-name")
    mena = w.get("slk") or next(iter(w.values()), []) if isinstance(w, dict) else (w or [])
    pravnicke, fo = [], 0
    for m in dict.fromkeys(mena):
        if PRAVNA_FORMA.search(m):
            pravnicke.append(m[:100])
        else:
            fo += 1
    return pravnicke, fo


def main() -> int:
    ico_obci = json.loads((DATA / "obce" / "ico.json").read_text(encoding="utf-8"))
    kod_podla_ico = {i.zfill(8): k for k, i in ico_obci.items() if i}
    if len(kod_podla_ico) < 2800:
        raise RuntimeError(f"data/obce/ico.json má len {len(kod_podla_ico)} IČO obcí")

    oznamenia = stiahni()
    obce: dict[str, dict] = {}
    for n in oznamenia:
        kody = {kod_podla_ico[i] for i in map(ico, n.get("organisation-identifier-buyer") or []) if i in kod_podla_ico}
        if not kody:
            continue
        cur = (n.get("total-value-cur") or ["EUR"])[0]
        suma = n.get("total-value") if cur == "EUR" else None
        v, fo = vitazi(n)
        zaznam = [str(n.get("publication-date", ""))[:10], nazov_zakazky(n), round(suma) if suma else None, ponuk(n),
                  v + ([f"{fo} fyzická osoba" if fo == 1 else f"{fo} fyzické osoby"] if fo else []),
                  n.get("publication-number")]
        for kod in kody:
            o = obce.setdefault(kod, {"n": 0, "suma": 0, "jedna": 0, "zoz": []})
            o["n"] += 1
            o["suma"] += zaznam[2] or 0
            o["jedna"] += zaznam[3] == 1
            o["zoz"].append(zaznam)
    for o in obce.values():
        o["zoz"].sort(key=lambda z: (-(z[2] or 0), z[0]))
        o["zoz"] = o["zoz"][:MAX_ZOZ]
    print(f"Oznámení {len(oznamenia)}, z toho obcí {sum(o['n'] for o in obce.values())} v {len(obce)} obciach")
    if len(obce) < 100:
        raise RuntimeError(f"Len {len(obce)} obcí s obstarávaním – podozrivo málo, nezapisujem")

    data = {
        "aktualizovane": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "od": f"{OD[:4]}-{OD[4:6]}-{OD[6:]}", "do": date.today().isoformat(),
        "zdroj": {"nazov": "Úradný vestník EÚ – TED, oznámenia o výsledku verejného obstarávania",
                  "url": "https://ted.europa.eu"},
        "obce": dict(sorted(obce.items())),
    }
    print("Zapísané" if zapis_ak_zmena(VYSTUP, data, kompaktne=True, ignoruj=("aktualizovane", "do")) else "Bez zmeny")
    return 0


if __name__ == "__main__":
    spusti(main, "Obstarávanie obcí (TED)")
