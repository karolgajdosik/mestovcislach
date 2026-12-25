// Témy príbehov (1080 × 1920): dvojica otázka + odpoveď. Platia rovnaké pravidlá ako pre príspevky (pozri temy*.mjs).
// Cez API sa nedá pridať klikateľný odkaz ani anketa, preto je odpoveď vždy na druhom obrázku.
const cis = (v) => v.toLocaleString('sk-SK').replace(/\s/g, '\u00a0');
const kviz = (nadpis, moznosti, spravna, otazka, odpoved, zdroj) => ({
  spravna: moznosti[spravna],
  snimky: [
    { typ: 'pOtazka', nadpis, moznosti, zdroj, ...otazka },
    { typ: 'pOdpoved', pismeno: 'ABC'[spravna], zdroj, ...odpoved },
  ],
});

export const PRIBEHY = {
  mesto: {
    'najviac-obci': (D) => {
      const n = {}; for (const o of D.obce) n[o.kraj] = (n[o.kraj] ?? 0) + 1;
      const [prvy] = Object.entries(n).sort((a, b) => b[1] - a[1]), podiel = Math.round((100 * prvy[1]) / D.obce.length);
      return {
        ...kviz('V ktorom kraji je najviac obcí?', ['Nitriansky', 'Prešovský', 'Banskobystrický'], 1, { pozadie: 'a' },
          { pozadie: 'b', farba: 'kraj', cislo: 'Prešovský', velkost: 168, top: 500, textTop: 705, text: `Leží v ňom ${podiel} % všetkých slovenských obcí. V\u00a0ktorom kraji je tá tvoja?` }, `Zdroj: ŠÚ SR, ${D.rokObyv}`),
        kontrola: prvy[0] === 'Prešovský kraj',
      };
    },
    'male-obce': (D) => {
      const male = D.obce.filter((o) => o.obyv < 1000), sucet = (t) => t.reduce((s, o) => s + o.obyv, 0);
      const podiel = Math.round((100 * male.length) / D.obce.length), ludia = Math.round((100 * sucet(male)) / sucet(D.obce));
      return {
        ...kviz('Koľko slovenských obcí má menej ako 1\u00a0000 ľudí?', ['24 %', '44 %', `${podiel} %`], 2, { pozadie: 'c0' },
          { pozadie: 'c0', cislo: `${podiel} %`, velkost: 340, top: 520, textTop: 960, text: `Žije v nich však len ${ludia} % obyvateľov Slovenska. Koľko ľudí má tvoja obec?` }, `Zdroj: ŠÚ SR, 31. 12. ${D.rokObyv}`),
        kontrola: podiel > 50,
      };
    },
  },
  doplatky: {
    'kolko-lekarni': (D) => kviz('Koľko lekární a ich pobočiek je na Slovensku?', ['Asi 700', `Asi ${cis(1400)}`, `Asi ${cis(Math.round(D.lekarni / 100) * 100)}`], 2, { pozadie: 'c0' },
      { pozadie: 'c0', cislo: cis(D.lekarni), velkost: 300, top: 530, textTop: 930, text: 'Najbližšiu k tebe nájdeš na mape na našom webe.' }, `Zdroj: e-VÚC, ${D.lekarneDen}`),
    'vratenie-doplatkov': () => kviz('Do koľkých dní ti poisťovňa vráti doplatky nad limit?', ['Do 90 dní', 'Do 180 dní', 'Do 1 roka'], 0, { pozadie: 'a' },
      { pozadie: 'c1', cislo: '90 dní', velkost: 260, top: 540, textTop: 920, text: 'Počítajú sa od konca štvrťroka a\u00a0o\u00a0vrátenie netreba žiadať. Limit majú deti do 6 rokov, ľudia s ŤZP a\u00a0dôchodcovia.' }, 'Zdroj: zákon č. 577/2004, § 87a'),
  },
  fakticka: {
    'zmena-ustavy': () => kviz('Koľko poslancov musí súhlasiť so zmenou ústavy?', ['76 zo 150', '90 zo 150', '100 zo 150'], 1, { pozadie: 'a' },
      { pozadie: 'c1', cislo: '90', velkost: 460, top: 500, textTop: 1010, text: 'Sú to tri pätiny všetkých poslancov. Na bežný zákon stačí väčšina prítomných.' }, 'Zdroj: Ústava SR, čl. 84'),
    'pocet-hlasovani': (D) => ({
      ...kviz('Koľkokrát hlasoval parlament od októbra 2023?', [cis(D.hlasovani), cis(7320), cis(10940)], 0, { pozadie: 'c0' },
        { pozadie: 'c0', cislo: cis(D.hlasovani), velkost: 300, top: 530, textTop: 930, text: 'Ako sa skončilo ktorékoľvek z nich, nájdete na našom webe.' }, `Zdroj: nrsr.sk, stav ${D.stav}`),
      kontrola: D.hlasovani > 3000 && D.hlasovani < 7000,
    }),
  },
};
