# Facebook a Instagram

Príspevky pre sociálne siete z dát webu. Každý má tri obrázky (1080 × 1350) a text.

1. **Výroba:** `node socialne/vyrob.mjs [téma …]` (potrebuje `npm ci` a Playwright s Chromium). Témy sú v `temy.mjs`, vzhľad v `karusel.html`
   (A sklenené karty na rebríčky, B svietiaca mapa, C 3D čísla). Čísla sa počítajú z dát; keď veta s dátami nesedí, výroba skončí chybou.
2. **Schválenie:** v `prispevky/<téma>/prispevok.json` nastaviť `datum` (RRRR-MM-DD) a `schvalene: true`, vždy až po súhlase majiteľa.
3. **Zverejnenie:** workflow `socialne.yml` raz denne spustí `scripts/socialne.py zverejni`, ktorý zverejní najviac jeden schválený príspevok.
   Ručne sa dá spustiť aj `kontrola`, ktorá len overí kľúč a nič nezverejní.

Stav sietí je v poliach `fb` a `ig`: `null` = nezverejnené, `"prebieha"` = pokus sa začal, inak ID príspevku.
Pred každým pokusom sa zapíše a pushne `"prebieha"`, aby prerušený beh nikdy nezverejnil to isté dvakrát. Ak tam zostane,
treba pozrieť stránku: keď príspevok na nej nie je, vrátiť `null`; keď je, zapísať jeho ID.

Secrets repozitára: `META_TOKEN` (kľúč s právami na stránku a Instagram) a nepovinné `FB_STRANKA_ID` (inak sa stránka nájde podľa názvu). Účet na Instagrame sa nájde cez prepojenú stránku.
Obrázky si Meta sťahuje z verejného repozitára (raw.githubusercontent.com), preto nezaberajú limit súborov Cloudflare Pages.
