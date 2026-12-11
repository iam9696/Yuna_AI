

import estilos from './estilos.module.css';

export interface PropsCabecera {
  readonly tituloDeVista: string;
  readonly contexto: string;
  readonly cargando: boolean;
  readonly panelIzqPlegado: boolean;
  readonly haySeleccion: boolean;
  readonly hayCapaEnFoco: boolean;
  readonly hayPiezaSeleccionada: boolean;
  readonly acercamientoActivo: boolean;
  readonly onAlternarPanelIzq: () => void;
  readonly onAcercarseAPieza: () => void;
  readonly onVistaDeCamara: (tipo: 'iso' | 'planta' | 'alzado' | 'lateral' | 'encuadre' | 'encuadre-capa') => void;
  readonly onExportarEstado: () => void;
}

export default function Cabecera({
  tituloDeVista,
  contexto,
  cargando,
  panelIzqPlegado,
  haySeleccion,
  hayCapaEnFoco,
  hayPiezaSeleccionada,
  acercamientoActivo,
  onAlternarPanelIzq,
  onAcercarseAPieza,
  onVistaDeCamara,
  onExportarEstado,
}: PropsCabecera) {
  return (
    <header className={estilos.cabecera}>
      <div className={estilos.marca}>
        FRAME <span>/ Radiografía</span>
      </div>
      <div className={`${estilos.contextoDato} ${estilos.mono}`} title={contexto}>
        {contexto}
      </div>
      <div className={estilos.badgeVista}>{tituloDeVista}</div>
      <div className={estilos.espaciador} />
      <span className={estilos.contadorPiezas}>{cargando ? 'cargando escena…' : 'escena lista'}</span>
      <button type="button" className={estilos.btn} onClick={() => onVistaDeCamara('iso')}>
        isométrica
      </button>
      <button type="button" className={estilos.btn} onClick={() => onVistaDeCamara('planta')}>
        planta
      </button>
      <button type="button" className={estilos.btn} onClick={() => onVistaDeCamara('alzado')}>
        alzado
      </button>
      <button type="button" className={estilos.btn} onClick={() => onVistaDeCamara('lateral')}>
        lateral
      </button>
      <button
        type="button"
        className={`${estilos.btn} ${haySeleccion ? estilos.btnActivo : ''}`}
        onClick={() => onVistaDeCamara('encuadre')}
        disabled={!haySeleccion}
      >
        encuadrar selección
      </button>
      <button
        type="button"
        className={`${estilos.btn} ${acercamientoActivo || hayPiezaSeleccionada ? estilos.btnActivo : ''}`}
        onClick={onAcercarseAPieza}
        disabled={!hayPiezaSeleccionada && !acercamientoActivo}
      >
        {acercamientoActivo ? 'volver del acercamiento' : 'acercarse a la pieza'}
      </button>
      <button
        type="button"
        className={`${estilos.btn} ${hayCapaEnFoco ? estilos.btnActivo : ''}`}
        onClick={() => onVistaDeCamara('encuadre-capa')}
        disabled={!hayCapaEnFoco}
      >
        encuadrar capa
      </button>
      <button type="button" className={estilos.btn} onClick={onExportarEstado}>
        copiar estado
      </button>
      <button type="button" className={estilos.btn} onClick={onAlternarPanelIzq} aria-pressed={panelIzqPlegado}>
        capas
      </button>
    </header>
  );
}
