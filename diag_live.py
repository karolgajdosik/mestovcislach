# diagnostika: ktorá organizácia na rozpocet.sk sa berie za Bratislavu (582000) – len názvy inštitúcií a sumy
import requests, json
from urllib.parse import quote
s = requests.Session(); s.headers.update({"User-Agent": "mestovcislach.sk (info@mestovcislach.sk)", "Accept": "application/json"})
API = "https://rozpocet.sk/rest/api/"
for nazov in ["Bratislava", "Hlavné mesto Slovenskej republiky Bratislava"]:
    try:
        r = s.get(API + f"organizacie/hladajObec/{quote(nazov)}/2025", timeout=60)
        p = r.json().get("payload") or []
        for x in p:
            print("OBEC", nazov, "|", x.get("kod"), x.get("nazov"))
            for q in (x.get("podurovne") or [])[:40]:
                print("   ORG", q.get("id"), q.get("nazov"))
    except Exception as e:
        print("CHYBA", nazov, e)
kody = {"610": "mzdy", "620": "mzdy", "630": "tovary", "640": "transfery", "650": "uroky", "700": "investicie"}
def suma(oid):
    d = s.get(API + f"rozpocet/polozkyRozpocetuFilterSamOrg/SK/{oid}/2025/SAM/false/EK?EK={','.join(kody)}", timeout=60).json()
    return sum(float((x.get("hodnoty") or {}).get("SKUTOCNOST") or 0) for x in d.get("payload") or [] if str(x.get("kod")) in kody)
for oid in [806333]:
    try: print("SUMA", oid, round(suma(oid)))
    except Exception as e: print("SUMA CHYBA", oid, e)
print("HOTOVO")
