# diagnostika: názov organizácie, ktorú zber rozpočtov priradil obciam s najnižšími výdavkami (názvy inštitúcií, nie osoby)
import requests, time
from urllib.parse import quote
s = requests.Session(); s.headers.update({"User-Agent": "mestovcislach.sk (info@mestovcislach.sk)", "Accept": "application/json"})
API = "https://rozpocet.sk/rest/api/"
P = [{"kod": "582000", "n": "Bratislava", "org": 806333}, {"kod": "555932", "n": "Veľké Vozokany", "org": 805969}, {"kod": "580309", "n": "Mikušovce", "org": 806148}, {"kod": "524735", "n": "Lažany", "org": 804898}, {"kod": "527963", "n": "Vápeník", "org": 805363}, {"kod": "515990", "n": "Ďurkovce", "org": 803574}, {"kod": "527475", "n": "Krušinec", "org": 805301}, {"kod": "528889", "n": "Michalok", "org": 805509}, {"kod": "520322", "n": "Kalná Roztoka", "org": 804230}, {"kod": "521663", "n": "Malá Lodina", "org": 804406}, {"kod": "526339", "n": "Vlachovo", "org": 805115}, {"kod": "524379", "n": "Dubovica", "org": 804851}, {"kod": "557331", "n": "Gregorova Vieska", "org": 806049}, {"kod": "527327", "n": "Hunkovce", "org": 805284}, {"kod": "515396", "n": "Ratkovská Suchá", "org": 803495}, {"kod": "515582", "n": "Studená", "org": 803512}, {"kod": "527688", "n": "Nová Polianka", "org": 805326}, {"kod": "528056", "n": "Vyšná Pisaná", "org": 805372}, {"kod": "514357", "n": "Ráztočno", "org": 803362}, {"kod": "517691", "n": "Kotešová", "org": 803838}, {"kod": "519383", "n": "Kožany", "org": 804107}, {"kod": "522422", "n": "Fekišovce", "org": 804520}, {"kod": "519103", "n": "Buclovany", "org": 804075}, {"kod": "527874", "n": "Šarbov", "org": 805352}, {"kod": "508781", "n": "Môlča", "org": 802490}]
for o in P:
    try:
        p = s.get(API + f"organizacie/hladajObec/{quote(o['n'])}/2025", timeout=60).json().get("payload") or []
        x = next((x for x in p if str(x.get("kod")) == o["kod"]), None)
        pod = (x or {}).get("podurovne") or []
        nazov = next((q.get("nazov") for q in pod if q.get("id") == o["org"]), "?")
        obecne = [q.get("nazov") for q in pod if str(q.get("nazov","")).lower().startswith(("obec", "mesto", "hlavn", "mestská časť"))]
        print("ORG", o["n"], "|", nazov, "| počet org:", len(pod), "| obecné:", obecne[:2])
    except Exception as e:
        print("CHYBA", o["n"], e)
    time.sleep(1)
print("HOTOVO")
