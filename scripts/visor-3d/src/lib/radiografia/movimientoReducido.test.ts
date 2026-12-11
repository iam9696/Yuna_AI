import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import { DURACION_DE_ENCUADRE } from './encuadres.js';
import { avanceDeCamara } from './movimientoReducido.js';

describe('avanceDeCamara (reduced motion)', () => {
  test('con reduce el avance es 1: salto directo, sin animacion ni interpolacion', () => {
    assert.equal(avanceDeCamara(true, 0, 0.016), 1);
    assert.equal(avanceDeCamara(true, 0.5, 0.016), 1);
    assert.equal(avanceDeCamara(true, 0.99, 5), 1);
  });

  test('sin reduce integra el delta como avanceDeEncuadre', () => {
    assert.ok(Math.abs(avanceDeCamara(false, 0, 0.016) - 0.016 / DURACION_DE_ENCUADRE) < 1e-9);
    assert.ok(Math.abs(avanceDeCamara(false, 0.5, 0.11) - (0.5 + 0.11 / DURACION_DE_ENCUADRE)) < 1e-9);
    assert.equal(avanceDeCamara(false, 0.9, 10), 1);
  });
});
