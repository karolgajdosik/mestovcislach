"""Sčítače dopravy v Bratislave – kedy je na cestách najviac áut, bicyklov a chodcov.

Výstup: data/scitace-bratislava.json

Zdroj: data.bratislava.sk – tri datasety s hodinovými počtami zo sčítačov mesta
(autá, cyklisti, chodci; ArcGIS služby s rovnakou štruktúrou polí).
Autá meria len niekoľko sčítačov (Vajanského nábrežie, Dunajská), väčšina
sčítačov je na cyklotrasách – sčítače bez dát v danej kategórii vynechávame.

Počítame za posledných 8 týždňov (v miestnom čase Europe/Bratislava):
  - priemerný hodinový profil pre pracovný deň a víkend (oba smery),
  - rannú a večernú špičku, priemerný počet za pracovný deň,
  - posledný celý deň s dátami.
Hodina bez prejazdu je platné meranie a ráta sa ako nula (najmä pri cyklistoch v noci).
Výpadok sčítača zdroj neoznačuje, tiež posiela nuly. Spoznáme ho podľa toho, že ten istý
sčítač naraz nevidí nikoho (autá, cyklistov ani chodcov) dlhšie, než je pri jeho bežnej
premávke možné. Dni s výpadkom do priemerov nerátame. Smer, ktorý sčítač prakticky
nemeria (< 5 % prejazdov), neuvádzame.
Navyše mesačný priemer za deň za celé obdobie (denné súčty zo servera).
"""

from __future__ import annotations

import json
import os
import re
import sys
from collections import defaultdict
from datetime import datetime, timedelta, timezone
from pathlib import Path
from statistics import median
from zoneinfo import ZoneInfo

import requests

VYSTUP = Path(__file__).resolve().parent.parent / "data" / "scitace-bratislava.json"
# Pre každú kategóriu položky v poradí, v akom ich skúšame. Mesto 7. 12. 2026 zverejnilo
# nové služby („… - test“, rovnaké polia, ID pole FID) a pôvodné od 9. 12. vyžadujú token.
KATEGORIE = {
    "auta": ("083eee637f50442c8eab2776591be209", "7b5628f9234a461e8becfa37665290b3"),
    "cyklisti": ("a31e2011f8f84af2941eaec4a9b1a98f", "097b7c8bc4b94560a7e34c9e64139a5e"),
    "chodci": ("0ac2a371f77346aca6080da8a2f090de", "84ba9f28423e4a52aae97c8cfb7d58e6"),
}
UA = "mestovcislach.sk (github.com/karolgajdosik/mestovcislach)"
TZ = ZoneInfo("Europe/Bratislava")
TYZDNE = 8
MESIACE_SPAT = 3  # toľko minulých mesiacov prepočítame zakaždým (mesto opravuje údaje spätne až 2 mesiace)
MESACNE_METODA = 2  # po zmene výpočtu mesačných priemerov zvýšiť, prepočíta sa celá história (trvá aj desať minút)
MIN_HODIN = 20  # menej hodinových záznamov = neúplný deň
MIN_CAKANE = 30  # nula je výpadok, len ak by za ten čas malo prejsť aspoň toľkoto (inak môže byť skutočná)

s = requests.Session()
s.headers["User-Agent"] = UA


def z_katalogu(item: str) -> tuple[str | None, str | None]:
    """Adresa služby a názov datasetu z inventára data.bratislava.sk (data/katalog-bratislava.json)."""
    cesta = VYSTUP.parent / "katalog-bratislava.json"
    if cesta.exists():
        for p in json.loads(cesta.read_text(encoding="utf-8")).get("datasety", []):
            if p.get("id") == item and p.get("sluzba"):
                vrstvy = p.get("vrstvy") or [{"id": 0}]
                return f"{p['sluzba'].rstrip('/')}/{vrstvy[0]['id']}", p.get("nazov")
    return None, None


