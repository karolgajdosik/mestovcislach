"""Testy zverejňovania na sociálne siete (bez siete): python scripts/test_socialne.py"""
import datetime as dt
import unittest
from unittest import mock

import socialne as s

DNES = dt.date(2027, 1, 11)
U = {"fb": "1", "ig": "2", "token": "t"}


def p(id="a", **k):
    return {"id": id, "datum": "2027-01-11", "schvalene": True, "text": "T", "tagy": "#x", "popisy": ["a", "b"], "fb": None, "ig": None, **k}


class Vyber(unittest.TestCase):
    def test_len_schvalene_s_datumom(self):
        for zle in (dict(schvalene=False), dict(schvalene="nie"), dict(datum=None), dict(datum="2027-01-12"), dict(datum="2026-12-01"), dict(fb="1", ig="2")):
            self.assertIsNone(s.vyber([p(**zle)], DNES), zle)
        self.assertEqual(s.vyber([p("b"), p("a", datum="2027-01-09")], DNES)["id"], "a")

    def test_dokonci_chybajucu_siet(self):
        self.assertEqual(s.vyber([p(fb="1")], DNES)["id"], "a")

    def test_preruseny_beh_zastavi(self):
        with self.assertRaises(s.Chyba):
            s.vyber([p(fb=s.PREBIEHA), p("b")], DNES)


class Zverejnenie(unittest.TestCase):
    def test_stav_sa_ulozi_pred_zverejnenim(self):
        kroky, x = [], p()
        siete = {k: (lambda u, q, o, k=k: kroky.append(k) or f"{k}-id") for k in ("fb", "ig")}
        with mock.patch.object(s, "SIETE", siete):
            self.assertEqual(s.zverejni(U, x, [], lambda q, t: kroky.append((q["fb"], q["ig"]))), [])
        self.assertEqual(kroky, [("prebieha", None), "fb", ("fb-id", None), ("fb-id", "prebieha"), "ig", ("fb-id", "ig-id")])

    def test_chyba_ulozenia_nic_nezverejni(self):
        fb = mock.Mock()
        with mock.patch.object(s, "SIETE", {"fb": fb}), self.assertRaises(s.Chyba):
            s.zverejni(U, p(), [], mock.Mock(side_effect=s.Chyba("push")))
        fb.assert_not_called()

    def test_chyba_mety_ostane_oznacena(self):
        x = p()
        with mock.patch.object(s, "SIETE", {"fb": mock.Mock(side_effect=s.Chyba("x"))}):
            self.assertEqual(len(s.zverejni(U, x, [], lambda *a: None)), 1)
        self.assertEqual(x["fb"], s.PREBIEHA)

    def test_volania_instagramu(self):
        vol = []

        def falosne(m, c, t, **d):
            vol.append((m, c, d))
            return {"id": f"id{len(vol)}", "status_code": "FINISHED"}
        with mock.patch.object(s, "volaj", falosne):
            s.na_instagram(U, p(), ["u1", "u2"])
        self.assertEqual([c for m, c, _ in vol if m == "POST"], ["2/media", "2/media", "2/media", "2/media_publish"])
        self.assertEqual(vol[4][2]["children"], "id1,id2")


class Stranka(unittest.TestCase):
    def test_najde_len_nasu_stranku(self):
        ine = {"id": "9", "name": "Iná"}
        with mock.patch.object(s, "volaj", return_value={"data": [ine, {"id": "5", "name": "doplatkyliekov.sk"}]}):
            self.assertEqual(s.najdi_stranku("t", "doplatkyliekov.sk"), "5")
        with mock.patch.object(s, "volaj", return_value={"data": [ine]}), self.assertRaises(s.Chyba) as e:
            s.najdi_stranku("t", "doplatkyliekov.sk")
        self.assertNotIn("Iná", str(e.exception))


class Weby(unittest.TestCase):
    def test_chyba_jedneho_webu_nezastavi_druhy(self):
        videne = []

        def falosne(w, rezim, token, stranka):
            videne.append((w.nazov, stranka))
            if len(videne) == 1:
                raise s.Chyba("x")
            return True
        with mock.patch.object(s, "spusti", falosne), mock.patch.dict("os.environ", META_TOKEN="t", FB_STRANKA_ID="7"), mock.patch("sys.argv", ["x", "zverejni"]):
            self.assertEqual(s.main(), 1)
        self.assertEqual(videne, [("Mesto v číslach", "7"), ("doplatkyliekov.sk", ""), ("Faktická poznámka", "")] * 2)

    def test_adresa_webu_v_texte(self):
        vol = []
        with mock.patch.object(s, "volaj", lambda m, c, t, **d: vol.append(d) or {"id": "1"}):
            s.na_facebook({**U, "adresa": "doplatkyliekov.sk"}, p(), ["u1", "u2"])
        self.assertTrue(vol[-1]["message"].endswith("Viac na doplatkyliekov.sk"))


class Pribehy(unittest.TestCase):
    def volania(self, fn):
        vol = []

        def falosne(m, c, t, **d):
            vol.append((m, c, d))
            return {"id": f"id{len(vol)}", "post_id": 100 + len(vol), "status_code": "FINISHED"}
        with mock.patch.object(s, "volaj", falosne):
            return fn(U, {}, ["u1", "u2"]), [(c, d) for m, c, d in vol if m == "POST"]

    def test_facebook(self):
        von, vol = self.volania(s.pribeh_na_facebook)
        self.assertEqual([c for c, _ in vol], ["1/photos", "1/photos", "1/photo_stories", "1/photo_stories"])
        self.assertEqual([d.get("photo_id") for _, d in vol[2:]], ["id1", "id2"])
        self.assertEqual(von, ["103", "104"])

    def test_instagram(self):
        von, vol = self.volania(s.pribeh_na_instagram)
        self.assertEqual([c for c, _ in vol], ["2/media", "2/media", "2/media_publish", "2/media_publish"])
        self.assertEqual({d.get("media_type") for _, d in vol[:2]}, {"STORIES"})
        self.assertEqual([d["creation_id"] for _, d in vol[2:]], ["id1", "id2"])
        self.assertEqual(len(von), 2)

    def test_pripravene_pribehy(self):
        for w in s.PRIBEHY:
            self.assertTrue(s.nacitaj(w), w.priecinok)
            for q in s.nacitaj(w):
                d = w.priecinok / q["id"]
                self.assertEqual(d.name, q["id"])
                self.assertEqual(len(list(d.glob("*.jpg"))), q["obrazkov"])
                if q["schvalene"]:
                    dt.date.fromisoformat(q["datum"])


class Obsah(unittest.TestCase):
    def test_pripravene_prispevky(self):
        for w in s.WEBY:
            self.assertTrue(s.nacitaj(w), w.nazov)
            for q in s.nacitaj(w):
                self.skontroluj(w, q)

    def skontroluj(self, w, q):
        d = w.priecinok / q["id"]
        self.assertEqual(d.name, q["id"])
        self.assertTrue(2 <= len(q["popisy"]) <= 10)
        for i in range(len(q["popisy"])):
            self.assertEqual((d / f"{i + 1}.jpg").read_bytes()[:2], b"\xff\xd8")
        self.assertLessEqual(len(f"{q['text']}\n\n{q['tagy']}"), 2200)
        self.assertLessEqual(q["tagy"].count("#"), 5)
        if q["schvalene"]:
            dt.date.fromisoformat(q["datum"])


if __name__ == "__main__":
    unittest.main()
