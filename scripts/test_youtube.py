"""Testy zverejňovania na YouTube (bez siete): python scripts/test_youtube.py"""
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import socialne as s
import youtube as y


def p(id="a", **k):
    return {"id": id, "datum": "2027-01-11", "schvalene": True, "text": "Prvá veta. Druhá veta.\n\nZdroj: X", "tagy": "#x #y", "fb": "1", "ig": "2", **k}


class Vyber(unittest.TestCase):
    def test_len_co_uz_vyslo(self):
        for zle in (dict(schvalene=False), dict(fb=None), dict(ig=s.PREBIEHA), dict(yt="v"), dict(spoluautori=["profil"])):
            self.assertIsNone(y.vyber([p(**zle)]), zle)
        self.assertEqual(y.vyber([p("b"), p("c", datum="2027-01-09")])["id"], "c")

    def test_kreslene_ma_prednost(self):
        self.assertEqual(y.vyber([p("b", datum="2027-01-02"), p("c", kreslene=True)])["id"], "c")

    def test_najviac_jedno_denne(self):
        self.assertIsNone(y.vyber([p(yt="v", yt_datum=y.dnes()), p("b")]))
        self.assertEqual(y.vyber([p(yt="v", yt_datum="2026-01-01"), p("b")])["id"], "b")

    def test_preruseny_beh_zastavi(self):
        with self.assertRaises(s.Chyba):
            y.vyber([p(yt=s.PREBIEHA), p("b")])


class Texty(unittest.TestCase):
    def test_nazov(self):
        self.assertEqual(y.nazov(p()), "Prvá veta")
        self.assertEqual(y.nazov(p(text="Koľko? 31. 12. sa ráta. Áno.")), "Koľko? 31. 12. sa ráta")
        self.assertEqual(y.nazov(p(yt_nazov="Iný")), "Iný")
        for zle in ("x" * 101, "a <b>"):
            with self.assertRaises(s.Chyba):
                y.nazov(p(yt_nazov=zle))

    def test_umely_hlas_sa_prizna(self):
        self.assertFalse(y.udaje(p())["status"]["containsSyntheticMedia"])
        self.assertTrue(y.udaje(p(text="Veta.\n\nHlas: umelá inteligencia."))["status"]["containsSyntheticMedia"])

    def test_pripravene_videa(self):
        for q in s.nacitaj(y.WEB):
            if y.moze_ist(q):
                self.assertLessEqual(len(y.udaje(q)["snippet"]["description"].encode()), 5000)
                self.assertTrue((y.WEB.priecinok / q["id"] / "obal.jpg").exists())
                self.assertTrue(q.get("tema"), f"{q['id']}: chýba pole tema, web a appka ho ukazujú pri videu")


class Odpoved:
    def __init__(self, stav=200, telo=None, adresa=""):
        self.status_code, self.ok, self.telo, self.headers = stav, stav < 400, telo or {}, {"Location": adresa}

    def json(self):
        return self.telo


class Zverejnenie(unittest.TestCase):
    ADRESA = "https://www.googleapis.com/upload/youtube/v3/videos?upload_id=1"

    def spusti(self, zaciatok, nahratie=None, sukromie="public"):
        kroky, q = [], p()

        def falosne(metoda, adresa, **k):
            kroky.append((metoda, adresa.split("?")[0].rsplit("/", 1)[-1]))
            if metoda == "PUT":
                return nahratie or Odpoved(telo={"id": "vid"})
            if metoda == "GET":
                return Odpoved(telo={"items": [{"status": {"uploadStatus": "processed", "privacyStatus": sukromie}, "processingDetails": {"processingStatus": "succeeded"}}]})
            return zaciatok if adresa.endswith("/videos") else Odpoved(403)
        chyba = None
        with tempfile.TemporaryDirectory() as t, mock.patch.object(y.requests, "request", falosne), mock.patch("builtins.print"):
            for f in ("video.mp4", "obal.jpg"):
                (Path(t) / f).write_bytes(b"x")
            try:
                y.zverejni({}, q, Path(t), lambda r, popis: kroky.append(r["yt"]))
            except s.Chyba as e:
                chyba = e
        self.assertEqual("yt_datum" in q, q["yt"] == "vid")
        return q["yt"], kroky, chyba

    def test_stav_sa_ulozi_pred_nahratim_a_chyba_obrazka_nevadi(self):
        yt, kroky, chyba = self.spusti(Odpoved(adresa=self.ADRESA))
        self.assertEqual((yt, chyba), ("vid", None))
        self.assertEqual(kroky, ["prebieha", ("POST", "videos"), ("PUT", "videos"), "vid", ("GET", "videos"), ("POST", "set")])

    def test_odmietnute_sa_moze_skusit_znova(self):
        for zle in (Odpoved(403, {"error": {"errors": [{"reason": "quotaExceeded"}]}}), Odpoved(adresa="https://zle.example/upload")):
            yt, kroky, chyba = self.spusti(zle)
            self.assertIsNone(yt)
            self.assertTrue(chyba)
            self.assertNotIn("PUT", str(kroky))

    def test_nejasne_nahratie_ostane_oznacene(self):
        yt, _, chyba = self.spusti(Odpoved(adresa=self.ADRESA), Odpoved(503))
        self.assertEqual(yt, s.PREBIEHA)
        self.assertTrue(chyba)

    def test_sukromne_video_je_chyba(self):
        self.assertIn("nie je verejné", str(self.spusti(Odpoved(adresa=self.ADRESA), sukromie="private")[2]))


class Kanal(unittest.TestCase):
    def test_iny_kanal_zastavi_a_nevypise_sa(self):
        with mock.patch.object(y, "posli", return_value=Odpoved(telo={"items": [{"id": "1", "snippet": {"title": "Osobný"}}]})), self.assertRaises(s.Chyba) as e:
            y.over_kanal({})
        self.assertNotIn("Osobný", str(e.exception))


if __name__ == "__main__":
    unittest.main()
