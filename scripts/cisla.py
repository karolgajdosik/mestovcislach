"""Čísla všetkého, čo ide von: znovu ich vypočíta z dnešných údajov a porovná s hotovým kusom (text, obraz aj hlas).

python scripts/cisla.py                       – všetky schválené a nevydané kusy, výpis rozdielov
python scripts/cisla.py --zmenene             – len nevydané kusy zmenené v poslednom commite (kontrola PR)
python scripts/cisla.py --prehlad subor.md    – to isté, plus kvalita kusov na najbližšie 3 dni; zoznam problémov pre issue (workflow socialne-cisla.yml)

Výpočty sú v socialne/prepocet.mjs. Robot (socialne.py, youtube.py) tesne pred vydaním volá `zle` a kus so zlým číslom nepustí.
Keď sa prepočet nedá spustiť (výpadok siete, zmenený tvar údajov), vydanie nezdrží, len upozorní: pokazený merač nie je zlé číslo.
Kus schválený partnerom sa nikdy nezadrží ani nemení, len sa nahlási.
"""
from __future__ import annotations

import datetime as dt
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import requests

import dohody

KOREN = Path(__file__).resolve().parent.parent
REPA = {"DOPLATKY_REPO": "doplatkyliekov", "FAKTICKA_REPO": "faktickapoznamka"}
INDEX = "https://doplatkyliekov.sk/data/index-doplatkov.csv"  # vzniká až pri zostavení webu, v repozitári nie je
TICHO = 14  # dní, v ktorých sa na webe nesmie zopakovať téma náhradného kusu


def udaje() -> dict[str, str]:
    """Údaje Doplatkov a Faktickej: priečinok vedľa, inak čerstvá kópia z GitHubu. Vráti premenné prostredia pre node."""
    env = dict(os.environ)
    if not (KOREN / "node_modules/rolldown").exists():  # data.mjs ním prekladá výpočty webu
        subprocess.run(["npm", "ci", "--ignore-scripts", "--no-audit", "--no-fund", "--loglevel=error"], cwd=KOREN, check=True, capture_output=True, text=True, timeout=240)
    docasne = Path(tempfile.gettempdir()) / "udaje-webov"
    for kluc, meno in REPA.items():
        d = Path(env.get(kluc) or KOREN.parent / meno)
        if not (d / "data").exists() and not (d := docasne / meno).exists():
            subprocess.run(["git", "clone", "-q", "--depth", "1", f"https://github.com/karolgajdosik/{meno}.git", str(d)], check=True, timeout=240)
        env[kluc] = str(d)
    index = Path(env["DOPLATKY_REPO"]) / "site/data/index-doplatkov.csv"
    if not index.exists():
        r = requests.get(INDEX, timeout=60)
        r.raise_for_status()
        index.parent.mkdir(parents=True, exist_ok=True)
        index.write_bytes(r.content)
    return env


def prepocet(kluce: list[str] | None = None) -> list[dict]:
    """Výsledky pre dané kusy (web/druh/id), bez zoznamu pre všetky schválené a nevydané. Pri poruche prázdny zoznam a varovanie."""
    try:
        r = subprocess.run(["node", str(KOREN / "socialne/prepocet.mjs"), "--json", *(kluce or [])], env=udaje(), capture_output=True, text=True, timeout=300, check=True)
        v = json.loads(r.stdout.splitlines()[-1])
    except (OSError, subprocess.SubprocessError, requests.RequestException, ValueError, IndexError) as e:
        print(f"::warning::Prepočet čísel sa nepodarilo spustiť, vydáva sa bez neho: {type(e).__name__} {(getattr(e, 'stderr', '') or '')[-300:]}")
        return []
    for x in v:
        if x["stav"] == "neoverene":
            print(f"::warning::{x['kluc']}: čísla sa nedajú prepočítať ({x['preco']})")
    return v


def kluc(w, p: dict) -> str:
    return f"{w.id}/{'reels' if w.reel else 'pribehy' if w.pribeh else 'prispevky'}/{p['id']}"


def popis(x: dict) -> str:
    return x.get("preco") or f"v kuse je „{x['bolo']}“, dnes v údajoch „{x['je']}“"


def zle(kusy: list[tuple]) -> dict[str, str]:
    """{id: prečo} pre kusy, ktoré nesmú von. Schválené partnerom len nahlási."""
    kluce = {kluc(w, p): p for w, p in kusy if not w.seria}  # Mesto dňa má text písaný ručne, stráži ho kvalita.py
    dohodnute = {i for _, _, i in dohody.nacitaj()}
    von = {}
    for x in prepocet(list(kluce)) if kluce else []:
        if x["stav"] != "nesedi":
            continue
        if x["partner"] or kluce[x["kluc"]]["id"] in dohodnute:
            print(f"::warning::{x['kluc']}: partnerom schválený kus má iné číslo než dnešné údaje, ide von bez zmeny: {popis(x)}")
        else:
            von[kluce[x["kluc"]]["id"]] = popis(x)
    return von


