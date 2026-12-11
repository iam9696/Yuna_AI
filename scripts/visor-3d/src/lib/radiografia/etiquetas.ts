import type { Punto } from './geometria.js';

export const PX_POR_CARACTER_ETIQUETA = 6;
export const ANCHO_BASE_ETIQUETA = 14;
export const ALTO_ETIQUETA = 16;
export const ELEVACION_DE_ETIQUETA = 1.4;
export const ANCLADO_ARRIBA_DE_PIEZA = 0.35;

export const ZOOM_DE_LECTURA = 140;

export const LIMITE_ETIQUETAS_ZOOM = 17;

export interface Rectangulo {
  readonly x: number;
  readonly y: number;
  readonly ancho: number;
  readonly alto: number;
}

export interface EtiquetaProyectada {
  readonly clave: string;
  readonly prioridad: number;
  readonly rect: Rectangulo;
}

type Triple = readonly [number, number, number];

function normalizar(v: Triple): Triple {
  const largo = Math.hypot(v[0], v[1], v[2]);
  if (largo === 0) return [0, 1, 0];
  return [v[0] / largo, v[1] / largo, v[2] / largo];
}

function productoCruzado(a: Triple, b: Triple): Triple {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

export interface BaseDeVista {
  readonly derecha: Triple;
  readonly arriba: Triple;
}

export function baseDeVista(direccion: Triple): BaseDeVista {
  const ejeZ = normalizar(direccion);
  const ejeX = normalizar(productoCruzado([0, 1, 0], ejeZ));
  const ejeY = productoCruzado(ejeZ, ejeX);
  return { derecha: ejeX, arriba: ejeY };
}

export interface Pantalla {
  readonly width: number;
  readonly height: number;
}

export function proyectarAPantalla(
  punto: Punto,
  objetivo: Punto,
  base: BaseDeVista,
  zoom: number,
  pantalla: Pantalla,
): { x: number; y: number } {
  const dx = punto.x - objetivo.x;
  const dy = punto.y - objetivo.y;
  const dz = punto.z - objetivo.z;
  return {
    x: pantalla.width / 2 + (dx * base.derecha[0] + dy * base.derecha[1] + dz * base.derecha[2]) * zoom,
    y: pantalla.height / 2 - (dx * base.arriba[0] + dy * base.arriba[1] + dz * base.arriba[2]) * zoom,
  };
}

export function rectDeEtiqueta(ancla: { x: number; y: number }, texto: string): Rectangulo {
  const ancho = ANCHO_BASE_ETIQUETA + (texto.length + 2) * PX_POR_CARACTER_ETIQUETA;
  return { x: ancla.x - ancho / 2, y: ancla.y - ELEVACION_DE_ETIQUETA * ALTO_ETIQUETA, ancho, alto: ALTO_ETIQUETA };
}

export function rectangulosSeSolapan(a: Rectangulo, b: Rectangulo): boolean {
  return a.x < b.x + b.ancho && b.x < a.x + a.ancho && a.y < b.y + b.alto && b.y < a.y + a.alto;
}

export const PRIORIDAD_SELECCIONADA = 3;
export const PRIORIDAD_FORZADA = 2;
export const PRIORIDAD_NORMAL = 0;

export function resolverEtiquetasLegibles(etiquetas: readonly EtiquetaProyectada[]): ReadonlySet<string> {
  const ordenadas = [...etiquetas].sort((a, b) => (b.prioridad !== a.prioridad ? b.prioridad - a.prioridad : a.clave < b.clave ? -1 : a.clave > b.clave ? 1 : 0));
  const visibles = new Set<string>();
  const mantenidas: Rectangulo[] = [];
  for (const etiqueta of ordenadas) {
    if (mantenidas.some((rect) => rectangulosSeSolapan(rect, etiqueta.rect))) continue;
    visibles.add(etiqueta.clave);
    mantenidas.push(etiqueta.rect);
  }
  return visibles;
}
