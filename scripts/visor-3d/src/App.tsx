import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import Cabecera from './components/radiografia/Cabecera.js';
import FranjaInferior from './components/radiografia/FranjaInferior.js';
import PanelCapas from './components/radiografia/PanelCapas.js';
import { CAPAS, CAPA_POR_ID } from './lib/radiografia/capas.js';
import { RADIOGRAFIA } from './lib/radiografia/index.js';
import type { LayerId, TipoDeRelacion } from './lib/radiografia/modelo.js';
import { MINIMA_SEPARACION_LEGIBLE } from './lib/radiografia/geometria.js';
import { aristaPasaElFiltro, derivarVecindad, type EstadoDeVista, type FocoEstricto, type OpcionesDeVecindad, type Seleccion } from './lib/radiografia/vista.js';
import type { EstadoDeMotor } from './lib/radiografia/motionTrace.js';
import { buscar, cambiosDeContexto, crearMotor, irAPaso, pausar, reanudar, reiniciar, type ExtremosDePaso } from './lib/radiografia/motionTrace.js';
import { atajoBloqueado, objetivoDeAtajoDesde } from './lib/radiografia/atajos.js';
import type { ComandoDeCamara, PropsEscena } from './components/radiografia/EscenaRadiografia.js';
import estilos from './components/radiografia/estilos.module.css';

const EscenaRadiografia = lazy(() => import('./components/radiografia/EscenaRadiografia.js'));

type PoseDeCamara = import('./components/radiografia/EscenaRadiografia.js').PoseSerializada;

interface VistaGuardada {
  readonly capasActivas: Readonly<Record<LayerId, boolean>>;
  readonly opacidadPorCapa: Readonly<Record<LayerId, number>>;
  readonly capaAislada: LayerId | null;
  readonly capaEnFoco: LayerId | null;
  readonly intensidadDeApertura: number;
  readonly separacion: number;
  readonly corteActivo: boolean;
  readonly posicionDeCorte: number;
  readonly seleccion: Seleccion;
  readonly busqueda: string;
  readonly filtroEvidencia: 'todas' | 'confirmadas' | 'no-confirmadas';
  readonly aislamientoRegion: string | null;
  readonly bucleActivo: string | null;
  readonly recorrido: { id: string; paso: number } | null;
  readonly reproduciendo: boolean;
  readonly opciones: OpcionesDeVecindad;
  readonly pose: PoseDeCamara | null;
}

const CAPAS_TODAS: Readonly<Record<LayerId, boolean>> = Object.fromEntries(CAPAS.map((capa) => [capa.id, true])) as Readonly<Record<LayerId, boolean>>;
const OPACIDAD_PLENA: Readonly<Record<LayerId, number>> = Object.fromEntries(CAPAS.map((capa) => [capa.id, 1])) as Readonly<Record<LayerId, number>>;