def sluzba(item: str) -> tuple[str, dict]:
    it = s.get(f"https://www.arcgis.com/sharing/rest/content/items/{item}", params={"f": "json"}, timeout=60).json()
    nazov = it.get("title")
    if it.get("url"):
        url = it["url"].rstrip("/")
        url = url if url[-1].isdigit() else url + "/0"
    else:
        # Položka nevracia adresu služby (zmazaná, neverejná alebo zmenená) – skúsime adresu z katalógu.
        chyba = it.get("error") or {}
        url, nazov_kat = z_katalogu(item)
        print(f"Položka {item} bez adresy služby (ArcGIS: {chyba.get('code')} {chyba.get('message')}); z katalógu: {url or 'nie je'}")
        if not url:
            raise RuntimeError(f"položka {item} nevracia adresu služby (ArcGIS: {chyba.get('code')} {chyba.get('message')})")
        nazov = nazov or nazov_kat
    zdroj = {"nazov": nazov, "url": f"https://data.bratislava.sk/datasets/{item}", "licencia": "CC BY 4.0"}
    return url, zdroj


def vrstva(url: str) -> tuple[str, bool]:
    """ID pole vrstvy (ObjectId v pôvodných službách, FID v nových) a či je DATUM_A_CAS typu Date (nové služby)."""
    r = s.get(url, params={"f": "json"}, timeout=60).json()
    if "error" in r:
        raise RuntimeError(f"{url}: {r['error']}")
    typ = next((f.get("type") for f in r.get("fields") or [] if f.get("name") == "DATUM_A_CAS"), "")
    return r.get("objectIdField") or "ObjectId", typ == "esriFieldTypeDate"


def cas(hodnota) -> datetime:
    """DATUM_A_CAS: text ISO (pôvodné služby) alebo milisekundy od 1970 v UTC (pole typu Date)."""
    if isinstance(hodnota, (int, float)):
        return datetime.fromtimestamp(hodnota / 1000, timezone.utc).astimezone(TZ)
    return datetime.fromisoformat(hodnota).astimezone(TZ)


def stiahni(url: str, od: str, oid: str = "ObjectId", datum: bool = False) -> list[dict]:
    riadky, offset = [], 0
    podmienka = f"DATUM_A_CAS >= TIMESTAMP '{od} 00:00:00'" if datum else f"DATUM_A_CAS >= '{od}'"
    while True:
        r = s.get(url + "/query", params={
            "where": podmienka, "outFields": "NAZOV,ZEMEPISNA_SIRKA,ZEMEPISNA_DLZKA,SMER_DO,SMER_Z,DATUM_A_CAS,POCET_DO,POCET_Z",
            "returnGeometry": "false", "orderByFields": oid, "resultOffset": offset, "resultRecordCount": 1000, "f": "json",
        }, timeout=120).json()
        if "error" in r:
            raise RuntimeError(f"{url}: {r['error']}")
        davka = [f["attributes"] for f in r.get("features", [])]
        riadky += davka
        if len(davka) < 1000 and not r.get("exceededTransferLimit"):
            return riadky
        offset += len(davka)


