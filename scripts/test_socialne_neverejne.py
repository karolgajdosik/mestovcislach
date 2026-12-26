"""Testy neverejných čísel (bez siete): python scripts/test_socialne_neverejne.py"""
import datetime as dt
import json
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import socialne as s
import socialne_neverejne as n

U = {"fb": "1", "ig": "2", "token": "t"}


def cislo(meno, v, **x):
    return {"name": meno, "values": [{"value": v, **x}]}


class Cisla(unittest.TestCase):
    def test_denny_rad_a_chybajuce_nie_su_nula(self):
        d = {"data": [cislo("reach", 5), cislo("views", 0, end_time="x"), {"name": "saved", "values": []}]}
        self.assertEqual(n.hodnoty(d, n.IG_SPOLU), {"dosah": 5})

    def test_pribeh_malo_divakov(self):
        with mock.patch.object(s, "volaj", side_effect=s.Chyba("GET insights: (#10) Not enough viewers for the media")):
            chyby = []
            self.assertEqual(n.pribeh(U, "ig", ["1", "2"], chyby), {"malo": True})
        self.assertEqual(chyby, [])

    def test_pribeh_najvyssie_cislo_nie_sucet(self):
        with mock.patch.object(s, "volaj", side_effect=[{"data": [cislo("reach", 9)]}, {"data": [cislo("reach", 7)]}]):
            self.assertEqual(n.pribeh(U, "ig", ["1", "2"], []), {"dosah": 9})

    def test_pribeh_fb_nula_pri_reakciach_je_neznama(self):
        with mock.patch.object(s, "volaj", return_value={"data": [cislo("story_media_view", 0), cislo("story_interaction", 2)]}):
            self.assertEqual(n.pribeh(U, "fb", ["1"], []), {"interakcie": 2})

    def test_web_kluce_a_metriky(self):
        volania = []

        def falosne(m, cesta, tok, metric="", **x):
            volania.append((cesta, metric))
            return {"data": [cislo("post_video_avg_time_watched", 4000)] if "video_insights" in cesta else []}
        von = {"prispevky": [{"id": "reel-r", "druh": "reel", "datum": "2027-01-11", "fb": {"id": "1_5"}, "ig": {"id": "8"}},
                             {"id": "fb-x", "druh": "fotka", "datum": None, "fb": {"id": "1_6"}, "ig": None}]}
        with mock.patch.object(s, "volaj", falosne):
            w = n.web(U, von, [{"id": "r", "fb": "77"}], {}, [], dt.datetime(2027, 1, 12, tzinfo=dt.timezone.utc))
        self.assertEqual(w["prispevky"], {"reel-r": {"fb": {"priemer_ms": 4000}, "ig": {}}})
        self.assertIn("77/video_insights", [c for c, _ in volania])
        self.assertFalse([c for c, metriky in volania if c.startswith("1_6") and metriky])  # pri fotke len komentáre

    def test_komentare(self):
        u, volania = {**U, "ig_meno": "mesto"}, []

        def falosne(m, cesta, tok, **x):
            volania.append((cesta, x.get("after")))
            if cesta == "1_5/comments" and not x.get("after"):
                return {"data": [{"id": "5_1", "message": "Odkiaľ?", "created_time": "2027-01-01T10:00:00+0000", "from": {"id": "9", "name": "Jana"}}], "paging": {"next": "x", "cursors": {"after": "a"}}}
            if cesta == "1_5/comments":
                return {"data": [{"id": "5_2", "message": "Zo ŠÚ SR.", "created_time": "2027-01-01T11:00:00+0000", "from": {"id": "1", "name": "Mesto"}, "parent": {"id": "5_1"}}]}
            if cesta == "8/comments":
                return {"data": [{"id": "7", "text": "Super", "timestamp": "2027-01-01T10:00:00+0000", "username": "jano", "replies": {"data": [{"id": "71", "text": "Vďaka", "timestamp": "2027-01-01T10:05:00+0000", "username": "mesto"}]}}]}
            raise s.Chyba("bez povolenia")
        von = {"prispevky": [{"id": "a", "fb": {"id": "1_5", "kedy": "2027-01-02", "komentare": 2}, "ig": {"id": "8", "kedy": "2027-01-02", "komentare": 2}},
                             {"id": "b", "fb": {"id": "1_4", "kedy": "2027-01-01", "komentare": 0}, "ig": {"id": "9", "kedy": "2027-01-01", "komentare": None}}]}
        chyby = []
        with mock.patch.object(s, "volaj", falosne):
            k = n.komentare(u, von, chyby)
        self.assertEqual([(x["text"], x["nas"], x["rodic"]) for x in k["a"]["fb"]], [("Odkiaľ?", False, None), ("Zo ŠÚ SR.", True, "5_1")])
        self.assertEqual([(x["kto"], x["nas"], x["rodic"]) for x in k["a"]["ig"]], [("jano", False, None), ("mesto", True, "7")])
        self.assertEqual(k["b"], {"fb": []})  # nula sa nečíta, neprečítané chýba
        self.assertNotIn("1_4/comments", [c for c, _ in volania])
        self.assertEqual(chyby, ["ig komentáre: bez povolenia"])

    def test_pozvanky_za_spoluautora(self):
        def falosne(m, cesta, tok, **x):
            return {"data": [{"username": "Mesto.A", "invite_status": "Accepted"}] if cesta == "8/collaborators" else []}
        von = {"prispevky": [{"id": "x", "druh": "prispevok", "datum": "2026-12-27", "fb": None, "ig": {"id": "8"}, "spoluautori": ["mesto.a", "mesto.b"]},
                             {"id": "y", "druh": "prispevok", "datum": "2026-12-28", "fb": None, "ig": None, "spoluautori": ["mesto.c"]}]}
        with mock.patch.object(s, "volaj", falosne):
            w = n.web(U, von, [], {}, [], dt.datetime(2026, 12, 28, tzinfo=dt.timezone.utc))
        self.assertEqual(w["prispevky"], {"x": {"fb": {}, "ig": {"pozvanky": {"mesto.a": "Accepted", "mesto.b": None}}}})

    def test_pozvanky_pri_chybe_nie_su_neprijate(self):
        chyby = []
        with mock.patch.object(s, "volaj", side_effect=s.Chyba("x")):
            self.assertEqual(n.pozvanky(U, "8", ["a"], chyby), {})
        self.assertEqual(len(chyby), 1)


