
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { GizmoHelper, GizmoViewport, Grid, Html, Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

import type { Arista, LayerId, Nodo, PosicionLogica, Radiografia } from '../../lib/radiografia/modelo.js';
import { CAPA_POR_ID, CAPAS } from '../../lib/radiografia/capas.js';
import {
  INDICE_DE_CAPA,
  cruzaElPlano,
  desplazamientoDeCarril,
  guiasDeRegistroDe,
  puntoDeCorte,
  puntoDeFlecha,
  puntoEnLaCaja,
  posicionProyectada,
  puntosDeArista,
  yDeLamina,
  type Apertura,
  type Punto,
} from '../../lib/radiografia/geometria.js';
import {
  COLOR_COBRE,
  COLOR_ENTRADA,
  COLOR_MENTA,
  COLOR_SALIDA,
  aristaPasaElFiltro,
  proyeccionesDeArista,
  vecinasDePieza,
  type EstadoDeVista,
  type OpcionesDeVecindad,
  type Seleccion,
  type Vecindad,
} from '../../lib/radiografia/vista.js';
import { MARGEN_DE_APROXIMACION, POSE_FIJA_POR_VISTA, poseDeEncuadre, type Pantalla, type PoseDeCamaraPura } from '../../lib/radiografia/encuadres.js';
import { avanceDeCamara } from '../../lib/radiografia/movimientoReducido.js';
import type { EstadoDeMotor } from '../../lib/radiografia/motionTrace.js';
import MotionTrace3D, { type PasoDeTrayecto } from './MotionTrace3D.js';
import {
  LIMITE_ETIQUETAS_ZOOM,
  PRIORIDAD_FORZADA,
  PRIORIDAD_NORMAL,
  PRIORIDAD_SELECCIONADA,
  ZOOM_DE_LECTURA,
  baseDeVista,
  proyectarAPantalla,
  rectDeEtiqueta,
  resolverEtiquetasLegibles,
} from '../../lib/radiografia/etiquetas.js';
import estilos from './estilos.module.css';

export interface PoseSerializada {
  readonly posicion: readonly [number, number, number];
  readonly objetivo: readonly [number, number, number];
  readonly zoom: number;
}

export interface ComandoDeCamara {
  readonly tipo: 'reset' | 'planta' | 'alzado' | 'lateral' | 'iso' | 'encuadre' | 'encuadre-capa' | 'encuadre-pieza' | 'pose';
  readonly nonce: number;
  readonly pose?: PoseSerializada;
}

export interface ReproduccionEnEscena {
  readonly motor: React.MutableRefObject<EstadoDeMotor>;
  readonly velocidad: number;
  readonly bucle: boolean;
  readonly onAcontecimiento: (paso: number) => void;
  readonly onFin: () => void;
}

export interface PropsEscena {
  readonly radiografia: Radiografia;
  readonly vista: EstadoDeVista;
  readonly vecindad: Vecindad;
  readonly opciones: OpcionesDeVecindad;
  readonly acercamientoActivo: boolean;
  readonly comandoDeCamara: ComandoDeCamara;
  readonly reproduccion: ReproduccionEnEscena | null;
  readonly onSeleccionar: (seleccion: Seleccion) => void;
  readonly onFocarCapa: (capa: LayerId) => void;
  readonly onVistaAplicada: () => void;
  readonly solicitudDePose: number;
  readonly onPoseDisponible: (pose: PoseSerializada) => void;
  readonly onListo: () => void;
}

const COLOR_BASE_PIEZA = '#242d35';
const COLOR_CONTORNO = '#55636e';
const COLOR_POR_TIPO: Readonly<Record<string, string>> = {
  'actor-llm': '#E88FB8',
  modulo: '#A9B4BB',
  contrato: '#B08CE0',
  dato: '#5FD9C0',
  region: '#D9A16B',
};
const COLOR_GUIA_REGISTRO = '#83c5ae';
const COLOR_FRONTERA = '#E8785F';
const OPACIDAD_ATENUADA = 0.22;

const VELOCIDAD_DE_GIRO = 0.55;
const AMORTIGUACION_DE_GIRO = 0.12;
const ZOOM_MINIMO = 2.5;
const ZOOM_MAXIMO = ZOOM_DE_LECTURA;

interface ControlesOrbitales {
  target: THREE.Vector3;
  update: () => void;
}

function comoPunto(p: { x: number; y: number; z: number }): Punto {
  return { x: p.x, y: p.y, z: p.z };
}

function suavizar(t: number): number {
  return t * t * (3 - 2 * t);
}

function useMovimientoReducido(): boolean {
  const [reducido, setReducido] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const consulta = window.matchMedia('(prefers-reduced-motion: reduce)');
    const alCambiar = (evento: MediaQueryListEvent) => setReducido(evento.matches);
    consulta.addEventListener('change', alCambiar);
    return () => consulta.removeEventListener('change', alCambiar);
  }, []);

  return reducido;
}

interface PoseDeCamara {
  posicion: THREE.Vector3;
  objetivo: THREE.Vector3;
  zoom: number;
}

function aPose(pura: PoseDeCamaraPura): PoseDeCamara {
  return {
    posicion: new THREE.Vector3(pura.posicion[0], pura.posicion[1], pura.posicion[2]),
    objetivo: new THREE.Vector3(pura.objetivo[0], pura.objetivo[1], pura.objetivo[2]),
    zoom: pura.zoom,
  };
}

function posePara(
  tipo: ComandoDeCamara['tipo'],
  encuadre: { centro: Punto; tamano: Punto } | null,
  encuadreDeCapa: { centro: Punto; tamano: Punto } | null,
  encuadreDeAproximacion: { centro: Punto; tamano: Punto } | null,
  tamañoPantalla: Pantalla,
  pose: PoseSerializada | undefined,
): PoseDeCamara {
  if (tipo === 'pose' && pose !== undefined) {
    return {
      posicion: new THREE.Vector3(pose.posicion[0], pose.posicion[1], pose.posicion[2]),
      objetivo: new THREE.Vector3(pose.objetivo[0], pose.objetivo[1], pose.objetivo[2]),
      zoom: pose.zoom,
    };
  }
  if (tipo === 'encuadre-pieza' && encuadreDeAproximacion !== null) {
    return aPose(poseDeEncuadre(encuadreDeAproximacion, tamañoPantalla, 'iso', MARGEN_DE_APROXIMACION));
  }
  const vistaPlana: 'aerea' | 'frente' | 'lateral' | null =
    tipo === 'planta' ? 'aerea' : tipo === 'alzado' ? 'frente' : tipo === 'lateral' ? 'lateral' : null;
  if (vistaPlana !== null && encuadreDeCapa !== null) {
    return aPose(poseDeEncuadre(encuadreDeCapa, tamañoPantalla, vistaPlana));
  }
  if (tipo === 'encuadre-capa' && encuadreDeCapa !== null) {
    return aPose(poseDeEncuadre(encuadreDeCapa, tamañoPantalla));
  }
  if (tipo === 'encuadre' && encuadre !== null) {
    return aPose(poseDeEncuadre(encuadre, tamañoPantalla));
  }
  const fija = POSE_FIJA_POR_VISTA[tipo === 'reset' ? 'iso' : (tipo as 'planta' | 'alzado' | 'lateral' | 'iso')];
  return aPose(fija);
}

