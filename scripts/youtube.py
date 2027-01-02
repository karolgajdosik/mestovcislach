"""Videá (reels) Mesta v číslach na YouTube (popis: socialne/README.md).

python scripts/youtube.py kontrola    – overí kľúč a kanál, vypíše zverejnené videá, nič nezverejní
python scripts/youtube.py video <id>  – zverejní jedno schválené video (napr. skúšobné)
python scripts/youtube.py dalsie      – zverejní, čo je na rade: od 15:23 prvé a od 19:23 druhé krátke video dňa (kreslené, potom ostatné, ktoré už vyšli
                                        na Facebooku aj Instagrame, a keď také nie je, video zo zásoby socialne/youtube) a dlhší film (socialne/filmy) v jeho deň
python scripts/youtube.py naraz       – zverejní naraz všetky videá, ktoré už sú verejné na webe (vydané na sieťach alebo s poľom web), jedným nasadením
python scripts/youtube.py plan        – vypíše, čo vyjde v najbližších dňoch
Prostredie: YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN
"""
from __future__ import annotations

import datetime as dt
import json
import os
import re
import subprocess
import sys
import time
import unicodedata
from dataclasses import replace
from pathlib import Path
from zoneinfo import ZoneInfo

import requests

import cisla
import kvalita
import socialne as s
import videa_sklad

API = "https://www.googleapis.com/youtube/v3"
NAHRAVANIE = "https://www.googleapis.com/upload/youtube/v3"
KANAL = "Mesto v číslach"  # poistka: účet Google môže mať viac kanálov a kľúč patrí len jednému z nich
WEB = next(w for w in s.REELS if w.id == "mesto")
ZASOBA = replace(WEB, priecinok=WEB.priecinok.with_name("youtube"))  # videá len pre YouTube
FILMY = replace(WEB, priecinok=WEB.priecinok.with_name("filmy"))  # dlhšie videá na šírku, len YouTube, v deň podľa poľa datum
PASMO = ZoneInfo("Europe/Bratislava")
OD, VECER = dt.time(15, 23), dt.time(19, 23)  # vtedy vychádzajú videá na Facebooku a Instagrame
DVE_OD = "2027-01-01"  # odvtedy dve krátke videá denne
NARAZ = 8  # nový kanál prijal 30. 12. 2026 najviac 10 videí za deň, zvyšok ostáva pre dve denné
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
    obec = "Vašu obec nájdete na https://mestovcislach.sk" if p.get("film") else "Svoju obec nájdeš na mestovcislach.sk, odkaz je v profile kanála."
    popis = f"{p['text']}\n\n{obec}\n\n{' '.join('#' + z for z in znacky(p))}".strip()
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


