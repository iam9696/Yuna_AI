import type { LayerId } from './modelo.js';

export interface DefinicionDeCapa {
  readonly id: LayerId;
  readonly nombre: string;
  readonly contenido: string;
  readonly color: string;
  readonly simbolo: string;
}

export const CAPAS: readonly DefinicionDeCapa[] = [
  { id: 'L01', nombre: 'Estructura', contenido: '', color: '#D9A16B', simbolo: '▣' },
  { id: 'L02', nombre: 'Activación', contenido: '', color: '#E88FB8', simbolo: '◈' },
  { id: 'L03', nombre: 'Requisitos', contenido: '', color: '#E5C15F', simbolo: '◆' },
  { id: 'L04', nombre: 'Contratos y prompts', contenido: '', color: '#B08CE0', simbolo: '✦' },
  { id: 'L05', nombre: 'Ejecución', contenido: '', color: '#6FB5E8', simbolo: '▶' },
  { id: 'L06', nombre: 'Turnos', contenido: '', color: '#C9E06B', simbolo: '⇄' },
  { id: 'L07', nombre: 'Datos', contenido: '', color: '#5FD9C0', simbolo: '⬡' },
  { id: 'L08', nombre: 'Autoridad', contenido: '', color: '#C9CDD4', simbolo: '⚖' },
  { id: 'L09', nombre: 'Calidad y convergencia', contenido: '', color: '#E8785F', simbolo: '✚' },
  { id: 'L10', nombre: 'Memoria e identidad', contenido: '', color: '#83C5AE', simbolo: '◎' },
  { id: 'L11', nombre: 'Gobernanza/optimización', contenido: '', color: '#E8D5A3', simbolo: '⊕' },
  { id: 'L12', nombre: 'Recursos/sustrato', contenido: '', color: '#8CA3B8', simbolo: '∿' },
];

export const CAPA_POR_ID: Readonly<Record<LayerId, DefinicionDeCapa>> = Object.fromEntries(
  CAPAS.map((capa) => [capa.id, capa]),
) as Readonly<Record<LayerId, DefinicionDeCapa>>;

export const PRESETS_DE_CAPAS: readonly { id: string; nombre: string; capas: readonly LayerId[] }[] = [
  { id: 'estructura', nombre: 'estructura', capas: ['L01', 'L02'] },
  { id: 'ejecucion', nombre: 'ejecución', capas: ['L05', 'L06', 'L12'] },
  { id: 'requisitos', nombre: 'requisitos', capas: ['L03', 'L04'] },
  { id: 'cruces', nombre: 'cruces', capas: ['L04', 'L05', 'L06', 'L09'] },
  { id: 'todo', nombre: 'todo', capas: CAPAS.map((capa) => capa.id) },
];
