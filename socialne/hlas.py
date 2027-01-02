"""Nahovorí videá mužským hlasom: python3 socialne/hlas.py [reels/kam-ide-vlak …]  (bez parametra všetky z hlasy.json)

Texty sú v hlasy.json: zoznam viet [najskorší začiatok v s, výslovnosť, čo má počuť kontrola]. Čísla sa vo výslovnosti píšu slovom.
Každá veta sa prepíše späť na text; keď v prepise chýba číslo z tretieho poľa, skript skončí chybou. Obraz sa neprekóduje, hudba je z vyrob-reels.mjs.
Hlas Supertonic 3 (beží lokálne, licencia OpenRAIL-M): výstup treba priznať, preto text videa končí vetou „Hlas: umelá inteligencia.“
Potrebuje ffmpeg, node a pip install sherpa-onnx numpy soundfile scipy. Modely (asi 700 MB) si stiahne do ~/.cache.
"""
import difflib
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
import sherpa_onnx as so
import soundfile as sf
from scipy.signal import resample_poly

TU = Path(__file__).resolve().parent
CACHE = Path.home() / ".cache"
GITHUB = "https://github.com/k2-fsa/sherpa-onnx/releases/download"
MIX = ("[1]highpass=f=70,aresample=48000,aformat=channel_layouts=stereo,asplit[a][k];[2]volume=0.75[h];"
       "[h][k]sidechaincompress=threshold=0.015:ratio=6:attack=60:release=500[d];[a][d]amix=2:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000[o]")
MUZ, SR, MEDZERA, PRIZNANIE = 6, 44100, 0.2, "Hlas: umelá inteligencia."


def model(znacka: str, nazov: str, kam: str) -> Path:
    d = CACHE / kam / nazov
    if not (d / ".hotovo").exists():
        d.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(["bash", "-o", "pipefail", "-c", 'curl -fsSL "$1" | tar xj -C "$2"', "_", f"{GITHUB}/{znacka}/{nazov}.tar.bz2", str(d.parent)], check=True)
        (d / ".hotovo").touch()
    return d


def nacitaj_modely():
    h, w = model("tts-models", "sherpa-onnx-supertonic-3-tts-int8-2026-05-11", "hlas"), model("asr-models", "sherpa-onnx-whisper-turbo", "prepis-zvuku")
    casti = ["duration_predictor.int8.onnx", "text_encoder.int8.onnx", "vector_estimator.int8.onnx", "vocoder.int8.onnx", "tts.json", "unicode_indexer.bin", "voice.bin"]
    hlas = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(*[str(h / c) for c in casti]), num_threads=2)))
    sluch = so.OfflineRecognizer.from_whisper(encoder=str(w / "turbo-encoder.int8.onnx"), decoder=str(w / "turbo-decoder.int8.onnx"),
                                              tokens=str(w / "turbo-tokens.txt"), language="sk", task="transcribe", num_threads=2)
    return hlas, sluch


def prepis(sluch, x: np.ndarray, sr: int) -> str:
    x = resample_poly(x, 16000, sr).astype(np.float32)
    s = sluch.create_stream()
    s.accept_waveform(16000, np.concatenate([x, np.zeros(16000 * 5, np.float32)]))  # bez ticha na konci prepis odsekne posledné slovo
    sluch.decode_stream(s)
    return s.result.text.strip()


def cisla(t: str) -> list[str]:
    return re.findall(r"\d+(?:,\d+)?", re.sub(r"(?<=\d)[\s\u00a0.](?=\d{3}\b)", "", t))


def povedz(hlas, sluch, vyslovnost: str, cakam: str) -> np.ndarray:
    ciste = lambda t: re.sub(r"[^\w ]", "", t.lower())
    naj = None
    for _ in range(5):
        g = so.GenerationConfig()
        g.sid, g.speed, g.num_steps, g.extra = MUZ, 1.12, 20, {"lang": "sk"}
        x = np.array(hlas.generate(vyslovnost, g).samples, np.float32)
        kde = np.where(np.abs(x) > .01)[0]
        x = x[max(0, kde[0] - 1500):kde[-1] + 4000]
        p = prepis(sluch, x, hlas.sample_rate)
        z = difflib.SequenceMatcher(None, ciste(cakam), ciste(p), False).ratio() - (cisla(p) != cisla(cakam))
        if naj is None or z > naj[0]:
            naj = (z, p, x)
        if z > .97:
            break
    print(f"   {naj[0]:.2f}  {len(naj[2]) / hlas.sample_rate:.1f} s  {naj[1]}", flush=True)
    if naj[0] < .8:
        raise SystemExit(f"Nezrozumiteľné alebo zlé číslo: čakám „{cakam}“")
    return naj[2] * (.09 / np.sqrt((naj[2][np.abs(naj[2]) > .01] ** 2).mean()))


def hudba(kam, dlzka: float) -> None:
    """Schválený hudobný podklad z vyrob-reels.mjs v danej dĺžke."""
    js = ("const fs=require('fs'),s=fs.readFileSync(process.argv[1],'utf8'),f=s.slice(s.indexOf('function hudba'),s.indexOf('// Naraz sa'));"
          "fs.writeFileSync(process.argv[2],new Function(f+';return hudba')()(+process.argv[3],0))")
    subprocess.run(["node", "-e", js, str(TU / "vyrob-reels.mjs"), str(kam), str(dlzka)], check=True)


def ozvuc(hlas, sluch, dir: Path, vety: list) -> None:
    udaje = json.loads((dir / "reel.json").read_text(encoding="utf-8"))
    if any(udaje.get(k) for k in ("fb", "ig", "yt", "spoluautori")):
        raise SystemExit(f"{dir.name}: zverejnené alebo schválené partnerom, nemením")
    video = dir / "video.mp4"
    subprocess.run([sys.executable, str(TU.parent / "scripts/videa_sklad.py"), "stiahni", str(dir)], check=True)
    dlzka = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)], capture_output=True, text=True, check=True).stdout)
    print(dir.name, dlzka, "s")
    stopa, t = np.zeros(int(dlzka * SR), np.float32), 0.0
    for od, vyslovnost, cakam in vety:
        x = povedz(hlas, sluch, vyslovnost, cakam)
        t = max(t, od)
        if t + len(x) / SR > dlzka - .1:
            raise SystemExit(f"{dir.name}: reč je dlhšia než video ({t + len(x) / SR:.1f} s), skráť text")
        k = int(t * SR)
        stopa[k:k + len(x)] += x
        print(f"      {t:.1f} až {t + len(x) / SR:.1f}")
        t += len(x) / SR + MEDZERA
    with tempfile.TemporaryDirectory() as tmp:
        rec, hud, von = f"{tmp}/rec.wav", f"{tmp}/hudba.wav", f"{tmp}/video.mp4"
        sf.write(rec, stopa, SR)
        hudba(hud, dlzka)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-i", rec, "-i", hud, "-filter_complex", MIX, "-map", "0:v:0", "-map", "[o]",
                        "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-t", str(dlzka), "-movflags", "+faststart", von], check=True)
        x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", von, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
        print("   celé s hudbou:", prepis(sluch, x, 16000))
        video.write_bytes(Path(von).read_bytes())
    if PRIZNANIE not in udaje["text"]:
        udaje["text"] += f"\n{PRIZNANIE}"
        (dir / "reel.json").write_text(json.dumps(udaje, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    texty = json.loads((TU / "hlasy.json").read_text(encoding="utf-8"))
    modely = nacitaj_modely()
    for kluc in sys.argv[1:] or texty:
        ozvuc(*modely, TU / kluc, texty[kluc])
