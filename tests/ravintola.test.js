import { expect, test } from 'vitest';
import ravintola from '../ravintola/ravintola.js';

test('Palautuuko pääruoan ja juoman summa oikein', () => {
  const ruoat = [
    { ruoka: 'Kalakeitto', hinta: 8 },
    { ruoka: 'Mehu', hinta: 2 },
  ];

  const summa = ravintola.laskeLasku(ruoat);

  expect(summa).toBe(10);
});

test('Palautuuko satunnainen alkuruoka alkuruoat taulusta', () => {
  const alkuruoat = ravintola.alkuruoat;
  const arvottuAlkuruoka = ravintola.palautaTaulukonSatunnainenArvo(alkuruoat);

  expect(alkuruoat).toContain(arvottuAlkuruoka);
});

test('Palautuuko SyoRavintolassa tilaukset taulukkona', () => {
  const tilaukset = ravintola.syoRavintolassa(1);

  expect(Array.isArray(tilaukset)).toBe(true);
});

