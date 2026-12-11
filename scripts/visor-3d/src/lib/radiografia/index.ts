import { ARISTAS, BUCLES, EVIDENCIAS, NODOS, RECORRIDOS, REF_DEL_CENSO } from './censo.js';
import { construirLayout } from './layout.js';
import type { Radiografia } from './modelo.js';

export const CONTEXTO_DEL_CENSO =
  'Visor de arquitectura';

export const ADVERTENCIA_DE_RUN =
  '';

export function construirRadiografia(): Radiografia {
  return {
    version: 1,
    ref: REF_DEL_CENSO,
    contexto: CONTEXTO_DEL_CENSO,
    advertenciaDeRun: ADVERTENCIA_DE_RUN,
    nodos: NODOS,
    aristas: ARISTAS,
    bucles: BUCLES,
    recorridos: RECORRIDOS,
    evidencias: EVIDENCIAS,
    layout: construirLayout(),
  };
}

export const RADIOGRAFIA: Radiografia = construirRadiografia();
