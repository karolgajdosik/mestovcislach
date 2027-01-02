"""Poľnohospodárska pôda a plodiny v obciach – LPIS Pôdohospodárskej platobnej agentúry → data/obce/poda.json.

Dva ročné súbory z data.slovensko.sk (licencia CC BY 4.0, vychádzajú koncom novembra):
  - „LPIS diely pôdnych blokov RRRR shp“ – všetka evidovaná poľnohospodárska pôda podľa kultúry (orná pôda, lúky, vinice, sady),
  - „Hranice užívania RRRR shp“ – plochy, na ktoré poľnohospodári žiadali podpory, s pestovanou plodinou.

Kód obce v súboroch nie je a „lokalita“ nie je obec (je ich len asi 550). Plochy sa preto priraďujú podľa hraníc obcí
(OpenStreetMap); pole na hranici sa rozdelí pomerom plôch. Výmera je tá, ktorú uvádza PPA, nie vypočítaná z mapy.

GDPR: „Hranice užívania“ obsahujú mená užívateľov (aj fyzických osôb). Stĺpce SUBJEKT_NA a ICO sa vôbec nenačítajú
a nikam sa nezapisujú; výstupom sú len súčty hektárov za obec.
"""

from __future__ import annotations

import json
import re
import tempfile
import zipfile
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

from spolocne import DATA, s, spusti, zapis_ak_zmena
from zber_obce_temy import OBCE

SUBOR = DATA / "obce" / "poda.json"
UA = {"User-Agent": "mestovcislach.sk (info@mestovcislach.sk)"}
KATALOG = "https://data.slovensko.sk"
SADY = {"diely": "LPIS diely pôdnych blokov", "uzivanie": "Hranice užívania"}
KULTURY = {"OP": "orna", "TTP": "ttp", "VIN": "vin", "SAD": "sad"}  # ostatné (trvalé plodiny, chmeľnice, zalesnená pôda) = ost
MIN_HA = 0.5  # menšie plochy plodiny v obci sa nevypisujú, ostanú v súčte „vym“

# Skupiny plodín ornej pôdy (poradie rozhoduje); čo nesedí nikam, ide do „ine“.
PLODINY: list[tuple[str, str, str]] = [
    ("uhor", "Úhor a biopásy", r"úhorom|^Biopás|^Ostrov biodiverzity|^Nárazníková|^Líniový|^Zalesnená"),
    ("psenica", "Pšenica", r"^Pšenica"),
    ("kukurica", "Kukurica", r"^Kukurica"),
    ("repka", "Repka olejná", r"^Kapusta repková"),
    ("slnecnica", "Slnečnica", r"^Slnečnica ročná"),
    ("jacmen", "Jačmeň", r"^Jačmeň"),
    ("soja", "Sója", r"^Sója"),
    ("krmoviny", "Ďatelina, lucerna a trávy", r"^Trávy|^Lucerna|^Ďatelina|^Vičenec|^Zatrávnená|^Viacročná miešanka|^Komonica|^Ľadenec"),
    ("cukrova", "Cukrová repa", r"^Repa cukrová"),
    ("raz", "Raž, ovos a tritikale", r"^Raž|^Ovos|^Tritikale"),
    ("strukoviny", "Hrach a iné strukoviny", r"^Hrach|^Bôb|^Šošovica|^Fazuľa|^Vika|^Cícer|^Lupina|^Strukovinovo"),
    ("cirok", "Cirok", r"^Cirok"),
    ("mak", "Mak", r"^Mak "),
    ("zemiaky", "Zemiaky", r"^Zemiaky"),
    ("zelenina", "Zelenina, tekvice a jahody",
     r"^Tekvica|^Cuketa|^Patizón|^Cibuľa|^Cesnak|^Mrkva|^Petržlen|^Kapusta (hlávková|pekinská)|^Kel |^Karfiol|^Kaleráb|^Rajčiak|^Paprika"
     r"|^Uhorka|^Špenát|^Šalát|^Zeler|^Paštrnák|^Reďkev siata (čierna|pravá)|^Repa obyčajná|^Dyňa|^Melón|^Ľuľok|^Zelenina|^Zmiešaná zelenina"
     r"|^Koreňová zelenina|^Špargľa|^Jahody|^Chren|^Čakanka|^Povojník"),
]
_VZORY = [(k, re.compile(v)) for k, _, v in PLODINY]


def skupina(plodina: str) -> str:
    return next((k for k, v in _VZORY if v.search(plodina)), "ine")


def sparql(dotaz: str) -> list[dict]:
    r = s.get(f"{KATALOG}/api/sparql", params={"query": dotaz}, headers={**UA, "Accept": "application/json"}, timeout=120)
    r.raise_for_status()
    return [{k: v["value"] for k, v in b.items()} for b in r.json()["results"]["bindings"]]


