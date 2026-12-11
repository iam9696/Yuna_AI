import type { Arista, Bucle, LayerId, Nodo, Radiografia, Recorrido } from './modelo.js';
import { IDS_DE_CAPA } from './modelo.js';

export interface ProblemaDeIntegridad {
  readonly elemento: string;
  readonly problema: string;
}

const IDS_DE_CAPA_SET = new Set<string>(IDS_DE_CAPA);

function idsUnicos(nombre: string, ids: readonly string[], problemas: ProblemaDeIntegridad[]): void {
  const vistos = new Set<string>();
  for (const id of ids) {
    if (vistos.has(id)) problemas.push({ elemento: `${nombre} ${id}`, problema: 'id duplicado' });
    vistos.add(id);
  }
}

function capasValidas(elemento: string, capas: readonly LayerId[], problemas: ProblemaDeIntegridad[]): void {
  if (capas.length === 0) problemas.push({ elemento, problema: 'sin capas' });
  for (const capa of capas) {
    if (!IDS_DE_CAPA_SET.has(capa)) problemas.push({ elemento, problema: `capa desconocida ${String(capa)}` });
  }
}

function evidenciasResueltas(elemento: string, refs: readonly string[], radiografia: Radiografia, problemas: ProblemaDeIntegridad[]): void {
  if (refs.length === 0) problemas.push({ elemento, problema: 'sin evidencia' });
  for (const ref of refs) {
    if (!radiografia.evidencias[ref]) problemas.push({ elemento, problema: `evidencia ausente ${ref}` });
  }
}

function padresAciclicos(nodos: readonly Nodo[], problemas: ProblemaDeIntegridad[]): void {
  const padreDe = new Map<string, string | undefined>(nodos.map((nodo) => [nodo.id, nodo.padre]));
  for (const nodo of nodos) {
    const camino = new Set<string>([nodo.id]);
    let actual = nodo.padre;
    while (actual !== undefined) {
      if (camino.has(actual)) {
        problemas.push({ elemento: `nodo ${nodo.id}`, problema: `ciclo de contención por ${actual}` });
        break;
      }
      if (!padreDe.has(actual)) {
        problemas.push({ elemento: `nodo ${nodo.id}`, problema: `padre ausente ${actual}` });
        break;
      }
      camino.add(actual);
      actual = padreDe.get(actual);
    }
  }
}

function nodosPorRegion(nodos: readonly Nodo[]): Map<string, number> {
  const conteo = new Map<string, number>();
  for (const nodo of nodos) {
    if (nodo.tipo === 'region') continue;
    if (nodo.padre) conteo.set(nodo.padre, (conteo.get(nodo.padre) ?? 0) + 1);
  }
  return conteo;
}

function aristasValidas(aristas: readonly Arista[], idsDeNodos: Set<string>, problemas: ProblemaDeIntegridad[]): void {
  for (const arista of aristas) {
    if (arista.desde === arista.hacia) problemas.push({ elemento: `arista ${arista.id}`, problema: 'extremos iguales' });
    if (!idsDeNodos.has(arista.desde)) problemas.push({ elemento: `arista ${arista.id}`, problema: `origen ausente ${arista.desde}` });
    if (!idsDeNodos.has(arista.hacia)) problemas.push({ elemento: `arista ${arista.id}`, problema: `destino ausente ${arista.hacia}` });
    if (arista.desde.startsWith('region-') || arista.hacia.startsWith('region-')) {
      problemas.push({ elemento: `arista ${arista.id}`, problema: 'conecta una región en vez de una pieza' });
    }
  }
}

function evidenciaDeAristaCoherente(aristas: readonly Arista[], radiografia: Radiografia, problemas: ProblemaDeIntegridad[]): void {
  for (const arista of aristas) {
    if (arista.estado !== 'confirmada') continue;
    const tieneFuenteDura = arista.evidencia.some((ref) => {
      const ev = radiografia.evidencias[ref];
      return ev !== undefined && (ev.tipoDeFuente === 'codigo' || ev.tipoDeFuente === 'test' || ev.tipoDeFuente === 'traza');
    });
    if (!tieneFuenteDura) {
      problemas.push({ elemento: `arista ${arista.id}`, problema: 'confirmada sin fuente de código, test o traza' });
    }
  }
}

