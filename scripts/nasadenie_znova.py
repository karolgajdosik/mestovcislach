"""Zopakuje zlyhané nasadenie webu (workflow nasadenie-znova.yml): python3 scripts/nasadenie_znova.py <commit, ktorého nasadenie zlyhalo>"""
from __future__ import annotations

import datetime as dt
import json
import subprocess
import sys
from pathlib import Path

KOREN = Path(__file__).resolve().parent.parent
SUBOR = KOREN / "data" / "nasadenie.json"
PRESKOC, ZNOVA = "[CF-Pages-Skip]", "Nasadenie webu znova"


def rozhodni(zlyhalo: str, commity: list[tuple[str, str]]) -> str:
    """„znova“, „koniec“ (zlyhalo aj opakovanie) alebo prázdny text. Commity v main (sha, prvý riadok správy), najnovší prvý."""
    for sha, sprava in commity:
        if sha == zlyhalo:
            return "koniec" if sprava.startswith(ZNOVA) else "znova"
        if not sprava.startswith(PRESKOC):
            return ""  # novší commit web nasadí aj tak
    return ""  # náhľad PR alebo starý commit


def git(*a: str) -> str:
    return subprocess.run(["git", *a], cwd=KOREN, check=True, capture_output=True, text=True).stdout.strip()


def main() -> int:
    zlyhalo = sys.argv[1]
    for _ in range(3):
        co = rozhodni(zlyhalo, [tuple(r.split("\t", 1)) for r in git("log", "--format=%H%x09%s", "-50").split("\n")])
        print(f"{zlyhalo[:7]}: {co or 'netreba nič'}")
        if co != "znova":
            if co:
                print("::error::Nasadenie webu zlyhalo aj na druhý pokus, dôvod je v Cloudflare.")
            return bool(co)
        SUBOR.write_text(json.dumps({"opakovane": zlyhalo, "kedy": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")}) + "\n", encoding="utf-8")
        git("add", "--sparse", str(SUBOR))
        git("commit", "-q", "-m", f"{ZNOVA}: pokus po {zlyhalo[:7]}")
        if subprocess.run(["git", "push", "-q", "origin", "HEAD:main"], cwd=KOREN).returncode == 0:
            return 0
        git("fetch", "-q", "--depth", "50", "origin", "main")
        git("reset", "-q", "--hard", "FETCH_HEAD")
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