def denne_sucty(url: str, oid: str = "ObjectId", datum: bool = False, od: str | None = None) -> dict[tuple[str, str], dict]:
    """(sčítač, deň) -> počet prejazdov, záznamov a hodín s prejazdom od dňa `od`, inak za celé obdobie (agregácia na serveri)."""
    stat = json.dumps([{"statisticType": "sum", "onStatisticField": "POCET_DO", "outStatisticFieldName": "do_"},
                       {"statisticType": "sum", "onStatisticField": "POCET_Z", "outStatisticFieldName": "z_"},
                       {"statisticType": "count", "onStatisticField": oid, "outStatisticFieldName": "n"}])
    skupina = ("NAZOV, EXTRACT(YEAR FROM DATUM_A_CAS), EXTRACT(MONTH FROM DATUM_A_CAS), EXTRACT(DAY FROM DATUM_A_CAS)" if datum
               else "NAZOV, SUBSTRING(DATUM_A_CAS, 1, 10)")
    dni: dict[tuple[str, str], dict] = {}
    obdobie = "1=1" if not od else f"DATUM_A_CAS >= TIMESTAMP '{od} 00:00:00'" if datum else f"DATUM_A_CAS >= '{od}'"
    for podmienka, pole in ((obdobie, "zaznamov"), (f"{obdobie} AND (POCET_DO > 0 OR POCET_Z > 0)", "hodin")):
        offset, videne = 0, set()
        while True:
            r = s.get(url + "/query", params={
                "where": podmienka, "outStatistics": stat, "groupByFieldsForStatistics": skupina, "orderByFields": skupina,
                "resultOffset": offset, "resultRecordCount": 1000, "f": "json",
            }, timeout=180).json()
            if "error" in r:
                raise RuntimeError(f"denné súčty: {r['error']}")
            davka = [f["attributes"] for f in r.get("features", [])]
            for a in davka:
                kluc = (a["NAZOV"].strip(), den_zo_skupiny(a, datum))
                if kluc in videne:
                    raise RuntimeError(f"denné súčty: server vrátil deň dvakrát ({kluc})")
                videne.add(kluc)
                d = dni.setdefault(kluc, {"pocet": 0, "zaznamov": 0, "hodin": 0})
                d[pole] = a.get("n") or 0
                if pole == "zaznamov":
                    d["pocet"] = (a.get("do_") or 0) + (a.get("z_") or 0)
            if not davka or (len(davka) < 1000 and not r.get("exceededTransferLimit")):
                break
            offset += len(davka)
    return dni


def den_zo_skupiny(a: dict, datum: bool) -> str:
    """Deň (RRRR-MM-DD) z riadku agregácie; názvy vypočítaných polí si server volí sám, zachováva však ich poradie."""
    ine = [v for k, v in a.items() if k not in ("NAZOV", "do_", "z_", "n")]
    if datum:
        rok, mes, den = (int(v) for v in ine)
        return datetime(rok, mes, den).date().isoformat()
    return datetime.fromisoformat(ine[0]).date().isoformat()


def mesacne(denne: dict[str, dict[tuple[str, str], dict]]) -> dict[str, dict[str, dict[str, int]]]:
    """Priemerný počet za deň po mesiacoch: kategória -> sčítač -> mesiac. Vstup sú denné súčty všetkých kategórií naraz."""
    # Koľko hodín za deň sčítač niekoho videl (najviac z kategórií) a koľko je v danom mesiaci bežné.
    videl: dict[tuple[str, str], int] = defaultdict(int)
    for dni in denne.values():
        for kluc, d in dni.items():
            videl[kluc] = max(videl[kluc], d["hodin"])
    po_mesiacoch: dict[tuple[str, str], list[int]] = defaultdict(list)
    for (n, den), h in videl.items():
        if h:
            po_mesiacoch[n, den[:7]].append(h)
    bezne = {k: median(v) for k, v in po_mesiacoch.items()}

    vysledok: dict[str, dict[str, dict[str, int]]] = {}
    for kat, dni in denne.items():
        skupiny: dict[tuple[str, str], list[tuple[int, int]]] = defaultdict(list)
        for (n, den), d in dni.items():
            if d["zaznamov"] >= MIN_HODIN:
                skupiny[n, den[:7]].append((d["pocet"], videl[n, den]))
        trend: dict[str, dict[str, int]] = defaultdict(dict)
        for (n, mesiac), zoznam in sorted(skupiny.items()):
            s_premavkou = [p for p, _ in zoznam if p]
            if not s_premavkou:
                continue
            cakane, obvykle = sum(s_premavkou) / len(s_premavkou), bezne[n, mesiac]
            platne = []
            for pocet, hodin in zoznam:
                if pocet == 0 and cakane >= MIN_CAKANE:
                    continue  # celý deň nič, hoci inokedy je tu premávka
                if hodin < obvykle * (0.8 if obvykle >= 20 else 0.5) and cakane >= MIN_CAKANE:
                    continue  # sčítač meral len časť dňa
                platne.append(pocet)
            if len(platne) >= 15:
                trend[n][mesiac] = round(sum(platne) / len(platne))
        vysledok[kat] = dict(trend)
    return vysledok


