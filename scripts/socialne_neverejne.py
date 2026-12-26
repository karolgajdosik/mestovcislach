"""Čísla, ktoré vidí len majiteľ účtu (dosah, zobrazenia, uloženia, čas sledovania, príbehy), a komentáre pod našimi príspevkami.

Vetva siete-data je verejná, preto sa sem ukladajú zašifrované (socialne/siete-data.pem). Rozšifruje ich len zber
Riadiaceho centra. Do logu sa nevypisujú hodnoty, mená ani texty komentárov, len názov toho, čo sa nepodarilo prečítať.
"""
from __future__ import annotations

import datetime as dt
import json
import os
import subprocess
from pathlib import Path

import socialne as s

CERTIFIKAT = s.KOREN / "socialne" / "siete-data.pem"
NAJVIAC = 25  # najnovších príspevkov na web; staršie sa už takmer nemenia a zber si ich čísla pamätá
MAX_STRAN = 10
FB_PRISPEVOK = {"post_media_view": "zobrazenia", "post_clicks": "kliknutia"}
FB_VIDEO = {"post_video_avg_time_watched": "priemer_ms", "post_video_view_time": "celkom_ms", "fb_reels_replay_count": "opakovane", "post_video_followers": "novi", "post_video_retention_graph": "krivka"}
FB_PRIBEH = {"story_media_view": "zobrazenia", "story_total_media_view_unique": "dosah", "pages_fb_story_replies": "odpovede", "pages_fb_story_shares": "zdielania", "story_interaction": "interakcie"}
FB_STRANKA = {"page_media_view": "zobrazenia", "page_views_total": "navstevy", "page_post_engagements": "interakcie"}
IG_SPOLU = {"reach": "dosah", "views": "zobrazenia", "saved": "ulozenia", "total_interactions": "interakcie"}
IG_FEED = {**IG_SPOLU, "profile_visits": "navstevy", "follows": "novi"}
IG_REEL = {**IG_SPOLU, "ig_reels_avg_watch_time": "priemer_ms", "ig_reels_video_view_total_time": "celkom_ms", "reels_skip_rate": "preskocili"}
IG_PRIBEH = {"reach": "dosah", "views": "zobrazenia", "replies": "odpovede", "shares": "zdielania", "profile_visits": "navstevy", "total_interactions": "interakcie"}
IG_UCET = {"reach": "dosah", "views": "zobrazenia", "accounts_engaged": "zapojeni", "total_interactions": "interakcie", "profile_views": "navstevy", "profile_links_taps": "kliknutia"}


def hodnoty(data: dict, nazvy: dict) -> dict:
    """Čísla za celý čas. Denné rady (majú end_time) sem nepatria; čo Meta nevrátila, chýba, nie je nula."""
    von = {}
    for m in data.get("data", []):
        v = m.get("total_value") or next((x for x in m.get("values", []) if "end_time" not in x), None)
        if m.get("name") in nazvy and v and v.get("value") is not None:
            von[nazvy[m["name"]]] = v["value"]
    return von


def precitaj(u: dict, cesta: str, nazvy: dict, chyby: list[str], co: str, **navyse) -> dict:
    try:
        return hodnoty(s.volaj("GET", cesta, u["token"], metric=",".join(nazvy), **navyse), nazvy)
    except s.Chyba as e:
        if "Not enough viewers" in str(e):
            return {"malo": True}
        chyby.append(f"{co}: {e}")
        return {}


def pribeh(u: dict, siet: str, idcka: list[str], chyby: list[str]) -> dict:
    """Príbeh má viac obrázkov; počíta sa ten, ktorý videlo najviac ľudí, aby sa nikto nerátal dvakrát."""
    nazvy = FB_PRIBEH if siet == "fb" else IG_PRIBEH
    casti = [precitaj(u, f"{i}/insights", nazvy, chyby, f"{siet} príbehy") for i in idcka]
    cisla = [c for c in casti if c and "malo" not in c]
    if not cisla:
        return {"malo": True} if any(casti) else {}
    von = {k: max(c[k] for c in cisla if k in c) for k in {k for c in cisla for k in c}}
    # Facebook čísla príbehov dopĺňa neskôr a dovtedy vracia nuly (aj pri nenulových reakciách), preto sú pri nulovom počte zobrazení neznáme.
    return von if siet == "ig" or von.get("zobrazenia") else {k: v for k, v in von.items() if v}


