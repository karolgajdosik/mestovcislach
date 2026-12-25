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
            if "comments" in fields and not c.endswith("/videos"):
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
        self.assertEqual((q["id"], q["fb"], q["ig"]), ("pribeh-a", {"kedy": None, "url": None}, None))
        self.assertEqual(q["obrazky"], ["socialne/pribehy/a/1.jpg", "socialne/pribehy/a/2.jpg"])


    def test_cas_ostane_aj_po_zmiznuti(self):
        p = {"id": "a", "datum": "2027-01-11", "schvalene": True, "obrazkov": 2, "fb": None, "ig": ["1", "2"]}
        with mock.patch.object(s, "nacitaj", return_value=[p]):
            prvy = t.pribehy(s.PRIBEHY[0], {"ig": {"1": ("2027-01-11T16:12:00Z", "u1"), "2": ("2027-01-11T16:11:00Z", "u2")}})
            druhy = t.pribehy(s.PRIBEHY[0], {"ig": {}}, prvy)
        self.assertEqual(prvy[0]["ig"], {"kedy": "2027-01-11T16:11:00Z", "url": "u1"})
        self.assertEqual(druhy[0]["ig"], prvy[0]["ig"])


class Videa(unittest.TestCase):
    REEL = {"id": "r", "datum": "2027-01-11", "schvalene": True, "text": "V", "nahlad_ms": 1, "fb": "77", "ig": "88"}

    def test_video_spojene_cez_id_videa(self):
        def falosne(m, c, tok, fields, limit):
            if c.endswith("/videos"):
                return {"data": [{"id": "77", "post_id": "5", "views": 246, "length": 13.1, "likes": sum_(2), "comments": sum_(0)}]}
            if "reactions" in fields or "comments" in fields:
                raise s.Chyba("x")
            return {"data": [{"id": "1_5", "message": "V"}]}
        with mock.patch.object(s, "volaj", falosne):
            fb = t.z_facebooku(U, [])
        ig = [{"id": "88", "text": "V", "kedy": None, "lajky": 3, "video": "88", "prehratia": 175}]
        von = t.spoj([], fb, ig, "c", [self.REEL], "r")
        self.assertEqual([(p["id"], p["druh"], p["obrazky"], p["dlzka"]) for p in von], [("reel-r", "reel", ["r/r/obal.jpg"], 13.1)])
        self.assertEqual((von[0]["fb"]["prehratia"], von[0]["fb"]["lajky"], von[0]["fb"]["komentare"], von[0]["ig"]["prehratia"]), (246, 2, 0, 175))

    def test_rucny_prispevok_bez_textu_je_fotka(self):
        von = t.spoj([], [{"id": "1_2", "text": "", "kedy": None, "obrazok": "https://x.fbcdn.net/a"}], [], "c")
        self.assertEqual((von[0]["druh"], von[0]["stiahnut"]), ("fotka", "https://x.fbcdn.net/a"))

    def test_obrazok_len_od_mety(self):
        with mock.patch.object(t.requests, "get", side_effect=AssertionError):
            for url in ("http://x.fbcdn.net/a", "https://fbcdn.net.example.com/a", "https://example.com/a"):
                self.assertFalse(t.stiahni(url, t.Path("/nikam")))


class Ankety(unittest.TestCase):
    P = {"id": "a", "ig": "9", "anketa": {"otazka": "O?", "moznosti": ["A", "B"]}}

    def test_hlasy(self):
        x = {"poll_attachment": {"option_a": "A", "option_b": "B", "option_a_votes_percentage": 0.25, "option_b_votes_percentage": 0.75, "total_votes": 4}}
        with mock.patch.object(s, "volaj", return_value=x):
            a = t.anketa(U, self.P, [])
        self.assertEqual((a["hlasy"], a["podiely"]), (4, [0.25, 0.75]))

    def test_nezverejnena_sa_nepyta_a_chybajuca_sa_prizna(self):
        with mock.patch.object(s, "volaj", side_effect=AssertionError):
            self.assertIsNone(t.anketa(U, {**self.P, "ig": None}, [])["hlasy"])
        with mock.patch.object(s, "volaj", return_value={"poll_attachment": None}):
            self.assertTrue(t.anketa(U, self.P, [])["chyba"])


class Historia(unittest.TestCase):
    def test_stare_dni_sa_zriedia(self):
        rad = [["2027-01-01T10:00:00Z", 1], ["2027-01-02T10:00:00Z", 2], ["2027-01-02T11:00:00Z", 3], ["2027-01-10T10:00:00Z", 4], ["2027-01-10T11:00:00Z", 5]]
        self.assertEqual([b[1] for b in t.zried(rad, "2027-01-11T10:00:00Z")], [1, 3, 4, 5])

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
