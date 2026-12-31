"""Kreslený príbeh s hlasom: python3 socialne/kreslene/vyrob.py <id> hlas|snimky [čas …]|video

hlas    nahovorí vety z pribehy/<id>.json, overí ich prepisom a uloží zvuk a časy do pracovného priečinka
snimky  kontrolné snímky v zadaných sekundách (pred celým videom ich treba vždy pozrieť)
video   vykreslí celé video (asi 5 minút) a uloží ho do socialne/reels[-web]/<id>/ ako neschválené
"""
import json
import os
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

TU = Path(__file__).resolve().parent
sys.path.insert(0, str(TU.parent))
import hlas as h  # noqa: E402

PRACA = Path(os.environ.get("KRESLENE", "/tmp/kreslene"))
PAUZA, ZAVER = .28, 1.7


def nahovor(p: dict, kam: Path) -> None:
    modely, x, zac, kon, t = h.nacitaj_modely(), [], [], [], .3
    for vyslovnost, cakam, *pauza in p["vety"]:
        v = h.povedz(*modely, vyslovnost, cakam)
        t += pauza[0] if pauza else 0
        zac.append(round(t, 3))
        x.append(v)
        t += len(v) / h.SR
        kon.append(round(t, 3))
        t += PAUZA
    dl = round((t + ZAVER) * 30) / 30
    stopa = np.zeros(int(dl * h.SR), np.float32)
    for z, v in zip(zac, x):
        stopa[int(z * h.SR):int(z * h.SR) + len(v)] += v
    sf.write(kam / "rec.wav", stopa, h.SR)
    e = np.array([np.sqrt((stopa[int(f / 30 * h.SR):int((f + 1) / 30 * h.SR)] ** 2).mean()) for f in range(int(dl * 30))])
    e = np.convolve(np.clip(e / np.percentile(e[e > .01], 85), 0, 1), [.25, .5, .25], "same")
    (kam / "cas.json").write_text(json.dumps({"dl": dl, "zac": zac, "kon": kon, "env": [round(float(v), 3) for v in e]}))
    print(p["id"], dl, "s", zac)


def zloz(p: dict, kam: Path) -> None:
    dl = json.loads((kam / "cas.json").read_text())["dl"]
    ciel = TU.parent / ("reels" if p["web"] == "mesto" else f"reels-{p['web']}") / p["id"]
    ciel.mkdir(parents=True, exist_ok=True)
    stary = json.loads((ciel / "reel.json").read_text(encoding="utf-8")) if (ciel / "reel.json").exists() else {}
    if stary.get("fb") or stary.get("ig"):
        raise SystemExit(f"{p['id']}: už zverejnené, nemením")
    h.hudba(kam / "hudba.wav", dl)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", "30", "-i", str(kam / "fr/%04d.jpg"), "-i", str(kam / "rec.wav"), "-i", str(kam / "hudba.wav"),
                    "-filter_complex", h.MIX + ";[0]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[v]", "-map", "[v]", "-map", "[o]", "-c:v", "libx264", "-preset", "slow", "-crf", "23",
                    "-x264-params", "keyint=60:open-gop=0", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
                    "-c:a", "aac", "-b:a", "160k", "-t", str(dl), "-movflags", "+faststart", str(ciel / "video.mp4")], check=True)
    (ciel / "obal.jpg").write_bytes((kam / f"fr/{round(p['nahlad'] * 30):04d}.jpg").read_bytes())
    text = p["text"] if h.PRIZNANIE in p["text"] else f"{p['text']}\n{h.PRIZNANIE}"
    udaje = {**stary, "id": p["id"], "datum": stary.get("datum"), "schvalene": stary.get("schvalene", False) and stary.get("text") == text, "nahlad_ms": round(p["nahlad"] * 1000),
             "text": text, "tagy": p["tagy"], "tema": p["tema"], "kreslene": True, **({"yt_nazov": p["yt_nazov"]} if "yt_nazov" in p else {}), "fb": None, "ig": None}
    (ciel / "reel.json").write_text(json.dumps(udaje, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    zvuk = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(ciel / "video.mp4"), "-map", "0:a", "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
    print(ciel, round((ciel / "video.mp4").stat().st_size / 1e6, 1), "MB", next(r.split("] ")[1] for r in zvuk.splitlines() if "mean_volume" in r))


if __name__ == "__main__":
    ident, krok, *casy = sys.argv[1:]
    pribeh = {"id": ident, **json.loads((TU / f"pribehy/{ident}.json").read_text(encoding="utf-8"))}
    praca = PRACA / ident
    praca.mkdir(parents=True, exist_ok=True)
    if krok == "hlas":
        nahovor(pribeh, praca)
    else:
        subprocess.run(["node", str(TU / "snimky.mjs"), ident, str(praca), *casy], check=True)
        if krok == "video":
            zloz(pribeh, praca)
