import type { Arista, LayerId, Radiografia } from './modelo.js';

export const COLOR_MENTA = '#83C5AE';
export const COLOR_COBRE = '#D9A16B';
export const COLOR_AVISO = '#E8785F';
export const COLOR_NEUTRO = '#A9B4BB';
export const COLOR_ENTRADA = '#83C5AE';
export const COLOR_SALIDA = '#E8785F';

export type Seleccion = { tipo: 'nodo' | 'arista'; id: string } | null;

export type FocoEstricto = 'solo' | 'contexto' | null;

export interface EstadoDeVista {
  readonly capasActivas: Readonly<Record<LayerId, boolean>>;
  readonly opacidadPorCapa: Readonly<Record<LayerId, number>>;
  readonly capaAislada: LayerId | null;
  readonly capaEnFoco: LayerId | null;
  readonly apertura: number;
  readonly separacion: number;
  readonly corte: { readonly activo: boolean; readonly posicion: number };
  readonly seleccion: Seleccion;
  readonly focoEstricto: FocoEstricto;
  readonly busqueda: string;
  readonly filtroEvidencia: 'todas' | 'confirmadas' | 'no-confirmadas';
  readonly aislamientoRegion: string | null;
  readonly bucleActivo: string | null;
  readonly recorrido: { readonly id: string; readonly paso: number } | null;
}

export interface RealceDeNodo {
  readonly atenuado: boolean;
  readonly oculto: boolean;
  readonly destacado: boolean;
  readonly contorno: string | null;
  readonly etiquetaForzada: boolean;
}

export interface RealceDeArista {
  readonly atenuada: boolean;
  readonly oculta: boolean;
  readonly seleccionada: boolean;
  readonly color: string | null;
  readonly pasoActual: boolean;
  readonly pasoVisitado: boolean;
  readonly numero: number | null;
  readonly encendida: boolean;
  readonly sentido: 'entrada' | 'salida' | null;
}

export interface Vecindad {
  readonly nodos: Readonly<Record<string, RealceDeNodo>>;
  readonly aristas: Readonly<Record<string, RealceDeArista>>;
}

export interface OpcionesDeVecindad {
  readonly mostrarDependencias: boolean;
  readonly mostrarConsumidores: boolean;
  readonly mostrarAncestros: boolean;
}

const REALCE_BASE: RealceDeNodo = { atenuado: false, oculto: false, destacado: false, contorno: null, etiquetaForzada: false };
const ARISTA_BASE: RealceDeArista = { atenuada: false, oculta: false, seleccionada: false, color: null, pasoActual: false, pasoVisitado: false, numero: null, encendida: false, sentido: null };

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function coincideConBusqueda(id: string, etiqueta: string, alias: readonly string[] | undefined, busqueda: string): boolean {
  const patron = normalizar(busqueda.trim());
  if (patron.length === 0) return false;
  if (normalizar(id).includes(patron) || normalizar(etiqueta).includes(patron)) return true;
  return (alias ?? []).some((nombre) => normalizar(nombre).includes(patron));
}