function RigCamara({
  comando,
  encuadre,
  encuadreDeCapa,
  encuadreDeAproximacion,
  solicitudDePose,
  reducido,
  onPoseDisponible,
  onAplicada,
}: {
  comando: ComandoDeCamara;
  encuadre: { centro: Punto; tamano: Punto } | null;
  encuadreDeCapa: { centro: Punto; tamano: Punto } | null;
  encuadreDeAproximacion: { centro: Punto; tamano: Punto } | null;
  solicitudDePose: number;
  reducido: boolean;
  onPoseDisponible: (pose: PoseSerializada) => void;
  onAplicada: () => void;
}) {
  const camara = useThree((estado) => estado.camera) as THREE.OrthographicCamera;
  const controles = useThree((estado) => estado.controls) as ControlesOrbitales | null;
  const tamaño = useThree((estado) => estado.size);
  const encuadreRef = useRef<{ centro: Punto; tamano: Punto } | null>(encuadre);
  useEffect(() => {
    encuadreRef.current = encuadre;
  }, [encuadre]);
  const encuadreDeCapaRef = useRef<{ centro: Punto; tamano: Punto } | null>(encuadreDeCapa);
  useEffect(() => {
    encuadreDeCapaRef.current = encuadreDeCapa;
  }, [encuadreDeCapa]);
  const encuadreDeAproximacionRef = useRef<{ centro: Punto; tamano: Punto } | null>(encuadreDeAproximacion);
  useEffect(() => {
    encuadreDeAproximacionRef.current = encuadreDeAproximacion;
  }, [encuadreDeAproximacion]);

  useEffect(() => {
    if (solicitudDePose === 0 || controles === null) return;
    onPoseDisponible({
      posicion: [camara.position.x, camara.position.y, camara.position.z],
      objetivo: [controles.target.x, controles.target.y, controles.target.z],
      zoom: camara.zoom,
    });
  }, [solicitudDePose, controles, camara, onPoseDisponible]);
  const animacion = useRef<{
    desdePos: THREE.Vector3;
    hastaPos: THREE.Vector3;
    desdeObj: THREE.Vector3;
    hastaObj: THREE.Vector3;
    desdeZoom: number;
    hastaZoom: number;
    t: number;
  } | null>(null);

  useEffect(() => {
    if (controles === null) return;
    const pose = posePara(comando.tipo, encuadreRef.current, encuadreDeCapaRef.current, encuadreDeAproximacionRef.current, tamaño, comando.pose);
    animacion.current = {
      desdePos: camara.position.clone(),
      hastaPos: pose.posicion,
      desdeObj: controles.target.clone(),
      hastaObj: pose.objetivo,
      desdeZoom: camara.zoom,
      hastaZoom: pose.zoom,
      t: 0,
    };
  }, [comando.nonce, comando.tipo, controles, tamaño, camara]);

  useFrame((_, delta) => {
    const anim = animacion.current;
    if (anim === null || controles === null) return;
    const avance = avanceDeCamara(reducido, anim.t, delta);
    anim.t = avance;
    const k = suavizar(avance);
    camara.position.lerpVectors(anim.desdePos, anim.hastaPos, k);
    controles.target.lerpVectors(anim.desdeObj, anim.hastaObj, k);
    camara.zoom = anim.desdeZoom + (anim.hastaZoom - anim.desdeZoom) * k;
    camara.updateProjectionMatrix();
    controles.update();
    if (avance >= 1) {
      animacion.current = null;
      onAplicada();
    }
  });

  return null;
}

interface CandidataDeEtiqueta {
  readonly clave: string;
  readonly texto: string;
  readonly prioridad: number;
  readonly ancla: Punto;
}

function ResolverDeEtiquetas({
  candidatas,
  visibles,
}: {
  candidatas: readonly CandidataDeEtiqueta[];
  visibles: React.RefObject<ReadonlySet<string>>;
}) {
  const camara = useThree((estado) => estado.camera) as THREE.OrthographicCamera;
  const controles = useThree((estado) => estado.controls) as ControlesOrbitales | null;
  const tamaño = useThree((estado) => estado.size);
  useFrame(() => {
    if (controles === null) {
      visibles.current = new Set();
      return;
    }
    const zoom = camara.zoom;
    const direccion: readonly [number, number, number] = [
      camara.position.x - controles.target.x,
      camara.position.y - controles.target.y,
      camara.position.z - controles.target.z,
    ];
    if (direccion[0] === 0 && direccion[1] === 0 && direccion[2] === 0) {
      visibles.current = new Set();
      return;
    }
    const base = baseDeVista(direccion);
    const objetivo = { x: controles.target.x, y: controles.target.y, z: controles.target.z };
    const enJuego = candidatas.filter((c) => c.prioridad > PRIORIDAD_NORMAL || zoom >= LIMITE_ETIQUETAS_ZOOM);
    visibles.current = resolverEtiquetasLegibles(
      enJuego.map((c) => ({
        clave: c.clave,
        prioridad: c.prioridad,
        rect: rectDeEtiqueta(proyectarAPantalla(c.ancla, objetivo, base, zoom, tamaño), c.texto),
      })),
    );
  }, -2);
  return null;
}

function EtiquetaPieza({
  posicion,
  texto,
  tipo,
  forzada,
  contorno,
  clave,
  visibles,
}: {
  posicion: Punto;
  texto: string;
  tipo: string;
  forzada: boolean;
  contorno: string | null;
  clave: string;
  visibles: React.RefObject<ReadonlySet<string>>;
}) {
  const referencia = useRef<HTMLDivElement | null>(null);
  useFrame(() => {
    const nodo = referencia.current;
    if (nodo === null) return;
    nodo.style.opacity = visibles.current.has(clave) ? '1' : '0';
  });
  const clase = [estilos.etiquetaNodo, forzada && contorno === COLOR_MENTA ? estilos.etiquetaNodoSeleccionada : '', forzada && contorno === COLOR_COBRE ? estilos.etiquetaNodoBuscada : '']
    .filter(Boolean)
    .join(' ');
  return (
    <group position={[posicion.x, posicion.y, posicion.z]}>
      <Html zIndexRange={[30, 10]} wrapperClass="etiqueta-flotante">
        <div ref={referencia} className={clase} style={{ transition: 'opacity 0.2s ease' }}>
          <span style={{ color: COLOR_POR_TIPO[tipo] ?? COLOR_CONTORNO }}>●</span> {texto}
        </div>
      </Html>
    </group>
  );
}

