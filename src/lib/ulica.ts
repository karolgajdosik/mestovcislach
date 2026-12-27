// Údaje pre „ulicu rokov“ (src/scripts/ulica.ts): každý štvrtý rok počtu obyvateľov, posledný rok je vždy najnovší.
import { historiaInfo } from './obce';

const vyber = <T>(a: T[]) => a.filter((_, i) => (a.length - 1 - i) % 4 === 0);
export const rokyUlice = (): string[] => vyber((historiaInfo()?.roky ?? []) as string[]);
/** null = obec nemá najnovší údaj alebo má len jeden rok, ulica by nič nepovedala */
export function radUlice(kod: string): (number | null)[] | null {
  const r = vyber((historiaInfo()?.obce?.[kod] ?? []) as (number | null)[]);
  return r.at(-1) && r.filter(Boolean).length > 1 ? r : null;
}
