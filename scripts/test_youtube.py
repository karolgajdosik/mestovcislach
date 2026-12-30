"""Testy zverejňovania na YouTube (bez siete): python scripts/test_youtube.py"""
import datetime as dt
import json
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

    def test_miesta_su_v_znackach_a_maju_stranku(self):
        q = y.udaje(p(tagy="#slovensko #nitra", miesta={"Nitra": "/nitra", "Nové Zámky": "/x"}))["snippet"]
        self.assertEqual(q["tags"], ["slovensko", "nitra", "novezamky", "Nitra", "Nové Zámky"])
        self.assertTrue(q["description"].endswith("#slovensko #nitra #novezamky"))
        obce = {o["url"].rstrip("/") for o in json.loads((s.KOREN / "data/obce/zoznam.json").read_text(encoding="utf-8"))["obce"]}
        mesta = {f"/{m['slug']}" for m in json.loads((s.KOREN / "src/mesta.json").read_text(encoding="utf-8")) if m.get("aktivne")}
        for q in y.nacitaj():
            for cesta in (q.get("miesta") or {}).values():
                self.assertTrue(cesta in obce | mesta or cesta.startswith("/bratislava/mestske-casti/"), f"{q['id']}: {cesta}")

    def test_zasoba_az_nakoniec_a_podla_poradia(self):
        z = [{"id": i, "schvalene": True, "poradie": n, "zasoba": True, "text": "T", "tagy": ""} for i, n in (("z2", 2), ("z1", 1))]
        self.assertEqual(y.vyber([*z, p("b")])["id"], "b")
        self.assertEqual(y.vyber([*z, p("b", ig=None)])["id"], "z1")

    def test_druhe_video_a_prednost(self):
        """Druhé video dňa vychádza až večer, na YouTube je preto najskôr na druhý deň; yt_prednost predbehne staršie."""
        kusy = [p("prve", datum="2027-01-02", fb=None, ig=None), p("druhe", datum="2027-01-01", cas="19:23", fb=None, ig=None)]
        self.assertEqual([(d, q["id"]) for d, q in y.plan(kusy, dt.datetime(2027, 1, 1, 9))], [("2027-01-02", "druhe"), ("2027-01-03", "prve")])
        self.assertEqual(y.vyber([p("stare", datum="2027-01-01"), p("skor", datum="2027-01-02", yt_prednost=True)])["id"], "skor")

    def test_plan_ma_video_na_kazdy_den(self):
        z = [{"id": f"z{n}", "schvalene": True, "poradie": n, "zasoba": True} for n in (1, 2)]
        reely = [p("r", datum="2027-01-03", fb=None, ig=None), p("k", datum="2027-01-04", fb=None, ig=None, kreslene=True), p("partner", datum="2027-01-02", spoluautori=["x"])]
        von = y.plan([*z, *reely, p("dnes", yt="v", yt_datum="2027-01-01")], dt.datetime(2027, 1, 1, 18))
        self.assertEqual([(d[-2:], q["id"]) for d, q in von], [("02", "z1"), ("03", "r"), ("04", "k"), ("05", "z2")])

    def test_pred_casom_nic_nezverejni(self):
        class Cas(dt.datetime):
            @classmethod
            def now(cls, tz=None):
                return cls(2027, 1, 1, 1, 17)
        with mock.patch.object(y.dt, "datetime", Cas), mock.patch.object(y.sys, "argv", ["x", "dalsie"]), mock.patch.object(y, "prihlas") as prihlas, mock.patch("builtins.print"):
            self.assertEqual(y.main(), 0)
        prihlas.assert_not_called()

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
        idcka = [q["id"] for q in y.nacitaj()]
        self.assertEqual(len(idcka), len(set(idcka)), "to isté id v reels aj v zásobe")
        for q in y.nacitaj():
            if y.moze_ist(q):
                self.assertLessEqual(len(y.udaje(q)["snippet"]["description"].encode()), 5000)
                self.assertTrue((y.priecinok(q) / "obal.jpg").exists() and (y.priecinok(q) / "video.mp4").exists())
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


class Statistiky(unittest.TestCase):
    def test_cisla_a_historia(self):
        kanal = {"statistics": {"subscriberCount": "3", "hiddenSubscriberCount": False}}
        video = {"id": "v", "snippet": {"title": "T", "publishedAt": "2027-01-01T14:30:00Z"}, "status": {"privacyStatus": "public"}, "statistics": {"viewCount": "7"}}
        with mock.patch.dict(y.os.environ, {k: "x" for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN")}), mock.patch.object(y, "prihlas", return_value={}), \
                mock.patch.object(y, "over_kanal", return_value=kanal), mock.patch.object(y, "posli", return_value=Odpoved(telo={"items": [video]})), mock.patch.object(y, "nacitaj", return_value=[p(yt="v", yt_datum="2027-01-01"), p("b", yt="zmazane")]):
            d = y.statistiky({"historia": [["2026-12-31", 1, 2], ["2027-01-01", 1, 3]]}, dt.datetime(2027, 1, 1, 18, tzinfo=y.PASMO))
        self.assertEqual((d["odberatelia"], d["zhliadnutia"], d["chybaju"], d["videa"][0]["lajky"]), (3, 7, ["zmazane"], None))
        self.assertEqual(d["historia"], [["2026-12-31", 1, 2], ["2027-01-01", 3, 7]])

    def test_dopozeranie(self):
        with mock.patch.object(y, "posli", return_value=Odpoved(telo={"rows": [["v", 9, 61.5, 7]]})):
            self.assertEqual(y.dopozeranie({}), {"v": {"zhliadnutia": 9, "percent": 61.5, "sekundy": 7}})
        with mock.patch.object(y, "posli", return_value=Odpoved(telo={})):
            self.assertEqual(y.dopozeranie({}), {})

    def test_bez_kluca_ostanu_stare(self):
        with mock.patch.dict(y.os.environ, {"YT_CLIENT_ID": ""}):
            self.assertEqual(y.statistiky({"a": 1}, dt.datetime.now(y.PASMO)), {"a": 1})


class Kanal(unittest.TestCase):
    def test_iny_kanal_zastavi_a_nevypise_sa(self):
        with mock.patch.object(y, "posli", return_value=Odpoved(telo={"items": [{"id": "1", "snippet": {"title": "Osobný"}}]})), self.assertRaises(s.Chyba) as e:
            y.over_kanal({})
        self.assertNotIn("Osobný", str(e.exception))


if __name__ == "__main__":
    unittest.main()
