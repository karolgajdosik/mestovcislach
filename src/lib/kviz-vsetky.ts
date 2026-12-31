// Zásobníky otázok všetkých kvízov s mesačnou obmenou podľa kľúča. Používa ich scripts/kvizy.mjs (poradie a kontrola).
import { MESTA } from '../mesta';
import { kviz } from './kviz';
import { kvizMestaNavyse, kvizObceVsetko } from './kviz-obec';
import { kvizSlovensko } from './kviz-slovensko';
import { vacsieObce, kvizObce } from './obce';
import type { Otazka } from './kviz-typy';
export { idMesiaca, mesacne, NA_MESIAC, posun, PRVY, tento } from './kviz-mesiac';
export function vsetkyKvizy(): Record<string, Otazka[]> {
  return { slovensko: kvizSlovensko(),
    ...Object.fromEntries(MESTA.filter((m) => m.aktivne).map((m) => [m.slug, [...kviz(m.slug), ...kvizMestaNavyse(m.nazov).otazky]])),
    ...Object.fromEntries(vacsieObce().filter((o) => kvizObce(o).length >= 5).map((o) => [`obec-${o.kod}`, kvizObceVsetko(o)])) };
}