export function derivarVecindad(radiografia: Radiografia, vista: EstadoDeVista, opciones: OpcionesDeVecindad): Vecindad {
  const nodos: Record<string, RealceDeNodo> = {};
  const aristas: Record<string, RealceDeArista> = {};
  for (const nodo of radiografia.nodos) nodos[nodo.id] = REALCE_BASE;
  for (const arista of radiografia.aristas) aristas[arista.id] = ARISTA_BASE;

  const aristasPorNodo = new Map<string, Arista[]>();
  for (const arista of radiografia.aristas) {
    for (const extremo of [arista.desde, arista.hacia]) {
      const lista = aristasPorNodo.get(extremo) ?? [];
      lista.push(arista);
      aristasPorNodo.set(extremo, lista);
    }
  }
  const nodoPorId = new Map(radiografia.nodos.map((nodo) => [nodo.id, nodo]));
  const buclePorId = new Map(radiografia.bucles.map((bucle) => [bucle.id, bucle]));
  const recorridoPorId = new Map(radiografia.recorridos.map((recorrido) => [recorrido.id, recorrido]));

  const relevantes = new Set<string>();
  const aristasRelevantes = new Set<string>();
  const ocultos = new Set<string>();
  const aristasOcultas = new Set<string>();
  const exentosDeAtenuacion = new Set<string>();
  const aristasExentas = new Set<string>();

  const aristaSeleccionada = vista.seleccion?.tipo === 'arista' ? radiografia.aristas.find((a) => a.id === vista.seleccion?.id) : undefined;
  const focoSolo = vista.focoEstricto === 'solo' && aristaSeleccionada !== undefined;
  const focoContexto = vista.focoEstricto === 'contexto' && aristaSeleccionada !== undefined;

  if (vista.seleccion?.tipo === 'nodo') {
    const id = vista.seleccion.id;
    relevantes.add(id);
    for (const arista of aristasPorNodo.get(id) ?? []) {
      if (arista.hacia === id && opciones.mostrarDependencias) {
        relevantes.add(arista.desde);
        aristasRelevantes.add(arista.id);
        aristas[arista.id] = { ...aristas[arista.id], encendida: true, sentido: 'entrada' };
        nodos[arista.desde] = { ...nodos[arista.desde], etiquetaForzada: true };
      }
      if (arista.desde === id && opciones.mostrarConsumidores) {
        relevantes.add(arista.hacia);
        aristasRelevantes.add(arista.id);
        aristas[arista.id] = { ...aristas[arista.id], encendida: true, sentido: 'salida' };
        nodos[arista.hacia] = { ...nodos[arista.hacia], etiquetaForzada: true };
      }
    }
    if (opciones.mostrarAncestros) {
      let padre = nodoPorId.get(id)?.padre;
      while (padre !== undefined) {
        relevantes.add(padre);
        padre = nodoPorId.get(padre)?.padre;
      }
    }
    nodos[id] = { atenuado: false, oculto: false, destacado: true, contorno: COLOR_MENTA, etiquetaForzada: true };
    exentosDeAtenuacion.add(id);
  }

  if (aristaSeleccionada !== undefined) {
    relevantes.add(aristaSeleccionada.desde);
    relevantes.add(aristaSeleccionada.hacia);
    aristasRelevantes.add(aristaSeleccionada.id);
    aristasExentas.add(aristaSeleccionada.id);
    aristas[aristaSeleccionada.id] = { ...aristas[aristaSeleccionada.id], color: COLOR_MENTA, seleccionada: true };
    nodos[aristaSeleccionada.desde] = { atenuado: false, oculto: false, destacado: true, contorno: COLOR_MENTA, etiquetaForzada: true };
    nodos[aristaSeleccionada.hacia] = { atenuado: false, oculto: false, destacado: true, contorno: COLOR_MENTA, etiquetaForzada: true };
    exentosDeAtenuacion.add(aristaSeleccionada.desde);
    exentosDeAtenuacion.add(aristaSeleccionada.hacia);
  }

  if (focoSolo) {
    for (const nodo of radiografia.nodos) {
      if (nodo.tipo === 'region') continue;
      if (nodo.id === aristaSeleccionada.desde || nodo.id === aristaSeleccionada.hacia) continue;
      ocultos.add(nodo.id);
    }
    for (const arista of radiografia.aristas) {
      if (arista.id === aristaSeleccionada.id) continue;
      aristasOcultas.add(arista.id);
    }
  }

  if (focoContexto) {
    for (const nodo of radiografia.nodos) {
      if (nodo.id === aristaSeleccionada.desde || nodo.id === aristaSeleccionada.hacia) continue;
      nodos[nodo.id] = { ...nodos[nodo.id], atenuado: true };
    }
    for (const arista of radiografia.aristas) {
      if (arista.id === aristaSeleccionada.id) continue;
      aristas[arista.id] = { ...aristas[arista.id], atenuada: true };
    }
  }

  if (vista.recorrido !== null) {
    const pasoVigente = vista.recorrido.paso;
    const recorrido = recorridoPorId.get(vista.recorrido.id);
    if (recorrido) {
      recorrido.pasos.forEach((paso, indice) => {
        const arista = radiografia.aristas.find((a) => a.id === paso.arista);
        if (!arista) return;
        relevantes.add(arista.desde);
        relevantes.add(arista.hacia);
        if (indice < pasoVigente) {
          aristas[arista.id] = { ...aristas[arista.id], pasoVisitado: true, color: COLOR_MENTA };
        } else if (indice === pasoVigente) {
          aristas[arista.id] = { ...aristas[arista.id], color: aristas[arista.id].seleccionada ? COLOR_MENTA : COLOR_COBRE, numero: indice + 1 };
          nodos[arista.desde] = { ...nodos[arista.desde], etiquetaForzada: true };
          nodos[arista.hacia] = { ...nodos[arista.hacia], etiquetaForzada: true };
        }
      });
    }
  } else if (vista.bucleActivo) {
    const bucle = buclePorId.get(vista.bucleActivo);
    if (bucle) {
      bucle.pasos.forEach((idDeArista, indice) => {
        const arista = radiografia.aristas.find((a) => a.id === idDeArista);
        if (!arista) return;
        aristasRelevantes.add(arista.id);
        relevantes.add(arista.desde);
        relevantes.add(arista.hacia);
        const seleccionada = aristas[arista.id].seleccionada;
        aristas[arista.id] = { ...aristas[arista.id], color: seleccionada ? COLOR_MENTA : COLOR_COBRE, numero: indice + 1 };
      });
    }
  }

  const hayFoco = relevantes.size > 0;
  if (hayFoco && !focoContexto) {
    for (const nodo of radiografia.nodos) {
      if (relevantes.has(nodo.id)) continue;
      nodos[nodo.id] = { ...nodos[nodo.id], atenuado: true };
    }
    const exencionDeVecindad = vista.seleccion?.tipo === 'nodo' && !focoSolo;
    for (const arista of radiografia.aristas) {
      if (aristasRelevantes.has(arista.id) || aristasExentas.has(arista.id)) continue;
      if (exencionDeVecindad && relevantes.has(arista.desde) && relevantes.has(arista.hacia)) continue;
      aristas[arista.id] = { ...aristas[arista.id], atenuada: true };
    }
  }

  if (vista.busqueda.trim().length > 0) {
    let coincidencias = 0;
    for (const nodo of radiografia.nodos) {
      if (nodo.tipo === 'region') continue;
      if (coincideConBusqueda(nodo.id, nodo.etiqueta, nodo.alias, vista.busqueda)) {
        coincidencias += 1;
        nodos[nodo.id] = {
          atenuado: nodos[nodo.id].atenuado,
          oculto: nodos[nodo.id].oculto,
          destacado: true,
          contorno: nodos[nodo.id].contorno ?? COLOR_COBRE,
          etiquetaForzada: true,
        };
      }
    }
    if (coincidencias > 0) {
      for (const nodo of radiografia.nodos) {
        if (coincideConBusqueda(nodo.id, nodo.etiqueta, nodo.alias, vista.busqueda)) continue;
        if (nodo.tipo === 'region') continue;
        if (exentosDeAtenuacion.has(nodo.id)) continue;
        nodos[nodo.id] = { ...nodos[nodo.id], atenuado: true };
      }
      for (const arista of radiografia.aristas) {
        if (aristasExentas.has(arista.id) || aristasRelevantes.has(arista.id)) continue;
        const desde = nodoPorId.get(arista.desde);
        const hacia = nodoPorId.get(arista.hacia);
        const algunoCoincide =
          (desde !== undefined && coincideConBusqueda(desde.id, desde.etiqueta, desde.alias, vista.busqueda)) ||
          (hacia !== undefined && coincideConBusqueda(hacia.id, hacia.etiqueta, hacia.alias, vista.busqueda));
        if (!algunoCoincide) aristas[arista.id] = { ...aristas[arista.id], atenuada: true };
      }
    }
  }

  for (const id of ocultos) {
    nodos[id] = { ...nodos[id], oculto: true, atenuado: false };
  }
  for (const id of aristasOcultas) {
    aristas[id] = { ...aristas[id], oculta: true, atenuada: false };
  }

  return { nodos, aristas };
}

