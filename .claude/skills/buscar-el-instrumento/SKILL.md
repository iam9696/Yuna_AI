---
name: buscar-el-instrumento
description: Usar ANTES de fabricar a mano una medición, censo, conteo o inventario («cuántos hay», «esto sigue enlazando») o de encargar un script de verificación nuevo. Mapea la pregunta al ejecutable de `scripts/` que ya la contesta y a sus trampas de uso (contestar sobre cero ficheros sin avisar).
---

## Qué hace

Mapea una pregunta medible («¿cuántos…?», «¿esto sigue…?») al ejecutable que ya
la contesta, antes de fabricar la medición a mano o de encargar un script
nuevo. El fallo que ataca no es ignorar que los scripts existen: es no
reconocer que la pregunta que se tiene delante ya tiene instrumento.

## Procedimiento

1. **Antes de fabricar una medición, busca el instrumento.** Si existe, se usa
   o se manda usar. Si no existe, se **encarga** a quien pueda construirlo.
   Nunca se improvisa un censo de una sola vez que nadie podrá repetir: un
   número sin instrumento que lo reproduzca no es una medición, es una opinión
   con cifras, y no sirve de línea base para la siguiente.
2. **Dónde viven los instrumentos: dos árboles.** `scripts/` en la raíz del
   repo, agrupado por área, y `services/agents/scripts/`, agrupado por zona
   del programa (`ejecucion/`, `determinista/`, `probabilistica/`,
   `frontera-tooling/`, `governance/`, `medicion/`, `metrics/`). El contrato
   operativo de los del programa es el contrato de scripts; no
   hay guía separada: el nombre y la cabecera de cada script son su
   documentación. Se busca enumerando los dos árboles y leyendo las cabeceras
   de los candidatos.
3. **Busca en los árboles de scripts, nunca solo en `package.json`.** Muchos
   ejecutables no tienen atajo en `npm run`, y la ausencia de atajo no es
   ausencia de instrumento. Consultar solo `npm run` es exactamente cómo se
   concluye que algo no existe y se manda construirlo dos veces.
4. **Lee el script antes de lanzarlo.** Su código dice qué mide, qué excluye a
   propósito y cómo se lee su salida. Que un script arranque sin error es
   alcance, no validez: la fiabilidad de sus números se comprueba en cada uso,
   no se da por buena.
5. **Cómo se lanzan: desde la raíz del repo.** Con `node` si es `.mjs`, con
   `npx tsx` si es `.ts`, o por su puerta `npm run` si ya la tiene. Lanzados
   desde otro directorio, pueden medir un árbol ajeno o no medir nada.
6. **Un instrumento mal invocado no falla: contesta.** Antes de fiarte de un
   veredicto limpio, mira el denominador de su salida — cuántos ficheros,
   commits o rutas miró de verdad; sobre cero entradas toda comprobación sale
   en verde. Y un filtro que vacía el corpus antes de mirar también es una
   exclusión: comprueba que lo medido sea lo que la pregunta preguntaba.
7. **Si el instrumento no existe, el encargo lleva destinatario.** Cablear una
   puerta de `npm run` y editar los árboles de scripts es de
   `framework-cli-engineer`. Decidir si un detector nuevo puede bloquear o se
   queda consultivo es de `verificador-de-detectores` — que nunca lo escribe,
   para no volverse coautor de lo que gobierna.
