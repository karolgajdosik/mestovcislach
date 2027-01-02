"""Zverejňovanie schválených príspevkov na Facebook a Instagram (popis: socialne/README.md).

python scripts/socialne.py kontrola   – overí kľúč, stránku a účet na Instagrame, nič nezverejní
python scripts/socialne.py zverejni   – zverejní na web najviac jeden schválený príspevok, príbeh a video, ktorým už nastal dátum
python scripts/socialne.py prispevky  – to isté, len príspevky a príbehy (doobeda); reels – len videá (poobede)
python scripts/socialne.py vecer      – druhé video dňa: videá s poľom `cas`, len vo svoj deň (workflow socialne-vecer.yml)
python scripts/socialne.py doplnit-odkaz – úspešnému videu na Facebooku doplní do popisu klikateľný odkaz na web (workflow socialne-statistiky.yml)
python scripts/socialne.py mesto-dna  – séria Mesto dňa na Instagrame, najviac jeden kus za deň (workflow mesto-dna.yml)
Prostredie: META_TOKEN, FB_STRANKA_ID (nepovinné, len Mesto v číslach; inak sa stránka nájde podľa názvu), GITHUB_REPOSITORY
"""
from __future__ import annotations

import datetime as dt
import json
import os
import re
import subprocess
import sys
import tempfile
import time
from dataclasses import dataclass, replace
from pathlib import Path
from zoneinfo import ZoneInfo

import requests

import cisla
import dohody
import kvalita
import socialne_cas
import videa_sklad
import zvuk

API = "https://graph.facebook.com/v27.0"
KOREN = Path(__file__).resolve().parent.parent
PREBIEHA = "prebieha"
SIET = {"fb": "Facebooku", "ig": "Instagrame"}
POKUSY_VIDEA = 3
# Meta hlási vyčerpaný limit alebo dočasný blok (posledné tri sú podkódy: zablokovaný prístup, denný limit Instagramu, zablokovaná akcia).
OBMEDZENIE = {4, 9, 17, 32, 341, 368, 613, 80001, 80002, 5258005, 2207042, 2207051}
PAUZA_DNI = 3  # po obmedzení druhé video toľko dní nejde, ostatné áno
obmedzenia: list[str] = []
ZLY_UDAJ = {100, 110}  # kódy Mety pre neplatný údaj v požiadavke
MAX_ONESKORENIE = 14  # dní; starší nezverejnený príspevok sa už sám nepošle, dáta by mohli byť neaktuálne


@dataclass(frozen=True)
class Web:
    nazov: str  # presný názov stránky na Facebooku
    adresa: str
    priecinok: Path
    id: str  # rovnaké ako v Riadiacom centre
    subor: str = "prispevok.json"
    vecer: bool = False  # druhé video dňa
    seria: bool = False  # vlastný čas, len Instagram, pozvánky bez dohody vopred

    @property
    def pribeh(self) -> bool:
        return self.subor == "pribeh.json"

    @property
    def reel(self) -> bool:
        return self.subor == "reel.json"


BEZ_NASADENIA = "[CF-Pages-Skip] "  # značka pre Cloudflare Pages na začiatku správy commitu

WEBY = [
    Web("Mesto v číslach", "mestovcislach.sk", KOREN / "socialne" / "prispevky", "mesto"),
    Web("doplatkyliekov.sk", "doplatkyliekov.sk", KOREN / "socialne" / "prispevky-doplatky", "doplatky"),
    Web("Faktická poznámka", "faktickapoznamka.sk", KOREN / "socialne" / "prispevky-fakticka", "fakticka"),
]
# Príbehy majú vlastné priečinky (pribehy, pribehy-doplatky, pribehy-fakticka), inak sa schvaľujú a zverejňujú rovnako.
PRIBEHY = [replace(w, priecinok=w.priecinok.with_name(w.priecinok.name.replace("prispevky", "pribehy")), subor="pribeh.json") for w in WEBY]
REELS = [replace(w, priecinok=w.priecinok.with_name(w.priecinok.name.replace("prispevky", "reels")), subor="reel.json") for w in WEBY]
# Mesto dňa: každý kus označí a za spoluautora pozve jedno mesto. Ide mimo denných časov, preto nie je v režimoch zverejni ani prispevky.
MESTO_DNA = replace(WEBY[0], priecinok=KOREN / "socialne" / "mesto-dna", seria=True)
VECER = [replace(w, vecer=True) for w in REELS]
REZIMY = {"vecer": VECER, "kontrola": WEBY + PRIBEHY + REELS + [MESTO_DNA], "mesto-dna": [MESTO_DNA], "zverejni": WEBY + PRIBEHY + REELS, "prispevky": WEBY + PRIBEHY, "reels": REELS, "oprav-popis": WEBY, "doplnit-odkaz": REELS}
# Posledná veta každého textu vedie na web. Na Instagrame sa na adresu v texte nedá kliknúť, preto spomína aj profil.
VYZVY = {
    "mesto": ("Svoju obec nájdeš na {}", "adresu máš na obrázku aj v profile"),
    "doplatky": ("Doplatky a lekárne nájdeš na {}", "adresu máš na obrázku aj v profile"),
    "fakticka": ("Viac nájdete na {}", "adresu máte na obrázku aj v profile"),
}
# Facebook stránkam bez predplatného dovolí dva príspevky alebo videá s odkazom za mesiac (počíta aj komentáre stránky).
# Odkaz preto dostanú len tie s poľom fb_odkaz, v ostatných adresu webu nahrádza názov.
MAX_ODKAZOV = 2
# Odkazov je málo, preto ich dostanú videá, ktoré sa už rozbehli: od toľkých prehratí na Facebooku (december 2026: bežné video Mesta 300 až 1 300, úspešné 5 000 a viac).
PREHRATIA_NA_ODKAZ = {"mesto": 3000, "doplatky": 1000, "fakticka": 500}
DRUHY_ODKAZ = 3  # druhý odkaz v mesiaci do 20. dňa čaká na toľkokrát úspešnejšie video, potom už stačí základná hranica
ODKAZ_DNI = 3  # staršie video už nové prehratia takmer nezbiera
NAZVY_ADRIES = {"mestovcislach.sk": "Mesto v číslach", "doplatkyliekov.sk": "Doplatky liekov", "faktickapoznamka.sk": "Faktická poznámka", "nrsr.sk": "Národná rada SR"}
ODKAZ = re.compile(r"https?://|\bwww\.|\b[a-z0-9-]+\.(?:sk|cz|eu|com|org|net)\b", re.I)


class Chyba(Exception):
    pass


class Odmietnute(Chyba):
    """Meta požiadavku prijala a odmietla, takže určite nič nevzniklo (na rozdiel od výpadku spojenia)."""

    kod: int | None = None


