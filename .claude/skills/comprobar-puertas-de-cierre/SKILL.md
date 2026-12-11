---
name: comprobar-puertas-de-cierre
description: Usar antes de dar por terminado un cambio para ejecutar y mostrar las puertas de documentación, tipos y pruebas que correspondan al módulo, con salida real y denominador. No usar como hook de obligación, veredicto global, licencia para integrar ni motivo para declarar pasada una puerta no ejecutada.
---

## Qué hace

Define el cierre que el agente debe ejecutar y mostrar por puerta. Esta receta no
es el mecanismo que obliga a ejecutarla ni sustituye a un hook. No hay verde por
ausencia de errores visibles: cada puerta tiene comando, salida, código de salida
y denominador, o queda `NO EJECUTADA` con su motivo.

## Entrada requerida

- Módulos y ficheros tocados, con sus contratos `CLAUDE.md` aplicables.
- Entorno y directorio de ejecución explícitos.
- Línea base de fallos previos cuando se afirme que un fallo ya existía.
- Puertas requeridas por el encargo, si las hay.

Si no puede determinarse qué contratos aplican, para y pide el alcance. No asumas
que una puerta no aplica porque otra haya pasado.

## Límites

Ejecuta solo las puertas aplicables y no modifiques código, configuración ni estado
para conseguir un verde. No edites `apps/`, `data/` ni `backup/`; no consultes
la documentación interna sin rol explícito ni uses `utils/` archivado como norma. No
relajes filtros ni cambies umbrales. No ejecutes «puertas de union» (scripts)
como puerta corta: antes de citarlo, lee su contrato completo, incluidas sus
escrituras y requisitos de worktree; pertenece a la unión, no a este cierre.

## Procedimiento

1. Lee el `CLAUDE.md` raíz y el de cada módulo tocado. Determina por separado las
   puertas de la raíz y de `services/agents/gateway/`, que tiene
   sus propios `tsc`, `lint` y `build`. Declara las que no aplican y por qué.
2. Antes de ejecutar una medición no conocida, aplica `buscar-el-instrumento` y lee
   el instrumento o el script de la puerta. Usa el directorio que su contrato exige;
   no cambies de proyecto ni de intérprete para obtener otro resultado.
3. Ejecuta `npm run verify:docs` para cambios documentales o cuando el contrato lo
   exija. Conserva la salida real, el código de salida y el denominador de documentos,
   enlaces o comprobaciones que el comando efectivamente examine.
4. Ejecuta `./node_modules/.bin/tsc -p tsconfig.json` (el tsconfig ya lleva `noEmit`) desde el
   proyecto que corresponda. Para Mission Control, usa su propio proyecto y sus puertas
   declaradas; no las confundas con las de raíz.
5. Cuando se haya tocado código, ejecuta `npm test` en el ámbito que corresponda.
   Si el contrato exige `lint`, `build`, corpus u otra puerta, ejecútala por separado.
6. Registra cada resultado con su código de salida y denominador real: ficheros,
   pruebas, suites, enlaces, líneas de diagnóstico u otra unidad que la salida
   efectivamente declare. Si no hay denominador disponible, escribe
   `NO DECLARADO POR LA SALIDA`; no lo estimes.
7. Distingue fallo introducido de línea base solo mediante una ejecución comparable
   de la base o una salida previa identificada. Un fallo conocido no vuelve verde la
   entrega: queda `FALLO YA PRESENTE` con evidencia, y lo no demostrado queda
   `NO CONFIRMADO`.
8. No repitas una puerta hasta obtener verde ni selecciones solo la salida favorable.
   Si no se ejecutó, marca `NO EJECUTADA` y explica el motivo. Si se interrumpe,
   conserva ese resultado y no lo conviertas en aprobado.
   Excepción de intermitencia: una puerta con fallo de reloj o concurrencia
   (como un banco de duración) puede repetirse **aislada, una sola vez, como
   diagnóstico**, y se deja escrito el resultado de ambas ejecuciones. No se
   repite para borrar el fallo: se repite para saber si es intermitente.
9. Después de las puertas, comprueba si modificaron el árbol y declara cualquier
   cambio generado. No lo reviertas ni lo ocultes dentro de esta receta.

## Salida

Una fila por puerta, sin agregarlas en un veredicto global:

```
PUERTA | COMANDO | EXIT | DENOMINADOR | RESULTADO | NO EJECUTADA (motivo)
```

`RESULTADO` distingue `VERDE`, `FALLO`, `FALLO YA PRESENTE` y `NO CONFIRMADO`.
En una puerta no ejecutada, `EXIT` es `NO EJECUTADO` y el último campo es obligatorio.
En una ejecutada, ese campo queda vacío. Adjunta la ubicación de la salida real o
el extracto relevante, sin inventar resultados ni conteos.

Añade `COBERTURA NO EXAMINADA` y `CAMBIOS DEL ÁRBOL TRAS LAS PUERTAS`. Cada puerta
se informa por separado; no emitas aprobación, integración ni cierre automático.

## Parada

Para si falta alcance, entorno o una condición previa de la puerta; si una puerta
falla; o si continuar requeriría modificar código, configuración o estado. Muestra
las filas ya obtenidas y deja el resto como `NO EJECUTADA`, nunca como pasada.
