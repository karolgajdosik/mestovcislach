"""Stupeň urbanizácie: výber ročníka, overenie Slovenska a odmietnutie neúplných údajov."""

import zber_obce_urbanizacia as z

html = '<a href="/x/EU-27-LAU-2025-NUTS-2024.xlsx/5?t=1">a</a><a href="/eurostat/documents/d/nuts/eu-27-lau-2026-nuts-2024">b</a>'
assert z.najnovsi(html) == (2026, "https://ec.europa.eu/eurostat/documents/d/nuts/eu-27-lau-2026-nuts-2024")

H = ("EU countries", "NUTS", "DEGURBA")
assert z.overene([H, ("SK", "validated", "validated")])
assert not z.overene([H, ("SK", "validated", None), ("CZ", "validated", "validated")])

HL = ("LAU CODE", "LAU NAME NATIONAL", "DEGURBA")
R = [HL, (500011, "Žilina", 1), (1, "Lešť (vojenský obvod)", 3), (528595, "Bratislava - mestská časť Staré Mesto", 1), (None, None, None)]
K = {"500011", "582000"}
assert z.spracuj(R, K) == {"obce": {"500011": 1, "582000": 1}, "casti": {"528595": 1}}


def padne(riadky, kody):
    try:
        z.spracuj(riadky, kody)
    except RuntimeError:
        return
    raise AssertionError("neúplné údaje prešli")


padne(R, K | {"999999"})                                                     # obec bez údaja
padne(R + [(529460, "Bratislava - mestská časť Petržalka", 2)], K)           # časti mesta sa nezhodujú
padne([HL, (500011, "Žilina", 4)], {"500011"})                               # neznámy kód
print("OK")
