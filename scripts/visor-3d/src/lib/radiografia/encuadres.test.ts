import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import { RADIOGRAFIA } from './index.js';
import { INDICE_DE_CAPA, posicionProyectada } from './geometria.js';
import type { LayerId } from './modelo.js';
import { MARGEN_DE_APROXIMACION, avanceDeEncuadre, poseDeEncuadre, type CajaDeEncuadre, type Pantalla } from './encuadres.js';
import { ZOOM_DE_LECTURA } from './etiquetas.js';

const PANTALLA: Pantalla = { width: 1440, height: 900 };

function cajaDeLaCapa(capa: LayerId): CajaDeEncuadre {
  const indice = INDICE_DE_CAPA[capa];
  const piezas = RADIOGRAFIA.nodos.filter((nodo) => nodo.tipo !== 'region' && nodo.capas.includes(capa));
  const xs: number[] = [];
  const ys: number[] = [];
  const zs: number[] = [];
  for (const pieza of piezas) {
    const layout = RADIOGRAFIA.layout.piezas[pieza.id];
    if (layout === undefined) continue;
    const proyectada = posicionProyectada(layout.posicion, indice, 1);
    xs.push(proyectada.x - layout.tamano.dx / 2, proyectada.x + layout.tamano.dx / 2);
    ys.push(proyectada.y - layout.tamano.dy / 2, proyectada.y + layout.tamano.dy / 2);
    zs.push(proyectada.z - layout.tamano.dz / 2, proyectada.z + layout.tamano.dz / 2);
  }
  return {
    centro: { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2, z: (Math.min(...zs) + Math.max(...zs)) / 2 },
    tamano: { x: Math.max(...xs) - Math.min(...xs), y: Math.max(...ys) - Math.min(...ys), z: Math.max(...zs) - Math.min(...zs) },
  };
}

describe('las poses de cámara sobre la lámina enfocada', () => {
  test('la pose aérea mira la lámina desde arriba y la encuadra de frente', () => {
    const caja = cajaDeLaCapa('L05');
    const pose = poseDeEncuadre(caja, PANTALLA, 'aerea');
    assert.ok(pose.posicion[1] > caja.centro.y + caja.tamano.y / 2 + 10, 'la cámara debía quedar por encima de la lámina');
    assert.ok(Math.abs(pose.posicion[0] - caja.centro.x) < 6, 'el desvío lateral debía ser mínimo');
    assert.ok(Math.abs(pose.posicion[2] - caja.centro.z) < caja.tamano.z / 2 + 12, 'la cámara debía quedar casi cenital');
    assert.deepEqual(pose.objetivo, [caja.centro.x, caja.centro.y, caja.centro.z]);
    assert.ok(pose.zoom >= 3 && pose.zoom <= 60);
    assert.ok(caja.tamano.x * 2.4 <= PANTALLA.width / pose.zoom + 1e-9, 'el ancho de la lámina debía caber en pantalla');
    assert.ok(caja.tamano.z * 2.4 <= PANTALLA.height / pose.zoom + 1e-9, 'el fondo de la lámina debía caber en pantalla');
  });

  test('la pose de frente mira la lámina desde el frente y la encuadra', () => {
    const caja = cajaDeLaCapa('L06');
    const pose = poseDeEncuadre(caja, PANTALLA, 'frente');
    assert.ok(pose.posicion[2] > caja.centro.z + caja.tamano.z / 2 + 10, 'la cámara debía quedar delante de la lámina');
    assert.ok(Math.abs(pose.posicion[0] - caja.centro.x) < 6, 'el desvío lateral debía ser mínimo');
    assert.ok(pose.posicion[1] > caja.centro.y, 'la cámara debía mirar ligeramente desde arriba');
    assert.deepEqual(pose.objetivo, [caja.centro.x, caja.centro.y, caja.centro.z]);
    assert.ok(caja.tamano.x * 2.4 <= PANTALLA.width / pose.zoom + 1e-9, 'el ancho de la lámina debía caber en pantalla');
    assert.ok(caja.tamano.y * 2.4 <= PANTALLA.height / pose.zoom + 1e-9, 'el alto de la lámina debía caber en pantalla');
  });

  test('la pose lateral mira la lámina desde el costado y la encuadra', () => {
    const caja = cajaDeLaCapa('L09');
    const pose = poseDeEncuadre(caja, PANTALLA, 'lateral');
    assert.ok(pose.posicion[0] > caja.centro.x + caja.tamano.x / 2 + 10, 'la cámara debía quedar al costado de la lámina');
    assert.ok(Math.abs(pose.posicion[2] - caja.centro.z) < 6, 'el desvío de fondo debía ser mínimo');
    assert.ok(pose.posicion[1] > caja.centro.y, 'la cámara debía mirar ligeramente desde arriba');
    assert.deepEqual(pose.objetivo, [caja.centro.x, caja.centro.y, caja.centro.z]);
    assert.ok(caja.tamano.z * 2.4 <= PANTALLA.width / pose.zoom + 1e-9, 'el fondo de la lámina debía caber en pantalla');
    assert.ok(caja.tamano.y * 2.4 <= PANTALLA.height / pose.zoom + 1e-9, 'el alto de la lámina debía caber en pantalla');
  });

  test('la pose isométrica por defecto conserva la fórmula histórica de encuadre', () => {
    const caja: CajaDeEncuadre = { centro: { x: 0, y: 7, z: 0 }, tamano: { x: 40, y: 6, z: 30 } };
    const pose = poseDeEncuadre(caja, PANTALLA);
    const distancia = Math.max(40, 6, 30) * 2.2 + 30;
    const direccion = [0.72, 0.55, 0.72].map((v) => v / Math.hypot(0.72, 0.55, 0.72));
    assert.ok(Math.abs(pose.posicion[0] - direccion[0] * distancia) < 1e-9);
    assert.ok(Math.abs(pose.posicion[1] - (7 + direccion[1] * distancia)) < 1e-9);
    assert.ok(Math.abs(pose.posicion[2] - direccion[2] * distancia) < 1e-9);
    const zoomEsperado = Math.min(Math.max(Math.min(PANTALLA.width / (40 * 2.4), PANTALLA.height / (6 * 2.4)), 3), 60);
    assert.equal(pose.zoom, zoomEsperado);
    assert.deepEqual(pose.objetivo, [0, 7, 0]);
  });
});

