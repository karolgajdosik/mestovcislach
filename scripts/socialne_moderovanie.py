"""Skrývanie hrubých nadávok a spamu v komentároch pod našimi príspevkami (pravidlá schválil majiteľ 1. 1. 2027).

Nič sa nemaže, len skrýva, a každý komentár najviac raz: keď ho majiteľ znova zobrazí, robot ho už nechá tak.
Keby naraz vyhovelo pravidlám viac než NAJVIAC_NARAZ komentárov, neskryje sa ani jeden a ohlási sa to.
Repozitár aj logy sú verejné: mená ani texty komentárov sa nevypisujú, v stave je len odtlačok ID.
Skrývať treba povolenia pages_manage_engagement a instagram_manage_comments; bez nich sa len zapíše, čo by sa skrylo.
"""
from __future__ import annotations

import hashlib
import json
import re
import unicodedata
from collections import Counter
from pathlib import Path

import socialne as s

NAJVIAC_NARAZ = 5
PAMAT = 3000  # odtlačkov

# Celé slová aj tvary; text je predtým bez diakritiky a malými písmenami.
NADAVKY = [r"kokot\w*", r"\w*jeba\w*", r"\w*jebn\w*", r"jebo\w*", r"jeb", r"pic[aeiu]", r"picou", r"picovin\w*", r"picus\w*", r"kurv\w*", r"skurv\w*",
           r"curak\w*", r"zmrd\w*", r"\w*mrdat", r"vymrdan\w*", r"kkt\w{0,2}", r"buzerant\w*", r"chuj\w*", r"hajz(?:el|l\w*)"]
# Hrubšie slová, ktoré ľudia bežne použijú aj v kritike: nikdy neskryť, len ukázať Karolovi.
DRSNE = [r"debil\w*", r"idiot\w*", r"kreten\w*", r"hovn\w*", r"srack\w*", r"riti", r"blbec\w*", r"hlupak\w*"]
SPAM = [r"(?:napis|pis|kontaktuj|ozvi sa|contact|write|text|message)\w*.{0,40}(?:whats ?app|telegram|viber)", r"(?:wa\.me|t\.me|bit\.ly|tinyurl\.com)/",
        r"(?:rychl|vyhodn|sukromn|nebankov)\w* (?:pozick|uver)\w*.{0,60}(?:kontakt|e-?mail|volajte|napis|@)", r"(?:bitcoin|krypto|crypto|forex)\w*.{0,60}(?:zarob|zisk|invest|profit|earn)\w*",
        r"(?:zarob|earn)\w*.{0,40}(?:z domu|denne|from home|per day|a day)", r"(?:online )?(?:casino|kasino).{0,40}(?:bonus|zadarmo|free)", r"(?:vyhrali ste|you (?:have )?won|claim your)\b"]
ODKAZ = r"(?:https?://|www\.)\S+"


def rovno(t: str) -> str:
    t = "".join(c for c in unicodedata.normalize("NFD", t.lower()) if not unicodedata.combining(c))
    return re.sub(r"(?<=[a-z])[0](?=[a-z])", "o", t)


def posud(text: str, opakovane: int = 0) -> tuple[str, str]:
    """("skryt" | "pozriet" | "nechat", dôvod). Kritika sa neskrýva: drsné slovo a bežný odkaz sa len ukážu majiteľovi."""
    t = rovno(text)
    for p in SPAM:
        if m := re.search(p, t, re.S):
            return "skryt", "spam: " + m[0][:50]
    bez = re.sub(ODKAZ, " ", t)
    for p in NADAVKY:
        if m := re.search(rf"(?<!\w){p}(?!\w)", bez):
            return "skryt", "nadávka: " + m[0]
    if opakovane >= 3 and re.search(ODKAZ, t):
        return "skryt", "spam: rovnaký text s odkazom aspoň trikrát"
    for p in DRSNE:
        if m := re.search(rf"(?<!\w){p}(?!\w)", bez):
            return "pozriet", "drsné slovo: " + m[0]
    if re.search(ODKAZ, t):
        return "pozriet", "odkaz"
    return "nechat", ""


def odtlacok(k: dict) -> str:
    return hashlib.sha256(f"{k['siet']}:{k['id']}".encode()).hexdigest()[:20]


def nacitaj(subor: Path) -> list[str]:
    try:
        return json.loads(subor.read_text(encoding="utf-8"))
    except FileNotFoundError:
        return []


def moderuj(tajne: dict, tokeny: dict, skryte: list[str]) -> tuple[list[str], list[str]]:
    """Posúdi komentáre všetkých webov, doplní im pole `pravidlo` a skryje, čo treba. Vráti nový zoznam odtlačkov a správy do logu."""
    na_skrytie, spravy, uz = [], [], set(skryte)
    for web, d in tajne.items():
        cudzie = [k for siete in d.get("komentare", {}).values() for v in siete.values() for k in v if not k["nas"]]
        kolko = Counter(rovno(k["text"]).strip() for k in cudzie)
        for k in cudzie:
            ako, dovod = posud(k["text"], kolko[rovno(k["text"]).strip()])
            if ako == "nechat":
                continue
            k["pravidlo"] = {"ako": ako, "dovod": dovod}
            if ako == "skryt" and not k["skryty"]:
                if odtlacok(k) in uz:
                    k["pravidlo"]["vratene"] = True
                else:
                    na_skrytie.append((web, k))
    if len(na_skrytie) > NAJVIAC_NARAZ:
        for web, k in na_skrytie:
            k["pravidlo"]["stop"] = True
        return skryte, [f"::warning::Skrývanie komentárov zastavené, naraz by ich bolo {len(na_skrytie)}."]
    nove, nejde = [], Counter()
    for web, k in na_skrytie:
        try:
            s.volaj("POST", k["id"], tokeny[web], **({"is_hidden": "true"} if k["siet"] == "fb" else {"hide": "true"}))
        except s.Chyba as e:
            k["pravidlo"]["chyba"] = f"kód {getattr(e, 'kod', None)}"
            nejde[f"{web} {k['siet']}, kód {getattr(e, 'kod', None)}"] += 1
            continue
        k["skryty"] = True
        nove.append(odtlacok(k))
    if nove:
        spravy.append(f"Skryté komentáre: {len(nove)}")
    spravy += [f"::warning::Komentár sa nepodarilo skryť ({kde}): {n}" for kde, n in nejde.items()]
    return (skryte + nove)[-PAMAT:], spravy
