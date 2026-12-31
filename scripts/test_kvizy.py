"""Nezávislý prepočet otázok v kvízoch priamo z data/obce (druhá kontrola popri scripts/kvizy.mjs).

  node scripts/kvizy.mjs kontrola /tmp/kvizy.json && python scripts/test_kvizy.py /tmp/kvizy.json

Otázky vytvára src/lib/kviz-ukazovatele.ts. Tu sú tie isté ukazovatele napísané znova a inak, takže zámena stĺpca
alebo jednotky na jednej strane test zhodí. Overuje sa číslo pri otázke o obci (v-) a poradie obcí pri porovnaní (p-, k-).
"""

from __future__ import annotations

import json
import re
import sys
from collections import Counter
from pathlib import Path

OBCE = Path(__file__).resolve().parent.parent / "data" / "obce"
_c: dict = {}


def d(f: str) -> dict:
    if f not in _c:
        _c[f] = json.loads((OBCE / f"{f}.json").read_text("utf-8"))
    return _c[f]


def cesta(f: str, k: str, *kroky):
    x = d(f)["obce"].get(k)
    for a in kroky:
        try:
            x = x[a]
        except (KeyError, IndexError, TypeError):
            return None
    return x


ZOZNAM = d("zoznam")["obce"]
# rovnaký rok ako na webe: posledný koniec roka z radu obyvateľov, inak zoznam obcí
LUDIA = {o["kod"]: (d("historia")["obce"].get(o["kod"]) or [None])[-1] or o.get("obyvatelia") or 0 for o in ZOZNAM}


def pole(f, *kroky):
    return lambda k: cesta(f, k, *kroky)


def dvojica(kde, nazov):
    return lambda k: dict(cesta("obyvatelia", k, kde) or []).get(nazov)


def vek(*skupiny):
    i = [d("vek")["skupiny"].index(s) for s in skupiny]
    return lambda k: (lambda v: sum(v["m"][j] + v["z"][j] for j in i) if v else None)(d("vek")["obce"].get(k))


def osm(k_):
    return pole("osm", d("osm")["kategorie"].index(k_))


def na_hlavu(fn):
    return lambda k: fn(k) / LUDIA[k] if fn(k) and LUDIA.get(k) else None


HR = max(r for r, n in Counter(r for v in d("hospodarenie")["obce"].values() for r in v.get("roky", {})).items() if n > 2000)
RF, RP, RO = str(d("firmy")["roky"][-1]), str(d("pohyb")["roky"][-1]), str(d("odpad")["rok"])
ho = lambda s: na_hlavu(pole("hospodarenie", "roky", HR, s))
nepocitane = lambda k: k in d("odclenene")["obce"]


def rozdiel_zien(k):
    v = d("vek")["obce"].get(k)
    return sum(v["z"]) - sum(v["m"]) if v else None


def rast(k):
    h, r = cesta("historia", k), d("historia")["roky"]
    if not h or nepocitane(k):
        return None
    pred = h[r.index(str(int(r[-1]) - 10))]
    return (h[-1] - pred) / pred * 100 if pred else None


def investicie(k):
    r = cesta("rozpocet", k)
    return r["vy"].get("investicie") if r and r["rok"] == d("rozpocet")["rok"] else None


byv, sod, uz = (lambda *a: pole("byvanie", *a)), (lambda *a: pole("sodb2", *a)), (lambda s: pole("uzemie", "p", s))
zdr = lambda s: pole("sluzby", "zdravie", s)
sk = lambda t: pole("skoly", "typy", t, 1)
kl = lambda n: pole("klima", next(i for i, p in enumerate(d("klima")["polia"]) if n in p))
fi = lambda n: pole("firmy", RF, next(i for i, p in enumerate(d("firmy")["polia"]) if p.startswith(n)))

