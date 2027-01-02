"""Hotové videá (reels, youtube, filmy) sú v repozitári mesto-videa, aby ich nasadenie webu a robot nesťahovali všetky.

python scripts/videa_sklad.py uloz [priečinok …]     – nové alebo zmenené videá skopíruje do ../mesto-videa a zapíše ich odtlačky; potom treba commit v oboch
python scripts/videa_sklad.py stiahni <priečinok> …  – video kusu stiahne na jeho miesto (napr. socialne/reels/obce-od-1993)
python scripts/videa_sklad.py over [--zmenene]       – každé video má odtlačok a správny tvar; --zmenene aj stiahne videá, ktorým sa odtlačok v poslednom commite zmenil

Vedľa videa je `video.mp4.json` s odtlačkom (git blob), veľkosťou a rozmermi. Podľa neho sa stiahnutý súbor overí, takže von ide presne schválené video.
"""
from __future__ import annotations

import hashlib
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import requests

KOREN = Path(__file__).resolve().parent.parent
SOC = KOREN / "socialne"
SKLAD = KOREN.parent / "mesto-videa"
RAW = "https://raw.githubusercontent.com/karolgajdosik"
PRIECINKY = ("reels", "reels-doplatky", "reels-fakticka", "youtube", "filmy")
MENA = ("video.mp4", "video-fb.mp4")


class ChybaSkladu(RuntimeError):
    pass


def odtlacok(data: bytes) -> str:
    return hashlib.sha1(b"blob %d\0" % len(data) + data).hexdigest()


def zapis(video: Path) -> Path:
    return video.with_name(video.name + ".json")


def udaje(video: Path) -> dict | None:
    f = zapis(video)
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else None


def adresa(video: Path) -> str:
    return f"{RAW}/mesto-videa/main/{video.relative_to(SOC).as_posix()}"


def v_gite(video: Path) -> str:
    """Odtlačok videa, ktoré je ešte priamo v tomto repozitári (aj keď sa nestiahlo na disk); prázdny text = nie je tu."""
    r = subprocess.run(["git", "ls-files", "-s", "--", str(video)], cwd=KOREN, capture_output=True, text=True)
    return r.stdout.split()[1] if r.stdout else ""


def ma(video: Path) -> bool:
    return video.exists() or zapis(video).exists() or bool(v_gite(video))


def zdroje(video: Path) -> list[tuple[str, str]]:
    """(adresa, očakávaný odtlačok). Sklad sa preskočí, keď je v tomto repozitári novšia verzia, než sa doň uložila."""
    u, tu = udaje(video), v_gite(video)
    von = [(adresa(video), u["blob"])] if u and tu in ("", u["blob"]) else []
    if tu:
        commit = subprocess.run(["git", "rev-parse", "HEAD"], cwd=KOREN, check=True, capture_output=True, text=True).stdout.strip()
        von.append((f"{RAW}/mestovcislach/{commit}/{video.relative_to(KOREN).as_posix()}", tu))
    return von


def stiahni(video: Path) -> str:
    """Stiahne a overí video, vráti adresu, z ktorej je (tú istú dostane Instagram)."""
    dovody = []
    for url, blob in zdroje(video):
        try:
            r = requests.get(url, timeout=120)
            if r.ok and odtlacok(r.content) == blob:
                docasny = video.with_suffix(".cast")
                docasny.write_bytes(r.content)
                docasny.replace(video)
                print(f"{video.parent.name}/{video.name}: z {url.split('/')[4]}")
                return url
            dovody.append(f"{url.split('/')[4]}: {'iný obsah' if r.ok else r.status_code}")
        except requests.RequestException as e:
            dovody.append(f"{url.split('/')[4]}: {type(e).__name__}")
    raise ChybaSkladu(f"{video.parent.name}/{video.name} sa nedá stiahnuť ({'; '.join(dovody) or 'nemá odtlačok'})")


def zabezpec(priecinok: Path) -> None:
    """Chýbajúce videá kusu stiahne na ich miesto. Keď to nejde, súbor ostane chýbať a kontrola kvality kus nepustí."""
    if priecinok.parent.parent != SOC or priecinok.parent.name not in PRIECINKY:
        return
    for m in MENA:
        v = priecinok / m
        if not v.exists() and ma(v):
            try:
                stiahni(v)
            except ChybaSkladu as e:
                print(f"::warning::{e}")


