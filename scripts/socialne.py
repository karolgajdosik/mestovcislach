"""Zverejňovanie schválených príspevkov na Facebook a Instagram (popis: socialne/README.md).

python scripts/socialne.py kontrola   – overí kľúč, stránku a účet na Instagrame, nič nezverejní
python scripts/socialne.py zverejni   – zverejní najviac jeden schválený príspevok, ktorého dátum už nastal
Prostredie: META_TOKEN, FB_STRANKA_ID (nepovinné, inak sa stránka nájde podľa názvu), GITHUB_REPOSITORY
"""
from __future__ import annotations

import datetime as dt
import json
import os
import subprocess
import sys
import time
from pathlib import Path
from zoneinfo import ZoneInfo

import requests

API = "https://graph.facebook.com/v27.0"
KOREN = Path(__file__).resolve().parent.parent
PRISPEVKY = KOREN / "socialne" / "prispevky"
PREBIEHA = "prebieha"
NAZOV = "Mesto v číslach"
MAX_ONESKORENIE = 14  # dní; starší nezverejnený príspevok sa už sám nepošle, dáta by mohli byť neaktuálne


class Chyba(Exception):
    pass


def volaj(metoda: str, cesta: str, token: str, **data) -> dict:
    """Volanie Graph API. Token ide v hlavičke, aby sa nedostal do adries ani do logov."""
    kam = "params" if metoda == "GET" else "data"
    try:
        r = requests.request(metoda, f"{API}/{cesta}", headers={"Authorization": f"Bearer {token}"}, timeout=90, **{kam: data})
        telo = r.json()
    except (requests.RequestException, ValueError) as e:
        raise Chyba(f"{metoda} {cesta.split('/')[-1]}: {type(e).__name__}") from None
    if "error" in telo or not r.ok:
        e = telo.get("error", {})
        raise Chyba(f"{metoda} {cesta.split('/')[-1]}: {e.get('message', r.status_code)} (kód {e.get('code')}/{e.get('error_subcode')})")
    return telo


def najdi_stranku(token: str) -> str:
    """ID stránky podľa názvu, keď FB_STRANKA_ID nie je nastavené. Názvy iných stránok sa nevypisujú, logy sú verejné."""
    stranky = volaj("GET", "me/accounts", token, fields="id,name", limit="100").get("data", [])
    nase = [s["id"] for s in stranky if s.get("name", "").strip() == NAZOV]
    if len(nase) != 1:
        raise Chyba(f"Kľúč má prístup k {len(stranky)} stránkam, s názvom „{NAZOV}“ ich je {len(nase)} (má byť jedna)")
    return nase[0]


def ucty(token: str, stranka: str) -> dict:
    stranka = stranka or najdi_stranku(token)
    s = volaj("GET", stranka, token, fields="name,access_token,instagram_business_account{id,username}")
    ig = s.get("instagram_business_account") or {}
    return {"fb": stranka, "nazov": s.get("name"), "token": s.get("access_token") or token, "ig": ig.get("id"), "ig_meno": ig.get("username")}


def na_facebook(u: dict, p: dict, obrazky: list[str]) -> str:
    foto = [volaj("POST", f"{u['fb']}/photos", u["token"], url=o, published="false", alt_text_custom=a)["id"] for o, a in zip(obrazky, p["popisy"])]
    media = {f"attached_media[{i}]": json.dumps({"media_fbid": f}) for i, f in enumerate(foto)}
    return volaj("POST", f"{u['fb']}/feed", u["token"], message=f"{p['text']}\n\nViac na mestovcislach.sk", **media)["id"]


def pockaj(u: dict, kontajner: str, pokusy: int = 20) -> None:
    for _ in range(pokusy):
        stav = volaj("GET", kontajner, u["token"], fields="status_code").get("status_code")
        if stav == "FINISHED":
            return
        if stav in ("ERROR", "EXPIRED"):
            raise Chyba(f"Instagram nespracoval obrázok ({stav})")
        time.sleep(15)
    raise Chyba("Instagram nespracoval obrázok včas")