def pozvanky(u: dict, ig: str, mena: list[str], chyby: list[str]) -> dict:
    """Stav pozvánok za spoluautora: {profil: stav od Mety}. Keď ho Meta nedá, stav je None, nie „neprijaté“."""
    try:
        data = s.volaj("GET", f"{ig}/collaborators", u["token"], fields="username,invite_status").get("data", [])
    except s.Chyba as e:
        chyby.append(f"ig pozvánky: {e}")
        return {}
    stavy = {str(x.get("username", "")).lower(): x.get("invite_status") for x in data}
    return {m: stavy.get(m.lower()) for m in mena}


def komentar(x: dict, siet: str, nas: bool, kto: str | None, rodic: str | None) -> dict:
    von = {"id": str(x["id"]), "siet": siet, "text": x.get("message" if siet == "fb" else "text") or "", "kto": kto, "nas": nas,
           "kedy": s_casom(x.get("created_time") or x.get("timestamp")), "rodic": rodic, "lajky": x.get("like_count"), "skryty": bool(x.get("is_hidden") or x.get("hidden"))}
    if x.get("permalink_url"):
        von["url"] = x["permalink_url"]
    if x.get("attachment"):
        von["priloha"] = True
    return von


def s_casom(t: str | None) -> str | None:
    return dt.datetime.strptime(t, "%Y-%m-%dT%H:%M:%S%z").astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ") if t else None


def strany(cesta: str, token: str, **data) -> list[dict]:
    """Všetky strany výpisu; keď ich je priveľa, radšej chyba než neúplný zoznam."""
    von, dalej = [], {}
    for _ in range(MAX_STRAN):
        d = s.volaj("GET", cesta, token, **data, **dalej)
        von += d.get("data", [])
        strana = d.get("paging") or {}
        po = (strana.get("cursors") or {}).get("after")
        if not strana.get("next") or not po:
            return von
        dalej = {"after": po}
    raise s.Chyba(f"komentárov je viac než {len(von)}")


def fb_komentare(u: dict, idcko: str) -> list[dict]:
    r = strany(f"{idcko}/comments", u["token"], filter="stream", order="chronological", limit="100",
               fields="id,message,created_time,from{id,name},parent{id},like_count,is_hidden,permalink_url,attachment{type}")
    return [komentar(x, "fb", (x.get("from") or {}).get("id") == u["fb"], (x.get("from") or {}).get("name"), (x.get("parent") or {}).get("id")) for x in r]


def ig_komentare(u: dict, idcko: str) -> list[dict]:
    polia = "id,text,timestamp,username,like_count,hidden"
    von = []
    for x in strany(f"{idcko}/comments", u["token"], limit="50", fields=f"{polia},replies.limit(50){{{polia}}}"):
        for y, rodic in [(x, None)] + [(y, str(x["id"])) for y in (x.get("replies") or {}).get("data", [])]:
            von.append(komentar(y, "ig", bool(y.get("username")) and y["username"] == u.get("ig_meno"), y.get("username"), rodic))
    return von


def komentare(u: dict, von: dict, chyby: list[str]) -> dict:
    """{príspevok: {sieť: [komentáre]}}. Prázdny zoznam = nikto nekomentoval, chýbajúca sieť = nepodarilo sa prečítať.

    Číta sa len tam, kde podľa verejného počtu nejaké sú, a vždy najnovší príspevok, aby sa chýbajúce povolenie ukázalo hneď."""
    cele = {}
    for siet, citaj in (("fb", fb_komentare), ("ig", ig_komentare)):
        maju = sorted((p for p in von["prispevky"] if p[siet]), key=lambda p: p[siet].get("kedy") or "", reverse=True)
        for i, p in enumerate(maju):
            if i and p[siet].get("komentare") == 0:
                cele.setdefault(p["id"], {})[siet] = []
                continue
            try:
                cele.setdefault(p["id"], {})[siet] = citaj(u, p[siet]["id"])
            except s.Chyba as e:
                chyby.append(f"{siet} komentáre: {e}")
    return cele


