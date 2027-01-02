"""Vzhľad sledovaných profilov aj našich troch účtov na Instagrame: mriežka, prvé sekundy videí, pohyb v celých videách a popis profilu (socialne/README.md).

python scripts/socialne_vzhlad.py <výstupný priečinok>
Prostredie: META_TOKEN, FB_STRANKA_ID (nepovinné); potrebuje ffmpeg, numpy a tesseract so slovenčinou

Číta len oficiálne rozhranie Mety (Business Discovery), stránky Instagramu neotvára. Obrázky sú cudzie a vetva siete-vzhlad
je verejná, preto idú zašifrované do vzhlad.cms a slúžia len na porovnanie. V logu sú len počty.
Pohyb, strihy a text meria video_pohyb.py pri najsilnejších a najslabších videách profilu, aby bolo vidno aj rozdiel medzi nimi.
"""
from __future__ import annotations

import datetime as dt
import json
import os
import subprocess
import sys
import tempfile
from base64 import b64encode
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlsplit

import requests

import socialne as s
import socialne_neverejne as neverejne
import socialne_sledovane as sledovane
import video_pohyb

MRIEZKA, STLPCOV, SIRKA, VYSKA = 12, 4, 270, 360  # Instagram ukazuje mriežku v pomere 3 : 4
VIDEI, CASY = 3, (0.0, 1.0, 3.0, 6.0, 10.0)
PRISPEVKOV, KRAJNYCH, ZABEROV, NAJVIAC_MB = 50, 3, 16, 150  # koľko najsilnejších a koľko najslabších videí sa meria celých
VEK = dt.timedelta(days=3)  # mladšie video ešte len zbiera prehratia
PROFIL = "username,name,biography,website,followers_count,follows_count,media_count,profile_picture_url"
MEDIA = "id,permalink,timestamp,media_type,media_product_type,media_url,like_count,comments_count,view_count"


def nas_obrazok(url: str | None) -> bool:
    c = urlsplit(url or "")
    return c.scheme == "https" and (c.hostname or "").endswith((".cdninstagram.com", ".fbcdn.net"))


def profil(u: dict, meno: str) -> dict:
    """Titulný obrázok videa (thumbnail_url) Meta pri cudzích profiloch nemusí dovoliť, vtedy sa berie záber z videa."""
    if not sledovane.MENO.fullmatch(meno):
        raise s.Chyba("neplatné meno účtu")
    for media in (f"{MEDIA},thumbnail_url", MEDIA):
        try:
            return s.volaj("GET", u["ig"], u["token"], fields=f"business_discovery.username({meno}){{{PROFIL},media.limit({PRISPEVKOV}){{{media}}}}}")["business_discovery"]
        except s.Odmietnute as e:
            if media == MEDIA or e.kod != 100:
                raise
    raise AssertionError


def zaber(url: str, ciel: Path, sirka: int, vyska: int, cas: float = 0) -> bool:
    """Jeden záber obrázka alebo videa, orezaný na stred ako v mriežke."""
    if not nas_obrazok(url):
        return False
    try:
        r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(cas), "-i", url, "-frames:v", "1", "-vf",
                            f"scale={sirka}:{vyska}:force_original_aspect_ratio=increase,crop={sirka}:{vyska}", str(ciel)],
                           capture_output=True, timeout=90)
    except subprocess.TimeoutExpired:
        return False
    return r.returncode == 0 and ciel.exists()


def harok(zabery: list[Path | None], stlpcov: int, sirka: int, vyska: int, pracovny: Path) -> str | None:
    """Zloží zábery do jedného obrázka; chýbajúci je sivý, aby poradie sedelo so zoznamom príspevkov."""
    if not any(zabery):
        return None
    vstupy, n = [], len(zabery)
    for z in zabery:
        vstupy += ["-i", str(z)] if z else ["-f", "lavfi", "-i", f"color=c=gray:s={sirka}x{vyska}:d=1"]
    riadkov = -(-n // stlpcov)
    vrstvy = "|".join(f"{i % stlpcov * sirka}_{i // stlpcov * vyska}" for i in range(n))
    spoj = "".join(f"[{i}:v]" for i in range(n)) + (f"xstack=inputs={n}:layout={vrstvy}:fill=gray," if n > 1 else "") + f"pad={stlpcov * sirka}:{riadkov * vyska}"
    ciel = pracovny / "harok.jpg"
    subprocess.run(["ffmpeg", "-v", "error", "-y", *vstupy, "-filter_complex", spoj, "-frames:v", "1", "-q:v", "5", str(ciel)], check=True, capture_output=True, timeout=120)
    return b64encode(ciel.read_bytes()).decode()


def je_video(m: dict) -> bool:
    return m.get("media_type") == "VIDEO"


def krajne(media: list[dict], teraz: dt.datetime) -> list[tuple[str, dict]]:
    """Najsilnejšie a najslabšie videá podľa prehratí, ktoré sa dajú stiahnuť; stredné sa vynechajú, aby bol rozdiel čitateľný."""
    v = [m for m in media if je_video(m) and nas_obrazok(m.get("media_url")) and m.get("view_count") is not None
         and teraz - dt.datetime.fromisoformat(sledovane.s_casom(m["timestamp"]).replace("Z", "+00:00")) >= VEK]
    v.sort(key=lambda m: -m["view_count"])
    k = min(KRAJNYCH, len(v) // 2)
    return [("silne", m) for m in v[:k]] + [("slabe", m) for m in v[len(v) - k:]]


def cele_video(skupina: str, m: dict) -> dict | None:
    """Stiahne celé video, zmeria ho a pri silných pridá zábery rozložené po celej dĺžke. Video sa neukladá."""
    try:
        with tempfile.TemporaryDirectory() as t:
            v = Path(t) / "v.mp4"
            with requests.get(m["media_url"], timeout=60, stream=True) as r, v.open("wb") as f:
                r.raise_for_status()
                for cast in r.iter_content(1 << 20):
                    f.write(cast)
                    if f.tell() > NAJVIAC_MB << 20:
                        return None
            miery = video_pohyb.zmeraj(v)
            obrazok = None
            if skupina == "silne":
                h = Path(t) / "h.jpg"
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(v), "-vf", f"fps={ZABEROV}/{miery['dlzka']},scale=160:284:force_original_aspect_ratio=increase,crop=160:284,tile=8x{-(-ZABEROV // 8)}",
                                "-frames:v", "1", "-q:v", "5", str(h)], check=True, capture_output=True, timeout=120)
                obrazok = b64encode(h.read_bytes()).decode()
    except (requests.RequestException, subprocess.SubprocessError, OSError, ValueError, ZeroDivisionError):
        return None
    return {"skupina": skupina, **{k: m.get(k) for k in ("permalink", "timestamp", "view_count", "like_count", "comments_count")}, **miery, "zabery": obrazok}