function EtiquetaFija({
  posicion,
  texto,
  clase,
  onClick,
  amplitud,
  ocultarEnAproximacion,
  acercamientoActivo,
}: {
  posicion: Punto;
  texto: string;
  clase: string;
  onClick?: () => void;
  amplitud?: boolean;
  ocultarEnAproximacion?: boolean;
  acercamientoActivo: boolean;
}) {
  const referencia = useRef<HTMLDivElement | null>(null);
  const camara = useThree((estado) => estado.camera) as THREE.OrthographicCamera;
  useFrame(() => {
    const nodo = referencia.current;
    if (nodo === null) return;
    const visiblePorZoom = amplitud !== true || camara.zoom < LIMITE_ETIQUETAS_ZOOM;
    const visiblePorAproximacion = ocultarEnAproximacion !== true || !acercamientoActivo;
    nodo.style.opacity = visiblePorZoom && visiblePorAproximacion ? '1' : '0';
  });
  return (
    <group position={[posicion.x, posicion.y, posicion.z]}>
      <Html zIndexRange={[20, 5]} wrapperClass="etiqueta-flotante">
        <div
          ref={referencia}
          className={clase}
          onClick={onClick}
          style={{ transition: 'opacity 0.2s ease', ...(onClick !== undefined ? { cursor: 'pointer' } : undefined) }}
        >
          {texto}
        </div>
      </Html>
    </group>
  );
}

function Pieza({
  nodo,
  centro,
  tamano,
  opacidad,
  contorno,
  seleccionada,
  etiquetaForzada,
  recortes,
  clave,
  visibles,
  onSeleccionar,
  onHover,
}: {
  nodo: Nodo;
  centro: Punto;
  tamano: { dx: number; dy: number; dz: number };
  opacidad: number;
  contorno: string;
  seleccionada: boolean;
  etiquetaForzada: boolean;
  recortes: THREE.Plane[];
  clave: string;
  visibles: React.RefObject<ReadonlySet<string>>;
  onSeleccionar: (id: string) => void;
  onHover: (id: string | null) => void;
}) {
  const geometriaDeCaja = useMemo(() => new THREE.BoxGeometry(tamano.dx, tamano.dy, tamano.dz), [tamano.dx, tamano.dy, tamano.dz]);
  const geometriaDeContorno = useMemo(() => new THREE.EdgesGeometry(geometriaDeCaja), [geometriaDeCaja]);
  const tamanoHalo = { dx: tamano.dx * 1.16, dy: tamano.dy * 1.35, dz: tamano.dz * 1.16 };
  const geometriaDeHalo = useMemo(() => new THREE.BoxGeometry(tamanoHalo.dx, tamanoHalo.dy, tamanoHalo.dz), [tamanoHalo.dx, tamanoHalo.dy, tamanoHalo.dz]);
  useEffect(() => {
    return () => {
      geometriaDeCaja.dispose();
      geometriaDeContorno.dispose();
      geometriaDeHalo.dispose();
    };
  }, [geometriaDeCaja, geometriaDeContorno, geometriaDeHalo]);

  return (
    <group position={[centro.x, centro.y, centro.z]}>
      <mesh
        geometry={geometriaDeCaja}
        onClick={(evento: ThreeEvent<MouseEvent>) => {
          evento.stopPropagation();
          onSeleccionar(nodo.id);
        }}
        onPointerOver={(evento: ThreeEvent<PointerEvent>) => {
          evento.stopPropagation();
          onHover(nodo.id);
        }}
        onPointerOut={() => onHover(null)}
      >
        <meshLambertMaterial
          color={COLOR_BASE_PIEZA}
          transparent
          opacity={opacidad}
          clippingPlanes={recortes}
          depthWrite={opacidad > 0.5}
        />
      </mesh>
      <lineSegments geometry={geometriaDeContorno}>
        <lineBasicMaterial color={contorno} transparent opacity={Math.min(1, opacidad * 1.6)} clippingPlanes={recortes} />
      </lineSegments>
      {seleccionada ? (
        <mesh geometry={geometriaDeHalo}>
          <meshBasicMaterial color={COLOR_MENTA} transparent opacity={0.14} clippingPlanes={recortes} depthWrite={false} />
        </mesh>
      ) : null}
      <EtiquetaPieza
        posicion={{ x: 0, y: tamano.dy / 2 + 0.35, z: 0 }}
        texto={nodo.etiqueta}
        tipo={nodo.tipo}
        forzada={seleccionada || etiquetaForzada}
        contorno={seleccionada ? COLOR_MENTA : null}
        clave={clave}
        visibles={visibles}
      />
    </group>
  );
}

export interface TramoDeArista {
  readonly arista: Arista;
  readonly clave: string;
  readonly capa: LayerId | null;
  readonly puntos: Punto[];
  readonly color: string;
  readonly ancho: number;
  readonly opacidad: number;
  readonly discontinua: 'solido' | 'trazo' | 'punto';
  readonly flecha: boolean;
  readonly numero: number | null;
  readonly cruzada: boolean;
  readonly puntoDeCruce: Punto | null;
  readonly carriles: readonly { puntos: Punto[]; color: string; opacidad: number }[];
  readonly fronteraDesde: boolean;
  readonly fronteraHacia: boolean;
}

