"""Dohody s partnermi o spoločných príspevkoch (socialne/dohody.json, postup v socialne/README.md).

python scripts/dohody.py                 – čo je dohodnuté, na kedy a či to v pláne naozaj sedí
python scripts/dohody.py odtlacok <id>   – odtlačok obsahu na zápis novej dohody

Robot (scripts/socialne.py) dohodnutý kus nepustí skôr, zmenený ani s veľkým meškaním. Test v kontrole PR neprejde,
keď sa zmena plánu, obsahu alebo časov robota dotkne dohody. Dohodu mení len partner svojím súhlasom, nikdy nie oprava testu.
"""
from __future__ import annotations

import datetime as dt
import hashlib
import json
from pathlib import Path
from zoneinfo import ZoneInfo

SUBOR = Path(__file__).resolve().parent.parent / "socialne" / "dohody.json"
PASMO = ZoneInfo("Europe/Bratislava")
MESKANIE = dt.timedelta(hours=2)  # neskôr už kus sám nevyjde, treba sa dohodnúť s partnerom


def nacitaj() -> dict[tuple[str, str, str], dict]:
    """Kľúč je (web, druh, id), druh je prispevok alebo reel."""
    zoznam = json.loads(SUBOR.read_text(encoding="utf-8"))
    dohody = {(d["web"], d["druh"], d["id"]): d for d in zoznam}
    if len(dohody) != len(zoznam):
        raise ValueError("V dohodách je ten istý kus dvakrát")
    return dohody


def termin(d: dict) -> dt.datetime:
    return dt.datetime.combine(dt.date.fromisoformat(d["datum"]), dt.time.fromisoformat(d["cas"]), PASMO)


def odtlacok(texty: list[str], spoluautori: list[str], subory: list[Path]) -> str:
    """Odtlačok toho, čo uvidia ľudia: hotové texty pre obe siete, pozvaní a obrázky alebo video."""
    h = hashlib.sha256(json.dumps([texty, spoluautori], ensure_ascii=False).encode())
    for f in subory:
        h.update(f.name.encode() + hashlib.sha256(f.read_bytes()).digest())
    return h.hexdigest()[:16]


def nesulad(d: dict | None, p: dict, otlacok: str) -> str:
    """Čím sa kus v pláne líši od dohody; prázdny text = sedí."""
    if not d:
        return "spoločný príspevok nemá zapísanú dohodu"
    if p["datum"] != d["datum"]:
        return f"v pláne je {p['datum']}, dohodnuté je {d['datum']}"
    if p["schvalene"] is not True:
        return "v pláne nie je schválený, partner ho však schválil"
    if d["partner"] not in p.get("spoluautori", []):
        return "chýba pozvánka pre partnera"
    if otlacok != d["odtlacok"]:
        return "obrázok, video alebo text je iný, než partner schválil"
    return ""


def cas(d: dict, teraz: dt.datetime) -> str:
    """„skoro“, „neskoro“ alebo prázdny text, keď je správny čas."""
    t = termin(d).astimezone(dt.timezone.utc)
    return "skoro" if teraz < t else "neskoro" if teraz > t + MESKANIE else ""


def main() -> int:
    import sys

    import socialne as s
    kusy = {(w.id, "reel" if w.reel else "prispevok", p["id"]): (w, p) for w in s.WEBY + s.REELS for p in s.nacitaj(w)}
    if sys.argv[1:2] == ["odtlacok"]:
        for (web, druh, id), (w, p) in kusy.items():
            if id == sys.argv[2]:
                print(web, druh, s.odtlacok_kusu(w, p))
        return 0
    zle = 0
    for k, d in sorted(nacitaj().items(), key=lambda x: termin(x[1])):
        w, p = kusy.get(k, (None, None))
        vyslo = bool(p and p["fb"] and p["ig"] and s.PREBIEHA not in (p["fb"], p["ig"]))
        n = "" if vyslo else nesulad(d, p, s.odtlacok_kusu(w, p)) if p else "v pláne chýba"
        zle += bool(n)
        print(f"{termin(d):%d. %m. %Y %H:%M}  {d['partner']}  {d['id']}: {'vyšlo' if vyslo else 'NESEDÍ, ' + n if n else 'čaká, sedí s dohodou'}")
    return 1 if zle else 0


if __name__ == "__main__":
    raise SystemExit(main())
