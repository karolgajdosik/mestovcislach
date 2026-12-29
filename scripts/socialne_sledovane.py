"""Verejné príspevky profilov zo socialne/sledovane.json ako podklad na námety pre Riadiace centrum (popis: socialne/README.md).

python scripts/socialne_sledovane.py <priečinok s predošlým výstupom> <výstupný priečinok>
Prostredie: META_TOKEN, FB_STRANKA_ID (nepovinné)

Instagram číta cez Business Discovery (len firemné a tvorcovské účty), YouTube a weby cez RSS alebo Atom.
Raz za deň alebo po zmene zoznamu; inak skopíruje predošlý výstup. Vetva siete-data je verejná a texty sú cudzie,
preto idú zašifrované do sledovane.cms. V sledovane-stav.json je len čas a odtlačok zoznamu, v logu len počty.
"""
from __future__ import annotations

import datetime as dt
import hashlib
import json
import os
import re
import shutil
import sys
import time
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
from html import unescape
from pathlib import Path

import requests

import socialne as s
import socialne_neverejne as neverejne

ZOZNAM = s.KOREN / "socialne" / "sledovane.json"
STAV, DATA = "sledovane-stav.json", "sledovane.cms"
INTERVAL = dt.timedelta(hours=20)
NAJVIAC = 50
MENO = re.compile(r"[A-Za-z0-9._]{1,30}")
ATOM, MEDIA = "{http://www.w3.org/2005/Atom}", "{http://search.yahoo.com/mrss/}"
POLIA = ("username,name,followers_count,media_count,media.limit(%d)"
         "{id,caption,permalink,timestamp,like_count,comments_count,view_count,media_type,media_product_type}" % NAJVIAC)


def instagram(u: dict, meno: str) -> dict:
    if not MENO.fullmatch(meno):
        raise s.Chyba("neplatné meno účtu")
    r = s.volaj("GET", u["ig"], u["token"], fields=f"business_discovery.username({meno}){{{POLIA}}}")["business_discovery"]
    return {"nazov": r.get("name") or meno, "url": f"https://www.instagram.com/{meno}/", "sledovatelia": r.get("followers_count"), "prispevkov": r.get("media_count"),
            # Skryté lajky Meta vynechá; ostanú None, nie nula.
            "prispevky": [{"url": p.get("permalink"), "kedy": s_casom(p.get("timestamp")), "text": p.get("caption") or "",
                           "druh": "reel" if p.get("media_product_type") == "REELS" else {"CAROUSEL_ALBUM": "karusel", "VIDEO": "video"}.get(p.get("media_type"), "obrazok"),
                           "lajky": p.get("like_count"), "komentare": p.get("comments_count"), "prehratia": p.get("view_count")}
                          for p in (r.get("media") or {}).get("data", [])]}


def s_casom(t: str | None) -> str | None:
    """Čas z Mety (…+0000), Atom alebo RSS ako UTC; čo sa nedá prečítať, je None."""
    if not t:
        return None
    for citaj in (lambda: dt.datetime.fromisoformat(re.sub(r"([+-]\d\d)(\d\d)$", r"\1:\2", t.strip()).replace("Z", "+00:00")), lambda: parsedate_to_datetime(t)):
        try:
            d = citaj()
            return (d if d.tzinfo else d.replace(tzinfo=dt.timezone.utc)).astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        except (TypeError, ValueError):
            continue
    return None


def stiahni(url: str, pokusy: int = 3) -> bytes:
    """YouTube RSS občas na chvíľu vráti 404 alebo 500, preto sa skúša znova."""
    chyba = ""
    for i in range(pokusy):
        try:
            r = requests.get(url, timeout=30, headers={"User-Agent": "mestovcislach.sk (info@mestovcislach.sk)"})
            if r.ok:
                return r.content
            chyba = f"HTTP {r.status_code}"
        except requests.RequestException as e:
            chyba = type(e).__name__
        if i < pokusy - 1:
            time.sleep(5 * (i + 1))
    raise s.Chyba(chyba)


def cisty(t: str | None) -> str:
    return " ".join(unescape(re.sub(r"<[^>]+>", " ", t or "")).split())[:2000]


