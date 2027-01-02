"""Testy zverejňovania na sociálne siete (bez siete): python scripts/test_socialne.py"""
import datetime as dt
import json
import subprocess
import tempfile
import unittest
from dataclasses import replace
from pathlib import Path
from unittest import mock

from test_den_vopred import DenVopred  # noqa: F401  (spustí sa spolu s týmito testami)
import socialne as s
import videa_sklad

DNES = dt.date(2027, 1, 11)
U = {"web": "mesto", "fb": "1", "ig": "2", "token": "t"}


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


class Nasadenie(unittest.TestCase):
    """Skutočné commity v dočasnom repozitári: web sa nasadí len vtedy, keď sa zmení to, čo ukazuje."""

    def sprava(self, w, popis):
        with tempfile.TemporaryDirectory() as t:
            def git(*a, kde=f"{t}/kopia"):
                return subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@t", *a], cwd=kde, check=True, capture_output=True, text=True).stdout.strip()
            git("init", "-q", "--bare", "-b", "main", "von.git", kde=t)
            git("clone", "-q", "von.git", "kopia", kde=t)
            git("commit", "-q", "--allow-empty", "-m", "start")
            git("push", "-q", "origin", "HEAD:main")
            git("branch", "-q", "--set-upstream-to=origin/main")
            w = replace(w, priecinok=Path(t) / "kopia" / "x")
            (w.priecinok / "a").mkdir(parents=True)
            with mock.patch.object(s, "git", git):
                s.uloz(w, p(), popis)
            return git("log", "-1", "--format=%s", "origin/main")

    def test_len_zverejnene_videa_mesta(self):
        reel = s.REELS[0]
        for w, popis, nasadi in ((reel, "ig zverejnené", True), (reel, "yt zverejnené", True), (reel, "ig prebieha", False), (reel, "fb nevyšlo, skúsi sa znova", False),
                                 (s.REELS[1], "ig zverejnené", False), (s.WEBY[0], "ig zverejnené", False), (s.PRIBEHY[0], "ig zverejnené", False), (s.MESTO_DNA, "ig zverejnené", False)):
            sprava = self.sprava(w, popis)
            self.assertEqual(sprava, f"{'' if nasadi else '[CF-Pages-Skip] '}Sociálne siete: a – {popis}")

    def test_zasoba_youtube(self):
        import youtube
        self.assertTrue(s.meni_web(youtube.WEB, "yt zverejnené") and s.meni_web(youtube.ZASOBA, "yt zverejnené"))


class MestoDna(unittest.TestCase):
    Q = {"spoluautori": ["mesto"], "siete": ["ig"], "znacka": [0.5, 0.4], "popisy": ["a"]}

    def posli(self, chyby):
        """Vráti kontajnery, ktoré robot poslal; `chyby` sú výnimky pre prvé pokusy."""
        media, chyby = [], list(chyby)

        def falosne(m, c, t, **d):
            if c == "2/media":
                media.append(d)
                if chyby:
                    raise chyby.pop(0)
            return {"id": "k", "status_code": "FINISHED"}
        with mock.patch.object(s, "volaj", falosne), mock.patch("builtins.print"):
            try:
                return s.na_instagram(U, p(**self.Q), ["u1"]), media
            except s.Chyba:
                return None, media

    def odmietnute(self, kod):
        e = s.Odmietnute("x")
        e.kod = kod
        return e

    def test_oznaci_a_pozve(self):
        von, media = self.posli([])
        self.assertEqual((von, len(media)), ("k", 1))
        self.assertEqual(json.loads(media[0]["user_tags"]), [{"username": "mesto", "x": 0.5, "y": 0.4}])
        self.assertEqual(json.loads(media[0]["collaborators"]), ["mesto"])

    def test_bez_oznacenia_len_pri_zlom_udaji(self):
        von, media = self.posli([self.odmietnute(100)])
        self.assertEqual((von, "user_tags" in media[-1], "collaborators" in media[-1]), ("k", False, True))
        for e in (self.odmietnute(368), self.odmietnute(4), self.odmietnute(190), s.Chyba("výpadok")):
            von, media = self.posli([e])
            self.assertEqual((von, len(media)), (None, 1), e)
        self.assertEqual(self.posli([self.odmietnute(100)] * 2)[0], None)

    def test_kod_chyby_z_mety(self):
        odp = mock.Mock(ok=False, status_code=400, json=lambda: {"error": {"message": "x", "code": 368}})
        with mock.patch.object(s.requests, "request", return_value=odp), self.assertRaises(s.Odmietnute) as e:
            s.volaj("POST", "2/media", "t")
        self.assertEqual(e.exception.kod, 368)

    def test_jeden_denne_a_po_chybe_stoji(self):
        a, b = p("a", datum="2027-01-10", **self.Q), p("b", **self.Q)
        self.assertIs(s.vyber_seriu([a, b], DNES), a)
        a.update(ig="1", vyslo="2027-01-11")
        self.assertIsNone(s.vyber_seriu([a, b], DNES))
        a["vyslo"] = "2027-01-10"
        self.assertIs(s.vyber_seriu([a, b], DNES), b)
        a["ig"] = s.PREBIEHA
        with self.assertRaises(s.Chyba):
            s.vyber_seriu([a, b], DNES)
        self.assertIsNone(s.vyber_seriu([p(**{**self.Q, "schvalene": False})], DNES))

    def test_ide_len_vo_vlastnom_rezime(self):
        self.assertEqual({r for r, w in s.REZIMY.items() if s.MESTO_DNA in w}, {"kontrola", "mesto-dna"})

    def test_kontrola_profilov_nic_nezverejni(self):
        volania = []

        def odmietni(text, kod):
            e = s.Odmietnute(text)
            e.kod = kod
            return e

        def volaj(metoda, cesta, token, **d):
            volania.append((metoda, cesta))
            if "business_discovery.username(firma)" in d.get("fields", ""):
                return {"business_discovery": {"name": "Firma"}}
            if metoda == "GET" and cesta == "1":
                raise odmietni("Invalid user id", 110)
            if "user_tags" in d:
                raise odmietni("neplatné", 100)
            return {"id": "9", "status_code": "FINISHED"}
        with mock.patch.object(s, "volaj", volaj), mock.patch.dict(s.os.environ, {"GITHUB_REPOSITORY": "a/b"}), mock.patch("builtins.print") as von:
            s.over_profily({"ig": "1", "token": "t"}, [p(**self.Q)], "firma, zlé{meno}")
        text = "\n".join(str(c.args[0]) for c in von.call_args_list)
        self.assertIn("profil firma: Firma", text)
        self.assertIn("pozvánka: Meta prijala", text)
        self.assertIn("označenie: Meta neprijala", text)
        self.assertNotIn("zlé", text)
        self.assertFalse([c for _, c in volania if "media_publish" in c])

    def test_pripravene_kusy(self):
        kusy = s.nacitaj(s.MESTO_DNA)
        dni = [q["datum"] for q in kusy]
        self.assertEqual(len(dni), len(set(dni)))
        ucty = [q["spoluautori"] for q in kusy]
        self.assertEqual(len(ucty), len({u for x in ucty for u in x}), "jedno mesto dvakrát alebo viac miest v jednom kuse")
        partneri = {d["partner"] for d in s.dohody.nacitaj().values()}
        for q in kusy:
            Obsah.skontroluj(self, s.MESTO_DNA, q)
            self.assertEqual((q["siete"], len(q["popisy"]), len(q["spoluautori"])), (["ig"], 1, 1))
            self.assertTrue(q["id"].startswith("mesto-dna-"))
            self.assertIn(f"@{q['spoluautori'][0]}\n", q["text"])
            self.assertTrue(all(0.05 < x < 0.95 for x in q["znacka"]))
            self.assertNotIn(q["spoluautori"][0], partneri)
            self.assertNotRegex(q["text"].lower(), r"spolupr|v spojení|spoločn")  # spoluprácu netvrdíme, kým ju mesto neprijme


