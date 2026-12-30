"""Testy času zverejnenia (bez siete): python scripts/test_socialne_cas.py"""
import datetime as dt
import unittest
from unittest import mock

import socialne_cas as c


def plan(h, m=0):
    v = c.plan(dt.datetime(2026, 12, 27, h, m, tzinfo=dt.timezone.utc))
    return v["hned"], v["potom"], v["kedy"] and dt.datetime.fromtimestamp(int(v["kedy"]), dt.timezone.utc).strftime("%H:%M")


class Cas(unittest.TestCase):
    def test_plan(self):
        for cas, ma in {(1, 7): ("", "", ""), (4, 7): ("", "prispevky", "08:23"), (8, 22): ("", "prispevky", "08:23"), (8, 23): ("prispevky", "", ""),
                        (8, 38): ("prispevky", "reels", "14:23"), (14, 22): ("prispevky", "reels", "14:23"), (14, 23): ("zverejni", "", ""), (21, 7): ("zverejni", "", "")}.items():
            self.assertEqual(plan(*cas), ma, cas)

    def test_nikdy_nepredbehne_cas(self):
        for m in range(0, 24 * 60):
            hned, potom, kedy = plan(m // 60, m % 60)
            self.assertEqual(hned, "" if m < 503 or m >= 23 * 60 else "prispevky" if m < 863 else "zverejni")
            self.assertEqual(kedy, {"": "", "prispevky": "08:23", "reels": "14:23"}[potom])

    def test_kazde_meskanie_stihne_oba_casy(self):
        """Pri rovnakom meškaní všetkých behov 0 až 8 hodín niektorý čaká na príspevky a niektorý na videá."""
        behy = [21 * 60 + 7, 23 * 60 + 7, 67, 247, 367, 503, 607, 727, 863]
        for meskanie in range(0, 8 * 60 + 1, 5):
            potom = {plan((b + meskanie) // 60 % 24, (b + meskanie) % 60)[1] for b in behy}
            self.assertLessEqual({"prispevky", "reels"}, potom, meskanie)

    def test_po_polnoci_nic_nepredbehne(self):
        """29. 12. 2026 beh o 0:52 slovenského času (23:52 UTC) vydal celý nový deň. Deň aj hodina musia byť z toho istého času."""
        for mesiac, posun in ((12, 1), (7, 2)):  # zimný a letný čas
            polnoc = dt.datetime(2026, mesiac, 30, tzinfo=dt.timezone.utc) - dt.timedelta(hours=posun)
            for m, ma in {-1: ("zverejni", "", "29"), 0: ("", "", "30"), 5: ("", "", "30"), 52: ("", "", "30"), 9 * 60 + 22: ("", "prispevky", "30"),
                          9 * 60 + 23: ("prispevky", "", "30"), 15 * 60 + 22: ("prispevky", "reels", "30"), 15 * 60 + 23: ("zverejni", "", "30")}.items():
                v = c.plan(polnoc + dt.timedelta(minutes=m))
                self.assertEqual((v["hned"], v["potom"], v["den"][-2:]), ma, (mesiac, m))

    def test_mesto_dna(self):
        kus = {"schvalene": True, "datum": "2026-12-27", "ig": None}

        def plan_serie(m, kusy):
            v = c.plan_serie(dt.datetime(2026, 12, 27, m // 60, m % 60, tzinfo=dt.timezone.utc), kusy)
            return v["hned"], v["potom"]
        od, do = 11 * 60 + 23, 13 * 60 + 45  # 12:23 a 14:45 slovenského času
        for m in range(0, 23 * 60):
            ma = ("", "") if m < od - 345 or m >= do else ("", "mesto-dna") if m < od else ("mesto-dna", "")
            self.assertEqual(plan_serie(m, [kus]), ma, m)
        for zle in ({"schvalene": False}, {"datum": "2026-12-28"}, {"ig": "1"}, {"vyslo": "2026-12-27"}):
            self.assertEqual(plan_serie(od, [{**kus, **zle}]), ("", ""), zle)
        for meskanie in range(0, 7 * 60 + 1, 5):  # časy z mesto-dna.yml
            self.assertTrue(any(plan_serie(b + meskanie, [kus]) != ("", "") for b in (227, 347, 467, 587, 683)), meskanie)

    def test_vecer(self):
        kus = {"schvalene": True, "datum": "2026-12-27", "cas": "19:23", "fb": None, "ig": None}

        def plan_vecera(m, kusy, do=""):
            v = c.plan_vecera(dt.datetime(2026, 12, 27, m // 60, m % 60, tzinfo=dt.timezone.utc), kusy, do)
            return v["hned"], v["potom"]
        od, do = 18 * 60 + 23, 21 * 60  # 19:23 a 22:00 slovenského času
        for m in range(0, 23 * 60):
            ma = ("", "") if m < od - 345 or m >= do else ("", "vecer") if m < od else ("vecer", "")
            self.assertEqual(plan_vecera(m, [kus]), ma, m)
        for zle in ({"schvalene": False}, {"datum": "2026-12-26"}, {"datum": None}, {"cas": None}, {"fb": "1", "ig": "1"}):
            self.assertEqual(plan_vecera(od, [{**kus, **zle}]), ("", ""), zle)
        self.assertEqual((plan_vecera(od, [kus], "2026-12-27"), plan_vecera(od, [kus], "2026-12-26")), (("", ""), ("vecer", "")))
        for meskanie in range(0, 7 * 60 + 1, 5):  # časy zo socialne-vecer.yml
            self.assertTrue(any(plan_vecera((b + meskanie) % 1440, [kus]) != ("", "") for b in (277, 397, 517, 637, 757, 877, 997, 1103)), meskanie)

    def test_cakaj(self):
        hodiny = [1000.0]
        with mock.patch.object(c.time, "time", lambda: hodiny[0]), mock.patch.object(c.time, "sleep", lambda s: hodiny.__setitem__(0, hodiny[0] + s)):
            c.cakaj(1150)
            self.assertEqual(hodiny[0], 1150)
            c.cakaj(5)
            self.assertEqual(hodiny[0], 1150)


if __name__ == "__main__":
    unittest.main()