def zaciatok_prepoctu(dnes: datetime) -> str:
    """Prvý deň mesiaca spred MESIACE_SPAT mesiacov."""
    m = dnes.year * 12 + dnes.month - 1 - MESIACE_SPAT
    return f"{m // 12}-{m % 12 + 1:02d}-01"


def spoj_mesiace(stare: dict[str, int], nove: dict[str, int], od: str | None) -> dict[str, int]:
    """Staršie mesiace z minulého zberu, od mesiaca `od` nové. Bez `od` je prepočítané všetko."""
    return {**({m: v for m, v in stare.items() if m < od[:7]} if od else {}), **nove}


def vypadky(surove: dict[str, list[dict]]) -> dict[str, set[tuple[str, int]]]:
    """Sčítač -> (deň, hodina), keď nemeral: aspoň 3 hodiny po sebe nikto v žiadnej kategórii, hoci bežne by za ten čas (najviac za 24 hodín) prešlo MIN_CAKANE a viac."""
    spolu: dict[str, dict[datetime, float]] = defaultdict(lambda: defaultdict(float))
    for data in surove.values():
        for r in data:
            t = cas(r["DATUM_A_CAS"]).astimezone(timezone.utc)
            spolu[r["NAZOV"].strip()][t] += (r.get("POCET_DO") or 0) + (r.get("POCET_Z") or 0)
    vysledok: dict[str, set[tuple[str, int]]] = {}
    for n, hodiny in spolu.items():
        nenulove: dict[int, list[float]] = defaultdict(list)
        dni_s_premavkou = {t.astimezone(TZ).date() for t, v in hodiny.items() if v}
        for t, v in hodiny.items():
            if t.astimezone(TZ).date() in dni_s_premavkou:
                nenulove[t.astimezone(TZ).hour].append(v)
        bezne = {h: sum(v) / len(v) for h, v in nenulove.items()}
        zle: set[tuple[str, int]] = set()
        rad: list[datetime] = []
        for t in [*sorted(hodiny), None]:
            if t is not None and hodiny[t] == 0:
                rad.append(t)
                continue
            miestne = [x.astimezone(TZ) for x in rad]
            if len(rad) >= 3 and sum(bezne.get(x.hour, 0) for x in miestne[:24]) >= MIN_CAKANE:
                zle |= {(x.date().isoformat(), x.hour) for x in miestne}
            rad = []
        vysledok[n] = zle
    return vysledok


def popis_smeru(text: str | None) -> str:
    """Upratanie popisu smeru (napr. 'Cyklomost Slobody Pedestrians IN - na Slovensko' -> 'na Slovensko')."""
    t = re.sub(r"^.*\b(IN|OUT)\s*-\s*", "", (text or "").strip())
    return "opačný smer" if t.upper().startswith("NIE JE") else t


