"""Čerstvé návštevy našich webov pre Riadiace centrum: dnešok a dva dni dozadu, po hodinách, z Cloudflare Web Analytics.

Beží spolu s číslami zo sietí (workflow socialne-statistiky.yml, vo verejnom repozitári nemíňa platené minúty), preto sa dá obnoviť
pri každom ťuknutí na Synchronizovať. Počty sú neverejné: idú len do zašifrovaného neverejne.cms a do logu sa nevypisujú.
Tvar dňa je rovnaký ako v .github/panel/web.py (mobilne-appky, navstevy_zo_sieti), ktorý raz za pár hodín dodá celý týždeň.
Prostredie: CF_API_TOKEN (Account Analytics: Read), CF_ACCOUNT_ID
"""
from __future__ import annotations

import datetime as dt
import os
from concurrent.futures import ThreadPoolExecutor

import requests

WEBY = {"doplatky": "doplatkyliekov.sk", "mesto": "mestovcislach.sk", "fakticka": "faktickapoznamka.sk", "vsetko": "vsetko24.sk"}
DNI = 2
LIMIT = 5000
SIETE = [("facebook", ("facebook", "fb.com", "fb.me")), ("instagram", ("instagram",)),
         ("ine", ("tiktok", "t.co", "twitter", "x.com", "linkedin", "lnkd.in", "reddit", "youtube", "threads"))]
DOTAZ = """query($a: String!, $f: AccountRumPageloadEventsAdaptiveGroupsFilter_InputObject!) { viewer { accounts(filter: {accountTag: $a}) {
  d: rumPageloadEventsAdaptiveGroups(limit: 5000, filter: $f) { count avg { sampleInterval } sum { visits }
    dimensions { datetimeHour refererHost userAgentBrowser countryName } } } } }"""


def siet(ref: str | None, prehliadac: str | None = "") -> str | None:
    host, app = (ref or "").lower(), (prehliadac or "").lower()
    for sid, vzory in SIETE:
        if any((host == v or host.endswith("." + v)) if "." in v else (v in host or v in app) for v in vzory):
            return sid
    return None


def den(datum: str, riadky: list[dict]) -> dict:
    z = {"den": datum, "navstevy": 0, "zobrazenia": 0, "vzorka": 0, "siete": {}, "siete_hodiny": {}, "hodiny": {}, "zdroje": {},
         "krajiny": {}, "priamo_krajiny": {}, "sk": 0, "sk_zobrazenia": 0, "hodiny_sk": {}}

    def pridaj(kam: dict, k: str, n: int) -> None:
        kam[k] = kam.get(k, 0) + n
    for r in riadky:
        x, n, zobr = r["dimensions"], int(r["sum"]["visits"] or 0), int(r["count"] or 0)
        slovensko, h, kr = x["countryName"] == "SK", x["datetimeHour"][11:13], x["countryName"] or "?"
        z["navstevy"] += n
        z["zobrazenia"] += zobr
        z["vzorka"] = max(z["vzorka"], round((r.get("avg") or {}).get("sampleInterval") or 0, 1))
        if slovensko:
            z["sk_zobrazenia"] += zobr
        if not n:
            continue
        if slovensko:
            z["sk"] += n
            pridaj(z["hodiny_sk"], h, n)
        ref = x["refererHost"] or "priamo"
        pridaj(z["hodiny"], h, n)
        pridaj(z["zdroje"], ref, n)
        pridaj(z["krajiny"], kr, n)
        if ref == "priamo":
            pridaj(z["priamo_krajiny"], kr, n)
        if s := siet(x["refererHost"], x["userAgentBrowser"]):
            pridaj(z["siete"], s, n)
            pridaj(z["siete_hodiny"].setdefault(s, {}), h, n)
    return z


def nacitaj(token: str, ucet: str, host: str, datum: str) -> dict:
    r = requests.post("https://api.cloudflare.com/client/v4/graphql", timeout=40, headers={"Authorization": f"Bearer {token}"}, json={
        "query": DOTAZ, "variables": {"a": ucet, "f": {"date_geq": datum, "date_leq": datum, "requestHost_in": [host, f"www.{host}"], "bot": 0}}})
    r.raise_for_status()
    d = r.json()
    if d.get("errors"):
        raise ValueError("Cloudflare odmietol dotaz")
    riadky = d["data"]["viewer"]["accounts"][0]["d"]
    if len(riadky) >= LIMIT:
        raise ValueError("neúplný výpis")  # radšej staršie čísla ako polovičné
    return den(datum, riadky)


def precitaj(teraz: dt.datetime) -> dict | None:
    """{vygenerovane, weby: {web: [dni]}}, alebo None, keď sa nepodarilo prečítať všetko. Výpadok nezastaví čísla zo sietí."""
    token, ucet = os.environ.get("CF_API_TOKEN", "").strip(), os.environ.get("CF_ACCOUNT_ID", "").strip()
    if not token or not ucet:
        print("Návštevy webov: chýba kľúč, vynechané")
        return None
    dni = [(teraz.date() - dt.timedelta(days=i)).isoformat() for i in range(DNI, -1, -1)]
    try:
        with ThreadPoolExecutor(4) as ex:
            v = {w: [ex.submit(nacitaj, token, ucet, host, d) for d in dni] for w, host in WEBY.items()}
            weby = {w: [f.result() for f in r] for w, r in v.items()}
    except (requests.RequestException, ValueError, KeyError, IndexError, TypeError) as e:
        print(f"::warning::Návštevy webov sa nepodarilo prečítať: {type(e).__name__}")
        return None
    print("Návštevy webov: prečítané")
    return {"vygenerovane": teraz.strftime("%Y-%m-%dT%H:%M:%SZ"), "weby": weby}
