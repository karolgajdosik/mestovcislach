"""Testy čítania vzhľadu profilov: python scripts/test_socialne_vzhlad.py"""
import datetime as dt
import subprocess
import tempfile
import unittest
from base64 import b64decode
from pathlib import Path
from unittest import mock

import socialne as s
import socialne_vzhlad as v
import video_pohyb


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

    def test_krajne_videa(self):
        teraz = dt.datetime(2027, 1, 10, tzinfo=dt.timezone.utc)
        video = lambda n, den=1, url="https://a.cdninstagram.com/v": {"media_type": "VIDEO", "media_url": url, "view_count": n, "timestamp": f"2027-01-{den:02d}T00:00:00+0000"}
        media = [video(n) for n in (5, 90, 1, 70, 40, 3, 80)] + [video(999, 9), video(998, url=None), {**video(997), "media_type": "IMAGE"}, video(None)]
        self.assertEqual([(s_, m["view_count"]) for s_, m in v.krajne(media, teraz)], [("silne", 90), ("silne", 80), ("silne", 70), ("slabe", 5), ("slabe", 3), ("slabe", 1)])
        self.assertEqual(v.krajne([video(1)], teraz), [])

    def test_meranie_videa(self):
        """Dve sekundy stojí červená, potom strih na modrú, po ktorej sa pohybuje biely pás."""
        with tempfile.TemporaryDirectory() as t:
            ciel = Path(t) / "v.mp4"
            subprocess.run(["ffmpeg", "-v", "error", "-f", "lavfi", "-i", "color=c=red:s=180x320:r=30:d=2", "-f", "lavfi", "-i", "color=c=blue:s=180x320:r=30:d=2",
                            "-f", "lavfi", "-i", "color=c=white:s=180x40:r=30:d=2", "-filter_complex", "[1][2]overlay=0:t*120[b];[0][b]concat=n=2", "-pix_fmt", "yuv420p", str(ciel)], check=True)
            f = video_pohyb.snimky(ciel)
            rezy = video_pohyb.strihy(f)
            self.assertEqual(rezy, [20])
            p = video_pohyb.pohyb(f, rezy)
            self.assertLess(p[:18].max(), 0.01)
            self.assertGreater(p[21:].min(), 0.05)

    def test_strih_v_tmavom_videu(self):
        import numpy as np
        f = np.zeros((40, video_pohyb.V, video_pohyb.S, 3), np.int16)
        f[:20, :64] = 20
        f[20:, 64:] = 20
        self.assertEqual(video_pohyb.strihy(f), [20])
        self.assertEqual(video_pohyb.strihy(f[:20]), [])


if __name__ == "__main__":
    unittest.main()