function Relacion({ tramo, recortes, onSeleccionar, onHover }: { tramo: TramoDeArista; recortes: THREE.Plane[]; onSeleccionar: (id: string) => void; onHover: (id: string | null) => void }) {
  const { arista } = tramo;
  const puntosVector = useMemo(() => tramo.puntos.map((p) => new THREE.Vector3(p.x, p.y, p.z)), [tramo.puntos]);
  const curva = useMemo(() => {
    if (puntosVector.length === 2) {
      return new THREE.LineCurve3(puntosVector[0], puntosVector[1]);
    }
    return new THREE.CatmullRomCurve3(puntosVector);
  }, [puntosVector]);
  const geometriaDeTubo = useMemo(() => new THREE.TubeGeometry(curva, Math.min(tramo.puntos.length, 24), 0.42, 6, false), [curva, tramo.puntos.length]);
  useEffect(() => {
    return () => geometriaDeTubo.dispose();
  }, [geometriaDeTubo]);
  const { punto, tangente } = useMemo(() => puntoDeFlecha(tramo.puntos, 0.88), [tramo.puntos]);
  const quaternion = useMemo(() => {
    const destino = new THREE.Vector3(tangente.x, tangente.y, tangente.z).normalize();
    return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), destino);
  }, [tangente]);
  const puntoMedio = useMemo(() => puntoDeFlecha(tramo.puntos, 0.5).punto, [tramo.puntos]);
  const dashProps =
    tramo.discontinua === 'trazo'
      ? { dashed: true, dashSize: 0.55, gapSize: 0.32 }
      : tramo.discontinua === 'punto'
        ? { dashed: true, dashSize: 0.16, gapSize: 0.24 }
        : { dashed: false };

  return (
    <group>
      <mesh
        geometry={geometriaDeTubo}
        onClick={(evento: ThreeEvent<MouseEvent>) => {
          evento.stopPropagation();
          onSeleccionar(arista.id);
        }}
        onPointerOver={(evento: ThreeEvent<PointerEvent>) => {
          evento.stopPropagation();
          onHover(null);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        <meshBasicMaterial transparent opacity={0} depthWrite={false} clippingPlanes={recortes} />
      </mesh>
      <Line points={puntosVector} color={tramo.color} lineWidth={tramo.ancho} transparent opacity={tramo.opacidad} clippingPlanes={recortes.length > 0 ? recortes : undefined} {...dashProps} />
      {tramo.carriles.map((carril, indice) => (
        <Line
          key={`carril-${indice}`}
          points={carril.puntos.map((p) => new THREE.Vector3(p.x, p.y, p.z))}
          color={carril.color}
          lineWidth={Math.max(tramo.ancho * 0.55, 0.6)}
          transparent
          opacity={carril.opacidad}
          clippingPlanes={recortes.length > 0 ? recortes : undefined}
          {...dashProps}
        />
      ))}
      {tramo.fronteraDesde ? (
        <mesh position={[tramo.puntos[0].x, tramo.puntos[0].y, tramo.puntos[0].z]}>
          <ringGeometry args={[0.5, 0.72, 16]} />
          <meshBasicMaterial color={COLOR_FRONTERA} transparent opacity={Math.min(1, tramo.opacidad + 0.3)} side={THREE.DoubleSide} clippingPlanes={recortes} />
        </mesh>
      ) : null}
      {tramo.fronteraHacia ? (
        <mesh position={[tramo.puntos[tramo.puntos.length - 1].x, tramo.puntos[tramo.puntos.length - 1].y, tramo.puntos[tramo.puntos.length - 1].z]}>
          <ringGeometry args={[0.5, 0.72, 16]} />
          <meshBasicMaterial color={COLOR_FRONTERA} transparent opacity={Math.min(1, tramo.opacidad + 0.3)} side={THREE.DoubleSide} clippingPlanes={recortes} />
        </mesh>
      ) : null}
      {tramo.flecha ? (
        <mesh position={[punto.x, punto.y, punto.z]} quaternion={quaternion}>
          <coneGeometry args={[0.34, 0.9, 6]} />
          <meshBasicMaterial color={tramo.color} transparent opacity={tramo.opacidad} clippingPlanes={recortes} />
        </mesh>
      ) : null}
      {arista.tipo === 'espera' ? (
        <mesh position={[puntoMedio.x, puntoMedio.y + 0.5, puntoMedio.z]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.38, 0.09, 8, 20]} />
          <meshBasicMaterial color={tramo.color} transparent opacity={tramo.opacidad} clippingPlanes={recortes} />
        </mesh>
      ) : null}
      {arista.estado === 'contradiccion' ? (
        <mesh position={[puntoMedio.x, puntoMedio.y + 0.6, puntoMedio.z]}>
          <octahedronGeometry args={[0.42]} />
          <meshBasicMaterial color={tramo.color} transparent opacity={tramo.opacidad} clippingPlanes={recortes} />
        </mesh>
      ) : null}
      {tramo.cruzada && tramo.puntoDeCruce !== null ? (
        <mesh position={[tramo.puntoDeCruce.x, tramo.puntoDeCruce.y, tramo.puntoDeCruce.z]}>
          <boxGeometry args={[0.42, 0.42, 0.42]} />
          <meshBasicMaterial color={COLOR_COBRE} transparent opacity={Math.min(1, tramo.opacidad + 0.25)} clippingPlanes={[]} />
        </mesh>
      ) : null}
      {tramo.numero !== null ? (
        <group position={[puntoMedio.x, puntoMedio.y + 1.1, puntoMedio.z]}>
          <Html zIndexRange={[30, 10]} wrapperClass="etiqueta-flotante">
            <div
              style={{
                pointerEvents: 'none',
                width: '15px',
                height: '15px',
                borderRadius: '50%',
                background: COLOR_COBRE,
                color: '#11161a',
                fontSize: '9px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'JetBrains Mono, monospace',
                transform: 'translate(-50%, -50%)',
              }}
            >
              {tramo.numero}
            </div>
          </Html>
        </group>
      ) : null}
    </group>
  );
}

