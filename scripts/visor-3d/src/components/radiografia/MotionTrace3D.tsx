import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

import type { TipoDeRelacion } from '../../lib/radiografia/modelo.js';
import type { EstadoDeMotor, LugarEnCurva, Trayectoria } from '../../lib/radiografia/motionTrace.js';
import {
  acotarDelta,
  avanzar,
  disparaLlegada,
  duracionDePaso,
  fraccionCuantizada,
  fraccionDeEncendido,
  normalizarTrayectoria,
  pausar,
  puntoDeNucleoEn,
  puntoEnTrayectoriaEn,
  reanudar,
} from '../../lib/radiografia/motionTrace.js';
import type { TramoDeArista } from './EscenaRadiografia.js';

export interface PasoDeTrayecto {
  readonly arista: string;
  readonly tipo: TipoDeRelacion;
}

export interface PropsMotionTrace3D {
  readonly pasos: readonly PasoDeTrayecto[] | null;
  readonly tramos: readonly TramoDeArista[];
  readonly recortes: THREE.Plane[];
  readonly motor: React.MutableRefObject<EstadoDeMotor>;
  readonly velocidad: number;
  readonly bucle: boolean;
  readonly reducido: boolean;
  readonly onAcontecimiento: (paso: number) => void;
  readonly onFin: () => void;
}

const MAX_PROYECCIONES = 3;
const PUNTOS_DE_ESTELA = 8;
const SEPARACION_DE_ESTELA = 0.055;
const SLOT_DE_ESTELA = MAX_PROYECCIONES * PUNTOS_DE_ESTELA;
const VERTICES_DE_OVERLAY = 64;
const DURACION_LLEGADA = 0.75;
const DURACION_LLEGADA_REDUCIDA = 0.5;
const ESCALA_LLEGADA_INICIAL = 0.55;
const ESCALA_LLEGADA_FINAL = 1.4;
const ALTURA_DE_CONO = 2.6;
const COLOR_NUCLEO = 0xfff3df;
const COLOR_AMBAR = 0xf4c78a;
const COLOR_ESTELA = 0xffd9a0;

const PUNTO_DE_NUCLEO: LugarEnCurva = { x: 0, y: 0, z: 0 };
const TANGENTE_DE_NUCLEO: LugarEnCurva = { x: 0, y: 0, z: 0 };
const PUNTO_DE_ESTELA: LugarEnCurva = { x: 0, y: 0, z: 0 };
const EJE_Z = new THREE.Vector3(0, 0, 1);
const EJE_Y = new THREE.Vector3(0, 1, 0);
const TANGENTE_DE_LLEGADA = new THREE.Vector3();
const TANGENTE_DE_ATRAS = new THREE.Vector3();

interface UnidadDeNucleo {
  readonly grupo: THREE.Group;
  readonly nucleo: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  readonly halo: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
}

interface UnidadDeOverlay {
  readonly linea: THREE.Line<THREE.BufferGeometry, THREE.LineBasicMaterial>;
}

interface UnidadDeLlegada {
  readonly anillo: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  readonly cono: THREE.Mesh<THREE.ConeGeometry, THREE.MeshBasicMaterial>;
}

interface DestinoDeLlegada {
  readonly punto: { x: number; y: number; z: number };
  readonly tangente: { x: number; y: number; z: number };
}

interface EntradaDeCache {
  readonly tramo: TramoDeArista;
  readonly trayectoria: Trayectoria;
}

interface CacheVisual {
  fuente: readonly TramoDeArista[] | null;
  paso: number;
  tipo: TipoDeRelacion;
  entradas: readonly EntradaDeCache[];
}

const CACHE_INICIAL: CacheVisual = { fuente: null, paso: -1, tipo: 'invoca', entradas: [] };

