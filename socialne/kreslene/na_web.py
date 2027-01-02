"""Schválený kreslený príbeh na úvod Doplatkov alebo Faktickej: python3 socialne/kreslene/na_web.py <id> …
Po zmene kalendára `na_web.py --casy` prepíše v oboch repozitároch len časy zobrazenia podľa reel.json.

Do vedľajšieho repozitára uloží menšie video, obal, titulky a záznam vo videa.json. Na webe sa video ukáže samo
v deň zverejnenia o 15:30 (druhé video dňa o 19:30), keď už vyšlo na sieťach. Spúšťa sa po `vyrob.py <id> video`, zmena ide cez PR v tom repozitári.
"""
import json
import subprocess
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

TU = Path(__file__).resolve().parent
WEBY = {"doplatky": ("doplatkyliekov", "site/videa", "data/videa.json"), "fakticka": ("faktickapoznamka", "public/videa", "src/videa.json")}


def cas(s: float) -> str:
    return f"{int(s // 60):02d}:{s % 60:06.3f}"


def od(reel: dict) -> str:
    return datetime.fromisoformat(f"{reel['datum']}T{'19:30' if reel.get('cas') else '15:30'}").replace(tzinfo=ZoneInfo("Europe/Bratislava")).isoformat()


def uloz(zoznam: Path, videa: list[dict]) -> None:
    videa.sort(key=lambda v: v["od"], reverse=True)
    zoznam.write_text(json.dumps(videa, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def casy() -> None:
    for web, (repo, _, zoznam) in WEBY.items():
        zoznam = TU.parents[2] / repo / zoznam
        videa = json.loads(zoznam.read_text(encoding="utf-8"))
        for v in videa:
            reel = json.loads((TU.parent / f"reels-{web}" / v["id"] / "reel.json").read_text(encoding="utf-8"))
            if not reel["datum"]:
                raise SystemExit(f"{v['id']}: nemá dátum")
            v["od"] = od(reel)
        uloz(zoznam, videa)
        print(web, len(videa), "videí")


def na_web(ident: str) -> None:
    from vyrob import PRACA  # potrebuje knižnice na hlas, --casy ich nepotrebuje
    p = json.loads((TU / f"pribehy/{ident}.json").read_text(encoding="utf-8"))
    if p["web"] not in WEBY:
        raise SystemExit(f"{ident}: video webu {p['web']} sem nepatrí")
    zdroj = TU.parent / f"reels-{p['web']}" / ident
    reel = json.loads((zdroj / "reel.json").read_text(encoding="utf-8"))
    if not (reel["schvalene"] and reel["datum"]):
        raise SystemExit(f"{ident}: ešte nie je schválené")
    repo, kam, zoznam = WEBY[p["web"]]
    koren = TU.parents[2] / repo
    kam, zoznam = koren / kam, koren / zoznam
    kam.mkdir(exist_ok=True)
    subprocess.run([sys.executable, str(TU.parents[1] / "scripts/videa_sklad.py"), "stiahni", str(zdroj)], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(zdroj / "video.mp4"), "-vf", "scale=720:1280:flags=lanczos", "-c:v", "libx264", "-preset", "slow", "-crf", "26",
                    "-c:a", "aac", "-b:a", "112k", "-movflags", "+faststart", str(kam / f"{ident}.mp4")], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(zdroj / "obal.jpg"), "-vf", "scale=540:-1:flags=lanczos", "-q:v", "4", str(kam / f"{ident}.jpg")], check=True)
    c = json.loads((PRACA / ident / "cas.json").read_text())
    titulky = [f"{cas(z)} --> {cas(k + .2)}\n{v[1]}" for z, k, v in zip(c["zac"], c["kon"], p["vety"])]
    (kam / f"{ident}.vtt").write_text("WEBVTT\n\n" + "\n\n".join(titulky) + "\n", encoding="utf-8")
    videa = [v for v in (json.loads(zoznam.read_text(encoding="utf-8")) if zoznam.exists() else []) if v["id"] != ident]
    videa.append({"id": ident, "nazov": p["nazov"], "od": od(reel), "dlzka": round(c["dl"])})
    uloz(zoznam, videa)
    print(ident, od(reel), round((kam / f"{ident}.mp4").stat().st_size / 1e6, 1), "MB")


if __name__ == "__main__":
    if sys.argv[1:] == ["--casy"]:
        casy()
    else:
        for ident in sys.argv[1:]:
            na_web(ident)