function Contenido({
  radiografia,
  vista,
  vecindad,
  opciones,
  acercamientoActivo,
  comandoDeCamara,
  reproduccion,
  onSeleccionar,
  onFocarCapa,
  onVistaAplicada,
  solicitudDePose,
  onPoseDisponible,
}: {
  radiografia: Radiografia;
  vista: EstadoDeVista;
  vecindad: Vecindad;
  opciones: OpcionesDeVecindad;
  acercamientoActivo: boolean;
  comandoDeCamara: ComandoDeCamara;
  reproduccion: ReproduccionEnEscena | null;
  onSeleccionar: (seleccion: Seleccion) => void;
  onFocarCapa: (capa: LayerId) => void;
  onVistaAplicada: () => void;
  solicitudDePose: number;
  onPoseDisponible: (pose: PoseSerializada) => void;
}) {
  const [hover, setHover] = useState<string | null>(null);
  const reducido = useMovimientoReducido();
  const planoDeCorte = useMemo(
    () => (vista.corte.activo ? [new THREE.Plane(new THREE.Vector3(-1, 0, 0), vista.corte.posicion)] : []),
    [vista.corte.activo, vista.corte.posicion]
  );

  const capasVisibles = useMemo(
    () => CAPAS.filter((capa) => vista.capasActivas[capa.id] && (vista.capaAislada === null || vista.capaAislada === capa.id)),
    [vista.capasActivas, vista.capaAislada]
  );

  const piezas = useMemo(() => radiografia.nodos.filter((nodo) => nodo.tipo !== 'region'), [radiografia.nodos]);
  const piezaPorId = useMemo(() => new Map(piezas.map((pieza) => [pieza.id, pieza])), [piezas]);
  const aristaPorId = useMemo(() => new Map(radiografia.aristas.map((arista) => [arista.id, arista])), [radiografia.aristas]);

  const capasDePieza = useMemo(() => {
    const mapa = new Map<string, LayerId[]>();
    for (const pieza of piezas) {
      const visibles = pieza.capas.filter((capa) => vista.capasActivas[capa] && (vista.capaAislada === null || vista.capaAislada === capa));
      mapa.set(pieza.id, visibles);
    }
    return mapa;
  }, [piezas, vista.capasActivas, vista.capaAislada]);

  const separacion = vista.separacion;
  const apertura: Apertura = { capaFoco: vista.capaEnFoco, intensidad: vista.apertura };
  const piezasRenderizadas = useMemo(() => {
    const lista: { id: string; capa: LayerId | null; centro: Punto }[] = [];
    for (const pieza of piezas) {
      if (vecindad.nodos[pieza.id]?.oculto === true) continue;
      const layout = radiografia.layout.piezas[pieza.id];
      if (layout === undefined) continue;
      const visibles = capasDePieza.get(pieza.id) ?? [];
      if (visibles.length === 0) continue;
      if (separacion === 0) {
        lista.push({ id: pieza.id, capa: null, centro: comoPunto(layout.posicion) });
      } else {
        for (const capa of visibles) {
          lista.push({ id: pieza.id, capa, centro: posicionProyectada(layout.posicion, INDICE_DE_CAPA[capa], separacion, apertura) });
        }
      }
    }
    return lista;
  }, [piezas, radiografia.layout.piezas, capasDePieza, separacion]);

  const centroPorPiezaYCapa = useMemo(() => {
    const mapa = new Map<string, Punto>();
    for (const item of piezasRenderizadas) {
      mapa.set(item.capa === null ? item.id : `${item.id}@${item.capa}`, item.centro);
    }
    return mapa;
  }, [piezasRenderizadas]);

  const regionesConContenido = useMemo(() => {
    const conteo = new Map<string, number>();
    for (const pieza of piezas) {
      if ((capasDePieza.get(pieza.id) ?? []).length > 0 && pieza.padre !== undefined) {
        conteo.set(pieza.padre, (conteo.get(pieza.padre) ?? 0) + 1);
      }
    }
    return conteo;
  }, [piezas, capasDePieza]);

  const indicesDeCarril = useMemo(() => {
    const grupos = new Map<string, string[]>();
    for (const arista of radiografia.aristas) {
      const clave = [arista.desde, arista.hacia].sort().join('|');
      const lista = grupos.get(clave) ?? [];
      lista.push(arista.id);
      grupos.set(clave, lista);
    }
    const indices = new Map<string, { indice: number; total: number }>();
    for (const lista of grupos.values()) {
      lista.sort();
      lista.forEach((id, indice) => indices.set(id, { indice, total: lista.length }));
    }
    return indices;
  }, [radiografia.aristas]);

  const aristasRenderizadas = useMemo<TramoDeArista[]>(() => {
    const tramos: TramoDeArista[] = [];
    for (const arista of radiografia.aristas) {
      const realce = vecindad.aristas[arista.id];
      if (realce?.oculta === true) continue;
      const esSeleccionada = realce?.seleccionada === true;
      if (!esSeleccionada && !aristaPasaElFiltro(arista, vista)) continue;
      const desdePieza = piezaPorId.get(arista.desde);
      const haciaPieza = piezaPorId.get(arista.hacia);
      const layoutDesde = radiografia.layout.piezas[arista.desde];
      const layoutHacia = radiografia.layout.piezas[arista.hacia];
      if (desdePieza === undefined || haciaPieza === undefined || layoutDesde === undefined || layoutHacia === undefined) continue;

      const capasDesde = capasDePieza.get(arista.desde) ?? [];
      const capasHacia = capasDePieza.get(arista.hacia) ?? [];
      const proyecciones = proyeccionesDeArista(arista, capasDesde, capasHacia, vista);

      const carril = indicesDeCarril.get(arista.id) ?? { indice: 0, total: 1 };
      const discontinua: 'solido' | 'trazo' | 'punto' =
        arista.estado === 'confirmada' ? 'solido' : arista.estado === 'inferencia' ? 'punto' : 'trazo';
      const flecha = arista.tipo !== 'espera';

      for (const proyeccion of proyecciones) {
        const capa = proyeccion.capa;
        let centroDesde: Punto;
        let centroHacia: Punto;
        if (capa === null) {
          centroDesde = comoPunto(layoutDesde.posicion);
          centroHacia = comoPunto(layoutHacia.posicion);
        } else {
          centroDesde = centroPorPiezaYCapa.get(`${arista.desde}@${capa}`) ?? posicionProyectada(layoutDesde.posicion, INDICE_DE_CAPA[capa], separacion, apertura);
          centroHacia = centroPorPiezaYCapa.get(`${arista.hacia}@${capa}`) ?? posicionProyectada(layoutHacia.posicion, INDICE_DE_CAPA[capa], separacion, apertura);
        }

        const desplazamiento = desplazamientoDeCarril(centroDesde, centroHacia, carril.indice, carril.total);
        const salida = puntoEnLaCaja(centroDesde, layoutDesde.tamano, centroHacia);
        const entrada = puntoEnLaCaja(centroHacia, layoutHacia.tamano, centroDesde);
        const puntos = puntosDeArista(
          { x: salida.x + desplazamiento.x, y: salida.y, z: salida.z + desplazamiento.z },
          { x: entrada.x + desplazamiento.x, y: entrada.y, z: entrada.z + desplazamiento.z },
          arista.tipo
        );

        const cruzaRegion =
          vista.aislamientoRegion !== null &&
          ((desdePieza.padre === vista.aislamientoRegion) !== (haciaPieza.padre === vista.aislamientoRegion));
        const cruzadaPorCorte = vista.corte.activo && cruzaElPlano(puntos, vista.corte.posicion);
        const marcada = cruzaRegion || cruzadaPorCorte;

        const capasDeLaArista = arista.capas.filter((c) => vista.capasActivas[c] && (vista.capaAislada === null || vista.capaAislada === c));
        const capaPrimaria = capa ?? capasDeLaArista[0] ?? arista.capas[0];
        const opacidadCapa = vista.opacidadPorCapa[capaPrimaria];
        const encendida = realce?.encendida === true;
        const opacidad = encendida
          ? Math.min(1, opacidadCapa + 0.3)
          : (realce?.atenuada ?? false)
            ? OPACIDAD_ATENUADA * opacidadCapa
            : opacidadCapa;
        const colorPorPrioridad = encendida
          ? realce?.sentido === 'salida'
            ? COLOR_SALIDA
            : COLOR_ENTRADA
          : realce?.color ?? (marcada ? COLOR_COBRE : CAPA_POR_ID[capaPrimaria].color);
        const ancho = esSeleccionada ? 3.2 : encendida ? 2.8 : realce?.color !== null && realce !== undefined ? 2.4 : marcada ? 2 : 1.3;

        const carriles: { puntos: Punto[]; color: string; opacidad: number }[] = [];
        if (capa === null) {
          capasDeLaArista.slice(1).forEach((capaExtra, indiceExtra) => {
            const perpendicular = desplazamientoDeCarril(centroDesde, centroHacia, 0, 2);
            const extra = 0.2 + indiceExtra * 0.12;
            carriles.push({
              puntos: puntos.map((p) => ({ x: p.x + perpendicular.x * extra + desplazamiento.x * 0.12, y: p.y, z: p.z + perpendicular.z * extra + desplazamiento.z * 0.12 })),
              color: CAPA_POR_ID[capaExtra].color,
              opacidad: opacidad * 0.8,
            });
          });
        }

        tramos.push({
          arista,
          clave: capa === null ? arista.id : `${arista.id}@${capa}`,
          capa,
          puntos,
          color: colorPorPrioridad,
          ancho,
          opacidad,
          discontinua,
          flecha,
          numero: realce?.numero ?? null,
          cruzada: marcada,
          puntoDeCruce: cruzadaPorCorte ? puntoDeCorte(puntos, vista.corte.posicion) : null,
          carriles,
          fronteraDesde: proyeccion.fronteraDesde,
          fronteraHacia: proyeccion.fronteraHacia,
        });
      }
    }
    return tramos;
  }, [radiografia, vista, vecindad, piezaPorId, centroPorPiezaYCapa, indicesDeCarril, capasDePieza, separacion, apertura]);

  const pasosDeMotionTrace = useMemo<PasoDeTrayecto[] | null>(() => {
    if (reproduccion === null || vista.recorrido === null) return null;
    const activo = radiografia.recorridos.find((recorrido) => recorrido.id === vista.recorrido?.id);
    if (activo === undefined) return null;
    const lista: PasoDeTrayecto[] = [];
    for (const paso of activo.pasos) {
      const arista = aristaPorId.get(paso.arista);
      if (arista === undefined) continue;
      lista.push({ arista: arista.id, tipo: arista.tipo });
    }
    return lista.length > 0 ? lista : null;
  }, [reproduccion, vista.recorrido, radiografia.recorridos, aristaPorId]);

  const posicionesLogicas = useMemo(() => {
    const mapa = new Map<string, PosicionLogica>();
    for (const pieza of piezas) {
      if (vecindad.nodos[pieza.id]?.oculto === true) continue;
      const posicion = radiografia.layout.piezas[pieza.id]?.posicion;
      if (posicion !== undefined) mapa.set(pieza.id, posicion);
    }
    return mapa;
  }, [piezas, radiografia.layout.piezas, vecindad]);
  const guiasDeRegistro = useMemo(() => guiasDeRegistroDe(posicionesLogicas, capasDePieza, separacion, apertura), [posicionesLogicas, capasDePieza, separacion, apertura]);

  const encuadreDeLaCapaFocada = useMemo(() => {
    const capaFoco = vista.capaEnFoco;
    if (capaFoco === null) return null;
    const piezasDeLaCapa = piezas.filter((pieza) => (capasDePieza.get(pieza.id) ?? []).includes(capaFoco));
    if (piezasDeLaCapa.length === 0) return null;
    const indice = INDICE_DE_CAPA[capaFoco];
    const ys: number[] = [];
    const xs: number[] = [];
    const zs: number[] = [];
    for (const pieza of piezasDeLaCapa) {
      const layout = radiografia.layout.piezas[pieza.id];
      if (layout === undefined) continue;
      const proyectada = posicionProyectada(layout.posicion, indice, separacion, apertura);
      xs.push(proyectada.x - layout.tamano.dx / 2, proyectada.x + layout.tamano.dx / 2);
      zs.push(proyectada.z - layout.tamano.dz / 2, proyectada.z + layout.tamano.dz / 2);
      ys.push(proyectada.y - layout.tamano.dy / 2, proyectada.y + layout.tamano.dy / 2);
    }
    if (xs.length === 0) return null;
    return {
      centro: { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2, z: (Math.min(...zs) + Math.max(...zs)) / 2 },
      tamano: { x: Math.max(...xs) - Math.min(...xs), y: Math.max(...ys) - Math.min(...ys), z: Math.max(...zs) - Math.min(...zs) },
    };
  }, [vista.capaEnFoco, piezas, capasDePieza, radiografia.layout.piezas, separacion, apertura]);

  const encuadre = useMemo(() => {
    const visibles = piezasRenderizadas.length > 0 ? piezasRenderizadas : null;
    if (visibles === null) return null;
    const destacadas = visibles.filter((item) => vecindad.nodos[item.id]?.destacado === true);
    const base = destacadas.length > 0 ? destacadas : visibles;
    const xs = base.map((item) => item.centro.x);
    const ys = base.map((item) => item.centro.y);
    const zs = base.map((item) => item.centro.z);
    return {
      centro: { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2, z: (Math.min(...zs) + Math.max(...zs)) / 2 },
      tamano: { x: Math.max(...xs) - Math.min(...xs), y: Math.max(...ys) - Math.min(...ys), z: Math.max(...zs) - Math.min(...zs) },
    };
  }, [piezasRenderizadas, vecindad]);

  const encuadreDeAproximacion = useMemo(() => {
    if (vista.seleccion?.tipo !== 'nodo') return null;
    const vecinas = new Set(vecinasDePieza(radiografia, vista.seleccion.id, opciones));
    vecinas.add(vista.seleccion.id);
    const visibles = piezasRenderizadas.filter((item) => vecinas.has(item.id));
    if (visibles.length === 0) return null;
    const xs: number[] = [];
    const ys: number[] = [];
    const zs: number[] = [];
    for (const item of visibles) {
      const layout = radiografia.layout.piezas[item.id];
      if (layout === undefined) continue;
      xs.push(item.centro.x - layout.tamano.dx / 2, item.centro.x + layout.tamano.dx / 2);
      ys.push(item.centro.y - layout.tamano.dy / 2, item.centro.y + layout.tamano.dy / 2);
      zs.push(item.centro.z - layout.tamano.dz / 2, item.centro.z + layout.tamano.dz / 2);
    }
    if (xs.length === 0) return null;
    return {
      centro: { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2, z: (Math.min(...zs) + Math.max(...zs)) / 2 },
      tamano: { x: Math.max(...xs) - Math.min(...xs), y: Math.max(...ys) - Math.min(...ys), z: Math.max(...zs) - Math.min(...zs) },
    };
  }, [vista.seleccion, radiografia, opciones, piezasRenderizadas]);

  const candidatasDeEtiqueta = useMemo(() => {
    const lista: { clave: string; texto: string; prioridad: number; ancla: Punto }[] = [];
    for (const item of piezasRenderizadas) {
      const pieza = piezaPorId.get(item.id);
      const layout = radiografia.layout.piezas[item.id];
      if (pieza === undefined || layout === undefined) continue;
      const realce = vecindad.nodos[item.id];
      const seleccionada =
        (vista.seleccion?.tipo === 'nodo' && vista.seleccion.id === item.id) ||
        (vista.seleccion?.tipo === 'arista' &&
          radiografia.aristas.some((arista) => arista.id === vista.seleccion?.id && (arista.desde === item.id || arista.hacia === item.id)));
      const prioridad = seleccionada ? PRIORIDAD_SELECCIONADA : realce?.etiquetaForzada === true ? PRIORIDAD_FORZADA : PRIORIDAD_NORMAL;
      lista.push({
        clave: item.capa === null ? item.id : `${item.id}@${item.capa}`,
        texto: pieza.etiqueta,
        prioridad,
        ancla: { x: item.centro.x, y: item.centro.y + layout.tamano.dy / 2 + 0.35, z: item.centro.z },
      });
    }
    return lista;
  }, [piezasRenderizadas, piezaPorId, radiografia, vecindad, vista.seleccion]);

  const etiquetasVisiblesRef = useRef<ReadonlySet<string>>(new Set());

  const seleccionarNodo = (id: string) => onSeleccionar({ tipo: 'nodo', id });
  const seleccionarArista = (id: string) => onSeleccionar({ tipo: 'arista', id });

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[50, 70, 30]} intensity={0.5} />
      <RigCamara
        comando={comandoDeCamara}
        encuadre={encuadre}
        encuadreDeCapa={encuadreDeLaCapaFocada}
        encuadreDeAproximacion={encuadreDeAproximacion}
        solicitudDePose={solicitudDePose}
        reducido={reducido}
        onPoseDisponible={onPoseDisponible}
        onAplicada={onVistaAplicada}
      />
      <ResolverDeEtiquetas candidatas={candidatasDeEtiqueta} visibles={etiquetasVisiblesRef} />
      <OrbitControls
        makeDefault
        enableDamping={!reducido}
        dampingFactor={AMORTIGUACION_DE_GIRO}
        rotateSpeed={VELOCIDAD_DE_GIRO}
        minZoom={ZOOM_MINIMO}
        maxZoom={ZOOM_MAXIMO}
      />

      <Grid
        position={[0, -10.5, 0]}
        args={[120, 120]}
        cellSize={2}
        cellThickness={0.5}
        cellColor="#26323a"
        sectionSize={10}
        sectionThickness={0.9}
        sectionColor="#33434f"
        fadeDistance={170}
        fadeStrength={1}
        infiniteGrid
      />
      <EtiquetaFija posicion={{ x: 38, y: -10, z: 0 }} texto="x · flujo" clase={`${estilos.mono} ${estilos.ayudaTeclas}`} acercamientoActivo={acercamientoActivo} />
      <EtiquetaFija posicion={{ x: 0, y: -10, z: 18 }} texto="z · profundidad" clase={`${estilos.mono} ${estilos.ayudaTeclas}`} acercamientoActivo={acercamientoActivo} />

      {radiografia.nodos
        .filter((nodo) => nodo.tipo === 'region')
        .map((region) => {
          const volumen = radiografia.layout.regiones[region.id];
          if (volumen === undefined) return null;
          const aislada = vista.aislamientoRegion === region.id;
          const conContenido = (regionesConContenido.get(region.id) ?? 0) > 0;
          const opacidadBorde = aislada ? 0.85 : conContenido ? 0.4 : 0.12;
          return (
            <group key={region.id} position={[volumen.centro.x, volumen.centro.y, volumen.centro.z]}>
              <mesh>
                <boxGeometry args={[volumen.tamano.dx, volumen.tamano.dy, volumen.tamano.dz]} />
                <meshBasicMaterial color={COLOR_COBRE} transparent opacity={aislada ? 0.05 : 0.02} depthWrite={false} clippingPlanes={planoDeCorte} />
              </mesh>
              <lineSegments>
                <edgesGeometry args={[new THREE.BoxGeometry(volumen.tamano.dx, volumen.tamano.dy, volumen.tamano.dz)]} />
                <lineBasicMaterial color={COLOR_COBRE} transparent opacity={opacidadBorde} clippingPlanes={planoDeCorte} />
              </lineSegments>
              <EtiquetaFija
                posicion={{ x: 0, y: volumen.tamano.dy / 2 + 0.6, z: 0 }}
                texto={region.etiqueta}
                clase={region.id === 'region-macro' ? `${estilos.etiquetaRegion} ${estilos.etiquetaMarcoLectura}` : estilos.etiquetaRegion}
                amplitud={vista.aislamientoRegion !== region.id}
                ocultarEnAproximacion={vista.aislamientoRegion !== region.id}
                acercamientoActivo={acercamientoActivo}
              />
            </group>
          );
        })}

      {separacion > 0
        ? capasVisibles.map((capa) => {
            const y = yDeLamina(INDICE_DE_CAPA[capa.id], separacion, apertura);
            const ancho = 74;
            const profundidad = 40;
            const enfocada = vista.capaEnFoco === capa.id;
            return (
              <group key={`lamina-${capa.id}`}>
                <mesh
                  position={[0, y, 0]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  onClick={(evento: ThreeEvent<MouseEvent>) => {
                    evento.stopPropagation();
                    onFocarCapa(capa.id);
                  }}
                  onPointerOver={() => (document.body.style.cursor = 'pointer')}
                  onPointerOut={() => (document.body.style.cursor = 'auto')}
                >
                  <planeGeometry args={[ancho, profundidad]} />
                  <meshBasicMaterial color={capa.color} transparent opacity={separacion * (enfocada ? 0.14 : 0.085)} side={THREE.DoubleSide} depthWrite={false} />
                </mesh>
                <Line
                  points={[
                    new THREE.Vector3(-ancho / 2, y, -profundidad / 2),
                    new THREE.Vector3(ancho / 2, y, -profundidad / 2),
                    new THREE.Vector3(ancho / 2, y, profundidad / 2),
                    new THREE.Vector3(-ancho / 2, y, profundidad / 2),
                    new THREE.Vector3(-ancho / 2, y, -profundidad / 2),
                  ]}
                  color={capa.color}
                  lineWidth={enfocada ? 1.8 : 1}
                  transparent
                  opacity={separacion * (enfocada ? 0.85 : 0.55)}
                />
                <EtiquetaFija
                  posicion={{ x: -ancho / 2 + 2, y: y + 0.4, z: -profundidad / 2 + 1 }}
                  texto={`${capa.id} · ${capa.nombre}`}
                  clase={`${estilos.etiquetaCapaLamina} ${enfocada ? estilos.etiquetaCapaEnfocada : ''}`}
                  onClick={() => onFocarCapa(capa.id)}
                  amplitud={!enfocada && vista.capaAislada !== capa.id}
                  ocultarEnAproximacion={!enfocada && vista.capaAislada !== capa.id}
                  acercamientoActivo={acercamientoActivo}
                />
              </group>
            );
          })
        : null}

      {guiasDeRegistro.map((guia) => (
        <Line
          key={`guia-${guia.id}`}
          points={[new THREE.Vector3(guia.desde.x, guia.desde.y, guia.desde.z), new THREE.Vector3(guia.hacia.x, guia.hacia.y, guia.hacia.z)]}
          color={COLOR_GUIA_REGISTRO}
          lineWidth={0.8}
          dashed
          dashSize={0.3}
          gapSize={0.35}
          transparent
          opacity={0.45 * separacion}
        />
      ))}
      {separacion > 0 && vista.capaEnFoco !== null ? (
        <Line
          points={[
            new THREE.Vector3(-37, yDeLamina(INDICE_DE_CAPA[vista.capaEnFoco], separacion, apertura), -20),
            new THREE.Vector3(37, yDeLamina(INDICE_DE_CAPA[vista.capaEnFoco], separacion, apertura), -20),
            new THREE.Vector3(37, yDeLamina(INDICE_DE_CAPA[vista.capaEnFoco], separacion, apertura), 20),
            new THREE.Vector3(-37, yDeLamina(INDICE_DE_CAPA[vista.capaEnFoco], separacion, apertura), 20),
            new THREE.Vector3(-37, yDeLamina(INDICE_DE_CAPA[vista.capaEnFoco], separacion, apertura), -20),
          ]}
          color={CAPA_POR_ID[vista.capaEnFoco].color}
          lineWidth={0.6}
          dashed
          dashSize={0.4}
          gapSize={0.5}
          transparent
          opacity={0.3 * Math.min(1, vista.apertura + 0.2)}
        />
      ) : null}

      {piezasRenderizadas.map((item) => {
        const pieza = piezaPorId.get(item.id);
        if (pieza === undefined) return null;
        const layout = radiografia.layout.piezas[item.id];
        const realce = vecindad.nodos[item.id];
        const capasDeLaPieza = capasDePieza.get(item.id) ?? [];
        if (capasDeLaPieza.length === 0 || layout === undefined) return null;
        const opacidadCapa = Math.max(...capasDeLaPieza.map((capa) => vista.opacidadPorCapa[capa]));
        const atenuada = realce?.atenuado ?? false;
        const hoverActivo = hover === item.id;
        const opacidad = atenuada ? OPACIDAD_ATENUADA * opacidadCapa : hoverActivo ? Math.min(1, opacidadCapa + 0.15) : opacidadCapa;
        const capaTinte = vista.capaAislada !== null && item.capa === vista.capaAislada ? CAPA_POR_ID[item.capa].color : null;
        const contorno = realce?.contorno ?? capaTinte ?? COLOR_CONTORNO;
        const etiquetaForzada = realce?.etiquetaForzada ?? false;
        const seleccionada =
          (vista.seleccion?.tipo === 'nodo' && vista.seleccion.id === item.id) ||
          (vista.seleccion?.tipo === 'arista' &&
            radiografia.aristas.some((arista) => arista.id === vista.seleccion?.id && (arista.desde === item.id || arista.hacia === item.id)));
        return (
          <Pieza
            key={item.capa === null ? item.id : `${item.id}@${item.capa}`}
            nodo={pieza}
            centro={item.centro}
            tamano={layout.tamano}
            opacidad={opacidad}
            contorno={contorno}
            seleccionada={seleccionada}
            etiquetaForzada={etiquetaForzada}
            recortes={planoDeCorte}
            clave={item.capa === null ? item.id : `${item.id}@${item.capa}`}
            visibles={etiquetasVisiblesRef}
            onSeleccionar={seleccionarNodo}
            onHover={setHover}
          />
        );
      })}

      {aristasRenderizadas.map((tramo) => (
        <Relacion key={tramo.clave} tramo={tramo} recortes={planoDeCorte} onSeleccionar={seleccionarArista} onHover={setHover} />
      ))}

      {reproduccion !== null && pasosDeMotionTrace !== null ? (
        <MotionTrace3D
          pasos={pasosDeMotionTrace}
          tramos={aristasRenderizadas}
          recortes={planoDeCorte}
          motor={reproduccion.motor}
          velocidad={reproduccion.velocidad}
          bucle={reproduccion.bucle}
          reducido={reducido}
          onAcontecimiento={reproduccion.onAcontecimiento}
          onFin={reproduccion.onFin}
        />
      ) : null}

      {vista.corte.activo ? (
        <group>
          <mesh position={[vista.corte.posicion, 7, -2]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[44, 40]} />
            <meshBasicMaterial color={COLOR_COBRE} transparent opacity={0.05} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
          <Line
            points={[
              new THREE.Vector3(vista.corte.posicion, -9, 20),
              new THREE.Vector3(vista.corte.posicion, 23, 20),
              new THREE.Vector3(vista.corte.posicion, 23, -24),
              new THREE.Vector3(vista.corte.posicion, -9, -24),
              new THREE.Vector3(vista.corte.posicion, -9, 20),
            ]}
            color={COLOR_COBRE}
            lineWidth={1.4}
            dashed
            dashSize={0.7}
            gapSize={0.4}
            transparent
            opacity={0.7}
          />
        </group>
      ) : null}

      <GizmoHelper alignment="bottom-right" margin={[76, 76]}>
        <GizmoViewport axisColors={[COLOR_COBRE, COLOR_MENTA, '#6fb5e8']} labelColor="#e6e9e6" />
      </GizmoHelper>
    </>
  );
}

