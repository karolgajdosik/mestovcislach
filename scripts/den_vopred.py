"""Podklad na kontrolu obsahu deň pred vydaním: všetko, čo má v daný deň vyjsť na Facebooku, Instagrame a YouTube.

python scripts/den_vopred.py [RRRR-MM-DD] [priečinok]   – bez dňa zajtrajšok, výstup do /tmp/den-vopred (prehlad.md a hárky so zábermi)

Automatický prepočet vidí len čísla, ktoré majú výpočet. Poradia, závery, právne tvrdenia a udalosti („voľby ešte nie sú vyhlásené“) musí overiť
človek alebo Claude podľa socialne/KVALITA.md, časť Kontrola obsahu deň pred vydaním. Skript nič nezverejňuje ani nemení.
"""
from __future__ import annotations

import datetime as dt
import json
import subprocess
import sys
from pathlib import Path

import cisla
import dohody
import kvalita
import socialne as s
import youtube

STAVY = {"sedi": "čísla sedia s dnešnými údajmi", "datum": "čísla sedia, novší je len dátum zdroja", "starsie": "údaje sú novšie, kus uvádza svoj starší dátum: posúdiť, či ešte platí",
         "nesedi": "ČÍSLO NESEDÍ", "neoverene": "PREPOČET NEPREŠIEL", "pevne": "BEZ VÝPOČTU: každé tvrdenie overiť v zdroji"}


def kusy(den: str) -> list[tuple]:
    """(web, kus, kde) pre všetko schválené na daný deň; na YouTube ide aj to, čo na sieťach vyšlo skôr."""
    von = [(w, p, "Facebook a Instagram") for w in s.WEBY + s.PRIBEHY + s.REELS + [s.MESTO_DNA] for p in s.nacitaj(w) if p["datum"] == den and p["schvalene"] is True and not s.hotove(p)]
    mam = {(w.id, p["id"]) for w, p, _ in von if w.reel}
    teraz = dt.datetime.now(youtube.PASMO)
    dni = (dt.date.fromisoformat(den) - teraz.date()).days
    return von + [(youtube.kde(p), p, "YouTube") for d, _, p in youtube.plan(youtube.nacitaj(), teraz, dni + 1) if d == den and ("mesto", p["id"]) not in mam]


def hlas(w, p: dict) -> list[str]:
    f = s.KOREN / "socialne/kreslene/pribehy" / f"{p['id']}.json"
    if p.get("kreslene") and f.exists():
        return [v[1] for v in json.loads(f.read_text(encoding="utf-8"))["vety"]]
    return [v[2] for v in json.loads((s.KOREN / "socialne/hlasy.json").read_text(encoding="utf-8")).get(f"{w.priecinok.name}/{p['id']}", [])]


def harok(subory: list[Path], ciel: Path) -> None:
    """Šesť záberov z videa vedľa seba, alebo všetky obrázky kusu."""
    if subory[0].suffix == ".mp4":
        dl = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(subory[0])], capture_output=True, text=True, check=True).stdout)
        vstup = [x for i in range(6) for x in ("-ss", f"{dl * (i + .6) / 6.4:.2f}", "-i", str(subory[0]))]
        n = 6
    else:
        vstup, n = [x for f in subory for x in ("-i", str(f))], len(subory)
    skala = "".join(f"[{i}:v]trim=end_frame=1,scale=480:-2,setsar=1[v{i}];" for i in range(n))
    spoj = "".join(f"[v{i}]" for i in range(n)) + (f"hstack=inputs={n}" if n > 1 else "null")
    subprocess.run(["ffmpeg", "-v", "error", "-y", *vstup, "-filter_complex", skala + spoj, "-frames:v", "1", str(ciel)], check=True)


def main() -> int:
    den = sys.argv[1] if len(sys.argv) > 1 else (dt.datetime.now(youtube.PASMO).date() + dt.timedelta(days=1)).isoformat()
    kam = Path(sys.argv[2] if len(sys.argv) > 2 else "/tmp/den-vopred")
    kam.mkdir(parents=True, exist_ok=True)
    zoznam = kusy(den)
    vysledky = {x["kluc"]: x for x in cisla.prepocet([cisla.kluc(w, p) for w, p, _ in zoznam if not w.seria and w.priecinok.name not in ("youtube", "filmy")])} if zoznam else {}
    dohodnute = {i for _, _, i in dohody.nacitaj()}
    riadky = [f"# Čo má vyjsť {dt.date.fromisoformat(den):%-d. %-m. %Y}: {len(zoznam)} kusov\n"]
    for i, (w, p, kde) in enumerate(zoznam, 1):
        x = vysledky.get(cisla.kluc(w, p), {"stav": "pevne"})
        partner = p.get("spoluautori") or p["id"] in dohodnute
        obr = kam / f"{i:02d}-{w.id}-{p['id']}.jpg"
        harok(kvalita.subory(w, p), obr)
        zle = kvalita.chyby(w, p) if not p.get("film") else []
        riadky += [f"## {i}. {w.nazov}, {kvalita.druh(w)} `{p['id']}` ({kde}{', ' + p['cas'] if p.get('cas') else ''})", f"- Zábery: {obr}",
                   f"- Prepočet: {STAVY[x['stav']]}{'. ' + cisla.popis(x) if x['stav'] in ('nesedi', 'neoverene', 'starsie') else ''}", f"- Zvuk a obraz: {'; '.join(zle) or 'v poriadku'}"]
        if partner:
            riadky.append("- SCHVÁLIL PARTNER: nemeniť obsah ani termín, nezrovnalosť len nahlásiť majiteľovi")
        if h := hlas(w, p):
            riadky.append("- Hlas: " + " ".join(h))
        riadky.append(f"\n{p.get('text') or '(príbeh bez textu, obsah je v záberoch)'}\n")
    (kam / "prehlad.md").write_text("\n".join(riadky), encoding="utf-8")
    print("\n".join(riadky))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