def nahrada(w, vsetky: list[dict], dnes: dt.date, vecer: bool) -> dict | None:
    """Schválené video zo zásoby namiesto zadržaného: iná téma než okolité dni a samo musí prejsť kvalitou aj prepočtom."""
    import kvalita
    blizko = {p.get("tema") for p in vsetky if p.get("tema") and p["datum"] and abs((dt.date.fromisoformat(p["datum"]) - dnes).days) <= TICHO}
    zasoba = [p for p in vsetky if p["schvalene"] is True and not p["datum"] and not p["fb"] and not p["ig"] and not p.get("spoluautori") and not p.get("zadrzane")]
    zasoba.sort(key=lambda p: (p.get("tema") in blizko, p["id"]))
    if not zasoba:
        return None
    dobre = {x["kluc"] for x in prepocet([kluc(w, p) for p in zasoba]) if x["stav"] in ("sedi", "datum", "pevne", "starsie")}
    p = next((p for p in zasoba if kluc(w, p) in dobre and not kvalita.chyby(w, p)), None)
    return {**p, "datum": dnes.isoformat(), **({"cas": "19:23"} if vecer else {})} if p else None


def prehlad() -> list[str]:
    """Všetko, čo treba opraviť skôr, než to pôjde von, od najbližšieho termínu."""
    import kvalita
    import socialne as s
    vysledky = prepocet()
    if not vysledky:
        return ["Prepočet čísel sa nepodarilo spustiť, naplánované kusy dnes nikto neoveril."]
    von = []
    for x in vysledky:
        kedy = f"{dt.date.fromisoformat(x['datum']):%-d. %-m. %Y} o {x['cas']}" if x["datum"] else "zásoba"
        if x["stav"] == "nesedi":
            von.append(f"**{kedy}** `{x['kluc']}`{' (schválil partner, nemeniť, len oznámiť)' if x['partner'] else ''}: {popis(x)}")
        elif x["stav"] == "neoverene":
            von.append(f"**{kedy}** `{x['kluc']}`: prepočet neprešiel ({x['preco']})")
    do = (dt.date.today() + dt.timedelta(days=3)).isoformat()
    blizke = [(w, p) for w, p in kvalita.cakajuce() if p.get("datum") and p["datum"] <= do]
    return von + [f"**kvalita** `{k}`: {'; '.join(c)}" for k, c in kvalita.prejdi(blizke).items()]


def zmenene() -> list[str]:
    """Kusy, ktoré PR mení a ešte len pôjdu von. Rozdiely v ostatných kusoch hlási socialne-cisla.yml, PR nezdržia."""
    r = subprocess.run(["git", "diff", "--name-only", "HEAD^1"], cwd=KOREN, capture_output=True, text=True, check=True).stdout
    von = []
    for druh, web, id in sorted(set(re.findall(r"^socialne/(prispevky|reels|pribehy)(?:-(doplatky|fakticka))?/([^/]+)/", r, re.M))):
        d = KOREN / "socialne" / (f"{druh}-{web}" if web else druh) / id
        f = next((x for x in d.glob("*.json") if not x.name.endswith(".mp4.json")), None)  # odtlačok videa (videa_sklad.py) nie je kus
        if f and not any((p := json.loads(f.read_text(encoding="utf-8")))[k] for k in ("fb", "ig")) and p["schvalene"] is True and not p.get("spoluautori"):
            von.append(f"{web or 'mesto'}/{druh}/{id}")
    return von


def main() -> int:
    if sys.argv[1:2] == ["--prehlad"]:
        problemy = prehlad()
        Path(sys.argv[2]).write_text("".join(f"- {x}\n" for x in problemy), encoding="utf-8")
        print("\n".join(problemy) or "Všetky naplánované kusy sedia s dnešnými údajmi.")
        return 1 if problemy else 0
    kluce = zmenene() if sys.argv[1:2] == ["--zmenene"] else None
    if kluce == []:
        print("Žiadny naplánovaný kus sa nezmenil.")
        return 0
    v = prepocet(kluce)
    nesedi = [x for x in v if x["stav"] == "nesedi"]
    for x in nesedi:
        print(x["datum"] or "zásoba    ", x["kluc"], popis(x))
    neoverene = [x for x in v if x["stav"] == "neoverene"]
    print(f"Prepočítaných {len(v)}, nesedí {len(nesedi)}, neoverených {len(neoverene)}")
    return 1 if nesedi or neoverene or not v else 0


if __name__ == "__main__":
    raise SystemExit(main())