class DenPlanu(unittest.TestCase):
    def test_beh_cez_polnoc_ostane_pri_svojom_dni(self):
        dnes = s.dt.datetime.now(s.ZoneInfo("Europe/Bratislava")).date()
        vcera, zajtra = dnes - dt.timedelta(1), dnes + dt.timedelta(1)
        for den, ma in {"": dnes, str(dnes): dnes, str(vcera): vcera, str(zajtra): dnes}.items():
            with mock.patch.dict(s.os.environ, {"DEN": den}):
                self.assertEqual(s.den_planu(), ma, den)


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
        self.assertNotIn("collaborators", vol[4][2])

    def test_vykanie_v_spolocnom_prispevku(self):
        q = p(vykanie=True, tagy="")
        self.assertTrue(s.text_instagram({"web": "mesto"}, q).endswith("Svoju obec nájdete na mestovcislach.sk, odkaz je v profile."))
        self.assertIn("nájdete na webe Mesto v číslach, adresu máte", s.text_facebook({"web": "mesto"}, q))
        self.assertIn("nájdeš", s.text_instagram({"web": "mesto"}, p()))

    def test_spoluautori(self):
        for obrazky, pocet in ((["u1"], 1), (["u1", "u2"], 3)):
            vol = []
            with mock.patch.object(s, "volaj", lambda m, c, t, **d: vol.append((m, c, d)) or {"id": "k", "status_code": "FINISHED"}):
                s.na_instagram(U, p(spoluautori=["profil"]), obrazky)
            media = [d for m, c, d in vol if c == "2/media"]
            self.assertEqual(len(media), pocet)
            self.assertEqual(json.loads(media[-1]["collaborators"]), ["profil"])
            self.assertTrue(all("collaborators" not in d for d in media[:-1]))
            self.assertEqual(media[-1].get("image_url"), "u1" if pocet == 1 else None)


class Pozvanka(unittest.TestCase):
    def test_kontrola_vypise_stav(self):
        def falosne(m, c, t, **d):
            return {"data": [{"username": "profil", "invite_status": "Pending"}]} if c == "9/collaborators" else {"permalink": "https://ig"}
        with mock.patch.object(s, "volaj", falosne), mock.patch("builtins.print") as vypis:
            s.odkazy(U, p(ig="9", spoluautori=["profil"]))
        self.assertIn("profil Pending", str(vypis.call_args_list))


class KontrolaOznacenia(unittest.TestCase):
    def test_vypise_oznacenie_ai(self):
        for ma, ocakavane in ((True, "ig označenie AI áno"), (False, "ig označenie AI CHÝBA")):
            with mock.patch.object(s, "volaj", lambda m, c, t, **d: {"is_ai_generated": ma} if d["fields"] == "is_ai_generated" else {"permalink": "https://x"}), mock.patch("builtins.print") as von:
                s.odkazy(U, {"id": "a", "text": "Hlas: umelá inteligencia.", "fb": None, "ig": "9"})
            self.assertIn(ocakavane, " ".join(str(x) for c in von.call_args_list for x in c.args))


class OpravaPopisu(unittest.TestCase):
    def test_zmeni_len_chybny_text(self):
        stav = {"message": "Zdroj: zlé\n\nhttps://web"}

        def falosne(m, c, t, **d):
            if m == "POST":
                stav["message"] = d["message"]
            return stav
        with mock.patch.object(s, "volaj", falosne), mock.patch("builtins.print"):
            for _ in range(2):  # druhý beh už nič nemení
                s.oprav_popis({"token": "t"}, {"id": "a", "fb": "1", "oprava": ["zlé", "dobré"]})
        self.assertEqual(stav["message"], "Zdroj: dobré\n\nhttps://web")


