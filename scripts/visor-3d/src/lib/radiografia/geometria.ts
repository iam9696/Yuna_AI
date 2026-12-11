import type { LayerId, PosicionLogica, TamanoLogico, TipoDeRelacion } from './modelo.js';

export interface Punto {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export const INDICE_DE_CAPA: Readonly<Record<string, number>> = {
  L01: 0,
  L02: 1,
  L03: 2,
  L04: 3,
  L05: 4,
  L06: 5,
  L07: 6,
  L08: 7,
  L09: 8,
  L10: 9,
  L11: 10,
  L12: 11,
};

export const CENTRO_DE_LAMINAS = 7;
export const SEPARACION_MAXIMA = 6.5;
export const APERTURA_MAXIMA = 6.5;
export const MINIMA_SEPARACION_LEGIBLE = 0.35;
export const MARGEN_LEGIBLE_ENTRE_LAMINAS = 2;

export interface Apertura {
  readonly capaFoco: LayerId | null;
  readonly intensidad: number;
}

export const APERTURA_NULA: Apertura = { capaFoco: null, intensidad: 0 };

function acotar(valor: number, minimo: number, maximo: number): number {
  return Math.min(maximo, Math.max(minimo, valor));
}

export function offsetDeApertura(indiceDeCapa: number, apertura: Apertura): number {
  if (apertura.capaFoco === null) return 0;
  const indiceFoco = INDICE_DE_CAPA[apertura.capaFoco];
  if (indiceFoco === undefined || indiceFoco === indiceDeCapa) return 0;
  const diferencia = indiceDeCapa - indiceFoco;
  return Math.sign(diferencia) * acotar(apertura.intensidad, 0, 1) * APERTURA_MAXIMA;
}

export function yDeLamina(indiceDeCapa: number, separacion: number, apertura: Apertura = APERTURA_NULA): number {
  return CENTRO_DE_LAMINAS + (indiceDeCapa - 5.5) * separacion * SEPARACION_MAXIMA + offsetDeApertura(indiceDeCapa, apertura);
}

export function posicionProyectada(base: PosicionLogica, indiceDeCapa: number, separacion: number, apertura: Apertura = APERTURA_NULA): Punto {
  const y = yDeLamina(indiceDeCapa, separacion, apertura) + (base.y - CENTRO_DE_LAMINAS) * (1 - separacion);
  return { x: base.x, y, z: base.z };
}

export function guiasDeRegistroDe(
  posiciones: ReadonlyMap<string, PosicionLogica>,
  capasVisiblesPorPieza: ReadonlyMap<string, readonly LayerId[]>,
  separacion: number,
  apertura: Apertura = APERTURA_NULA,
): { readonly id: string; readonly desde: Punto; readonly hacia: Punto }[] {
  const guias: { id: string; desde: Punto; hacia: Punto }[] = [];
  if (separacion <= 0) return guias;
  for (const [id, posicion] of posiciones) {
    const visibles = capasVisiblesPorPieza.get(id) ?? [];
    if (visibles.length < 2) continue;
    const proyectadas = visibles.map((capa) => posicionProyectada(posicion, INDICE_DE_CAPA[capa], separacion, apertura));
    const ys = proyectadas.map((punto) => punto.y);
    guias.push({
      id,
      desde: { x: posicion.x, y: Math.min(...ys), z: posicion.z },
      hacia: { x: posicion.x, y: Math.max(...ys), z: posicion.z },
    });
  }
  return guias;
}

export function puntoEnLaCaja(centro: Punto, mitad: TamanoLogico, hacia: Punto): Punto {
  const dx = hacia.x - centro.x;
  const dy = hacia.y - centro.y;
  const dz = hacia.z - centro.z;
  if (dx === 0 && dy === 0 && dz === 0) return { x: centro.x, y: centro.y, z: centro.z };
  const tx = dx === 0 ? Infinity : mitad.dx / 2 / Math.abs(dx);
  const ty = dy === 0 ? Infinity : mitad.dy / 2 / Math.abs(dy);
  const tz = dz === 0 ? Infinity : mitad.dz / 2 / Math.abs(dz);
  const t = Math.min(tx, ty, tz) * 1.04;
  return { x: centro.x + dx * t, y: centro.y + dy * t, z: centro.z + dz * t };
}

export function desplazamientoDeCarril(desde: Punto, hacia: Punto, indice: number, total: number): Punto {
  if (total <= 1) return { x: 0, y: 0, z: 0 };
  const dx = hacia.x - desde.x;
  const dz = hacia.z - desde.z;
  const largo = Math.hypot(dx, dz);
  if (largo < 0.001) return { x: 0, y: 0, z: 0 };
  const perpendiculares = { x: -dz / largo, z: dx / largo };
  const offset = (indice - (total - 1) / 2) * 0.5;
  return { x: perpendiculares.x * offset, y: 0, z: perpendiculares.z * offset };
}

const TIPOS_CON_CURVA: ReadonlySet<string> = new Set(['rechaza', 'remedia', 'decide', 'espera']);

export function puntosDeArista(desde: Punto, hacia: Punto, tipo: TipoDeRelacion, muestras = 28): Punto[] {
  if (!TIPOS_CON_CURVA.has(tipo)) {
    return [desde, hacia];
  }
  const distancia = Math.hypot(hacia.x - desde.x, hacia.y - desde.y, hacia.z - desde.z);
  const levantamiento = Math.min(2 + distancia * 0.14, 7);
  const control = { x: (desde.x + hacia.x) / 2, y: (desde.y + hacia.y) / 2 + levantamiento, z: (desde.z + hacia.z) / 2 };
  const puntos: Punto[] = [];
  for (let i = 0; i <= muestras; i += 1) {
    const t = i / muestras;
    const u = 1 - t;
    puntos.push({
      x: u * u * desde.x + 2 * u * t * control.x + t * t * hacia.x,
      y: u * u * desde.y + 2 * u * t * control.y + t * t * hacia.y,
      z: u * u * desde.z + 2 * u * t * control.z + t * t * hacia.z,
    });
  }
  return puntos;
}

export function puntoDeFlecha(puntos: readonly Punto[], fraccion = 0.86): { punto: Punto; tangente: Punto } {
  if (puntos.length < 2) return { punto: puntos[0] ?? { x: 0, y: 0, z: 0 }, tangente: { x: 1, y: 0, z: 0 } };
  const total = puntos.length - 1;
  const posicion = fraccion * total;
  const i0 = Math.min(Math.floor(posicion), total - 1);
  const i1 = i0 + 1;
  const resto = posicion - i0;
  const punto = {
    x: puntos[i0].x + (puntos[i1].x - puntos[i0].x) * resto,
    y: puntos[i0].y + (puntos[i1].y - puntos[i0].y) * resto,
    z: puntos[i0].z + (puntos[i1].z - puntos[i0].z) * resto,
  };
  const dx = puntos[i1].x - puntos[i0].x;
  const dy = puntos[i1].y - puntos[i0].y;
  const dz = puntos[i1].z - puntos[i0].z;
  const largo = Math.hypot(dx, dy, dz) || 1;
  return { punto, tangente: { x: dx / largo, y: dy / largo, z: dz / largo } };
}

export function cruzaElPlano(puntos: readonly Punto[], x: number): boolean {
  let anterior: boolean | null = null;
  for (const punto of puntos) {
    const lado = punto.x <= x;
    if (anterior !== null && anterior !== lado) return true;
    anterior = lado;
  }
  return false;
}

export function puntoDeCorte(puntos: readonly Punto[], x: number): Punto | null {
  for (let i = 1; i < puntos.length; i += 1) {
    const a = puntos[i - 1];
    const b = puntos[i];
    if ((a.x - x) * (b.x - x) <= 0 && a.x !== b.x) {
      const t = (x - a.x) / (b.x - a.x);
      return { x, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t };
    }
  }
  return null;
}