export default function App() {
  const [capasActivas, setCapasActivas] = useState<Readonly<Record<LayerId, boolean>>>(CAPAS_TODAS);
  const [opacidadPorCapa, setOpacidadPorCapa] = useState<Readonly<Record<LayerId, number>>>(OPACIDAD_PLENA);
  const [capaAislada, setCapaAislada] = useState<LayerId | null>(null);
  const [capaEnFoco, setCapaEnFoco] = useState<LayerId | null>(null);
  const [intensidadDeApertura, setIntensidadDeApertura] = useState(0);
  const [, setSeparacionAlAbrir] = useState<number | null>(null);
  const [separacion, setSeparacion] = useState(0);
  const [corteActivo, setCorteActivo] = useState(false);
  const [posicionDeCorte, setPosicionDeCorte] = useState(0);
  const [seleccion, setSeleccion] = useState<Seleccion>(null);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEvidencia, setFiltroEvidencia] = useState<'todas' | 'confirmadas' | 'no-confirmadas'>('todas');
  const [aislamientoRegion, setAislamientoRegion] = useState<string | null>(null);
  const [bucleActivo, setBucleActivo] = useState<string | null>(null);
  const [recorrido, setRecorrido] = useState<{ id: string; paso: number } | null>(null);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [velocidad, setVelocidad] = useState(1);
  const [bucle, setBucle] = useState(false);
  const [fin, setFin] = useState(false);
  const motor = useRef<EstadoDeMotor>(crearMotor());
  const [opciones, setOpciones] = useState<OpcionesDeVecindad>({ mostrarDependencias: true, mostrarConsumidores: true, mostrarAncestros: false });
  const [panelIzqPlegado, setPanelIzqPlegado] = useState(false);
  const [comandoDeCamara, setComandoDeCamara] = useState<ComandoDeCamara>({ tipo: 'iso', nonce: 1 });
  const [cargando, setCargando] = useState(true);
  const [focoEstricto, setFocoEstricto] = useState<FocoEstricto>(null);
  const [vistaGuardada, setVistaGuardada] = useState<VistaGuardada | null>(null);
  const [solicitudDePose, setSolicitudDePose] = useState(0);
  const [, setPoseGuardada] = useState<PoseDeCamara | null>(null);
  const [poseDeRetorno, setPoseDeRetorno] = useState<PoseDeCamara | null>(null);
  const destinoDeSolicitud = useRef<'foco' | 'aproximacion'>('foco');

  const vista: EstadoDeVista = useMemo(
    () => ({
      capasActivas,
      opacidadPorCapa,
      capaAislada,
      capaEnFoco,
      apertura: intensidadDeApertura,
      separacion,
      corte: { activo: corteActivo, posicion: posicionDeCorte },
      seleccion,
      busqueda,
      filtroEvidencia,
      aislamientoRegion,
      bucleActivo,
      recorrido,
      focoEstricto,
    }),
    [capasActivas, opacidadPorCapa, capaAislada, capaEnFoco, intensidadDeApertura, separacion, corteActivo, posicionDeCorte, seleccion, busqueda, filtroEvidencia, aislamientoRegion, bucleActivo, recorrido, focoEstricto]
  );

  const vecindad = useMemo(() => derivarVecindad(RADIOGRAFIA, vista, opciones), [vista, opciones]);

  const conteoPorCapa = useMemo(() => {
    const conteo = Object.fromEntries(CAPAS.map((capa) => [capa.id, { piezas: 0, aristas: 0 }])) as Record<LayerId, { piezas: number; aristas: number }>;
    for (const nodo of RADIOGRAFIA.nodos) {
      if (nodo.tipo === 'region') continue;
      for (const capa of nodo.capas) conteo[capa].piezas += 1;
    }
    for (const arista of RADIOGRAFIA.aristas) {
      for (const capa of arista.capas) conteo[capa].aristas += 1;
    }
    return conteo;
  }, []);

  const conteos = useMemo(() => {
    const piezasVisibles = RADIOGRAFIA.nodos.filter(
      (nodo) => nodo.tipo !== 'region' && nodo.capas.some((capa) => capasActivas[capa] && (capaAislada === null || capaAislada === capa))
    ).length;
    const aristasVisibles = RADIOGRAFIA.aristas.filter(
      (arista) =>
        arista.capas.some((capa) => capasActivas[capa] && (capaAislada === null || capaAislada === capa)) && aristaPasaElFiltro(arista, vista)
    ).length;
    return { piezas: piezasVisibles, aristas: aristasVisibles };
  }, [capasActivas, capaAislada, vista]);

  const recorridoActivo = useMemo(
    () => (recorrido !== null ? RADIOGRAFIA.recorridos.find((r) => r.id === recorrido.id) : undefined),
    [recorrido]
  );

  const datosDelPaso = useMemo(() => {
    if (recorridoActivo === undefined || recorrido === null) return null;
    const idx = Math.min(recorrido.paso, recorridoActivo.pasos.length - 1);
    const paso = recorridoActivo.pasos[idx];
    if (paso === undefined) return null;
    const arista = RADIOGRAFIA.aristas.find((a) => a.id === paso.arista);
    return { nota: `${paso.arista} · ${paso.nota}`, tipo: (arista?.tipo ?? null) as TipoDeRelacion | null };
  }, [recorrido, recorridoActivo]);

  const marcasDeContexto = useMemo(() => {
    if (recorridoActivo === undefined) return null;
    const extremos: ExtremosDePaso[] = [];
    for (const paso of recorridoActivo.pasos) {
      const arista = RADIOGRAFIA.aristas.find((a) => a.id === paso.arista);
      if (arista === undefined) return null;
      extremos.push({ desde: arista.desde, hacia: arista.hacia });
    }
    return cambiosDeContexto(extremos);
  }, [recorridoActivo]);

  const motivoDelPaso = useMemo(() => {
    if (recorridoActivo === undefined || recorrido === null) return null;
    const idx = Math.min(recorrido.paso, recorridoActivo.pasos.length - 1);
    const paso = recorridoActivo.pasos[idx];
    if (paso === undefined) return null;
    const arista = RADIOGRAFIA.aristas.find((a) => a.id === paso.arista);
    if (arista === undefined) return null;
    const motivos: string[] = [];
    if (marcasDeContexto !== null && marcasDeContexto[idx] === true) motivos.push('cambio de contexto');
    if (vecindad.aristas[arista.id]?.oculta === true) {
      motivos.push('relación oculta por el foco estricto');
    } else {
      const capaVisible = arista.capas.some((capa) => capasActivas[capa] && (capaAislada === null || capaAislada === capa));
      if (!capaVisible) motivos.push('capas de la relación no visibles');
      else if (!aristaPasaElFiltro(arista, vista)) motivos.push('relación fuera del filtro de evidencia');
    }
    return motivos.length > 0 ? motivos.join(' · ') : null;
  }, [recorrido, recorridoActivo, marcasDeContexto, vecindad, capasActivas, capaAislada, vista]);

  const alternarCapa = useCallback((capa: LayerId) => {
    setCapasActivas((previas) => ({ ...previas, [capa]: !previas[capa] }));
  }, []);

  const fijarOpacidad = useCallback((capa: LayerId, opacidad: number) => {
    setOpacidadPorCapa((previas) => ({ ...previas, [capa]: opacidad }));
  }, []);

  const aislarCapa = useCallback((capa: LayerId | null) => {
    setCapaAislada(capa);
  }, []);

  const aplicarPreset = useCallback((capasDelPreset: readonly LayerId[]) => {
    const nuevas = Object.fromEntries(CAPAS.map((capa) => [capa.id, capasDelPreset.includes(capa.id)])) as Record<LayerId, boolean>;
    setCapasActivas(nuevas);
    setCapaAislada(null);
  }, []);

  const volverDeFoco = useCallback(() => {
    const guardada = vistaGuardada;
    if (guardada !== null) {
      setCapasActivas(guardada.capasActivas);
      setOpacidadPorCapa(guardada.opacidadPorCapa);
      setCapaAislada(guardada.capaAislada);
      setCapaEnFoco(guardada.capaEnFoco);
      setIntensidadDeApertura(guardada.intensidadDeApertura);
      setSeparacionAlAbrir(null);
      setSeparacion(guardada.separacion);
      setCorteActivo(guardada.corteActivo);
      setPosicionDeCorte(guardada.posicionDeCorte);
      setSeleccion(guardada.seleccion);
      setBusqueda(guardada.busqueda);
      setFiltroEvidencia(guardada.filtroEvidencia);
      setAislamientoRegion(guardada.aislamientoRegion);
      setBucleActivo(guardada.bucleActivo);
      setRecorrido(guardada.recorrido);
      setReproduciendo(guardada.reproduciendo);
      setOpciones(guardada.opciones);
      const poseAGuardar = guardada.pose;
      if (poseAGuardar !== null) {
        setComandoDeCamara((previo) => ({ tipo: 'pose', nonce: previo.nonce + 1, pose: poseAGuardar }));
      }
      setVistaGuardada(null);
    }
    setFocoEstricto(null);
  }, [vistaGuardada]);

  const onPoseDisponible = useCallback((pose: PoseDeCamara) => {
    if (destinoDeSolicitud.current === 'aproximacion') {
      setPoseDeRetorno((previa) => previa ?? pose);
    } else {
      setPoseGuardada((previa) => previa ?? pose);
    }
  }, []);

  const cerrarApertura = useCallback(() => {
    setIntensidadDeApertura(0);
    setCapaEnFoco(null);
    setSeparacionAlAbrir((previaAlAbrir) => {
      if (previaAlAbrir !== null) setSeparacion(previaAlAbrir);
      return null;
    });
  }, []);

  const abrirAlrededorDe = useCallback(
    (capa: LayerId) => {
      if (capaEnFoco === capa) {
        cerrarApertura();
        return;
      }
      if (capaEnFoco === null) setSeparacionAlAbrir(separacion);
      setCapaEnFoco(capa);
      if (separacion === 0) setSeparacion(MINIMA_SEPARACION_LEGIBLE);
      setIntensidadDeApertura((previa) => (capaEnFoco === null ? 0.5 : previa));
    },
    [capaEnFoco, cerrarApertura, separacion]
  );

  const fijarIntensidadDeApertura = useCallback((valor: number) => {
    setIntensidadDeApertura(Math.min(1, Math.max(0, valor)));
  }, []);

  const activarRecorrido = useCallback((id: string | null) => {
    setRecorrido(id === null ? null : { id, paso: 0 });
    setReproduciendo(false);
    setFin(false);
    motor.current = crearMotor();
    if (id !== null) setBucleActivo(null);
  }, []);

  const saltarAPaso = useCallback(
    (indice: number) => {
      if (recorrido === null) return;
      const activo = RADIOGRAFIA.recorridos.find((r) => r.id === recorrido.id);
      if (activo === undefined) return;
      const destino = Math.min(Math.max(0, indice), activo.pasos.length - 1);
      motor.current = pausar(irAPaso(motor.current, destino, activo.pasos.length));
      setRecorrido({ ...recorrido, paso: destino });
      setReproduciendo(false);
      setFin(false);
    },
    [recorrido]
  );

  const buscarEnRecorrido = useCallback(
    (fraccionGlobal: number) => {
      if (recorrido === null) return;
      const activo = RADIOGRAFIA.recorridos.find((r) => r.id === recorrido.id);
      if (activo === undefined) return;
      const siguiente = pausar(buscar(motor.current, fraccionGlobal, activo.pasos.length));
      motor.current = siguiente;
      setRecorrido({ ...recorrido, paso: siguiente.paso });
      setReproduciendo(false);
      setFin(false);
    },
    [recorrido]
  );

  const alternarReproduccion = useCallback(() => {
    if (recorrido === null) return;
    const activo = RADIOGRAFIA.recorridos.find((r) => r.id === recorrido.id);
    if (activo === undefined) return;
    const total = activo.pasos.length;
    const estado = motor.current;
    const alFinal = estado.terminado || (estado.paso >= total - 1 && estado.fraccion >= 1);
    if (!reproduciendo && alFinal) {
      motor.current = reanudar(reiniciar(estado));
      setRecorrido({ ...recorrido, paso: 0 });
      setReproduciendo(true);
      setFin(false);
      return;
    }
    if (reproduciendo) {
      motor.current = pausar(estado);
      setReproduciendo(false);
    } else {
      motor.current = reanudar(estado);
      setReproduciendo(true);
    }
  }, [recorrido, reproduciendo]);

  const ultimoIdSincronizado = useRef<string | null>(null);
  useEffect(() => {
    const id = recorrido?.id ?? null;
    if (ultimoIdSincronizado.current === id) return;
    ultimoIdSincronizado.current = id;
    const activo = id === null ? undefined : RADIOGRAFIA.recorridos.find((r) => r.id === id);
    if (activo === undefined) {
      motor.current = crearMotor();
    } else {
      const destino = Math.min(Math.max(0, recorrido?.paso ?? 0), activo.pasos.length - 1);
      motor.current = irAPaso(crearMotor(), destino, activo.pasos.length);
      if (reproduciendo) motor.current = reanudar(motor.current);
    }
    setFin(false);
  }, [recorrido, reproduciendo]);

  const onAcontecimientoDeEscena = useCallback((paso: number) => {
    setRecorrido((previo) => (previo === null ? previo : { ...previo, paso }));
  }, []);

  const onFinDeRecorrido = useCallback(() => {
    setReproduciendo(false);
    setFin(true);
  }, []);

  const acercarseAPieza = useCallback(() => {
    if (seleccion?.tipo !== 'nodo') return;
    if (poseDeRetorno === null) {
      destinoDeSolicitud.current = 'aproximacion';
      setSolicitudDePose((previa) => previa + 1);
    }
    setComandoDeCamara((previo) => ({ tipo: 'encuadre-pieza', nonce: previo.nonce + 1 }));
  }, [seleccion, poseDeRetorno]);

  const salirDelAcercamiento = useCallback(() => {
    const pose = poseDeRetorno;
    setPoseDeRetorno(null);
    if (pose !== null) {
      setComandoDeCamara((previo) => ({ tipo: 'pose', nonce: previo.nonce + 1, pose }));
    }
  }, [poseDeRetorno]);

  const alternarAcercamiento = useCallback(() => {
    if (poseDeRetorno !== null) {
      salirDelAcercamiento();
      return;
    }
    acercarseAPieza();
  }, [poseDeRetorno, salirDelAcercamiento, acercarseAPieza]);

  const ejecutarComandoDeCamara = useCallback((tipo: ComandoDeCamara['tipo']) => {
    setComandoDeCamara((previo) => ({ tipo, nonce: previo.nonce + 1 }));
  }, []);

  useEffect(() => {
    const alPulsarTecla = (evento: KeyboardEvent) => {
      const destino = evento.target instanceof HTMLElement ? objetivoDeAtajoDesde(evento.target) : null;
      if (atajoBloqueado(destino)) return;
      if (evento.key === 'Escape') {
        if (focoEstricto !== null) {
          volverDeFoco();
          return;
        }
        if (poseDeRetorno !== null) {
          salirDelAcercamiento();
          return;
        }
        setSeleccion(null);
        setBucleActivo(null);
        setRecorrido(null);
        setReproduciendo(false);
        cerrarApertura();
        return;
      }
      if (evento.key === 'r' || evento.key === 'R') ejecutarComandoDeCamara('iso');
      if (evento.key === 'p' || evento.key === 'P') ejecutarComandoDeCamara('planta');
      if (evento.key === 'a' || evento.key === 'A') ejecutarComandoDeCamara('alzado');
      if (evento.key === 'l' || evento.key === 'L') ejecutarComandoDeCamara('lateral');
      if (evento.key === 'f' || evento.key === 'F') ejecutarComandoDeCamara('encuadre');
      if (evento.key === 'e' || evento.key === 'E') setSeparacion((previa) => (previa > 0.5 ? 0 : 1));
      if (evento.key === 'c' || evento.key === 'C') alternarAcercamiento();
    };
    window.addEventListener('keydown', alPulsarTecla);
    return () => window.removeEventListener('keydown', alPulsarTecla);
  }, [ejecutarComandoDeCamara, focoEstricto, volverDeFoco, poseDeRetorno, salirDelAcercamiento, alternarAcercamiento]);

  const exportarEstado = useCallback(() => {
    const activas = CAPAS.filter((capa) => capasActivas[capa.id]).map((capa) => capa.id);
    const partes = ['v=2', `capas=${activas.join(',')}`, `sep=${separacion.toFixed(2)}`];
    if (corteActivo) partes.push(`corte=${posicionDeCorte}`);
    if (seleccion !== null) partes.push(`sel=${seleccion.tipo}:${seleccion.id}`);
    if (capaEnFoco !== null) partes.push(`foco=${capaEnFoco}`);
    if (capaEnFoco !== null && intensidadDeApertura > 0) partes.push(`apertura=${intensidadDeApertura.toFixed(2)}`);
    if (focoEstricto !== null && seleccion?.tipo === 'arista') partes.push(`modo=${focoEstricto}`);
    const hash = partes.join('&');
    window.history.replaceState(null, '', `#${hash}`);
    void navigator.clipboard?.writeText(`${window.location.origin}${window.location.pathname}#${hash}`);
  }, [capasActivas, separacion, corteActivo, posicionDeCorte, seleccion, capaEnFoco, intensidadDeApertura, focoEstricto]);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash.length === 0) return;
    const parametros = new URLSearchParams(hash);
    const capasParam = parametros.get('capas');
    if (capasParam !== null) {
      const activas = new Set(capasParam.split(',').filter(Boolean));
      setCapasActivas(Object.fromEntries(CAPAS.map((capa) => [capa.id, activas.has(capa.id)])) as Record<LayerId, boolean>);
    }
    const sep = parametros.get('sep');
    if (sep !== null) setSeparacion(Math.min(1, Math.max(0, Number(sep) || 0)));
    const corte = parametros.get('corte');
    if (corte !== null) {
      setCorteActivo(true);
      setPosicionDeCorte(Number(corte) || 0);
    }
    const sel = parametros.get('sel');
    if (sel !== null) {
      const [tipo, id] = sel.split(':');
      if ((tipo === 'nodo' || tipo === 'arista') && id !== undefined) setSeleccion({ tipo, id });
    }
    const modo = parametros.get('modo');
    if ((modo === 'solo' || modo === 'contexto') && sel !== null && sel.split(':')[0] === 'arista') {
      setFocoEstricto(modo);
    }
    const foco = parametros.get('foco');
    const apertura = parametros.get('apertura');
    if (foco !== null && CAPAS.some((capa) => capa.id === foco)) {
      setCapaEnFoco(foco as LayerId);
      if (apertura !== null) {
        const valor = Math.min(1, Math.max(0, Number(apertura) || 0));
        setIntensidadDeApertura(valor);
        if (valor > 0) {
          const sepParam = parametros.get('sep');
          const sepValor = sepParam !== null ? Math.min(1, Math.max(0, Number(sepParam) || 0)) : null;
          if (sepValor === 0) {
            setSeparacionAlAbrir(0);
            setSeparacion(MINIMA_SEPARACION_LEGIBLE);
          }
        }
      }
    }
  }, []);

  const tituloDeVista = useMemo(() => {
    const partes: string[] = [];
    partes.push(separacion > 0 ? 'explotada' : 'fusionada');
    if (capaEnFoco !== null) partes.push('apertura local');
    if (focoEstricto !== null) partes.push(focoEstricto === 'solo' ? 'foco: solo conexión' : 'foco: contexto tenue');
    if (corteActivo) partes.push('corte');
    if (aislamientoRegion !== null) {
      const region = RADIOGRAFIA.nodos.find((nodo) => nodo.id === aislamientoRegion);
      if (region !== undefined) partes.push(`ámbito: ${region.etiqueta.toLowerCase()}`);
    }
    return partes.join(' · ');
  }, [separacion, corteActivo, aislamientoRegion, capaEnFoco, focoEstricto]);

  const propsDeEscena: Omit<PropsEscena, 'onListo'> = useMemo(
    () => ({
      radiografia: RADIOGRAFIA,
      vista,
      vecindad,
      opciones,
      acercamientoActivo: poseDeRetorno !== null,
      comandoDeCamara,
      reproduccion:
        recorrido === null
          ? null
          : {
              motor,
              velocidad,
              bucle,
              onAcontecimiento: onAcontecimientoDeEscena,
              onFin: onFinDeRecorrido,
            },
      onSeleccionar: setSeleccion,
      onFocarCapa: abrirAlrededorDe,
      onVistaAplicada: () => undefined,
      solicitudDePose,
      onPoseDisponible,
    }),
    [vista, vecindad, opciones, poseDeRetorno, comandoDeCamara, recorrido, velocidad, bucle, abrirAlrededorDe, solicitudDePose, onPoseDisponible, onAcontecimientoDeEscena, onFinDeRecorrido]
  );

  return (
    <div className={estilos.raiz}>
      <Cabecera
        tituloDeVista={tituloDeVista}
        contexto={RADIOGRAFIA.contexto}
        cargando={cargando}
        panelIzqPlegado={panelIzqPlegado}
        haySeleccion={seleccion !== null}
        onAlternarPanelIzq={() => setPanelIzqPlegado((previo) => !previo)}
        hayCapaEnFoco={capaEnFoco !== null}
        hayPiezaSeleccionada={seleccion?.tipo === 'nodo'}
        acercamientoActivo={poseDeRetorno !== null}
        onAcercarseAPieza={alternarAcercamiento}
        onVistaDeCamara={ejecutarComandoDeCamara}
        onExportarEstado={exportarEstado}
      />
      <div className={estilos.cuerpo}>
        <aside className={`${estilos.panelIzq} ${estilos.scrollFino} ${panelIzqPlegado ? estilos.panelIzqPlegado : ''}`}>
          <PanelCapas
            radiografia={RADIOGRAFIA}
            vista={vista}
            conteoPorCapa={conteoPorCapa}
            onAlternarCapa={alternarCapa}
            onFijarOpacidad={fijarOpacidad}
            onAislarCapa={aislarCapa}
            onAplicarPreset={aplicarPreset}
            onAbrirAlrededor={abrirAlrededorDe}
            onBuscar={setBusqueda}
            onFiltroDeEvidencia={setFiltroEvidencia}
            onSeleccionarBucle={(id) => {
              setBucleActivo(id);
              if (id !== null) {
                setRecorrido(null);
                setReproduciendo(false);
              }
            }}
            onActivarRecorrido={activarRecorrido}
            onAislarRegion={(id) => setAislamientoRegion(id)}
          />
        </aside>
        <main className={estilos.lienzo}>
          <Suspense fallback={<div className={estilos.fallbackWebgl}>cargando el lienzo 3D…</div>}>
            <EscenaRadiografia {...propsDeEscena} onFocarCapa={abrirAlrededorDe} onListo={() => setCargando(false)} />
          </Suspense>
          <div className={estilos.overlayLienzo}>
            <div className={estilos.ayudaTeclas}>
              <kbd>R</kbd> isométrica · <kbd>P</kbd> planta · <kbd>A</kbd> alzado · <kbd>L</kbd> lateral · <kbd>F</kbd> encuadrar ·{' '}
              <kbd>C</kbd> acercarse a la pieza · <kbd>E</kbd> láminas · <kbd>Esc</kbd> soltar
            </div>
            {focoEstricto !== null && seleccion?.tipo === 'arista' ? (
              (() => {
                const aristaSel = RADIOGRAFIA.aristas.find((a) => a.id === seleccion?.id);
                const capasVisiblesDeLaArista = aristaSel !== undefined && aristaSel.capas.some((capa) => capasActivas[capa] && (capaAislada === null || capaAislada === capa));
                const fueraDeFiltro = aristaSel !== undefined && (!aristaPasaElFiltro(aristaSel, vista) || !capasVisiblesDeLaArista);
                return fueraDeFiltro ? (
                  <div className={estilos.ayudaTeclas} style={{ color: '#E8785F' }}>
                    foco estricto: la relación se muestra temporalmente fuera de filtro
                  </div>
                ) : null;
              })()
            ) : null}
            {poseDeRetorno !== null ? (
              <div className={estilos.ayudaTeclas} style={{ color: '#83C5AE' }}>
                acercamiento a la pieza activo · Esc o C vuelve exactamente a la vista anterior
              </div>
            ) : null}
            {capaEnFoco !== null ? (
              <div className={estilos.ayudaTeclas} style={{ color: CAPA_POR_ID[capaEnFoco].color }}>
                lámina enfocada: {capaEnFoco} · {CAPA_POR_ID[capaEnFoco].nombre} · apertura {(intensidadDeApertura * 100).toFixed(0)}%
              </div>
            ) : null}
            {capaAislada !== null ? (
              <div className={estilos.ayudaTeclas} style={{ color: CAPA_POR_ID[capaAislada].color }}>
                capa aislada: {capaAislada} · {CAPA_POR_ID[capaAislada].nombre}
              </div>
            ) : null}
          </div>
        </main>
      </div>
      <FranjaInferior
        radiografia={RADIOGRAFIA}
        vista={vista}
        conteos={conteos}
        player={{
          motor,
          activo: recorrido !== null,
          etiqueta: recorridoActivo?.etiqueta ?? null,
          paso: recorrido?.paso ?? 0,
          total: recorridoActivo?.pasos.length ?? 0,
          nota: datosDelPaso?.nota ?? null,
          tipo: datosDelPaso?.tipo ?? null,
          motivo: motivoDelPaso,
          reproduciendo,
          velocidad,
          bucle,
          fin,
          onAlternarReproduccion: alternarReproduccion,
          onReiniciar: () => saltarAPaso(0),
          onPasoAnterior: () => saltarAPaso((recorrido?.paso ?? 0) - 1),
          onPasoSiguiente: () => saltarAPaso((recorrido?.paso ?? 0) + 1),
          onSeek: buscarEnRecorrido,
          onVelocidad: (valor) => setVelocidad(Math.min(2, Math.max(0.25, valor))),
          onBucle: setBucle,
        }}
        onSeparacion={setSeparacion}
        onIntensidadDeApertura={fijarIntensidadDeApertura}
        onCerrarApertura={cerrarApertura}
        onCorte={setCorteActivo}
        onPosicionDeCorte={setPosicionDeCorte}
      />
    </div>
  );
}
