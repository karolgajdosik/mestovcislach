"""Kvalita všetkého, čo ide von na sociálne siete. Pravidlá sú v socialne/KVALITA.md, tu je ich časť, ktorá sa dá zmerať.

python scripts/kvalita.py              – prejde všetko schválené a ešte nezverejnené (aj zásobu pre YouTube)
python scripts/kvalita.py <id> …       – len vybrané kusy, aj neschválené (pred ukážkou Karolovi)

Volá ju robot tesne pred zverejnením (chybný kus nepustí) aj kontrola PR (chybný kus sa nezaradí). Potrebuje ffmpeg.
Kontrola platí pre každý druh kusu: nový druh musí mať svoj riadok v ROZMERY, inak von nejde.
"""
from __future__ import annotations

import json
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import videa_sklad
import zvuk

ROZMERY = {"prispevok": {(1080, 1350)}, "reel": {(1080, 1920), (1080, 1350)}, "pribeh": {(1080, 1920)}}
DLZKA = {"reel": (3, 90), "pribeh": (3, 60)}  # sekundy; dlhší príbeh Meta neprijme
STOJI = 4.5  # s bez zmeny obrazu; pohyb má byť počas celého videa
TMA, PLOCHY = 40, 30  # najväčší jas a rozdiel jasu (0 až 255), pod ktorým je obraz čierny alebo prázdny; tmavý dizajn s textom je v poriadku
NEDOROBENE = re.compile(r"undefined|\bNaN\b|\bnull\b|\bTODO\b|\bXXX\b|lorem ipsum|\?\?\?|\{\{|\$\{|\[object", re.I)
UMELY_HLAS = "umelá inteligencia"


def druh(w) -> str:
    return "reel" if w.reel else "pribeh" if w.pribeh else "prispevok"


def subory(w, p: dict) -> list[Path]:
    """Presne tie súbory, ktoré pôjdu von."""
    d = w.priecinok / p["id"]
    videa_sklad.zabezpec(d)
    if w.reel:
        return [d / "video.mp4", *(f for f in [d / "video-fb.mp4"] if f.exists())]
    return [d / f"{i + 1}.{'mp4' if w.pribeh and p.get('video') else 'jpg'}" for i in range(p["obrazkov"] if w.pribeh else len(p["popisy"]))]


def ffmpeg(*a: str) -> str:
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostdin", *a, "-f", "null", "-"], capture_output=True, text=True, errors="replace").stderr


def obraz(f: Path) -> list[str]:
    """Prázdny alebo čierny obraz. Pri videu len prvá snímka: tú vidí človek ako prvú."""
    v = ffmpeg("-i", str(f), "-frames:v", "1", "-vf", "scale=270:-2,format=gray,signalstats,metadata=print")
    m = {k: float(x) for k, x in re.findall(r"signalstats\.(YMIN|YMAX)=([\d.]+)", v)}
    if len(m) < 2:
        return ["obraz sa nedá prečítať"]
    return ["obraz je čierny"] if m["YMAX"] < TMA else ["obraz je prázdny"] if m["YMAX"] - m["YMIN"] < PLOCHY else []


def video(f: Path, typ: str) -> list[str]:
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,duration", "-of", "json", str(f)], capture_output=True, text=True)
    stopy = {s["codec_type"]: s for s in json.loads(r.stdout or "{}").get("streams", [])}
    if "video" not in stopy:
        return ["video sa nedá prečítať"]
    v, zle = stopy["video"], []
    dl, (a, b) = float(v["duration"]), map(int, v["r_frame_rate"].split("/"))
    if (v["width"], v["height"]) not in ROZMERY[typ]:
        zle.append(f"rozmer {v['width']} × {v['height']}")
    if v["codec_name"] != "h264" or not 23 < a / b <= 60:
        zle.append(f"formát {v['codec_name']}, {a / b:.0f} snímok za sekundu")
    if not DLZKA[typ][0] <= dl <= DLZKA[typ][1]:
        zle.append(f"dĺžka {dl:.0f} s")
    if c := zvuk.chyba(f):
        zle.append(c)
    elif "audio" in stopy and float(stopy["audio"].get("duration", 0)) < dl - 1:
        zle.append("zvuk skončí skôr ako obraz")
    # Zvyčajne stačia kľúčové snímky (každé 2 s), celé video sa dekóduje, len keď ich je málo alebo keď vyzerajú rovnako.
    def stoji(*a: str) -> tuple[re.Match | None, int]:
        v = ffmpeg(*a, "-i", str(f), "-an", "-vf", f"scale=270:-2,freezedetect=n=0.00001:d={STOJI}")
        return re.search(r"freeze_start: ([\d.]+)", v), int((re.findall(r"frame=\s*(\d+)", v) or [0])[-1])
    rychlo, snimok = stoji("-skip_frame", "nokey")
    if (rychlo or snimok < dl / 2.5) and (m := stoji()[0]):
        zle.append(f"obraz stojí od {float(m[1]):.0f}. sekundy")
    return zle + obraz(f)