class Nezverejnene(Chyba):
    """Zlyhala príprava pred zverejnením, takže určite nič nevyšlo a ďalší beh to smie skúsiť znova."""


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
        chyba = (Odmietnute if 400 <= r.status_code < 500 and e else Chyba)(f"{metoda} {cesta.split('/')[-1]}: {e.get('message', r.status_code)} (kód {e.get('code')}/{e.get('error_subcode')})")
        chyba.kod = e.get("code")
        if OBMEDZENIE & {e.get("code"), e.get("error_subcode")}:
            obmedzenia.append(str(chyba))
        raise chyba
    return telo


def najdi_stranku(token: str, nazov: str) -> str:
    """ID stránky podľa názvu, keď FB_STRANKA_ID nie je nastavené. Názvy iných stránok sa nevypisujú, logy sú verejné."""
    stranky = volaj("GET", "me/accounts", token, fields="id,name", limit="100").get("data", [])
    nase = [s["id"] for s in stranky if s.get("name", "").strip() == nazov]
    if len(nase) != 1:
        raise Chyba(f"Kľúč má prístup k {len(stranky)} stránkam, s názvom „{nazov}“ ich je {len(nase)} (má byť jedna)")
    return nase[0]


def skryvanie(token: str) -> None:
    """Vypíše, či kľúč smie skrývať komentáre; chýbajúce povolenie kontrolu nezhodí, zverejňovanie funguje aj bez neho."""
    try:
        ma = {p["permission"] for p in volaj("GET", "me/permissions", token).get("data", []) if p.get("status") == "granted"}
    except Chyba as e:
        print(f"Skrývanie komentárov: povolenia sa nedajú prečítať, {e}")
        return
    chyba = {"pages_manage_engagement", "instagram_manage_comments"} - ma
    print(f"Skrývanie komentárov: {'CHÝBA ' + ', '.join(sorted(chyba)) if chyba else 'kľúč má povolenia'}")


def ucty(token: str, w: Web, stranka: str = "") -> dict:
    stranka = stranka or najdi_stranku(token, w.nazov)
    s = volaj("GET", stranka, token, fields="name,access_token,instagram_business_account{id,username}")
    ig = s.get("instagram_business_account") or {}
    return {"web": w.id, "fb": stranka, "nazov": s.get("name"), "token": s.get("access_token") or token, "ig": ig.get("id"), "ig_meno": ig.get("username")}


def nahraj(adresa: str, token: str, video: Path) -> None:
    """Nahrá video priamo z repozitára. Token ide len na server Mety, aj keď adresu poslala Meta v odpovedi."""
    if not adresa.startswith("https://rupload.facebook.com/"):
        raise Chyba("Neočakávaná adresa na nahratie videa")
    data = video.read_bytes()
    try:
        r = requests.post(adresa, headers={"Authorization": f"OAuth {token}", "offset": "0", "file_size": str(len(data))}, data=data, timeout=300)
        ok = r.ok and r.json().get("success")
    except (requests.RequestException, ValueError) as e:
        raise Chyba(f"nahratie videa: {type(e).__name__}") from None
    if not ok:
        raise Chyba(f"nahratie videa zlyhalo ({r.status_code}): {r.text[:300].replace(token, '***')}")


def bez_odkazov(text: str) -> str:
    for adresa, nazov in NAZVY_ADRIES.items():
        text = text.replace(adresa, nazov)
    if ODKAZ.search(text):
        raise Chyba("V texte pre Facebook je odkaz")
    return text


def vyzva(u: dict, p: dict) -> tuple[str, str]:
    """Veta s webom. Spoločný príspevok s vykaním ju má v tvare, aký videl a schválil partner."""
    veta, kde = VYZVY[u["web"]]
    return (veta.replace("nájdeš", "nájdete"), kde.replace("máš", "máte")) if p.get("vykanie") else (veta, kde)


def text_facebook(u: dict, p: dict, odkaz: bool = False) -> str:
    if p.get("presny_text"):  # partner schválil celý text, nič sa k nemu nepridáva
        return bez_odkazov(p["text"])
    veta, kde = vyzva(u, p)
    adresa = next(w.adresa for w in WEBY if w.id == u["web"])
    if odkaz:
        return f"{bez_odkazov(p['text'])}\n\n{(p.get('odkaz_veta') or veta).format(p.get('odkaz') or f'https://{adresa}')}"
    return bez_odkazov(f"{p['text']}\n\n{veta.format(f'webe {NAZVY_ADRIES[adresa]}')}, {kde.replace('na obrázku', 'vo videu') if 'nahlad_ms' in p else kde}.")


def text_instagram(u: dict, p: dict, navyse: str = "") -> str:
    if p.get("presny_text"):
        return p["text"]
    adresa = next(w.adresa for w in WEBY if w.id == u["web"])
    return f"{p['text']}{navyse}\n\n{vyzva(u, p)[0].format(adresa)}, odkaz je v profile.\n\n{p['tagy']}".strip()


def s_odkazom(u: dict, p: dict, posli) -> dict:
    """Pošle text s odkazom, ak ho príspevok má mať; keď ho Facebook odmietne, pošle ho bez odkazu."""
    if p.get("fb_odkaz") and u.get("odkaz_volny"):
        try:
            return posli(text_facebook(u, p, True))
        except Odmietnute as e:
            print(f"::warning::{p['id']}: Facebook odmietol odkaz: {e}")
    return posli(text_facebook(u, p))


def na_facebook(u: dict, p: dict, obrazky: list[str]) -> str:
    text_facebook(u, p)  # text s nepovoleným odkazom zastaví skôr, než sa niečo nahrá
    foto = [volaj("POST", f"{u['fb']}/photos", u["token"], url=o, published="false", alt_text_custom=a)["id"] for o, a in zip(obrazky, p["popisy"])]
    media = {f"attached_media[{i}]": json.dumps({"media_fbid": f}) for i, f in enumerate(foto)}
    return s_odkazom(u, p, lambda text: volaj("POST", f"{u['fb']}/feed", u["token"], message=text, **media))["id"]


def pockaj(u: dict, kontajner: str, pokusy: int = 20) -> None:
    for _ in range(pokusy):
        stav = volaj("GET", kontajner, u["token"], fields="status_code").get("status_code")
        if stav == "FINISHED":
            return
        if stav in ("ERROR", "EXPIRED"):
            raise Chyba(f"Instagram nespracoval obrázok ({stav})")
        time.sleep(15)
    raise Chyba("Instagram nespracoval obrázok včas")


def moznosti_ankety(a: dict) -> dict:
    return {"poll_attachment": json.dumps(dict(zip(("option_a", "option_b", "option_c", "option_d"), a["moznosti"])), ensure_ascii=False)}


def bez_ankety(p: dict, von: dict) -> None:
    if von.get("caption_add_on_attachment_status") == "POLL_CREATION_FAILURE":
        print(f"::warning::{p['id']}: príspevok vyšiel bez ankety")