def spracuj(data: list[dict], trend: dict, vypadok: dict[str, set[tuple[str, int]]]) -> tuple[list[dict], list[str]]:
    # sčítač -> smer -> deň -> hodina -> počet
    hodnoty: dict[str, dict[str, dict[str, dict[int, float]]]] = defaultdict(lambda: {"do": defaultdict(dict), "z": defaultdict(dict)})
    info: dict[str, dict] = {}
    for r in data:
        t = cas(r["DATUM_A_CAS"])
        den, hod = t.date().isoformat(), t.hour
        n = r["NAZOV"].strip()
        info.setdefault(n, {"nazov": n.split(" - ", 1)[-1].strip(), "id": n.split(" - ")[0].strip("# "),
                            "lat": r["ZEMEPISNA_SIRKA"], "lon": r["ZEMEPISNA_DLZKA"],
                            "smer_do": popis_smeru(r.get("SMER_DO")), "smer_z": popis_smeru(r.get("SMER_Z"))})
        if (den, hod) in vypadok.get(n, ()):
            continue  # sčítač nemeral, nula nie je údaj
        hodnoty[n]["do"][den][hod] = r.get("POCET_DO") or 0
        hodnoty[n]["z"][den][hod] = r.get("POCET_Z") or 0

    vcera = (datetime.now(TZ) - timedelta(days=1)).date().isoformat()
    scitace = []
    for n, smery in hodnoty.items():
        celkom = {sm: sum(sum(h.values()) for h in smery[sm].values()) for sm in ("do", "z")}
        if sum(celkom.values()) == 0:
            continue  # sčítač v tejto kategórii nemeria
        aktivne = [sm for sm in ("do", "z") if celkom[sm] >= 0.05 * sum(celkom.values())]
        profily: dict[str, list] = {}
        posledny_den = None
        for smer in aktivne:
            pd: dict[int, list[float]] = defaultdict(list)
            vk: dict[int, list[float]] = defaultdict(list)
            s_premavkou = [x for x in (sum(h.values()) for h in smery[smer].values()) if x]
            cakane = sum(s_premavkou) / len(s_premavkou)
            for den, hodiny in smery[smer].items():
                if len(hodiny) < MIN_HODIN or (sum(hodiny.values()) == 0 and cakane >= MIN_CAKANE):
                    continue  # neúplný deň alebo výpadok sčítača
                cielovy = pd if datetime.fromisoformat(den).weekday() < 5 else vk
                for h, v in hodiny.items():
                    cielovy[h].append(v)
                if den <= vcera and (posledny_den is None or den > posledny_den):
                    posledny_den = den
            profily[f"pracovny_{smer}"] = [round(sum(pd[h]) / len(pd[h])) if pd[h] else None for h in range(24)]
            profily[f"vikend_{smer}"] = [round(sum(vk[h]) / len(vk[h])) if vk[h] else None for h in range(24)]
        if all(v is None for k, p in profily.items() if k.startswith("pracovny") for v in p):
            continue  # bez platných dát v sledovanom období

        def spicka(od_h: int, do_h: int) -> dict:
            najlepsie = None
            for smer in aktivne:
                for h in range(od_h, do_h):
                    v = profily[f"pracovny_{smer}"][h]
                    if v is not None and (najlepsie is None or v > najlepsie["pocet"]):
                        najlepsie = {"hodina": h, "smer": info[n][f"smer_{smer}"], "pocet": v}
            return najlepsie or {}

        denne = sum(v for k, p in profily.items() if k.startswith("pracovny") for v in p if v is not None)
        posledny = None
        if posledny_den:
            posledny = {"datum": posledny_den}
            for smer in aktivne:
                posledny[smer] = [smery[smer][posledny_den].get(h) for h in range(24)]
            posledny["spolu"] = sum(v or 0 for smer in aktivne for v in posledny[smer])
        zaznam = {**info[n], "smery": aktivne, **profily, "pracovny_den_spolu": denne,
                  "spicka_rano": spicka(5, 11), "spicka_vecer": spicka(14, 20),
                  "posledny_den": posledny, "mesacne": trend.get(n, {})}
        for smer in ("do", "z"):
            if smer not in aktivne:
                zaznam.pop(f"smer_{smer}")
        scitace.append(zaznam)
    scitace.sort(key=lambda x: -x["pracovny_den_spolu"])
    datumy = sorted({d for sm in hodnoty.values() for d in sm["do"]})
    return scitace, datumy


