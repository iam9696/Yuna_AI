import { avanceDeEncuadre } from './encuadres.js';

export function avanceDeCamara(reducido: boolean, t: number, delta: number): number {
  if (reducido) return 1;
  return avanceDeEncuadre(t, delta);
}
