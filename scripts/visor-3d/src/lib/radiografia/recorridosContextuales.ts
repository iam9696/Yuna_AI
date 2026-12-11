import type { Radiografia, Recorrido } from './modelo.js';

export type PapelDePieza = 'entrada' | 'salida' | 'transito';

export interface OcurrenciaDePieza {
  readonly papel: PapelDePieza;
  readonly indices: readonly number[];
  readonly pasoDeActivacion: number;
}

export interface RecorridoContextual {
  readonly recorrido: Recorrido;
  readonly ocurrencias: readonly OcurrenciaDePieza[];
  readonly pasoDeActivacion: number;
}

export function recorridosContextuales(radiografia: Radiografia, nodoId: string): readonly RecorridoContextual[] {
  const aristasPorId = new Map(radiografia.aristas.map((arista) => [arista.id, arista]));
  const contextuales: RecorridoContextual[] = [];

  for (const recorrido of radiografia.recorridos) {
    const ocurrencias: OcurrenciaDePieza[] = [];
    let primeraEntrada: number | null = null;
    let primeraSalida: number | null = null;

    for (let indice = 0; indice < recorrido.pasos.length; indice += 1) {
      const arista = aristasPorId.get(recorrido.pasos[indice].arista);
      if (arista === undefined) continue;
      const llega = arista.hacia === nodoId;
      const sale = arista.desde === nodoId;
      if (!llega && !sale) continue;

      const siguiente = indice + 1 < recorrido.pasos.length ? aristasPorId.get(recorrido.pasos[indice + 1].arista) : undefined;
      if (llega && siguiente !== undefined && siguiente.desde === nodoId) {
        ocurrencias.push({ papel: 'transito', indices: [indice, indice + 1], pasoDeActivacion: indice });
        if (primeraEntrada === null) primeraEntrada = indice;
        indice += 1;
        continue;
      }

      if (llega) {
        ocurrencias.push({ papel: 'entrada', indices: [indice], pasoDeActivacion: indice });
        if (primeraEntrada === null) primeraEntrada = indice;
      } else {
        ocurrencias.push({ papel: 'salida', indices: [indice], pasoDeActivacion: indice });
        if (primeraSalida === null) primeraSalida = indice;
      }
    }

    if (ocurrencias.length === 0) continue;

    const pasoDeActivacion = primeraEntrada !== null ? primeraEntrada : (primeraSalida as number);
    contextuales.push({ recorrido, ocurrencias, pasoDeActivacion });
  }

  return contextuales;
}
