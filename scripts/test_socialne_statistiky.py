"""Testy štatistík zo sietí (bez siete): python scripts/test_socialne_statistiky.py"""
import unittest
from unittest import mock

import socialne as s
import socialne_statistiky as t

U = {"fb": "1", "ig": "2", "token": "t", "ig_meno": "x"}
NAS = {"id": "a", "datum": "2027-01-11", "schvalene": True, "text": "T", "popisy": ["x", "y"], "fb": "1_1", "ig": "9"}


def sum_(n):
    return {"summary": {"total_count": n}}


class Zber(unittest.TestCase):
    def test_facebook_cisla(self):
        data = [{"id": "1_1", "created_time": "2027-01-11T16:10:00+0000", "reactions": sum_(5), "r_like": sum_(3), "r_love": sum_(2), "r_sad": sum_(0), "comments": sum_(1)}]
        with mock.patch.object(s, "volaj", return_value={"data": data}):
            p = t.z_facebooku(U, [])[0]
        self.assertEqual((p["lajky"], p["komentare"], p["zdielania"], p["druhy"], p["kedy"]), (5, 1, 0, {"like": 3, "love": 2}, "2027-01-11T16:10:00Z"))

    def test_bez_opravnenia_null_nie_nula(self):
        chyby = []

        def falosne(m, c, tok, fields, limit):
            if "comments" in fields:
                raise s.Chyba("x")
            return {"data": [{"id": "1_1", "reactions": sum_(0)}]}
        with mock.patch.object(s, "volaj", falosne):
            p = t.z_facebooku(U, chyby)[0]
        self.assertEqual((p["lajky"], p["komentare"], p["zdielania"]), (0, None, 0))
        self.assertEqual(len(chyby), 1)

    def test_spojenie_podla_id(self):
        fb = [{"id": "1_1", "text": "T", "kedy": None, "lajky": 1}, {"id": "1_2", "text": "ručný", "kedy": "2027-01-10T10:00:00Z", "lajky": 2}]
        von = t.spoj([NAS, {**NAS, "id": "b", "fb": None, "ig": s.PREBIEHA}], fb, [], "c")
        self.assertEqual([p["id"] for p in von], ["a", "b", "fb-1_2"])
        self.assertEqual((von[0]["fb"]["lajky"], von[0]["ig"]), (1, {"id": "9"}))
        self.assertEqual((von[1]["fb"], von[1]["ig"]), (None, None))
        self.assertEqual((von[2]["text"], von[2]["datum"]), ("ručný", "2027-01-10"))


class Pribehy(unittest.TestCase):
    def test_stav_a_obrazky(self):
        p = {"id": "a", "datum": "2027-01-11", "schvalene": True, "obrazkov": 2, "fb": ["1", "2"], "ig": s.PREBIEHA}
        with mock.patch.object(s, "nacitaj", return_value=[p]):
            q = t.pribehy(s.PRIBEHY[0])[0]
        self.assertEqual((q["id"], q["fb"], q["ig"]), ("pribeh-a", True, False))
        self.assertEqual(q["obrazky"], ["socialne/pribehy/a/1.jpg", "socialne/pribehy/a/2.jpg"])


class Historia(unittest.TestCase):
    def test_bod_len_pri_zmene(self):
        w = [{"id": "m", "fb": {"sledovatelia": 3}, "ig": None, "prispevky": [{"id": "a", "fb": {"lajky": 1}, "ig": None}]}]
        h = t.dopln_historiu({}, w, "2027-01-11T10:00:00Z")
        h = t.dopln_historiu(h, w, "2027-01-11T11:00:00Z")
        self.assertEqual((len(h["prispevky"]["m/a"]), len(h["ucty"]["m"])), (1, 1))
        w[0]["prispevky"][0]["fb"]["lajky"] = 2
        h = t.dopln_historiu(h, w, "2027-01-12T11:00:00Z")
        self.assertEqual(([b[1] for b in h["prispevky"]["m/a"]], len(h["ucty"]["m"])), ([1, 2], 2))


if __name__ == "__main__":
    unittest.main()
