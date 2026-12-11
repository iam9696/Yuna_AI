import type { TipoDeRelacion } from './modelo.js';
import type { Punto } from './geometria.js';

export const DURACION_MINIMA_SEG = 1.1;
export const DURACION_MAXIMA_SEG = 2.6;
export const SEGUNDOS_POR_UNIDAD = 0.05;
export const LECTURA_BASE_SEG = 0.5;
export const DURACION_PASO_INVISIBLE = 1.6;
export const MAX_AVANCE_SEG = 0.5;
export const PASOS_CUANTIZADOS = 4;

export function acotarDelta(deltaSeg: number, velocidad: number): number {
  if (!Number.isFinite(deltaSeg) || deltaSeg <= 0) return 0;
  if (!Number.isFinite(velocidad) || velocidad <= 0) return 0;
  return Math.min(deltaSeg, MAX_AVANCE_SEG / velocidad);
}

export function duracionDePaso(longitudDeArco: number | null): number {
  if (longitudDeArco === null) return DURACION_PASO_INVISIBLE;
  const bruta = DURACION_MINIMA_SEG + SEGUNDOS_POR_UNIDAD * longitudDeArco;
  return Math.min(DURACION_MAXIMA_SEG, Math.max(DURACION_MINIMA_SEG, bruta));
}

export interface Trayectoria {
  readonly puntos: readonly Punto[];
  readonly longitudes: readonly number[];
  readonly total: number;
}

function distancia(a: Punto, b: Punto): number {
  return Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
}

export function normalizarTrayectoria(puntos: readonly Punto[]): Trayectoria | null {
  if (puntos.length < 2) return null;
  const longitudes: number[] = [0];
  let total = 0;
  for (let i = 1; i < puntos.length; i += 1) {
    total += distancia(puntos[i - 1], puntos[i]);
    longitudes.push(total);
  }
  if (total <= 0) return null;
  return { puntos, longitudes, total };
}

export interface PuntoEnCurva {
  readonly punto: Punto;
  readonly tangente: Punto;
  readonly indice: number;
}

export interface LugarEnCurva {
  x: number;
  y: number;
  z: number;
}

export function puntoEnTrayectoriaEn(
  trayectoria: Trayectoria,
  fraccion: number,
  punto: LugarEnCurva,
  tangente?: LugarEnCurva,
): number {
  const f = Math.min(1, Math.max(0, fraccion));
  const objetivo = f * trayectoria.total;
  const n = trayectoria.puntos.length;
  let i = 1;
  while (i < n - 1 && trayectoria.longitudes[i] < objetivo) i += 1;
  const inicio = trayectoria.puntos[i - 1];
  const fin = trayectoria.puntos[i];
  const largoSegmento = trayectoria.longitudes[i] - trayectoria.longitudes[i - 1];
  const resto = largoSegmento <= 0 ? 0 : (objetivo - trayectoria.longitudes[i - 1]) / largoSegmento;
  const dx = fin.x - inicio.x;
  const dy = fin.y - inicio.y;
  const dz = fin.z - inicio.z;
  punto.x = inicio.x + dx * resto;
  punto.y = inicio.y + dy * resto;
  punto.z = inicio.z + dz * resto;
  if (tangente !== undefined) {
    const largo = Math.hypot(dx, dy, dz) || 1;
    tangente.x = dx / largo;
    tangente.y = dy / largo;
    tangente.z = dz / largo;
  }
  return i;
}

export function puntoEnTrayectoria(trayectoria: Trayectoria, fraccion: number): PuntoEnCurva {
  const punto: Punto = { x: 0, y: 0, z: 0 };
  const tangente: Punto = { x: 0, y: 0, z: 0 };
  const indice = puntoEnTrayectoriaEn(trayectoria, fraccion, punto, tangente);
  return { punto, tangente, indice };
}

export function puntoDeNucleoEn(
  tipo: TipoDeRelacion,
  trayectoria: Trayectoria,
  fraccion: number,
  punto: LugarEnCurva,
  tangente?: LugarEnCurva,
): number {
  if (tipo === 'espera') {
    const indice = puntoEnTrayectoriaEn(trayectoria, 0, punto, tangente);
    const origen = trayectoria.puntos[0];
    punto.x = origen.x;
    punto.y = origen.y;
    punto.z = origen.z;
    return indice;
  }
  return puntoEnTrayectoriaEn(trayectoria, fraccion, punto, tangente);
}

export function fraccionDeEncendido(tipo: TipoDeRelacion, fraccion: number): number {
  if (tipo === 'espera') return 0;
  return Math.min(1, Math.max(0, fraccion));
}

export function disparaLlegada(tipo: TipoDeRelacion): boolean {
  return tipo !== 'espera';
}

export function fraccionCuantizada(fraccion: number): number {
  const f = Math.min(1, Math.max(0, fraccion));
  return Math.floor(f * PASOS_CUANTIZADOS) / PASOS_CUANTIZADOS;
}

export interface EstadoDeMotor {
  readonly paso: number;
  readonly fraccion: number;
  readonly lecturaRestante: number;
  readonly reproduciendo: boolean;
  readonly terminado: boolean;
}

