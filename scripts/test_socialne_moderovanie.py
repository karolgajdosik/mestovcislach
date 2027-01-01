"""Testy skrývania nadávok a spamu (bez siete): python scripts/test_socialne_moderovanie.py"""
import unittest
from unittest import mock

import socialne as s
import socialne_moderovanie as m

SKRYT = ["Ste kokoti", "Vy ste ale KOKOT!!!", "choď do piče", "to je k0k0tina", "Zmrdi jedni", "jebnutý web", "kurva drát", "Rýchla pôžička bez registra, napíšte na email abc@x.com",
         "Write me on WhatsApp +123", "Napíšte mi na WhatsApp a zarobíte", "Investujte do bitcoin, zisk 300 %", "Zarob 200 eur denne z domu", "klikni https://t.me/abc", "Online casino bonus zadarmo"]
NECHAT = ["To čo píšete je strašný blud", "Klamete ľudí, hanba vám", "Trochu pomýlené čísla", "Choďte do čerta s cyklotrasami!!!", "Podvod na občanov, toto je propaganda", "Doslova to tam smrdí za ho....",
          "Ste platení a neschopní", "Pôžičky mesta rastú, kto to zaplatí?", "Nenávratné pôžičky v 70. rokoch", "Opica v zoo, pečivo, pico v meste", "Kurz cudzieho jazyka", "Mám WhatsApp skupinu obce a je to super",
          "Zarobím 900 eur a nájom je 700", "Hlasovanie o kasíne v Bratislave"]
POZRIET = ["Idiotské cyklotrasy", "Cesty stoja za hovno", "Pozrite https://www.minv.sk/statistiky"]


def kom(i, text, siet="fb", **x):
    return {"id": str(i), "siet": siet, "text": text, "nas": False, "skryty": False, **x}


class Pravidla(unittest.TestCase):
    def test_vzorove_vety(self):
        for ako, vety in (("skryt", SKRYT), ("nechat", NECHAT), ("pozriet", POZRIET)):
            for v in vety:
                self.assertEqual(m.posud(v)[0], ako, v)


class Moderuj(unittest.TestCase):
    def spusti(self, komentare, skryte=(), **volaj):
        tajne = {"mesto": {"komentare": {"p": {"fb": [k for k in komentare if k["siet"] == "fb"], "ig": [k for k in komentare if k["siet"] == "ig"]}}}}
        with mock.patch.object(s, "volaj", **volaj) as v:
            return (*m.moderuj(tajne, {"mesto": "t"}, list(skryte)), v)

    def test_skryje_na_oboch_sietach_len_co_treba(self):
        k = [kom(1, "Ste kokoti"), kom(2, "zmrdi", "ig"), kom(3, "strašný blud"), kom(4, "idiotské"), kom(5, "kokot", nas=True), kom(6, "kokot", skryty=True)]
        stav, _, v = self.spusti(k)
        self.assertEqual(v.call_args_list, [mock.call("POST", "1", "t", is_hidden="true"), mock.call("POST", "2", "t", hide="true")])
        self.assertEqual(([x["skryty"] for x in k], len(stav)), ([True, True, False, False, False, True], 2))
        self.assertEqual((k[3]["pravidlo"]["ako"], "pravidlo" in k[2]), ("pozriet", False))

    def test_co_majitel_vratil_ostane(self):
        k = kom(1, "Ste kokoti")
        _, _, v = self.spusti([k], [m.odtlacok(k)])
        v.assert_not_called()
        self.assertTrue(k["pravidlo"]["vratene"])

    def test_privela_naraz_neskryje_nic(self):
        stav, spravy, v = self.spusti([kom(i, "kokot") for i in range(m.NAJVIAC_NARAZ + 1)])
        v.assert_not_called()
        self.assertEqual((stav, len(spravy)), ([], 1))

    def test_bez_povolenia_sa_neoznaci_ako_skryty_a_text_nejde_do_logu(self):
        k = kom(1, "Ste kokoti")
        stav, spravy, _ = self.spusti([k], side_effect=s.Chyba("Ste kokoti"))
        self.assertEqual((stav, k["skryty"], "chyba" in k["pravidlo"]), ([], False, True))
        self.assertNotIn("kokoti", " ".join(spravy))

    def test_rovnaky_odkaz_tretikrat(self):
        k = [kom(i, "Super https://x.sk") for i in range(3)]
        self.spusti(k)
        self.assertTrue(all(x["skryty"] for x in k))


if __name__ == "__main__":
    unittest.main()