def najnovsi(nazov: str) -> dict:
    """Najnovší ročník datasetu „<nazov> RRRR shp“: {rok, url, set}. Vyžaduje licenciu CC BY 4.0."""
    zaznamy = sparql(f"""select distinct ?d ?t ?u ?l where {{
      ?d <http://purl.org/dc/terms/title> ?t; <http://www.w3.org/ns/dcat#distribution> ?r .
      ?r <http://www.w3.org/ns/dcat#downloadURL> ?u .
      optional {{ ?r <https://data.gov.sk/def/ontology/legislation/termsOfUse> ?p . ?p <https://data.gov.sk/def/ontology/legislation/originalDatabaseType> ?l }}
      filter(strstarts(str(?t), "{nazov}")) }}""")
    vhodne = []
    for z in zaznamy:
        m = re.fullmatch(re.escape(nazov) + r" (\d{4}) shp", z["t"].strip())
        if m:
            vhodne.append({"rok": int(m.group(1)), "url": z["u"], "set": z["d"], "licencia": z.get("l", "")})
    if not vhodne:
        raise RuntimeError(f"data.slovensko.sk: dataset „{nazov}“ sa nenašiel")
    n = max(vhodne, key=lambda x: x["rok"])
    if not n["licencia"].endswith("CC_BY_4_0"):
        raise RuntimeError(f"„{nazov} {n['rok']}“ nemá licenciu CC BY 4.0 ({n['licencia'] or 'neuvedená'}) – nezverejniť bez overenia")
    return n


def stiahni(url: str, kam: Path) -> Path:
    """Stiahne a rozbalí ZIP, vráti cestu k .shp."""
    kam.mkdir(parents=True)
    zp = kam / "s.zip"
    with s.get(url, headers=UA, stream=True, timeout=300) as r:
        r.raise_for_status()
        with zp.open("wb") as f:
            for kus in r.iter_content(1 << 20):
                f.write(kus)
    with zipfile.ZipFile(zp) as z:
        for i in z.infolist():
            if not i.is_dir():  # bez priečinkov z archívu
                with z.open(i) as a, (kam / Path(i.filename).name).open("wb") as b:
                    while kus := a.read(1 << 20):
                        b.write(kus)
    zp.unlink()
    shp = list(kam.glob("*.shp"))
    if len(shp) != 1:
        raise RuntimeError(f"Čakal som jeden .shp, v archíve ich je {len(shp)}")
    return shp[0]


def nacitaj(shp: Path, stlpce: list[str]):
    """(geometrie, {stĺpec: hodnoty}) – číta len vymenované stĺpce."""
    import pyogrio.raw
    import shapely
    meta, _, geom, polia = pyogrio.raw.read(shp, columns=stlpce)
    chyba = set(stlpce) - set(meta["fields"])
    if chyba:
        raise RuntimeError(f"{shp.name}: chýbajú stĺpce {sorted(chyba)}")
    g = shapely.from_wkb(geom)
    zle = ~shapely.is_valid(g)
    g[zle] = shapely.make_valid(g[zle])
    return g, {n: polia[i] for i, n in enumerate(meta["fields"])}


def prirad(plochy, obce: list):
    """Priradenie plôch k obciam: (index plochy, index obce, podiel). Súčet podielov plochy je 1; plochy mimo obcí chýbajú."""
    import numpy as np
    import shapely
    strom = shapely.STRtree(obce)
    ip, io = strom.query(plochy, predicate="intersects")
    pocet = np.bincount(ip, minlength=len(plochy))
    vaha = np.ones(len(ip))
    viac = pocet[ip] > 1
    vaha[viac] = shapely.area(shapely.intersection(plochy[ip[viac]], np.asarray(obce, dtype=object)[io[viac]]))
    spolu = np.bincount(ip, weights=vaha, minlength=len(plochy))
    ok = spolu[ip] > 0
    return ip[ok], io[ok], vaha[ok] / spolu[ip[ok]]


def scitaj(geom, vymera, triedy: list[str], obce: list, nazov: str) -> list[dict[str, float]]:
    """Súčet výmery (ha) podľa obce a triedy."""
    ip, io, podiel = prirad(geom, obce)
    out: list[dict[str, float]] = [defaultdict(float) for _ in obce]
    for p, o, w in zip(ip.tolist(), io.tolist(), podiel.tolist()):
        out[o][triedy[p]] += float(vymera[p]) * w
    celkom, priradene = float(vymera.sum()), sum(sum(x.values()) for x in out)
    print(f"{nazov}: {len(geom)} plôch, {celkom:,.0f} ha, priradené obciam {100 * priradene / celkom:.2f} %")
    if priradene < 0.99 * celkom:
        raise RuntimeError(f"{nazov}: obciam sa priradilo len {100 * priradene / celkom:.1f} % výmery – hranice obcí sú neúplné")
    return out


