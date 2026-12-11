import { NODOS } from './censo.js';
import type { LayoutRadiografico, PosicionLogica, TamanoLogico, TipoDeNodo } from './modelo.js';

const TAMANOS_POR_TIPO: Readonly<Record<TipoDeNodo, TamanoLogico>> = {
  'actor-llm': { dx: 3.4, dy: 1.8, dz: 2.6 },
  modulo: { dx: 3.2, dy: 1.6, dz: 2.4 },
  contrato: { dx: 2.8, dy: 1.4, dz: 2.2 },
  dato: { dx: 2.6, dy: 1.2, dz: 2.0 },
  region: { dx: 1, dy: 1, dz: 1 },
};

const POSICIONES: Readonly<Record<string, PosicionLogica>> = {
  'p01': { x: -27, y: 11, z: 8 },
  'p02': { x: -27, y: 4.5, z: 8 },
  'p03': { x: -24, y: 13, z: 1 },
  'p04': { x: -19.5, y: 13, z: 1 },
  'p05': { x: -23, y: 8, z: 5 },
  'p06': { x: -17, y: 13.5, z: -5 },
  'p07': { x: -27.5, y: 8, z: -5 },
  'p08': { x: -23.5, y: 4.5, z: -5 },
  'p09': { x: -17, y: 8.5, z: -7 },
  'p10': { x: -17.5, y: 4.5, z: -2 },

  'p11': { x: -4, y: 15, z: 0 },
  'p12': { x: -11, y: 12.5, z: -4 },
  'p13': { x: -9, y: 9, z: 3 },
  'p14': { x: -4.5, y: 9, z: 3 },
  'p15': { x: -0.5, y: 9, z: 6 },
  'p16': { x: -9.5, y: 12.5, z: 7 },
  'p17': { x: -4, y: 12.5, z: 7 },
  'p18': { x: -7, y: 6, z: 8 },
  'p19': { x: 0.5, y: 12, z: -2 },
  'p24': { x: -12.5, y: 6, z: -8 },
  'p20': { x: 1.5, y: 10, z: 3 },
  'p21': { x: 4, y: 7.5, z: -2 },
  'p22': { x: 3.5, y: 5, z: 5 },
  'p23': { x: 3.5, y: 12.5, z: 7 },

  'p25': { x: 10.5, y: 10, z: 2 },
  'p26': { x: 13.5, y: 13, z: -1 },
  'p27': { x: 16.5, y: 9, z: 5 },
  'p28': { x: 10, y: 6, z: -2 },
  'p29': { x: 13.5, y: 6, z: -6 },
  'p30': { x: 16.5, y: 13, z: -6 },

  'p31': { x: 20, y: 13.5, z: -2 },
  'p32': { x: 24, y: 13.5, z: -2 },
  'p33': { x: 27, y: 10.5, z: -2 },
  'p34': { x: 23, y: 7.5, z: -6 },

  'p35': { x: 21, y: 4, z: -2 },
  'p36': { x: 18, y: 1.5, z: 3 },
  'p37': { x: 25, y: 1.5, z: -2 },
  'p38': { x: 27.5, y: 4.5, z: -7 },

  'p39': { x: 2, y: -5, z: -6 },
  'p40': { x: 12, y: -5, z: 3 },
  'p41': { x: 18, y: -5, z: -4 },
  'p42': { x: -24, y: -5, z: 4 },
  'p43': { x: -8, y: -5, z: 6 },
  'p44': { x: 7.5, y: -5, z: -10 },

  'p45': { x: -18, y: 21, z: -2 },
  'p46': { x: -11, y: 21, z: -6 },
  'p47': { x: -18, y: 18.5, z: 2 },
  'p48': { x: -9.5, y: 18.5, z: 3 },
};

const REGIONES: Readonly<Record<string, { centro: PosicionLogica; tamano: TamanoLogico }>> = {
  'region-entrada': { centro: { x: -22, y: 8.5, z: 0 }, tamano: { dx: 17, dy: 13, dz: 21 } },
  'region-libro': { centro: { x: -4, y: 10, z: 0 }, tamano: { dx: 19, dy: 12, dz: 19 } },
  'region-cadena': { centro: { x: 13.5, y: 9.5, z: -1 }, tamano: { dx: 10, dy: 9, dz: 14 } },
  'region-calidad': { centro: { x: 23.5, y: 10.5, z: -4 }, tamano: { dx: 10, dy: 9, dz: 12 } },
  'region-remediacion': { centro: { x: 23, y: 3, z: -2 }, tamano: { dx: 13, dy: 6.5, dz: 13 } },
  'region-sustrato': { centro: { x: -3, y: -5, z: -2 }, tamano: { dx: 47, dy: 6, dz: 20 } },
  'region-macro': { centro: { x: -14, y: 20, z: -2 }, tamano: { dx: 18, dy: 6, dz: 17 } },
};

const TAMANOS_MANUALES: Readonly<Record<string, TamanoLogico>> = {
  'p11': { dx: 4.4, dy: 2.0, dz: 3.0 },
  'p26': { dx: 4.0, dy: 1.8, dz: 2.8 },
};

const TIPO_POR_NODO: Readonly<Record<string, TipoDeNodo>> = Object.fromEntries(
  NODOS.map((nodo) => [nodo.id, nodo.tipo]),
);

export function construirLayout(): LayoutRadiografico {
  const piezas: Record<string, { id: string; posicion: PosicionLogica; tamano: TamanoLogico }> = {};
  for (const [id, posicion] of Object.entries(POSICIONES)) {
    piezas[id] = {
      id,
      posicion,
      tamano: TAMANOS_MANUALES[id] ?? TAMANOS_POR_TIPO[TIPO_POR_NODO[id] ?? 'modulo'],
    };
  }
  const regiones: Record<string, { id: string; centro: PosicionLogica; tamano: TamanoLogico }> = {};
  for (const [id, def] of Object.entries(REGIONES)) {
    regiones[id] = { id, centro: def.centro, tamano: def.tamano };
  }
  return { piezas, regiones };
}

export const LIMITES_DEL_CENSO = {
  xMin: -32,
  xMax: 32,
  yMin: -9,
  yMax: 24,
  zMin: -14,
  zMax: 12,
};
