"""Príspevky na Facebooku a Instagrame s číslami pre Riadiace centrum (popis: socialne/README.md).

python scripts/socialne_statistiky.py <predošlý.json> <výstup.json>
Prostredie: META_TOKEN, FB_STRANKA_ID (nepovinné)

Výstup je na verejnej vetve siete-data, preto obsahuje len to, čo vidí každý návštevník stránky: texty našich
príspevkov a počty. Mená ľudí ani texty komentárov sa nečítajú. Číslo, ktoré Meta nedala, je null, nikdy nie 0.
"""
from __future__ import annotations

import datetime as dt
import json
import os
import sys
from pathlib import Path

import socialne as s

REAKCIE = ("LIKE", "LOVE", "CARE", "HAHA", "WOW", "SAD", "ANGRY")
MAX_BODOV = 300  # zmien na príspevok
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
    zaklad = skus(chyby, "Facebook, príspevky", lambda: nacitaj("id,message,created_time,permalink_url"))
    if not zaklad:
        return []
    druhy = ",".join(f"reactions.type({r}).limit(0).summary(total_count).as(r_{r.lower()})" for r in REAKCIE)
    lajky = podla_id("lajky", f"reactions.limit(0).summary(total_count),{druhy}")
    komentare = podla_id("komentáre", "comments.limit(0).summary(total_count)")
    zdielania = podla_id("zdieľania", "shares")
    von = []
    for p in zaklad:
        i = p["id"]
        r = (lajky or {}).get(i, {})
        von.append({"id": i, "url": p.get("permalink_url"), "kedy": cas(p.get("created_time")), "text": p.get("message") or "",
                    "lajky": pocet(r.get("reactions")), "komentare": pocet((komentare or {}).get(i, {}).get("comments")),
                    # Meta pole shares pri nule vynecháva
                    "zdielania": (zdielania[i].get("shares") or {}).get("count", 0) if zdielania and i in zdielania else None,
                    "druhy": {k.lower(): n for k in REAKCIE if (n := pocet(r.get(f"r_{k.lower()}")))}})
    return von


def z_instagramu(u: dict, chyby: list[str]) -> list[dict]:
    data = skus(chyby, "Instagram, príspevky", lambda: s.volaj(
        "GET", f"{u['ig']}/media", u["token"], fields="id,caption,permalink,timestamp,like_count,comments_count", limit="50").get("data", [])) or []
    return [{"id": p["id"], "url": p.get("permalink"), "kedy": cas(p.get("timestamp")), "text": p.get("caption") or "",
             "lajky": p.get("like_count"), "komentare": p.get("comments_count")} for p in data]


def spoj(nase: list[dict], fb: list[dict], ig: list[dict], cesta: str) -> list[dict]:
    """Náš príspevok spojí s oboma sieťami podľa ID; čo pridal človek ručne, ostane samostatne."""
    siete = {"fb": {p["id"]: p for p in fb}, "ig": {p["id"]: p for p in ig}}
    von = []
    for p in nase:
        q = {"id": p["id"], "text": p["text"], "datum": p["datum"], "schvalene": p["schvalene"] is True, "obrazky": [f"{cesta}/{p['id']}/{i + 1}.jpg" for i in range(len(p["popisy"]))]}
        for k in siete:
            # Zverejnené podľa robota, ale Meta ho nevrátila: ostane viditeľné ako „zverejnené bez čísel“.
            q[k] = siete[k].pop(p[k], {"id": p[k]} if p[k] and p[k] != s.PREBIEHA else None)
        von.append(q)
    for k, zvysok in siete.items():
        von += [{"id": f"{k}-{p['id']}", "text": p["text"], "datum": (p["kedy"] or "")[:10] or None, "schvalene": True, "obrazky": [], "fb": None, "ig": None, k: p} for p in zvysok.values()]
    for q in von:
        for k in siete:
            if q[k]:
                q[k].pop("text", None)
    return von


def pribehy(w: s.Web) -> list[dict]:
    """Naše príbehy podľa súborov, bez volania Mety: na sieťach sú len 24 hodín, tu ostane, čo vyšlo a čo je naplánované."""
    return [{"id": f"pribeh-{p['id']}", "datum": p["datum"], "schvalene": p["schvalene"] is True,
             "obrazky": [f"{w.priecinok.relative_to(s.KOREN).as_posix()}/{p['id']}/{i + 1}.jpg" for i in range(p["obrazkov"])],
             **{k: bool(p[k]) and p[k] != s.PREBIEHA for k in ("fb", "ig")}} for p in s.nacitaj(w)]


def web(w: s.Web, token: str, stranka: str) -> dict:
    chyby: list[str] = []
    out = {"id": w.id, "nazov": w.nazov, "fb": None, "ig": None, "prispevky": [], "chyby": chyby}
    cesta = w.priecinok.relative_to(s.KOREN).as_posix()
    u = skus(chyby, "Prístup", lambda: s.ucty(token, w, stranka))
    if u is None:
        out["prispevky"] = spoj(s.nacitaj(w), [], [], cesta)
        return out
    f = skus(chyby, "Facebook, účet", lambda: s.volaj("GET", u["fb"], u["token"], fields="link,followers_count")) or {}
    out["fb"] = {"url": f.get("link"), "sledovatelia": f.get("followers_count")}
    ig = []
    if u["ig"]:
        i = skus(chyby, "Instagram, účet", lambda: s.volaj("GET", u["ig"], u["token"], fields="followers_count,media_count")) or {}
        out["ig"] = {"url": f"https://www.instagram.com/{u['ig_meno']}/", "sledovatelia": i.get("followers_count")}
        ig = z_instagramu(u, chyby)
    out["prispevky"] = spoj(s.nacitaj(w), z_facebooku(u, chyby), ig, cesta)
    return out


def dopln_historiu(stare: dict, weby: list[dict], teraz: str) -> dict:
    """Priebeh v čase: pri príspevku bod len pri zmene, pri účtoch jeden bod za deň."""
    h = {"prispevky": dict(stare.get("prispevky") or {}), "ucty": dict(stare.get("ucty") or {})}
    for w in weby:
        for p in w["prispevky"]:
            fb, ig = p["fb"] or {}, p["ig"] or {}
            bod = [fb.get("lajky"), fb.get("komentare"), fb.get("zdielania"), ig.get("lajky"), ig.get("komentare")]
            k = f"{w['id']}/{p['id']}"
            rad = h["prispevky"].get(k, [])
            if any(x is not None for x in bod) and (not rad or rad[-1][1:] != bod):
                h["prispevky"][k] = (rad + [[teraz, *bod]])[-MAX_BODOV:]
        ucet = [(w[k] or {}).get("sledovatelia") for k in ("fb", "ig")]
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
    weby = [web(w, token, stranka if i == 0 else "") for i, w in enumerate(s.WEBY)]
    for w, p in zip(weby, s.PRIBEHY):
        w["pribehy"] = pribehy(p)
    Path(sys.argv[2]).write_text(json.dumps({"vygenerovane": teraz, "weby": weby, "historia": dopln_historiu(stare.get("historia") or {}, weby, teraz)},
                                            ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    for w in weby:
        von = [p for p in w["prispevky"] if p["fb"] or p["ig"]]
        print(f"{w['nazov']}: {len(von)} zverejnených, sledovatelia FB {(w['fb'] or {}).get('sledovatelia')}, IG {(w['ig'] or {}).get('sledovatelia')}")
        for c in w["chyby"]:
            print(f"::warning::{w['nazov']}: {c}")
    return 1 if all(not w["fb"] for w in weby) else 0


if __name__ == "__main__":
    sys.exit(main())
