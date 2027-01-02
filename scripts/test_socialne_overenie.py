"""Test overenia profilov (bez siete): python scripts/test_socialne_overenie.py"""
import unittest
from unittest import mock

import socialne as s
import socialne_overenie as o


class Overenie(unittest.TestCase):
    def setUp(self):
        s.obmedzenia.clear()
        self.addCleanup(s.obmedzenia.clear)

    def test_mena(self):
        self.assertEqual(o.mena({"inputs": {"profily": " @Mesto.A, mesto_b,mesto.a ,"}}), ["mesto.a", "mesto_b"])
        for zle in ("", "a){id}", "x," * 3 + "a b", ",".join(f"m{i}" for i in range(o.NAJVIAC + 1))):
            with self.assertRaises(s.Chyba):
                o.mena({"inputs": {"profily": zle}})
        with self.assertRaises(s.Chyba):
            o.mena({"inputs": None})

    def volaj(self, odpovede):
        def fn(metoda, cesta, token, fields):
            x = odpovede[fields.split("(")[1].split(")")[0]]
            if isinstance(x, int):
                e = s.Odmietnute(f"kód {x}")
                e.kod = x
                if x in s.OBMEDZENIE:
                    s.obmedzenia.append(str(e))
                raise e
            return {"business_discovery": x}
        return mock.patch.object(s, "volaj", fn)

    def test_stavy(self):
        a = {"username": "a", "name": "A", "website": "https://a.sk", "followers_count": 5, "media_count": 2,
             "media": {"data": [{"timestamp": "2026-12-01T10:00:00+0000"}, {"timestamp": "2026-12-30T10:00:00+0000"}]}}
        with self.volaj({"a": a, "b": 110, "c": {"username": "c"}}):
            v = o.zbierka({"ig": "1", "token": "t"}, ["a", "b", "c"], 0)
        self.assertEqual((v["a"]["stav"], v["a"]["posledny"], v["a"]["web"]), ("ok", "2026-12-30T10:00:00Z", "https://a.sk"))
        self.assertEqual(v["b"]["stav"], "nedostupny")
        self.assertIsNone(v["c"]["posledny"])

    def test_obmedzenie_zastavi(self):
        with self.volaj({"a": 4, "b": {"username": "b"}}):
            v = o.zbierka({"ig": "1", "token": "t"}, ["a", "b"], 0)
        self.assertEqual(list(v), ["a"])
        self.assertEqual(v["a"]["stav"], "chyba")


if __name__ == "__main__":
    unittest.main()
