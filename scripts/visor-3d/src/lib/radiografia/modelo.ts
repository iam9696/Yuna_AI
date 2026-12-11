export type LayerId =
  | 'L01'
  | 'L02'
  | 'L03'
  | 'L04'
  | 'L05'
  | 'L06'
  | 'L07'
  | 'L08'
  | 'L09'
  | 'L10'
  | 'L11'
  | 'L12';

export type TipoDeNodo = 'actor-llm' | 'modulo' | 'contrato' | 'dato' | 'region';

export type DimensionDeEvidencia =
  | 'disenado'
  | 'implementado'
  | 'cableado'
  | 'verificado'
  | 'contradiccion'
  | 'hueco'
  | 'desconocido';

export type TipoDeFuente = 'codigo' | 'diseno' | 'test' | 'traza' | 'inferencia';

export interface Evidencia {
  readonly id: string;
  readonly tipoDeFuente: TipoDeFuente;
  readonly ruta: string;
  readonly simbolo?: string;
  readonly nota: string;
}

export interface Nodo {
  readonly id: string;
  readonly etiqueta: string;
  readonly tipo: TipoDeNodo;
  readonly padre?: string;
  readonly capas: readonly LayerId[];
  readonly estado: DimensionDeEvidencia;
  readonly evidencia: readonly string[];
  readonly descripcion: string;
  readonly alias?: readonly string[];
  readonly puertos?: readonly string[];
}

export type TipoDeRelacion =
  | 'invoca'
  | 'valida'
  | 'produce'
  | 'consume'
  | 'lee'
  | 'escribe'
  | 'decide'
  | 'reserva'
  | 'espera'
  | 'rechaza'
  | 'remedia'
  | 'contiene';

export type EstadoDeArista = 'confirmada' | 'propuesta' | 'inferencia' | 'contradiccion';

export interface Arista {
  readonly id: string;
  readonly desde: string;
  readonly hacia: string;
  readonly tipo: TipoDeRelacion;
  readonly capas: readonly LayerId[];
  readonly estado: EstadoDeArista;
  readonly evidencia: readonly string[];
  readonly condicion?: string;
  readonly dato?: string;
}

export type NaturalezaDeBucle = 'ciclo-cerrado' | 'retorno-condicionado' | 'camino-abierto';

export interface Bucle {
  readonly id: string;
  readonly etiqueta: string;
  readonly familia: string;
  readonly naturaleza: NaturalezaDeBucle;
  readonly pasos: readonly string[];
  readonly condicionDeEntrada: string;
  readonly condicionDeSalida: string;
  readonly capas: readonly LayerId[];
  readonly evidencia: readonly string[];
}

export interface PasoDeRecorrido {
  readonly arista: string;
  readonly nota: string;
}

export interface Recorrido {
  readonly id: string;
  readonly etiqueta: string;
  readonly sintetico: boolean;
  readonly pasos: readonly PasoDeRecorrido[];
}

export interface PosicionLogica {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface TamanoLogico {
  readonly dx: number;
  readonly dy: number;
  readonly dz: number;
}

export interface PiezaDeLayout {
  readonly id: string;
  readonly posicion: PosicionLogica;
  readonly tamano: TamanoLogico;
}

export interface RegionDeLayout {
  readonly id: string;
  readonly centro: PosicionLogica;
  readonly tamano: TamanoLogico;
}

export interface LayoutRadiografico {
  readonly piezas: Readonly<Record<string, PiezaDeLayout>>;
  readonly regiones: Readonly<Record<string, RegionDeLayout>>;
}

export interface Radiografia {
  readonly version: number;
  readonly ref: string;
  readonly contexto: string;
  readonly advertenciaDeRun: string;
  readonly nodos: readonly Nodo[];
  readonly aristas: readonly Arista[];
  readonly bucles: readonly Bucle[];
  readonly recorridos: readonly Recorrido[];
  readonly evidencias: Readonly<Record<string, Evidencia>>;
  readonly layout: LayoutRadiografico;
}

export const IDS_DE_CAPA: readonly LayerId[] = [
  'L01',
  'L02',
  'L03',
  'L04',
  'L05',
  'L06',
  'L07',
  'L08',
  'L09',
  'L10',
  'L11',
  'L12',
];
