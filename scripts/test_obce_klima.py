"""Klíma obcí pri zmene roka: kým nie je nové obdobie celé, klima.json sa nesmie zmeniť."""

import json
import tempfile
from datetime import date, timedelta
from pathlib import Path

import zber_obce_klima as z

P = Path(tempfile.mkdtemp())
z.DATA, z.SUBOR, z.ROZPRACOVANE = P, P / "klima.json", P / "klima-rozpracovane.json"
z.OBCE = [{"kod": str(i), "poloha": [48 + i / 4, 17]} for i in range(40)]
z.time.sleep = lambda s: None
STARE = {"obdobie": "2016–2025", "hotovo": True, "sr": [1] * 6, "bunky": ["x"] * 40, "obce": {str(i): [0] * 6 for i in range(40)}}
z.SUBOR.write_text(json.dumps(STARE))


class Den(date):
    dnes = date(2027, 1, 1)

    @classmethod
    def today(cls):
        return cls.dnes


class Odpoved:
    status_code = 200
    chyba_dni = 0

    def __init__(self, params):
        a, b = (date.fromisoformat(params[k]) for k in ("start_date", "end_date"))
        dni = [(a + timedelta(days=i)).isoformat() for i in range((b - a).days + 1)]
        plne = len(dni) - self.chyba_dni
        self.j = {"elevation": 200, "daily": {"time": dni, **{k: [1.0] * plne + [None] * self.chyba_dni for k in z.DENNE}}}

    def raise_for_status(self):
        pass

    def json(self):
        return self.j


volania = []
z.date = Den
z.s = type("S", (), {"get": staticmethod(lambda url, params, **k: volania.append(params) or Odpoved(params))})
cit = lambda f: json.loads(f.read_text())  # noqa: E731

assert z.obdobie_k(date(2027, 1, 7)) == (2016, 2025) and z.obdobie_k(date(2027, 1, 8)) == (2017, 2026)
z.main()
assert not volania and cit(z.SUBOR) == STARE, "do 7. januára sa nesťahuje"

Den.dnes, Odpoved.chyba_dni = date(2027, 1, 8), 2
z.main()
assert len(volania) == 1 and not z.ROZPRACOVANE.exists() and cit(z.SUBOR) == STARE, "neúplný december sa neuloží"
Den.dnes = date(2027, 1, 25)
try:
    z.main()
    raise SystemExit("dlho chýbajúci december sa má nahlásiť")
except RuntimeError:
    pass

Den.dnes, Odpoved.chyba_dni = date(2027, 1, 9), 0
for spolu in (15, 30):
    z.main()
    assert len(cit(z.ROZPRACOVANE)["bunky"]) == spolu and cit(z.SUBOR) == STARE, "časť ide len do rozpracovaného súboru"
z.main()
d = cit(z.SUBOR)
assert d["obdobie"] == "2017–2026" and d["hotovo"] and len(d["bunky"]) == len(d["obce"]) == 40 and not z.ROZPRACOVANE.exists()
n = len(volania)
z.main()
assert len(volania) == n, "hotové obdobie sa nesťahuje znova"
print("Klíma obcí: testy prešli.")
