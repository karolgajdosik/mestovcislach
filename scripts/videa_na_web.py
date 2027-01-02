"""Menšie kópie schválených videí pre Videozónu: python3 scripts/videa_na_web.py [id …]

Z socialne/{reels,youtube}/<id>/video.mp4 (1080 × 1920) spraví socialne/web/<id>.mp4 (720 × 1280) a do socialne/web/dlzky.json zapíše
dĺžku v sekundách. Hotové preskočí. Na web sa video dostane samo až po zverejnení (src/lib/videa.ts); keď menšia kópia chýba, použije sa
pôvodný súbor. Potrebuje ffmpeg.
"""
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import videa_sklad

SOC = Path(__file__).resolve().parents[1] / "socialne"
WEB = SOC / "web"


def sprav(zdroj: Path) -> tuple[str, int]:
    ciel = WEB / f"{zdroj.parent.name}.mp4"
    if not ciel.exists():
        videa_sklad.zabezpec(zdroj.parent)
        docasny = ciel.with_suffix(".tmp.mp4")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(zdroj), "-vf", "scale=720:1280:flags=lanczos", "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-threads", "2",
                        "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "112k", "-movflags", "+faststart", str(docasny)], check=True)
        docasny.rename(ciel)
    d = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(ciel)], check=True, capture_output=True, text=True).stdout
    return zdroj.parent.name, round(float(d))


def main() -> None:
    WEB.mkdir(exist_ok=True)
    zdroje = []
    for f in sorted([*SOC.glob("reels/*/reel.json"), *SOC.glob("youtube/*/reel.json")]):
        r = json.loads(f.read_text(encoding="utf-8"))
        schvalene = r.get("schvalene") and (r.get("datum") or f.parent.parent.name == "youtube")
        if (f.parent.name in sys.argv[1:]) if sys.argv[1:] else schvalene:
            zdroje.append(f.parent / "video.mp4")
    subor = WEB / "dlzky.json"
    dlzky = json.loads(subor.read_text()) if subor.exists() else {}
    with ThreadPoolExecutor(4) as p:
        dlzky.update(p.map(sprav, zdroje))
    subor.write_text(json.dumps(dict(sorted(dlzky.items())), indent=0) + "\n")
    print(len(zdroje), "videí,", round(sum(f.stat().st_size for f in WEB.glob("*.mp4")) / 1e6), "MB")


if __name__ == "__main__":
    main()
