"""Testy zberu sledovaných profilov: python scripts/test_socialne_sledovane.py"""
import datetime as dt
import json
import unittest
from unittest import mock

import socialne as s
import socialne_sledovane as z

ATOM = b"""<feed xmlns="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/"><title>Kan\xc3\xa1l</title>
<entry><title>Video</title><link rel="alternate" href="https://y/1"/><published>2026-12-29T10:00:00+01:00</published>
<media:group><media:description>Popis</media:description><media:community><media:statistics views="12"/></media:community></media:group></entry></feed>"""
RSS = b"""<rss><channel><title>Web</title><item><title>A &amp;amp; B</title><link>https://w/1</link><pubDate>Tue, 29 Dec 2026 10:00:00 +0100</pubDate><description>&lt;p&gt;Text&lt;/p&gt;</description></item></channel></rss>"""


class Sledovane(unittest.TestCase):
    def test_kanaly(self):
        a = z.kanal(ATOM, "x")
        self.assertEqual((a["nazov"], a["prispevky"][0]["prehratia"], a["prispevky"][0]["kedy"], a["prispevky"][0]["text"]), ("Kanál", 12, "2026-12-29T09:00:00Z", "Popis"))
        r = z.kanal(RSS, "x")["prispevky"][0]
        self.assertEqual((r["nadpis"], r["text"], r["kedy"], r["url"]), ("A & B", "Text", "2026-12-29T09:00:00Z", "https://w/1"))
        for zle in (b"<html>", b'<!DOCTYPE x [<!ENTITY a "b">]><rss/>'):
            with self.assertRaises(s.Chyba):
                z.kanal(zle, "x")

    def test_instagram(self):
        odpoved = {"business_discovery": {"name": "N", "followers_count": 5, "media": {"data": [
            {"caption": "t", "permalink": "p", "timestamp": "2026-12-29T09:00:00+0000", "comments_count": 1, "media_type": "VIDEO", "media_product_type": "REELS"}]}}}
        with mock.patch.object(s, "volaj", return_value=odpoved):
            p = z.instagram({"ig": "1", "token": "t"}, "a.b_c")["prispevky"][0]
        self.assertEqual((p["druh"], p["lajky"], p["komentare"], p["kedy"]), ("reel", None, 1, "2026-12-29T09:00:00Z"))
        with self.assertRaises(s.Chyba):
            z.instagram({}, "a){id}")

    def test_jeden_zly_profil_nezhodi_ostatne(self):
        def ig(u, meno):
            if meno == "zly":
                raise s.Chyba("nie")
            return {"prispevky": [1]}
        with mock.patch.object(s, "ucty", return_value={}), mock.patch.object(z, "instagram", ig):
            v = z.zbierka({"instagram": ["zly", "dobry"], "youtube": [], "weby": []}, "t", "")
        self.assertEqual([(p["meno"], p["chyba"], p["prispevky"]) for p in v], [("zly", "nie", []), ("dobry", None, [1])])

    def test_kedy_citat(self):
        t = dt.datetime(2026, 12, 29, 12, tzinfo=dt.timezone.utc)
        self.assertFalse(z.treba({"zoznam": "a", "vygenerovane": "2026-12-29T00:00:00Z"}, "a", t))
        self.assertTrue(z.treba({"zoznam": "b", "vygenerovane": "2026-12-29T00:00:00Z"}, "a", t))
        self.assertTrue(z.treba({"zoznam": "a", "vygenerovane": "2026-12-28T12:00:00Z"}, "a", t))
        self.assertTrue(z.treba({}, "a", t))

    def test_zoznam(self):
        d = json.loads(z.ZOZNAM.read_text(encoding="utf-8"))
        self.assertEqual(set(d), {"instagram", "youtube", "weby"})
        self.assertTrue(all(z.MENO.fullmatch(m) for m in d["instagram"]))
        self.assertTrue(all(w.startswith("https://") for w in d["weby"]))


if __name__ == "__main__":
    unittest.main()
