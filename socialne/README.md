# Facebook a Instagram

Príspevky pre sociálne siete webov Mesto v číslach (`prispevky/`), Doplatky liekov (`prispevky-doplatky/`)
a Faktická poznámka (`prispevky-fakticka/`). Všetky obsluhuje tento
robot jedným kľúčom. Každý má tri obrázky (1080 × 1350) a text.

1. **Výroba:** `node socialne/vyrob.mjs [doplatky|fakticka] [téma …]` (potrebuje `npm ci` a Playwright s Chromium). Pre Faktickú treba vedľa repozitár faktickapoznamka
   (pravidlá nestrannosti sú v `temy-fakticka.mjs`). Pre Doplatky treba vedľa repozitár
   doplatkyliekov s vyrobenými stránkami (`data-doplatky.mjs`). Témy sú v `temy.mjs` a `temy-doplatky.mjs` (pravidlá o reklame liekov sú v hlavičke), vzhľad v `karusel.html`
   (A sklenené karty na rebríčky, B svietiaca mapa, C 3D čísla). Čísla sa počítajú z dát; keď veta s dátami nesedí, výroba skončí chybou.
2. **Schválenie:** v `prispevky/<téma>/prispevok.json` nastaviť `datum` (RRRR-MM-DD) a `schvalene: true`, vždy až po súhlase majiteľa.
   `--znova` prekreslí obrázky schválených príspevkov, ktoré ešte nevyšli (napr. pri zmene vzhľadu); text sa pritom zmeniť nesmie.
   **Grafika má prednosť pred holými číslami** (pokyn majiteľa z 26. 12. 2026): mapa s číslami, 3D graf alebo predmet k téme. Snímka typu `g` má 3D pozadie z `grafika/<názov>.jpg`,
   polohy bodov pre popisy sú v `grafika/<názov>.json` (body obcí sa volajú menom obce, nie poradím) a pomôcky `popisy`, `velke`, `veta` sú v `grafika.mjs`. Vo videách je to typ `scena` (zhasnutá a rozsvietená scéna, prípadne záverečný záber) a pri kvíze `kviz3d` (`posun` odsunie obrázok scény vyššie alebo nižšie); ich scény `r-*` robí `videa.py` a `videa-2.py`,
   už schválené video prekreslí `node socialne/vyrob-reels.mjs --znova web/téma` (text sa meniť nesmie), kontrolné snímky dá `--nahlad`.
   Výroba 3D pozadí (`pip install bpy numpy pillow`, pre sanitku aj `scikit-image scipy`, bez grafickej karty asi minúta na obrázok): `cd socialne/grafika/sceny`, `node data.mjs`, `python3 teren.py`,
   `PCT=40 python3 mesto-prehliadky.py m29` (rýchly náhľad), potom bez `PCT` a `python3 vloz.py m29-1 m29-2 m29-3`. Pracovný priečinok je `$GRAFIKA` (inak `/tmp/grafika`).
   Zasnežená dedina, volebné schránky, sto obcí a mesto s kontajnermi: `PCT=40 python3 dedina.py volby|schranky|dedina|sto|pezinok`, potom bez `PCT`. V príbehu ide obrázok do poľa `obr`, posun scény nahor je `hore`.
   Séria pre samosprávy: `starostovia.py uver|uver2|odpad|odpad2`. Scény na 1. až 3. januára: `januar-1.py`, na 4. až 10. januára `januar-2.py`, na 11. až 17. januára `januar-3.py` (Mesto a spoločné pomôcky), `januar-3-doplatky.py` a `januar-3-fakticka.py`, na 18. až 24. januára rovnako `januar-4*.py`, na 25. až 31. januára `januar-5*.py`, videá Doplatkov na 16. až 31. januára `januar-6-doplatky.py` a videá Mesta na 17. až 31. januára `januar-6.py`, príspevky a videá Doplatkov na 1. až 14. februára `februar-1-doplatky.py`, na 15. až 28. februára `februar-2-doplatky.py` (50 scén `d15-*`; čísla zo zoznamu liekov a výpadkov po 1. 2. prepočítať: `slovenske-firmy`, `indikacne-obmedzenie`, `prerusene-dodavky`, `dieteticke-potraviny`, `kolko-je-registracii`), na 1. až 14. februára videá Mesta `februar-1.py` a príspevky `februar-2.py` (zoznam je na začiatku súboru), na 15. až 28. februára videá Mesta `februar-3.py` a príspevky `februar-4.py` (scény `f5-*`), vysoké 1080 × 1920 slúžia videu aj príspevku. Videá Faktickej na 17. až 31. januára: `f2.py <názov>` (24 scén `f2-*`, náhľad s `PCT=35`). Príspevky a videá Faktickej na 1. až 14. februára: `f3.py <názov>` (51 scén `f3-*`; príspevky majú názov s číslom 1 alebo 2, pri `vloz.py` ich `--dole=60` posunie nižšie pod nadpis; `vla2` je vlajka po odpovedi kvízu). Na 15. až 28. februára: `f4.py f4-<názov>` (50 scén `f4-*`, príkaz musí mať predponu `f4-`, holé názvy patria starším scénam). Zhasnutú verziu pre video (`<názov>-0`) pridá `python3 vloz.py --tma <názov>`, kvízy majú svetlejšiu (`--tma=0.6`), aby prvá sekunda nebola čierna.
   Séria „Pýtate sa, čísla odpovedajú“ (soboty, otázka z diskusií vždy bez mena a skupiny): školská tabuľa `tabula.py ot|odp|vlaky1|vlaky2|pet1|pet2|chodci1|chodci2|zapo1|zapo2|naj1|naj2|cud1|cud2|cud3|stav1|stav2|vyzva`, snímka výzvy je spoločná (`VYZVA` v `temy.mjs`). Ukážky pre partnerov: `partneri.py vinice|kupele`.
   Náhrady príspevkov s opakovanou témou na január a február 2027: `n3.py <názov>` (`vloz.py n3-lek2` s `--dole=60`).
   Séria „Práve vyšlo“ (čísla v deň vydania Štatistickým úradom): prepísať `ubytovanie.json`, `hotel.py okna` a `hotel.py roky`, `vloz.py`, `vyrob.mjs hostia-v-hoteloch`, potom zapnúť a spustiť `socialne.yml` s režimom `prispevky`. Do prepísania ostáva `schvalene: false`, v repozitári sú čísla z minulého mesiaca. Rovnako hostia za celý rok 2026 (11. 2. 2027): doplniť `ubytovanie-rok.json`, `februar-2.py hos2`, `vloz.py f2-hos2`, `vyrob.mjs hostia-za-rok-2026`.
   Video s vlakmi: `pip install osmium`, `python3 vlak3d.py <slovakia.osm.pbf>`, `node vlak3d.mjs` (snímky do `$VLAK/fr`), v `temy-reels.mjs` typ `film`. Silvester v dedine a ohňostroj nad obcami: `SCENA=silvester3d node vlak3d.mjs`. Číslo musí byť správne v každej snímke.