def na_instagram(u: dict, p: dict, obrazky: list[str]) -> str:
    if len(obrazky) == 1:
        obsah = {"image_url": obrazky[0]}
    else:
        deti = [volaj("POST", f"{u['ig']}/media", u["token"], image_url=o, is_carousel_item="true")["id"] for o in obrazky]
        for d in deti:
            pockaj(u, d)
        obsah = {"media_type": "CAROUSEL", "children": ",".join(deti)}
    # Pozvaný profil dostane pozvánku za spoluautora. Keď ju Meta odmietne, príspevok nevyjde: bez partnera nemá zmysel.
    if p.get("spoluautori"):
        obsah["collaborators"] = json.dumps(p["spoluautori"])
    if p.get("znacka"):  # označenie profilu priamo na obrázku; na pozvánku cez API nemusí Instagram upozorniť
        obsah["user_tags"] = json.dumps([{"username": p["spoluautori"][0], "x": p["znacka"][0], "y": p["znacka"][1]}])

    def priprav(text: str, **navyse) -> str:
        return volaj("POST", f"{u['ig']}/media", u["token"], caption=text_instagram(u, p, text), **obsah, **navyse)["id"]
    a = p.get("anketa")
    if p.get("znacka"):
        try:
            k = priprav("")
        except Odmietnute as e:
            if e.kod not in ZLY_UDAJ:  # obmedzenie alebo zákaz sa neobchádza, séria zastane
                raise
            print(f"::warning::{p['id']}: označenie na obrázku Meta nepovolila: {e}")
            del obsah["user_tags"]
            k = priprav("")
        pockaj(u, k)
        return volaj("POST", f"{u['ig']}/media_publish", u["token"], creation_id=k)["id"]
    try:
        k = priprav(f"\n\n{a['otazka']}", **moznosti_ankety(a)) if a else priprav("")
    except Chyba as e:
        if not a:
            raise
        # Kontajner ešte nie je zverejnený, preto je bezpečné skúsiť to bez ankety.
        print(f"::warning::{p['id']}: anketa sa nepridala: {e}")
        k = priprav("")
    pockaj(u, k)
    von = volaj("POST", f"{u['ig']}/media_publish", u["token"], creation_id=k)
    bez_ankety(p, von)
    return von["id"]


def pribeh_na_facebook(u: dict, p: dict, obrazky: list[str]) -> list[str]:
    foto = [volaj("POST", f"{u['fb']}/photos", u["token"], url=o, published="false")["id"] for o in obrazky]
    return [str(volaj("POST", f"{u['fb']}/photo_stories", u["token"], photo_id=f)["post_id"]) for f in foto]


def pribeh_na_instagram(u: dict, p: dict, obrazky: list[str]) -> list[str]:
    casti = [volaj("POST", f"{u['ig']}/media", u["token"], image_url=o, media_type="STORIES")["id"] for o in obrazky]
    for c in casti:  # najprv musia byť pripravené všetky, aby nevyšla otázka bez odpovede
        pockaj(u, c)
    return [volaj("POST", f"{u['ig']}/media_publish", u["token"], creation_id=c)["id"] for c in casti]


def pribeh_video_na_facebook(u: dict, p: dict, videa: list[Path]) -> list[str]:
    try:  # kým sa nezavolá finish, nič nevyjde a ďalší beh to smie skúsiť znova
        casti = []
        for f in videa:
            v = volaj("POST", f"{u['fb']}/video_stories", u["token"], upload_phase="start")
            nahraj(v["upload_url"], u["token"], f)
            casti.append(v["video_id"])
    except Chyba as e:
        raise Nezverejnene(str(e)) from None
    von = []
    for c in casti:
        von.append(str(volaj("POST", f"{u['fb']}/video_stories", u["token"], upload_phase="finish", video_id=c)["post_id"]))
        for _ in range(40):  # ďalšia časť až po tejto, aby odpoveď nevyšla pred otázkou
            stav = stav_videa(u, c)
            if stav.get("publishing_phase", {}).get("status") == "complete":
                break
            if "error" in (stav.get("video_status"), *(stav.get(f, {}).get("status") for f in ("uploading_phase", "processing_phase", "publishing_phase"))):
                raise Chyba("Facebook nespracoval video príbehu")
            time.sleep(15)
        else:
            raise Chyba("Facebook nespracoval video príbehu včas")
    return von


def pribeh_video_na_instagram(u: dict, p: dict, videa: list[Path]) -> list[str]:
    try:
        casti = [volaj("POST", f"{u['ig']}/media", u["token"], video_url=f"{u['zaklad']}/{f.name}", media_type="STORIES")["id"] for f in videa]
        for c in casti:
            pockaj(u, c, 40)
    except Chyba as e:
        raise Nezverejnene(str(e)) from None
    return [volaj("POST", f"{u['ig']}/media_publish", u["token"], creation_id=c)["id"] for c in casti]


def titulka_na_facebook(u: dict, p: dict, video_id: str, obal: Path) -> None:
    """Vlastný titulný obrázok. Video je už vonku, preto je neúspech len varovanie a ostane záber z videa."""
    try:
        r = requests.post(f"{API}/{video_id}/thumbnails", headers={"Authorization": f"Bearer {u['token']}"}, data={"is_preferred": "true"}, files={"source": ("obal.jpg", obal.read_bytes(), "image/jpeg")}, timeout=90)
        telo = r.json()
        if r.ok and telo.get("success"):
            print(f"{p['id']}: fb titulný obrázok nastavený")
        else:
            print(f"::warning::{p['id']}: fb titulný obrázok: {telo.get('error', {}).get('message', r.status_code)}")
    except (requests.RequestException, ValueError, AttributeError, OSError) as e:
        print(f"::warning::{p['id']}: fb titulný obrázok: {type(e).__name__}")


def ai_oznacenie(p: dict) -> dict:
    """Označenie „Vytvorené pomocou AI“. Meta ho od videí s realistickým umelým hlasom vyžaduje a neoznačené neodporúča ľuďom, ktorí nás nesledujú."""
    return {"is_ai_generated": "true"} if "umelá inteligencia" in p["text"] else {}


def s_oznacenim(p: dict, posli) -> dict:
    """Pošle označenie AI; keď Meta odmietne práve toto pole, pošle video bez neho (hlas je priznaný aj v texte)."""
    ai = ai_oznacenie(p)
    try:
        return posli(ai)
    except Odmietnute as e:
        if not ai or "is_ai_generated" not in str(e):
            raise
        print(f"::warning::{p['id']}: označenie AI Meta odmietla: {e}")
        return posli({})


def pozvi_na_facebooku(u: dict, p: dict, video_id: str) -> None:
    """Pozve stránku partnera (fb_partner = jej ID) za spoluautora videa. Video je už vonku, preto je neúspech len varovanie."""
    try:
        volaj("POST", f"{video_id}/collaborators", u["token"], target_id=p["fb_partner"])
        print(f"{p['id']}: fb pozvánka pre partnera odoslaná")
    except Chyba as e:
        print(f"::warning::{p['id']}: fb pozvánka pre partnera neodišla: {e}")


