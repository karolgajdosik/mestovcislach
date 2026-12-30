"""Videá (reels) Mesta v číslach na YouTube (popis: socialne/README.md).

python scripts/youtube.py kontrola    – overí kľúč a kanál, vypíše zverejnené videá, nič nezverejní
python scripts/youtube.py video <id>  – zverejní jedno schválené video (napr. skúšobné)
python scripts/youtube.py dalsie      – od 15:23 zverejní ďalšie video v poradí, najviac jedno denne: kreslené, potom ostatné, ktoré už vyšli
                                        na Facebooku aj Instagrame, a keď také nie je, video zo zásoby (socialne/youtube)
python scripts/youtube.py plan        – vypíše, čo vyjde v najbližších dňoch
Prostredie: YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN
"""
from __future__ import annotations

import datetime as dt
import os
import re
import sys
import time
import unicodedata
from dataclasses import replace
from pathlib import Path
from zoneinfo import ZoneInfo

import requests

import socialne as s

API = "https://www.googleapis.com/youtube/v3"
NAHRAVANIE = "https://www.googleapis.com/upload/youtube/v3"
KANAL = "Mesto v číslach"  # poistka: účet Google môže mať viac kanálov a kľúč patrí len jednému z nich
WEB = next(w for w in s.REELS if w.id == "mesto")
ZASOBA = replace(WEB, priecinok=WEB.priecinok.with_name("youtube"))  # videá len pre YouTube
PASMO = ZoneInfo("Europe/Bratislava")
OD = dt.time(15, 23)  # vtedy vychádza video na Facebooku a Instagrame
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


def znacky(p: dict) -> list[str]:
    """Značky z textu a miesta, ktorých sa video týka, aby sa dali nájsť hľadaním."""
    von = [t.lstrip("#") for t in p["tagy"].split()]
    for m in p.get("miesta") or {}:
        z = re.sub("[^a-z0-9]", "", unicodedata.normalize("NFD", m.lower()).encode("ascii", "ignore").decode())
        if z not in von:
            von.append(z)
    return von


