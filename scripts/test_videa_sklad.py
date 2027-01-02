"""python scripts/test_videa_sklad.py"""
import json
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import nasadenie_znova as n
import videa_sklad as v

DATA, INE = b"\0\0\0\x18ftypmp42 video", b"ine video"
ok = lambda d: mock.Mock(ok=True, content=d)  # noqa: E731
nie = mock.Mock(ok=False, status_code=404, content=b"")


class Sklad(unittest.TestCase):
    def setUp(self):
        t = tempfile.TemporaryDirectory()
        self.addCleanup(t.cleanup)
        soc = Path(t.name) / "socialne"
        self.video = soc / "reels" / "a" / "video.mp4"
        self.video.parent.mkdir(parents=True)
        for k, h in (("SOC", soc), ("KOREN", Path(t.name))):
            p = mock.patch.object(v, k, h)
            p.start()
            self.addCleanup(p.stop)

    def zapis(self, data=DATA):
        v.zapis(self.video).write_text(json.dumps({"blob": v.odtlacok(data), "bajty": len(data), "sirka": 1080, "vyska": 1920}))

    def test_odtlacok_ako_git(self):
        self.assertEqual(v.odtlacok(b""), "e69de29bb2d1d6434b8b29ae775ad8c2e48c5391")

    def test_zo_skladu_len_presne_schvalene_video(self):
        self.zapis()
        with mock.patch.object(v, "v_gite", return_value=""):
            with mock.patch.object(v.requests, "get", return_value=ok(DATA)):
                v.zabezpec(self.video.parent)
                self.assertEqual(self.video.read_bytes(), DATA)
                self.assertIn("/mesto-videa/main/reels/a/video.mp4", v.verejna(self.video))
            self.video.unlink()
            with mock.patch.object(v.requests, "get", return_value=ok(INE)):
                v.zabezpec(self.video.parent)
            self.assertFalse(self.video.exists())  # kontrola kvality potom kus nepustí

    def test_poistka_je_stare_miesto(self):
        self.zapis()
        with mock.patch.object(v, "v_gite", return_value=v.odtlacok(DATA)), mock.patch.object(v.subprocess, "run", return_value=mock.Mock(stdout="abc\n")), \
                mock.patch.object(v.requests, "get", side_effect=lambda u, **_: nie if "mesto-videa" in u else ok(DATA)):
            self.assertIn("/mestovcislach/abc/socialne/reels/a/video.mp4", v.stiahni(self.video))
            self.assertIn("/mestovcislach/abc/", v.verejna(self.video))

    def test_novsia_verzia_v_repozitari_ma_prednost(self):
        self.zapis()
        with mock.patch.object(v, "v_gite", return_value=v.odtlacok(INE)), mock.patch.object(v.subprocess, "run", return_value=mock.Mock(stdout="abc\n")):
            self.assertEqual([u.split("/")[4] for u, _ in v.zdroje(self.video)], ["mestovcislach"])

    def test_chybajuci_odtlacok_sa_nahlasi(self):
        with mock.patch.object(v, "v_gite", return_value=""):
            self.assertIn("uloz", v.nesedi(self.video))
            self.zapis()
            self.video.write_bytes(INE)
            self.assertIn("líši", v.nesedi(self.video))


class NasadenieZnova(unittest.TestCase):
    def test_rozhodnutie(self):
        skip = ("c", "[CF-Pages-Skip] stav")
        self.assertEqual(n.rozhodni("a", [skip, ("a", "Dáta")]), "znova")
        self.assertEqual(n.rozhodni("a", [("b", "Dáta"), ("a", "Dáta")]), "")
        self.assertEqual(n.rozhodni("a", [("a", "Nasadenie webu znova: pokus po x")]), "koniec")
        self.assertEqual(n.rozhodni("pr", [skip]), "")


if __name__ == "__main__":
    unittest.main()
