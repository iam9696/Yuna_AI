
import { COLOR_ENTRADA, COLOR_SALIDA } from '../../lib/radiografia/vista.js';
import { CAPA_POR_ID } from '../../lib/radiografia/capas.js';
import { APERTURA_MAXIMA } from '../../lib/radiografia/geometria.js';
import type { Radiografia } from '../../lib/radiografia/modelo.js';
import type { EstadoDeVista } from '../../lib/radiografia/vista.js';
import ControlesMotionTrace, { type PropsControlesMotionTrace } from './ControlesMotionTrace.js';
import estilos from './estilos.module.css';

export interface PropsFranja {
  readonly radiografia: Radiografia;
  readonly vista: EstadoDeVista;
  readonly conteos: { piezas: number; aristas: number };
  readonly player: PropsControlesMotionTrace;
  readonly onSeparacion: (valor: number) => void;
  readonly onIntensidadDeApertura: (valor: number) => void;
  readonly onCerrarApertura: () => void;
  readonly onCorte: (activo: boolean) => void;
  readonly onPosicionDeCorte: (valor: number) => void;
}

export default function FranjaInferior({
  radiografia,
  vista,
  conteos,
  player,
  onSeparacion,
  onIntensidadDeApertura,
  onCerrarApertura,
  onCorte,
  onPosicionDeCorte,
}: PropsFranja) {

  return (
    <footer className={estilos.franja}>
      <div className={estilos.franjaSeccion}>
        <span className={estilos.franjaEtiqueta}>láminas</span>
        <div className={estilos.franjaControles}>
          <span className={estilos.valorDeslizador}>fusionada</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={vista.separacion}
            onChange={(evento) => onSeparacion(Number(evento.target.value))}
            className={estilos.deslizador}
            style={{ width: 150 }}
            aria-label="separación de láminas"
          />
          <span className={estilos.valorDeslizador}>explotada</span>
        </div>
      </div>
      <div className={estilos.franjaSeccion}>
        <span className={estilos.franjaEtiqueta}>
          apertura local{vista.capaEnFoco !== null ? ` · ${vista.capaEnFoco}` : ' · ninguna lámina'}
        </span>
        <div className={estilos.franjaControles}>
          <span className={estilos.valorDeslizador}>cerrada</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={vista.apertura}
            onChange={(evento) => onIntensidadDeApertura(Number(evento.target.value))}
            className={estilos.deslizador}
            style={{ width: 110 }}
            disabled={vista.capaEnFoco === null}
            aria-label="apertura alrededor de la lámina enfocada"
          />
          <span className={estilos.valorDeslizador}>
            {vista.capaEnFoco !== null ? `±${(vista.apertura * APERTURA_MAXIMA).toFixed(1)}` : '±0'}
          </span>
          <button
            type="button"
            className={estilos.btn}
            onClick={onCerrarApertura}
            disabled={vista.capaEnFoco === null}
          >
            cerrar hueco
          </button>
        </div>
      </div>
      <div className={estilos.franjaSeccion}>
        <span className={estilos.franjaEtiqueta}>
          tomografía{vista.corte.activo ? ' · corte activo' : ''}
          {vista.aislamientoRegion !== null ? ' · ámbito aislado' : ''}
        </span>
        <div className={estilos.franjaControles}>
          <button
            type="button"
            className={`${estilos.btn} ${vista.corte.activo ? estilos.btnActivo : ''}`}
            onClick={() => onCorte(!vista.corte.activo)}
          >
            plano de corte
          </button>
          <input
            type="range"
            min={-32}
            max={32}
            step={0.5}
            value={vista.corte.posicion}
            onChange={(evento) => onPosicionDeCorte(Number(evento.target.value))}
            className={estilos.deslizador}
            style={{ width: 110 }}
            disabled={!vista.corte.activo}
            aria-label="posición del plano de corte"
          />
          <span className={estilos.valorDeslizador}>x={vista.corte.posicion.toFixed(0)}</span>
        </div>
      </div>
      {vista.seleccion?.tipo === 'nodo' ? (
        <div className={estilos.franjaSeccion}>
          <span className={estilos.franjaEtiqueta}>conexiones de la pieza</span>
          <div className={estilos.leyenda}>
            <span className={estilos.itemLeyenda}>
              <span className={estilos.trazoLeyenda} style={{ borderColor: COLOR_ENTRADA }} /> entrada · lo que consume
            </span>
            <span className={estilos.itemLeyenda}>
              <span className={estilos.trazoLeyenda} style={{ borderColor: COLOR_SALIDA }} /> salida · quién la consume
            </span>
          </div>
        </div>
      ) : null}
      <div className={`${estilos.franjaSeccion} ${estilos.franjaSeccionElastica}`}>
        <span className={estilos.franjaEtiqueta}>recorrido</span>
        <ControlesMotionTrace {...player} />
      </div>
      <div className={estilos.franjaSeccion}>
        <span className={estilos.franjaEtiqueta}>gramática de las relaciones</span>
        <div className={estilos.leyenda}>
          <span className={estilos.itemLeyenda}>
            <span className={estilos.trazoLeyenda} style={{ borderColor: CAPA_POR_ID.L05.color }} /> dirigida
          </span>
          <span className={`${estilos.itemLeyenda} ${estilos.itemLeyendaOcultable}`}>
            <span className={`${estilos.trazoLeyenda} ${estilos.trazoDiscontinuo}`} /> propuesta
          </span>
          <span className={`${estilos.itemLeyenda} ${estilos.itemLeyendaOcultable} ${estilos.itemLeyendaOcultable2}`}>
            <span className={`${estilos.trazoLeyenda} ${estilos.trazoPunteado}`} /> inferencia
          </span>
          <span className={`${estilos.itemLeyenda} ${estilos.itemLeyendaOcultable3}`}>◎ espera</span>
          <span className={`${estilos.itemLeyenda} ${estilos.itemLeyendaOcultable2}`} style={{ color: '#83c5ae' }}>
            ┆ registro
          </span>
          <span className={`${estilos.itemLeyenda} ${estilos.itemLeyendaOcultable3}`} style={{ color: '#E88FB8' }}>
            ● actor
          </span>
          <span className={`${estilos.itemLeyenda} ${estilos.itemLeyendaOcultable3}`} style={{ color: '#A9B4BB' }}>
            ● módulo
          </span>
          <span className={`${estilos.itemLeyenda} ${estilos.itemLeyendaOcultable3}`} style={{ color: '#B08CE0' }}>
            ● contrato
          </span>
          <span className={`${estilos.itemLeyenda} ${estilos.itemLeyendaOcultable3}`} style={{ color: '#5FD9C0' }}>
            ● dato
          </span>
        </div>
      </div>
      <div className={estilos.franjaSeccion}>
        <span className={estilos.franjaEtiqueta}>censo · sin traza de run</span>
        <div className={estilos.franjaControles}>
          <span className={estilos.contadorPiezas}>
            {conteos.piezas}p · {conteos.aristas}a · {radiografia.ref}
          </span>
        </div>
        <div className={estilos.advertenciaRun} title={radiografia.advertenciaDeRun}>
          replay desactivado · sin traza de run
        </div>
      </div>
    </footer>
  );
}