function nodosConectados(nodos: readonly Nodo[], aristas: readonly Arista[], problemas: ProblemaDeIntegridad[]): void {
  const conArista = new Set<string>();
  for (const arista of aristas) {
    conArista.add(arista.desde);
    conArista.add(arista.hacia);
  }
  for (const nodo of nodos) {
    if (nodo.tipo === 'region') continue;
    if (!conArista.has(nodo.id)) problemas.push({ elemento: `nodo ${nodo.id}`, problema: 'sin ninguna arista' });
  }
}

function grafoConexo(nodos: readonly Nodo[], aristas: readonly Arista[], problemas: ProblemaDeIntegridad[]): void {
  const piezas = nodos.filter((nodo) => nodo.tipo !== 'region').map((nodo) => nodo.id);
  const adyacencia = new Map<string, Set<string>>(piezas.map((id) => [id, new Set<string>()]));
  for (const arista of aristas) {
    adyacencia.get(arista.desde)?.add(arista.hacia);
    adyacencia.get(arista.hacia)?.add(arista.desde);
  }
  if (piezas.length === 0) return;
  const alcanzados = new Set<string>();
  const pila: string[] = [piezas[0]];
  while (pila.length > 0) {
    const actual = pila.pop() as string;
    if (alcanzados.has(actual)) continue;
    alcanzados.add(actual);
    for (const vecino of adyacencia.get(actual) ?? []) pila.push(vecino);
  }
  for (const id of piezas) {
    if (!alcanzados.has(id)) problemas.push({ elemento: `nodo ${id}`, problema: 'fuera del componente conectado principal' });
  }
}

function posicionDelPaso(posicion: string | undefined, arista: Arista): string | undefined {
  if (posicion === undefined) return arista.desde === arista.hacia ? undefined : arista.hacia;
  if (arista.desde === posicion) return arista.hacia;
  if (arista.hacia === posicion) return arista.desde;
  return undefined;
}

function buclesValidos(bucles: readonly Bucle[], idsDeAristas: Map<string, Arista>, problemas: ProblemaDeIntegridad[]): void {
  for (const bucle of bucles) {
    if (bucle.pasos.length < 2) problemas.push({ elemento: `bucle ${bucle.id}`, problema: 'menos de dos pasos' });
    const aristasDelBucle: (Arista | undefined)[] = bucle.pasos.map((paso) => idsDeAristas.get(paso));
    aristasDelBucle.forEach((arista, indice) => {
      if (arista === undefined) problemas.push({ elemento: `bucle ${bucle.id}`, problema: `paso ausente ${bucle.pasos[indice]}` });
    });
    for (let i = 1; i < aristasDelBucle.length; i += 1) {
      const previa = aristasDelBucle[i - 1];
      const actual = aristasDelBucle[i];
      if (previa === undefined || actual === undefined) continue;
      const compartenNodo =
        previa.desde === actual.desde || previa.desde === actual.hacia || previa.hacia === actual.desde || previa.hacia === actual.hacia;
      if (!compartenNodo) {
        problemas.push({ elemento: `bucle ${bucle.id}`, problema: `los pasos ${previa.id} y ${actual.id} no comparten pieza` });
      }
    }
    if (bucle.naturaleza === 'ciclo-cerrado') {
      const primera = aristasDelBucle[0];
      if (primera === undefined || aristasDelBucle.some((arista) => arista === undefined)) continue;
      let posicion: string | undefined = primera.desde;
      for (const arista of aristasDelBucle) {
        if (arista === undefined) break;
        const siguiente = posicionDelPaso(posicion, arista);
        if (siguiente === undefined) {
          problemas.push({ elemento: `bucle ${bucle.id}`, problema: `el paso ${arista.id} no continúa desde donde va el recorrido` });
          posicion = undefined;
          break;
        }
        posicion = siguiente;
      }
      if (posicion !== undefined && posicion !== primera.desde) {
        problemas.push({ elemento: `bucle ${bucle.id}`, problema: 'ciclo cerrado que no vuelve al punto de partida' });
      }
    }
  }
}

function recorridosValidos(recorridos: readonly Recorrido[], idsDeAristas: Map<string, Arista>, problemas: ProblemaDeIntegridad[]): void {
  for (const recorrido of recorridos) {
    if (recorrido.pasos.length < 3) problemas.push({ elemento: `recorrido ${recorrido.id}`, problema: 'menos de tres pasos' });
    for (let i = 0; i < recorrido.pasos.length; i += 1) {
      const paso = recorrido.pasos[i];
      const arista = idsDeAristas.get(paso.arista);
      if (arista === undefined) {
        problemas.push({ elemento: `recorrido ${recorrido.id}`, problema: `arista ausente ${paso.arista}` });
        continue;
      }
      if (i === 0) continue;
      const previa = idsDeAristas.get(recorrido.pasos[i - 1].arista);
      if (previa === undefined) continue;
      const continuo =
        previa.hacia === arista.desde || previa.hacia === arista.hacia || previa.desde === arista.desde || previa.desde === arista.hacia;
      if (!continuo) {
        problemas.push({ elemento: `recorrido ${recorrido.id}`, problema: `salto entre ${previa.id} y ${arista.id}` });
      }
    }
  }
}

