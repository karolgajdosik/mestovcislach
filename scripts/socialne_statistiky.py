"""Príspevky na Facebooku a Instagrame s číslami pre Riadiace centrum (popis: socialne/README.md).

python scripts/socialne_statistiky.py <predošlý.json> <výstup.json>
Prostredie: META_TOKEN, FB_STRANKA_ID (nepovinné)

Výstup je na verejnej vetve siete-data, preto obsahuje len to, čo vidí každý návštevník stránky: texty našich
príspevkov, počty a obrázky. Mená ľudí ani texty komentárov v ňom nie sú. Číslo, ktoré Meta nedala, je null, nikdy
nie 0. Čísla len pre majiteľa účtu (dosah, uloženia, čas sledovania) a komentáre idú
vedľa zašifrované do neverejne.cms, viď socialne_neverejne.py.
"""
from __future__ import annotations

import datetime as dt
import json
import os
import sys
from pathlib import Path
from urllib.parse import urlsplit

import requests

import navstevy_webov
import socialne as s
import socialne_moderovanie as moderovanie
import socialne_neverejne as neverejne
import youtube
from socialne_cas import MESTO_DNA

REAKCIE = ("LIKE", "LOVE", "CARE", "HAHA", "WOW", "SAD", "ANGRY")
MAX_BODOV = 500  # zmien na príspevok
PODROBNE_DNI = 3  # každá zmena sa drží tri dni, zo starších dní ostane len posledná
MAX_OBRAZOK = 4_000_000
MAX_DNI = 400


def skus(chyby: list[str], co: str, fn):
    """Výsledok volania, alebo None a záznam chyby; jedna chýbajúca vec nezhodí ostatné."""
    try:
        return fn()
    except s.Chyba as e:
        chyby.append(f"{co}: {e}")
        return None


def pocet(x: dict | None) -> int | None:
    return ((x or {}).get("summary") or {}).get("total_count")


def cas(t: str | None) -> str | None:
    """Čas z Mety (…+0000) v tvare, ktorému rozumie každý prehliadač."""
    return dt.datetime.strptime(t, "%Y-%m-%dT%H:%M:%S%z").strftime("%Y-%m-%dT%H:%M:%SZ") if t else None


def z_facebooku(u: dict, chyby: list[str]) -> list[dict]:
    """Každé číslo má v Mete vlastné povolenie, preto sa číta osobitne: chýbajúce nezhodí ostatné."""
    def nacitaj(polia):
        return s.volaj("GET", f"{u['fb']}/published_posts", u["token"], fields=polia, limit="50").get("data", [])

    def podla_id(co, polia):
        data = skus(chyby, f"Facebook, {co}", lambda: nacitaj(f"id,{polia}"))
        return None if data is None else {p["id"]: p for p in data}
    zaklad = skus(chyby, "Facebook, príspevky", lambda: nacitaj("id,message,created_time,permalink_url,full_picture"))
    if zaklad is None:
        return []
    druhy = ",".join(f"reactions.type({r}).limit(0).summary(total_count).as(r_{r.lower()})" for r in REAKCIE)
    lajky = podla_id("lajky", f"reactions.limit(0).summary(total_count),{druhy}")
    komentare = podla_id("komentáre", "comments.limit(0).summary(total_count)")
    zdielania = podla_id("zdieľania", "shares")
    # Video má vlastné ID aj vlastné čísla; lajky a komentáre dá aj vtedy, keď ich príspevok bez povolenia nedá.
    videa = {f"{u['fb']}_{v.get('post_id')}": v for v in skus(chyby, "Facebook, videá", lambda: s.volaj(
        "GET", f"{u['fb']}/videos", u["token"], limit="50",
        fields="id,post_id,views,length,likes.limit(0).summary(true),comments.limit(0).summary(true)").get("data", [])) or []}
    von = []
    for p in zaklad:
        i = p["id"]
        r = (lajky or {}).get(i, {})
        von.append({"id": i, "url": p.get("permalink_url"), "kedy": cas(p.get("created_time")), "text": p.get("message") or "",
                    "lajky": pocet(r.get("reactions")), "komentare": pocet((komentare or {}).get(i, {}).get("comments")),
                    # Meta pole shares pri nule vynecháva
                    "zdielania": (zdielania[i].get("shares") or {}).get("count", 0) if zdielania and i in zdielania else None,
                    "druhy": {k.lower(): n for k in REAKCIE if (n := pocet(r.get(f"r_{k.lower()}")))}, "obrazok": p.get("full_picture")})
        if v := videa.get(i):
            q = von[-1]
            q.update(video=v["id"], prehratia=v.get("views"), dlzka=v.get("length"))
            q["lajky"] = pocet(v.get("likes")) if q["lajky"] is None else q["lajky"]
            q["komentare"] = pocet(v.get("comments")) if q["komentare"] is None else q["komentare"]
    return von


