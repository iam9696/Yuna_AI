import type { Punto } from './geometria.js';
import { ZOOM_DE_LECTURA } from './etiquetas.js';

export interface CajaDeEncuadre {
  readonly centro: Punto;
  readonly tamano: Punto;
}

export interface Pantalla {
  readonly width: number;
  readonly height: number;
}

export interface PoseDeCamaraPura {
  readonly posicion: readonly [number, number, number];
  readonly objetivo: readonly [number, number, number];
  readonly zoom: number;
}

export type VistaDeCamara = 'iso' | 'aerea' | 'frente' | 'lateral';

export type DireccionDeVista = readonly [number, number, number];

export const DIRECCION_POR_VISTA: Readonly<Record<VistaDeCamara, DireccionDeVista>> = {
  iso: [0.72, 0.55, 0.72],
  aerea: [0.02, 1, 0.1],
  frente: [0.02, 0.12, 1],
  lateral: [1, 0.12, 0.02],
};

const MARGEN_DE_ENCUADRE = 2.4;
export const MARGEN_DE_APROXIMACION = 1.5;
const ALCANCE_DE_CAMARA = 2.2;
const RETROCESO_MINIMO = 30;
const ZOOM_MINIMO = 3;
const ZOOM_MAXIMO = ZOOM_DE_LECTURA;

export const DURACION_DE_ENCUADRE = 0.55;

export function avanceDeEncuadre(t: number, delta: number, duracion: number = DURACION_DE_ENCUADRE): number {
  return Math.min(1, t + delta / duracion);
}

function normalizar(direccion: DireccionDeVista): DireccionDeVista {
  const largo = Math.hypot(direccion[0], direccion[1], direccion[2]);
  if (largo === 0) return [0, 1, 0];
  return [direccion[0] / largo, direccion[1] / largo, direccion[2] / largo];
}

function extremosPorVista(caja: CajaDeEncuadre, vista: VistaDeCamara): { readonly ancho: number; readonly alto: number } {
  const dx = Math.max(caja.tamano.x, 6);
  const dy = Math.max(caja.tamano.y, 6);
  const dz = Math.max(caja.tamano.z, 6);
  switch (vista) {
    case 'aerea':
      return { ancho: dx, alto: dz };
    case 'lateral':
      return { ancho: dz, alto: dy };
    default:
      return { ancho: dx, alto: dy };
  }
}

export function poseDeEncuadre(caja: CajaDeEncuadre, pantalla: Pantalla, vista: VistaDeCamara = 'iso', margen: number = MARGEN_DE_ENCUADRE): PoseDeCamaraPura {
  const dx = Math.max(caja.tamano.x, 6);
  const dy = Math.max(caja.tamano.y, 6);
  const dz = Math.max(caja.tamano.z, 6);
  const direccion = normalizar(DIRECCION_POR_VISTA[vista]);
  const { ancho, alto } = extremosPorVista(caja, vista);
  const distancia = Math.max(dx, dy, dz) * ALCANCE_DE_CAMARA + RETROCESO_MINIMO;
  const zoom = Math.min(
    Math.max(Math.min(pantalla.width / (ancho * margen), pantalla.height / (alto * margen)), ZOOM_MINIMO),
    ZOOM_MAXIMO,
  );
  return {
    posicion: [
      caja.centro.x + direccion[0] * distancia,
      caja.centro.y + direccion[1] * distancia,
      caja.centro.z + direccion[2] * distancia,
    ],
    objetivo: [caja.centro.x, caja.centro.y, caja.centro.z],
    zoom,
  };
}

export const POSE_FIJA_POR_VISTA: Readonly<Record<'planta' | 'alzado' | 'lateral' | 'iso', PoseDeCamaraPura>> = {
  planta: { posicion: [0.001, 130, 0.5], objetivo: [0, 6, 0], zoom: 7.5 },
  alzado: { posicion: [0, 10, 125], objetivo: [0, 8, 0], zoom: 8 },
  lateral: { posicion: [125, 8, 0.5], objetivo: [0, 8, 0], zoom: 8 },
  iso: { posicion: [62, 48, 62], objetivo: [0, 6, 0], zoom: 10 },
};