export default function MotionTrace3D(props: PropsMotionTrace3D) {
  const reducido = props.reducido;

  const duraciones = useMemo(() => {
    if (props.pasos === null) return [];
    return props.pasos.map((paso) => {
      const propios = props.tramos.filter((tramo) => tramo.arista.id === paso.arista);
      const primero = propios[0];
      if (primero === undefined) return duracionDePaso(null);
      const trayectoria = normalizarTrayectoria(primero.puntos);
      return duracionDePaso(trayectoria === null ? null : trayectoria.total);
    });
  }, [props.pasos, props.tramos]);

  const ultimos = useRef({
    pasos: props.pasos,
    tramos: props.tramos,
    recortes: props.recortes,
    velocidad: props.velocidad,
    bucle: props.bucle,
    duraciones,
    onAcontecimiento: props.onAcontecimiento,
    onFin: props.onFin,
  });
  ultimos.current = {
    pasos: props.pasos,
    tramos: props.tramos,
    recortes: props.recortes,
    velocidad: props.velocidad,
    bucle: props.bucle,
    duraciones,
    onAcontecimiento: props.onAcontecimiento,
    onFin: props.onFin,
  };

  const escena = useMemo(() => {
    const raiz = new THREE.Group();

    const nucleos: UnidadDeNucleo[] = [];
    const overlays: UnidadDeOverlay[] = [];
    const llegadas: UnidadDeLlegada[] = [];
    const materiales: THREE.Material[] = [];

    const geometriaDeNucleo = new THREE.SphereGeometry(0.55, 14, 10);
    const geometriaDeHalo = new THREE.SphereGeometry(0.55, 12, 8);
    const geometriaDeAnillo = new THREE.RingGeometry(0.55, 0.82, 24);
    const geometriaDeCono = new THREE.ConeGeometry(1.5, ALTURA_DE_CONO, 14, 1, true);

    for (let i = 0; i < MAX_PROYECCIONES; i += 1) {
      const materialDeNucleo = new THREE.MeshBasicMaterial({ color: COLOR_NUCLEO, transparent: true, opacity: 0.95, depthWrite: false });
      const materialDeHalo = new THREE.MeshBasicMaterial({
        color: COLOR_AMBAR,
        transparent: true,
        opacity: 0.2,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const nucleo = new THREE.Mesh(geometriaDeNucleo, materialDeNucleo);
      const halo = new THREE.Mesh(geometriaDeHalo, materialDeHalo);
      halo.scale.setScalar(2.1);
      const grupo = new THREE.Group();
      grupo.add(nucleo);
      grupo.add(halo);
      raiz.add(grupo);
      nucleos.push({ grupo, nucleo, halo });
      materiales.push(materialDeNucleo, materialDeHalo);

      const geometriaDeOverlay = new THREE.BufferGeometry();
      geometriaDeOverlay.setAttribute('position', new THREE.BufferAttribute(new Float32Array(VERTICES_DE_OVERLAY * 3), 3));
      const materialDeOverlay = new THREE.LineBasicMaterial({
        color: COLOR_AMBAR,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const linea = new THREE.Line(geometriaDeOverlay, materialDeOverlay);
      linea.frustumCulled = false;
      raiz.add(linea);
      overlays.push({ linea });
      materiales.push(materialDeOverlay);

      const materialDeAnillo = new THREE.MeshBasicMaterial({
        color: COLOR_AMBAR,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const anillo = new THREE.Mesh(geometriaDeAnillo, materialDeAnillo);
      const materialDeCono = new THREE.MeshBasicMaterial({
        color: COLOR_AMBAR,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const cono = new THREE.Mesh(geometriaDeCono, materialDeCono);
      anillo.visible = false;
      cono.visible = false;
      raiz.add(anillo);
      raiz.add(cono);
      llegadas.push({ anillo, cono });
      materiales.push(materialDeAnillo, materialDeCono);
    }

    const geometriaDeEstela = new THREE.BufferGeometry();
    const posicionesDeEstela = new Float32Array(SLOT_DE_ESTELA * 3);
    const coloresDeEstela = new Float32Array(SLOT_DE_ESTELA * 3);
    for (let i = 0; i < SLOT_DE_ESTELA; i += 1) {
      coloresDeEstela[i * 3] = 0;
      coloresDeEstela[i * 3 + 1] = 0;
      coloresDeEstela[i * 3 + 2] = 0;
    }
    geometriaDeEstela.setAttribute('position', new THREE.BufferAttribute(posicionesDeEstela, 3));
    geometriaDeEstela.setAttribute('color', new THREE.BufferAttribute(coloresDeEstela, 3));
    const materialDeEstela = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 6,
      sizeAttenuation: false,
      transparent: true,
      opacity: 0.95,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const estela = new THREE.Points(geometriaDeEstela, materialDeEstela);
    estela.frustumCulled = false;
    raiz.add(estela);
    materiales.push(materialDeEstela);

    return {
      raiz,
      nucleos,
      overlays,
      llegadas,
      estela,
      geometrias: [geometriaDeNucleo, geometriaDeHalo, geometriaDeAnillo, geometriaDeCono, geometriaDeEstela, ...overlays.map((o) => o.linea.geometry)],
      materiales,
    };
  }, []);

  useEffect(() => {
    const recortes = props.recortes;
    for (const material of escena.materiales) {
      const basico = material as THREE.Material & { clippingPlanes: THREE.Plane[] };
      basico.clippingPlanes = recortes;
      basico.needsUpdate = true;
    }
  }, [props.recortes, escena]);

  useEffect(() => {
    return () => {
      for (const geometria of escena.geometrias) geometria.dispose();
      for (const material of escena.materiales) material.dispose();
    };
  }, [escena]);

  const cache = useRef<CacheVisual>(CACHE_INICIAL);
  const llegada = useRef<{ activo: boolean; t: number; duracion: number; destinos: readonly DestinoDeLlegada[] }>({
    activo: false,
    t: 0,
    duracion: DURACION_LLEGADA,
    destinos: [],
  });
  const oculta = useRef(false);

  useEffect(() => {
    const alCambiarVisibilidad = () => {
      const motor = props.motor;
      if (document.hidden) {
        oculta.current = motor.current.reproduciendo && !motor.current.terminado;
        motor.current = pausar(motor.current);
      } else if (oculta.current) {
        oculta.current = false;
        motor.current = reanudar(motor.current);
      }
    };
    document.addEventListener('visibilitychange', alCambiarVisibilidad);
    return () => document.removeEventListener('visibilitychange', alCambiarVisibilidad);
  }, [props.motor]);

  useFrame((_, delta) => {
    const ajustes = ultimos.current;
    const pasos = ajustes.pasos;
    const motor = props.motor;
    const estadoAntes = motor.current;
    const total = pasos?.length ?? 0;

    if (total === 0) {
      ocultar(escena);
      return;
    }

    const deltaAcotado = acotarDelta(delta, ajustes.velocidad);
    let estado = estadoAntes;
    if (estado.reproduciendo && !estado.terminado) {
      estado = avanzar(estado, deltaAcotado, {
        total,
        duraciones: ajustes.duraciones,
        velocidad: ajustes.velocidad,
        bucle: ajustes.bucle,
      });
      motor.current = estado;
    }

    const llego = estadoAntes.fraccion < 1 && estado.fraccion >= 1 && disparaLlegada(cache.current.tipo);
    if (llego) {
      const destinos: DestinoDeLlegada[] = cache.current.entradas.map((entrada) => {
        const puntos = entrada.trayectoria.puntos;
        const ultimo = puntos[puntos.length - 1];
        puntoDeNucleoEn(cache.current.tipo, entrada.trayectoria, 1, PUNTO_DE_NUCLEO, TANGENTE_DE_NUCLEO);
        return {
          punto: { x: ultimo.x, y: ultimo.y, z: ultimo.z },
          tangente: { x: TANGENTE_DE_NUCLEO.x, y: TANGENTE_DE_NUCLEO.y, z: TANGENTE_DE_NUCLEO.z },
        };
      });
      llegada.current = { activo: true, t: 0, duracion: reducido ? DURACION_LLEGADA_REDUCIDA : DURACION_LLEGADA, destinos };
    }
    if (estado.paso !== estadoAntes.paso) ajustes.onAcontecimiento(estado.paso);
    if (estado.terminado && !estadoAntes.terminado) ajustes.onFin();

    if (cache.current.fuente !== ajustes.tramos || cache.current.paso !== estado.paso) {
      const info = pasos?.[estado.paso];
      const propios = info === undefined ? [] : ajustes.tramos.filter((tramo) => tramo.arista.id === info.arista);
      const entradas: EntradaDeCache[] = [];
      for (const tramo of propios) {
        const trayectoria = normalizarTrayectoria(tramo.puntos);
        if (trayectoria !== null) entradas.push({ tramo, trayectoria });
      }
      cache.current = { fuente: ajustes.tramos, paso: estado.paso, tipo: info?.tipo ?? 'invoca', entradas };
      for (let i = 0; i < MAX_PROYECCIONES; i += 1) {
        const overlay = escena.overlays[i];
        const entrada = entradas[i];
        overlay.linea.visible = false;
        if (entrada === undefined) continue;
        const atributo = overlay.linea.geometry.getAttribute('position') as THREE.BufferAttribute;
        const puntos = entrada.trayectoria.puntos;
        const cuenta = Math.min(puntos.length, VERTICES_DE_OVERLAY);
        for (let v = 0; v < cuenta; v += 1) {
          atributo.setXYZ(v, puntos[v].x, puntos[v].y, puntos[v].z);
        }
        atributo.needsUpdate = true;
      }
    }

    const vigente = cache.current;
    const tipo = vigente.tipo;
    const fraccionVisual = reducido ? fraccionCuantizada(estado.fraccion) : estado.fraccion;
    const encendido = fraccionDeEncendido(tipo, fraccionVisual);

    for (let i = 0; i < MAX_PROYECCIONES; i += 1) {
      const unidad = escena.nucleos[i];
      const overlay = escena.overlays[i];
      const entrada = vigente.entradas[i];
      if (entrada === undefined) {
        unidad.grupo.visible = false;
        overlay.linea.visible = false;
        continue;
      }
      unidad.grupo.visible = true;
      const nucleoIndice = puntoDeNucleoEn(tipo, entrada.trayectoria, fraccionVisual, PUNTO_DE_NUCLEO, TANGENTE_DE_NUCLEO);
      unidad.grupo.position.set(PUNTO_DE_NUCLEO.x, PUNTO_DE_NUCLEO.y, PUNTO_DE_NUCLEO.z);
      if (tipo === 'espera') {
        unidad.halo.scale.setScalar(2.1 + fraccionVisual * 1.7);
        unidad.halo.material.opacity = 0.18 + fraccionVisual * 0.16;
        overlay.linea.visible = false;
      } else {
        unidad.halo.scale.setScalar(2.1);
        unidad.halo.material.opacity = 0.18;
        overlay.linea.visible = encendido > 0.02;
        if (overlay.linea.visible) {
          overlay.linea.geometry.setDrawRange(0, Math.min(nucleoIndice + 1, VERTICES_DE_OVERLAY));
        }
      }
    }

    const posiciones = escena.estela.geometry.getAttribute('position') as THREE.BufferAttribute;
    const colores = escena.estela.geometry.getAttribute('color') as THREE.BufferAttribute;
    const conEstela = !reducido && tipo !== 'espera';
    for (let i = 0; i < MAX_PROYECCIONES; i += 1) {
      const entrada = vigente.entradas[i];
      for (let k = 0; k < PUNTOS_DE_ESTELA; k += 1) {
        const slot = i * PUNTOS_DE_ESTELA + k;
        if (entrada === undefined || !conEstela) {
          posiciones.setXYZ(slot, 0, 0, 0);
          colores.setXYZ(slot, 0, 0, 0);
          continue;
        }
        const decaimiento = 1 - k / PUNTOS_DE_ESTELA;
        puntoEnTrayectoriaEn(entrada.trayectoria, Math.max(0, fraccionVisual - k * SEPARACION_DE_ESTELA), PUNTO_DE_ESTELA);
        posiciones.setXYZ(slot, PUNTO_DE_ESTELA.x, PUNTO_DE_ESTELA.y, PUNTO_DE_ESTELA.z);
        const intensidad = decaimiento * decaimiento;
        colores.setXYZ(slot, (COLOR_ESTELA >> 16) * intensidad, ((COLOR_ESTELA >> 8) & 0xff) * intensidad, (COLOR_ESTELA & 0xff) * intensidad);
      }
    }
    posiciones.needsUpdate = true;
    colores.needsUpdate = true;

    if (llegada.current.activo) {
      llegada.current.t += deltaAcotado;
      const progreso = Math.min(1, llegada.current.t / llegada.current.duracion);
      for (let i = 0; i < MAX_PROYECCIONES; i += 1) {
        const unidad = escena.llegadas[i];
        const destino = llegada.current.destinos[i];
        if (destino === undefined) {
          unidad.anillo.visible = false;
          unidad.cono.visible = false;
          continue;
        }
        unidad.anillo.visible = true;
        unidad.anillo.position.set(destino.punto.x, destino.punto.y, destino.punto.z);
        unidad.anillo.quaternion.setFromUnitVectors(
          EJE_Z,
          TANGENTE_DE_LLEGADA.set(destino.tangente.x, destino.tangente.y, destino.tangente.z).normalize()
        );
        unidad.cono.visible = !reducido;
        if (unidad.cono.visible) {
          TANGENTE_DE_LLEGADA.set(destino.tangente.x, destino.tangente.y, destino.tangente.z).normalize();
          TANGENTE_DE_ATRAS.copy(TANGENTE_DE_LLEGADA).negate();
          unidad.cono.position.set(
            destino.punto.x - TANGENTE_DE_LLEGADA.x * (ALTURA_DE_CONO / 2),
            destino.punto.y - TANGENTE_DE_LLEGADA.y * (ALTURA_DE_CONO / 2),
            destino.punto.z - TANGENTE_DE_LLEGADA.z * (ALTURA_DE_CONO / 2)
          );
          unidad.cono.quaternion.setFromUnitVectors(EJE_Y, TANGENTE_DE_ATRAS);
          unidad.cono.scale.setScalar(0.85 + progreso * 0.45);
          unidad.cono.material.opacity = Math.pow(1 - progreso, 1.7) * 0.22;
        }
        if (reducido) {
          unidad.anillo.scale.setScalar(1);
          unidad.anillo.material.opacity = 0.45;
        } else {
          unidad.anillo.scale.setScalar(ESCALA_LLEGADA_INICIAL + (ESCALA_LLEGADA_FINAL - ESCALA_LLEGADA_INICIAL) * progreso);
          unidad.anillo.material.opacity = Math.pow(1 - progreso, 1.4) * 0.62;
        }
      }
      if (llegada.current.t >= llegada.current.duracion) {
        llegada.current.activo = false;
        for (const unidad of escena.llegadas) {
          unidad.anillo.visible = false;
          unidad.cono.visible = false;
        }
      }
    }
  });

  return <primitive object={escena.raiz} />;
}

function ocultar(escena: {
  readonly nucleos: readonly UnidadDeNucleo[];
  readonly overlays: readonly UnidadDeOverlay[];
  readonly llegadas: readonly UnidadDeLlegada[];
  readonly estela: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
}): void {
  for (const unidad of escena.nucleos) unidad.grupo.visible = false;
  for (const overlay of escena.overlays) overlay.linea.visible = false;
  for (const unidad of escena.llegadas) {
    unidad.anillo.visible = false;
    unidad.cono.visible = false;
  }
  const colores = escena.estela.geometry.getAttribute('color') as THREE.BufferAttribute | undefined;
  if (colores !== undefined) {
    for (let i = 0; i < SLOT_DE_ESTELA; i += 1) colores.setXYZ(i, 0, 0, 0);
    colores.needsUpdate = true;
  }
}
