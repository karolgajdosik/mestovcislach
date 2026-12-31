"""Prehľad na kontrolu obsahu deň vopred: nesmie vynechať nič, čo má v ten deň vyjsť. Spustenie: python scripts/test_den_vopred.py"""
import unittest

import den_vopred as d
import socialne as s


class DenVopred(unittest.TestCase):
    def test_vsetko_schvalene_na_den(self):
        dni = sorted({p["datum"] for x in s.WEBY + s.REELS for p in s.nacitaj(x) if p["schvalene"] is True and p["datum"] and not s.hotove(p)})
        if not dni:
            self.skipTest("nič nie je naplánované")
        caka = {(x.id, p["id"]) for x in s.WEBY + s.REELS + s.PRIBEHY for p in s.nacitaj(x) if p["datum"] == dni[-1] and p["schvalene"] is True and not s.hotove(p)}
        self.assertLessEqual(caka, {(x.id, p["id"]) for x, p, _ in d.kusy(dni[-1])})

    def test_kazdy_stav_ma_popis(self):
        self.assertEqual(set(d.STAVY), {"sedi", "datum", "starsie", "nesedi", "neoverene", "pevne"})


if __name__ == "__main__":
    unittest.main()