3. **Zverejnenie:** workflow `socialne.yml` o 9:23 (slovenský čas, rovnako deň aj hodina) spustí `scripts/socialne.py prispevky` (na každý web jeden príspevok a príbeh)
   a o 15:23 `reels` (na každý web jedno video). GitHub plánované behy spúšťa aj o hodiny neskôr, preto sa beh spustí s predstihom a na čas počká (`scripts/socialne_cas.py`). Ručne sa dá spustiť aj `zverejni` (všetko naraz) a `kontrola`, ktorá len overí kľúč a nič nezverejní.
   Druhé video dňa má v `reel.json` pole `cas: "19:23"` a vydá ho samostatný workflow `socialne-vecer.yml` (režim `vecer`), len v deň svojho dátumu; zmeškané sa nedoháňa a treba mu dať nový dátum. Spoločné kusy s partnermi patria vždy na 15:23, nikdy na večer.
   Keď Meta ohlási limit alebo blok, robot zapíše `pauza.json` a druhé video tri dni nejde. Príspevky, prvé videá a dohodnuté kusy idú ďalej. Skôr sa obnoví zmazaním súboru.
   `schvalene: true` s `datum: null` znamená schválené video v zásobe, ktoré ešte nemá miesto v kalendári.
   Vecnú chybu v už zverejnenom popise na Facebooku opraví `oprav-popis` (v `prispevok.json` pole `oprava`: chybný a správny text); na Instagrame sa popis cez API meniť nedá.
   Na web a deň patrí najviac jeden príspevok, jeden príbeh, jedno video o 15:23 a jedno o 19:23, kontroluje to test. V jeden deň nesmú mať dva kusy webu rovnakú tému, číslo ani scénu.

