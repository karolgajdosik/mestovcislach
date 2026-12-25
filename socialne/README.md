# Facebook a Instagram

Príspevky pre sociálne siete webov Mesto v číslach (`prispevky/`), Doplatky liekov (`prispevky-doplatky/`)
a Faktická poznámka (`prispevky-fakticka/`). Všetky obsluhuje tento
robot jedným kľúčom. Každý má tri obrázky (1080 × 1350) a text.

1. **Výroba:** `node socialne/vyrob.mjs [doplatky|fakticka] [téma …]` (potrebuje `npm ci` a Playwright s Chromium). Pre Faktickú treba vedľa repozitár faktickapoznamka
   (pravidlá nestrannosti sú v `temy-fakticka.mjs`). Pre Doplatky treba vedľa repozitár
   doplatkyliekov s vyrobenými stránkami (`data-doplatky.mjs`). Témy sú v `temy.mjs` a `temy-doplatky.mjs` (pravidlá o reklame liekov sú v hlavičke), vzhľad v `karusel.html`
   (A sklenené karty na rebríčky, B svietiaca mapa, C 3D čísla). Čísla sa počítajú z dát; keď veta s dátami nesedí, výroba skončí chybou.
2. **Schválenie:** v `prispevky/<téma>/prispevok.json` nastaviť `datum` (RRRR-MM-DD) a `schvalene: true`, vždy až po súhlase majiteľa.
3. **Zverejnenie:** workflow `socialne.yml` raz denne spustí `scripts/socialne.py zverejni`, ktorý zverejní najviac jeden schválený príspevok na web.
   Ručne sa dá spustiť aj `kontrola`, ktorá len overí kľúč a nič nezverejní.

## Príbehy

Dvojica obrázkov 1080 × 1920 (otázka a odpoveď) v `pribehy/`, `pribehy-doplatky/` a `pribehy-fakticka/`, témy v `temy-pribehy.mjs`.
Výroba: `node socialne/vyrob.mjs [doplatky|fakticka] pribehy [téma …]`. Schvaľujú a zverejňujú sa rovnako ako príspevky (`datum`, `schvalene`
v `pribeh.json`), tým istým workflowom, najviac jeden denne na web. Po 24 hodinách zmiznú. API Mety nevie pridať klikateľný odkaz,
anketu ani inú nálepku, tie sa dajú pridať len ručne v aplikácii.

## Videá (reels)

`reels/`, `reels-doplatky/`, `reels-fakticka/`: `video.mp4` (1080 × 1920), `obal.jpg` a `reel.json`. Výroba: `node socialne/vyrob-reels.mjs [web/téma …]`
(potrebuje ffmpeg, `--nahlad` uloží len pár snímok do `/tmp`), obraz je v `reels.js`, texty v `temy-reels.mjs`. Hudbu počíta skript, nie je na ňu cudzia licencia.

## Ankety a odkazy

Príspevok môže mať pole `anketa` (`otazka` a 2 až 4 `moznosti` do 25 znakov); pridá sa len na Instagrame. Keď ju Meta odmietne, príspevok vyjde bez nej.
Facebook stránkam bez predplatného obmedzuje počet odkazov, preto robot v texte pre Facebook nahrádza adresy webov ich názvami a text s iným odkazom nepošle.

## Stav a kľúč

Stav sietí je v poliach `fb` a `ig`: `null` = nezverejnené, `"prebieha"` = pokus sa začal, inak ID príspevku (pri príbehu zoznam ID).
Pred každým pokusom sa zapíše a pushne `"prebieha"`, aby prerušený beh nikdy nezverejnil to isté dvakrát. Ak tam zostane,
treba pozrieť stránku: keď príspevok na nej nie je, vrátiť `null`; keď je, zapísať jeho ID.

Secrets repozitára: `META_TOKEN` (kľúč s právami na stránku a Instagram) a nepovinné `FB_STRANKA_ID` (inak sa stránka nájde podľa názvu). Účet na Instagrame sa nájde cez prepojenú stránku.
Obrázky si Meta sťahuje z verejného repozitára (raw.githubusercontent.com), preto nezaberajú limit súborov Cloudflare Pages.

## Čísla z príspevkov

Workflow `socialne-statistiky.yml` každú hodinu spustí `scripts/socialne_statistiky.py` a uloží `siete.json` na vetvu `siete-data`
(číta ju Riadiace centrum): naše príspevky, videá a príbehy vrátane naplánovaných, lajky, komentáre, zdieľania, preposlania, prehratia videí, výsledky ankiet,
sledovateľov a ich vývoj. Obrázky príspevkov, ktoré pridal človek ručne, sú na tej istej vetve v `obr/`.
Vetva je verejná, preto tam patria len verejné počty, nikdy nie mená ľudí ani texty komentárov. Dosah, zobrazenia, uloženia
a čas sledovania vidí len majiteľ účtu, preto sú na vetve len zašifrované v `neverejne.cms` (`scripts/socialne_neverejne.py`). Verejná
polovica kľúča je `socialne/siete-data.pem`, súkromnú má len Riadiace centrum mimo repozitára. Hodnoty sa nesmú vypisovať do logu.