def na_instagram(u: dict, p: dict, obrazky: list[str]) -> str:
    deti = [volaj("POST", f"{u['ig']}/media", u["token"], image_url=o, is_carousel_item="true")["id"] for o in obrazky]
    for d in deti:
        pockaj(u, d)
    seria = volaj("POST", f"{u['ig']}/media", u["token"], media_type="CAROUSEL", children=",".join(deti), caption=f"{p['text']}\n\n{p['tagy']}")["id"]
    pockaj(u, seria)
    return volaj("POST", f"{u['ig']}/media_publish", u["token"], creation_id=seria)["id"]


SIETE = {"fb": na_facebook, "ig": na_instagram}


def nacitaj() -> list[dict]:
    return [json.loads(f.read_text(encoding="utf-8")) for f in sorted(PRISPEVKY.glob("*/prispevok.json"))]


def vyber(vsetky: list[dict], dnes: dt.date) -> dict | None:
    """Najstarší schválený príspevok, ktorému prišiel dátum a niektorá sieť mu ešte chýba."""
    zaseknute = [p["id"] for p in vsetky if PREBIEHA in (p["fb"], p["ig"])]
    if zaseknute:
        raise Chyba(f"Nejasný stav po prerušenom behu, treba skontrolovať ručne: {', '.join(zaseknute)}")
    cakaju = [p for p in vsetky if p["schvalene"] is True and p["datum"] and not (p["fb"] and p["ig"])
              and 0 <= (dnes - dt.date.fromisoformat(p["datum"])).days <= MAX_ONESKORENIE]
    return min(cakaju, key=lambda p: (p["datum"], p["id"]), default=None)


def git(*a: str) -> str:
    return subprocess.run(["git", *a], cwd=KOREN, check=True, capture_output=True, text=True).stdout.strip()


def uloz(p: dict, popis: str) -> None:
    f = PRISPEVKY / p["id"] / "prispevok.json"
    f.write_text(json.dumps(p, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    git("add", str(f))
    git("commit", "-q", "-m", f"Sociálne siete: {p['id']} – {popis}")
    for i in range(5):
        try:
            git("pull", "--rebase", "-q")
            git("push", "-q")
            return
        except subprocess.CalledProcessError:
            time.sleep(5 * (i + 1))
    raise Chyba("Stav príspevku sa nepodarilo uložiť do repozitára")


def zverejni(u: dict, p: dict, obrazky: list[str], ulozit=uloz) -> list[str]:
    chyby = []
    for siet, fn in SIETE.items():
        if p[siet]:
            continue
        p[siet] = PREBIEHA
        ulozit(p, f"{siet} prebieha")  # keď toto zlyhá, nič sa nezverejní
        try:
            p[siet] = fn(u, p, obrazky)
        except Chyba as e:
            # Stav zostáva „prebieha“: po chybe siete nevieme, či Meta príspevok neprijala.
            chyby.append(f"{siet}: {e}")
            continue
        ulozit(p, f"{siet} zverejnené")
        print(f"{p['id']}: {siet} zverejnené")
    return chyby


def main() -> int:
    rezim = sys.argv[1] if len(sys.argv) > 1 else "kontrola"
    token, stranka = os.environ.get("META_TOKEN", "").strip(), os.environ.get("FB_STRANKA_ID", "").strip()
    if not token:
        print("::notice::META_TOKEN nie je nastavený, nič sa nerobí.")
        return 1 if rezim == "kontrola" else 0
    try:
        if rezim == "kontrola":
            u = ucty(token, stranka)
            print(f"Stránka: {u['nazov']} | Instagram: {u['ig_meno'] or 'NEPREPOJENÝ'}")
            return 0 if u["ig"] else 1
        p = vyber(nacitaj(), dt.datetime.now(ZoneInfo("Europe/Bratislava")).date())
        if not p:
            print("Dnes nie je čo zverejniť.")
            return 0
        u = ucty(token, stranka)
        if not u["ig"]:
            raise Chyba("K stránke nie je prepojený profesionálny účet na Instagrame")
        # Presný commit: obrázky sú presne tie, ktoré boli schválené.
        zaklad = f"https://raw.githubusercontent.com/{os.environ['GITHUB_REPOSITORY']}/{git('rev-parse', 'HEAD')}/socialne/prispevky/{p['id']}"
        chyby = zverejni(u, p, [f"{zaklad}/{i + 1}.jpg" for i in range(len(p["popisy"]))])
        for c in chyby:
            print(f"::error::{c}")
        return 1 if chyby else 0
    except Chyba as e:
        print(f"::error::{e}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
