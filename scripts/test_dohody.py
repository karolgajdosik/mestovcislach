"""Dohody s partnermi (bez siete): python scripts/test_dohody.py

Keď tento test neprejde, zmena sa dotýka niečoho, čo partner schválil. Neopravuj dohody.json, vráť zmenu;
dohoda sa mení len vtedy, keď s novým obsahom alebo termínom súhlasil partner aj majiteľ.
"""
import datetime as dt
import io
import unittest
from contextlib import redirect_stdout
from unittest import mock

import dohody
import socialne as s
import socialne_cas as c

POZOR = "partner toto schválil inak; zmenu vráť, alebo najprv získaj nový súhlas partnera"
MIN = dt.timedelta(minutes=1)


def kusy():
    return {(w.id, "reel" if w.reel else "prispevok", p["id"]): (w, p) for w in s.WEBY + s.REELS for p in s.nacitaj(w)}


def cakajuce():
    """Dohody, ktoré ešte nevyšli na oboch sieťach."""
    k = kusy()
    return [(x, d, *k.get(x, (None, None))) for x, d in dohody.nacitaj().items() if not (x in k and k[x][1]["fb"] and k[x][1]["ig"])]


class SkutocnyPlan(unittest.TestCase):
    def test_kazdy_spolocny_kus_ma_dohodu(self):
        zoznam = dohody.nacitaj()
        for x, (w, p) in kusy().items():
            if p.get("spoluautori") and p["schvalene"]:
                self.assertIn(x, zoznam, "schválený spoločný príspevok zapíš do socialne/dohody.json (postup v socialne/README.md)")

    def test_plan_sedi_s_dohodami(self):
        for x, d, w, p in cakajuce():
            self.assertIsNotNone(p, f"{x}: dohodnutý kus v pláne chýba; {POZOR}")
            self.assertEqual(dohody.nesulad(d, p, s.odtlacok_kusu(w, p)), "", f"{x}: {POZOR}")

    def test_casy_robota_sedia_s_dohodami(self):
        """Prejde každú minútu od dňa pred termínom: dohodnutý kus smie ísť na rad až v dohodnutom čase, a vtedy musí."""
        for x, d, w, p in cakajuce():
            t = dohody.termin(d).astimezone(dt.timezone.utc)
            for i in range(-24 * 60, 120):
                v = c.plan(t + i * MIN)
                rad = v["den"] >= d["datum"] and v["hned"] in (("zverejni", "reels") if w.reel else ("zverejni", "prispevky"))
                self.assertEqual(rad, i >= 0, f"{x}: robot by ho {'pustil' if rad else 'nepustil'} o {(t + i * MIN).astimezone(dohody.PASMO):%d. %m. %H:%M}, dohodnuté je {d['datum']} {d['cas']}; {POZOR}")

    def test_v_dohodnuty_den_nema_web_iny_kus(self):
        for x, d, w, p in cakajuce():
            self.assertEqual([q["id"] for q in s.nacitaj(w) if q["datum"] == d["datum"] and not q["fb"]], [d["id"]] if not p["fb"] else [])


class Poistka(unittest.TestCase):
    W = s.WEBY[0]
    D = {"web": "mesto", "druh": "prispevok", "id": "a", "partner": "obec", "datum": "2027-01-11", "cas": "09:23", "schvalene": "2027-01-02", "odtlacok": "ok"}
    T = dt.datetime(2027, 1, 11, 8, 23, tzinfo=dt.timezone.utc)

    def p(self, **k):
        return {"id": "a", "datum": "2027-01-11", "schvalene": True, "text": "T", "tagy": "", "popisy": ["a"], "spoluautori": ["obec"], "fb": None, "ig": None, **k}

    def skus(self, p, teraz=T, odtlacok="ok", dohoda=True):
        with mock.patch.object(dohody, "nacitaj", return_value={("mesto", "prispevok", "a"): self.D} if dohoda else {}), mock.patch.object(s, "odtlacok_kusu", return_value=odtlacok):
            smu, chyby = s.podla_dohod(self.W, [p], teraz)
        return bool(smu), bool(chyby)

    def test_len_v_dohodnutom_case(self):
        for posun, ma in {-600: (False, False), -1: (False, False), 0: (True, False), 119: (True, False), 121: (False, True)}.items():
            self.assertEqual(self.skus(self.p(), self.T + posun * MIN), ma, posun)

    def test_zmena_alebo_chybajuca_dohoda_zastavi(self):
        for p, k in ((self.p(), {"odtlacok": "iny"}), (self.p(), {"dohoda": False}), (self.p(datum="2027-01-10"), {}), (self.p(spoluautori=[]), {}), (self.p(schvalene=False), {})):
            self.assertEqual(self.skus(p, **k), (False, True))

    def test_bezne_kusy_a_ukazky_neriesi(self):
        self.assertEqual(self.skus(self.p(spoluautori=[]), dohoda=False), (True, False))
        self.assertEqual(self.skus(self.p(schvalene=False), dohoda=False), (False, False))

    def test_dohodnuty_ide_prvy(self):
        dnes = dt.date(2027, 1, 11)
        stary, zaseknuty = self.p(id="b", datum="2027-01-09", spoluautori=[]), self.p(id="c", spoluautori=[], fb=s.PREBIEHA)
        self.assertEqual(s.vyber([stary, zaseknuty, self.p()], dnes)["id"], "a")

    def test_odtlacok_zachyti_text_aj_obrazok(self):
        w, p = next((w, p) for w, p in kusy().values() if p.get("spoluautori") and not w.reel)
        povodny = s.odtlacok_kusu(w, p)
        self.assertNotEqual(povodny, s.odtlacok_kusu(w, {**p, "text": p["text"] + "."}))
        with mock.patch.dict(s.VYZVY, {"mesto": ("Iná veta {}", "inde")}):  # vetu s webom pridáva robot, partner ju videl tiež
            self.assertNotEqual(povodny, s.odtlacok_kusu(w, p))
        with mock.patch.object(dohody.Path, "read_bytes", return_value=b"iny"):
            self.assertNotEqual(povodny, s.odtlacok_kusu(w, p))

    def test_beh_nezverejni_porusenu_dohodu(self):
        with mock.patch.object(s, "nacitaj", return_value=[self.p()]), mock.patch.object(dohody, "nacitaj", return_value={}), \
                mock.patch.object(s, "odtlacok_kusu", return_value="x"), mock.patch.object(s, "zverejni") as von, redirect_stdout(io.StringIO()) as vypis:
            self.assertFalse(s.spusti(self.W, "prispevky", "t", ""))
        von.assert_not_called()
        self.assertIn("dohoda s partnerom", vypis.getvalue())


if __name__ == "__main__":
    unittest.main()