class DoplnenieOdkazu(unittest.TestCase):
    W = next(w for w in s.REELS if w.id == "mesto")

    def spusti(self, kusy, prehratia, dnes=DNES, odmietni=False, popis=None):
        """Vráti kus, ktorý sa uložil, a texty odoslané na Facebook."""
        poslane, ulozene = [], []

        def falosne(m, c, t, **d):
            if m == "POST":
                if odmietni:
                    raise s.Odmietnute("odkaz")
                poslane.append((c, d["description"]))
                return {}
            text = next((x for k, x in poslane if k == c), popis or s.text_facebook(U, next(q for q in kusy if q["fb"] == c)))
            return {"views": prehratia[c], "description": text}
        with mock.patch.object(s, "nacitaj", lambda w: kusy if w == self.W else []), mock.patch.object(s, "ucty", return_value=U), \
                mock.patch.object(s, "volaj", falosne), mock.patch.object(s, "den_planu", return_value=dnes), \
                mock.patch.object(s, "uloz", lambda w, q, text: ulozene.append(q)), mock.patch("builtins.print"):
            self.assertTrue(s.spusti(self.W, "doplnit-odkaz", "t", ""))
        return ulozene, poslane

    def test_najuspesnejsie_video(self):
        ulozene, poslane = self.spusti([p("a", fb="1", ig="1"), p("b", fb="2", ig="2")], {"1": 3500, "2": 9000})
        self.assertEqual([(q["id"], q["fb_odkaz"]) for q in ulozene], [("b", True)])
        self.assertIn("https://mestovcislach.sk", poslane[0][1])

    def test_malo_prehrati(self):
        self.assertEqual(self.spusti([p(fb="1", ig="1")], {"1": 2999}), ([], []))

    def test_druhy_odkaz_je_prisnejsi_do_20_dna(self):
        def kusy(den):
            return [p("x", fb="9", ig="9", fb_odkaz=True, datum="2027-01-02"), p(fb="1", ig="1", datum=den)]
        self.assertFalse(self.spusti(kusy("2027-01-11"), {"1": 8000})[0])
        self.assertTrue(self.spusti(kusy("2027-01-11"), {"1": 9000})[0])
        self.assertTrue(self.spusti(kusy("2027-01-21"), {"1": 3000}, dt.date(2027, 1, 21))[0])

    def test_limit_a_plan(self):
        odkazy = [p("x", fb="9", ig="9", fb_odkaz=True), p("y", fb_odkaz=True, datum="2027-01-30")]  # druhý ešte len vyjde
        self.assertEqual(self.spusti([*odkazy, p(fb="1", ig="1")], {"1": 90000}), ([], []))

    def test_co_sa_nemeni(self):
        for q in (dict(spoluautori=["mesto"]), dict(presny_text=True), dict(odkaz_odmietnuty=True), dict(datum="2027-01-05"), dict(ig=None), dict(fb=s.PREBIEHA), dict(id="trencin-najmensie-obce")):
            self.assertEqual(self.spusti([p(**{"fb": "1", "ig": "1", **q})], {"1": 90000, s.PREBIEHA: 90000}), ([], []), q)
        self.assertEqual(self.spusti([p(fb="1", ig="1")], {"1": 90000}, popis="ručne upravené"), ([], []))

    def test_odmietnutie_sa_neopakuje(self):
        ulozene, _ = self.spusti([p(fb="1", ig="1")], {"1": 90000}, odmietni=True)
        self.assertTrue(ulozene[0]["odkaz_odmietnuty"])
        self.assertNotIn("fb_odkaz", ulozene[0])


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
        self.assertEqual(videne, [("Mesto v číslach", "7"), ("doplatkyliekov.sk", ""), ("Faktická poznámka", "")] * 3)

    def test_na_facebooku_nie_je_odkaz(self):
        vol = []
        with mock.patch.object(s, "volaj", lambda m, c, t, **d: vol.append(d) or {"id": "1"}):
            s.na_facebook(U, p(text="Zdroj: nrsr.sk, výpočet doplatkyliekov.sk"), ["u1", "u2"])
            self.assertEqual(vol[-1]["message"], "Zdroj: Národná rada SR, výpočet Doplatky liekov\n\nSvoju obec nájdeš na webe Mesto v číslach, adresu máš na obrázku aj v profile.")
            vol.clear()
            with self.assertRaises(s.Chyba):
                s.na_facebook(U, p(text="Viac na https://iny.example"), ["u1", "u2"])
        self.assertEqual(vol, [])


class Odkazy(unittest.TestCase):
    def posli(self, u, chyba=None, **navyse):
        spravy = []

        def falosne(m, c, t, **d):
            if "message" in d:
                spravy.append(d["message"])
                if chyba and "https://" in d["message"]:
                    raise chyba
            return {"id": "1"}
        with mock.patch.object(s, "volaj", falosne):
            s.na_facebook({**U, **u}, p(**navyse), ["u1", "u2"])
        return spravy

    def test_odkaz_len_ked_je_volny(self):
        self.assertIn("https://mestovcislach.sk", self.posli({"odkaz_volny": True}, fb_odkaz=True)[-1])
        self.assertIn("https://mestovcislach.sk/x/", self.posli({"odkaz_volny": True}, fb_odkaz=True, odkaz="https://mestovcislach.sk/x/")[-1])
        self.assertTrue(self.posli({"odkaz_volny": True}, fb_odkaz=True, odkaz="https://mestovcislach.sk/x/", odkaz_veta="Stiahni: {}")[-1].endswith("\n\nStiahni: https://mestovcislach.sk/x/"))
        for u, q in (({"odkaz_volny": False}, {"fb_odkaz": True}), ({"odkaz_volny": True}, {})):
            self.assertNotRegex(self.posli(u, **q)[-1], s.ODKAZ)

    def test_odmietnuty_odkaz_sa_posle_bez_neho(self):
        spravy = self.posli({"odkaz_volny": True}, s.Odmietnute("x"), fb_odkaz=True)
        self.assertEqual(len(spravy), 2)
        self.assertNotRegex(spravy[1], s.ODKAZ)
        with self.assertRaises(s.Chyba):  # pri výpadku spojenia nevieme, či príspevok nevznikol
            self.posli({"odkaz_volny": True}, s.Chyba("x"), fb_odkaz=True)

    def test_instagram_ma_vzdy_adresu(self):
        for w in s.WEBY:
            self.assertIn(w.adresa, s.text_instagram({"web": w.id}, p()))
            s.text_facebook({"web": w.id}, p(nahlad_ms=1))

    def test_najviac_dva_odkazy_za_mesiac(self):
        for w in s.WEBY:
            mesiace = [q["datum"][:7] for x in s.WEBY + s.REELS if x.id == w.id for q in s.nacitaj(x) if q.get("fb_odkaz") and q["datum"]]
            self.assertTrue(all(mesiace.count(m) <= s.MAX_ODKAZOV for m in mesiace), w.id)