def zhrn(kody: list[str], diely: list[dict], uzivanie: list[dict]) -> tuple[dict, dict, dict]:
    """Obce, okresy (podiely v %) a SR."""
    okres_obce = {o["kod"]: o["okres"] for o in OBCE}
    obce, ok_k, ok_p = {}, defaultdict(lambda: defaultdict(float)), defaultdict(lambda: defaultdict(float))
    for kod, d, u in zip(kody, diely, uzivanie):
        for ciel in (okres_obce[kod], "SR"):
            for k, v in d.items():
                ok_k[ciel][k] += v
            for k, v in u.items():
                ok_p[ciel][k] += v
        k = {a: round(v, 1) for a, v in d.items() if round(v, 1) > 0}
        if not k:
            continue
        z: dict = {"k": k}
        vym = sum(u.values())
        pl = {a: round(v, 1) for a, v in sorted(u.items(), key=lambda x: -x[1]) if v >= MIN_HA}
        if pl:
            z["vym"], z["p"] = round(vym, 1), pl
        obce[kod] = z
    podiely = {n: {a: round(100 * v / sum(x.values()), 1) for a, v in sorted(x.items())} for n, x in sorted(ok_p.items()) if sum(x.values()) > 0}
    sr = {"k": {a: round(v) for a, v in ok_k["SR"].items()}, "vym": round(sum(ok_p["SR"].values())), "p": podiely.pop("SR", {})}
    return dict(sorted(obce.items())), podiely, sr


def main() -> int:
    import numpy as np
    import shapely
    from pyproj import Transformer
    from zber_obce_wiki_osm import hranice

    d, u = najnovsi(SADY["diely"]), najnovsi(SADY["uzivanie"])
    if d["rok"] != u["rok"]:
        raise RuntimeError(f"Ročníky nesedia: diely {d['rok']}, užívanie {u['rok']} – počkať na druhý súbor")
    print(f"LPIS {d['rok']}")
    hr = hranice()
    kody = sorted(hr)
    if len(kody) < 0.99 * len(OBCE):
        raise RuntimeError(f"Hranice má len {len(kody)} z {len(OBCE)} obcí")
    t = Transformer.from_crs(4326, 5514, always_xy=True)
    obce = [shapely.make_valid(shapely.transform(hr[k], lambda xy: np.column_stack(t.transform(xy[:, 0], xy[:, 1])))) for k in kody]
    with tempfile.TemporaryDirectory() as tmp:
        g, p = nacitaj(stiahni(d["url"], Path(tmp) / "d"), ["VYMERA_DPB", "KULTURA_SK"])
        diely = scitaj(g, p["VYMERA_DPB"], [KULTURY.get(x, "ost") for x in p["KULTURA_SK"]], obce, "Diely pôdnych blokov")
        g, p = nacitaj(stiahni(u["url"], Path(tmp) / "u"), ["VYMERA", "KULTURA_SK", "PLODINA"])
        orna = np.array([x == "OP" for x in p["KULTURA_SK"]])
        plodiny = [str(x or "") for x in p["PLODINA"][orna]]
        uzivanie = scitaj(g[orna], p["VYMERA"][orna], [skupina(x) for x in plodiny], obce, "Plodiny na ornej pôde")
    ine = defaultdict(float)
    for x, v in zip(plodiny, p["VYMERA"][orna]):
        if skupina(x) == "ine":
            ine[x] += float(v)
    print("Nezaradené plodiny:", ", ".join(f"{k} {v:.0f} ha" for k, v in sorted(ine.items(), key=lambda x: -x[1])[:12]))
    vysl, okresy, sr = zhrn(kody, diely, uzivanie)
    if sum(ine.values()) > 0.05 * sr["vym"]:
        raise RuntimeError("Vyše 5 % ornej pôdy má nezaradenú plodinu – názvy v zdroji sa zmenili, doplniť PLODINY")
    print(f"Obcí s pôdou {len(vysl)} z {len(kody)}; SR {json.dumps(sr, ensure_ascii=False)}")
    zapis_ak_zmena(SUBOR, {
        "aktualizovane": datetime.now(timezone.utc).isoformat(timespec="seconds"), "rok": d["rok"],
        "plodiny": {**{k: n for k, n, _ in PLODINY}, "ine": "Iné plodiny"},
        "zdroj": {"nazov": f"Pôdohospodárska platobná agentúra – LPIS {d['rok']}", "licencia": "CC BY 4.0",
                  "diely": d["set"].replace("https://data.gov.sk/set/", f"{KATALOG}/datasety/"),
                  "uzivanie": u["set"].replace("https://data.gov.sk/set/", f"{KATALOG}/datasety/")},
        "sr": sr, "okresy": okresy, "obce": vysl}, kompaktne=True)
    return 0


if __name__ == "__main__":
    spusti(main, "Obce – poľnohospodárska pôda (LPIS)")