def z_instagramu(u: dict, chyby: list[str]) -> list[dict]:
    def nacitaj(co, polia):
        return skus(chyby, f"Instagram, {co}", lambda: s.volaj("GET", f"{u['ig']}/media", u["token"], fields=polia, limit="50").get("data", [])) or []
    navyse = {p["id"]: p for p in nacitaj("zdieľania", "id,shares_count,reposts_count")}
    videa = {p["id"]: p for p in nacitaj("videá", "id,media_product_type,total_views_count,media_url,thumbnail_url")}
    von = []
    for p in nacitaj("príspevky", "id,caption,permalink,timestamp,like_count,comments_count"):
        n, v = navyse.get(p["id"], {}), videa.get(p["id"], {})
        q = {"id": p["id"], "url": p.get("permalink"), "kedy": cas(p.get("timestamp")), "text": p.get("caption") or "",
             "lajky": p.get("like_count"), "komentare": p.get("comments_count"), "zdielania": n.get("shares_count"),
             "preposlania": n.get("reposts_count"), "obrazok": v.get("thumbnail_url") or v.get("media_url")}
        if v.get("media_product_type") == "REELS":
            q.update(video=p["id"], prehratia=v.get("total_views_count"))
        von.append(q)
    return von


def anketa(u: dict, p: dict, chyby: list[str]) -> dict | None:
    """Anketa pri príspevku na Instagrame; hlasy má Meta len ako počet a podiely, nie kto hlasoval."""
    a = p.get("anketa")
    if not a:
        return None
    von = {"otazka": a["otazka"], "moznosti": a["moznosti"], "hlasy": None, "podiely": None, "konci": None}
    if u and p["ig"] and p["ig"] != s.PREBIEHA:
        r = skus(chyby, "Instagram, ankety", lambda: s.volaj("GET", f"{p['ig']}/poll_attachment", u["token"]))
        if r is not None:
            x = r.get("poll_attachment")
            if not x:
                return {**von, "chyba": True}  # príspevok vyšiel bez nej
            von.update(hlasy=x.get("total_votes"), podiely=[x.get(f"option_{k}_votes_percentage") for k in "abcd"[:len(a["moznosti"])]], konci=x.get("expiration_timestamp"))
    return von


def spoj(nase: list[dict], fb: list[dict], ig: list[dict], cesta: str, reels: list[dict] = (), cesta_reels: str = "") -> list[dict]:
    """Náš príspevok a video spojí s oboma sieťami podľa ID; čo pridal človek ručne, ostane samostatne."""
    siete = {"fb": {p.get("video") or p["id"]: p for p in fb}, "ig": {p["id"]: p for p in ig}}
    von = []
    for p, video in [(p, False) for p in nase] + [(p, True) for p in reels]:
        q = {"id": f"reel-{p['id']}" if video else p["id"], "druh": "reel" if video else "prispevok", "text": p["text"], "datum": p["datum"], "schvalene": p["schvalene"] is True,
             "obrazky": [f"{cesta_reels}/{p['id']}/obal.jpg"] if video else [f"{p.get('cesta', cesta)}/{p['id']}/{i + 1}.jpg" for i in range(len(p["popisy"]))]}
        if video:
            q["video"] = f"{cesta_reels}/{p['id']}/video.mp4"
        for k in siete:
            # Zverejnené podľa robota, ale Meta ho nevrátila: ostane viditeľné ako „zverejnené bez čísel“.
            q[k] = siete[k].pop(p[k], {"id": p[k]} if p[k] and p[k] != s.PREBIEHA else None)
        von.append(q)
    for k, zvysok in siete.items():
        von += [{"id": f"{k}-{p['id']}", "druh": "reel" if p.get("video") else "prispevok" if p["text"].strip() else "fotka", "text": p["text"], "datum": (p["kedy"] or "")[:10] or None,
                 "schvalene": True, "obrazky": [], "stiahnut": p.get("obrazok"), "fb": None, "ig": None, k: p} for p in zvysok.values()]
    for q in von:
        q["dlzka"] = next((q[k]["dlzka"] for k in siete if q[k] and q[k].get("dlzka")), None)
        for k in siete:
            for pole in ("text", "obrazok", "video", "dlzka"):
                if q[k]:
                    q[k].pop(pole, None)
    return von


