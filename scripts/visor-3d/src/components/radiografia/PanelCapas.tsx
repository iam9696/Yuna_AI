
import { CAPAS, PRESETS_DE_CAPAS } from '../../lib/radiografia/capas.js';
import type { LayerId, Radiografia } from '../../lib/radiografia/modelo.js';
import type { EstadoDeVista } from '../../lib/radiografia/vista.js';
import estilos from './estilos.module.css';

export interface PropsPanelCapas {
  readonly radiografia: Radiografia;
  readonly vista: EstadoDeVista;
  readonly conteoPorCapa: Readonly<Record<LayerId, { piezas: number; aristas: number }>>;
  readonly onAlternarCapa: (capa: LayerId) => void;
  readonly onFijarOpacidad: (capa: LayerId, opacidad: number) => void;
  readonly onAislarCapa: (capa: LayerId | null) => void;
  readonly onAbrirAlrededor: (capa: LayerId) => void;
  readonly onAplicarPreset: (capas: readonly LayerId[]) => void;
  readonly onBuscar: (texto: string) => void;
  readonly onFiltroDeEvidencia: (filtro: 'todas' | 'confirmadas' | 'no-confirmadas') => void;
  readonly onSeleccionarBucle: (id: string | null) => void;
  readonly onActivarRecorrido: (id: string | null) => void;
  readonly onAislarRegion: (id: string | null) => void;
}