def stav_videa(u: dict, video_id: str) -> dict:
    """Stav prijatého videa. Meta ho občas ešte nenájde (1. 1. 2027, kód 100/33, video pritom vyšlo), preto chyba čítania znamená len čakať ďalej."""
    try:
        return volaj("GET", video_id, u["token"], fields="status").get("status", {})
    except Chyba as e:
        if OBMEDZENIE & {getattr(e, "kod", None)}:
            raise
        print(f"::warning::stav videa sa zatiaľ nedá prečítať: {e}")
        return {}


def reel_na_facebook(u: dict, p: dict, video: Path) -> str:
    text_facebook(u, p)
    if (na_vysku := video.with_name("video-fb.mp4")).exists():  # Facebook berie len 9 : 16, Instagram aj 4 : 5
        video = na_vysku
    v = volaj("POST", f"{u['fb']}/video_reels", u["token"], upload_phase="start")
    nahraj(v["upload_url"], u["token"], video)
    s_oznacenim(p, lambda ai: s_odkazom(u, p, lambda text: volaj("POST", f"{u['fb']}/video_reels", u["token"], upload_phase="finish", video_id=v["video_id"], video_state="PUBLISHED", description=text, **ai)))
    for _ in range(40):  # Meta prijme video hneď, ale spracuje ho až potom
        stav = stav_videa(u, v["video_id"])
        if stav.get("publishing_phase", {}).get("status") == "complete":
            if p.get("titulka"):
                titulka_na_facebook(u, p, str(v["video_id"]), video.with_name("obal.jpg"))
            if p.get("fb_partner"):
                pozvi_na_facebooku(u, p, str(v["video_id"]))
            return str(v["video_id"])
        if "error" in (stav.get("video_status"), *(stav.get(f, {}).get("status") for f in ("uploading_phase", "processing_phase", "publishing_phase"))):
            raise Chyba("Facebook nespracoval video")
        time.sleep(15)
    raise Chyba("Facebook nespracoval video včas")


def reel_na_instagram(u: dict, p: dict, video: Path) -> str:
    pozvani = {"collaborators": json.dumps(p["spoluautori"])} if p.get("spoluautori") else {}
    s_anketou = True
    for pokus in range(1, POKUSY_VIDEA + 1):  # bez media_publish nič nevyjde, nový pokus je bezpečný
        # Video si Meta stiahne z adresy; priame nahratie 30. 12. 2026 odmietla v 7 z 12 skúšok, adresu ani raz zo 6.
        # Posledný pokus ide inou cestou: priame nahratie a záber z videa, keby bola chyba v adrese alebo v titulnom obrázku.
        posledny = pokus == POKUSY_VIDEA
        obal = {"cover_url": u["titulka"]} if not posledny and p.get("titulka") and u.get("titulka") else {"thumb_offset": str(p["nahlad_ms"])}
        zdroj = {"video_url": u["video"]} if not posledny and u.get("video") else {"upload_type": "resumable"}
        try:
            anketa = moznosti_ankety(p["anketa"]) if p.get("anketa") and s_anketou else {}
            k = s_oznacenim(p, lambda ai: volaj("POST", f"{u['ig']}/media", u["token"], media_type="REELS", caption=text_instagram(u, p), share_to_feed="true", **zdroj, **obal, **pozvani, **anketa, **ai))
            if "upload_type" in zdroj:
                nahraj(k["uri"], u["token"], video)
            pockaj(u, k["id"], 40)
            break
        except Chyba as e:
            if pokus == POKUSY_VIDEA:
                raise Nezverejnene(str(e)) from None
            print(f"::warning::{p['id']}: ig pokus {pokus}{' (s anketou)' if anketa else ''}: {e}")
            s_anketou = False  # anketa nesmie zdržať video
            time.sleep(60 * pokus)
    von = volaj("POST", f"{u['ig']}/media_publish", u["token"], creation_id=k["id"])
    bez_ankety(p, von)
    return von["id"]


SIETE = {"fb": na_facebook, "ig": na_instagram}
SIETE_PRIBEHY = {"fb": pribeh_na_facebook, "ig": pribeh_na_instagram}
SIETE_PRIBEHY_VIDEO = {"fb": pribeh_video_na_facebook, "ig": pribeh_video_na_instagram}
SIETE_REELS = {"fb": reel_na_facebook, "ig": reel_na_instagram}


def aktivne_pribehy(u: dict) -> None:
    """Vypíše príbehy, ktoré sú práve vonku (po 24 hodinách zmiznú)."""
    for siet, polia, odkaz in (("fb", "post_id,status,url", "url"), ("ig", "id,permalink", "permalink")):
        data = [x for x in volaj("GET", f"{u[siet]}/stories", u["token"], fields=polia).get("data", []) if x.get("status", "PUBLISHED").upper() == "PUBLISHED"]
        print(f"{siet} príbehy vonku: {len(data)}", *(x.get(odkaz) for x in data))


def odkazy(u: dict, p: dict) -> None:
    """Vypíše verejné odkazy na zverejnený príspevok; keď ho sieť nepozná, skončí chybou."""
    if p["fb"] and p["fb"] != PREBIEHA:
        f = volaj("GET", p["fb"], u["token"], fields="permalink_url,published" if "nahlad_ms" in p else "permalink_url,is_published")
        odkaz = f.get("permalink_url") or ""
        print(f"{p['id']}: fb {'verejný' if f.get('is_published', f.get('published')) else 'NEZVEREJNENÝ'} {'https://www.facebook.com' if odkaz.startswith('/') else ''}{odkaz}")
        if p.get("fb_partner"):
            try:
                print(f"{p['id']}: fb pozvánka", json.dumps(volaj("GET", f"{p['fb']}/collaborators", u["token"]).get("data", []), ensure_ascii=False))
            except Chyba as e:
                print(f"::warning::{p['id']}: stav fb pozvánky sa nedá zistiť: {e}")
    if p["ig"] and p["ig"] != PREBIEHA:
        print(f"{p['id']}: ig {volaj('GET', p['ig'], u['token'], fields='permalink').get('permalink')}")
        if ai_oznacenie(p):
            try:
                print(f"{p['id']}: ig označenie AI", "áno" if volaj("GET", p["ig"], u["token"], fields="is_ai_generated").get("is_ai_generated") else "CHÝBA")
            except Chyba as e:
                print(f"::warning::{p['id']}: označenie AI sa nedá zistiť: {e}")
        if p.get("spoluautori"):
            try:
                pozvani = volaj("GET", f"{p['ig']}/collaborators", u["token"], fields="username,invite_status").get("data", [])
                print(f"{p['id']}: spoluautori", ", ".join(f"{x.get('username')} {x.get('invite_status')}" for x in pozvani) or "žiadna pozvánka")
            except Chyba as e:
                print(f"::warning::{p['id']}: stav pozvánky sa nedá zistiť: {e}")