def stiahni(url: str, ciel: Path) -> bool:
    """Obrázok ručne pridaného príspevku; len zo serverov Mety a len obrázok."""
    a = urlsplit(url)
    if a.scheme != "https" or not (a.hostname or "").endswith((".fbcdn.net", ".cdninstagram.com")):
        return False
    try:
        r = requests.get(url, timeout=30)
    except requests.RequestException:
        return False
    if not r.ok or not r.content.startswith((b"\xff\xd8", b"\x89PNG", b"RIFF")) or len(r.content) > MAX_OBRAZOK:
        return False
    ciel.parent.mkdir(parents=True, exist_ok=True)
    ciel.write_bytes(r.content)
    return True


def obrazky(w: dict, adresar: Path) -> None:
    for p in w["prispevky"]:
        url = p.pop("stiahnut", None)
        nazov = f"obr/{w['id']}-{p['id']}.jpg"
        if url and stiahni(url, adresar / nazov):
            p["obrazky"] = [nazov]


def aktivne(u: dict, chyby: list[str]) -> dict:
    """Príbehy, ktoré sú práve vonku: ID, čas a odkaz. Po 24 hodinách ich Meta prestane vracať."""
    fb = skus(chyby, "Facebook, príbehy", lambda: s.volaj("GET", f"{u['fb']}/stories", u["token"], fields="post_id,status,creation_time,url").get("data", [])) or []
    ig = (skus(chyby, "Instagram, príbehy", lambda: s.volaj("GET", f"{u['ig']}/stories", u["token"], fields="id,timestamp,permalink").get("data", [])) or []) if u["ig"] else []
    return {"fb": {str(x["post_id"]): (dt.datetime.fromtimestamp(int(x["creation_time"]), dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), x.get("url")) for x in fb if x.get("status", "").upper() == "PUBLISHED"},
            "ig": {x["id"]: (cas(x.get("timestamp")), x.get("permalink")) for x in ig}}


def pribehy(w: s.Web, vonku: dict | None = None, predosle: list[dict] = ()) -> list[dict]:
    """Naše príbehy zo súborov. Čas zverejnenia sa z Mety dá zistiť len 24 hodín, potom sa berie z predošlého behu."""
    stare, von = {p["id"]: p for p in predosle}, []
    for p in s.nacitaj(w):
        q = {"id": f"pribeh-{p['id']}", "druh": "pribeh", "datum": p["datum"], "schvalene": p["schvalene"] is True,
             "obrazky": [f"{w.priecinok.relative_to(s.KOREN).as_posix()}/{p['id']}/{i + 1}.jpg" for i in range(p["obrazkov"])]}
        for k in ("fb", "ig"):
            q[k] = None
            if p[k] and p[k] != s.PREBIEHA:
                x = [(vonku or {}).get(k, {}).get(str(i)) for i in p[k]]
                x = [y for y in x if y]
                minule = stare.get(q["id"], {}).get(k)
                q[k] = {"kedy": min(y[0] for y in x), "url": x[0][1]} if x else minule if isinstance(minule, dict) else {"kedy": None, "url": None}
        von.append(q)
    return von


