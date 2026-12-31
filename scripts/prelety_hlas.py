"""Nahovorí prelety obcí mužským hlasom: python scripts/prelety_hlas.py <kód …> alebo --cast i/n  (texty sú v data/prelety-obce.json)

Výstup: public/hlas/obce/<kód>.m4a a data/prelety-hlas/<kód>.json ([začiatok, koniec] každej vety v sekundách, prvá je úvod).
Hotová nahrávka s rovnakým textom sa nerobí znova. Každá obec sa celá prepíše späť na text; keď nesedí, zlé vety sa nahrajú znova.
Hlas: Supertonic 3 (socialne/hlas.py), beží lokálne a zadarmo. V prelete musí byť priznanie „Hlas: umelá inteligencia“.
"""
import difflib
import hashlib
import json
import re
import subprocess
import sys
import time
from pathlib import Path

import numpy as np

K = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(K / "socialne"))
sys.path.insert(0, str(K / "scripts"))
import hlas  # noqa: E402
import sherpa_onnx as so  # noqa: E402
from prelety_hlas_kody import MESTSKE_CASTI  # noqa: E402

SR, POKUSOV = 44100, 4
ZVUK, CASY = K / "public/hlas/obce", K / "data/prelety-hlas"


def vety(o: dict, pam: list) -> list[tuple[str, str]]:
    """(výslovnosť, čo má počuť kontrola)"""
    if o["kod"] == "0":
        return [("Viac o obci nájdete na stránke mesto v číslach.",) * 2]
    if o["kod"] == "599981":
        o = {**o, "uvod": "Košice. Metropola východného Slovenska."}
    druh = "Mesto" if o.get("mesto") else "Obec"
    u = f"{o['nazov']}. " + ("Okresné mesto." if druh == "Mesto" and o["okres"] == o["nazov"] else f"{druh} v okrese {o['okres']}.")
    u = o.get("uvod", u)
    return [(u, u)] + [(p["h"], p["t"] if o["kod"] in ("599981", "524140") else f"{p['n']} {p['t'][0].lower()}{p['t'][1:]}") for p in pam]


ciste = lambda t: re.sub(r"[^\w]", "", t.lower().replace("ľ", "l").replace("í", "i").replace("ý", "i").replace("y", "i").replace("á", "a").replace("é", "e").replace("ä", "e"))  # noqa: E731


def povedz(A, text: str) -> np.ndarray:
    g = so.GenerationConfig()
    g.sid, g.speed, g.num_steps, g.extra = hlas.MUZ, 1.03, 32, {"lang": "sk"}
    x = np.array(A.generate(text, g).samples, np.float32)
    w = np.where(np.abs(x) > .01)[0]
    x = x[max(0, w[0] - 1500):w[-1] + 5000]
    return x * (.09 / np.sqrt((x[np.abs(x) > .01] ** 2).mean()))


def zhoda(B, x, cakam: str) -> tuple[float, str]:
    p = hlas.prepis(B, x, SR)
    return difflib.SequenceMatcher(None, ciste(cakam), ciste(p), False).ratio() - .5 * (hlas.cisla(p) != hlas.cisla(cakam)), p


def obec(A, B, o: dict, pam: list) -> float | None:
    V = vety(o, pam)
    zn = hashlib.sha1("|".join(v[0] for v in V).encode()).hexdigest()[:10]
    fz, fc = ZVUK / f"{o['kod']}.m4a", CASY / f"{o['kod']}.json"
    if fz.exists() and fc.exists() and json.loads(fc.read_text())["text"] == zn:
        return None
    X = [povedz(A, v[0]) for v in V]
    ticho = np.zeros(int(.45 * SR), np.float32)
    spolu = lambda: np.concatenate([y for x in X for y in (x, ticho)])  # noqa: E731
    z, p = zhoda(B, spolu(), " ".join(v[1] for v in V)) if len(spolu()) < 28 * SR else (0, "")
    if z < .95:  # presne nájsť zlú vetu
        z = 1.0
        for i, v in enumerate(V):
            naj = (*zhoda(B, X[i], v[1]), X[i])
            for _ in range(POKUSOV):
                if naj[0] > .93:
                    break
                y = povedz(A, v[0])
                q = (*zhoda(B, y, v[1]), y)
                naj = max(naj, q, key=lambda a: a[0])
            X[i], z = naj[2], min(z, naj[0])
            if naj[0] < .85:
                print("SLABE", o["kod"], o["nazov"], round(naj[0], 2), v[0], "=>", naj[1], flush=True)
    t, c = 0.0, []
    for x in X:
        c.append([round(t, 2), round(t + len(x) / SR, 2)])
        t += len(x) / SR + .45
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=9", "-ar", "44100", "-c:a", "aac", "-b:a", "56k", "-movflags", "+faststart", str(fz)], input=spolu().tobytes(), check=True)
    fc.write_text(json.dumps({"text": zn, "vety": c, "zhoda": round(z, 2)}, separators=(",", ":")))
    return t


if __name__ == "__main__":
    P = json.loads((K / "data/prelety-obce.json").read_text(encoding="utf-8"))["obce"]
    Z = sorted((o for o in json.loads((K / "data/obce/zoznam.json").read_text(encoding="utf-8"))["obce"] + MESTSKE_CASTI if o["kod"] in P), key=lambda o: -o["obyvatelia"])
    mesta = set(json.loads((K / "data/obce/mesta-statut.json").read_text(encoding="utf-8"))["kody"])
    for o in Z:
        o["mesto"] = o["kod"] in mesta
    if sys.argv[1] == "--cast":
        i, n = map(int, sys.argv[2].split("/"))
        Z = Z[i::n]
    elif sys.argv[1] == "--prve":
        i, n, kolko = int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
        Z = Z[:kolko][i::n]
    else:
        Z = [o for o in Z if o["kod"] in sys.argv[1:]] + ([{"kod": "0", "nazov": "", "okres": ""}] if "0" in sys.argv[1:] else [])
    ZVUK.mkdir(parents=True, exist_ok=True)
    CASY.mkdir(parents=True, exist_ok=True)
    A, B = hlas.nacitaj_modely()
    t0, sek, n = time.time(), 0.0, 0
    for o in Z:
        s = obec(A, B, o, P.get(o["kod"], []))
        if s:
            sek, n = sek + s, n + 1
    print(f"HOTOVO {n} obcí, {sek:.0f} s reči za {time.time() - t0:.0f} s")