class Kalendar(unittest.TestCase):
    def test_jeden_denne(self):
        for w in s.WEBY + s.REELS + s.PRIBEHY:
            dni = [(q["datum"], w.reel and bool(q.get("cas"))) for q in s.nacitaj(w) if q["datum"] and not q["fb"]]
            self.assertEqual(len(dni), len(set(dni)), f"{w.nazov} {w.subor}: dva v jeden deň a čas")

    def test_druhe_video(self):
        """Druhé video má vždy ten istý čas a nie je spoločné (dohody platia na 15:23)."""
        for w in s.REELS:
            for q in s.nacitaj(w):
                if q.get("cas"):
                    self.assertEqual(q["cas"], s.socialne_cas.VECER.strftime("%H:%M"), q["id"])
                    self.assertFalse(q.get("spoluautori"), q["id"])


class DruheVideo(unittest.TestCase):
    def setUp(self):
        s.obmedzenia.clear()
        self.addCleanup(s.obmedzenia.clear)

    def beh(self, rezim, kusy, pauza="", dnes=DNES):
        """Vráti id videí, ktoré robot na webe Mesto poslal."""
        von = []
        with mock.patch.object(s, "nacitaj", return_value=kusy), mock.patch.object(s, "den_planu", return_value=dnes), mock.patch.object(s, "nekvalitne", return_value=[]), \
                mock.patch.object(s, "ucty", return_value=dict(U)), mock.patch.object(s.socialne_cas, "pauza_do", return_value=pauza), \
                mock.patch.object(s, "zverejni", lambda u, q, *a: von.append(q["id"]) or []), mock.patch("builtins.print"):
            self.assertTrue(s.spusti(s.REZIMY[rezim][0], rezim, "t", ""))
        return von

    def test_kazde_vo_svojom_case(self):
        kusy = [p("a", datum="2027-01-10"), p("b"), p("c", cas="19:23"), p("d", datum="2027-01-10", cas="19:23"), p("e", datum=None), p("f", datum=None, cas="19:23")]
        self.assertEqual(self.beh("reels", kusy), ["a"])
        self.assertEqual(self.beh("vecer", kusy), ["c"])  # zmeškané d sa nedoháňa
        self.assertEqual(self.beh("vecer", kusy, dnes=dt.date(2027, 1, 12)), [])
        self.assertEqual({r for r, w in s.REZIMY.items() if s.VECER[0] in w}, {"vecer"})

    def test_zaseknute_vecerne_nezdrzi_prve(self):
        kusy = [p("a"), p("b", datum="2027-01-10", cas="19:23", fb=s.PREBIEHA), p("c", cas="19:23")]
        self.assertEqual(self.beh("reels", kusy), ["a"])
        with self.assertRaises(s.Chyba):
            self.beh("vecer", kusy)

    def test_po_obmedzeni_stoji_len_druhe(self):
        kusy = [p("a"), p("c", cas="19:23")]
        for pauza, ma in (("2027-01-10", ["c"]), ("2027-01-11", []), ("2027-01-13", [])):
            self.assertEqual((self.beh("reels", kusy, pauza), self.beh("vecer", kusy, pauza)), (["a"], ma), pauza)
        s.obmedzenia.append("x")  # blok pri prvom webe zastaví aj druhé videá ďalších webov
        self.assertEqual((self.beh("reels", kusy), self.beh("vecer", kusy)), (["a"], []))

    def test_obmedzenie_zapise_pauzu(self):
        for kod, podkod, ma in ((200, 5258005, 1), (4, None, 1), (9, 2207042, 1), (100, None, 0), (190, None, 0)):
            s.obmedzenia.clear()
            odp = mock.Mock(ok=False, status_code=400, json=lambda: {"error": {"message": "x", "code": kod, "error_subcode": podkod}})
            with mock.patch.object(s.requests, "request", return_value=odp), self.assertRaises(s.Chyba):
                s.volaj("GET", "1", "t")
            self.assertEqual(len(s.obmedzenia), ma, kod)
        s.obmedzenia.append("x")
        with tempfile.TemporaryDirectory() as t, mock.patch.object(s.socialne_cas, "PAUZA", Path(t) / "p.json"), mock.patch.object(s, "odosli") as von, mock.patch("builtins.print"):
            s.zapis_pauzu(DNES)
            s.zapis_pauzu(DNES)
            self.assertEqual(s.socialne_cas.pauza_do(), "2027-01-14")
            von.assert_called_once()


class Ankety(unittest.TestCase):
    A = {"otazka": "Triedite?", "moznosti": ["Áno", "Nie"]}

    def posli(self, chyba):
        vol = []

        def falosne(m, c, t, **d):
            if chyba and "poll_attachment" in d:
                raise s.Chyba("x")
            vol.append(d)
            return {"id": "1", "status_code": "FINISHED"}
        with mock.patch.object(s, "volaj", falosne):
            s.na_instagram(U, p(anketa=self.A), ["u1", "u2"])
        return next(d for d in vol if d.get("media_type") == "CAROUSEL")

    def test_anketa(self):
        d = self.posli(False)
        self.assertEqual(json.loads(d["poll_attachment"]), {"option_a": "Áno", "option_b": "Nie"})
        self.assertIn("Triedite?", d["caption"])

    def test_bez_ankety_ked_ju_meta_odmietne(self):
        d = self.posli(True)
        self.assertNotIn("poll_attachment", d)
        self.assertNotIn("Triedite?", d["caption"])