U = {
    "kanal": byv("kanal"), "vodovod": byv("vodovod"), "studna": byv("studna"), "zumpa": byv("zumpa"), "domov": byv("domov"),
    "domacnosti": sod("dom", "n"), "stare": byv("vek_domov", 0), "nove": byv("vek_domov", 4), "teplaren": byv("kurenie", 0),
    "najom": sod("byty", "najom"), "drevo": sod("byty", "energia", "pevne"), "velke": sod("dom", "velke"), "s-detmi": sod("dom", "deti"),
    "plyn": sod("byty", "energia", "plyn"), "m2": sod("byty", "m2"), "sami": sod("dom", "jedn"),
    "maturita": pole("obyvatelia", "vzd", "sm"), "bez-maturity": pole("obyvatelia", "vzd", "sbm"), "zakladne": pole("obyvatelia", "vzd", "zakl"), "vs": pole("obyvatelia", "vzd", "vs"),
    "bez-vyznania": dvojica("nab", "bez náboženského vyznania"), "katolici": dvojica("nab", "rímskokatolícke"), "evanjelici": dvojica("nab", "evanjelické"),
    "grekokatolici": dvojica("nab", "gréckokatolícke"), "madarcina": dvojica("jaz", "Maďarský"),
    "nad-80": vek("80–84", "85+"), "skolaci": vek("5–9", "10–14"), "predskolaci": vek("0–4"), "dvadsiatnici": vek("20–24", "25–29"), "o-kolko-zien": rozdiel_zien,
    "zomreli": pole("pohyb", "rad", RP, 1), "narodeni": pole("pohyb", "rad", RP, 0), "vek": pole("pohyb", "vek"),
    "v-1993": lambda k: None if nepocitane(k) else cesta("historia", k, d("historia")["roky"].index("1993")), "rast": rast,
    "orna": uz("orna"), "luky": uz("ttp"), "zastavane": uz("zast"), "zahrady": uz("zahr"), "vinice": uz("vin"), "voda-plocha": uz("voda"), "les": uz("les"),
    "rozloha": lambda k: (cesta("uzemie", k, "ha") or 0) / 100, "hustota": lambda k: LUDIA[k] / (cesta("uzemie", k, "ha") / 100) if cesta("uzemie", k, "ha") else None,
    "turisticke": pole("trasy", d("trasy")["polia"].index("turistické trasy km")), "cyklotrasy": pole("trasy", d("trasy")["polia"].index("cyklotrasy km")), "vyska": pole("wiki", 1),
    "zrazky": kl("zrážky"), "mrazy": kl("mrazové"), "letne": kl("letné"), "tropicke": kl("tropické"), "pamiatky": pole("pamiatky", "n"),
    "zivnostnici": fi("živnostníci"), "firmy": fi("firmy"), "spolky": fi("neziskové"), "nezamestnanost": pole("nezamestnanost", "pdu"),
    "dane": ho("danove_vynosy"), "naklady": ho("naklady"), "majetok": ho("majetok"), "investicie": na_hlavu(investicie), "eurofondy": na_hlavu(pole("eurofondy", "obec", 1)),
    "odpad": pole("odpad", RO, "kg"), "zmes": pole("odpad", RO, "kg_zmes"), "triedenie": pole("odpad", RO, "triedene"),
    **{a: osm(b) for a, b in {"obchody": "potraviny", "ihriska": "ihriska", "zastavky": "zastavky", "bankomaty": "bankomaty", "sport": "sport", "kostoly": "kostoly", "jedlo": "jedlo"}.items()},
    "lekarne": zdr("lekarne"), "zubari": zdr("zubar"), "specialisti": zdr("spec"), "vseobecni": zdr("vseob"), "kniznica": pole("sluzby", "kniznica", 1),
    "vlaky": lambda k: max((s[1] for s in d("vlaky")["obce"].get(k, [])), default=0),
    "ziaci": sk("zs"), "skolkari": sk("ms"), "stredoskolaci": sk("ss"), "zus": sk("zus"),
    **{f"ucast-{v}": (lambda v: lambda k: (d("volby")["volby"][v]["obce"].get(k) or [None])[0])(v) for v in d("volby")["volby"]},
}
KRAJSKE = {"bratislava": "Bratislava", "trnava": "Trnava", "trencin": "Trenčín", "nitra": "Nitra", "zilina": "Žilina", "banska-bystrica": "Banská Bystrica", "presov": "Prešov", "kosice": "Košice"}
CISLO = re.compile(r"[−-]?\d[\d\u00a0\u202f ]*(?:,\d+)?")
cislo = lambda t: float(re.sub(r"[\u00a0\u202f ]", "", CISLO.search(t).group()).replace("−", "-").replace(",", "."))