def stranka(u: dict, teraz: dt.datetime, chyby: list[str]) -> dict:
    """Súčty za posledných 7 dní; Facebook ich dáva po dňoch, Instagram rovno spolu."""
    obdobie = {"since": str(int((teraz - dt.timedelta(days=7)).timestamp())), "until": str(int(teraz.timestamp())), "period": "day"}
    von = {"fb": {}, "ig": {}}
    try:
        for m in s.volaj("GET", f"{u['fb']}/insights", u["token"], metric=",".join(FB_STRANKA), **obdobie).get("data", []):
            dni = [x["value"] for x in m.get("values", []) if isinstance(x.get("value"), int)]
            if dni and m.get("name") in FB_STRANKA:
                von["fb"][FB_STRANKA[m["name"]]] = sum(dni)
    except s.Chyba as e:
        chyby.append(f"fb účet: {e}")
    if u["ig"]:
        von["ig"] = precitaj(u, f"{u['ig']}/insights", IG_UCET, chyby, "ig účet", metric_type="total_value", **obdobie)
    return von


def web(u: dict, von: dict, reels: list[dict], vonku: dict, pribehy: list[dict], teraz: dt.datetime) -> dict:
    """Neverejné čísla jedného webu; kľúče príspevkov sú rovnaké ako vo verejnom siete.json."""
    chyby: list[str] = []
    videa = {f"reel-{r['id']}": r["fb"] for r in reels if r["fb"] and r["fb"] != s.PREBIEHA}
    posty = sorted((p for p in von["prispevky"] if (p["fb"] or p["ig"]) and p["druh"] != "fotka"), key=lambda p: p["datum"] or "", reverse=True)[:NAJVIAC]
    cisla = {}
    for p in posty:
        q = {"fb": {}, "ig": {}}
        if p["fb"]:
            if "_" in p["fb"]["id"]:
                q["fb"] = precitaj(u, f"{p['fb']['id']}/insights", FB_PRISPEVOK, chyby, "fb príspevky")
            if p["id"] in videa:
                q["fb"].update(precitaj(u, f"{videa[p['id']]}/video_insights", FB_VIDEO, chyby, "fb videá"))
        if p["ig"]:
            q["ig"] = precitaj(u, f"{p['ig']['id']}/insights", IG_REEL if p["druh"] == "reel" else IG_FEED, chyby, "ig príspevky")
            if p.get("spoluautori") and (x := pozvanky(u, p["ig"]["id"], p["spoluautori"], chyby)):
                q["ig"]["pozvanky"] = x
        cisla[p["id"]] = q
    for p in pribehy:
        zive = {k: [str(i) for i in p[k] if str(i) in vonku.get(k, {})] for k in ("fb", "ig") if isinstance(p[k], list)}
        if any(zive.values()):
            cisla[f"pribeh-{p['id']}"] = {k: pribeh(u, k, i, chyby) for k, i in zive.items() if i}
    return {"prispevky": cisla, "komentare": komentare(u, von, chyby), "ucet": stranka(u, teraz, chyby), "chyby": sorted(set(chyby))}


def odbery() -> int | None:
    """Súčet odberov e-mailom v Brevo, len počet; kto odoberá, sa nečíta. Bez kľúča alebo pri výpadku None, nie nula."""
    kluc = os.environ.get("BREVO_API_KEY", "").strip()
    if not kluc:
        return None
    import requests
    spolu, od = 0, 0
    try:
        while True:
            r = requests.get("https://api.brevo.com/v3/contacts/lists", headers={"api-key": kluc, "accept": "application/json"}, params={"limit": 50, "offset": od}, timeout=30)
            r.raise_for_status()
            d = r.json()
            zoznamy = d.get("lists") or []
            spolu += sum(z.get("uniqueSubscribers", z.get("totalSubscribers", 0)) for z in zoznamy if z["name"].startswith("Upozornenia – "))
            od += len(zoznamy)
            if not zoznamy or od >= d.get("count", 0):
                return spolu
    except (requests.RequestException, ValueError, KeyError) as e:
        print(f"::warning::Počet odberov sa nepodarilo prečítať: {type(e).__name__}")
        return None


def uloz(data: dict, ciel: Path) -> None:
    r = subprocess.run(["openssl", "cms", "-encrypt", "-binary", "-aes256", "-outform", "DER", str(CERTIFIKAT)],
                       input=json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode(), capture_output=True, check=True)
    ciel.write_bytes(r.stdout)
