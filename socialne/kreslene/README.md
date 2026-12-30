# Kreslené príbehy s hlasom

Krátke zvislé videá (1080 × 1920, 30 fps, 18 až 30 s) s postavičkou a mužským hlasom. Vychádzajú v pondelok, stredu a piatok o 15:23 na každom webe. Každý nový príbeh najprv schvaľuje Karol.

| Súbor | Čo je v ňom |
| --- | --- |
| `stavebnica.js` | postavy, veci, prostredie, texty v obraze, strih (`film`) |
| `svet-mapa.js`, `mapa-europa.json` | 3D mapa strednej Európy, pamiatky, lietadielko, letové čiary (hranice Natural Earth, voľné dielo) |
| `svet-doplatky.js`, `svet-fakticka.js`, `svet-mesto.js` | veci a postavičky jedného webu |
| `svet-novyrok.js` | zimná noc, ohňostroj, sneh, konfety, girlandy, torta s číslicami ako sviečkami |
| `svet-svetielka.js`, `mapa/`, `mapa-data.py` | nočná 3D mapa Slovenska, kde je každá obec svetielko, s lúčmi do Bratislavy a Budapešti (hranice štátov Natural Earth, terén AWS Terrain Tiles) |
| `pozadia.mjs` | pozadia obrázkov príspevku z tej istej scény (`window.obrazky` v príbehu) |
| `pribehy/<id>.json` | web, téma, vety, text príspevku a značky |
| `pribehy/<id>.js` | zábery |
| `vyrob.py`, `snimky.mjs` | hlas, vykreslenie a zloženie videa |

## Nový príbeh

1. Čísla over v úradnom zdroji. Text napíš do `pribehy/<id>.json`. Každá veta je dvojica: ako ju má hlas prečítať (čísla slovom) a ako ju má počuť kontrolný prepis (čísla číslicami).
2. Napíš zábery do `pribehy/<id>.js`. Záber je `{veta, kres(t, d, v) → [scéna, kamera], text(t, d, v)}`: `veta` určuje, pri ktorej vete začne, `t` je čas v zábere, `d` jeho dĺžka a `v(i)` čas začiatku vety `i`.
3. Spusti v tomto poradí:

```bash
npm i three@0.180 --prefix /tmp/three && export THREE_DIR=/tmp/three/node_modules/three
python3 vyrob.py <id> hlas               # nahovorí a overí prepisom
python3 vyrob.py <id> snimky 1.5 6 12    # kontrolné snímky, vždy ich pozri
python3 vyrob.py <id> video              # celé video, asi 5 minút
```

Upútavku na video do príbehu vyrobí `node socialne/uputavka-pribeh.mjs` (použitie je v hlavičke súboru).

Po schválení videa Doplatkov alebo Faktickej spusti aj `python3 na_web.py <id>`, ktorý ho pripraví na úvod webu (zoznam `videa.json` vo vedľajšom repozitári).

Video sa uloží do `socialne/reels[-web]/<id>/` ako neschválené a bez dátumu. Po schválení doplň v `reel.json` pole `datum` a `schvalene: true`.

## Pravidlá

- Počet vecí v obraze musí sedieť s číslom, ktoré zaznie. Ukážkové množstvá označ v obraze.
- Faktická je bez mien poslancov a strán. Doplatky neradia pri liečbe a uvádzajú zdroj a dátum.
- V texte aj v obraze je priznaný hlas umelej inteligencie. Hlas skutočnej osoby sa nenapodobňuje.
- Na YouTube idú len videá Mesta (`kreslene`, `tema`, nepovinné `yt_nazov`).