def main() -> int:
    kvizy = json.loads(Path(sys.argv[1]).read_text("utf-8"))
    mesta = set(d("mesta-statut")["kody"])
    podla_kodu = {o["kod"]: o for o in ZOZNAM}
    chyby, n = [], 0
    for kviz, otazky in kvizy.items():
        if kviz.startswith("obec-"):
            kod = kviz[5:]
        elif kviz in KRAJSKE:
            kod = next(o["kod"] for o in ZOZNAM if o["nazov"] == KRAJSKE[kviz] and o["kod"] in mesta)
        else:
            kod = None
        for q in otazky:
            m = re.match(r"^([vpk])-(.+)$", q["id"])
            if not m:
                continue
            druh, uk = m.groups()
            if druh == "k":
                kraj = next(k for k in ("banskobystricky", "bratislavsky", "kosicky", "nitriansky", "presovsky", "trenciansky", "trnavsky", "zilinsky") if uk.endswith("-" + k))
                uk = uk[: -len(kraj) - 1]
            f = U.get(uk)
            if not f:
                chyby.append(f"{kviz} {q['id']}: ukazovateľ nemá nezávislý prepočet, doplňte ho do test_kvizy.py")
                continue
            n += 1
            text = q["vysvetlenie"].rsplit(": ", 1)[1]
            if druh == "v":
                v, w = f(kod), cislo(text)
                if v is None or abs(v - w) > max(0.51, 5.1 if "€" in text and v >= 100 else 0):
                    chyby.append(f"{kviz} {q['id']}: v kvíze {w}, prepočet {v}")
                if abs(cislo(q["spravna"]) - v) > max(1, 0.05 * v):
                    chyby.append(f"{kviz} {q['id']}: správna možnosť {q['spravna']}, prepočet {v}")
                continue
            if druh == "k":
                kandidati = [o for o in ZOZNAM if o["kod"] in mesta and o["url"].startswith(f"/{kraj}-kraj/")]
            elif kod and kviz in KRAJSKE:
                kandidati = [o for o in ZOZNAM if o["kod"] in mesta and o["nazov"] in KRAJSKE.values()]
            else:
                kandidati = [o for o in ZOZNAM if o["url"].split("/")[1:3] == podla_kodu[kod]["url"].split("/")[1:3]]
            obyv = "na 1 000 obyvateľov" in q["vysvetlenie"]
            hod = {}
            for o in kandidati:
                if o["nazov"] in q["moznosti"] or druh == "k":
                    x = f(o["kod"])
                    if x is not None:
                        hod[o["nazov"]] = max(hod.get(o["nazov"], -1e9), x / LUDIA[o["kod"]] * 1000 if obyv else x)
            if set(q["moznosti"]) - set(hod) or max(hod, key=hod.get) != q["spravna"]:
                chyby.append(f"{kviz} {q['id']}: víťaz {q['spravna']}, prepočet {sorted(hod.items(), key=lambda t: -t[1])[:4]}")
    print(f"Nezávisle prepočítaných otázok: {n}, chýb: {len(chyby)}")
    print("\n".join(chyby[:40]))
    return 1 if chyby or n < 1000 else 0


if __name__ == "__main__":
    sys.exit(main())