Pravidlá kvality pre všetko, čo ide von, sú v [`KVALITA.md`](KVALITA.md). Merateľné stráži `scripts/kvalita.py`: chybný kus neprejde kontrolou PR a robot ho nevydá.

## Príbehy

Každý príbeh ide von ako video s hudbou (`1.mp4`, `2.mp4`, pole `video: true`), obrázok zvuk mať nemôže. Video točí `pribeh-video.mjs`, volajú ho všetky skripty nižšie; `1.jpg` je len náhľad. Bez počuteľného zvuku robot príbeh nepustí.
Hotový schválený príbeh sa pretočí s `--znova`.
Dvojica 1080 × 1920 (otázka a odpoveď) v `pribehy/`, `pribehy-doplatky/` a `pribehy-fakticka/`, témy v `temy-pribehy.mjs`.
Výroba: `node socialne/vyrob.mjs [doplatky|fakticka] pribehy [téma …]`. Schvaľujú a zverejňujú sa rovnako ako príspevky (`datum`, `schvalene`
v `pribeh.json`), tým istým workflowom, najviac jeden denne na web. Po 24 hodinách zmiznú. API Mety nevie pridať klikateľný odkaz,
anketu ani inú nálepku, tie sa dajú pridať len ručne v aplikácii.

Pozvánka na YouTube kanál (len Mesto, raz týždenne v nedeľu, len Instagram, pole `siete: ["ig"]`):
`node socialne/youtube-pribeh.mjs <dátum> <stred> <vľavo> <vpravo>`. Vyberaj videá, ktoré už budú v ten deň na kanáli
(`python scripts/youtube.py plan`), spoločné videá s partnermi nie. Do nedele s pozvánkou nedávaj iný príbeh.

## Videozóna na webe (`/videozona/`)

- **Krátke videá** z `reels/` a `youtube/` sa prehrávajú priamo na webe z menších kópií v `socialne/web/` (720 × 1280, do 5 MB). Po každej novej várke spusti
  `python scripts/videa_na_web.py`, vyrobí len chýbajúce kópie a dĺžky (`dlzky.json`). Video bez kópie sa na webe neukáže. Do `public/` ich nedávaj.
- Na webe sa video ukáže po vydaní na sieťach, alebo od dátumu v poli `web` v `reel.json` (len so súhlasom majiteľa). Kusy z `dohody.json` sa vo Videozóne samy neukážu.
- **Filmy z dát** kreslí prehliadač: texty sú v `src/lib/filmy-zoznam.ts`, scény v `src/scripts/filmy.ts` (`PRIBEHY`), prehrávač v `src/scripts/kino.ts`.
  Nový film: pridaj ho do oboch súborov, hlas vyrob `python3 socialne/hlas_filmy.py <id>` a náhľad `NODE_PATH=$(npm root -g) node scripts/nahlady_filmov.mjs` (pri spustenom `npx astro dev --port 4400`).
