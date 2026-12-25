// Texty krátkych videí, obraz je v reels.js. Platia rovnaké pravidlá ako pre príspevky (pozri temy*.mjs). Bez adries webov, Facebook odkazy obmedzuje.
const cis = (v, d = 0) => v.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d });

export const REELS = {
  'mesto/obce-od-1993': (D) => {
    const n = D.roky.length - 1, x = D.historia.filter((o) => o.r[0] && o.r[n]), hore = x.filter((o) => o.r[n] > o.r[0]).length, dole = x.filter((o) => o.r[n] < o.r[0]).length;
    return {
      kontrola: D.roky[0] === '1993' && x.length > 2800,
      text: `Slovensko od roku 1993 za 13 sekúnd. Modrou svietia obce, kde ľudí pribudlo, červenou tie, kde ubudlo.\n\nPribudlo ich v ${cis(hore)} obciach, ubudlo v ${cis(dole)}. Ako je na tom tvoja?\n\nZdroj: Štatistický úrad SR, stav k 31. 12., 1993 – ${D.roky[n]}. Obce, ktoré vznikli neskôr, v porovnaní nie sú.`,
      tagy: '#slovensko #mestovcislach #mapa #obec',
    };
  },
  'doplatky/cesta-do-lekarne': (D) => {
    const nad = D.obce.filter((o) => o.km > 5).length;
    return {
      text: `Ako ďaleko je to z tvojej obce do lekárne?\n\nNa mape sa postupne rozsvecujú obce, ktoré ju majú najbližšie. ${cis(nad)} obcí má najbližšiu lekáreň ďalej ako 5 km vzdušnou čiarou, po ceste je to ešte viac.\n\nZdroj: registre zdravotníckych zariadení krajov (e-VÚC) k ${D.lekarneDen}, vlastný výpočet od stredu obce`,
      tagy: '#slovensko #doplatkyliekov #zdravie #lekaren',
    };
  },
  'fakticka/kolko-hlasov-treba': () => ({
    text: 'Koľko hlasov treba v Národnej rade?\n\n• Bežný zákon: väčšina prítomných. Poslancov musí byť prítomných aspoň 76, stačí teda najmenej 39 hlasov.\n• Zákon, ktorý vrátil prezident: aspoň 76 hlasov.\n• Zmena ústavy: aspoň 90 hlasov.\n\nZdroj: Ústava SR, čl. 84',
    tagy: '#slovensko #parlament #narodnarada #ustava',
  }),
};