export interface ProyeccionDeArista {
  readonly capa: LayerId | null;
  readonly fronteraDesde: boolean;
  readonly fronteraHacia: boolean;
}

export function proyeccionesDeArista(
  arista: Arista,
  capasDelDesde: readonly LayerId[],
  capasDelHacia: readonly LayerId[],
  vista: EstadoDeVista,
): ProyeccionDeArista[] {
  const visibles = arista.capas.filter((capa) => vista.capasActivas[capa] && (vista.capaAislada === null || vista.capaAislada === capa));
  if (vista.separacion === 0) {
    return [{ capa: null, fronteraDesde: false, fronteraHacia: false }];
  }
  return visibles.map((capa) => ({
    capa,
    fronteraDesde: !capasDelDesde.includes(capa),
    fronteraHacia: !capasDelHacia.includes(capa),
  }));
}

export function aristaPasaElFiltro(arista: Arista, vista: EstadoDeVista): boolean {
  if (vista.filtroEvidencia === 'confirmadas') return arista.estado === 'confirmada';
  if (vista.filtroEvidencia === 'no-confirmadas') return arista.estado !== 'confirmada';
  return true;
}

export function vecinasDePieza(radiografia: Radiografia, idDePieza: string, opciones: OpcionesDeVecindad): readonly string[] {
  const vecinas = new Set<string>();
  for (const arista of radiografia.aristas) {
    if (arista.hacia === idDePieza && opciones.mostrarDependencias) vecinas.add(arista.desde);
    if (arista.desde === idDePieza && opciones.mostrarConsumidores) vecinas.add(arista.hacia);
  }
  vecinas.delete(idDePieza);
  return [...vecinas].sort();
}
