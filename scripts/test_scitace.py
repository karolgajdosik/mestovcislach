"""Test výpočtu priemerov zo sčítačov: nula je meranie, výpadok nie. Spustenie: python scripts/test_scitace.py"""
from datetime import datetime, timedelta, timezone

import zber_scitace as z

ZACIATOK = datetime(2026, 11, 2, tzinfo=z.TZ)  # pondelok, bez zmeny času
CYKLISTI = [0] * 6 + [10] * 12 + [0] * 6  # 120 za deň, v noci nikto
AUTA = [100] * 24


def riadky(nazov: str, dni: list[list[int]]) -> list[dict]:
    return [{"NAZOV": nazov, "ZEMEPISNA_SIRKA": 48.1, "ZEMEPISNA_DLZKA": 17.1, "SMER_DO": "tam", "SMER_Z": "späť",
             "DATUM_A_CAS": int((ZACIATOK + timedelta(days=i, hours=h)).astimezone(timezone.utc).timestamp() * 1000), "POCET_DO": v, "POCET_Z": 0}
            for i, den in enumerate(dni) for h, v in enumerate(den)]


def denne(nazov: str, dni: list[list[int]]) -> dict:
    return {(nazov, (ZACIATOK + timedelta(days=i)).date().isoformat()):
            {"pocet": sum(d), "zaznamov": len(d), "hodin": sum(v > 0 for v in d)} for i, d in enumerate(dni)}


def test_nocne_nuly_sa_rataju():
    dni = [CYKLISTI] * 20
    assert z.mesacne({"cyklisti": denne("1 - A", dni)}) == {"cyklisti": {"1 - A": {"2026-11": 120}}}
    r = {"cyklisti": riadky("1 - A", dni)}
    assert z.vypadky(r)["1 - A"] == set()
    s, _ = z.spracuj(r["cyklisti"], {}, z.vypadky(r))
    assert s[0]["pracovny_den_spolu"] == 120


def test_vypadok_nie_je_nula():
    po_polnoci = [100] + [0] * 23  # sčítač po prvej hodine prestal merať
    auta = [AUTA] * 16 + [po_polnoci] * 3 + [[0] * 24] * 2
    cykl = [CYKLISTI] * 16 + [[0] * 24] * 5
    m = z.mesacne({"auta": denne("1 - A", auta), "cyklisti": denne("1 - A", cykl)})
    assert m == {"auta": {"1 - A": {"2026-11": 2400}}, "cyklisti": {"1 - A": {"2026-11": 120}}}, m
    r = {"auta": riadky("1 - A", auta), "cyklisti": riadky("1 - A", cykl)}
    v = z.vypadky(r)
    for kat, cakane in (("auta", 2400), ("cyklisti", 120)):
        s, _ = z.spracuj(r[kat], {}, v)
        assert s[0]["pracovny_den_spolu"] == cakane, (kat, s[0]["pracovny_den_spolu"])
        assert s[0]["posledny_den"]["datum"] == "2026-11-17"


def test_slaba_premavka_moze_byt_nula():
    malo = [0] * 10 + [4] + [0] * 13
    dni = [malo] * 10 + [[0] * 24] * 10
    assert z.mesacne({"cyklisti": denne("1 - A", dni)})["cyklisti"]["1 - A"]["2026-11"] == 2
    assert z.vypadky({"cyklisti": riadky("1 - A", dni)})["1 - A"] == set()


def test_den_zo_skupiny():
    a = {"NAZOV": "x", "EXPR_1": 2026, "EXPR_2": 3, "EXPR_3": 9, "do_": 1, "z_": 2, "n": 24}
    assert z.den_zo_skupiny(a, True) == "2026-03-09"
    assert z.den_zo_skupiny({"NAZOV": "x", "EXPR_1": "2026-03-09", "n": 1}, False) == "2026-03-09"


def test_prepocitaju_sa_len_posledne_mesiace():
    od = z.zaciatok_prepoctu(datetime(2027, 1, 5))
    assert od == "2026-10-01"
    stare = {"2026-08": 5, "2026-09": 6, "2026-10": 7, "2026-11": 8}
    assert z.spoj_mesiace(stare, {"2026-10": 70, "2026-12": 90}, od) == {"2026-08": 5, "2026-09": 6, "2026-10": 70, "2026-12": 90}
    assert z.spoj_mesiace(stare, {"2026-10": 70}, None) == {"2026-10": 70}


if __name__ == "__main__":
    for nazov, f in list(globals().items()):
        if nazov.startswith("test_"):
            f()
            print("OK", nazov)
