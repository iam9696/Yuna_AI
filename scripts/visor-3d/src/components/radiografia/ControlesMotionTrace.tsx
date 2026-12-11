import { useEffect, useRef } from 'react';

import type { TipoDeRelacion } from '../../lib/radiografia/modelo.js';
import { atajoBloqueado, objetivoDeAtajoDesde } from '../../lib/radiografia/atajos.js';
import type { EstadoDeMotor } from '../../lib/radiografia/motionTrace.js';
import { fraccionGlobal } from '../../lib/radiografia/motionTrace.js';
import estilos from './estilos.module.css';
import propios from './controlesMotionTrace.module.css';

export interface PropsControlesMotionTrace {
  readonly motor: React.MutableRefObject<EstadoDeMotor>;
  readonly activo: boolean;
  readonly etiqueta: string | null;
  readonly paso: number;
  readonly total: number;
  readonly nota: string | null;
  readonly tipo: TipoDeRelacion | null;
  readonly motivo: string | null;
  readonly reproduciendo: boolean;
  readonly velocidad: number;
  readonly bucle: boolean;
  readonly fin: boolean;
  readonly onAlternarReproduccion: () => void;
  readonly onReiniciar: () => void;
  readonly onPasoAnterior: () => void;
  readonly onPasoSiguiente: () => void;
  readonly onSeek: (fraccionGlobal: number) => void;
  readonly onVelocidad: (velocidad: number) => void;
  readonly onBucle: (activo: boolean) => void;
}

const VELOCIDADES: readonly number[] = [0.5, 1, 1.5, 2];
const INTERVALO_DE_ESCRITURA_MS = 90;