def vzhlad(u: dict, meno: str) -> dict:
    p = profil(u, meno)
    vsetko = (p.get("media") or {}).get("data", [])
    media = vsetko[:MRIEZKA]
    with ThreadPoolExecutor(os.cpu_count()) as ex:
        vybrate = krajne(vsetko, dt.datetime.now(dt.timezone.utc))
        pohyb = [x for x in ex.map(lambda x: cele_video(*x), vybrate) if x]
    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)

        def vsetky(co: list[tuple], predpona: str, sirka: int, vyska: int) -> list[Path | None]:
            von = []
            for i, (url, cas) in enumerate(co):
                c = tmp / f"{predpona}{i}.png"
                von.append(c if zaber(url, c, sirka, vyska, cas) else None)
            return von
        mriezka = vsetky([(m.get("thumbnail_url") or m.get("media_url"), 0 if m.get("thumbnail_url") or not je_video(m) else 1) for m in media], "m", SIRKA, VYSKA)
        videa = [m for m in media if je_video(m) and m.get("media_url")][:VIDEI]
        pasy = vsetky([(m["media_url"], c) for m in videa for c in CASY], "v", 216, 384)
        foto = vsetky([(p.get("profile_picture_url"), 0)], "f", 320, 320)
        return {**{k: p.get(k) for k in ("name", "biography", "website", "followers_count", "follows_count", "media_count")},
                "prispevky": [{**{k: m.get(k) for k in ("permalink", "timestamp", "media_type", "media_product_type", "like_count", "comments_count", "view_count")}, "titulka": bool(m.get("thumbnail_url")), "obrazok": z is not None}
                              for m, z in zip(media, mriezka)],
                "videa": [m.get("permalink") for m in videa], "pohyb": pohyb, "pohyb_chyb": len(vybrate) - len(pohyb), "mriezka": harok(mriezka, STLPCOV, SIRKA, VYSKA, tmp),
                "pasy": harok(pasy, len(CASY), 216, 384, tmp), "foto": harok(foto, 1, 320, 320, tmp)}


def main() -> int:
    von = Path(sys.argv[1])
    token, stranka = os.environ.get("META_TOKEN", "").strip(), os.environ.get("FB_STRANKA_ID", "").strip()
    nase = [s.ucty(token, w, stranka if i == 0 else "") for i, w in enumerate(s.WEBY)]
    zoznam = [(u["ig_meno"], True) for u in nase if u["ig_meno"]]
    zoznam += [(m, False) for m in json.loads(sledovane.ZOZNAM.read_text(encoding="utf-8"))["instagram"]]
    profily = []
    for i, (meno, nas) in enumerate(zoznam, 1):
        try:
            p = vzhlad(nase[0], meno)
            print(f"Profil {i}: {sum(x['obrazok'] for x in p['prispevky'])} z {len(p['prispevky'])} obrázkov, {len(p['videa'])} videí, celých zmeraných {len(p['pohyb'])}, nevyšlo {p['pohyb_chyb']}")
        except (s.Chyba, subprocess.SubprocessError) as e:
            # Príkaz ffmpegu obsahuje adresy, preto sa z jeho chyby vypíše len druh.
            p = {"chyba": str(e) if isinstance(e, s.Chyba) else type(e).__name__}
            print(f"::warning::Profil {i}: {p['chyba']}")
        profily.append({"meno": meno, "nas": nas, **p})
    if not any(p.get("mriezka") for p in profily):
        print("::error::Nepodarilo sa prečítať ani jeden profil")
        return 1
    neverejne.uloz({"vygenerovane": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "casy": CASY, "profily": profily}, von / "vzhlad.cms")
    return 0


if __name__ == "__main__":
    sys.exit(main())