describe('el acercamiento a la pieza y la distancia de lectura', () => {
  const cajaPequena: CajaDeEncuadre = { centro: { x: 24, y: 40, z: -2 }, tamano: { x: 8, y: 6, z: 8 } };

  test('el margen de aproximación encuadra más cerca que el margen histórico y la caja cabe entera', () => {
    const poseCerca = poseDeEncuadre(cajaPequena, PANTALLA, 'iso', MARGEN_DE_APROXIMACION);
    const poseSeleccion = poseDeEncuadre(cajaPequena, PANTALLA, 'iso');
    assert.ok(poseCerca.zoom > poseSeleccion.zoom, 'acercarse debía quedar más cerca que encuadrar la selección');
    assert.ok(MARGEN_DE_APROXIMACION < 2.4, 'el margen de acercamiento debía ser menor que el histórico');
    assert.ok(cajaPequena.tamano.x * MARGEN_DE_APROXIMACION <= PANTALLA.width / poseCerca.zoom + 1e-9, 'la caja debía caber en pantalla');
    assert.ok(cajaPequena.tamano.y * MARGEN_DE_APROXIMACION <= PANTALLA.height / poseCerca.zoom + 1e-9, 'la caja debía caber en alto');
    assert.deepEqual(poseCerca.objetivo, [24, 40, -2], 'el objetivo del acercamiento es el centro de la caja');
  });

  test('encuadrar una caja diminuta se topa en la distancia de lectura, no en 60', () => {
    const cajaDiminuta: CajaDeEncuadre = { centro: { x: 0, y: 0, z: 0 }, tamano: { x: 3.2, y: 1.6, z: 2.4 } };
    const pose = poseDeEncuadre(cajaDiminuta, PANTALLA, 'iso', MARGEN_DE_APROXIMACION);
    assert.ok(pose.zoom > 60, 'una caja pequeña encuadrada de cerca ya no se topa en 60');
    assert.ok(pose.zoom <= ZOOM_DE_LECTURA, 'ninguna pose de encuadre supera la distancia de lectura');
    assert.ok(ZOOM_DE_LECTURA >= 100, 'la distancia de lectura debía permitir leer pieza a pieza');
  });

  test('la animación de encuadre avanza y termina: la cámara no queda clavada a mitad de camino', () => {
    let t = 0;
    for (let paso = 0; paso < 6; paso += 1) t = avanceDeEncuadre(t, 0.1);
    assert.ok(t >= 1, 'seis pasos de 100ms debían completar los 0.55s de animación');
    assert.equal(avanceDeEncuadre(0, 0), 0);
    assert.equal(avanceDeEncuadre(1, 1), 1, 'completada, no se pasa de 1');
  });
});