def verejna(video: Path) -> str:
    """Adresa pre Instagram: prvá, na ktorej je naozaj toto video. Keď nie je ani jedna, prázdny text (robot ho potom nahrá priamo)."""
    nase = odtlacok(video.read_bytes()) if video.exists() else None
    for url, blob in zdroje(video):
        try:
            if nase in (None, blob) and odtlacok(requests.get(url, timeout=120).content) == blob:
                return url
        except requests.RequestException:
            pass
    return ""


def rozmery(video: Path) -> tuple[int, int]:
    import youtube
    return youtube.pomer(video.read_bytes())


def vsetky() -> list[Path]:
    """Všetky videá, ktoré majú byť v sklade: každý kus má video.mp4, niektoré aj video-fb.mp4."""
    return [f.with_name(m) for p in PRIECINKY for f in sorted(SOC.glob(f"{p}/*/reel.json")) for m in MENA if m == "video.mp4" or ma(f.with_name(m))]


def uloz(kusy: list[Path]) -> int:
    if not (SKLAD / ".git").exists():
        raise SystemExit(f"Chýba {SKLAD}, najprv ho naklonuj (karolgajdosik/mesto-videa)")
    n = 0
    for v in vsetky():
        if kusy and v.parent.resolve() not in kusy or not v.exists():
            continue
        data = v.read_bytes()
        s, v_ = rozmery(v)
        u = {"blob": odtlacok(data), "bajty": len(data), "sirka": s, "vyska": v_}
        ciel = SKLAD / v.relative_to(SOC)
        if u != udaje(v):
            zapis(v).write_text(json.dumps(u) + "\n", encoding="utf-8")
            n += 1
        if not ciel.exists() or ciel.read_bytes() != data:
            ciel.parent.mkdir(parents=True, exist_ok=True)
            ciel.write_bytes(data)
    print(f"{n} nových alebo zmenených odtlačkov. Najprv commit a push v {SKLAD}, potom tu.")
    return 0


def nesedi(video: Path) -> str:
    u = udaje(video)
    if not u:
        return "" if v_gite(video) else "chýba video aj odtlačok, spusti python scripts/videa_sklad.py uloz"
    if v_gite(video) not in ("", u["blob"]):
        return ""  # novšia verzia je zatiaľ priamo tu a robot vezme ju
    film = video.parent.parent.name == "filmy"
    if u["bajty"] >= (100_000_000 if film else 20_000_000):
        return "video je priveľké"
    if video.exists() and odtlacok(video.read_bytes()) != u["blob"]:
        return "video sa líši od uloženého, spusti python scripts/videa_sklad.py uloz"
    return ""


def over(zmenene: bool) -> int:
    zle = [f"{v.relative_to(SOC)}: {c}" for v in vsetky() if (c := nesedi(v))]
    if zmenene:
        r = subprocess.run(["git", "diff", "--name-only", "--diff-filter=AM", "HEAD^1", "HEAD", "--", "socialne"], cwd=KOREN, check=True, capture_output=True, text=True).stdout.split("\n")
        nove = [KOREN / x[:-5] for x in r if x.endswith(".mp4.json") and not v_gite(KOREN / x[:-5])]  # čo je ešte aj tu, má poistku

        def skus(v: Path) -> str:
            try:
                stiahni(v)
                return ""
            except ChybaSkladu as e:
                return str(e)
        with ThreadPoolExecutor(8) as p:
            zle += filter(None, p.map(skus, nove))
    print("\n".join(zle) or "Videá a odtlačky sedia.")
    return bool(zle)


def main() -> int:
    a = sys.argv[1:]
    if a[:1] == ["uloz"]:
        return uloz([Path(x).resolve() for x in a[1:]])
    if a[:1] == ["over"]:
        return over("--zmenene" in a)
    if a[:1] == ["stiahni"] and a[1:]:
        for x in a[1:]:
            zabezpec(Path(x).resolve())
        return 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