def stavy(h: dict, vsetky: list[dict]) -> None:
    """Vypíše, v akom stave sú naše videá na YouTube a či sú v zozname nahratých videí kanála."""
    nase = {p["yt"]: p["id"] for p in vsetky if p.get("yt") and p["yt"] != s.PREBIEHA}
    zoznam = posli("GET", f"{API}/channels", headers=h, params={"part": "contentDetails", "mine": "true"}).json()["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]
    v_zozname, dalej = set(), {}
    while dalej is not None:
        d = posli("GET", f"{API}/playlistItems", headers=h, params={"part": "contentDetails", "playlistId": zoznam, "maxResults": 50, **dalej}).json()
        v_zozname |= {v["contentDetails"]["videoId"] for v in d.get("items", [])}
        dalej = {"pageToken": d["nextPageToken"]} if d.get("nextPageToken") else None
    ids, videa = list(nase), {}
    for i in range(0, len(ids), 50):
        videa |= {v["id"]: v for v in posli("GET", f"{API}/videos", headers=h, params={"part": "status,processingDetails,contentDetails", "id": ",".join(ids[i:i + 50])}).json().get("items", [])}
    for i in ids:
        v = videa.get(i, {})
        st, c = v.get("status", {}), v.get("contentDetails", {})
        print(f"{nase[i]}: {i} | {st.get('privacyStatus')} | nahratie {st.get('uploadStatus')} {st.get('rejectionReason') or st.get('failureReason') or ''}| spracovanie {v.get('processingDetails', {}).get('processingStatus')}"
              f" | {c.get('duration')} {c.get('definition')} | obmedzenie {c.get('regionRestriction') or c.get('contentRating') or 'žiadne'} | {'v zozname' if i in v_zozname else 'CHÝBA v zozname kanála'}")


class Pomale(s.Chyba):
    """YouTube video ešte spracúva; nahraté je, len sa zatiaľ nedá overiť."""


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
    raise Pomale("YouTube nespracoval video včas")


def nacitaj() -> list[dict]:
    zasoba = s.nacitaj(ZASOBA)
    for p in zasoba:
        p["zasoba"] = True
    return s.nacitaj(WEB) + zasoba + s.nacitaj(FILMY)


def kde(p: dict) -> s.Web:
    return ZASOBA if p.get("zasoba") else FILMY if p.get("film") else WEB


def priecinok(p: dict) -> Path:
    return kde(p).priecinok / p["id"]


def uloz(p: dict, popis: str) -> None:
    s.uloz(kde(p), {k: v for k, v in p.items() if k != "zasoba"}, popis)


def adresa_videa(p: dict) -> str:
    return f"https://www.youtube.com/{'watch?v=' if p.get('film') else 'shorts/'}{p['yt']}"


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


def casy(den: str) -> list[dt.time]:
    return [OD, VECER] if den >= DVE_OD else [OD]


def dnesne(vsetky: list[dict], den: str) -> int:
    """Koľko krátkych videí už v ten deň vyšlo; dlhší film a nahrávanie naraz sa do dvoch denne nerátajú."""
    return sum(1 for p in vsetky if p.get("yt") and p.get("yt_datum") == den and not p.get("film") and not p.get("yt_naraz"))


def vyber(vsetky: list[dict], teraz: dt.datetime | None = None) -> dict | None:
    if zaseknute := [p["id"] for p in vsetky if p.get("yt") == s.PREBIEHA]:
        raise s.Chyba(f"Nejasný stav po prerušenom behu, treba skontrolovať kanál: {', '.join(zaseknute)}")
    teraz = teraz or dt.datetime.now(PASMO)
    den, cas = teraz.date().isoformat(), teraz.time()
    if cas < OD:
        return None  # oneskorený beh z minulého dňa by inak zverejňoval v noci
    if filmy := [p for p in vsetky if p.get("film") and moze_ist(p) and p["datum"] and p["datum"] <= den]:
        return min(filmy, key=lambda p: p["datum"])
    if dnesne(vsetky, den) >= sum(cas >= c for c in casy(den)):
        return None  # behov je denne viac, lebo GitHub ich spúšťa s meškaním
    return min((p for p in vsetky if not p.get("film") and moze_ist(p) and vyslo(p)), key=poradie, default=None)


def plan(vsetky: list[dict], teraz: dt.datetime, dni: int = 60) -> list[tuple[str, str, dict]]:
    """Deň, čas a video, keď videá na Facebooku a Instagrame vyjdú podľa svojho dátumu."""
    von, dnesok = [], teraz.date().isoformat()
    ostava = [p for p in vsetky if moze_ist(p) and (vyslo(p) or p["datum"]) and not p.get("film")]
    filmy = sorted((p for p in vsetky if p.get("film") and moze_ist(p) and p["datum"]), key=lambda p: p["datum"])
    for i in range(dni):
        den = (teraz.date() + dt.timedelta(days=i)).isoformat()
        for c in casy(den)[dnesne(vsetky, den) if den == dnesok else 0:]:
            # druhé video dňa vychádza na sieťach až večer, na YouTube je preto najskôr v ten istý večer
            p = min((p for p in ostava if vyslo(p) or p["datum"] < den or (p["datum"] == den and (p.get("cas") or "") <= f"{c:%H:%M}")), key=poradie, default=None)
            if p:
                ostava.remove(p)
                von.append((den, f"{c:%H:%M}", p))
        while filmy and filmy[0]["datum"] <= den:
            von.append((den, f"{OD:%H:%M}", filmy.pop(0)))
    return von


def bloky(d: bytes, cesta: tuple[str, ...]) -> list[bytes]:
    """Obsah MP4 blokov na danej ceste, napríklad ("moov", "trak", "tkhd")."""
    von, i = [], 0
    while i + 8 <= len(d):
        n, typ, zac = int.from_bytes(d[i:i + 4], "big"), d[i + 4:i + 8].decode("latin-1"), 8
        if n == 1:
            n, zac = int.from_bytes(d[i + 8:i + 16], "big"), 16
        n = n or len(d) - i
        if n < zac:
            break
        if typ == cesta[0]:
            von += bloky(d[i + zac:i + n], cesta[1:]) if len(cesta) > 1 else [d[i + zac:i + n]]
        i += n
    return von


def pomer(video: bytes) -> tuple[int, int]:
    """Rozmery, v akých sa video naozaj zobrazí. Chybný pomer bodov (115 : 1) YouTube 30. 12. 2026 prijal, ale nespracoval."""
    for trak in bloky(video, ("moov", "trak")):
        t = bloky(trak, ("tkhd",))[0]
        sirka, vyska = int.from_bytes(t[-8:-6], "big"), int.from_bytes(t[-4:-2], "big")
        if vyska:
            i = trak.find(b"pasp")
            if i > 0 and trak[i + 4:i + 8] != trak[i + 8:i + 12]:
                raise s.Chyba(f"video má body v pomere {int.from_bytes(trak[i + 4:i + 8], 'big')} : {int.from_bytes(trak[i + 8:i + 12], 'big')}, majú byť 1 : 1")
            return sirka, vyska
    raise s.Chyba("súbor nemá obraz")


def over_subor(p: dict, video: bytes) -> None:
    sirka, vyska = pomer(video)
    ma = 16 / 9 if p.get("film") else 9 / 16
    if abs(sirka / vyska - ma) > 0.01:
        raise s.Chyba(f"{p['id']}: video má rozmery {sirka} × {vyska}, čakám pomer {'16 : 9' if p.get('film') else '9 : 16'}")


def zverejni(h: dict, p: dict, adresar: Path, ulozit, na_web: bool = True, cakat: bool = True) -> str:
    """`na_web` = web má video ukázať hneď, inak až pri ďalšom nasadení (každé nasadenie míňa mesačný limit Cloudflare)."""
    videa_sklad.zabezpec(adresar)
    if not (adresar / "video.mp4").exists():
        raise s.Chyba(f"{p['id']}: video sa nepodarilo stiahnuť")
    video = (adresar / "video.mp4").read_bytes()
    over_subor(p, video)
    if not p.get("film") and (zle := kvalita.video(adresar / "video.mp4", "reel")):
        raise s.Chyba(f"{p['id']}: nespĺňa pravidlá kvality: {'; '.join(zle)}")
    p["yt_nazov"] = nazov(p)  # web a appka ukazujú rovnaký názov; nevyhovujúci zastaví beh skôr, než sa niečo zapíše
    p["yt"] = s.PREBIEHA
    ulozit(p, "yt prebieha")  # keď toto zlyhá, nič sa nezverejní
    try:
        adresa = zaciatok(h, p, len(video))
    except s.Odmietnute:
        p.pop("yt_naraz", None)
        p["yt"] = None  # určite nič nevzniklo, ďalší beh to skúsi znova
        ulozit(p, "yt odmietnuté")
        raise
    p["yt"] = posli("PUT", adresa, headers={**h, "Content-Type": "video/mp4"}, data=video).json()["id"]
    p["yt_datum"] = dnes()
    ulozit(p, "yt zverejnené" if na_web else "yt zverejnené, na webe s ďalším nasadením")
    print(f"{p['id']}: {adresa_videa(p)}")
    if cakat:
        pockaj(h, p["yt"])
    try:
        posli("POST", f"{NAHRAVANIE}/thumbnails/set", params={"videoId": p["yt"]}, headers={**h, "Content-Type": "image/jpeg"}, data=(adresar / "obal.jpg").read_bytes())
    except s.Chyba as e:  # vlastný obrázok vyžaduje kanál overený telefónom; video je vonku aj bez neho
        print(f"::warning::{p['id']}: úvodný obrázok sa nenastavil: {e}")
    return p["yt"]


def na_webe(p: dict, den: str) -> bool:
    """Krátke video, ktoré už Videozóna ukazuje (src/lib/videa.ts), a preto na YouTube nemusí čakať."""
    return not p.get("film") and moze_ist(p) and (bool(p.get("web")) and p["web"] <= den if p.get("zasoba") else vyslo(p))


def uloz_bez_nasadenia(p: dict, popis: str) -> None:
    f = priecinok(p) / "reel.json"
    f.write_text(json.dumps({k: v for k, v in p.items() if k != "zasoba"}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    s.git("add", str(f))
    posli_commit(f"[CF-Pages-Skip] Sociálne siete: {p['id']} – {popis}")


def posli_commit(sprava: str) -> None:
    s.git("commit", "-q", "--allow-empty", "-m", sprava)
    for i in range(5):
        try:
            s.git("pull", "--rebase", "-q")
            s.git("push", "-q")
            return
        except subprocess.CalledProcessError:
            time.sleep(5 * (i + 1))
    raise s.Chyba("Stav videa sa nepodarilo uložiť do repozitára")


def naraz(h: dict, vsetky: list[dict]) -> int:
    """Najprv chybné kópie a videá s prednosťou (pozvánky v príbehoch), potom zásoba od konca, naposledy najnovšie videá zo sietí, aby boli na kanáli navrchu. Web sa nasadí raz, na konci."""
    if any(p.get("yt") == s.PREBIEHA for p in vsetky):
        raise s.Chyba("Nejasný stav po prerušenom behu, treba skontrolovať kanál")
    rad, hotove, chyba = sorted((p for p in vsetky if na_webe(p, dnes())), key=lambda p: (not p.get("yt_stare"), 1, 0, -p["poradie"], "") if p.get("zasoba") else (True, 0 if p.get("yt_prednost") else 1, 1, 0, p["datum"])), [], None
    print(f"Na rade: {len(rad)}")
    for p in rad[:NARAZ]:
        p["yt_naraz"] = True
        try:
            zverejni(h, p, priecinok(p), uloz_bez_nasadenia, cakat=False)
            hotove.append(p)
        except s.Chyba as e:
            chyba = e
            break
    if hotove:
        posli_commit(f"Sociálne siete: {len(hotove)} videí na YouTube, nasadenie webu")
    pomale, pokusy = [], 40
    for p in hotove:  # po prvom zdržaní sa ďalšie už len raz pozrú
        try:
            pockaj(h, p["yt"], pokusy)
        except Pomale:
            pokusy = 1
            pomale.append(p["id"])
    uprac(h, [p for p in vsetky if p.get("yt_stare") and p.get("yt") and p["id"] not in pomale])
    print(f"Zverejnené: {len(hotove)} z {len(rad)}")
    if chyba and not strop(chyba):
        raise chyba
    if pomale:
        raise Pomale(f"YouTube ešte nespracoval, na kanáli ich nevidno: {', '.join(pomale)}")
    if len(hotove) < len(rad):
        print("::notice::Zvyšok dohrá beh po 24 hodinách, kanál má denný strop.")
    return 0


def uprac(h: dict, vymenene: list[dict]) -> None:
    """Chybnú kópiu zmaže, až keď je nová nahratá a spracovaná."""
    for p in vymenene:
        pockaj(h, p["yt"], 1)
        try:
            posli("DELETE", f"{API}/videos", headers=h, params={"id": p["yt_stare"]})
        except s.Odmietnute as e:
            if "videoNotFound" not in str(e):
                raise
            print(f"{p['id']}: chybná kópia na YouTube už nie je")
        del p["yt_stare"]
        uloz_bez_nasadenia(p, "chybná kópia na YouTube odstránená")


def strop(e: Exception) -> bool:
    return "uploadLimitExceeded" in str(e)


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
                          "zhliadnutia": cislo(c.get("viewCount")), "lajky": cislo(c.get("likeCount")), "komentare": cislo(c.get("commentCount")), "kreslene": bool(p.get("kreslene")), "film": bool(p.get("film")), "obrazok": obrazok(p)})
    videa.sort(key=lambda v: v["kedy"], reverse=True)
    znamka = teraz.astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    odberatelia = None if st.get("hiddenSubscriberCount") else cislo(st.get("subscriberCount"))
    zhliadnutia = sum(v["zhliadnutia"] or 0 for v in videa)  # súčet za kanál YouTube obnovuje neskôr než čísla videí
    rad = [b for b in (predosle or {}).get("historia", []) if b[0] != teraz.date().isoformat()]
    return {"vygenerovane": znamka, "url": "https://www.youtube.com/@Mestovcislach", "odberatelia": odberatelia, "zhliadnutia": zhliadnutia, "videa": videa,
            "chybaju": [i for i in ids if i not in {v["id"] for v in videa}],
            "plan": [{"datum": den, "cas": cas, "video": p["id"], "nazov": nazov(p), "kreslene": bool(p.get("kreslene")), "zasoba": bool(p.get("zasoba")), "film": bool(p.get("film")), "obrazok": obrazok(p)} for den, cas, p in plan(vsetky, teraz)],
            "historia": (rad + [[teraz.date().isoformat(), odberatelia, zhliadnutia]])[-400:]}


def obrazok(p: dict) -> str:
    return (priecinok(p) / "obal.jpg").relative_to(s.KOREN).as_posix()


def main() -> int:
    rezim, id = (sys.argv[1:] + ["kontrola", ""])[:2] if len(sys.argv) > 1 else ("kontrola", "")
    if rezim == "plan":
        for den, cas, p in plan(nacitaj(), dt.datetime.now(PASMO)):
            print(den, cas, p["id"], "(film)" if p.get("film") else "(zásoba)" if p.get("zasoba") else "")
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
            h = prihlas()
            k = over_kanal(h)
            print(f"Kanál: {k['snippet']['title']} https://www.youtube.com/channel/{k['id']} {k['snippet'].get('customUrl')} | videí: {k['statistics'].get('videoCount')}")
            stavy(h, vsetky)
            print("Údaje o dopozeraní:", f"dajú sa čítať, videí {len(dopozeranie(prihlas()))}")
            return 0
        if rezim == "naraz":
            h = prihlas()
            over_kanal(h)
            return naraz(h, vsetky)
        if rezim == "video":
            p = next((x for x in vsetky if x["id"] == id and moze_ist(x)), None)
            if not p:
                raise s.Chyba("Také video nie je, nie je schválené alebo už na YouTube je")
        elif rezim != "dalsie":
            raise s.Chyba("Neznámy režim")
        else:
            p = vyber(vsetky)
        if not p:
            print("Na YouTube teraz nie je čo zverejniť.")
            return 0
        h = prihlas()
        over_kanal(h)
        ok = True
        while p:  # film a krátke video v ten istý deň, alebo druhé video, keď prvý beh vypadol
            if not p.get("film") and not p.get("zasoba") and (dovody := cisla.zle([(WEB, p)])):
                print(f"::error::{p['id']}: na YouTube nejde, čísla nesedia: {dovody[p['id']]}")
                ok, vsetky = False, [x for x in vsetky if x is not p]
                p = vyber(vsetky) if rezim == "dalsie" else None
                continue
            zverejni(h, p, priecinok(p), uloz, na_web=rezim == "video" or not (p.get("film") or dnesne(vsetky, dnes())))
            p = vyber(vsetky) if rezim == "dalsie" else None
        return 0 if ok else 1
    except s.Chyba as e:
        if strop(e):  # nič sa nenahralo, video ostáva prvé v poradí
            print("::warning::Kanál má dnes vyčerpaný denný strop nahrávania, video pôjde v ďalšom behu.")
            return 0
        print(f"::error::{e}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