def kanal(obsah: bytes, url: str) -> dict:
    """RSS alebo Atom, aj s prehratiami z YouTube."""
    if b"<!ENTITY" in obsah:
        raise s.Chyba("kanál má vlastné entity")
    try:
        k = ET.fromstring(obsah)
    except ET.ParseError:
        raise s.Chyba("nie je to RSS ani Atom") from None
    von = []
    for x in k.findall(f"{ATOM}entry"):
        odkaz = next((a.get("href") for a in x.findall(f"{ATOM}link") if a.get("rel", "alternate") == "alternate"), None)
        n = x.find(f".//{MEDIA}statistics")
        popis = x.findtext(f"{ATOM}summary") or x.findtext(f".//{MEDIA}description") or x.findtext(f"{ATOM}content")
        von.append({"url": odkaz, "kedy": s_casom(x.findtext(f"{ATOM}published") or x.findtext(f"{ATOM}updated")), "nadpis": cisty(x.findtext(f"{ATOM}title")), "text": cisty(popis),
                    "druh": "clanok" if n is None else "video", "lajky": None, "komentare": None, "prehratia": None if n is None else int(n.get("views", 0))})
    for x in k.findall("./channel/item"):
        von.append({"url": x.findtext("link"), "kedy": s_casom(x.findtext("pubDate")), "nadpis": cisty(x.findtext("title")), "text": cisty(x.findtext("description")),
                    "druh": "clanok", "lajky": None, "komentare": None, "prehratia": None})
    return {"nazov": cisty(k.findtext(f"{ATOM}title") or k.findtext("./channel/title")) or url, "url": url, "sledovatelia": None, "prispevkov": None, "prispevky": von[:NAJVIAC]}


def zbierka(zoznam: dict, token: str, stranka: str) -> list[dict]:
    ulohy = [("youtube", x, lambda x=x: kanal(stiahni(f"https://www.youtube.com/feeds/videos.xml?channel_id={x}"), x)) for x in zoznam["youtube"]]
    ulohy += [("web", x, lambda x=x: kanal(stiahni(x), x)) for x in zoznam["weby"]]
    if zoznam["instagram"]:
        u = s.ucty(token, s.WEBY[0], stranka)
        ulohy = [("instagram", x, lambda x=x: instagram(u, x)) for x in zoznam["instagram"]] + ulohy
    von = []
    for siet, meno, fn in ulohy:
        try:
            von.append({"siet": siet, "meno": meno, "chyba": None, **fn()})
        except s.Chyba as e:
            von.append({"siet": siet, "meno": meno, "chyba": str(e), "prispevky": []})
    return von


def treba(stav: dict, odtlacok: str, teraz: dt.datetime) -> bool:
    try:
        return stav["zoznam"] != odtlacok or teraz - dt.datetime.fromisoformat(stav["vygenerovane"].replace("Z", "+00:00")) >= INTERVAL
    except (KeyError, ValueError):
        return True


def main() -> int:
    stare, von = Path(sys.argv[1]), Path(sys.argv[2])
    text = ZOZNAM.read_text(encoding="utf-8")
    odtlacok, teraz = hashlib.sha256(text.encode()).hexdigest()[:16], dt.datetime.now(dt.timezone.utc)
    mame = (stare / DATA).exists() and (stare / STAV).exists()

    def nechaj() -> None:
        if mame:
            for n in (DATA, STAV):
                shutil.copy(stare / n, von / n)
    if mame and not treba(json.loads((stare / STAV).read_text(encoding="utf-8")), odtlacok, teraz):
        nechaj()
        print("Sledované profily: čerstvé, nič sa nečíta")
        return 0
    token = os.environ.get("META_TOKEN", "").strip()
    try:
        profily = zbierka(json.loads(text), token, os.environ.get("FB_STRANKA_ID", "").strip())
    except s.Chyba as e:
        nechaj()
        print(f"::warning::Sledované profily: {e}")
        return 0
    for i, p in enumerate(profily, 1):
        print(f"::warning::Profil {i} ({p['siet']}): {p['chyba']}" if p["chyba"] else f"Profil {i} ({p['siet']}): {len(p['prispevky'])} príspevkov")
    if not any(p["prispevky"] for p in profily):
        nechaj()
        return 0
    cas = teraz.strftime("%Y-%m-%dT%H:%M:%SZ")
    neverejne.uloz({"vygenerovane": cas, "profily": profily}, von / DATA)
    (von / STAV).write_text(json.dumps({"vygenerovane": cas, "zoznam": odtlacok}), encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