class Reels(unittest.TestCase):
    Q = {"id": "v", "text": "T", "tagy": "#x", "nahlad_ms": 5000}

    def posli(self, fn, stav):
        vol = []

        def falosne(m, c, t, **d):
            vol.append((m, c, d))
            return {"id": "k", "uri": "https://rupload.facebook.com/a", "video_id": "v1", "upload_url": "https://rupload.facebook.com/b", "status_code": "FINISHED", "status": stav}
        with mock.patch.object(s, "volaj", falosne), mock.patch.object(s, "nahraj") as n:
            return fn(U, self.Q, Path("v.mp4")), [c for m, c, _ in vol if m == "POST"], n.call_count

    def test_facebook(self):
        self.assertEqual(self.posli(s.reel_na_facebook, {"publishing_phase": {"status": "complete"}}), ("v1", ["1/video_reels", "1/video_reels"], 1))
        with self.assertRaises(s.Chyba):
            self.posli(s.reel_na_facebook, {"video_status": "error"})

    def test_facebook_video_hned_nenajde(self):
        """1. 1. 2027: po prijatí videa prvé čítanie stavu zlyhalo, video pritom vyšlo."""
        for kod, prejde in ((100, True), (368, False)):
            stavy = [s.Odmietnute("x"), {"publishing_phase": {"status": "complete"}}]
            stavy[0].kod = kod

            def falosne(m, c, t, **d):
                if m == "POST":
                    return {"video_id": "v1", "upload_url": "https://rupload.facebook.com/b"}
                if isinstance(x := stavy.pop(0), Exception):
                    raise x
                return {"status": x}
            with mock.patch.object(s, "volaj", falosne), mock.patch.object(s, "nahraj"), mock.patch.object(s.time, "sleep"), mock.patch("builtins.print"):
                if prejde:
                    self.assertEqual(s.reel_na_facebook(U, self.Q, Path("v.mp4")), "v1")
                else:
                    with self.assertRaises(s.Chyba):
                        s.reel_na_facebook(U, self.Q, Path("v.mp4"))

    def test_instagram(self):
        self.assertEqual(self.posli(s.reel_na_instagram, {}), ("k", ["2/media", "2/media_publish"], 1))

    def titulka(self, chyba_pri_obale=False):
        vol = []

        def falosne(m, c, t, **d):
            if c == "2/media":
                vol.append(d)
                if chyba_pri_obale and "cover_url" in d:
                    raise s.Odmietnute("obal nie")
            return {"id": "k", "uri": "https://rupload.facebook.com/a", "status_code": "FINISHED"}
        with mock.patch.object(s, "volaj", falosne), mock.patch.object(s, "nahraj") as n, mock.patch.object(s.time, "sleep"):
            self.assertEqual(s.reel_na_instagram({**U, "titulka": "https://x/obal.jpg", "video": "https://x/video.mp4"}, {**self.Q, "titulka": True}, Path("v.mp4")), "k")
        self.assertEqual(n.call_count, sum("upload_type" in d for d in vol))
        return [("cover_url" in d, "thumb_offset" in d, "video_url" in d, "upload_type" in d) for d in vol]

    def test_titulka_na_instagram(self):
        self.assertEqual(self.titulka(), [(True, False, True, False)])
        self.assertEqual(self.titulka(True), [(True, False, True, False)] * 2 + [(False, True, False, True)])

    def test_titulka_na_facebook_nezhodi_zverejnene_video(self):
        with mock.patch.object(s, "titulka_na_facebook") as t, mock.patch.object(self, "Q", {**self.Q, "titulka": True}):
            self.assertEqual(self.posli(s.reel_na_facebook, {"publishing_phase": {"status": "complete"}})[0], "v1")
        self.assertEqual(t.call_args.args[2:], ("v1", Path("obal.jpg")))
        with mock.patch.object(s.requests, "post", side_effect=s.requests.ConnectionError):
            s.titulka_na_facebook(U, self.Q, "v1", s.KOREN / "socialne" / "reels" / "najnizsie-mesto" / "obal.jpg")

    def test_titulky(self):
        zoznam = json.loads((s.KOREN / "socialne" / "titulky.json").read_text(encoding="utf-8"))
        oznacene = {f"{w.id}/{p['id']}" for w in s.REELS for p in s.nacitaj(w) if p.get("titulka")}
        self.assertEqual(oznacene - set(zoznam), set())
        for w in s.REELS:
            for p in s.nacitaj(w):
                if p.get("titulka"):
                    self.assertTrue((w.priecinok / p["id"] / "obal.jpg").exists(), p["id"])
                    self.assertFalse(p.get("spoluautori"), p["id"])

    def test_nahratie_na_instagram_sa_opakuje(self):
        vol = lambda m, c, t, **d: volania.append(c) or {"id": "k", "uri": "x", "status_code": "FINISHED"}  # noqa: E731
        for chyb, vyjde in ((2, True), (3, False)):
            volania, x = [], {**self.Q, "fb": "f", "ig": None}
            with mock.patch.object(s, "volaj", vol), mock.patch.object(s, "nahraj", side_effect=[s.Chyba("400")] * chyb + [None]), mock.patch.object(s.time, "sleep"):
                chyby = s.zverejni(U, x, Path("v.mp4"), lambda *a: None, {"ig": s.reel_na_instagram})
            self.assertEqual((x["ig"], len(chyby), volania.count("2/media_publish")), ("k", 0, 1) if vyjde else (None, 1, 0))

    def test_neiste_zverejnenie_sa_neopakuje(self):
        def vol(m, c, t, **d):
            if c.endswith("media_publish"):
                raise s.Chyba("výpadok")
            return {"id": "k", "uri": "x", "status_code": "FINISHED"}
        x = {**self.Q, "fb": "f", "ig": None}
        with mock.patch.object(s, "volaj", vol), mock.patch.object(s, "nahraj") as n:
            s.zverejni(U, x, Path("v.mp4"), lambda *a: None, {"ig": s.reel_na_instagram})
        self.assertEqual((x["ig"], n.call_count), (s.PREBIEHA, 1))

    def test_spoluautor_a_presny_text(self):
        q = {**self.Q, "spoluautori": ["profil"], "presny_text": True}
        for x, pozvani in ((q, '["profil"]'), (self.Q, None)):
            vol = []
            with mock.patch.object(s, "volaj", lambda m, c, t, **d: vol.append(d) or {"id": "k", "uri": "x", "status_code": "FINISHED"}), mock.patch.object(s, "nahraj"):
                s.reel_na_instagram(U, x, Path("v.mp4"))
            self.assertEqual(vol[0].get("collaborators"), pozvani)
        self.assertEqual(s.text_instagram(U, q), "T")
        self.assertEqual(s.text_facebook(U, q), "T")

    def test_facebook_dostane_video_na_vysku(self):
        with tempfile.TemporaryDirectory() as t, mock.patch.object(s, "nahraj") as n, mock.patch.object(s, "volaj", return_value={"video_id": "v", "upload_url": "x", "status": {"publishing_phase": {"status": "complete"}}}):
            v = Path(t) / "video.mp4"
            s.reel_na_facebook(U, self.Q, v)
            (Path(t) / "video-fb.mp4").touch()
            s.reel_na_facebook(U, self.Q, v)
        self.assertEqual([c.args[2].name for c in n.call_args_list], ["video.mp4", "video-fb.mp4"])

    def test_oznacenie_umeleho_hlasu(self):
        def beh(fn, text, odmietni=""):
            vol = []

            def falosne(m, c, t, **d):
                if m == "POST" and (c == "2/media" or d.get("upload_phase") == "finish"):
                    vol.append(d.get("is_ai_generated"))
                    if odmietni and "is_ai_generated" in d:
                        raise s.Odmietnute(odmietni)
                return {"id": "k", "uri": "x", "video_id": "v1", "upload_url": "x", "status_code": "FINISHED", "status": {"publishing_phase": {"status": "complete"}}}
            with mock.patch.object(s, "volaj", falosne), mock.patch.object(s, "nahraj"), mock.patch.object(s.time, "sleep"):
                fn(U, {**self.Q, "text": text}, Path("v.mp4"))
            return vol
        for fn in (s.reel_na_facebook, s.reel_na_instagram):
            self.assertEqual(beh(fn, "T\n\nHlas: umelá inteligencia."), ["true"])
            self.assertEqual(beh(fn, "T"), [None])
            self.assertEqual(beh(fn, "Hlas: umelá inteligencia.", "param is_ai_generated"), ["true", None])
        with self.assertRaises(s.Odmietnute):  # iná chyba označenie nezhodí
            beh(s.reel_na_facebook, "Hlas: umelá inteligencia.", "niečo iné")

    def reel_s_anketou(self, odmietni):
        vol, a = [], {"otazka": "Tipol si?", "moznosti": ["Áno", "Nie"]}

        def falosne(m, c, t, **d):
            if c == "2/media":
                vol.append("poll_attachment" in d)
                if odmietni and "poll_attachment" in d:
                    raise s.Odmietnute("anketa nie")
                self.assertEqual(d["caption"].count("Tipol si?"), 1)
            return {"id": "k", "uri": "x", "status_code": "FINISHED"}
        with mock.patch.object(s, "volaj", falosne), mock.patch.object(s, "nahraj"), mock.patch.object(s.time, "sleep"):
            s.reel_na_instagram(U, {**self.Q, "text": "T Tipol si?", "anketa": a}, Path("v.mp4"))
        return vol

    def test_anketa_pod_videom(self):
        self.assertEqual(self.reel_s_anketou(False), [True])
        self.assertEqual(self.reel_s_anketou(True), [True, False])  # anketa nezdrží video

    def test_pozvanka_na_facebooku(self):
        for zlyha in (False, True):
            vol = []

            def falosne(m, c, t, **d):
                if c == "v1/collaborators":
                    vol.append(d)
                    if zlyha:
                        raise s.Odmietnute("nie")
                return {"video_id": "v1", "upload_url": "x", "status": {"publishing_phase": {"status": "complete"}}}
            with mock.patch.object(s, "volaj", falosne), mock.patch.object(s, "nahraj"):
                self.assertEqual(s.reel_na_facebook(U, {**self.Q, "fb_partner": "77"}, Path("v.mp4")), "v1")
                s.reel_na_facebook(U, self.Q, Path("v.mp4"))
            self.assertEqual(vol, [{"target_id": "77"}])

    def test_pripravene_ankety(self):
        for w in s.REELS:
            for q in s.nacitaj(w):
                if q.get("anketa") or q.get("fb_partner"):
                    self.assertEqual([x for x in s.kvalita.text(w, q) if "anket" in x or "fb_partner" in x], [], q["id"])

    def test_token_ide_len_mete(self):
        with mock.patch.object(s.requests, "post") as post, self.assertRaises(s.Chyba):
            s.nahraj("https://rupload.facebook.com.zle.example/x", "t", Path("v.mp4"))
        post.assert_not_called()

    def test_pripravene_videa(self):
        for w in s.REELS:
            for q in s.nacitaj(w):
                d = w.priecinok / q["id"]
                self.assertEqual(d.name, q["id"])
                videa_sklad.zabezpec(d)  # nové videá sú len v mesto-videa, stiahne ich a overí odtlačok
                self.assertEqual((d / "video.mp4").read_bytes()[4:8], b"ftyp")
                self.assertLess((d / "video.mp4").stat().st_size, 20_000_000)
                s.bez_odkazov(q["text"])
                self.assertLessEqual(q["tagy"].count("#"), 5)
                self.assertLessEqual(len(q.get("spoluautori", [])), 3)
                for meno in q.get("spoluautori", []):
                    self.assertRegex(meno, r"^[a-z0-9._]{1,30}$")
                if q["schvalene"] and q["datum"]:  # schválené bez dátumu = v zásobe, čaká na miesto v kalendári
                    dt.date.fromisoformat(q["datum"])

    def test_neme_a_tiche_video_nejde_von(self):
        with tempfile.TemporaryDirectory() as t:
            def video(*zvuk):
                f = Path(t) / "video.mp4"
                s.subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "color=s=64x64:d=1", *zvuk, "-t", "1", str(f)], check=True)
                return s.zvuk.chyba(f)
            ton = lambda hz: video("-f", "lavfi", "-i", f"sine=f={hz}")  # noqa: E731
            self.assertIn("nemá zvuk", video())
            self.assertIn("nepočuť", ton(80))
            self.assertIn("nepočuť", video("-f", "lavfi", "-i", "anullsrc"))
            self.assertEqual(ton(1000), "")

    def test_chybny_kus_nezdrzi_ostatne(self):
        for w in (s.WEBY[0], s.PRIBEHY[0], s.REELS[0], s.MESTO_DNA):  # kontrola platí pre každý druh, nie len pre videá
            with mock.patch.object(s.kvalita, "chyby", lambda w, q: ["nemá zvuk"] if q["id"] == "a" else []):
                self.assertEqual(s.nekvalitne(w, [p("a"), p("b")], DNES), ["a: nemá zvuk"])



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

    def test_video_na_facebook(self):
        with mock.patch.object(s, "nahraj") as nahraj:
            vol = []

            def falosne(m, c, t, **d):
                vol.append((m, c, d.get("upload_phase"), d.get("video_id")))
                return {"video_id": f"v{len(vol)}", "upload_url": "x", "post_id": len(vol), "status": {"publishing_phase": {"status": "complete"}}}
            with mock.patch.object(s, "volaj", falosne):
                self.assertEqual(s.pribeh_video_na_facebook(U, {}, [Path("1.mp4"), Path("2.mp4")]), ["3", "5"])
        self.assertEqual([x[2:] for x in vol if x[0] == "POST"], [("start", None), ("start", None), ("finish", "v1"), ("finish", "v2")])
        self.assertEqual(nahraj.call_count, 2)

    def test_video_na_instagram(self):
        with mock.patch.object(s, "volaj", side_effect=[{"id": "a"}, {"id": "b"}, {"status_code": "FINISHED"}, {"status_code": "FINISHED"}, {"id": "1"}, {"id": "2"}]) as v:
            self.assertEqual(s.pribeh_video_na_instagram(U | {"zaklad": "https://x/d"}, {}, [Path("1.mp4"), Path("2.mp4")]), ["1", "2"])
        self.assertEqual([c.kwargs["video_url"] for c in v.call_args_list[:2]], ["https://x/d/1.mp4", "https://x/d/2.mp4"])
        self.assertEqual(v.call_args_list[0].kwargs["media_type"], "STORIES")

    def test_video_zlyha_pred_zverejnenim(self):
        """Pred zverejnením je opakovanie bezpečné, po ňom už nie."""
        with mock.patch.object(s, "volaj", side_effect=s.Chyba("x")):
            for fn in s.SIETE_PRIBEHY_VIDEO.values():
                self.assertRaises(s.Nezverejnene, fn, U | {"zaklad": ""}, {}, [Path("1.mp4")])

    def test_len_na_instagram(self):
        x = {"id": "a", "datum": "2027-01-03", "schvalene": True, "siete": ["ig"], "fb": None, "ig": None}
        self.assertIs(s.vyber([x], dt.date(2027, 1, 3)), x)
        siete = {"fb": mock.Mock(side_effect=AssertionError("na Facebook nemá ísť")), "ig": lambda u, q, o: ["1"]}
        self.assertEqual(s.zverejni({}, x, [], lambda q, t: None, siete), [])
        self.assertEqual((x["fb"], x["ig"]), (None, ["1"]))
        self.assertIsNone(s.vyber([x], dt.date(2027, 1, 3)))

    def test_pozvanky_na_youtube(self):
        """Najviac jedna týždenne, len na Instagram a len s videami, ktoré robot smie dať na YouTube."""
        w = next(w for w in s.PRIBEHY if w.id == "mesto")
        q = [p for p in s.nacitaj(w) if p["id"].startswith("youtube-")]
        self.assertTrue(q)
        dni = sorted(dt.date.fromisoformat(p["datum"]) for p in q)
        self.assertTrue(all((b - a).days >= 7 for a, b in zip(dni, dni[1:])), dni)
        for p in q:
            self.assertEqual(p["siete"], ["ig"])
            for v in p["videa"]:
                self.assertTrue(any((s.KOREN / "socialne" / d / v / "obal.jpg").exists() for d in ("reels", "youtube")), v)

    def test_pripravene_pribehy(self):
        for w in s.PRIBEHY:
            self.assertTrue(s.nacitaj(w), w.priecinok)
            for q in s.nacitaj(w):
                d = w.priecinok / q["id"]
                self.assertEqual(d.name, q["id"])
                self.assertEqual(len(list(d.glob("*.jpg"))), q["obrazkov"])
                if q["schvalene"]:
                    dt.date.fromisoformat(q["datum"])


