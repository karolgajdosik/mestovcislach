"""Videá (reels) Mesta v číslach na YouTube (popis: socialne/README.md).

python scripts/youtube.py kontrola    – overí kľúč a kanál, vypíše zverejnené videá, nič nezverejní
python scripts/youtube.py video <id>  – zverejní jedno schválené video (napr. skúšobné)
python scripts/youtube.py dalsie      – zverejní najstaršie schválené video (kreslené majú prednosť), ktoré už vyšlo na Facebooku aj Instagrame (najviac jedno denne)
Prostredie: YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN
"""
from __future__ import annotations

import datetime as dt
import os
import re
import sys
import time
from pathlib import Path
from zoneinfo import ZoneInfo

import requests

import socialne as s

API = "https://www.googleapis.com/youtube/v3"
NAHRAVANIE = "https://www.googleapis.com/upload/youtube/v3"
KANAL = "Mesto v číslach"  # poistka: účet Google môže mať viac kanálov a kľúč patrí len jednému z nich
WEB = next(w for w in s.REELS if w.id == "mesto")
MAX_NAZOV = 100
VZDELAVANIE = "27"


def dovod(r: requests.Response) -> str:
    """Krátky dôvod chyby. Telo odpovede ani hlavičky sa nevypisujú, logy sú verejné."""
    try:
        e = r.json().get("error")
        if isinstance(e, dict):
            return ", ".join([str(r.status_code), *(x.get("reason", "") for x in e.get("errors", []))])
        return f"{r.status_code}, {e}"
    except (ValueError, AttributeError):
        return str(r.status_code)


def posli(metoda: str, adresa: str, **k) -> requests.Response:
    """Požiadavka na Google; 4xx = určite odmietnuté, všetko ostatné = nejasný výsledok."""
    co = f"{metoda} {adresa.split('?')[0].rsplit('/', 1)[-1]}"
    try:
        r = requests.request(metoda, adresa, timeout=300, **k)
    except requests.RequestException as e:
        raise s.Chyba(f"YouTube {co}: {type(e).__name__}") from None
    if not r.ok:
        raise (s.Odmietnute if 400 <= r.status_code < 500 else s.Chyba)(f"YouTube {co}: {dovod(r)}")
    return r


def prihlas() -> dict:
    """Hlavička s krátkodobým prístupom. Kľúč ide len na prihlasovací server Google."""
    udaje = {k: os.environ[f"YT_{k.upper()}"].strip() for k in ("client_id", "client_secret", "refresh_token")}
    r = posli("POST", "https://oauth2.googleapis.com/token", data={**udaje, "grant_type": "refresh_token"})
    return {"Authorization": f"Bearer {r.json()['access_token']}"}


def over_kanal(h: dict) -> dict:
    kanaly = posli("GET", f"{API}/channels", headers=h, params={"part": "snippet,statistics", "mine": "true"}).json().get("items", [])
    if len(kanaly) != 1 or kanaly[0]["snippet"]["title"].strip() != KANAL:
        raise s.Chyba(f"Kľúč nepatrí kanálu „{KANAL}“, treba ho povoliť znova a vybrať správny kanál")
    return kanaly[0]


def nazov(p: dict) -> str:
    """Názov videa: pole yt_nazov, inak prvá veta textu."""
    n = p.get("yt_nazov") or re.split(r"(?<=[.?!])\s+(?=[A-ZÁČĎÉÍĽŇÓŠŤÚÝŽ])", p["text"].split("\n")[0])[0].rstrip(".")
    if not n or len(n) > MAX_NAZOV or re.search("[<>]", n):
        raise s.Chyba(f"{p['id']}: názov pre YouTube nevyhovuje (1 až {MAX_NAZOV} znakov, bez < a >), doplň pole yt_nazov")
    return n


def udaje(p: dict) -> dict:
    # Odkaz v popise Shorts nie je klikateľný, klikateľný je len v profile kanála.
    popis = f"{p['text']}\n\nSvoju obec nájdeš na mestovcislach.sk, odkaz je v profile kanála.\n\n{p['tagy']}".strip()
    return {
        "snippet": {"title": nazov(p), "description": popis, "tags": [t.lstrip("#") for t in p["tagy"].split()], "categoryId": VZDELAVANIE, "defaultLanguage": "sk"},
        "status": {"privacyStatus": "public", "selfDeclaredMadeForKids": False, "containsSyntheticMedia": "umelá inteligencia" in p["text"]},
    }


def zaciatok(h: dict, p: dict, velkost: int) -> str:
    """Ohlási video a vráti adresu na nahratie. Video ešte nevzniklo, kým sa nenahrá súbor."""
    r = posli("POST", f"{NAHRAVANIE}/videos", params={"uploadType": "resumable", "part": "snippet,status"}, json=udaje(p),
              headers={**h, "X-Upload-Content-Length": str(velkost), "X-Upload-Content-Type": "video/mp4"})
    adresa = r.headers.get("Location", "")
    if not adresa.startswith(("https://www.googleapis.com/upload/", "https://youtube.googleapis.com/upload/")):
        raise s.Odmietnute("YouTube: neočakávaná adresa na nahratie videa")
    return adresa


