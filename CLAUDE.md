# mestovcislach.sk – pokyny pre Claude (aj pre automatických agentov)

Otvorené dáta o slovenských mestách a obciach. Odpovedaj a píš po slovensky.

**Zlučovanie, nasadenie a opravy chýb:** riaď sa jednotným štandardom v [`.github/AUTOMATIZACIA.md`](.github/AUTOMATIZACIA.md) (PR so zelenými kontrolami sa zlučujú a nasadzujú automaticky). Pri rozpore má prednosť.

## Technika
- Astro (statický web) + Cloudflare Pages (build z Git po každom pushe do `main`). Build `npm run build` trvá ~6 min, vytvorí ~17 400 súborov.
- **Limit Cloudflare Pages je 20 000 súborov** – nepridávaj nové súbory na každú obec. Nové funkcie riešiť jedným súborom / klientskym načítaním.
- Dáta: `data/` (JSON), zber cez Python skripty v `scripts/` a GitHub Actions v `.github/workflows/`. Spoločné pomôcky: `scripts/spolocne.py`.
- CSP je v `public/_headers` – nové externé zdroje treba doplniť do `connect-src` / `img-src`.
- Workflow „Kontrola webu“ (`kontrola.yml`) každé 3 hodiny overuje živé zdroje a úspešnosť zberov; pri probléme vedie issue „Kontrola webu“.
- Projektové poznámky sú v claude.ai projekte „Mestovcislach“ (nie v repozitári).

## Záväzné pravidlá
- **GDPR**: nikdy nezverejňovať osobné ani kontaktné údaje fyzických osôb. Dodávatelia bez IČO alebo fyzické osoby sa skryjú alebo sa len spočítajú. Pri poslancoch a kandidátoch len meno, strana/klub a hlasy. Texty podnetov občanov sa nezverejňujú.
- Stránka o ochrane súkromia: prevádzkovateľ je spoločnosť IT Future s. r. o. (IČO 52966593, sídlo Černyševského 10, Bratislava – Petržalka), kontakt info@mestovcislach.sk – meno majiteľa (fyzickej osoby) sa nezverejňuje.
- Vetva `diag` je verejná: diagnostické výstupy nikdy nesmú obsahovať osobné údaje (mená, adresy fyzických osôb) – len počty, typy a názvy firiem či inštitúcií.
- E-mailové adresy odberateľov nikdy nesmú byť v repozitári ani v logoch (sú len v Brevo). Kľúč `BREVO_API_KEY` je len v secrets.
- Neobchádzať captcha ani iné ochrany zdrojov.
- Keď je zdroj nespoľahlivý alebo neúplný, nepublikovať polovičné dáta – nahlásiť to.
- User-Agent pri zbere: „mestovcislach.sk (info@mestovcislach.sk)“ alebo všeobecný názov – nikdy osobný e-mail.
- Commity končia riadkom `Co-Authored-By: Claude <noreply@anthropic.com>` (agent môže doplniť odkaz na reláciu).
- **Dohody s partnermi** (`socialne/dohody.json`): čo mesto, kraj či iný profil schválil, nemení sa ani obsahom, ani termínom. Pred zmenou plánu, textov, robota alebo jeho časov spusti `python scripts/dohody.py` a povedz, ktorých dohôd sa zmena dotkne. Keď `test_dohody.py` neprejde, vráť zmenu, neprepisuj dohodu (postup v `socialne/README.md`).
- **Kvalita na sieťach** (`socialne/KVALITA.md`): každý kus, ktorý ide von, musí splniť všetky pravidlá. Pred zaradením spusti `python scripts/kvalita.py <id>` a prejdi ručnú časť zoznamu. Kontrolu nevypínaj, oprav kus. Nový druh kusu najprv doplň do kontroly.
- Každá zmena ide cez pull request (nie priamo do `main`); výnimkou sú len automatické commity dát zo zberových workflowov.

## Zlučovanie a nasadenie (stály súhlas majiteľa od 13. 12. 2026)
- **Zlučuj a nasadzuj sám, bez pýtania:**
  - opravy chýb – padajúci zber dát (skripty v `scripts/`, workflowy), chyby z denných a týždenných kontrol (Strážca dát, Kontrola webu, issue „Kontrola webu“), chyby webu nájdené pri kontrole;
  - zmeny, ktoré majiteľ už schválil ako návrh (aj veľké zmeny webu či vzhľadu, ak ich schválil).
  Postup: otestuj (dotknutý skript, `python -m py_compile`, pri zmenách webu `npm run build`), počkaj na zelené kontroly PR, zlúč (squash).
- **Na súhlas majiteľa čaká len:** mazanie dát (aj prepisovanie histórie) a všetko, čo sa týka GDPR / osobných údajov. Nové, neschválené veľké zmeny webu alebo vzhľadu najprv navrhni.
- **Po zlúčení sleduj nasadenie až do konca:** kontrola „Cloudflare Pages“ na zlučovacom commite v `main` (`gh api repos/karolgajdosik/mestovcislach/commits/<sha>/check-runs`) musí skončiť `success`; potom over na https://mestovcislach.sk, že zmena je naozaj vidieť (prípadne znovu spusti dotknutý workflow a over, že prešiel). Až potom oznám majiteľovi, že je nasadené a overené. Ak nasadenie zlyhá, oprav to a postup zopakuj.
