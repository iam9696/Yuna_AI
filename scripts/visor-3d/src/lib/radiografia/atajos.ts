export interface ObjetivoDeAtajo {
  readonly etiqueta: string;
  readonly rol: string | null;
  readonly editable: boolean;
  readonly padre: ObjetivoDeAtajo | null;
}

const ETIQUETAS_BLOQUEADAS: ReadonlySet<string> = new Set(['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA']);

export function atajoBloqueado(objetivo: ObjetivoDeAtajo | null): boolean {
  for (let nodo: ObjetivoDeAtajo | null = objetivo; nodo !== null; nodo = nodo.padre) {
    if (ETIQUETAS_BLOQUEADAS.has(nodo.etiqueta)) return true;
    if (nodo.rol === 'button') return true;
    if (nodo.editable) return true;
  }
  return false;
}

export function objetivoDeAtajoDesde(elemento: HTMLElement): ObjetivoDeAtajo {
  const padre = elemento.parentElement;
  return {
    etiqueta: elemento.tagName,
    rol: elemento.getAttribute('role'),
    editable: elemento.isContentEditable,
    padre: padre === null ? null : objetivoDeAtajoDesde(padre),
  };
}
