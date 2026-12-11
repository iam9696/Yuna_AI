import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import { atajoBloqueado, type ObjetivoDeAtajo } from './atajos.js';

function nodo(parcial: Partial<ObjetivoDeAtajo> & { etiqueta: string }, padre?: ObjetivoDeAtajo | null): ObjetivoDeAtajo {
  return {
    rol: null,
    editable: false,
    padre: padre ?? null,
    ...parcial,
  };
}

describe('atajoBloqueado', () => {
  test('el propio boton nativo bloquea', () => {
    assert.equal(atajoBloqueado(nodo({ etiqueta: 'BUTTON' })), true);
  });

  test('un descendiente de boton bloquea, no solo el tagName del target', () => {
    const boton = nodo({ etiqueta: 'BUTTON' });
    const span = nodo({ etiqueta: 'SPAN' }, boton);
    const icono = nodo({ etiqueta: 'SVG' }, span);
    assert.equal(atajoBloqueado(span), true);
    assert.equal(atajoBloqueado(icono), true);
  });

  test('input, select y textarea bloquean a si mismos y a sus descendientes', () => {
    assert.equal(atajoBloqueado(nodo({ etiqueta: 'INPUT' })), true);
    assert.equal(atajoBloqueado(nodo({ etiqueta: 'SELECT' })), true);
    assert.equal(atajoBloqueado(nodo({ etiqueta: 'TEXTAREA' })), true);
    const opcion = nodo({ etiqueta: 'OPTION' }, nodo({ etiqueta: 'SELECT' }));
    assert.equal(atajoBloqueado(opcion), true);
  });

  test('role="button" bloquea aunque el tagName sea un div (filas del inspector)', () => {
    const fila = nodo({ etiqueta: 'DIV', rol: 'button' });
    assert.equal(atajoBloqueado(fila), true);
    const hijo = nodo({ etiqueta: 'SPAN' }, fila);
    assert.equal(atajoBloqueado(hijo), true);
  });

  test('contenteditable bloquea por herencia', () => {
    const editable = nodo({ etiqueta: 'DIV', editable: true });
    assert.equal(atajoBloqueado(editable), true);
    const texto = nodo({ etiqueta: 'SPAN' }, editable);
    assert.equal(atajoBloqueado(texto), true);
  });

  test('un div plano, el body y el html no bloquean', () => {
    assert.equal(atajoBloqueado(nodo({ etiqueta: 'DIV' })), false);
    assert.equal(atajoBloqueado(nodo({ etiqueta: 'SPAN' }, nodo({ etiqueta: 'MAIN' }, nodo({ etiqueta: 'BODY' })))), false);
  });

  test('otros roles (presentation, slider) no bloquean por si solos', () => {
    assert.equal(atajoBloqueado(nodo({ etiqueta: 'DIV', rol: 'presentation' })), false);
  });

  test('objetivo nulo no bloquea', () => {
    assert.equal(atajoBloqueado(null), false);
  });
});