- **Mestá z výšky** (`prelety/`): hotové filmy, na mesto jeden priečinok s veľkým filmom po častiach (`film.m3u8`, `*.m4s`, 1600 × 900), menším `mobil.mp4` a obalom. Zoznam, dĺžky a zastávky sú vo `filmy.json`, na web ich dáva `src/lib/prelety.ts` a prehráva `src/scripts/prelet-video.ts`. Každý súbor musí mať menej ako 25 MiB, mesto má spolu asi 80 MB.
  Sedem filmov má pole `dron` (autor): sú to skutočné zábery z dronu z Pexels (licencia dovoľuje použitie aj úpravy, autora uvádzame), 1920 × 1080, s informáciami priamo v obraze. Priečinok je v poli `dir`, stránka obce v poli `cesta`. Staršie filmy Bratislavy a Trenčína (`bratislava/`, `trencin/`) sú v repozitári, na web nejdú.
  Čísla záberov: 33398497, 33398550, 33398552 (Bratislava), 10241199 (Trenčín), 33619814 (Bojnice), 39488591 (Strečno), 28078719 (Oravský hrad), 16387835, 16387833 (Krásna Hôrka), 19861131, 13127078, 13127081 (Spiš). Fakty sú z bojnicecastle.sk, pmza.sk, oravskemuzeum.sk, snm.sk, sita.sk, visitbratislava.com, slovakia.travel, visit.trencin.sk, spectator.sme.sk a z registra pamiatok.
  Päť miest má pole `google` (Košice, Nitra, Prešov, Trnava, Žilina): 18 sekúnd z Google Earth Studia, schválené 1. 1. 2027. Nápis „Google Earth“ a dodávateľ snímok musia byť vo filme celý čas, neprekryť a neorezať. Zábery nepoužiť v reklame, upútavkách ani v hlavičke webu (https://about.google/brand-resource-center/products-and-services/geo-guidelines/). Staršie filmy Trnavy, Nitry a Žiliny (`trnava/`, `nitra/`, `zilina/`) sú v repozitári, na web nejdú.
  Vety a zdroje týchto miest a Banskej Bystrice sú v `prelety-hlasy.json`. Obraz vzniká mimo repozitára z výšok ÚGKK SR (0,5 m) a leteckých snímok GKÚ/NLC, obe CC BY 4.0. Starší prelet nad mapou pre ostatné obce je skrytý prepínačom `STARE_PRELETY` v `src/lib/prelety.ts`.
- Cloudflare Pages dovolí 20 000 súborov, každé krátke video pridá dva (mp4 a obal), najviac 150 videí naraz.

## Videá (reels)

Číslo musí byť správne v každom zábere, nikdy ho nedopočítavať od nuly: Facebook si náhľad vyberá sám a medzistav vyzerá ako hotové nesprávne číslo.

Titulný obrázok kvízov v mriežke profilu (jasná scéna zblízka a krátky titulok, nesmie prezradiť odpoveď) robí `node socialne/vyrob-titulky.mjs [web/téma …]` zo zoznamu `titulky.json`; `reel.json` má potom `titulka: true` a robot ho pošle Instagramu, Facebooku aj YouTube namiesto záberu z videa. Instagram si video aj obrázok sťahuje z adresy na GitHube (priame nahratie Meta často odmieta); posledný, tretí pokus ide priamym nahratím so záberom z videa. Každý nový kvíz tam pridaj.

`reels/`, `reels-doplatky/`, `reels-fakticka/`: `video.mp4` (1080 × 1920), `obal.jpg` a `reel.json`. Výroba: `node socialne/vyrob-reels.mjs [web/téma …]` (`--nahlad` len päť snímok do dočasného priečinka, `--znova` aj schválené nezverejnené video s rovnakým textom)
(potrebuje ffmpeg, `--nahlad` uloží len pár snímok do `/tmp`), texty a údaje sú v `temy-reels.mjs`, obraz v `reels.js`. Pre bežnú tému stačí vyplniť pole `obraz`
pre jednu zo šablón `rebricek`, `cislo`, `graf`, `kviz` alebo `mapa`. Hudbu počíta skript, nie je na ňu cudzia licencia.

Hovorené slovo: `python3 socialne/hlas.py [reels/téma …]` nahovorí hotové video mužským hlasom podľa viet v `hlasy.json`, overí výslovnosť a čísla prepisom a stíši pod ním hudbu.
Obraz nemení. Spúšťa sa až po `vyrob-reels.mjs`; ten pri `--znova` vyrobí video opäť bez hlasu. Zverejnené a s partnermi dohodnuté videá odmietne.

Označenie AI: video s vetou „Hlas: umelá inteligencia.“ v texte pošle robot na Facebook aj Instagram s označením „Vytvorené pomocou AI“ (`is_ai_generated`). Meta ho pri realistickom umelom hlase vyžaduje, preto vetu z textu nemaž.

Zvuk: robot aj kontrola PR odmietnu video bez zvuku alebo také, ktoré na mobile nepočuť (`python scripts/zvuk.py`, meria sa hlasitosť nad 400 Hz). Samotná hudba z `vyrob-reels.mjs` nestačí, je celá v basoch.
Režim `kontrola` zmeria pri videách z posledných troch dní aj to, čo Facebook a Instagram naozaj prehrávajú.

Spoločné video s iným profilom má v `reel.json` pole `spoluautori` (ako pri príspevkoch), `presny_text: true` pošle text presne tak, ako ho partner schválil (bez vety s webom a značiek).
Video v inom pomere než 9 : 16 potrebuje pre Facebook aj `video-fb.mp4` (1080 × 1920), Instagram dostane pôvodné.

### Kde sú hotové videá

Hotové `video.mp4` a `video-fb.mp4` z `reels*/`, `youtube/` a `filmy/` patria do repozitára [mesto-videa](https://github.com/karolgajdosik/mesto-videa) (rovnaké priečinky), aby ich nasadenie webu a robot nesťahovali všetky.
Tu je vedľa nich len `video.mp4.json` s odtlačkom. Po výrobe videa, v tomto poradí:

1. naklonuj `mesto-videa` vedľa tohto repozitára a spusti `python scripts/videa_sklad.py uloz socialne/reels/<id>` (bez priečinka uloží všetko nové),
2. commit a push do `main` v `mesto-videa`,
3. tu commitni `video.mp4.json`, `obal.jpg` a `reel.json`. Samotné `.mp4` z týchto priečinkov sem od 2. 1. 2027 nepridávaj.

Keď skript alebo robot video potrebuje, stiahne si ho a overí odtlačok; ručne `python scripts/videa_sklad.py stiahni socialne/reels/<id>`. Stiahnuté videá necommituj.
Kópie pre Videozónu (`web/`), prelety a videá príbehov ostávajú tu.

## YouTube

Videá Mesta v číslach vie na kanál „Mesto v číslach“ nahrať `scripts/youtube.py` (workflow `youtube.yml`): od 1. 1. 2027 dve krátke denne, hneď po videách na Facebooku a Instagrame (od 15:23 a od 19:23). Web sa nasadí len po prvom z nich, druhé ukáže pri najbližšom nasadení. Ručne `kontrola`, `video` s id, `dalsie` alebo `naraz` (všetky videá, ktoré už sú na webe, s jedným nasadením, najviac 8 za beh, lebo kanál má denný strop). Pred nahratím robot overí pomer strán súboru a po nahratí aj to, že ho YouTube spracoval; `yt_stare` je chybná kópia, ktorú zmaže po výmene. Čo vyjde v najbližších dňoch, vypíše `python scripts/youtube.py plan`.
Keď na daný čas nie je žiadne video zo sietí, ide video zo zásoby `youtube/<téma>/` (len pre YouTube, podľa poľa `poradie`, inak rovnaké súbory). Má tam byť aspoň desať nezverejnených.
Dlhší film na šírku (1920 × 1080, len YouTube) je vo `filmy/<id>/`: `video.mp4`, `obal.jpg` a `reel.json` s `film: true` a `datum`; vyjde v ten deň navyše. Vyrobí ho `node socialne/film-youtube.mjs <id>` z filmov Videozóny,
kapitoly vypíše skript a patria do `text` (`fb` a `ig` ostávajú `null`). Každý nový film najprv ukáž majiteľovi, až potom `schvalene: true`.
Pole `yt_prednost: true` posunie video na YouTube pred ostatné ako kreslené, napríklad keď ho ukazuje pozvánka v príbehu.
Pole `miesta` ({"Nitra": "/nitra"}) pridá mestá do značiek na YouTube a po zverejnení odkaz na video na ich stránky.
Berie len schválené videá; `dalsie` vyberie najstaršie, ktoré už vyšlo na Facebooku aj Instagrame. Spoločné videá (`spoluautori`) nejdú, partner ich schválil len pre Instagram.
Názov je prvá veta textu, iný sa dá zadať poľom `yt_nazov` (najviac 100 znakov). Stav je v poli `yt` rovnako ako `fb` a `ig`; keď YouTube nahratie odmietne hneď na začiatku, vráti sa `null`.
Kreslené príbehy (po, st a pi o 15:23 na každom webe) sa vyrábajú v `kreslene/`, postup je v `kreslene/README.md`.
Kreslené príbehy majú pole `kreslene: true` a na YouTube idú pred ostatnými. Vetu „Hlas: umelá inteligencia.“ v texte robot ohlási aj YouTube.
Pole `tema` (jedno slovo, napr. Obyvatelia) je povinné, `yt_datum` zapíše robot. Z týchto polí vzniká pri zostavení webu `/data/videa.json`, z ktorého číta mobilná appka; Videozóna ukazuje tie isté videá (12 najnovších).
Úvodný obrázok `obal.jpg` vyžaduje kanál overený telefónom. Secrets: `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN`. Robot pred každým nahratím overí, že kľúč patrí správnemu kanálu.

## Ankety a odkazy

Príspevok môže mať pole `anketa` (`otazka` a 2 až 4 `moznosti` do 25 znakov); pridá sa len na Instagrame. Keď ju Meta odmietne, príspevok vyjde bez nej. Pri videu musí byť `otazka` doslova v texte (robot ju nepridáva), pri otázkach o zdraví čitateľa anketu nedávaj.
Adresa webu je na každom obrázku a vo videu. Poslednú vetu s webom pridáva robot sám (`VYZVY`), do textov sa nepíše: na Instagrame s adresou a odkazom v profile,
na Facebooku s klikateľným odkazom len pri príspevkoch a videách s `fb_odkaz: true`. Facebook stránkam bez predplatného dovolí dva odkazy mesačne (ráta aj videá
a vlastné komentáre), preto robot tretí v mesiaci nepošle a adresy v ostatných textoch nahrádza názvami. Nepovinné pole `odkaz` určí konkrétnu stránku webu.
Voľné odkazy mesiaca doplní robot sám (režim `doplnit-odkaz`, každú hodinu): najúspešnejšiemu videu starému najviac 3 dni, keď prekročí `PREHRATIA_NA_ODKAZ`.
Kusy s partnerom, s `presny_text` a ručne upravené popisy nemení. Keď Facebook odkaz odmietne, zapíše `odkaz_odmietnuty` a znova to neskúša.

## Spoločné príspevky

Nepovinné pole `spoluautori` (najviac 3 mená profilov na Instagrame bez @) pošle týmto profilom pozvánku za spoluautora. Taký príspevok môže mať aj jediný obrázok.
Pole `vykanie: true` dá vetu o webe do tvaru s vykaním, keď partner schválil taký text.
Na Facebook ide ten istý príspevok bez pozvánky. Pri videu sa dá pozvať aj stránka partnera na Facebooku: pole `fb_partner` s číselným ID jeho stránky, len keď partner súhlasil aj s Facebookom (najviac 10 pozvánok denne). Keď Meta túto pozvánku odmietne, video ostane vonku a robot vypíše varovanie. `schvalene: true` sa nastaví až vtedy, keď oslovený profil súhlasil s konkrétnym obrázkom a textom.
Keď Meta pozvánku odmietne, príspevok na Instagrame nevyjde a beh skončí chybou.

### Dohody s partnermi

Čo partner schválil, je v `dohody.json`: web, druh, id, profil, dátum, čas a odtlačok obsahu. Stráži to robot aj kontrola PR:

- Robot dohodnutý kus nepustí pred dohodnutým časom, so zmeneným textom, obrázkom či videom, ani viac než dve hodiny po termíne. V daný deň má prednosť pred ostatnými kusmi webu.
- Kontrola PR (`scripts/test_dohody.py`) neprejde, keď sa zmena plánu, textov, viet s webom alebo časov robota dotkne dohody, ktorá ešte nevyšla. Povie, ktorej.

**Pred každou zmenou plánu, robota alebo spoločných textov** spusti `python scripts/dohody.py`, vypíše všetky dohody a či plán sedí.
**Nová dohoda** (až po súhlase s konkrétnym obsahom a po oznámení termínu): `spoluautori` a `schvalene: true` v kuse, riadok v `dohody.json`, odtlačok vypíše `python scripts/dohody.py odtlacok <id>`.
Do poľa `schvalene` patrí deň súhlasu. Súbor je verejný: žiadne mená ľudí, znenia správ ani rozpracované rokovania.
**Zmena dohody:** len keď s ňou súhlasil partner aj majiteľ. Keď test neprejde, vráť zmenu, neprepisuj dohodu. Keď sa termín nedodrží, hneď to povedz majiteľovi, aby sa ozval partnerovi skôr, než si to všimne.

## Mesto dňa (séria na Instagrame)

Priečinok `mesto-dna/`, workflow `mesto-dna.yml`, každý deň o 12:23 najviac jeden kus, len Mesto v číslach a len Instagram. Kus má jeden obrázok, označí mesto priamo na ňom (`znacka` je poloha 0 až 1),
spomenie jeho profil v texte a pozve ho za spoluautora. Mesto o ňom vopred nevie, preto sa nezapisuje do `dohody.json` a text nesmie tvrdiť, že ide o spoluprácu. Všetko ostatné so spoluautorom dohodu potrebuje ďalej.

- Len mestá, ktorých profil je potvrdený na ich úradnom webe, a nie tie, s ktorými sa rokuje alebo ktoré odmietli. Každú várku najprv schváli majiteľ (`schvalene: true`).
- Keď Meta odmietne len označenie na obrázku ako neplatný údaj, kus vyjde bez neho. Pri každej inej chybe ostane `"prebieha"` a **celá séria stojí**, kým to niekto neskontroluje. Obmedzenie od Mety sa neobchádza.
- Vynechaný deň (beh po 14:45) sa nedoháňa dvoma kusmi, ďalší vyjde na druhý deň. Deň vydania je v poli `vyslo`.
- GitHub plánované spustenia niekedy vynechá celý deň (31. 12. 2026). Preto `socialne.yml` po príspevkoch o 9:23 a po videách o 15:23 spustí aj `mesto-dna.yml` a `socialne-vecer.yml`.
- `mesto-dna.yml` s režimom `kontrola` overí, či profily existujú, a vypíše stav pozvánok. Ďalšie účty sa dajú pridať do poľa `profily`. Osobný profil Meta overiť nedovolí,
  vtedy robot skúsi pripraviť kus s pozvánkou a s označením bez zverejnenia a vypíše, či ich Meta prijala.

## Stav a kľúč

Stav sietí je v poliach `fb` a `ig`: `null` = nezverejnené, `"prebieha"` = pokus sa začal, inak ID príspevku (pri príbehu zoznam ID).
Pred každým pokusom sa zapíše a pushne `"prebieha"`, aby prerušený beh nikdy nezverejnil to isté dvakrát. Ak tam zostane,
treba pozrieť stránku: keď príspevok na nej nie je, vrátiť `null`; keď je, zapísať jeho ID.
Keď Instagram odmietne nahrať video, robot to skúsi trikrát. Ak neuspeje, vráti `null` sám (nič nevyšlo) a skúsi to ďalší beh.

Secrets repozitára: `META_TOKEN` (kľúč s právami na stránku a Instagram) a nepovinné `FB_STRANKA_ID` (inak sa stránka nájde podľa názvu). Účet na Instagrame sa nájde cez prepojenú stránku.
Obrázky si Meta sťahuje z verejného repozitára (raw.githubusercontent.com), preto nezaberajú limit súborov Cloudflare Pages. Stavy zverejnenia robot ukladá so značkou `[CF-Pages-Skip]`, aby sa kvôli nim nenasadzoval web. Bez značky idú len zverejnené videá Mesta v číslach, tie web ukazuje. Keď web začne ukazovať aj niečo iné z `socialne/`, treba upraviť `meni_web` v `scripts/socialne.py`.

**Zmeny, ktoré sa webu netýkajú.** Pull request, ktorý mení len `scripts/`, `.github/` alebo priečinky v `socialne/`, ktoré web nečíta (napríklad `mesto-dna`), má mať `[CF-Pages-Skip]` na začiatku každého commitu aj v názve. Inak Cloudflare zbytočne stavia celý web dvakrát. Web číta `socialne/reels`, `youtube`, `web`, `prelety` a `dohody.json`, tie značku mať nesmú.

**Keď nasadenie webu zlyhá**, workflow `nasadenie-znova.yml` ho raz zopakuje (commit „Nasadenie webu znova“); keď zlyhá aj druhýkrát, skončí chybou. Príspevky to nezastaví: robot berie plán aj obrázky priamo z vetvy `main` na GitHube. Na webe zatiaľ ostáva posledná úspešná verzia. Ak rovnaký obsah v náhľade pull requestu prešiel, najskôr ide o jednorazovú chybu na strane Cloudflare a stačí „Retry deployment“ alebo ďalšia zmena v `main`.

## Čísla z príspevkov

Workflow `socialne-statistiky.yml` každú hodinu spustí `scripts/socialne_statistiky.py` a uloží `siete.json` na vetvu `siete-data`
(číta ju Riadiace centrum): naše príspevky, videá a príbehy vrátane naplánovaných, lajky, komentáre, zdieľania, preposlania, prehratia videí, výsledky ankiet,
sledovateľov a ich vývoj. Obrázky príspevkov, ktoré pridal človek ručne, sú na tej istej vetve v `obr/`.
Vetva je verejná, preto tam patria len verejné počty, nikdy nie mená ľudí ani texty komentárov. Komentáre pod našimi príspevkami, dosah, zobrazenia, uloženia
a čas sledovania sú len pre majiteľa účtu, preto sú na vetve len zašifrované v `neverejne.cms` (`scripts/socialne_neverejne.py`). Verejná
polovica kľúča je `socialne/siete-data.pem`, súkromnú má len Riadiace centrum mimo repozitára. Hodnoty sa nesmú vypisovať do logu.

V tom istom behu sa čítajú aj návštevy všetkých webov za dnešok a dva dni dozadu (`scripts/navstevy_webov.py`), aj tie idú len do `neverejne.cms`.
Vďaka tomu ich tlačidlo Synchronizovať v Riadiacom centre obnoví pri každom ťuknutí bez platených minút.

## Skrývanie nadávok a spamu

`scripts/socialne_moderovanie.py` v tom istom behu posúdi komentáre pod našimi príspevkami. Hrubú nadávku a spam skryje (nemaže), drsnejšie slovo a bežný odkaz
len označí pre Riadiace centrum, kritiku nechá tak. Komentár, ktorý majiteľ znova zobrazí, už neskryje. Keď by ich naraz bolo viac než päť, neskryje nič a ohlási to.
Kľúč na to potrebuje `pages_manage_engagement` a `instagram_manage_comments`, bez nich sa len zapíše, čo by sa skrylo. Cudzie skupiny Meta cez API nesprístupňuje.
Zmenu pravidiel najprv schvaľuje majiteľ.

## Sledované profily (námety)

`socialne/sledovane.json` je zoznam cudzích verejných profilov, z ktorých čerpáme námety: `instagram` (mená účtov), `youtube` (ID kanálov) a `weby` (adresy RSS). `scripts/socialne_sledovane.py` ich raz za deň prečíta v rámci workflowu „Sociálne siete – čísla“, po zmene zoznamu pri najbližšom behu. Instagram ide cez Business Discovery s naším kľúčom, preto len firemné a tvorcovské účty; Facebook sa nečíta.

Texty sú cudzie, preto idú na verejnú vetvu len zašifrované (`sledovane.cms`). Slúžia ako námet: text ani obrázok sa nepreberá a každé číslo sa overí v pôvodnom zdroji.

Pred oslovením nových profilov: workflow `socialne-overenie.yml` (`scripts/socialne_overenie.py`, vstup `profily`) overí, či účty existujú, aký uvádzajú web, koľko majú sledovateľov a kedy naposledy niečo pridali. Nič neposiela, výsledok je zašifrovaný na vetve `siete-overenie` (`overenie.cms`).

Vzhľad tých istých profilov a našich troch účtov (mriežka, prvé sekundy videí, profilová fotka, popis) číta raz za týždeň workflow „Sociálne siete – vzhľad profilov“ (`scripts/socialne_vzhlad.py`). Ide cez rovnaké rozhranie a zašifrovaný na vetvu `siete-vzhlad`; obrázky slúžia len na porovnanie, nikdy sa nepreberajú. Pri troch najsilnejších a troch najslabších videách každého profilu, ktoré Meta dovolí stiahnuť, zmeria `scripts/video_pohyb.py` aj strihy, pohyb a text v celom videu. Rovnako sa dajú zmerať naše: `python scripts/video_pohyb.py socialne/reels/<id>/video.mp4`.
