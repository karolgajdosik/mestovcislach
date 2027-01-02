# Vlastné kópie leteckých snímok pre živé prelety

Služba ZBGIS posiela snímky len na slovenské pripojenia. Pre návštevníkov zo zahraničia (a pri výpadku služby) sa preto používajú kópie z otvorených súborov GKÚ Bratislava a NLC (CC BY 4.0).

1. `python scripts/letecke/plan.py plan.json` vyberie dlaždice a hárky (treba `pyproj`).
2. `letecke.py kus <i> <n> <výstup>` spracuje časť hárkov, `letecke.py zloz` spojí okraje, `dal.py` doplní vzdialené okolie (Sentinel-2 cloudless, EOX) a `kontrola.py` overí úplnosť.
3. Výsledok sa nahrá do projektov Cloudflare Pages `mesto-snimky` (100 najväčších miest) a `mesto-snimky-2` až `-5` (ostatné obce od západu na východ). Limit je 20 000 súborov na projekt, každý projekt má všetky dlaždice svojich obcí. Beží to v repozitári faktickapoznamka (tam je kľúč), vzor je vo `workflow-vzor.yml`. Nahratie nahrádza celý obsah projektu, preto treba nahrať vždy všetko.
4. `data/prelety-kopie.json` hovorí, v ktorom úložisku je ktorá obec (číslo úložiska → adresy stránok). Nové úložisko treba pridať aj do `connect-src` v `public/_headers`.

Na server úradu najviac 8 spojení naraz. Vodoznaky na snímkach neodstraňovať, sú to údaje o autorovi.