export interface ConfiguracionDeAvance {
  readonly total: number;
  readonly duraciones: readonly number[];
  readonly velocidad: number;
  readonly bucle: boolean;
}

export function crearMotor(): EstadoDeMotor {
  return { paso: 0, fraccion: 0, lecturaRestante: 0, reproduciendo: false, terminado: false };
}

export function pausar(estado: EstadoDeMotor): EstadoDeMotor {
  if (!estado.reproduciendo) return estado;
  return { ...estado, reproduciendo: false };
}

export function reanudar(estado: EstadoDeMotor): EstadoDeMotor {
  if (estado.reproduciendo || estado.terminado) return estado;
  return { ...estado, reproduciendo: true };
}

export function irAPaso(estado: EstadoDeMotor, paso: number, total: number): EstadoDeMotor {
  const destino = Math.min(Math.max(0, Math.floor(paso)), Math.max(0, total - 1));
  if (destino === estado.paso && estado.fraccion === 0 && estado.lecturaRestante === 0 && !estado.terminado) return estado;
  return { paso: destino, fraccion: 0, lecturaRestante: 0, reproduciendo: estado.reproduciendo, terminado: false };
}

export function reiniciar(estado: EstadoDeMotor): EstadoDeMotor {
  return { paso: 0, fraccion: 0, lecturaRestante: 0, reproduciendo: estado.reproduciendo, terminado: false };
}

export function fraccionGlobal(estado: EstadoDeMotor, total: number): number {
  if (estado.terminado) return 1;
  if (total <= 0) return 0;
  return Math.min(1, Math.max(0, (estado.paso + estado.fraccion) / total));
}

export interface ExtremosDePaso {
  readonly desde: string;
  readonly hacia: string;
}

export function esCambioDeContexto(anterior: ExtremosDePaso | undefined, actual: ExtremosDePaso | undefined): boolean {
  if (anterior === undefined || actual === undefined) return false;
  return anterior.hacia !== actual.desde;
}

export function cambiosDeContexto(pasos: readonly ExtremosDePaso[]): boolean[] {
  const marcas: boolean[] = [];
  for (let i = 0; i < pasos.length; i += 1) {
    marcas.push(esCambioDeContexto(pasos[i - 1], pasos[i]));
  }
  return marcas;
}

export function buscar(estado: EstadoDeMotor, fraccionDeSecuencia: number, total: number): EstadoDeMotor {
  const acotada = Math.min(1, Math.max(0, fraccionDeSecuencia));
  const bruto = acotada * total;
  let paso = Math.floor(bruto);
  let fraccion = bruto - paso;
  if (paso >= total) {
    paso = total - 1;
    fraccion = 1;
  }
  if (paso === estado.paso && Math.abs(fraccion - estado.fraccion) < 1e-12 && estado.lecturaRestante === 0 && !estado.terminado) return estado;
  return { paso, fraccion, lecturaRestante: 0, reproduciendo: estado.reproduciendo, terminado: false };
}

export function avanzar(estado: EstadoDeMotor, deltaSeg: number, configuracion: ConfiguracionDeAvance): EstadoDeMotor {
  if (!estado.reproduciendo || estado.terminado || deltaSeg <= 0) return estado;
  if (configuracion.total <= 0) return estado;
  if (configuracion.velocidad <= 0) return estado;
  const duracion = configuracion.duraciones[estado.paso];
  if (duracion === undefined || duracion <= 0) return estado;

  let paso = estado.paso;
  let fraccion = estado.fraccion;
  let lecturaRestante = estado.lecturaRestante;
  let terminado = false;
  let restante = deltaSeg * configuracion.velocidad;

  while (restante > 1e-9) {
    if (lecturaRestante > 0) {
      const uso = Math.min(lecturaRestante, restante);
      lecturaRestante -= uso;
      restante -= uso;
      if (lecturaRestante <= 1e-9) {
        lecturaRestante = 0;
        if (configuracion.bucle && paso >= configuracion.total - 1) {
          paso = 0;
          fraccion = 0;
        } else if (paso >= configuracion.total - 1) {
          terminado = true;
          break;
        } else {
          paso += 1;
          fraccion = 0;
        }
      }
      continue;
    }
    if (fraccion >= 1) {
      lecturaRestante = LECTURA_BASE_SEG;
      continue;
    }
    const duracionPaso = configuracion.duraciones[paso];
    if (duracionPaso === undefined || duracionPaso <= 0) break;
    const objetivo = fraccion + restante / duracionPaso;
    if (objetivo >= 1) {
      const usado = (1 - fraccion) * duracionPaso;
      restante -= usado;
      fraccion = 1;
    } else {
      fraccion = objetivo;
      restante = 0;
    }
  }

  if (terminado) {
    return { paso, fraccion: 1, lecturaRestante: 0, reproduciendo: false, terminado: true };
  }
  if (fraccion >= 1 && lecturaRestante === 0) {
    lecturaRestante = LECTURA_BASE_SEG;
  }
  if (paso === estado.paso && fraccion === estado.fraccion && lecturaRestante === estado.lecturaRestante) return estado;
  return { paso, fraccion, lecturaRestante, reproduciendo: true, terminado: false };
}
