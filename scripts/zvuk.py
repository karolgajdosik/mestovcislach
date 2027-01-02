"""Bude video počuť aj z mobilu? Potrebuje ffmpeg.

python scripts/zvuk.py [video.mp4 …]   – bez parametra všetky schválené a ešte nezverejnené videá

Reproduktor mobilu basy takmer nezahrá, preto nestačí, že video má zvukovú stopu: meria sa hlasitosť nad 400 Hz.
Videá s hlasom majú okolo -23 dB, samotný hudobný podklad z vyrob-reels.mjs -33 až -37 dB a na mobile znie ako ticho (29. 12. 2026).
"""
from __future__ import annotations

import re
import subprocess
from pathlib import Path

import videa_sklad

MINIMUM = -29.0  # dB nad 400 Hz
FILTER = "highpass=f=400:p=2,highpass=f=400:p=2,volumedetect"


def hlasitost(video: Path) -> float | None:
    """Priemerná hlasitosť nad 400 Hz v dB; None = video nemá zvukovú stopu."""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostdin", "-i", str(video), "-map", "0:a:0?", "-map", "0:v:0", "-c:v", "copy", "-af", FILTER, "-f", "null", "-"],
                       capture_output=True, text=True, errors="replace")
    if r.returncode:
        if "Audio:" not in r.stderr and "Video:" in r.stderr:
            return None
        raise RuntimeError(f"ffmpeg nezmeral {video.name}: {r.stderr[-200:]}")
    m = re.search(r"mean_volume: (-?[\d.]+|-inf) dB", r.stderr)
    return float(m[1]) if m else None


def chyba(video: Path) -> str:
    """Prečo video nesmie von; prázdny text = zvuk je v poriadku."""
    h = hlasitost(video)
    if h is None:
        return f"{video.name} nemá zvuk"
    return f"{video.name} na mobile nepočuť ({h:.0f} dB nad 400 Hz, treba aspoň {MINIMUM:.0f})" if h < MINIMUM else ""


def subory(priecinok: Path) -> list[Path]:
    """Video pre Instagram a prípadné osobitné pre Facebook, pri príbehu všetky jeho časti."""
    videa_sklad.zabezpec(priecinok)
    return [f for f in (priecinok / "video.mp4", priecinok / "video-fb.mp4") if f.exists()] + sorted(priecinok.glob("[0-9].mp4"))


def main() -> int:
    import sys

    import socialne as s
    videa = [Path(a) for a in sys.argv[1:]] or [f for w in s.REELS + s.PRIBEHY for p in s.nacitaj(w) if p["schvalene"] is True and not s.hotove(p) for f in subory(w.priecinok / p["id"])]
    zle = 0
    for v in videa:
        c = chyba(v)
        zle += bool(c)
        print(f"{'ZLE' if c else 'ok '}  {hlasitost(v)} dB  {v.parent.name}/{v.name}")
    return 1 if zle else 0


if __name__ == "__main__":
    raise SystemExit(main())