def zvuk_naozaj(u: dict, p: dict) -> list[str]:
    """Zmeria zvuk videa, ktoré Facebook a Instagram naozaj prehrávajú, a vráti, kde ho nepočuť (Meta ho mohla stlmiť). Len číta."""
    zle = []
    # Príbeh má na každej sieti zoznam čísel, jedno za každý obrázok či video.
    kusy = [(siet, pole, x) for siet, pole in (("fb", "source,status"), ("ig", "media_url")) if p[siet] and p[siet] != PREBIEHA for x in (p[siet] if isinstance(p[siet], list) else [p[siet]])]
    videa = {}
    for siet, pole, cislo in kusy:
        try:
            if siet == "fb" and isinstance(p["fb"], list):  # pri príbehu máme číslo príspevku, video má vlastné
                videa = videa or {str(x["post_id"]): x.get("media_id") for x in volaj("GET", f"{u['fb']}/stories", u["token"], fields="post_id,media_id").get("data", [])}
                if not (cislo := videa.get(str(cislo))):
                    print(f"::warning::{p['id']}: fb zvuk sa nedá zmerať: Facebook príbeh nevrátil")
                    continue
            v = volaj("GET", cislo, u["token"], fields=pole)
            adresa = v.get("source") or v.get("media_url") or ""
            if not re.match(r"https://[a-z0-9.-]+\.(?:fbcdn\.net|cdninstagram\.com)/", adresa):
                print(f"{p['id']}: {siet} zvuk: sieť video na meranie nedala (pri Instagrame to môže znamenať autorské práva)")
                continue
            with tempfile.TemporaryDirectory() as t:
                f = Path(t) / f"{siet}.mp4"
                f.write_bytes(requests.get(adresa, timeout=120).content)
                h = zvuk.hlasitost(f)
            if h is None or h < zvuk.MINIMUM:
                zle.append(f"{p['id']}: na {SIET[siet]} vyšlo {'bez zvuku' if h is None else f'príliš ticho ({h:.0f} dB)'}")
            print(f"{p['id']}: {siet} zvuk: {'CHÝBA' if h is None else f'{h:.1f} dB nad 400 Hz'}{'' if h is not None and h >= zvuk.MINIMUM else ', na mobile nepočuť'}",
                  json.dumps(v["status"], ensure_ascii=False) if "status" in v else "")
        except (Chyba, requests.RequestException, RuntimeError) as e:
            print(f"::warning::{p['id']}: {siet} zvuk sa nedá zmerať: {e if isinstance(e, Chyba) else type(e).__name__}")
    return zle


def overenie(token: str, stranka: str, teraz: dt.datetime | None = None) -> list[str]:
    """Po vydaní: čo za posledné dva dni malo vyjsť a nevyšlo, a kde pri videách nepočuť zvuk. Len číta."""
    teraz = teraz or dt.datetime.now(ZoneInfo("Europe/Bratislava"))
    zle = []
    for w in WEBY + PRIBEHY + REELS:
        u = None
        for p in nacitaj(w):
            if p["schvalene"] is not True or not p["datum"] or not 0 <= (teraz.date() - dt.date.fromisoformat(p["datum"])).days <= 1:
                continue
            malo = dt.datetime.combine(dt.date.fromisoformat(p["datum"]), dt.time.fromisoformat(p.get("cas") or ("15:23" if w.reel else "09:23")), teraz.tzinfo)
            if not hotove(p):
                if teraz - malo > dt.timedelta(hours=2):
                    zle.append(f"{w.nazov}: {p['id']} malo vyjsť {malo:%-d. %-m. o %-H:%M} a nevyšlo na každej sieti")
                continue
            if w.reel or (w.pribeh and p.get("video") and teraz - malo < dt.timedelta(hours=23)):  # príbeh po dni zmizne
                try:
                    u = u or ucty(token, w, stranka if w.id == "mesto" else "")
                    zle += [f"{w.nazov}: {c}" for c in zvuk_naozaj(u, p)]
                except Chyba as e:
                    print(f"::warning::{w.nazov}: {p['id']} sa nedá overiť: {e}")
                except Exception as e:  # noqa: BLE001 – chyba pri jednom kuse nesmie potichu zastaviť kontrolu ostatných
                    zle.append(f"{w.nazov}: {p['id']} sa po vydaní neoveril, chyba v kontrole ({type(e).__name__})")
    return zle


def nacitaj(w: Web) -> list[dict]:
    return [json.loads(f.read_text(encoding="utf-8")) for f in sorted(w.priecinok.glob(f"*/{w.subor}"))]


def odkazov_v_mesiaci(web: str, dnes: dt.date) -> int:
    """Koľko príspevkov a videí s odkazom už na Facebooku stránky v tomto mesiaci vyšlo."""
    return sum(1 for w in WEBY + REELS if w.id == web for p in nacitaj(w) if p.get("fb_odkaz") and p["fb"] and (p["datum"] or "")[:7] == dnes.isoformat()[:7])


def den_planu() -> dt.date:
    """Dnešok v slovenskom čase. Naplánovaný beh má svoj deň v DEN: keď sa pretiahne cez polnoc, nesmie vydať veci na ďalší deň."""
    dnes = dt.datetime.now(ZoneInfo("Europe/Bratislava")).date()
    den = os.environ.get("DEN", "").strip()
    return min(dnes, dt.date.fromisoformat(den)) if den else dnes


def hotove(p: dict) -> bool:
    """Vyšlo všade, kam patrí. Pole `siete` (napr. ["ig"]) obmedzí kus len na niektoré siete."""
    return all(p[k] for k in p.get("siete") or ("fb", "ig"))


def vyber(vsetky: list[dict], dnes: dt.date) -> dict | None:
    """Najstarší schválený príspevok, ktorému prišiel dátum a niektorá sieť mu ešte chýba."""
    cakaju = [p for p in vsetky if p["schvalene"] is True and p["datum"] and not hotove(p)
              and 0 <= (dnes - dt.date.fromisoformat(p["datum"])).days <= MAX_ONESKORENIE]
    # Dohodnuté s partnerom ide prvé a nezdrží ho ani starší nevydaný, ani zaseknutý iný kus.
    dohodnute = [p for p in cakaju if p.get("spoluautori") and PREBIEHA not in (p["fb"], p["ig"])]
    if dohodnute:
        return min(dohodnute, key=lambda p: (p["datum"], p["id"]))
    zaseknute = [p["id"] for p in vsetky if PREBIEHA in (p["fb"], p["ig"])]
    if zaseknute:
        raise Chyba(f"Nejasný stav po prerušenom behu, treba skontrolovať ručne: {', '.join(zaseknute)}")
    return min(cakaju, key=lambda p: (p["datum"], p["id"]), default=None)