export default function EscenaRadiografia(props: PropsEscena) {
  return (
    <Canvas
      orthographic
      dpr={[1, 2]}
      camera={{ position: [62, 48, 62], zoom: 10, near: -300, far: 700 }}
      onCreated={({ gl }) => {
        gl.localClippingEnabled = true;
        props.onListo();
      }}
      onPointerMissed={() => props.onSeleccionar(null)}
      fallback={
        <div className={estilos.fallbackWebgl}>
          <div className={estilos.tituloSeccion}>sin aceleración 3D disponible</div>
          <div>
            Este navegador no expone un contexto WebGL utilizable. La radiografía 3D necesita WebGL; el catálogo de capas, los bucles y el
            inspector siguen navegables en este panel y en la franja inferior.
          </div>
        </div>
      }
    >
      <color attach="background" args={['#11161a']} />
      <Contenido
        radiografia={props.radiografia}
        vista={props.vista}
        vecindad={props.vecindad}
        opciones={props.opciones}
        acercamientoActivo={props.acercamientoActivo}
        comandoDeCamara={props.comandoDeCamara}
        reproduccion={props.reproduccion}
        onSeleccionar={props.onSeleccionar}
        onFocarCapa={props.onFocarCapa}
        onVistaAplicada={props.onVistaAplicada}
        solicitudDePose={props.solicitudDePose}
        onPoseDisponible={props.onPoseDisponible}
      />
    </Canvas>
  );
}
