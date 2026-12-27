"""Spoločné pomôcky pre zbery: hranice mestských častí, register adries MV SR, chyby v Actions.

Register adries (Ministerstvo vnútra SR, data.slovensko.sk) – GeoJSON pre každú mestskú časť,
aktualizovaný denne: ulica, súpisné a orientačné číslo, súradnice. Slúži na geokódovanie
(pamiatky, spádové obvody škôl).
"""

from __future__ import annotations

import json
import os
import re
import sys
import time
import unicodedata
from datetime import datetime, timezone
from pathlib import Path
from typing import Callable

import requests
from shapely.geometry import Point, shape
from shapely.prepared import prep

KOREN = Path(__file__).resolve().parent.parent
DATA = KOREN / "data"
VEREJNE = KOREN / "public" / "data"
UA = "mestovcislach.sk (github.com/karolgajdosik/mestovcislach)"

s = requests.Session()
s.headers["User-Agent"] = UA
# Opakovanie pri prerušenom spojení a dočasných chybách servera (štátne servery občas zhodia spojenie)
from requests.adapters import HTTPAdapter  # noqa: E402
from urllib3.util.retry import Retry  # noqa: E402

_opakovanie = HTTPAdapter(max_retries=Retry(total=4, connect=4, read=4, backoff_factor=5, status_forcelist=(502, 503, 504),
                                            allowed_methods=frozenset({"GET", "HEAD"}), raise_on_status=False))
s.mount("https://", _opakovanie)
s.mount("http://", _opakovanie)

# LAU2 kódy mestských častí v registri adries (data.slovensko.sk, „Adresy v obci Bratislava-…“)
LAU_ADRESY = {
    "Staré Mesto": "SK0101528595", "Podunajské Biskupice": "SK0102529311", "Ružinov": "SK0102529320",
    "Vrakuňa": "SK0102529338", "Nové Mesto": "SK0103529346", "Rača": "SK0103529354", "Vajnory": "SK0103529362",
    "Devínska Nová Ves": "SK0104529371", "Dúbravka": "SK0104529389", "Karlova Ves": "SK0104529397",
    "Devín": "SK0104529401", "Lamač": "SK0104529419", "Záhorská Bystrica": "SK0104529427",
    "Čunovo": "SK0105529435", "Jarovce": "SK0105529443", "Petržalka": "SK0105529460", "Rusovce": "SK0105529494",
}
URL_ADRESY = "https://rageo.minv.sk/opendata/dataset/address_by_lau2_{}.geojson"


def bez_diakritiky(t: str) -> str:
    return "".join(c for c in unicodedata.normalize("NFD", t or "") if unicodedata.category(c) != "Mn")


def norm_ulica(t: str) -> str:
    t = bez_diakritiky(t).lower()
    t = re.sub(r"\bnam(\.|estie)\s*", "namestie ", t)
    t = re.sub(r"\bul\.?\s*$|\bulica\b", "", t)
    return re.sub(r"[^a-z0-9]+", " ", t).strip()


def norm_mc(t: str) -> str | None:
    """„Bratislava 1-Staré Mesto“, „Bratislava - mestská časť Petržalka“, „Bratislava-Ružinov“ → názov MČ."""
    t = (t or "").strip()
    for mc in LAU_ADRESY:
        if t.endswith(mc) or bez_diakritiky(t).lower().endswith(bez_diakritiky(mc).lower()):
            return mc
    skratky = {"P.Biskupice": "Podunajské Biskupice", "Dev.Nová Ves": "Devínska Nová Ves", "Záhor.Bystrica": "Záhorská Bystrica",
               "Záh. Bystrica": "Záhorská Bystrica", "Pod. Biskupice": "Podunajské Biskupice"}
    for k, v in skratky.items():
        if t.endswith(k):
            return v
    return None


