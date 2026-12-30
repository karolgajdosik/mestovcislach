"""Nahovorí filmy z dát vo Videozóne: python3 socialne/hlas_filmy.py [vznik …]  (bez parametra všetky, ktoré ešte hlas nemajú)

Vety sú v src/lib/filmy-zoznam.ts, výstup public/hlas/<id>.mp3 je len reč, hudbu k nej pridáva prehliadač. Hlas a kontrola prepisom sú
zo socialne/hlas.py. Každá veta musí zaznieť v čase svojho titulku, preto sa posunie najviac o 0,4 s, inak skript skončí chybou.
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
import soundfile as sf

import hlas
from hlas import SR, nacitaj_modely, povedz

KOREN = Path(__file__).resolve().parent.parent
KAM = KOREN / "public" / "hlas"
# kontrolný prepis píše tieto slová raz slovom a raz číslicou, preto sa porovnávajú vždy ako číslica
CISLICOU = {"päť": "5", "desať": "10"}
_prepis = hlas.prepis


def cislicou(t: str) -> str:
    return " ".join(CISLICOU.get(w.lower(), w) for w in t.split())


hlas.prepis = lambda *a: cislicou(_prepis(*a))


def filmy() -> list[dict]:
    js = "import('./src/lib/filmy-zoznam.ts').then(m=>console.log(JSON.stringify(m.FILMY)))"
    return json.loads(subprocess.run(["node", "--experimental-strip-types", "--no-warnings", "-e", js], cwd=KOREN, capture_output=True, text=True, check=True).stdout)


if __name__ == "__main__":
    chcem = sys.argv[1:]
    zoznam = [f for f in filmy() if (f["id"] in chcem if chcem else not (KAM / f"{f['id']}.mp3").exists())]
    modely = nacitaj_modely() if zoznam else ()
    KAM.mkdir(parents=True, exist_ok=True)
    for f in zoznam:
        print(f["id"], f["trv"], "s", flush=True)
        stopa, t = np.zeros(int(f["trv"] * SR), np.float32), 0.0
        for od, vyslovnost, titulok in f["vety"]:
            x = povedz(*modely, vyslovnost, cislicou(titulok))
            if t > od + 0.4:
                raise SystemExit(f"{f['id']}: predošlá veta končí až v {t:.1f} s, titulok je v {od} s")
            t = max(t, od)
            k = int(t * SR)
            if k + len(x) > len(stopa):
                raise SystemExit(f"{f['id']}: reč je dlhšia než film")
            stopa[k:k + len(x)] += x
            t += len(x) / SR + 0.15
        with tempfile.TemporaryDirectory() as tmp:
            sf.write(f"{tmp}/rec.wav", stopa, SR)
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{tmp}/rec.wav", "-af", "highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=11", "-ac", "1", "-ar", "24000", "-b:a", "56k", str(KAM / f"{f['id']}.mp3")], check=True)
