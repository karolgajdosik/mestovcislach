import test from 'node:test';
import assert from 'node:assert/strict';
import { lieky } from './cisla.mjs';
import { chybaju, hlasNavyse, odtlacokObrazu, porovnaj } from './prepocet.mjs';

test('iné číslo pri rovnakom alebo chýbajúcom dátume nesedí', () => {
  assert.equal(porovnaj('Klesol pri 38. Zdroj: MZ SR, zoznam od 1. 1. 2027', 'Klesol pri 53. Zdroj: MZ SR, zoznam od 1. 1. 2027').stav, 'nesedi');
  assert.equal(porovnaj('Hlasovaní je 4 757.', 'Hlasovaní je 4 842.').stav, 'nesedi');
  assert.equal(porovnaj('Rovnaké.', 'Rovnaké.', false).stav, 'nesedi');
});
test('kus, ktorý priznáva starší dátum, smie mať staršie číslo', () => {
  assert.equal(porovnaj('730 km, k 28. 12. 2026', '729 km, k 30. 12. 2026').stav, 'starsie');
  assert.equal(porovnaj('730 km, k 28. 12. 2026', '730 km, k 30. 12. 2026').stav, 'datum');
  assert.equal(porovnaj('Text.\nHlas: umelá inteligencia.', 'Text.').stav, 'sedi');
});
test('prázdny výpočet sa nevydáva za zlé číslo', () => assert.equal(porovnaj('12 dní', 'undefined dní').stav, 'neoverene'));
test('hlas nesmie povedať číslo, ktoré v texte nie je', () => {
  assert.deepEqual(hlasNavyse([['', 'Stúpol pri 68 baleniach a klesol pri 38.']], 'pri 68 stúpol a pri 53 klesol'), ['38']);
  assert.deepEqual(hlasNavyse([['', '5 miliónov 409 tisíc, 88 tisíc, 41 centov, 239 metrov']], '5 409 407, 88 123, 0,41 €, 1 239 metrov'), []);
});
test('odtlačok obrazu sa mení s číslom, nie s dátumom ani polohou', () => {
  const o = (n, d, y) => ({ scena: ['j2-a-1'], vy: y, veta: `<b>${n}</b> balení`, zdroj: `zoznam od ${d}` });
  assert.equal(odtlacokObrazu(o(38, '1. 1. 2027', 5)), odtlacokObrazu(o(38, '1. 2. 2027', 9)));
  assert.notEqual(odtlacokObrazu(o(38, '1. 1. 2027', 5)), odtlacokObrazu(o(53, '1. 1. 2027', 5)));
});
test('úryvok s variantmi', () => assert.deepEqual(chybaju('žije v 109 obciach', [['v 110 obciach', 'v 109 obciach'], 'v 7 obciach']), ['v 7 obciach']));
test('kus o budúcom zozname sa staršími údajmi nepotvrdí', () => {
  assert.equal(porovnaj('Stúpol pri 68. Zoznam od 1. 2. 2027', 'Stúpol pri 68. Zoznam od 1. 1. 2027').stav, 'neoverene');
  assert.equal(porovnaj('Stúpol pri 90. Zoznam od 1. 2. 2027', 'Stúpol pri 68. Zoznam od 1. 1. 2027').stav, 'neoverene');
});
test('chýbajúci next.json nie je pád: platí aktuálny zoznam s vlastným dátumom, poškodený pád je', () => {
  const full = { platnostIso: '2027-01-01', groups: [{ i: [{ kod: 'A', dop: 1 }, { kod: 'B', dop: 2 }] }] };
  const cita = (next) => (f) => { if (f === 'full.json') return full; if (next) return next(); throw Object.assign(new Error('chýba'), { code: 'ENOENT' }); };
  assert.deepEqual([lieky(cita()).den, lieky(cita()).plati], ['2027-01-01', { A: 1, B: 2 }]);
  assert.deepEqual([lieky(cita(() => ({ platnostIso: '2027-02-01', prices: { A: [0, 0, 5] } }))).den], ['2027-02-01']);
  assert.throws(() => lieky(cita(() => JSON.parse('{'))));
});