class Kvalita(unittest.TestCase):
    """Pravidlá zo socialne/KVALITA.md. Keď neprejdú, opraví sa kus, nie test."""
    def test_vsetko_co_ma_vyjst(self):
        self.assertEqual(s.kvalita.prejdi(s.kvalita.cakajuce()), {})

    def test_kazdy_druh_ma_pravidla(self):
        self.assertEqual({s.kvalita.druh(w) for r in s.REZIMY.values() for w in r}, set(s.kvalita.ROZMERY))

    def test_pribeh_bez_hudby_nejde(self):
        w = s.PRIBEHY[0]
        q = next(x for x in s.nacitaj(w) if x["id"] == "male-obce")  # starý príbeh z obrázkov
        self.assertIn("príbeh je len obrázok, nemá hudbu", s.kvalita.chyby(w, q))

    def test_chyby_v_texte(self):
        dobry = {"text": "Každý druhý byt je v bytovom dome. Zdroj: Štatistický úrad SR.", "tagy": "#a", "popisy": ["Graf bytov podľa krajov"]}
        self.assertEqual(s.kvalita.text(s.WEBY[0], dobry), [])
        for zmena, chyba in (({"text": "Každý druhý byt je v bytovom dome na Slovensku."}, "zdroj"), ({"text": dobry["text"] + " undefined"}, "undefined"), ({"popisy": [""]}, "nevidiacich"),
                             ({"kreslene": True}, "hlasu"), ({"tagy": "#a #b #c #d #e #f"}, "značiek"), ({"text": dobry["text"] + " https://x.example"}, "odkaz")):
            self.assertIn(chyba, " ".join(s.kvalita.text(s.WEBY[0], {**dobry, **zmena})), zmena)

    def test_chyby_v_obraze(self):
        with tempfile.TemporaryDirectory() as t:
            f = Path(t) / "1.mp4"

            def video(obraz, *navyse):
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", obraz, "-f", "lavfi", "-i", "sine=f=1000:d=6", "-pix_fmt", "yuv420p", "-preset", "ultrafast", *navyse, str(f)], check=True)
                return " ".join(s.kvalita.video(f, "pribeh"))
            self.assertEqual(video("testsrc2=s=1080x1920:r=30:d=6"), "")
            self.assertIn("čierny", video("color=black:s=1080x1920:r=30:d=6"))
            self.assertIn("stojí", video("smptebars=s=1080x1920:r=30:d=6"))
            self.assertIn("rozmer", video("testsrc2=s=1080x1350:r=30:d=6"))
            self.assertIn("nemá zvuk", video("testsrc2=s=1080x1920:r=30:d=6", "-an"))
            self.assertIn("skončí skôr", video("testsrc2=s=1080x1920:r=30:d=9"))


