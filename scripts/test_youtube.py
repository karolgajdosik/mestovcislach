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


def kedy(den="2027-01-20", cas="15:40"):
    return dt.datetime.fromisoformat(f"{den}T{cas}").replace(tzinfo=y.PASMO)


class Vyber(unittest.TestCase):
    def setUp(self):  # testy nesmú závisieť od hodiny, v ktorej bežia
        povodne = y.vyber
        self.enterContext(mock.patch.object(y, "vyber", lambda v, teraz=None: povodne(v, teraz or kedy())))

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
        """Druhé video dňa vychádza na sieťach až večer, na YouTube je preto najskôr v ten večer; yt_prednost predbehne staršie."""
        kusy = [p("prve", datum="2027-01-02", fb=None, ig=None), p("druhe", datum="2027-01-01", cas="19:23", fb=None, ig=None)]
        self.assertEqual([(d, c, q["id"]) for d, c, q in y.plan(kusy, dt.datetime(2027, 1, 1, 9))], [("2027-01-01", "19:23", "druhe"), ("2027-01-02", "15:23", "prve")])
        self.assertEqual(y.vyber([p("stare", datum="2027-01-01"), p("skor", datum="2027-01-02", yt_prednost=True)])["id"], "skor")

    def test_plan_dve_denne_od_januara(self):
        z = [{"id": f"z{n}", "schvalene": True, "poradie": n, "zasoba": True} for n in range(1, 6)]
        reely = [p("r", datum="2027-01-02", fb=None, ig=None), p("partner", datum="2027-01-01", spoluautori=["x"]), p("f", datum="2027-01-02", film=True, fb=None, ig=None)]
        von = y.plan([*z, *reely, p("dnes", yt="v", yt_datum="2026-12-30")], dt.datetime(2026, 12, 30, 18))
        self.assertEqual([(d[-2:], c[:2], q["id"]) for d, c, q in von], [("31", "15", "z1"), ("01", "15", "z2"), ("01", "19", "z3"), ("02", "15", "r"), ("02", "19", "z4"), ("02", "15", "f"), ("03", "15", "z5")])

    def test_druhe_az_vecer_a_film_navyse(self):
        den, prve = "2027-01-20", p("prve", yt="v", yt_datum="2027-01-20")
        self.assertIsNone(y.vyber([prve, p("b")], kedy(den, "19:00")))
        self.assertEqual(y.vyber([prve, p("b")], kedy(den, "19:30"))["id"], "b")
        self.assertIsNone(y.vyber([prve, p("druhe", yt="w", yt_datum=den), p("b")], kedy(den, "21:00")))
        self.assertIsNone(y.vyber([p("prve", yt="v", yt_datum="2026-12-31"), p("b")], kedy("2026-12-31", "21:00")), "v decembri ešte jedno denne")
        film = p("f", datum=den, film=True, fb=None, ig=None)
        self.assertEqual(y.vyber([film, p("b")], kedy(den))["id"], "f")
        self.assertEqual(y.vyber([{**film, "yt": "x", "yt_datum": den}, p("b")], kedy(den))["id"], "b")
        self.assertIsNone(y.vyber([{**film, "datum": "2027-01-21"}], kedy(den)))
        self.assertIsNone(y.vyber([{**film, "schvalene": False}], kedy(den)))

    def test_druhe_video_a_film_nenasadzuju_web(self):
        """Web sa po druhom videu a filme nenasadzuje, ukáže ich pri najbližšom nasadení."""
        prve, druhe, film = p("prve"), p("druhe"), p("f", datum="2027-01-20", film=True, fb=None, ig=None)
        volane, dnes = [], "2027-01-20"

        def zverejni(h, q, d, u, na_web=True):
            q.update(yt="v", yt_datum=dnes)
            volane.append((q["id"], na_web))
        for cas, ma in (("15:40", [("f", False), ("prve", True)]), ("19:40", [("druhe", False)])):
            volane.clear()
            with mock.patch.dict(y.os.environ, {k: "x" for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN")}), mock.patch.object(y, "dt") as d, mock.patch.object(y.sys, "argv", ["x", "dalsie"]), \
                    mock.patch.multiple(y, prihlas=mock.Mock(), over_kanal=mock.Mock(), nacitaj=lambda: [prve, druhe, film], zverejni=zverejni, vyber=lambda v, povodne=y.vyber, k=kedy(dnes, cas): povodne(v, k)):
                d.datetime.now.return_value = kedy(dnes, cas)
                druhe["datum"] = "2027-01-15"
                self.assertEqual(y.main(), 0)
            self.assertEqual(volane, ma)

    def test_vycerpany_strop_nie_je_chyba_ine_odmietnutie_ano(self):
        for dovod, kod in (("400, uploadLimitExceeded", 0), ("403, forbidden", 1)):
            with mock.patch.object(y.sys, "argv", ["y", "video", "a"]), mock.patch.dict(y.os.environ, {k: "x" for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN")}), mock.patch("builtins.print"), \
                    mock.patch.multiple(y, prihlas=mock.Mock(), over_kanal=mock.Mock(), nacitaj=lambda: [p("a")], zverejni=mock.Mock(side_effect=s.Odmietnute(dovod))):
                self.assertEqual(y.main(), kod)

    def test_pred_casom_nic_nezverejni(self):
        class Cas(dt.datetime):
            @classmethod
            def now(cls, tz=None):
                return cls(2027, 1, 1, 1, 17)
        with mock.patch.object(y.dt, "datetime", Cas), mock.patch.object(y.sys, "argv", ["x", "dalsie"]), mock.patch.object(y, "prihlas") as prihlas, mock.patch("builtins.print"):
            self.assertEqual(y.main(), 0)
        prihlas.assert_not_called()

    def test_najviac_jedno_popoludni(self):
        self.assertIsNone(y.vyber([p(yt="v", yt_datum="2027-01-20"), p("b")]))
        self.assertEqual(y.vyber([p(yt="v", yt_datum="2026-01-01"), p("b")])["id"], "b")

    def test_preruseny_beh_zastavi(self):
        with self.assertRaises(s.Chyba):
            y.vyber([p(yt=s.PREBIEHA), p("b")])


class Naraz(unittest.TestCase):
    Z = {"schvalene": True, "zasoba": True, "text": "T", "tagy": ""}

    def spusti(self, vsetky, zlyha=None, dovod="400, uploadLimitExceeded"):
        kroky = []

        def zverejni(h, q, d, ulozit, cakat=True):
            if q["id"] == zlyha:
                raise s.Odmietnute(dovod)
            q["yt"] = "v"
            kroky.append(q["id"])
        with mock.patch.multiple(y, zverejni=zverejni, posli_commit=lambda m: kroky.append(m), pockaj=mock.Mock(), dnes=lambda: "2026-12-30"), mock.patch("builtins.print"):
            try:
                self.assertEqual(y.naraz({}, vsetky), 0)
            except s.Odmietnute:
                kroky.append("chyba")
        return kroky

    def kusy(self):
        return [{**self.Z, "id": "z1", "poradie": 1, "web": "2026-12-30"}, {**self.Z, "id": "z2", "poradie": 2, "web": "2026-12-30"}, {**self.Z, "id": "nie-na-webe", "poradie": 3},
                p("vydane", datum="2026-12-28"), p("nevydane", fb=None), p("partner", spoluautori=["x"]), p("film", film=True), p("uz", yt="v")]

    def test_len_co_je_na_webe_a_jedno_nasadenie(self):
        self.assertEqual(self.spusti(self.kusy()), ["z2", "z1", "vydane", "Sociálne siete: 3 videí na YouTube, nasadenie webu"])

    def test_video_z_pozvanky_ide_pred_zasobou(self):
        self.assertEqual(self.spusti([*self.kusy(), p("pozvanka", yt_prednost=True)])[:2], ["pozvanka", "z2"])

    def test_strop_kanala_zastavi_a_ulozi_hotove(self):
        self.assertEqual(self.spusti(self.kusy(), "vydane"), ["z2", "z1", "Sociálne siete: 2 videí na YouTube, nasadenie webu"])

    def test_nespracovane_video_sa_nahlasi_a_stara_kopia_ostane(self):
        """30. 12. 2026: YouTube videá prijal a hlásil ako verejné, ale nespracoval ich, a na kanáli ich nebolo."""
        for chyba, zmazane in ((None, ["stare"]), (y.Pomale("včas"), [])):
            kusy, mazanie = [{**self.Z, "id": "z1", "poradie": 1, "web": "2026-12-30", "yt_stare": "stare"}], []
            with mock.patch.multiple(y, zverejni=lambda h, q, *a, **k: q.update(yt="v"), posli_commit=mock.Mock(), uloz_bez_nasadenia=mock.Mock(), pockaj=mock.Mock(side_effect=chyba), dnes=lambda: "2026-12-30",
                                     posli=lambda m, a, **k: mazanie.append(k["params"]["id"])), mock.patch("builtins.print"):
                if chyba:
                    self.assertRaises(y.Pomale, y.naraz, {}, kusy)
                else:
                    self.assertEqual(y.naraz({}, kusy), 0)
            self.assertEqual((mazanie, "yt_stare" in kusy[0]), (zmazane, bool(chyba)))

    def test_kopia_ktora_uz_nie_je_nevadi_iny_zakaz_ano(self):
        for dovod, ostane in (("404, videoNotFound", False), ("403, forbidden", True)):
            q = p("a", yt="nove", yt_stare="stare")
            with mock.patch.multiple(y, pockaj=mock.Mock(), uloz_bez_nasadenia=mock.Mock(), posli=mock.Mock(side_effect=s.Odmietnute(dovod))), mock.patch("builtins.print"):
                if ostane:
                    self.assertRaises(s.Odmietnute, y.uprac, {}, [q])
                else:
                    y.uprac({}, [q])
            self.assertEqual("yt_stare" in q, ostane)

    def test_kontrola_ukaze_stav_a_chybajuce_v_zozname(self):
        odpovede = {"channels": {"items": [{"contentDetails": {"relatedPlaylists": {"uploads": "UU"}}}]}, "playlistItems": {"items": [{"contentDetails": {"videoId": "a"}}]},
                    "videos": {"items": [{"id": q, "status": {"privacyStatus": "public", "uploadStatus": "uploaded"}, "processingDetails": {"processingStatus": "processing"}} for q in "ab"]}}
        with mock.patch.object(y, "posli", lambda m, a, **k: mock.Mock(json=lambda: odpovede[a.rsplit("/", 1)[-1]])), mock.patch("builtins.print") as vypis:
            y.stavy({}, [p("prve", yt="a"), p("druhe", yt="b"), p("nenahrate")])
        riadky = [c.args[0] for c in vypis.call_args_list]
        self.assertEqual([("CHÝBA" in q, "processing" in q) for q in riadky], [(False, True), (True, True)])

    def test_ina_chyba_beh_zastavi_nacerveno(self):
        self.assertEqual(self.spusti(self.kusy(), "z1", "403, forbidden"), ["z2", "Sociálne siete: 1 videí na YouTube, nasadenie webu", "chyba"])

    def test_nahravanie_naraz_nechava_miesto_dvom_dennym(self):
        v = [{**self.Z, "id": f"z{i}", "poradie": i, "web": "2026-12-30"} for i in range(12)]
        self.assertEqual(len(self.spusti(v)), y.NARAZ + 1)
        self.assertEqual(y.dnesne([{**q, "yt": "v", "yt_datum": "2026-12-31"} for q in v[-y.NARAZ:]], "2026-12-31"), 0)

    def test_stavy_nenasadzuju_web(self):
        with tempfile.TemporaryDirectory() as t, mock.patch.object(y, "priecinok", lambda q: Path(t)), mock.patch.object(s, "git") as git:
            y.uloz_bez_nasadenia({**p(), "zasoba": True}, "yt prebieha")
            self.assertNotIn("zasoba", json.loads((Path(t) / "reel.json").read_text(encoding="utf-8")))
        self.assertTrue(next(c.args[-1] for c in git.call_args_list if c.args[0] == "commit").startswith("[CF-Pages-Skip] "))


def mp4(sirka=1080, vyska=1920, pasp=(1, 1)) -> bytes:
    blok = lambda typ, d: (len(d) + 8).to_bytes(4, "big") + typ + d
    tkhd = blok(b"tkhd", bytes(76) + (sirka << 16).to_bytes(4, "big") + (vyska << 16).to_bytes(4, "big"))
    return blok(b"ftyp", b"isom") + blok(b"moov", blok(b"trak", tkhd + blok(b"pasp", b"".join(x.to_bytes(4, "big") for x in pasp))))


class Subory(unittest.TestCase):
    def test_workflow_ma_ffmpeg(self):
        """31. 12. 2026: kontrola videa pred nahratím potrebuje ffprobe, workflow ho nemal a nič sa nenahralo."""
        w = (Path(y.__file__).resolve().parents[1] / ".github/workflows/youtube.yml").read_text(encoding="utf-8")
        self.assertLess(w.index("install -y -qq ffmpeg"), w.index("name: Spustiť"))

    def test_chybny_pomer_sa_nenahra(self):
        y.over_subor({"id": "a"}, mp4())
        y.over_subor({"id": "a", "film": True}, mp4(1920, 1080))
        for q, v in (({"id": "a"}, mp4(pasp=(115, 1))), ({"id": "a"}, mp4(1080, 1350)), ({"id": "a", "film": True}, mp4()), ({"id": "a"}, b"nie je video")):
            with self.assertRaises(s.Chyba):
                y.over_subor(q, v)

    def test_vsetky_videa_maju_spravny_pomer_stran(self):
        """Zlý pomer bodov prehrávač roztiahne a YouTube video nespracuje. Platí pre videá všetkých troch webov."""
        koren = Path(y.__file__).resolve().parents[1] / "socialne"
        subory = [*koren.glob("reels*/*/video.mp4"), *koren.glob("youtube/*/video.mp4"), *koren.glob("filmy/*/video.mp4"), *koren.glob("web/*.mp4")]
        self.assertGreater(len(subory), 300)
        for f in subory:
            if "trencin-najmensie-obce" in str(f):  # partnerské video 4 : 5, na YouTube nejde
                continue
            with self.subTest(f.parent.name + "/" + f.name), f.open("rb") as v:
                y.over_subor({"id": f.parent.name, "film": f.parent.parent.name == "filmy"}, v.read())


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

    def spusti(self, zaciatok, nahratie=None, sukromie="public", kvalita=()):
        kroky, q = [], p()

        def falosne(metoda, adresa, **k):
            kroky.append((metoda, adresa.split("?")[0].rsplit("/", 1)[-1]))
            if metoda == "PUT":
                return nahratie or Odpoved(telo={"id": "vid"})
            if metoda == "GET":
                return Odpoved(telo={"items": [{"status": {"uploadStatus": "processed", "privacyStatus": sukromie}, "processingDetails": {"processingStatus": "succeeded"}}]})
            return zaciatok if adresa.endswith("/videos") else Odpoved(403)
        chyba = None
        with tempfile.TemporaryDirectory() as t, mock.patch.object(y.requests, "request", falosne), mock.patch.object(y.kvalita, "video", return_value=kvalita), mock.patch("builtins.print"):
            for f in ("video.mp4", "obal.jpg"):
                (Path(t) / f).write_bytes(mp4())
            try:
                y.zverejni({}, q, Path(t), lambda r, popis: kroky.append(r["yt"]))
            except s.Chyba as e:
                chyba = e
        self.assertEqual("yt_datum" in q, q.get("yt") == "vid")
        return q.get("yt"), kroky, chyba

    def test_nekvalitne_video_sa_nenahra(self):
        yt, kroky, chyba = self.spusti(Odpoved(adresa=self.ADRESA), kvalita=["video.mp4 nemá zvuk"])
        self.assertEqual((yt, kroky), (None, []))
        self.assertIn("nemá zvuk", str(chyba))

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