def obrazok(f: Path, typ: str) -> list[str]:
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout.strip().strip(",")
    rozmer = tuple(map(int, r.split(","))) if r else (0, 0)
    return ([] if rozmer in ROZMERY[typ] else [f"rozmer {rozmer[0]} × {rozmer[1]}"]) + obraz(f)


def text(w, p: dict) -> list[str]:
    import socialne as s
    if w.pribeh:
        return []
    t, zle = p["text"], []
    if m := NEDOROBENE.search("\n".join([t, p["tagy"], *p.get("popisy", [])])):
        zle.append(f"v texte ostalo „{m[0]}“")
    if len(t.strip()) < 40:
        zle.append("text chýba alebo je prikrátky")
    if not p.get("presny_text") and not re.search(r"zdroj|výpočet", t, re.I):
        zle.append("v texte chýba zdroj údajov")
    if p.get("kreslene") and UMELY_HLAS not in t:
        zle.append("chýba priznanie umelého hlasu")
    if any(len(x.strip()) < 15 for x in p.get("popisy", [])):
        zle.append("obrázok nemá popis pre nevidiacich")
    if p["tagy"].count("#") > 5:
        zle.append("viac ako 5 značiek")
    try:  # text, aký naozaj odíde
        s.text_facebook({"web": w.id}, p)
    except s.Chyba as e:
        zle.append(str(e))
    if a := p.get("anketa"):
        if not 2 <= len(a["moznosti"]) <= 4 or any(not 1 <= len(m) <= 25 for m in a["moznosti"]) or len(s.moznosti_ankety(a)["poll_attachment"]) > 200:
            zle.append("anketa má mať 2 až 4 možnosti do 25 znakov")
        if w.reel and a["otazka"] not in t:
            zle.append("otázka ankety nie je v texte videa")
    if p.get("fb_partner") and not (w.reel and p.get("spoluautori") and str(p["fb_partner"]).isdigit()):
        zle.append("fb_partner (číselné ID stránky) patrí len k videu so spoluautori")
    if len(s.text_instagram({"web": w.id}, p, (p.get("anketa") or {}).get("otazka", ""))) > 2200:
        zle.append("text je pre Instagram pridlhý")
    return zle


def chyby(w, p: dict) -> list[str]:
    """Prečo kus nesmie von; prázdny zoznam = v poriadku."""
    typ, zle = druh(w), text(w, p)
    if w.pribeh and not p.get("video"):
        zle.append("príbeh je len obrázok, nemá hudbu")
    for f in subory(w, p):
        zle += [x if x.startswith(f.name) else f"{f.name}: {x}" for x in (["súbor chýba"] if not f.exists() else video(f, typ) if f.suffix == ".mp4" else obrazok(f, typ))]
    return zle


def cakajuce() -> list[tuple]:
    import socialne as s
    import youtube
    # video Mesta, ktoré už na sieťach vyšlo, ale na YouTube ešte len pôjde, je stále na ceste von
    na_youtube = lambda w, p: w is s.REELS[0] and youtube.moze_ist(p)
    return [(w, p) for w in s.WEBY + s.PRIBEHY + s.REELS + [s.MESTO_DNA] for p in s.nacitaj(w) if p["schvalene"] is True and (not s.hotove(p) or na_youtube(w, p))] \
        + [(youtube.ZASOBA, p) for p in s.nacitaj(youtube.ZASOBA) if p["schvalene"] is True and not p.get("yt")]


def prejdi(kusy: list[tuple]) -> dict[str, list[str]]:
    with ThreadPoolExecutor() as e:
        return {f"{w.priecinok.name}/{p['id']}": c for (w, p), c in zip(kusy, e.map(lambda x: chyby(*x), kusy)) if c}


def main() -> int:
    import sys

    import socialne as s
    chcem = set(sys.argv[1:])
    kusy = [(w, p) for w in s.WEBY + s.PRIBEHY + s.REELS + [s.MESTO_DNA] for p in s.nacitaj(w) if p["id"] in chcem] if chcem else cakajuce()
    zle = prejdi(kusy)
    for k, c in zle.items():
        print(f"ZLE  {k}: {'; '.join(c)}")
    print(f"Skontrolovaných {len(kusy)}, v poriadku {len(kusy) - len(zle)}, chybných {len(zle)}")
    return 1 if zle or (chcem and not kusy) else 0


if __name__ == "__main__":
    raise SystemExit(main())
