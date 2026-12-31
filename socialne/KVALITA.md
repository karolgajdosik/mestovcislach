# Pravidlá kvality pre všetko, čo ide von

Platia pre príspevky, videá, príbehy a upútavky, Mesto dňa, YouTube, príspevky do skupín, odpovede aj ukážky partnerom.
Zadal ich majiteľ (december 2026). Pravidlo sa nikdy neobchádza: opraví sa kus, nie kontrola.

## Šesť úrovní kontroly

| Úroveň | Čo sa kontroluje | Kedy a čím |
| --- | --- | --- |
| 1. Výroba | každé číslo má výpočet zo zdroja: šablóna v `temy*.mjs`, pri kreslených a ručne písaných kusoch riadok v `cisla.mjs`; do kusu sa zapíše odtlačok čísel v obraze | `vyrob.mjs`, `vyrob-reels.mjs` |
| 2. Hotový kus | text, čísla v obraze a v hlase sa vypočítajú nanovo, zmeria sa zvuk a obraz; hlas sa prepíše späť na text | kontrola PR (`cisla.py --zmenene`, `kvalita.py`), `hlas.py` |
| 3. Zmena údajov | všetky naplánované kusy sa porovnajú s dnešnými údajmi, kusy na 3 dni aj zvuk a obraz | dvakrát denne `socialne-cisla.yml`, výsledok v issue so štítkom `cisla` |
| 4. Deň pred vydaním | **obsah**: Claude prejde všetko na zajtra vrátane kusov bez výpočtu a overí tvrdenia, poradia a závery v dnešnom zdroji (postup nižšie) | každý deň podvečer, `den_vopred.py` |
| 5. Tesne pred vydaním | robot kus prepočíta a zmeria; zlý nepustí, video nahradí schváleným zo zásoby s inou témou | `socialne.py`, `youtube.py` |
| 6. Po vydaní | či kus vyšiel na každej sieti a či v ňom naozaj počuť zvuk | `socialne.py overenie` v `socialne-cisla.yml` |

- Kus, ktorý uvádza **starší dátum údajov** než dnešné, je v poriadku. Rovnaký alebo chýbajúci dátum a iné číslo znamená chybu.
- Kus schválený **partnerom** sa nezadrží ani nezmení, rozdiel sa len oznámi majiteľovi.
- Zadržané video ide do zásoby (`datum: null`, pole `zadrzane`). Po oprave pole zmazať a dať nový termín.
- Porucha prepočtu (výpadok siete) vydanie nezdrží, len upozorní.
- Údaj, ktorý sa mení často (počet balení v zozname, výpadky liekov), uvádzať zaokrúhlene.
- Na príspevky do skupín, odpovede a ukážky partnerom robot nedosiahne: platí ručná časť a `python scripts/zvuk.py video.mp4`.

## Kontrola obsahu deň pred vydaním

Videá vznikajú aj týždne vopred, medzitým sa môžu zmeniť údaje, zákon aj udalosti. Prepočet stráži len čísla, preto sa deň vopred prejde celý obsah.

1. `python scripts/den_vopred.py` vypíše všetko na zajtra (príspevky, príbehy, videá, Mesto dňa, YouTube): text, hlas, zábery, stav prepočtu a či kus schválil partner. Zábery treba naozaj pozrieť.
2. Pri každom kuse, aj keď čísla sedia, si odpovedať:
   - **Čísla bez výpočtu:** sedia s dnešným úradným zdrojom?
   - **Poradie a záver:** platí ešte „najviac“, „prvý“, „jediný“, „rastie“, „o jedno viac“? Stačí malá zmena a záver je iný, hoci číslo sa líši o jednotku.
   - **Zákon, limit, lehota, poplatok:** overiť v znení účinnom **v deň vydania** (Slov-Lex), hlavne okolo 1. januára a 1. júla.
   - **Udalosti a termíny:** „ešte musí“, „chystá sa“, „od dnes“, „tento rok“, počet dní, schôdza, voľby. Nestalo sa medzitým niečo, čo vetu mení?
   - **Text, hlas a obraz** hovoria to isté a zhodujú sa s tým, čo dnes ukazuje web.
