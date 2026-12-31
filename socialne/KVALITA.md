# Pravidlá kvality pre všetko, čo ide von

Platia pre príspevky, videá, príbehy a upútavky, Mesto dňa, YouTube, príspevky do skupín, odpovede aj ukážky partnerom.
Zadal ich majiteľ (december 2026). Pravidlo sa nikdy neobchádza: opraví sa kus, nie kontrola.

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

1. **Čísla:** každé číslo overené v úradnom zdroji a zhodné s tým, čo dnes ukazuje náš web. Keď sa údaje medzitým doplnili, kus sa prerobí.
2. **Číslo je správne v každom zábere**, nikdy sa nedopočítava od nuly.
3. **Obraz ukazuje tému** (scéna, mapa, ľudia, veci), nie holé číslo. Pozrieť snímky v plnej veľkosti, nie zmenšený prehľad. Nič neprekrýva text a nič dôležité nie je pod ovládaním siete (hore 260 px, dole 340 px).
4. **Hudba je schválený podklad**, inú len po súhlase majiteľa.
5. **Téma, číslo ani scéna sa neopakuje** s iným kusom toho istého webu.
6. **Text** je po slovensky bez chýb, zrozumiteľný a politicky neutrálny. Doplatky neradia pri liečbe.
7. **Osobné údaje:** žiadne mená ani kontakty súkromných osôb.
8. **Odpovede a správy partnerom:** overené čísla, zdroj, vlastný obrázok k otázke, odkaz na konkrétnu stránku (alebo dôvod, prečo chýba) a podpis.
9. **Dohody:** schválený kus partnera sa nemení a nič sa nezverejní bez jeho súhlasu.
10. **Po vydaní** overiť, že kus naozaj vyšiel, a pri videu aj so zvukom (`socialne.yml`, režim `kontrola`).

## Nový druh kusu

Skôr než robot začne vydávať niečo nové, musí mať svoj riadok v `ROZMERY` v `scripts/kvalita.py` a test. Upútavky do príbehov 31. 12. 2026 vyšli bez hudby práve preto,
že kontrola zvuku vtedy platila len pre videá.