def vyber_vecer(vsetky: list[dict], dnes: dt.date) -> dict | None:
    """Druhé video ide len vo svoj deň: posunuté by sa mohlo stretnúť s podobnou témou alebo sa nahromadiť."""
    return vyber([p for p in vsetky if p["datum"] == dnes.isoformat() or PREBIEHA in (p["fb"], p["ig"])], dnes)


def vecer_stoji(dnes: dt.date) -> bool:
    return bool(obmedzenia) or dnes.isoformat() <= socialne_cas.pauza_do()


def zapis_pauzu(dnes: dt.date) -> None:
    """Po obmedzení od Mety druhé video pár dní nejde, aby bežné a dohodnuté kusy mali voľno."""
    do = max(socialne_cas.pauza_do(), (dnes + dt.timedelta(days=PAUZA_DNI)).isoformat())
    print(f"::error::Meta ohlásila obmedzenie, druhé video dňa stojí do {do}: {obmedzenia[0]}")
    if do != socialne_cas.pauza_do():
        socialne_cas.PAUZA.write_text(json.dumps({"do": do, "dovod": obmedzenia[0]}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        odosli(socialne_cas.PAUZA, f"druhé video dňa stojí do {do}")


def vyber_seriu(vsetky: list[dict], dnes: dt.date) -> dict | None:
    """Ďalší kus série. Po akejkoľvek chybe séria stojí, kým ju niekto neskontroluje, a za deň vyjde najviac jeden."""
    if zaseknute := [p["id"] for p in vsetky if p["ig"] == PREBIEHA]:
        raise Chyba(f"Séria stojí, treba skontrolovať ručne: {', '.join(zaseknute)}")
    if any(p.get("vyslo") == dnes.isoformat() for p in vsetky):
        return None
    cakaju = [p for p in vsetky if p["schvalene"] is True and p["datum"] and not hotove(p) and 0 <= (dnes - dt.date.fromisoformat(p["datum"])).days <= MAX_ONESKORENIE]
    return min(cakaju, key=lambda p: (p["datum"], p["id"]), default=None)


def over_profily(u: dict, kusy: list[dict], dalsie: str = "") -> None:
    """Vypíše, či profily čakajúcich kusov (a `dalsie` mená oddelené čiarkou) existujú. Meta takto vráti len profesionálne účty,
    preto osobný profil (kód 110) nie je chyba behu. Pri ňom sa skúsi, či Meta prijme označenie a pozvánku v kuse, ktorý sa nezverejní."""
    cakaju = [p for p in kusy if not hotove(p)]
    mena = {m for p in cakaju for m in p["spoluautori"]} | {m for m in re.split(r"[,\s]+", dalsie) if re.fullmatch(r"[A-Za-z0-9._]{1,30}", m)}
    for ucet in sorted(mena):
        try:
            x = volaj("GET", u["ig"], u["token"], fields=f"business_discovery.username({ucet}){{username,name,followers_count,media_count}}")["business_discovery"]
            print(f"profil {ucet}: {x.get('name')}, sledovateľov {x.get('followers_count')}, príspevkov {x.get('media_count')}")
        except Chyba as e:
            print(f"::warning::profil {ucet} sa nedá overiť: {e}")
            if getattr(e, "kod", None) == 110 and cakaju:
                skus_oznacenie(u, ucet, next((p for p in cakaju if ucet in p["spoluautori"]), cakaju[0]))


def skus_oznacenie(u: dict, ucet: str, p: dict) -> None:
    """Pripraví kus s pozvánkou a s označením, ale NEZVEREJNÍ ho (bez media_publish ho Meta po 24 hodinách zahodí). Nikto nič nevidí ani nedostane."""
    obrazok = f"https://raw.githubusercontent.com/{os.environ['GITHUB_REPOSITORY']}/main/{(MESTO_DNA.priecinok / p['id']).relative_to(KOREN).as_posix()}/1.jpg"
    for co, pole in (("pozvánka", {"collaborators": json.dumps([ucet])}), ("označenie", {"user_tags": json.dumps([{"username": ucet, "x": 0.5, "y": 0.5}])})):
        try:
            pockaj(u, volaj("POST", f"{u['ig']}/media", u["token"], image_url=obrazok, **pole)["id"], 4)
            print(f"profil {ucet}, {co}: Meta prijala (skúška bez zverejnenia)")
        except Chyba as e:
            print(f"::warning::profil {ucet}, {co}: Meta neprijala (skúška bez zverejnenia): {e}")
            if getattr(e, "kod", None) in OBMEDZENIE:
                raise


def nekvalitne(w: Web, kusy: list[dict], dnes: dt.date) -> list[str]:
    """Kusy na rade, ktoré nespĺňajú pravidlá kvality (socialne/KVALITA.md). Von nejdú, ostatné nezdržia. Platí pre všetko, čo robot vydáva."""
    return [f"{p['id']}: {c}" for p in kusy if (w.seria or vyber([p], dnes)) and not hotove(p) and p["schvalene"] is True for c in kvalita.chyby(w, p)]


def odtlacok_kusu(w: Web, p: dict) -> str:
    u, d = {"web": w.id}, w.priecinok / p["id"]
    videa_sklad.zabezpec(d)
    subory = [f for f in (d / "video.mp4", d / "video-fb.mp4") if f.exists()] if w.reel else [d / f"{i + 1}.jpg" for i in range(len(p["popisy"]))]
    return dohody.odtlacok([text_facebook(u, p, bool(p.get("fb_odkaz"))), text_instagram(u, p), json.dumps(p.get("anketa")), str(p.get("nahlad_ms")), *([str(p["fb_partner"])] if p.get("fb_partner") else [])], p.get("spoluautori", []), subory)


def podla_dohod(w: Web, vsetky: list[dict], teraz: dt.datetime) -> tuple[list[dict], list[str]]:
    """Kusy, ktoré smú ísť von, a porušené dohody. Spoločný príspevok ide len v dohodnutom čase a presne taký, aký partner schválil."""
    zoznam, smu, chyby = dohody.nacitaj(), [], []
    druh = "reel" if w.reel else "prispevok"
    for p in vsetky:
        d = None if w.pribeh else zoznam.get((w.id, druh, p["id"]))
        if hotove(p) or PREBIEHA in (p["fb"], p["ig"]) or not (d or p.get("spoluautori")):
            smu.append(p)
            continue
        if not d and p["schvalene"] is not True:
            continue  # ukážka, ktorú partner ešte neschválil
        kedy = dohody.cas(d, teraz) if d else ""
        if zle := dohody.nesulad(d, p, odtlacok_kusu(w, p)):
            chyby.append(f"{p['id']}: {zle}")
        elif kedy == "neskoro":
            chyby.append(f"{p['id']}: dohodnutý čas {d['datum']} {d['cas']} prešiel, nový termín treba dohodnúť s partnerom")
        elif not kedy:
            smu.append(p)
    return smu, chyby


def oprav_popis(u: dict, p: dict) -> None:
    """Vecná chyba v zverejnenom popise na Facebooku: pole `oprava` = [chybné, správne]. Popis na Instagrame sa cez API meniť nedá."""
    zle, dobre = p["oprava"]
    popis = volaj("GET", p["fb"], u["token"], fields="message").get("message", "")
    if zle not in popis:
        print(f"{p['id']}: fb {'už opravené' if dobre in popis else 'chybný text sa nenašiel'}")
        return
    volaj("POST", p["fb"], u["token"], message=popis.replace(zle, dobre))
    ok = zle not in volaj("GET", p["fb"], u["token"], fields="message").get("message", zle)
    if not ok:
        raise Chyba(f"{p['id']}: popis na Facebooku sa nezmenil")
    print(f"{p['id']}: fb popis opravený")


def doplnit_odkaz(w: Web, token: str, stranka: str) -> bool:
    """Najúspešnejšiemu čerstvému videu doplní na Facebooku odkaz na web, ak stránke v mesiaci ešte ostáva. Text dohodnutý s partnerom nemení."""
    dnes = den_planu()
    mesiac = dnes.isoformat()[:7]
    # Rátajú sa aj odkazy, ktoré sú v pláne mesiaca a ešte nevyšli, aby sa im miesto nevzalo.
    minute = sum(1 for x in WEBY + REELS if x.id == w.id for p in nacitaj(x) if p.get("fb_odkaz") and p["schvalene"] is True and (p["datum"] or "")[:7] == mesiac)
    if minute >= MAX_ODKAZOV:
        return True
    dohodnute = {i for web, _, i in dohody.nacitaj() if web == w.id}
    kusy = [p for p in nacitaj(w) if p["fb"] and hotove(p) and PREBIEHA not in (p["fb"], p["ig"]) and (p["datum"] or "")[:7] == mesiac
            and 0 <= (dnes - dt.date.fromisoformat(p["datum"])).days <= ODKAZ_DNI
            and not (p.get("fb_odkaz") or p.get("odkaz_odmietnuty") or p.get("spoluautori") or p.get("presny_text") or p["id"] in dohodnute)]
    if not kusy:
        return True
    u = ucty(token, w, stranka)
    videa = [(v.get("views") or 0, p, v.get("description") or "") for p in kusy for v in [volaj("GET", p["fb"], u["token"], fields="views,description")]]
    prehratia, p, popis = max(videa, key=lambda x: x[0])
    if prehratia < PREHRATIA_NA_ODKAZ[w.id] * (DRUHY_ODKAZ if minute and dnes.day <= 20 else 1):
        return True
    if popis.split() != text_facebook(u, p).split():
        print(f"::warning::{p['id']}: popis na Facebooku niekto upravil, odkaz sa nedopĺňa")
        return True
    adresa = p.get("odkaz") or f"https://{w.adresa}"
    try:
        volaj("POST", p["fb"], u["token"], description=text_facebook(u, p, True))
        ok = adresa in volaj("GET", p["fb"], u["token"], fields="description").get("description", "")
    except Odmietnute as e:
        if e.kod in OBMEDZENIE:
            raise
        print(f"::warning::{p['id']}: Facebook odmietol odkaz: {e}")
        ok = False
    p["fb_odkaz" if ok else "odkaz_odmietnuty"] = True  # odmietnuté sa každú hodinu neskúša znova
    uloz(w, p, "odkaz na web doplnený" if ok else "odkaz na web Facebook neprijal")
    print(f"{p['id']}: {prehratia} prehratí, odkaz {'doplnený' if ok else 'neprijatý'}")
    return True


def git(*a: str) -> str:
    return subprocess.run(["git", *a], cwd=KOREN, check=True, capture_output=True, text=True).stdout.strip()


def uloz(w: Web, p: dict, popis: str) -> None:
    f = w.priecinok / p["id"] / w.subor
    f.write_text(json.dumps(p, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    odosli(f, f"{p['id']} – {popis}", nasadit=meni_web(w, popis))


def meni_web(w: Web, popis: str) -> bool:
    """Web ukazuje len zverejnené videá Mesta v číslach (src/lib/videa.ts), ostatné stavy nasadenie nepotrebujú."""
    return w.reel and w.id == "mesto" and popis.endswith(" zverejnené")


def odosli(f: Path, popis: str, nasadit: bool = False) -> None:
    """Bez `nasadit` Cloudflare Pages commit preskočí, každé nasadenie trvá asi 9 minút a míňa mesačný limit."""
    git("add", str(f))
    git("commit", "-q", "-m", f"{'' if nasadit else BEZ_NASADENIA}Sociálne siete: {popis}")
    for i in range(5):
        try:
            git("pull", "--rebase", "-q")
            git("push", "-q")
            return
        except subprocess.CalledProcessError:
            time.sleep(5 * (i + 1))
    raise Chyba("Stav príspevku sa nepodarilo uložiť do repozitára")


def zverejni(u: dict, p: dict, obrazky: list[str] | Path, ulozit, siete: dict | None = None) -> list[str]:
    chyby = []
    for siet, fn in (siete or SIETE).items():
        if p[siet] or siet not in p.get("siete", (siet,)):
            continue
        p[siet] = PREBIEHA
        ulozit(p, f"{siet} prebieha")  # keď toto zlyhá, nič sa nezverejní
        try:
            p[siet] = fn(u, p, obrazky)
        except Nezverejnene as e:
            p[siet] = None
            ulozit(p, f"{siet} nevyšlo, skúsi sa znova")
            chyby.append(f"{siet}: {e}")
            continue
        except Chyba as e:
            # Stav zostáva „prebieha“: po chybe siete nevieme, či Meta príspevok neprijala.
            chyby.append(f"{siet}: {e}")
            continue
        ulozit(p, f"{siet} zverejnené")
        print(f"{p['id']}: {siet} zverejnené")
    return chyby


def zastup(w: Web, zadrzany: dict, dnes: dt.date) -> dict | None:
    """Zadržané video ide do zásoby na opravu a jeho termín dostane iné schválené, aby web v ten deň nemlčal."""
    if not (p := cisla.nahrada(w, nacitaj(w), dnes, w.vecer)):
        print(f"{w.nazov}: náhrada zo zásoby nie je, termín ostane prázdny.")
        return None
    uloz(w, {**zadrzany, "datum": None, "zadrzane": dnes.isoformat()}, f"zadržané pre zlé číslo, ide {p['id']}")
    print(f"{w.nazov}: namiesto {zadrzany['id']} ide {p['id']}.")
    return p


def spusti(w: Web, rezim: str, token: str, stranka: str) -> bool:
    """Jeden web; vráti, či prebehol bez chyby."""
    if rezim == "kontrola":
        u = ucty(token, w, stranka)
        if w.pribeh:
            if u["ig"]:
                aktivne_pribehy(u)
            return bool(u["ig"])
        if w.seria:
            for p in (kusy := nacitaj(w)):
                odkazy(u, p)
            over_profily(u, kusy, os.environ.get("PROFILY", ""))
            return True
        if not w.reel:
            print(f"Stránka: {u['nazov']} | Instagram: {u['ig_meno'] or 'NEPREPOJENÝ'}")
            for siet in ("fb", "ig"):  # odkaz na web v profile
                v_profile = w.adresa in volaj("GET", u[siet], u["token"], fields="website").get("website", "") if u[siet] else False
                print(f"{siet} web v profile: {'áno' if v_profile else 'CHÝBA'}")
        for p in nacitaj(w):
            odkazy(u, p)
            if w.reel and 0 <= (den_planu() - dt.date.fromisoformat(p["datum"] or "2000-01-01")).days <= 3:
                zvuk_naozaj(u, p)
        return bool(u["ig"])
    if rezim == "doplnit-odkaz":
        return doplnit_odkaz(w, token, stranka)
    if rezim == "oprav-popis":
        u = None
        for p in nacitaj(w):
            if p.get("oprava") and p["fb"] and p["fb"] != PREBIEHA:
                u = u or ucty(token, w, stranka)
                oprav_popis(u, p)
        return True
    dnes = den_planu()
    if w.vecer and vecer_stoji(dnes):
        print(f"::warning::{w.nazov}: druhé video dnes nejde, Meta ohlásila obmedzenie.")
        return True
    vsetky = [p for p in nacitaj(w) if bool(p.get("cas")) == w.vecer] if w.reel else nacitaj(w)
    if w.vecer and (zmeskane := [p["id"] for p in vsetky if p["schvalene"] is True and p["datum"] and p["datum"] < dnes.isoformat() and not hotove(p)]):
        print(f"::warning::{w.nazov}: druhé videá, ktoré nevyšli a potrebujú nový dátum: {', '.join(zmeskane)}")
    kusy, porusene = (vsetky, []) if w.seria else podla_dohod(w, vsetky, dt.datetime.now(dt.timezone.utc))
    for c in porusene:
        print(f"::error::{w.nazov}, dohoda s partnerom: {c}")
    porusene += (zle := nekvalitne(w, kusy, dnes))
    kusy = [p for p in kusy if not any(c.startswith(f"{p['id']}: ") for c in zle)]
    for c in zle:
        print(f"::error::{w.nazov}, kvalita: {c}")
    vyber_kus = vyber_seriu if w.seria else vyber_vecer if w.vecer else vyber
    p = vyber_kus(kusy, dnes)
    while p and not (p["fb"] or p["ig"]) and (dovody := cisla.zle([(w, p)])):  # čo už na jednej sieti vyšlo, dokončí sa
        print(f"::error::{w.nazov}, čísla: {p['id']} zadržané, {dovody[p['id']]}")
        porusene.append(p["id"])
        kusy = [x for x in kusy if x["id"] != p["id"]]
        p = zastup(w, p, dnes) if w.reel else vyber_kus(kusy, dnes)
    if not p:
        print(f"{w.nazov}{', Mesto dňa' if w.seria else ', príbehy' if w.pribeh else ', videá' if w.reel else ''}: dnes nie je čo zverejniť.")
        return not porusene
    u = ucty(token, w, stranka)
    if not u["ig"]:
        raise Chyba("K stránke nie je prepojený profesionálny účet na Instagrame")
    if w.seria:
        p["vyslo"] = dnes.isoformat()  # uloží sa spolu so stavom ešte pred zverejnením
    u["odkaz_volny"] = odkazov_v_mesiaci(w.id, dnes) < MAX_ODKAZOV
    # Presný commit: obrázky sú presne tie, ktoré boli schválené.
    cesta = (w.priecinok / p["id"]).relative_to(KOREN).as_posix()
    zaklad = f"https://raw.githubusercontent.com/{os.environ['GITHUB_REPOSITORY']}/{git('rev-parse', 'HEAD')}/{cesta}"
    if w.reel:
        u["titulka"], u["video"] = f"{zaklad}/obal.jpg", videa_sklad.verejna(w.priecinok / p["id"] / "video.mp4")
        chyby = zverejni(u, p, w.priecinok / p["id"] / "video.mp4", lambda q, popis: uloz(w, q, popis), SIETE_REELS)
        for c in chyby:
            print(f"::error::{w.nazov}, videá: {c}")
        return not chyby and not porusene
    if w.pribeh and p.get("video"):
        u["zaklad"] = zaklad
        chyby = zverejni(u, p, [w.priecinok / p["id"] / f"{i + 1}.mp4" for i in range(p["obrazkov"])], lambda q, popis: uloz(w, q, popis), SIETE_PRIBEHY_VIDEO)
        for c in chyby:
            print(f"::error::{w.nazov}, príbehy: {c}")
        return not chyby and not porusene
    pocet = p["obrazkov"] if w.pribeh else len(p["popisy"])
    chyby = zverejni(u, p, [f"{zaklad}/{i + 1}.jpg" for i in range(pocet)], lambda q, popis: uloz(w, q, popis), SIETE_PRIBEHY if w.pribeh else SIETE)
    for c in chyby:
        print(f"::error::{w.nazov}: {c}")
    return not chyby and not porusene


def main() -> int:
    rezim = sys.argv[1] if len(sys.argv) > 1 else "kontrola"
    token, stranka = os.environ.get("META_TOKEN", "").strip(), os.environ.get("FB_STRANKA_ID", "").strip()
    if not token:
        print("::notice::META_TOKEN nie je nastavený, nič sa nerobí.")
        return 1 if rezim == "kontrola" else 0
    if rezim == "overenie":
        for c in (zle := overenie(token, stranka)):
            print(f"- {c}")
        if len(sys.argv) > 2:
            with open(sys.argv[2], "a", encoding="utf-8") as f:
                f.writelines(f"- **po vydaní** {c}\n" for c in zle)
        return 1 if zle else 0
    if rezim == "kontrola":
        skryvanie(token)
    ok = True
    obmedzenia.clear()
    for w in REZIMY[rezim]:
        try:
            ok &= spusti(w, rezim, token, stranka if w.id == "mesto" else "")
        except Chyba as e:  # chyba jedného webu, príbehu ani videa nezastaví ostatné
            print(f"::error::{w.nazov}: {e}")
            ok = False
    if obmedzenia:
        ok = False
        try:
            zapis_pauzu(den_planu())
        except (Chyba, subprocess.CalledProcessError) as e:
            print(f"::error::Pauza sa nezapísala, druhé video treba zastaviť ručne: {type(e).__name__}")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