def hranice():
    """[(kod_obce, nazov, shapely geometria)] 17 mestských častí."""
    gj = json.loads((DATA / "hranice-bratislava.geojson").read_text(encoding="utf-8"))
    # v hraniciach je preklep „Podunajské Biskupce“
    return [(f["properties"]["kod_obce"], f["properties"]["nazov"].replace("Biskupce", "Biskupice"), shape(f["geometry"])) for f in gj["features"]]


def mc_podla_polohy() -> Callable[[float, float], str | None]:
    casti = [(nazov, prep(g)) for _, nazov, g in hranice()]

    def najdi(lon: float, lat: float) -> str | None:
        p = Point(lon, lat)
        for nazov, g in casti:
            if g.contains(p):
                return nazov
        return None
    return najdi


CACHE_ADRESY = Path(__file__).resolve().parent.parent / ".cache" / "adresy"  # medzi behmi drží actions/cache, do repa nejde


def adresy_mv() -> list[dict]:
    """Všetky adresné body Bratislavy z registra adries: {mc, ulica, sup, ori, lon, lat}.
    Pri výpadku servera MV SR sa použije posledná úspešne stiahnutá kópia z cache (s upozornením)."""
    try:
        vysledok = _adresy_mv_stiahni()
    except Exception as e:  # noqa: BLE001
        subor = CACHE_ADRESY / "adresy.json"
        if not subor.exists():
            raise
        vysledok = json.loads(subor.read_text(encoding="utf-8"))
        print(f"::warning title=Register adries MV SR::server nedostupný ({type(e).__name__}) – použitá kópia z {datetime.fromtimestamp(subor.stat().st_mtime, timezone.utc):%d. %m. %Y}")
        return vysledok
    try:
        CACHE_ADRESY.mkdir(parents=True, exist_ok=True)
        (CACHE_ADRESY / "adresy.json").write_text(json.dumps(vysledok, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    except OSError:
        pass
    return vysledok


def _adresy_mv_stiahni() -> list[dict]:
    vysledok = []
    for mc, lau in LAU_ADRESY.items():
        # rageo.minv.sk občas vráti 502/503 – skúsiť znova (30 s, 60 s, 120 s), až potom zlyhať
        # (radšej zlyhať než pokračovať bez celej mestskej časti; predchádzajúce dáta ostanú)
        for pokus in range(4):
            try:
                r = s.get(URL_ADRESY.format(lau), timeout=300)
                if r.status_code < 500:
                    break
            except requests.RequestException:
                if pokus == 3:
                    raise
            if pokus < 3:
                time.sleep(30 * 2 ** pokus)
        r.raise_for_status()
        for f in r.json()["features"]:
            p, g = f["properties"], f.get("geometry")
            if not g or g.get("type") != "Point":
                continue
            lon, lat = g["coordinates"][:2]
            vysledok.append({"mc": mc, "ulica": (p.get("streetname") or "").strip(), "sup": str(p.get("propertyregistrationnumber") or "").strip(),
                             "ori": str(p.get("orientationnumber") or "").strip(), "lon": lon, "lat": lat})
    if len(vysledok) < 50000:
        raise RuntimeError(f"Register adries: podozrivo málo bodov ({len(vysledok)})")
    return vysledok


def over_server(url: str) -> None:
    """Rýchle overenie, že server vôbec odpovedá (2 pokusy po 30 s); inak ConnectionError. Pri výpadku úradu tak zber
    skončí do minúty – opakovania v „s“ by pri každej tabuľke čakali vyše 6 minút a beh by narazil na časový limit."""
    for pokus in range(2):
        try:
            requests.get(url, headers={"User-Agent": UA}, timeout=30, stream=True).close()
            return
        except requests.RequestException as e:
            if pokus:
                raise ConnectionError(f"server neodpovedá: {url} ({type(e).__name__})") from e
            time.sleep(5)


def spusti(main: Callable[[], int], nazov: str) -> None:
    try:
        sys.exit(main())
    except Exception as e:  # noqa: BLE001
        print(f"CHYBA: {e}", file=sys.stderr)
        if os.environ.get("GITHUB_ACTIONS"):
            sprava = str(e).replace("%", "%25").replace("\r", "").replace("\n", "%0A")
            print(f"::error title={nazov}::{type(e).__name__}: {sprava}")
        sys.exit(1)


def zapis_ak_zmena(cesta: Path, data: dict, kompaktne: bool = False, ignoruj=("aktualizovane",)) -> bool:
    """Zapíše JSON len pri zmene obsahu (okrem poľa aktualizovane). Vráti True, ak zapísal."""
    stare = json.loads(cesta.read_text(encoding="utf-8")) if cesta.exists() else {}
    nove = json.loads(json.dumps(data, ensure_ascii=False))
    if {k: v for k, v in stare.items() if k not in ignoruj} == {k: v for k, v in nove.items() if k not in ignoruj}:
        return False
    cesta.parent.mkdir(parents=True, exist_ok=True)
    text = json.dumps(data, ensure_ascii=False, separators=(",", ":")) if kompaktne else json.dumps(data, ensure_ascii=False, indent=1)
    cesta.write_text(text + "\n", encoding="utf-8")
    return True


def geokoder() -> Callable[[str | None, str, str], tuple[float, float, str] | None]:
    """Geokódovanie podľa registra adries: (mestská časť alebo None, ulica, číslo) → (lat, lon, presnosť).
    Presnosť „adresa“ = nájdené číslo domu, „ulica“ = stred ulice (priemer adresných bodov)."""
    adresy = adresy_mv()
    presne: dict[tuple, tuple] = {}
    ulice: dict[tuple, list] = {}
    for a in adresy:
        u = norm_ulica(a["ulica"])
        if not u:
            continue
        for mc in (a["mc"], None):
            if a["ori"]:
                presne.setdefault((mc, u, a["ori"].lower()), (a["lat"], a["lon"]))
            if a["sup"]:
                presne.setdefault((mc, u, a["sup"]), (a["lat"], a["lon"]))
            ulice.setdefault((mc, u), []).append((a["lat"], a["lon"]))
    stredy = {k: (sum(x for x, _ in v) / len(v), sum(y for _, y in v) / len(v)) for k, v in ulice.items()}

    def najdi(mc: str | None, ulica: str, cislo: str = "") -> tuple[float, float, str] | None:
        mc = norm_mc(mc or "") if mc else None
        u = norm_ulica(re.sub(r"\s*\d.*$", "", ulica or "") if not cislo else ulica or "")
        if not cislo:
            m = re.search(r"(\d+[a-zA-Z]?)\s*(?:/\s*(\d+[a-zA-Z]?))?\s*$", ulica or "")
            if m:
                cislo = m.group(2) or m.group(1)
        c = (cislo or "").strip().lower().split("/")[-1]
        for k in ((mc, u, c), (None, u, c)):
            if c and k in presne:
                return (*presne[k], "adresa")
        for k in ((mc, u), (None, u)):
            if k in stredy:
                return (*stredy[k], "ulica")
        return None
    return najdi


def url_vrstvy(item: str) -> str:
    """URL prvej vrstvy/tabuľky datasetu data.bratislava.sk – z inventára, inak z metadát položky ArcGIS."""
    import json as _json
    cesta = DATA / "katalog-bratislava.json"
    if cesta.exists():
        for p in _json.loads(cesta.read_text(encoding="utf-8"))["datasety"]:
            if p["id"] == item and p.get("sluzba") and p.get("vrstvy"):
                return f"{p['sluzba']}/{p['vrstvy'][0]['id']}"
    url = s.get(f"https://www.arcgis.com/sharing/rest/content/items/{item}", params={"f": "json"}, timeout=60).json()["url"].rstrip("/")
    return url if url[-1].isdigit() else url + "/0"
