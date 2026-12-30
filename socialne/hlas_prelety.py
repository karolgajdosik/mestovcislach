"""Nahovorí 3D prelety mužským hlasom: python3 socialne/hlas_prelety.py [/trencin/ …]  (bez parametra všetky, ktoré sa zmenili)

Texty sú v prelety-hlasy.json: pod adresou obce sú vety podľa zastávky (uvod, cisla, názov pamiatky ako v prelete, koniec),
každá veta je [výslovnosť, titulok]; bez titulku sa zobrazí výslovnosť. Fakty len zo zdrojov uvedených pri obci.
Výstup: public/hlas/prelety/<obec>.mp3 (jeden súbor na obec, len reč) a public/data/prelety-hlasy.json s časmi, podľa ktorých prelet čaká.
Hlas a kontrola prepisom sú zo socialne/hlas.py.
"""
import hashlib
import json
import os
import subprocess
import sys
import tempfile
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import soundfile as sf

import hlas
import hlas_filmy  # noqa: F401  (zjednotí čísla v kontrolnom prepise)
from hlas import CACHE, SR

KOREN = Path(__file__).resolve().parent.parent
KAM = KOREN / "public" / "hlas" / "prelety"
CASY = KOREN / "public" / "data" / "prelety-hlasy.json"

VETY = CACHE / "hlas-vety"
_modely: list = []


def veta(v: list[str]) -> np.ndarray:
    """Hotové vety si pamätá, takže oprava jednej vety nenahráva znova celú obec."""
    f = VETY / f"{hashlib.sha1(v[0].encode()).hexdigest()}.npy"
    if not f.exists():
        if not _modely:
            _modely.extend(hlas.nacitaj_modely())
        x = hlas.povedz(*_modely, v[0], hlas_filmy.cislicou(v[-1]))
        VETY.mkdir(parents=True, exist_ok=True)
        np.save(f, x)
    return np.load(f)


def skus(v: list[str]) -> str | None:
    try:
        veta(v)
    except SystemExit as e:
        return str(e)


if __name__ == "__main__":
    texty = json.loads((KOREN / "socialne" / "prelety-hlasy.json").read_text("utf-8"))
    casy = json.loads(CASY.read_text("utf-8")) if CASY.exists() else {}
    casy = {u: c for u, c in casy.items() if u in texty}
    otlacok = {u: hashlib.sha1(json.dumps(d["vety"], ensure_ascii=False).encode()).hexdigest()[:10] for u, d in texty.items()}
    chcem = sys.argv[1:] or [u for u in texty if casy.get(u, {}).get("v") != otlacok[u]]
    KAM.mkdir(parents=True, exist_ok=True)
    vsetky = [v for u in chcem for vety in texty[u]["vety"].values() for v in vety]
    with ProcessPoolExecutor(int(os.environ.get("SUBEZNE", 2))) as p:
        chyby = [e for e in p.map(skus, vsetky) if e]
    if chyby:
        raise SystemExit("\n".join(chyby))
    for u in chcem:
        nazov, stopa, t, z = u.strip("/").replace("/", "-"), [], 0.0, {}
        print(u, flush=True)
        for kluc, vety in texty[u]["vety"].items():
            od, casti = t, []
            for v in vety:
                casti.append([round(t, 2), v[-1]])
                x = np.concatenate([veta(v), np.zeros(int(SR * 0.28), np.float32)])
                stopa.append(x)
                t += len(x) / SR
            z[kluc] = [round(od, 2), round(t, 2), " ".join(v[-1] for v in vety)] + ([casti] if len(vety) > 3 else [])
            stopa.append(np.zeros(int(SR * 0.3), np.float32))
            t += 0.3
        with tempfile.TemporaryDirectory() as tmp:
            sf.write(f"{tmp}/rec.wav", np.concatenate(stopa), SR)
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{tmp}/rec.wav", "-af", "highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=11", "-ac", "1", "-ar", "24000", "-b:a", "56k", str(KAM / f"{nazov}.mp3")], check=True)
        casy[u] = {"s": f"/hlas/prelety/{nazov}.mp3?v={otlacok[u]}", "v": otlacok[u], "z": z}
        CASY.write_text(json.dumps(casy, ensure_ascii=False, separators=(",", ":")) + "\n", "utf-8")