export default function PanelCapas({
  radiografia,
  vista,
  conteoPorCapa,
  onAlternarCapa,
  onFijarOpacidad,
  onAislarCapa,
  onAbrirAlrededor,
  onAplicarPreset,
  onBuscar,
  onFiltroDeEvidencia,
  onSeleccionarBucle,
  onActivarRecorrido,
  onAislarRegion,
}: PropsPanelCapas) {
  const regiones = radiografia.nodos.filter((nodo) => nodo.tipo === 'region');
  return (
    <div>
      <div className={estilos.seccionPanel}>
        <div className={estilos.tituloSeccion}>presets</div>
        <div className={estilos.chips}>
          {PRESETS_DE_CAPAS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={estilos.chip}
              onClick={() => onAplicarPreset(preset.capas)}
              title={preset.capas.join(' ')}
            >
              {preset.nombre}
            </button>
          ))}
        </div>
      </div>
      <div className={estilos.seccionPanel}>
        <div className={estilos.tituloSeccion}>capas</div>
        {CAPAS.map((capa) => {
          const activa = vista.capasActivas[capa.id];
          const conteo = conteoPorCapa[capa.id];
          return (
            <div key={capa.id} className={estilos.filaCapa} title={capa.contenido}>
              <span className={estilos.simboloCapa} style={{ color: capa.color }}>
                {capa.simbolo}
              </span>
              <span
                className={`${estilos.nombreCapa} ${activa ? '' : estilos.nombreCapaInactiva}`}
                onClick={() => onAlternarCapa(capa.id)}
              >
                <span className={`${estilos.idCapa} ${estilos.mono}`}>{capa.id}</span>
                {capa.nombre}
                <span className={estilos.idCapa} style={{ marginLeft: 6 }}>
                  {conteo.piezas}p/{conteo.aristas}a
                </span>
              </span>
              <button
                type="button"
                className={`${estilos.btnAislar} ${vista.capaEnFoco === capa.id ? estilos.btnAbrirActivo : ''}`}
                onClick={() => onAbrirAlrededor(capa.id)}
                title="abrir un hueco alrededor de esta lámina"
              >
                ⌖
              </button>
              <button
                type="button"
                className={`${estilos.btnAislar} ${vista.capaAislada === capa.id ? estilos.btnAislarActivo : ''}`}
                onClick={() => onAislarCapa(vista.capaAislada === capa.id ? null : capa.id)}
                title="aislar esta capa"
              >
                ◎
              </button>
              <input
                type="range"
                min={0.15}
                max={1}
                step={0.05}
                value={vista.opacidadPorCapa[capa.id]}
                onChange={(evento) => onFijarOpacidad(capa.id, Number(evento.target.value))}
                className={estilos.opacidadCapa}
                aria-label={`opacidad de ${capa.nombre}`}
              />
              <button
                type="button"
                className={`${estilos.switch} ${activa ? estilos.switchActivo : ''}`}
                onClick={() => onAlternarCapa(capa.id)}
                aria-label={`alternar ${capa.nombre}`}
              />
            </div>
          );
        })}
      </div>
      <div className={estilos.seccionPanel}>
        <div className={estilos.tituloSeccion}>búsqueda</div>
        <input
          type="search"
          className={estilos.entrada}
          placeholder="pieza, alias o id…"
          value={vista.busqueda}
          onChange={(evento) => onBuscar(evento.target.value)}
        />
        <div className={estilos.tituloSeccion} style={{ marginTop: 10 }}>
          evidencia
        </div>
        <div className={estilos.chips}>
          <button
            type="button"
            className={`${estilos.chip} ${vista.filtroEvidencia === 'todas' ? estilos.chipActivo : ''}`}
            onClick={() => onFiltroDeEvidencia('todas')}
          >
            todas
          </button>
          <button
            type="button"
            className={`${estilos.chip} ${vista.filtroEvidencia === 'confirmadas' ? estilos.chipActivo : ''}`}
            onClick={() => onFiltroDeEvidencia('confirmadas')}
          >
            solo confirmadas
          </button>
          <button
            type="button"
            className={`${estilos.chip} ${vista.filtroEvidencia === 'no-confirmadas' ? estilos.chipActivo : ''}`}
            onClick={() => onFiltroDeEvidencia('no-confirmadas')}
          >
            propuestas y discrepancias
          </button>
        </div>
      </div>
      <div className={estilos.seccionPanel}>
        <div className={estilos.tituloSeccion}>ámbito del corte</div>
        <div className={estilos.chips}>
          <button
            type="button"
            className={`${estilos.chip} ${vista.aislamientoRegion === null ? estilos.chipActivo : ''}`}
            onClick={() => onAislarRegion(null)}
          >
            todo el grafo
          </button>
          {regiones.map((region) => (
            <button
              key={region.id}
              type="button"
              className={`${estilos.chip} ${vista.aislamientoRegion === region.id ? estilos.chipActivo : ''}`}
              onClick={() => onAislarRegion(vista.aislamientoRegion === region.id ? null : region.id)}
            >
              {region.etiqueta.toLowerCase()}
            </button>
          ))}
        </div>
      </div>
      <div className={`${estilos.seccionPanel} ${estilos.tituloSeccion}`} style={{ paddingBottom: 4 }}>
        bucles
      </div>
      <div className={estilos.listaScroll}>
        {radiografia.bucles.map((bucle) => (
          <div
            key={bucle.id}
            className={`${estilos.elementoLista} ${vista.bucleActivo === bucle.id ? estilos.elementoActivo : ''}`}
            role="button"
            tabIndex={0}
            aria-pressed={vista.bucleActivo === bucle.id}
            aria-label={`bucle ${bucle.etiqueta}, familia ${bucle.familia} · ${bucle.naturaleza}`}
            onClick={() => onSeleccionarBucle(vista.bucleActivo === bucle.id ? null : bucle.id)}
            onKeyDown={(evento) => {
              if (evento.key === 'Enter' || evento.key === ' ') {
                evento.preventDefault();
                evento.stopPropagation();
                onSeleccionarBucle(vista.bucleActivo === bucle.id ? null : bucle.id);
              }
            }}
          >
            <div className={estilos.etiquetaFamilia}>
              {bucle.familia} · {bucle.naturaleza}
            </div>
            <div className={estilos.nombreElemento}>{bucle.etiqueta}</div>
          </div>
        ))}
        <div className={`${estilos.seccionPanel} ${estilos.tituloSeccion}`} style={{ paddingBottom: 4 }}>
          recorridos
        </div>
        {radiografia.recorridos.map((recorrido) => (
          <div
            key={recorrido.id}
            className={`${estilos.elementoLista} ${vista.recorrido?.id === recorrido.id ? estilos.elementoActivo : ''}`}
            role="button"
            tabIndex={0}
            aria-pressed={vista.recorrido?.id === recorrido.id}
            aria-label={`recorrido ${recorrido.etiqueta}, ${recorrido.sintetico ? 'ejemplo sintético sobre aristas reales' : 'recorrido'}`}
            onClick={() => onActivarRecorrido(vista.recorrido?.id === recorrido.id ? null : recorrido.id)}
            onKeyDown={(evento) => {
              if (evento.key === 'Enter' || evento.key === ' ') {
                evento.preventDefault();
                evento.stopPropagation();
                onActivarRecorrido(vista.recorrido?.id === recorrido.id ? null : recorrido.id);
              }
            }}
          >
            <div className={estilos.etiquetaFamilia}>
              {recorrido.sintetico ? 'ejemplo sintético sobre aristas reales' : 'recorrido'}
            </div>
            <div className={estilos.nombreElemento}>{recorrido.etiqueta}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
