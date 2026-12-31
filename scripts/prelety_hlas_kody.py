"""Mestské časti Bratislavy a Košíc s kódmi ŠÚ SR (pre texty a hlas preletov)."""
import json
from pathlib import Path

_K = Path(__file__).resolve().parent.parent / "data/mesta"


def _casti(slug: str, mesto: str, druhy: str) -> list[dict]:
    z = json.loads((_K / f"{slug}.json").read_text(encoding="utf-8"))["komunalne"]["2026"]["mestske_casti"]
    return [{"kod": str(c["kod"]), "nazov": c["nazov"], "mesto": mesto, "okres": mesto, "obyvatelia": 0, "uvod": f"{c['nazov']}. Mestská časť {druhy}."} for c in (z if isinstance(z, list) else z.values())]


MESTSKE_CASTI = _casti("bratislava", "Bratislava", "Bratislavy") + _casti("kosice", "Košice", "Košíc")