3. Chyba v našom kuse: opraviť text, hlas aj obraz ešte v ten deň (PR). Keď sa to nestihne, kus stiahnuť do zásoby a video nahradiť schváleným kusom.
4. Kus schválený **partnerom** sa nemení ani neposúva, nezrovnalosť sa hneď nahlási majiteľovi.
5. Čo sa nepodarilo overiť, sa majiteľovi povie. Nepísať, že je to v poriadku.

## Stráži robot (`scripts/kvalita.py`)

Beží dvakrát: v kontrole PR (chybný kus sa nezaradí) a tesne pred zverejnením (chybný kus nejde von, ostatné nezdrží, beh skončí červený).

| Pravidlo | Ako sa meria |
| --- | --- |
| Každé video, príbeh aj upútavka má hudbu alebo hlas | príbeh z obrázka neprejde vôbec |
| Zvuk počuť aj z mobilu | aspoň -29 dB nad 400 Hz, nestačí, že stopa existuje |
| Zvuk trvá do konca | stopa nie je o viac ako 1 s kratšia než obraz |
| Obraz sa hýbe celý čas | nikde nestojí dlhšie ako 4,5 s |
| Prvá snímka nie je čierna ani prázdna | jas prvej snímky |
| Správny rozmer, formát a dĺžka | 1080 × 1920 (príspevky 1080 × 1350), príbeh do 60 s, video do 90 s |
| Text má zdroj a nie je v ňom nedorobok | slová zdroj alebo výpočet; `undefined`, `NaN`, `TODO`… |
| Umelý hlas je priznaný | kreslené videá |
| Obrázky majú popis pre nevidiacich | pole `popisy` |
| Najviac 5 značiek, na Facebooku bez nepovoleného odkazu, dĺžka textu | text presne taký, aký odíde |
| Dohoda s partnerom sedí obsahom aj časom | `scripts/dohody.py` |
| Jeden kus denne na web a čas | `test_socialne.py` |

## Kontroluje sa ručne pred zaradením

Toto stroj spoľahlivo nezistí, preto to pred `schvalene: true` prejde ten, kto kus pripravil.

1. **Čísla:** každé číslo overené v úradnom zdroji a zhodné s tým, čo dnes ukazuje náš web. Keď sa údaje medzitým doplnili, kus sa prerobí. Kus bez šablóny musí mať výpočet v `cisla.mjs`, inak ho ďalšie úrovne nemajú s čím porovnať.
2. **Číslo je správne v každom zábere**, nikdy sa nedopočítava od nuly.
3. **Obraz ukazuje tému** (scéna, mapa, ľudia, veci), nie holé číslo. Pozrieť snímky v plnej veľkosti, nie zmenšený prehľad. Nič neprekrýva text a nič dôležité nie je pod ovládaním siete (hore 260 px, dole 340 px).
4. **Hudba je schválený podklad**, inú len po súhlase majiteľa.
5. **Téma, číslo ani scéna sa neopakuje** s iným kusom toho istého webu.
6. **Text** je po slovensky bez chýb, zrozumiteľný a politicky neutrálny. Doplatky neradia pri liečbe.
7. **Osobné údaje:** žiadne mená ani kontakty súkromných osôb.
8. **Odpovede a správy partnerom:** overené čísla, zdroj, vlastný obrázok k otázke, odkaz na konkrétnu stránku (alebo dôvod, prečo chýba) a podpis.
9. **Dohody:** schválený kus partnera sa nemení a nič sa nezverejní bez jeho súhlasu.
10. **Po vydaní** to dvakrát denne overí robot. Dohodnutý kus partnera overiť hneď ručne (`socialne.yml`, režim `kontrola`).

## Nový druh kusu

Skôr než robot začne vydávať niečo nové, musí mať svoj riadok v `ROZMERY` v `scripts/kvalita.py` a test. Upútavky do príbehov 31. 12. 2026 vyšli bez hudby práve preto,
že kontrola zvuku vtedy platila len pre videá.