def pockaj(h: dict, video: str, pokusy: int = 40) -> None:
    """Počká na spracovanie a overí, že je video naozaj verejné."""
    for _ in range(pokusy):
        polozky = posli("GET", f"{API}/videos", headers=h, params={"part": "status,processingDetails", "id": video}).json().get("items", [])
        if polozky:
            stav, spracovanie = polozky[0]["status"], polozky[0].get("processingDetails", {}).get("processingStatus")
            if stav.get("uploadStatus") in ("failed", "rejected", "deleted") or spracovanie in ("failed", "terminated"):
                raise s.Chyba(f"YouTube video nespracoval ({stav.get('uploadStatus')}, {stav.get('rejectionReason') or stav.get('failureReason')})")
            if stav.get("uploadStatus") == "processed" and spracovanie == "succeeded":
                if stav.get("privacyStatus") != "public":
                    raise s.Chyba(f"Video nie je verejné ({stav.get('privacyStatus')})")
                return
        time.sleep(15)
    raise s.Chyba("YouTube nespracoval video včas")


def moze_ist(p: dict) -> bool:
    """Spoločné videá schválil partner len pre Instagram, na YouTube preto nejdú."""
    return p["schvalene"] is True and not p.get("yt") and not p.get("spoluautori")


def dnes() -> str:
    return dt.datetime.now(ZoneInfo("Europe/Bratislava")).date().isoformat()


def vyber(vsetky: list[dict]) -> dict | None:
    if zaseknute := [p["id"] for p in vsetky if p.get("yt") == s.PREBIEHA]:
        raise s.Chyba(f"Nejasný stav po prerušenom behu, treba skontrolovať kanál: {', '.join(zaseknute)}")
    if any(p.get("yt") and p.get("yt_datum") == dnes() for p in vsetky):
        return None  # plánovaných behov je denne viac, lebo GitHub ich spúšťa s meškaním
    vysli = [p for p in vsetky if moze_ist(p) and all(p[k] and p[k] != s.PREBIEHA for k in ("fb", "ig"))]
    return min(vysli, key=lambda p: (not p.get("kreslene"), p["datum"], p["id"]), default=None)


def zverejni(h: dict, p: dict, priecinok: Path, ulozit) -> str:
    video = (priecinok / "video.mp4").read_bytes()
    p["yt_nazov"] = nazov(p)  # web a appka ukazujú rovnaký názov; nevyhovujúci zastaví beh skôr, než sa niečo zapíše
    p["yt"] = s.PREBIEHA
    ulozit(p, "yt prebieha")  # keď toto zlyhá, nič sa nezverejní
    try:
        adresa = zaciatok(h, p, len(video))
    except s.Odmietnute:
        p["yt"] = None  # určite nič nevzniklo, ďalší beh to skúsi znova
        ulozit(p, "yt odmietnuté")
        raise
    p["yt"] = posli("PUT", adresa, headers={**h, "Content-Type": "video/mp4"}, data=video).json()["id"]
    p["yt_datum"] = dnes()
    ulozit(p, "yt zverejnené")
    print(f"{p['id']}: https://www.youtube.com/shorts/{p['yt']}")
    pockaj(h, p["yt"])
    try:
        posli("POST", f"{NAHRAVANIE}/thumbnails/set", params={"videoId": p["yt"]}, headers={**h, "Content-Type": "image/jpeg"}, data=(priecinok / "obal.jpg").read_bytes())
    except s.Chyba as e:  # vlastný obrázok vyžaduje kanál overený telefónom; video je vonku aj bez neho
        print(f"::warning::{p['id']}: úvodný obrázok sa nenastavil: {e}")
    return p["yt"]


def main() -> int:
    rezim, id = (sys.argv[1:] + ["kontrola", ""])[:2] if len(sys.argv) > 1 else ("kontrola", "")
    if not all(os.environ.get(k, "").strip() for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN")):
        print("::notice::Kľúč pre YouTube nie je nastavený, nič sa nerobí.")
        return 0 if rezim == "dalsie" else 1
    try:
        vsetky = s.nacitaj(WEB)
        if rezim == "kontrola":
            k = over_kanal(prihlas())
            print(f"Kanál: {k['snippet']['title']} https://www.youtube.com/channel/{k['id']} {k['snippet'].get('customUrl')} | videí: {k['statistics'].get('videoCount')}")
            for p in vsetky:
                if p.get("yt"):
                    print(f"{p['id']}: {p['yt']}")
            return 0
        p = vyber(vsetky)
        if rezim == "video":
            p = next((x for x in vsetky if x["id"] == id and moze_ist(x)), None)
            if not p:
                raise s.Chyba("Také video nie je, nie je schválené alebo už na YouTube je")
        elif rezim != "dalsie":
            raise s.Chyba("Neznámy režim")
        if not p:
            print("Na YouTube dnes nie je čo zverejniť.")
            return 0
        h = prihlas()
        over_kanal(h)
        zverejni(h, p, WEB.priecinok / p["id"], lambda q, popis: s.uloz(WEB, q, popis))
        return 0
    except s.Chyba as e:
        print(f"::error::{e}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