def udaje(p: dict) -> dict:
    # Odkaz v popise Shorts nie je klikateľný, klikateľný je len v profile kanála.
    popis = f"{p['text']}\n\nSvoju obec nájdeš na mestovcislach.sk, odkaz je v profile kanála.\n\n{' '.join('#' + z for z in znacky(p))}".strip()
    return {
        "snippet": {"title": nazov(p), "description": popis, "tags": [*znacky(p), *(p.get("miesta") or {})], "categoryId": VZDELAVANIE, "defaultLanguage": "sk"},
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


def nacitaj() -> list[dict]:
    zasoba = s.nacitaj(ZASOBA)
    for p in zasoba:
        p["zasoba"] = True
    return s.nacitaj(WEB) + zasoba


def priecinok(p: dict) -> Path:
    return (ZASOBA if p.get("zasoba") else WEB).priecinok / p["id"]


def uloz(p: dict, popis: str) -> None:
    s.uloz(ZASOBA if p.get("zasoba") else WEB, {k: v for k, v in p.items() if k != "zasoba"}, popis)


def moze_ist(p: dict) -> bool:
    """Spoločné videá schválil partner len pre Instagram, na YouTube preto nejdú."""
    return p["schvalene"] is True and not p.get("yt") and not p.get("spoluautori")


def dnes() -> str:
    return dt.datetime.now(PASMO).date().isoformat()


def poradie(p: dict) -> tuple:
    """Kreslené a tie s prednosťou (pole yt_prednost, napr. kvôli pozvánke v príbehu), ostatné zo sietí podľa dátumu, nakoniec zásoba podľa poradia."""
    return (2, p["poradie"], p["id"]) if p.get("zasoba") else (0 if p.get("kreslene") or p.get("yt_prednost") else 1, p["datum"], p["id"])


def vyslo(p: dict) -> bool:
    return bool(p.get("zasoba")) or all(p[k] and p[k] != s.PREBIEHA for k in ("fb", "ig"))


def vyber(vsetky: list[dict]) -> dict | None:
    if zaseknute := [p["id"] for p in vsetky if p.get("yt") == s.PREBIEHA]:
        raise s.Chyba(f"Nejasný stav po prerušenom behu, treba skontrolovať kanál: {', '.join(zaseknute)}")
    if any(p.get("yt") and p.get("yt_datum") == dnes() for p in vsetky):
        return None  # behov je denne viac, lebo GitHub ich spúšťa s meškaním
    return min((p for p in vsetky if moze_ist(p) and vyslo(p)), key=poradie, default=None)


def plan(vsetky: list[dict], teraz: dt.datetime, dni: int = 60) -> list[tuple[str, dict]]:
    """Čo vyjde v najbližších dňoch, keď videá na Facebooku a Instagrame vyjdú podľa svojho dátumu."""
    hotove, von = any(p.get("yt") and p.get("yt_datum") == teraz.date().isoformat() for p in vsetky), []
    ostava = [p for p in vsetky if moze_ist(p) and (vyslo(p) or p["datum"])]
    for i in range(int(hotove), dni):
        den = (teraz.date() + dt.timedelta(days=i)).isoformat()
        # druhé video dňa vychádza až po videu na YouTube, je preto na rade najskôr na druhý deň
        p = min((p for p in ostava if vyslo(p) or (p["datum"] < den if p.get("cas") else p["datum"] <= den)), key=poradie, default=None)
        if p:
            ostava.remove(p)
            von.append((den, p))
    return von


def zverejni(h: dict, p: dict, adresar: Path, ulozit) -> str:
    video = (adresar / "video.mp4").read_bytes()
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
        posli("POST", f"{NAHRAVANIE}/thumbnails/set", params={"videoId": p["yt"]}, headers={**h, "Content-Type": "image/jpeg"}, data=(adresar / "obal.jpg").read_bytes())
    except s.Chyba as e:  # vlastný obrázok vyžaduje kanál overený telefónom; video je vonku aj bez neho
        print(f"::warning::{p['id']}: úvodný obrázok sa nenastavil: {e}")
    return p["yt"]


def dopozeranie(h: dict) -> dict:
    """Neverejné: koľko percent a sekúnd z videa ľudia v priemere pozreli (YouTube Analytics, mešká asi dva dni)."""
    r = posli("GET", "https://youtubeanalytics.googleapis.com/v2/reports", headers=h, params={
        "ids": "channel==MINE", "startDate": "2026-12-28", "endDate": dnes(), "metrics": "views,averageViewPercentage,averageViewDuration", "dimensions": "video", "maxResults": 200, "sort": "-views"})
    return {v: {"zhliadnutia": n, "percent": p, "sekundy": s_} for v, n, p, s_ in r.json().get("rows") or []}


def statistiky(predosle: dict | None, teraz: dt.datetime) -> dict | None:
    """Kanál, videá s číslami a plán pre Riadiace centrum. Len to, čo na YouTube vidí každý; číslo, ktoré YouTube nedal, je null."""
    if not all(os.environ.get(k, "").strip() for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN")):
        return predosle
    cislo = lambda x: None if x is None else int(x)
    vsetky, h = nacitaj(), prihlas()
    k = over_kanal(h)
    st, zname, videa = k["statistics"], {p["yt"]: p for p in vsetky if p.get("yt") and p["yt"] != s.PREBIEHA}, []
    ids = list(zname)
    for i in range(0, len(ids), 50):
        for v in posli("GET", f"{API}/videos", headers=h, params={"part": "snippet,statistics,status", "id": ",".join(ids[i:i + 50])}).json().get("items", []):
            p, c = zname[v["id"]], v.get("statistics", {})
            videa.append({"id": v["id"], "video": p["id"], "nazov": v["snippet"]["title"], "kedy": v["snippet"]["publishedAt"], "verejne": v["status"]["privacyStatus"] == "public",
                          "zhliadnutia": cislo(c.get("viewCount")), "lajky": cislo(c.get("likeCount")), "komentare": cislo(c.get("commentCount")), "kreslene": bool(p.get("kreslene")), "obrazok": obrazok(p)})
    videa.sort(key=lambda v: v["kedy"], reverse=True)
    znamka = teraz.astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    odberatelia = None if st.get("hiddenSubscriberCount") else cislo(st.get("subscriberCount"))
    zhliadnutia = sum(v["zhliadnutia"] or 0 for v in videa)  # súčet za kanál YouTube obnovuje neskôr než čísla videí
    rad = [b for b in (predosle or {}).get("historia", []) if b[0] != teraz.date().isoformat()]
    return {"vygenerovane": znamka, "url": "https://www.youtube.com/@Mestovcislach", "odberatelia": odberatelia, "zhliadnutia": zhliadnutia, "videa": videa,
            "chybaju": [i for i in ids if i not in {v["id"] for v in videa}],
            "plan": [{"datum": den, "video": p["id"], "nazov": nazov(p), "kreslene": bool(p.get("kreslene")), "zasoba": bool(p.get("zasoba")), "obrazok": obrazok(p)} for den, p in plan(vsetky, teraz)],
            "historia": (rad + [[teraz.date().isoformat(), odberatelia, zhliadnutia]])[-400:]}


def obrazok(p: dict) -> str:
    return (priecinok(p) / "obal.jpg").relative_to(s.KOREN).as_posix()


def main() -> int:
    rezim, id = (sys.argv[1:] + ["kontrola", ""])[:2] if len(sys.argv) > 1 else ("kontrola", "")
    if rezim == "plan":
        for den, p in plan(nacitaj(), dt.datetime.now(PASMO)):
            print(den, p["id"], "(zásoba)" if p.get("zasoba") else "")
        return 0
    if rezim == "dalsie" and dt.datetime.now(PASMO).time() < OD:
        print(f"Video vychádza až od {OD:%H:%M}.")  # inak by oneskorený beh z minulého dňa zverejňoval v noci
        return 0
    if not all(os.environ.get(k, "").strip() for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN")):
        print("::notice::Kľúč pre YouTube nie je nastavený, nič sa nerobí.")
        return 0 if rezim == "dalsie" else 1
    try:
        vsetky = nacitaj()
        if rezim == "kontrola":
            k = over_kanal(prihlas())
            print(f"Kanál: {k['snippet']['title']} https://www.youtube.com/channel/{k['id']} {k['snippet'].get('customUrl')} | videí: {k['statistics'].get('videoCount')}")
            for p in vsetky:
                if p.get("yt"):
                    print(f"{p['id']}: {p['yt']}")
            print("Údaje o dopozeraní:", f"dajú sa čítať, videí {len(dopozeranie(prihlas()))}")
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
        zverejni(h, p, priecinok(p), uloz)
        return 0
    except s.Chyba as e:
        print(f"::error::{e}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