function layoutCompleto(radiografia: Radiografia, problemas: ProblemaDeIntegridad[]): void {
  for (const nodo of radiografia.nodos) {
    if (nodo.tipo === 'region') {
      if (!radiografia.layout.regiones[nodo.id]) {
        problemas.push({ elemento: `nodo ${nodo.id}`, problema: 'región sin volumen en el layout' });
      }
      continue;
    }
    const pieza = radiografia.layout.piezas[nodo.id];
    if (!pieza) {
      problemas.push({ elemento: `nodo ${nodo.id}`, problema: 'sin posición en el layout' });
      continue;
    }
    if (!Number.isFinite(pieza.posicion.x) || !Number.isFinite(pieza.posicion.y) || !Number.isFinite(pieza.posicion.z)) {
      problemas.push({ elemento: `nodo ${nodo.id}`, problema: 'posición no finita' });
    }
  }
}

export function validarRadiografia(radiografia: Radiografia): readonly ProblemaDeIntegridad[] {
  const problemas: ProblemaDeIntegridad[] = [];
  const idsDeNodos = new Set(radiografia.nodos.map((nodo) => nodo.id));
  const idsDeAristas = new Map(radiografia.aristas.map((arista) => [arista.id, arista]));

  idsUnicos('nodo', radiografia.nodos.map((nodo) => nodo.id), problemas);
  idsUnicos('arista', radiografia.aristas.map((arista) => arista.id), problemas);
  idsUnicos('bucle', radiografia.bucles.map((bucle) => bucle.id), problemas);
  idsUnicos('recorrido', radiografia.recorridos.map((recorrido) => recorrido.id), problemas);
  idsUnicos('evidencia', Object.keys(radiografia.evidencias), problemas);

  for (const nodo of radiografia.nodos) {
    capasValidas(`nodo ${nodo.id}`, nodo.capas, problemas);
    evidenciasResueltas(`nodo ${nodo.id}`, nodo.evidencia, radiografia, problemas);
  }
  for (const arista of radiografia.aristas) {
    capasValidas(`arista ${arista.id}`, arista.capas, problemas);
    evidenciasResueltas(`arista ${arista.id}`, arista.evidencia, radiografia, problemas);
  }
  for (const bucle of radiografia.bucles) {
    capasValidas(`bucle ${bucle.id}`, bucle.capas, problemas);
    evidenciasResueltas(`bucle ${bucle.id}`, bucle.evidencia, radiografia, problemas);
  }

  padresAciclicos(radiografia.nodos, problemas);
  aristasValidas(radiografia.aristas, idsDeNodos, problemas);
  evidenciaDeAristaCoherente(radiografia.aristas, radiografia, problemas);
  nodosConectados(radiografia.nodos, radiografia.aristas, problemas);
  grafoConexo(radiografia.nodos, radiografia.aristas, problemas);
  buclesValidos(radiografia.bucles, idsDeAristas, problemas);
  recorridosValidos(radiografia.recorridos, idsDeAristas, problemas);
  layoutCompleto(radiografia, problemas);

  const regiones = new Set(radiografia.nodos.filter((nodo) => nodo.tipo === 'region').map((nodo) => nodo.id));
  const conteoPorRegion = nodosPorRegion(radiografia.nodos);
  for (const [region, conteo] of conteoPorRegion) {
    if (!regiones.has(region)) problemas.push({ elemento: `región ${region}`, problema: 'contiene piezas pero no existe como nodo región' });
    if (conteo === 0 && regiones.has(region)) problemas.push({ elemento: `región ${region}`, problema: 'vacía' });
  }

  return problemas;
}

export function contarPiezas(radiografia: Radiografia): { piezas: number; regiones: number; aristas: number; bucles: number } {
  const regiones = radiografia.nodos.filter((nodo) => nodo.tipo === 'region').length;
  return {
    piezas: radiografia.nodos.length - regiones,
    regiones,
    aristas: radiografia.aristas.length,
    bucles: radiografia.bucles.length,
  };
}