export default function ControlesMotionTrace(props: PropsControlesMotionTrace) {
  const deslizador = useRef<HTMLInputElement | null>(null);
  const barra = useRef<HTMLDivElement | null>(null);
  const lectura = useRef<HTMLSpanElement | null>(null);
  const arrastrandoRef = useRef(false);
  const ultimo = useRef(props);
  ultimo.current = props;

  useEffect(() => {
    if (!props.activo) return;
    let vigente = true;
    let ultimaEscritura = Number.NEGATIVE_INFINITY;
    const tic = (ahora: number) => {
      if (!vigente) return;
      if (ahora - ultimaEscritura >= INTERVALO_DE_ESCRITURA_MS) {
        ultimaEscritura = ahora;
        const estado = ultimo.current;
        if (!arrastrandoRef.current) {
          const motor = estado.motor.current;
          const global = fraccionGlobal(motor, estado.total);
          if (deslizador.current !== null) deslizador.current.valueAsNumber = Math.round(global * 1000) / 1000;
          if (barra.current !== null) barra.current.style.width = `${global * 100}%`;
          if (lectura.current !== null) {
            lectura.current.textContent = motor.lecturaRestante > 0 && motor.reproduciendo ? 'lectura' : '';
          }
        }
      }
      requestAnimationFrame(tic);
    };
    const id = requestAnimationFrame(tic);
    return () => {
      vigente = false;
      cancelAnimationFrame(id);
    };
  }, [props.activo]);

  useEffect(() => {
    const alPulsarTecla = (evento: KeyboardEvent) => {
      const estado = ultimo.current;
      if (!estado.activo) return;
      const destino = evento.target instanceof HTMLElement ? objetivoDeAtajoDesde(evento.target) : null;
      if (atajoBloqueado(destino)) return;
      if (evento.key === ' ' && !evento.repeat) {
        evento.preventDefault();
        estado.onAlternarReproduccion();
        return;
      }
      if (evento.key === 'ArrowLeft' && !evento.repeat) {
        evento.preventDefault();
        if (estado.paso > 0) estado.onPasoAnterior();
        return;
      }
      if (evento.key === 'ArrowRight' && !evento.repeat) {
        evento.preventDefault();
        if (estado.paso < estado.total - 1) estado.onPasoSiguiente();
      }
    };
    window.addEventListener('keydown', alPulsarTecla);
    return () => window.removeEventListener('keydown', alPulsarTecla);
  }, []);

  const iniciarArrastre = () => {
    arrastrandoRef.current = true;
  };
  const terminarArrastre = () => {
    if (!arrastrandoRef.current) return;
    arrastrandoRef.current = false;
    const valor = deslizador.current?.valueAsNumber ?? 0;
    ultimo.current.onSeek(Math.min(1, Math.max(0, valor)));
  };

  const numeroDePaso = props.total === 0 ? 0 : Math.min(props.paso + 1, props.total);
  const estadoTextual = props.fin ? 'fin del recorrido' : props.reproduciendo ? 'reproduciendo' : 'en pausa';
  const contenidoVivo = props.fin
    ? `fin del recorrido${props.motivo !== null ? ` · ${props.motivo}` : ''}`
    : props.motivo !== null
      ? props.motivo
      : estadoTextual;
  const textoVivo = props.total > 0 ? `${contenidoVivo} · paso ${numeroDePaso}/${props.total}` : contenidoVivo;

  return (
    <div className={propios.controles} role="group" aria-label="secuencia del recorrido">
      <div className={propios.cabecera}>
        <span className={`${estilos.mono} ${propios.titulo}`}>
          {props.etiqueta !== null ? `${props.etiqueta} · paso ${numeroDePaso}/${props.total}` : 'recorrido · ninguno activo'}
        </span>
        <span className={`${estilos.mono} ${propios.estado}`} aria-live="polite">
          {textoVivo}
        </span>
      </div>
      <div className={propios.fila}>
        <div className={propios.botones}>
          <button type="button" className={estilos.btn} onClick={props.onReiniciar} disabled={!props.activo}>
            reiniciar
          </button>
          <button
            type="button"
            className={estilos.btn}
            onClick={props.onPasoAnterior}
            disabled={!props.activo || props.paso === 0}
          >
            anterior
          </button>
          <button
            type="button"
            className={`${estilos.btn} ${props.reproduciendo ? estilos.btnActivo : ''}`}
            onClick={props.onAlternarReproduccion}
            disabled={!props.activo}
            title={props.fin ? 'reproducir desde el principio' : undefined}
          >
            {props.reproduciendo ? 'pausa' : 'reproducir'}
          </button>
          <button
            type="button"
            className={estilos.btn}
            onClick={props.onPasoSiguiente}
            disabled={!props.activo || props.paso >= props.total - 1}
          >
            siguiente
          </button>
        </div>
        <div className={propios.temporal}>
          <input
            ref={deslizador}
            type="range"
            min={0}
            max={1}
            step={0.001}
            defaultValue={0}
            className={estilos.deslizador}
            style={{ width: 170 }}
            aria-label="posición en la secuencia del recorrido"
            disabled={!props.activo}
            onPointerDown={iniciarArrastre}
            onPointerUp={terminarArrastre}
            onChange={(evento) => {
              if (arrastrandoRef.current) return;
              ultimo.current.onSeek(Math.min(1, Math.max(0, evento.target.valueAsNumber)));
            }}
          />
          <span ref={lectura} className={`${estilos.mono} ${propios.lectura}`} />
        </div>
        <div className={propios.ajustes}>
          {VELOCIDADES.map((velocidad) => (
            <button
              key={`velocidad-${velocidad}`}
              type="button"
              className={`${propios.velocidad} ${props.velocidad === velocidad ? propios.velocidadActiva : ''}`}
              onClick={() => props.onVelocidad(velocidad)}
              aria-pressed={props.velocidad === velocidad}
              disabled={!props.activo}
            >
              {velocidad}×
            </button>
          ))}
          <label className={propios.bucle}>
            <input type="checkbox" checked={props.bucle} onChange={(evento) => props.onBucle(evento.target.checked)} disabled={!props.activo} />
            bucle
          </label>
        </div>
      </div>
      <div className={estilos.progresoRecorrido} aria-hidden="true">
        <div ref={barra} className={estilos.progresoLleno} style={{ width: '0%' }} />
      </div>
      <span className={estilos.notaPaso}>
        {props.nota !== null ? props.nota : 'elige un recorrido en el panel de capas'}
        {props.tipo === 'espera' ? ' · espera' : ''}
      </span>
    </div>
  );
}
