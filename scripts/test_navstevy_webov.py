"""Testy návštev webov (bez siete): python scripts/test_navstevy_webov.py"""
import contextlib
import datetime as dt
import io
import unittest
from unittest import mock

import navstevy_webov as n

T = dt.datetime(2026, 12, 29, 15, 0, tzinfo=dt.timezone.utc)


def r(h, kraj, navstevy, zobr=1, ref="", app=""):
    return {"count": zobr, "avg": {"sampleInterval": 1}, "sum": {"visits": navstevy},
            "dimensions": {"datetimeHour": f"2026-12-29T{h}:00:00Z", "refererHost": ref, "userAgentBrowser": app, "countryName": kraj}}


class Navstevy(unittest.TestCase):
    def test_den(self):
        z = n.den("2026-12-29", [r("08", "SK", 2, 5, "l.facebook.com"), r("09", "CN", 7), r("09", "SK", 0, 3), r("10", "SK", 1, 1, "", "InstagramApp")])
        self.assertEqual((z["navstevy"], z["sk"], z["sk_zobrazenia"], z["hodiny_sk"]), (10, 3, 9, {"08": 2, "10": 1}))
        self.assertEqual((z["siete"], z["priamo_krajiny"]), ({"facebook": 2, "instagram": 1}, {"CN": 7, "SK": 1}))

    def test_siet(self):
        self.assertEqual([n.siet(x) for x in ("lm.facebook.com", "t.co", "pinot.com", None)], ["facebook", "ine", None, None])

    def test_vypadok_je_none_a_log_bez_cisel(self):
        von = io.StringIO()
        with mock.patch.dict("os.environ", {"CF_API_TOKEN": "tajny", "CF_ACCOUNT_ID": "u"}), contextlib.redirect_stdout(von):
            with mock.patch.object(n, "nacitaj", side_effect=n.requests.ConnectionError("tajny")):
                self.assertIsNone(n.precitaj(T))
            with mock.patch.object(n, "nacitaj", side_effect=lambda t, u, h, d: {"den": d, "navstevy": 987}):
                x = n.precitaj(T)
        self.assertEqual([d["den"] for d in x["weby"]["mesto"]], ["2026-12-27", "2026-12-28", "2026-12-29"])
        self.assertNotRegex(von.getvalue(), "tajny|987")

    def test_neuplny_vypis_sa_nepouzije(self):
        odp = mock.Mock(json=lambda: {"data": {"viewer": {"accounts": [{"d": [r("08", "SK", 1)] * n.LIMIT}]}}})
        with mock.patch.object(n.requests, "post", return_value=odp), self.assertRaises(ValueError):
            n.nacitaj("t", "u", "mestovcislach.sk", "2026-12-29")


if __name__ == "__main__":
    unittest.main()
