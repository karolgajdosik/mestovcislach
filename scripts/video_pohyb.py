"""Zmeria pohyb, strihy a text vo videu: python scripts/video_pohyb.py <video.mp4> [ďalšie…]

Rovnaké meranie pre sledované profily (socialne_vzhlad.py) aj naše videá, aby sa dali porovnať. Potrebuje ffmpeg, numpy
a tesseract so slovenčinou. Hodnoty vypíše ako JSON, jeden riadok na video:
  strihov_za_min  náhle výmeny celého obrazu (prelínanie sa neráta)
  pohyb           koľko percent plochy sa priemerne viditeľne zmení za 0,2 s, bez strihov
  stoji           percento času, keď sa za 0,2 s zmení menej než 1 % plochy
  text_od         sekunda, v ktorej sa prvýkrát našli aspoň dve slová (None: nikdy); presnosť podľa CASY
  slov_zaciatok   najviac slov naraz v prvých 3 sekundách; slov_bezne: medián počas videa
Polia s príponou _3s sú len za prvé 3 sekundy. Text číta stroj a ozdobné písmo môže minúť, počty slov sú približné.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from statistics import median

import numpy as np

FPS, S, V, KROK = 10, 72, 128, 2
NAJDLHSIE = 180
ZMENA, STRIH, STRIH_TMA, STATIE = 12, 0.10, 0.025, 0.01  # v tmavom videu je aj úplná výmena obrazu malý rozdiel, preto sa berie aj pomer k jasu
CASY = (0, 0.5, 1, 1.5, 2, 2.5, 3)
TEXTOV = 12


def dlzka(video: Path) -> float:
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)], capture_output=True, text=True, check=True, timeout=30)
    return min(float(r.stdout.strip()), NAJDLHSIE)


def snimky(video: Path) -> np.ndarray:
    r = subprocess.run(["ffmpeg", "-v", "error", "-threads", "1", "-t", str(NAJDLHSIE), "-i", str(video), "-vf", f"fps={FPS},scale={S}:{V}:flags=area", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                       capture_output=True, check=True, timeout=120)
    return np.frombuffer(r.stdout, np.uint8).reshape(-1, V, S, 3).astype(np.int16)


def strihy(f: np.ndarray) -> list[int]:
    """Poradie snímok, kde sa obraz naraz vymenil: veľký rozdiel, ktorý výrazne prevyšuje okolie (rýchly let kamery nie je strih)."""
    d = np.abs(np.diff(f, axis=0)).mean(axis=(1, 2, 3)) / 255
    jas, von = f.mean(axis=(1, 2, 3)) / 255, []
    for i, x in enumerate(d):
        okolie = np.concatenate([d[max(0, i - 5):i], d[i + 1:i + 6]])
        pomerne = x / max(0.02, (jas[i] + jas[i + 1]) / 2)
        if (x > STRIH or (x > STRIH_TMA and pomerne > 0.25)) and (not len(okolie) or x > 3 * np.median(okolie) + 0.01) and (not von or i + 1 - von[-1] > 2):
            von.append(i + 1)
    return von


def pohyb(f: np.ndarray, rezy: list[int]) -> np.ndarray:
    """Podiel plochy zmenenej za 0,2 s pre každú snímku; dvojice cez strih sú NaN."""
    p = (np.abs(f[KROK:] - f[:-KROK]).max(axis=3) > ZMENA).mean(axis=(1, 2)).astype(float)
    for r in rezy:
        p[max(0, r - KROK):r] = np.nan
    return p


def slova(video: Path, cas: float) -> int:
    o = subprocess.run(["ffmpeg", "-v", "error", "-threads", "1", "-ss", str(cas), "-i", str(video), "-frames:v", "1", "-vf", "scale=720:-2", "-f", "image2pipe", "-c:v", "png", "-"], capture_output=True, timeout=60).stdout
    if not o:
        return 0
    r = subprocess.run(["tesseract", "-", "-", "-l", "slk+eng", "--psm", "11", "tsv"], input=o, capture_output=True, timeout=60, env={**os.environ, "OMP_THREAD_LIMIT": "1"}, check=True).stdout.decode("utf-8", "replace")
    n = 0
    for riadok in r.splitlines()[1:]:
        p = riadok.split("\t")
        if len(p) == 12 and float(p[10]) >= 70 and sum(z.isalnum() for z in p[11]) >= 3 and int(p[9]) >= 16:
            n += 1
    return n


def cisla(p: np.ndarray) -> tuple[float | None, int | None]:
    p = p[~np.isnan(p)]
    return (round(float(p.mean()) * 100, 1), round(float((p < STATIE).mean()) * 100)) if len(p) else (None, None)


def zmeraj(video: Path) -> dict:
    f, d = snimky(video), dlzka(video)
    rezy = strihy(f)
    p = pohyb(f, rezy)
    casy = [c for c in CASY if c < d - 0.1]
    casy += [round(c, 1) for c in np.linspace(4, d - 0.5, TEXTOV)] if d > 5 else []
    slov = [slova(video, c) for c in casy]
    (vsetko, stoji), (zaciatok, stoji3) = cisla(p), cisla(p[:3 * FPS])
    return {"dlzka": round(d, 1), "strihov": len(rezy), "strihov_za_min": round(len(rezy) / d * 60, 1), "prvy_strih": round(rezy[0] / FPS, 1) if rezy else None,
            "pohyb": vsetko, "stoji": stoji, "pohyb_3s": zaciatok, "stoji_3s": stoji3,
            "text_od": next((c for c, n in zip(casy, slov) if n >= 2), None), "slov_zaciatok": max((n for c, n in zip(casy, slov) if c <= 3), default=0), "slov_bezne": median(slov) if slov else 0}


def main() -> int:
    with ThreadPoolExecutor(os.cpu_count()) as ex:
        for v, r in zip(sys.argv[1:], ex.map(lambda v: zmeraj(Path(v)), sys.argv[1:])):
            print(json.dumps({"video": v, **r}, ensure_ascii=False), flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