def web(w: s.Web, token: str, stranka: str, predosle: dict | None = None, tajne: dict | None = None, tokeny: dict | None = None) -> dict:
    chyby: list[str] = []
    out = {"id": w.id, "nazov": w.nazov, "fb": None, "ig": None, "prispevky": [], "pribehy": [], "chyby": chyby}
    pribeh, reel = (next(x for x in zoznam if x.id == w.id) for zoznam in (s.PRIBEHY, s.REELS))
    cesty = [x.priecinok.relative_to(s.KOREN).as_posix() for x in (w, reel)]
    seria = [{**p, "cesta": s.MESTO_DNA.priecinok.relative_to(s.KOREN).as_posix(), "cas": MESTO_DNA.strftime("%H:%M")} for p in s.nacitaj(s.MESTO_DNA)] if w.id == s.MESTO_DNA.id else []
    nase, reels, stare_pribehy = s.nacitaj(w) + seria, s.nacitaj(reel), (predosle or {}).get("pribehy", [])
    u = skus(chyby, "Prístup", lambda: s.ucty(token, w, stranka))
    fb, ig, vonku = [], [], None
    if u:
        f = skus(chyby, "Facebook, účet", lambda: s.volaj("GET", u["fb"], u["token"], fields="link,followers_count,talking_about_count")) or {}
        out["fb"] = {"url": f.get("link"), "sledovatelia": f.get("followers_count"), "hovoria": f.get("talking_about_count")}
        fb = z_facebooku(u, chyby)
        if u["ig"]:
            i = skus(chyby, "Instagram, účet", lambda: s.volaj("GET", u["ig"], u["token"], fields="followers_count,follows_count,media_count")) or {}
            out["ig"] = {"url": f"https://www.instagram.com/{u['ig_meno']}/", "sledovatelia": i.get("followers_count"), "sleduje": i.get("follows_count"), "prispevkov": i.get("media_count")}
            ig = z_instagramu(u, chyby)
        vonku = aktivne(u, chyby)
    out["prispevky"] = spoj(nase, fb, ig, cesty[0], reels, cesty[1])
    for p, q in zip(nase + reels, out["prispevky"]):
        if a := anketa(u, p, chyby):
            q["anketa"] = a
        if p.get("spoluautori"):
            q["spoluautori"] = p["spoluautori"]
        if p.get("cas"):  # iný plánovaný čas než bežné príspevky
            q["cas"] = p["cas"]
    out["pribehy"] = pribehy(pribeh, vonku, stare_pribehy)
    if u and tajne is not None:
        tajne[w.id] = neverejne.web(u, out, reels, vonku or {}, s.nacitaj(pribeh), dt.datetime.now(dt.timezone.utc))
        if tokeny is not None:
            tokeny[w.id] = u["token"]
    return out


def zried(rad: list[list], teraz: str) -> list[list]:
    """Prvý bod, posledná zmena každého staršieho dňa a všetky zmeny za posledné dni."""
    hranica = (dt.datetime.fromisoformat(teraz) - dt.timedelta(days=PODROBNE_DNI)).strftime("%Y-%m-%dT%H:%M:%SZ")
    return [b for i, b in enumerate(rad) if i in (0, len(rad) - 1) or b[0] >= hranica or rad[i + 1][0][:10] != b[0][:10]][-MAX_BODOV:]