class Cisla(unittest.TestCase):
    """Zlé číslo nejde von: robot kus tesne pred vydaním prepočíta, zadrží a pošle náhradu zo zásoby."""
    def spusti(self, vysledky, partner=False, w=None, zasoba=()):
        dnes = s.den_planu().isoformat()
        w = w or s.REELS[1]
        kusy = [p(id="zly", datum=dnes, **({"spoluautori": ["profil"]} if partner else {})), *zasoba]
        von, ulozene = [], []
        prepocet = lambda kluce: [{"kluc": k, "stav": vysledky.get(k.split("/")[-1], "sedi"), "preco": "iné číslo", "partner": partner} for k in kluce]
        with mock.patch.multiple(s, nacitaj=lambda w: kusy, podla_dohod=lambda w, v, t: (v, []), nekvalitne=lambda *a: [], ucty=lambda *a: dict(U), odkazov_v_mesiaci=lambda *a: 0,
                                 git=lambda *a: "sha", uloz=lambda w, q, t: ulozene.append(q), zverejni=lambda u, q, *a: von.append(q) or []), \
                mock.patch.dict(s.os.environ, {"GITHUB_REPOSITORY": "a/b"}), mock.patch.object(s.cisla, "prepocet", prepocet), mock.patch.object(s.kvalita, "chyby", lambda *a: []):
            ok = s.spusti(w, "zverejni", "t", "")
        return ok, von, ulozene

    def test_spravne_ide(self):
        ok, von, ulozene = self.spusti({})
        self.assertEqual((ok, [q["id"] for q in von], ulozene), (True, ["zly"], []))

    def test_zle_sa_zadrzi_a_ide_nahrada(self):
        ok, von, ulozene = self.spusti({"zly": "nesedi", "a": "nesedi"}, zasoba=[p(id="a", datum=None), p(id="b", datum=None)])
        self.assertEqual((ok, [q["id"] for q in von]), (False, ["b"]))
        self.assertEqual(von[0]["datum"], s.den_planu().isoformat())
        self.assertEqual([(q["id"], q["datum"]) for q in ulozene], [("zly", None)])

    def test_bez_nahrady_nejde_nic(self):
        self.assertEqual(self.spusti({"zly": "nesedi"})[1], [])
        self.assertEqual(self.spusti({"zly": "nesedi"}, w=s.WEBY[1])[1], [])

    def test_schvalene_partnerom_sa_nezadrzi(self):
        ok, von, ulozene = self.spusti({"zly": "nesedi"}, partner=True)
        self.assertEqual((ok, [q["id"] for q in von], ulozene), (True, ["zly"], []))

    def test_porucha_prepoctu_vydanie_nezdrzi(self):
        with mock.patch.object(s.cisla, "udaje", side_effect=OSError("sieť")):
            self.assertEqual(s.cisla.zle([(s.REELS[1], p(id="x"))]), {})