def main() -> int:
    od = (datetime.now(timezone.utc) - timedelta(weeks=TYZDNE)).strftime("%Y-%m-%d")
    stary = json.loads(VYSTUP.read_text(encoding="utf-8")) if VYSTUP.exists() else {}
    vystup = {"obdobie": None, "kategorie": {}}
    chyby, vsetky_datumy = [], set()
    # Výpadok sa pozná len podľa všetkých kategórií naraz, preto najprv stiahneme všetko a až potom počítame.
    zdroje, surove, denne = {}, {}, {}
    # História po mesiacoch pre všetky sčítače, aj tie, čo práve nemerajú (inak by po návrate prišli o staršie mesiace).
    historia = stary.get("mesacne_historia") or {}
    historia = historia.get("kategorie", {}) if historia.get("metoda") == MESACNE_METODA else {}
    prepocet_od = zaciatok_prepoctu(datetime.now(TZ))
    for kat, polozky in KATEGORIE.items():
        pokusy = []
        for item in polozky:
            try:
                url, zdroj = sluzba(item)
                oid, datum = vrstva(url)
                data = stiahni(url, od, oid, datum)
                if not data:
                    raise RuntimeError("žiadne záznamy")
                zdroje[kat], surove[kat] = zdroj, data
            except Exception as e:  # noqa: BLE001
                pokusy.append(f"{item}: {e}")
                continue
            try:
                denne[kat] = denne_sucty(url, oid, datum, prepocet_od if kat in historia else None)
            except Exception as e:  # noqa: BLE001
                print(f"::warning::Sčítače {kat}: mesačný vývoj ostáva z minula ({e})")
            break
        else:
            chyby.append(f"{kat}: {' | '.join(pokusy)}")
    vypadok = vypadky(surove)
    for kat, nove in mesacne(denne).items():
        stare = historia.get(kat)
        historia[kat] = {n: spoj_mesiace((stare or {}).get(n, {}), nove.get(n, {}), prepocet_od if stare is not None else None)
                         for n in sorted({*(stare or {}), *nove})}
    for n, zle in sorted(vypadok.items()):
        if zle:
            print(f"Výpadok {n}: {len(zle)} hodín v {len({d for d, _ in zle})} dňoch")

    for kat in KATEGORIE:
        try:
            if kat not in surove:
                raise LookupError
            zdroj = zdroje[kat]
            scitace, datumy = spracuj(surove[kat], historia.get(kat, {}), vypadok)
            if not scitace:
                raise RuntimeError(f"žiadny sčítač s dátami ({len(surove[kat])} záznamov)")
            if kat not in historia:
                stare = {(x["id"], x["nazov"]): x.get("mesacne", {}) for x in stary.get("kategorie", {}).get(kat, {}).get("scitace", [])}
                for x in scitace:
                    x["mesacne"] = stare.get((x["id"], x["nazov"]), {})
            vystup["kategorie"][kat] = {"zdroj": zdroj, "scitace": scitace}
            vsetky_datumy.update(datumy)
            print(f"OK {kat}: {len(scitace)} sčítačov")
            for x in scitace[:4]:
                print(f"  {x['nazov']}: {x['pracovny_den_spolu']}/pracovný deň, ráno {x['spicka_rano']}, večer {x['spicka_vecer']}, trend {len(x['mesacne'])} mes.")
        except Exception as e:  # noqa: BLE001
            if kat in surove:
                chyby.append(f"{kat}: {e}")
            if kat in stary.get("kategorie", {}):
                vystup["kategorie"][kat] = stary["kategorie"][kat]  # ponecháme staré dáta
    if not vystup["kategorie"]:
        raise RuntimeError("; ".join(chyby))
    d = sorted(vsetky_datumy) or [stary.get("obdobie", {}).get("od"), stary.get("obdobie", {}).get("do")]
    vystup["obdobie"] = {"od": d[0], "do": d[-1], "tyzdne": TYZDNE}

    vystup["mesacne_historia"] = {"metoda": MESACNE_METODA, "kategorie": historia}

    if stary.get("mesacne_historia") == vystup["mesacne_historia"] and stary.get("obdobie") == vystup["obdobie"] and stary.get("kategorie") == vystup["kategorie"]:
        print("Sčítače: bez zmeny")
    else:
        vystup["aktualizovane"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
        VYSTUP.write_text(json.dumps(vystup, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
        print(f"Uložené: {vystup['obdobie']}")
    if chyby:
        raise RuntimeError("; ".join(chyby))
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as e:  # noqa: BLE001
        print(f"CHYBA: {e}", file=sys.stderr)
        if os.environ.get("GITHUB_ACTIONS"):
            sprava = str(e).replace("%", "%25").replace("\r", "").replace("\n", "%0A")
            print(f"::error title=Zber sčítačov::{type(e).__name__}: {sprava}")
        sys.exit(1)