def dopln_historiu(stare: dict, weby: list[dict], teraz: str) -> dict:
    """Priebeh v čase: pri príspevku bod len pri zmene, pri účtoch jeden bod za deň.

    Bod príspevku: čas, FB lajky, komentáre, zdieľania, IG lajky, komentáre, FB prehratia, IG prehratia, zdieľania, preposlania.
    Bod účtu: deň, sledovatelia FB, sledovatelia IG, koľko ľudí o stránke hovorí. Staršie body sú kratšie."""
    h = {"prispevky": dict(stare.get("prispevky") or {}), "ucty": dict(stare.get("ucty") or {})}
    for w in weby:
        for p in w["prispevky"]:
            fb, ig = p["fb"] or {}, p["ig"] or {}
            bod = [fb.get("lajky"), fb.get("komentare"), fb.get("zdielania"), ig.get("lajky"), ig.get("komentare"),
                   fb.get("prehratia"), ig.get("prehratia"), ig.get("zdielania"), ig.get("preposlania")]
            k = f"{w['id']}/{p['id']}"
            rad = h["prispevky"].get(k, [])
            if any(x is not None for x in bod) and (not rad or rad[-1][1:] != bod):
                h["prispevky"][k] = zried(rad + [[teraz, *bod]], teraz)
            if p.get("druh") == "reel" and not p["id"].startswith(("fb-", "ig-")):
                # Kým zber videá nepoznal, viedol ich ako dva cudzie príspevky.
                h["prispevky"] = {x: v for x, v in h["prispevky"].items() if x != f"{w['id']}/ig-{ig.get('id')}" and x != f"{w['id']}/fb-{fb.get('id')}"}
        ucet = [(w[k] or {}).get("sledovatelia") for k in ("fb", "ig")] + [(w["fb"] or {}).get("hovoria")]
        if any(x is not None for x in ucet):
            rad = [b for b in h["ucty"].get(w["id"], []) if b[0] != teraz[:10]]
            h["ucty"][w["id"]] = (rad + [[teraz[:10], *ucet]])[-MAX_DNI:]
    return h


def main() -> int:
    token, stranka = os.environ.get("META_TOKEN", "").strip(), os.environ.get("FB_STRANKA_ID", "").strip()
    if not token:
        print("::error::META_TOKEN nie je nastavený")
        return 1
    try:
        stare = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    except FileNotFoundError:
        stare = {}
    teraz = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    minule = {w["id"]: w for w in stare.get("weby", [])}
    tajne: dict = {}
    tokeny: dict = {}
    weby = [web(w, token, stranka if i == 0 else "", minule.get(w.id), tajne, tokeny) for i, w in enumerate(s.WEBY)]
    for w in weby:
        obrazky(w, Path(sys.argv[2]).parent)
    skryte, spravy = moderovanie.moderuj(tajne, tokeny, moderovanie.nacitaj(Path(sys.argv[1]).parent / "stare" / "moderovanie.json"))
    Path(sys.argv[2]).with_name("moderovanie.json").write_text(json.dumps(skryte), encoding="utf-8")
    for c in spravy:
        print(c)
    chyby_yt: list[str] = []
    yt = skus(chyby_yt, "YouTube", lambda: youtube.statistiky(stare.get("youtube"), dt.datetime.now(youtube.PASMO))) or stare.get("youtube")
    yt_tajne = skus(chyby_yt, "YouTube, dopozeranie", lambda: youtube.dopozeranie(youtube.prihlas())) if os.environ.get("YT_REFRESH_TOKEN") else None
    for c in chyby_yt:
        print(f"::warning::{c}")
    Path(sys.argv[2]).write_text(json.dumps({"vygenerovane": teraz, "weby": weby, "youtube": yt, "historia": dopln_historiu(stare.get("historia") or {}, weby, teraz)},
                                            ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    neverejne.uloz({"vygenerovane": teraz, "weby": tajne, "youtube": yt_tajne, "odbery": neverejne.odbery(), "navstevy": navstevy_webov.precitaj(dt.datetime.now(dt.timezone.utc))}, Path(sys.argv[2]).with_name("neverejne.cms"))
    for w in weby:
        for c in tajne.get(w["id"], {}).get("chyby", []):
            print(f"::warning::{w['nazov']}, neverejné: {c}")
        von = [p for p in w["prispevky"] if p["fb"] or p["ig"]]
        precitane = [k for p in tajne.get(w["id"], {}).get("komentare", {}).values() for k in p.values()]
        print(f"{w['nazov']}: komentáre prečítané pri {len(precitane)} zverejneniach, spolu {sum(map(len, precitane))}")
        print(f"{w['nazov']}: {len(von)} zverejnených, z toho videí {sum(p['druh'] == 'reel' for p in von)}, príbehov {sum(bool(p['fb'] or p['ig']) for p in w['pribehy'])}, sledovatelia FB {(w['fb'] or {}).get('sledovatelia')}, IG {(w['ig'] or {}).get('sledovatelia')}")
        for c in w["chyby"]:
            print(f"::warning::{w['nazov']}: {c}")
    return 1 if all(not w["fb"] for w in weby) else 0


if __name__ == "__main__":
    sys.exit(main())
