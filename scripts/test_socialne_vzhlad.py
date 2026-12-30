"""Testy čítania vzhľadu profilov: python scripts/test_socialne_vzhlad.py"""
import subprocess
import tempfile
import unittest
from base64 import b64decode
from pathlib import Path
from unittest import mock

import socialne as s
import socialne_vzhlad as v


def odmietnute(kod):
    e = s.Odmietnute("nie")
    e.kod = kod
    return e


class Vzhlad(unittest.TestCase):
    def test_len_obrazky_z_instagramu(self):
        self.assertTrue(v.nas_obrazok("https://scontent-a.cdninstagram.com/x.jpg?a=1"))
        for zle in (None, "", "http://a.cdninstagram.com/x", "https://cdninstagram.com.zle.sk/x", "file:///etc/passwd"):
            self.assertFalse(v.nas_obrazok(zle))

    def test_bez_titulky_skusi_znova(self):
        with mock.patch.object(s, "volaj", side_effect=[odmietnute(100), {"business_discovery": {"name": "N"}}]) as m:
            self.assertEqual(v.profil({"ig": "1", "token": "t"}, "a.b")["name"], "N")
        self.assertIn("thumbnail_url", m.call_args_list[0].kwargs["fields"])
        self.assertNotIn("thumbnail_url", m.call_args_list[1].kwargs["fields"])
        with mock.patch.object(s, "volaj", side_effect=odmietnute(200)) as m, self.assertRaises(s.Chyba):
            v.profil({"ig": "1", "token": "t"}, "a.b")
        self.assertEqual(m.call_count, 1)
        with self.assertRaises(s.Chyba):
            v.profil({}, "a){id}")

    def test_harok_drzi_poradie(self):
        with tempfile.TemporaryDirectory() as t:
            t = Path(t)
            subprocess.run(["ffmpeg", "-v", "error", "-f", "lavfi", "-i", "color=c=red:s=20x30:d=1", "-frames:v", "1", str(t / "a.png")], check=True)
            self.assertIsNone(v.harok([None, None], 4, 20, 30, t))
            (t / "von.jpg").write_bytes(b64decode(v.harok([None, t / "a.png", None, None, t / "a.png"], 4, 20, 30, t)))
            r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(t / "von.jpg"), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], check=True, capture_output=True).stdout
            self.assertEqual(len(r), 80 * 60 * 3)
            cervena = lambda x, y: r[(y * 80 + x) * 3] > 200 and r[(y * 80 + x) * 3 + 1] < 60
            self.assertEqual([cervena(x, y) for x, y in ((10, 15), (30, 15), (50, 15), (10, 45))], [False, True, False, True])


if __name__ == "__main__":
    unittest.main()