class Odbery(unittest.TestCase):
    def odpoved(self, d):
        return mock.Mock(json=lambda: d, raise_for_status=lambda: None)

    def test_spocita_vsetky_strany_a_len_nase_zoznamy(self):
        z = [{"name": "Upozornenia – Nitra", "uniqueSubscribers": 3}, {"name": "Iné", "uniqueSubscribers": 90}]
        with mock.patch.dict("os.environ", {"BREVO_API_KEY": "k"}), mock.patch("requests.get", side_effect=[self.odpoved({"count": 3, "lists": z}), self.odpoved({"count": 3, "lists": z[:1]})]):
            self.assertEqual(n.odbery(), 6)

    def test_bez_kluca_alebo_pri_vypadku_nie_je_nula(self):
        import requests
        with mock.patch.dict("os.environ", {"BREVO_API_KEY": ""}):
            self.assertIsNone(n.odbery())
        with mock.patch.dict("os.environ", {"BREVO_API_KEY": "k"}), mock.patch("requests.get", side_effect=requests.ConnectionError):
            self.assertIsNone(n.odbery())


class Sifra(unittest.TestCase):
    def test_na_disku_nie_je_citatelne(self):
        with tempfile.TemporaryDirectory() as d:
            k, c, f = (Path(d) / x for x in ("k.pem", "c.pem", "f.cms"))
            subprocess.run(["openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-subj", "/CN=t", "-keyout", k, "-out", c], check=True, capture_output=True)
            with mock.patch.object(n, "CERTIFIKAT", c):
                n.uloz({"dosah": 12345}, f)
            self.assertNotIn(b"12345", f.read_bytes())
            r = subprocess.run(["openssl", "cms", "-decrypt", "-binary", "-inform", "DER", "-inkey", k, "-in", f], check=True, capture_output=True)
            self.assertEqual(json.loads(r.stdout), {"dosah": 12345})

    def test_certifikat_v_repozitari_je_len_verejny(self):
        self.assertNotIn("PRIVATE", n.CERTIFIKAT.read_text())


if __name__ == "__main__":
    unittest.main()
