import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import type { LayerId } from './modelo.js';
import type { Apertura } from './geometria.js';
import {
  APERTURA_MAXIMA,
  APERTURA_NULA,
  CENTRO_DE_LAMINAS,
  cruzaElPlano,
  desplazamientoDeCarril,
  guiasDeRegistroDe,
  INDICE_DE_CAPA,
  MARGEN_LEGIBLE_ENTRE_LAMINAS,
  MINIMA_SEPARACION_LEGIBLE,
  offsetDeApertura,
  puntoDeCorte,
  puntoDeFlecha,
  puntoEnLaCaja,
  puntosDeArista,
  posicionProyectada,
  yDeLamina,
  type Punto,
} from './geometria.js';

describe('la geometría del lienzo radiográfico', () => {
  test('la salida de una caja cae en su superficie según la dirección', () => {
    const punto = puntoEnLaCaja({ x: 0, y: 0, z: 0 }, { dx: 4, dy: 2, dz: 2 }, { x: 10, y: 0, z: 0 });
    assert.ok(punto.x > 2 && punto.x <= 2.2, `salió en x=${punto.x}`);
    assert.equal(punto.y, 0);
  });

  test('el carril centra una única arista y separa las paralelas', () => {
    assert.deepEqual(desplazamientoDeCarril({ x: 0, y: 0, z: 0 }, { x: 10, y: 0, z: 0 }, 0, 1), { x: 0, y: 0, z: 0 });
    const primero = desplazamientoDeCarril({ x: 0, y: 0, z: 0 }, { x: 10, y: 0, z: 0 }, 0, 2);
    const segundo = desplazamientoDeCarril({ x: 0, y: 0, z: 0 }, { x: 10, y: 0, z: 0 }, 1, 2);
    assert.equal(primero.z, -segundo.z);
    assert.ok(Math.abs(primero.z) > 0.1);
  });

  test('las aristas de retorno curvan y las lineales no', () => {
    const lineal = puntosDeArista({ x: 0, y: 0, z: 0 }, { x: 10, y: 0, z: 0 }, 'invoca');
    assert.equal(lineal.length, 2);
    const curva = puntosDeArista({ x: 0, y: 0, z: 0 }, { x: 10, y: 0, z: 0 }, 'rechaza');
    assert.ok(curva.length > 10);
    const maximo = Math.max(...curva.map((p) => p.y));
    assert.ok(maximo > 1, `la curva debía levantarse: ${maximo}`);
    const simetrica = curva.every((p) => Math.abs(p.z) < 0.001);
    assert.ok(simetrica);
  });

  test('la flecha apunta por la tangente cerca del destino', () => {
    const puntos = puntosDeArista({ x: 0, y: 0, z: 0 }, { x: 10, y: 0, z: 0 }, 'invoca');
    const { punto, tangente } = puntoDeFlecha(puntos);
    assert.ok(punto.x > 8);
    assert.ok(tangente.x > 0.99);
  });

  test('la proyección sobre láminas es continua en la separación', () => {
    const base = { x: 3, y: 11, z: -2 };
    const enCero = posicionProyectada(base, 4, 0);
    assert.equal(enCero.y, base.y);
    const casiCero = posicionProyectada(base, 4, 0.001);
    assert.ok(Math.abs(casiCero.y - base.y) < 0.1);
    const l4 = yDeLamina(4, 1);
    const l10 = yDeLamina(10, 1);
    assert.ok(l10 > l4, 'las láminas de índice mayor quedan arriba');
    const arriba = posicionProyectada(base, 10, 1);
    assert.ok(Math.abs(arriba.y - l10) < 0.001);
  });

  test('el corte detecta el cruce y devuelve el punto del plano', () => {
    const puntos = puntosDeArista({ x: 0, y: 0, z: 0 }, { x: 10, y: 0, z: 0 }, 'invoca');
    assert.ok(cruzaElPlano(puntos, 5));
    assert.ok(!cruzaElPlano(puntos, 15));
    const corte = puntoDeCorte(puntos, 5);
    assert.ok(corte);
    assert.equal(corte.x, 5);
    assert.equal(corte.y, 0);
  });

  test('la proyección unificada mantiene la pieza anclada a su lámina en toda separación', () => {
    const base = { x: 3, y: 13, z: -2 };
    for (const s of [0, 0.25, 0.5, 0.75, 1]) {
      const pieza = posicionProyectada(base, 4, s);
      const lamina = yDeLamina(4, s);
      const desvio = pieza.y - lamina;
      const esperado = (base.y - CENTRO_DE_LAMINAS) * (1 - s);
      assert.ok(Math.abs(desvio - esperado) < 1e-9, `en s=${s} la pieza no cabalga su lámina`);
    }
    const enFusion = posicionProyectada(base, 4, 0);
    assert.equal(enFusion.y, base.y);
    const enExplosion = posicionProyectada(base, 4, 1);
    assert.ok(Math.abs(enExplosion.y - yDeLamina(4, 1)) < 1e-9);
  });

  test('el layout lógico no se muta al proyectar', () => {
    const base = Object.freeze({ x: 3, y: 11, z: -2 });
    const copia = { ...base };
    posicionProyectada(base, 7, 0.6, { capaFoco: 'L05', intensidad: 0.8 } as Apertura);
    assert.deepEqual(base, copia);
  });

  test('la proyección es determinista', () => {
    const base = { x: 3, y: 11, z: -2 };
    const apertura = { capaFoco: 'L06', intensidad: 0.7 } as Apertura;
    const primera = posicionProyectada(base, 2, 0.4, apertura);
    const segunda = posicionProyectada(base, 2, 0.4, apertura);
    assert.deepEqual(primera, segunda);
    assert.deepEqual(yDeLamina(2, 0.4, apertura), yDeLamina(2, 0.4, apertura));
  });

  test('la apertura ancla la lámina enfocada y desplaza arriba y abajo', () => {
    const apertura = { capaFoco: 'L05', intensidad: 1 } as Apertura;
    assert.equal(offsetDeApertura(4, apertura), 0);
    assert.equal(offsetDeApertura(4, { capaFoco: 'L05', intensidad: 0 } as Apertura), 0);
    assert.equal(offsetDeApertura(4, APERTURA_NULA), 0);
    assert.ok(offsetDeApertura(6, apertura) > 0);
    assert.ok(offsetDeApertura(3, apertura) < 0);
    assert.ok(Math.abs(offsetDeApertura(6, apertura) - APERTURA_MAXIMA) < 1e-9);
    const intensidadRecortada = offsetDeApertura(6, { capaFoco: 'L05', intensidad: 5 } as Apertura);
    assert.ok(Math.abs(intensidadRecortada - APERTURA_MAXIMA) < 1e-9);
  });

  test('la apertura preserva el orden de las láminas en cualquier intensidad', () => {
    for (const foco of ['L01', 'L05', 'L12'] as const) {
      for (const intensidad of [0.2, 1, 3]) {
        const apertura = { capaFoco: foco, intensidad };
        const anteriores = Array.from({ length: 12 }, (_, i) => yDeLamina(i, 0.5, apertura));
        for (let i = 1; i < anteriores.length; i += 1) {
          assert.ok(anteriores[i] > anteriores[i - 1], `orden roto con foco ${foco} en índice ${i}`);
        }
      }
    }
  });

  test('la apertura en láminas extremas desplaza todo a un lado y el foco se queda', () => {
    const base = { x: 0, y: 11, z: 0 };
    const primera = { capaFoco: 'L01', intensidad: 1 } as Apertura;
    const ultima = { capaFoco: 'L12', intensidad: 1 } as Apertura;
    for (let i = 1; i < 11; i += 1) {
      assert.ok(offsetDeApertura(i, primera) > 0, `L01: la lámina ${i} debía subir`);
      assert.ok(offsetDeApertura(i, ultima) < 0, `L12: la lámina ${i} debía bajar`);
    }
    assert.equal(offsetDeApertura(0, primera), 0);
    assert.equal(offsetDeApertura(11, ultima), 0);
    const pieza = posicionProyectada(base, 0, 0.5, primera);
    assert.ok(Math.abs(pieza.y - (yDeLamina(0, 0.5) + (base.y - CENTRO_DE_LAMINAS) * 0.5)) < 1e-9);
  });

  test('cerrar la apertura devuelve exactamente la lámina sin apertura', () => {
    const apertura = { capaFoco: 'L05', intensidad: 0.8 } as Apertura;
    for (let i = 0; i < 12; i += 1) {
      assert.equal(yDeLamina(i, 0.5, { capaFoco: 'L05', intensidad: 0 } as Apertura), yDeLamina(i, 0.5, APERTURA_NULA));
    }
    const abierta = yDeLamina(8, 0.5, apertura);
    const cerrada = yDeLamina(8, 0.5, { capaFoco: 'L05', intensidad: 0 } as Apertura);
    assert.notEqual(abierta, cerrada);
  });

  test('la guía de registro abarca exactamente los extremos de las copias de su pieza', () => {
    const posicion = { x: 2, y: 9, z: -3 };
    const posiciones = new Map([['p1', posicion]]);
    const visibles = new Map([['p1', ['L04', 'L06', 'L09'] as const]]);
    const apertura = { capaFoco: 'L05', intensidad: 0.6 } as Apertura;
    const guias = guiasDeRegistroDe(posiciones, visibles, 0.5, apertura);
    assert.equal(guias.length, 1);
    const proyectadas = (['L04', 'L06', 'L09'] as const).map((capa) => posicionProyectada(posicion, INDICE_DE_CAPA[capa], 0.5, apertura));
    const ys = proyectadas.map((p: Punto) => p.y);
    assert.ok(Math.abs(guias[0].desde.y - Math.min(...ys)) < 1e-9);
    assert.ok(Math.abs(guias[0].hacia.y - Math.max(...ys)) < 1e-9);
    assert.equal(guias[0].desde.x, 2);
    assert.equal(guias[0].desde.z, -3);
    const unaCapa = guiasDeRegistroDe(posiciones, new Map([['p1', ['L04']]]), 0.5);
    assert.equal(unaCapa.length, 0);
    assert.equal(guiasDeRegistroDe(posiciones, visibles, 0).length, 0);
  });

  test('el recorte tras desplazar planos sigue cortando en el mismo x', () => {
    const base = { x: 0, y: 10, z: 0 };
    const apertura = { capaFoco: 'L05', intensidad: 1 } as Apertura;
    const desde = posicionProyectada(base, 2, 0.5, apertura);
    const hacia = posicionProyectada({ x: 10, y: 2, z: 0 }, 9, 0.5, apertura);
    const puntos = puntosDeArista(desde, hacia, 'invoca');
    assert.ok(cruzaElPlano(puntos, 5));
    const corte = puntoDeCorte(puntos, 5);
    assert.ok(corte);
    assert.equal(corte.x, 5);
    const sinApertura = puntosDeArista(posicionProyectada(base, 2, 0.5), posicionProyectada({ x: 10, y: 2, z: 0 }, 9, 0.5), 'invoca');
    assert.equal(cruzaElPlano(sinApertura, 5), cruzaElPlano(puntos, 5));
  });

  test('la separación mínima legible es alcanzable y acotada', () => {
    assert.ok(MINIMA_SEPARACION_LEGIBLE > 0 && MINIMA_SEPARACION_LEGIBLE < 1);
  });

  test('el rango de separación ampliado deja cada lámina sin solape con la vecina', async () => {
    const { RADIOGRAFIA } = await import('./index.js');
    const piezas = RADIOGRAFIA.nodos.filter((nodo) => nodo.tipo !== 'region');
    for (let indice = 0; indice < 11; indice += 1) {
      const capaBaja = ('L' + String(indice + 1).padStart(2, '0')) as LayerId;
      const capaAlta = ('L' + String(indice + 2).padStart(2, '0')) as LayerId;
      const piezasBajas = piezas.filter((pieza) => pieza.capas.includes(capaBaja));
      const piezasAltas = piezas.filter((pieza) => pieza.capas.includes(capaAlta));
      if (piezasBajas.length === 0 || piezasAltas.length === 0) continue;
      let topeDeLaBaja = -Infinity;
      let sueloDeLaAlta = Infinity;
      for (const pieza of piezasBajas) {
        const layout = RADIOGRAFIA.layout.piezas[pieza.id];
        if (layout === undefined) continue;
        topeDeLaBaja = Math.max(topeDeLaBaja, yDeLamina(indice, 1) + layout.tamano.dy / 2);
      }
      for (const pieza of piezasAltas) {
        const layout = RADIOGRAFIA.layout.piezas[pieza.id];
        if (layout === undefined) continue;
        sueloDeLaAlta = Math.min(sueloDeLaAlta, yDeLamina(indice + 1, 1) - layout.tamano.dy / 2);
      }
      const luz = sueloDeLaAlta - topeDeLaBaja;
      assert.ok(
        luz >= MARGEN_LEGIBLE_ENTRE_LAMINAS,
        `entre ${capaBaja} y ${capaAlta} la luz vertical es ${luz.toFixed(2)} y debía superar el margen legible`,
      );
    }
  });

  test('la apertura nunca reduce la luz entre láminas vecinas', () => {
    for (const foco of ['L01', 'L05', 'L12'] as const) {
      const apertura = { capaFoco: foco, intensidad: 1 };
      for (let indice = 0; indice < 11; indice += 1) {
        const sinApertura = yDeLamina(indice + 1, 1) - yDeLamina(indice, 1);
        const conApertura = yDeLamina(indice + 1, 1, apertura) - yDeLamina(indice, 1, apertura);
        assert.ok(
          conApertura + 1e-9 >= sinApertura,
          `con foco ${foco} la lámina ${indice} hacia ${indice + 1} pierde luz: ${conApertura} < ${sinApertura}`,
        );
      }
    }
  });
});