class Obsah(unittest.TestCase):
    def test_pripravene_prispevky(self):
        for w in s.WEBY:
            self.assertTrue(s.nacitaj(w), w.nazov)
            for q in s.nacitaj(w):
                self.skontroluj(w, q)

    def skontroluj(self, w, q):
        d = w.priecinok / q["id"]
        self.assertEqual(d.name, q["id"])
        self.assertTrue((1 if q.get("spoluautori") else 2) <= len(q["popisy"]) <= 10)
        self.assertLessEqual(len(q.get("spoluautori", [])), 3)
        for meno in q.get("spoluautori", []):
            self.assertRegex(meno, r"^[a-z0-9._]{1,30}$")
        for i in range(len(q["popisy"])):
            self.assertEqual((d / f"{i + 1}.jpg").read_bytes()[:2], b"\xff\xd8")
        self.assertLessEqual(len(s.text_instagram({"web": w.id}, q, q.get("anketa", {}).get("otazka", ""))), 2200)
        self.assertLessEqual(q["tagy"].count("#"), 5)
        s.bez_odkazov(q["text"])
        if a := q.get("anketa"):
            self.assertTrue(2 <= len(a["moznosti"]) <= 4)
            self.assertTrue(all(1 <= len(m) <= 25 for m in a["moznosti"]))
            self.assertLessEqual(len(json.dumps({f"option_{k}": m for k, m in zip("abcd", a["moznosti"])}, ensure_ascii=False)), 200)
        if q["schvalene"]:
            dt.date.fromisoformat(q["datum"])


class PoVydani(unittest.TestCase):
    """Zvuk sa meria v každom videu príbehu (zoznam čísel) a chyba pri jednom kuse nezastaví kontrolu ostatných."""

    def test_pribeh_ma_zoznam_cisel(self):
        pytane = []
        with mock.patch.object(s, "volaj", lambda m, c, t, **d: {"data": [{"post_id": "1", "media_id": "v1"}, {"post_id": "2", "media_id": "v2"}]} if c == "1/stories" else pytane.append(c) or {}), mock.patch("builtins.print"):
            s.zvuk_naozaj(U, p(fb=["1", "2"], ig=["3", "4"]))
            s.zvuk_naozaj(U, p(fb="5", ig=s.PREBIEHA))
        self.assertEqual(pytane, ["v1", "v2", "3", "4", "5"])

    def test_chyba_kontroly_sa_nahlasi(self):
        w = next(x for x in s.REELS if x.id == "mesto")
        kusy = [p("a", fb="1", ig="2"), p("b", fb="3", ig="4")]
        with mock.patch.object(s, "WEBY", []), mock.patch.object(s, "PRIBEHY", []), mock.patch.object(s, "REELS", [w]), mock.patch.object(s, "nacitaj", lambda w: kusy), \
                mock.patch.object(s, "ucty", lambda *a: U), mock.patch.object(s, "hotove", lambda q: True), \
                mock.patch.object(s, "zvuk_naozaj", mock.Mock(side_effect=[AttributeError("x"), ["b: ticho"]])):
            zle = s.overenie("t", "1", dt.datetime(2027, 1, 11, 20, tzinfo=dt.timezone.utc))
        self.assertEqual(len(zle), 2)
        self.assertIn("AttributeError", zle[0])


if __name__ == "__main__":
    unittest.main()
