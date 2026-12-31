"""Výber bežného pracovného dňa pre počty vlakov: prázdninová streda ani sviatok sa nesmú vybrať."""

import io
import zipfile
from datetime import date
from unittest import mock

import zber_obce_vlaky as z


def gtfs(bez: list[str]) -> zipfile.ZipFile:
    """Desať základných služieb každú stredu, z ktorých v dňoch „bez“ polovica nejde."""
    b = io.BytesIO()
    with zipfile.ZipFile(b, "w") as f:
        f.writestr("calendar.txt", "service_id,wednesday,start_date,end_date\n" + "".join(f"s{i},1,20261213,20271211\n" for i in range(12)))
        f.writestr("calendar_dates.txt", "service_id,date,exception_type\n" + "".join(f"s{i},{d},2\n" for d in bez for i in range(6)))
        f.writestr("trips.txt", "trip_id,service_id\n" + "".join(f"t{i}-{j},s{i}\n" for i in range(12) for j in range(10)))
    return zipfile.ZipFile(b)


def den(dnes: date, bez: list[str]) -> date:
    with mock.patch.object(z, "date", wraps=date) as d:
        d.today.return_value = dnes
        return z.den_prevadzky(gtfs(bez))[0]


assert den(date(2026, 12, 27), ["20261230", "20270106"]) == date(2027, 1, 13), "prázdniny a Traja králi sa preskočia"
assert den(date(2027, 1, 5), ["20270106"]) == date(2027, 1, 13), "januárový beh nesmie zobrať sviatok"
assert den(date(2027, 2, 1), []) == date(2027, 2, 3), "bežne najbližšia streda"
assert den(date(2026, 12, 1), []) == date(2026, 12, 16), "pred platnosťou cestovného poriadku sa počká"
assert den(date(2027, 12, 5), []) == date(2027, 12, 8), "na konci platnosti stačí jediná streda"
print("Vlaky – výber bežného dňa: OK")

import test_mhd_presov  # noqa: E402,F401  rovnaké pravidlo pre MHD Prešov, beží v tej istej kontrole PR
