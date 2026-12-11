---
name: leer-run-por-epocas
description: Usar antes de apoyar una conclusión, un diseño o un encargo en una corrida, medición, sondeo, informe o teoría de una época anterior al marco actual, y al revisar por qué una idea se dio por fallida o refutada. Obliga a fechar la evidencia contra el marco desde el que se lee, separar los defectos de la época de los del concepto, marcar lo que hay que reevaluar con el marco nuevo y buscar dónde ideas de épocas distintas se reencuentran. No usar para medir de nuevo por sí misma (señala qué medir), ni para migrar o reparar datos viejos.
---

## Por qué existe

Una corrida o una medición comprobó algo **con el marco de su época**: las mecánicas que existían, los contratos que se cargaban, los lectores que había. Si ese marco estaba mal desarrollado (una caída, un contexto que no tocaba, un departamento equivocado, una malla fija, un juez sin veredicto, una truncación), lo que «demostró» puede ser un defecto de la época y no del concepto. Y al revés: algo que entonces falló puede funcionar con el marco actual. Leer evidencia de otra época como si fuera de hoy produce dos errores caros:

- **Matar una idea por una medición prematura** (una métrica tomada sin lectores, formato ni contexto real no refuta la idea: es una medición de otra época).
- **Dar autoridad a una cifra vieja** (las corridas de caza de errores no son veredicto del sistema).

## Procedimiento

### 1. Fija el marco desde el que lees

Escribe en una línea: fecha, base (`git rev-parse upstream/main` o la rama que se mida) y las mecánicas relevantes para la pregunta que hoy existen y antes no (o al revés). Si no sabes qué mecánicas cambiaron, búscalo antes de seguir (`git log -S '<símbolo>'` sobre los ficheros dueños, las bitácoras de la documentación interna).

### 2. Fecha cada evidencia

Por cada corrida, cifra, informe o teoría que uses:

- **Era:** fecha y base (SHA) en que se produjo. Para una corrida, la base de su acta de arranque o el commit vigente ese día; para una teoría, la fecha del documento y qué datos tenía delante.
- **Clase:** `caza de errores` (corrida lanzada para encontrar fallos), `medición` (instrumento sobre datos) o `teoría` (formulación sin dato propio).
- **Qué comprobó realmente**, en una frase, separado de lo que se concluyó de ello.

Nunca «hoy», «actualmente» ni «ya no» sin fecha.

### 3. Separa los defectos de la época

Para cada evidencia, lista los defectos mecánicos de su época que pudieron producir el resultado, con ancla si la hay. Los habituales:

- la corrida se cayó o se cortó desde fuera (sin acta de cierre);
- el contexto cargado no era el que tocaba (campo entero por departamento, contratos que nadie pidió);
- el departamento o la malla no correspondía, o la malla era fija y no se levantaba por requisito;
- el juez no emitió veredicto o se truncó, y el resultado se leyó como juicio;
- el instrumento contaba otra cosa (reclamados por cumplidos, capítulo por activo, texto por identidad);
- faltaba el lector: el dato existía, pero nadie lo leía ni lo consumía.

Si un defecto de la época basta para explicar el resultado, el resultado **no habla del concepto**.

### 4. Asigna vigencia

| Estado | Cuándo |
|---|---|
| VIGENTE | Lo comprobado no depende de mecánicas cambiadas desde entonces, o se re-midió en el marco actual. |
| SUPERADO | El marco cambió lo que se midió; vale solo como foto de época. |
| VERIFICAR | No se sabe si el cambio de marco lo afecta; hace falta comprobarlo antes de usarlo. |
| REEVALUAR | Se dio por fallido o refutado con un marco que tenía defectos de época capaces de explicarlo: puede funcionar ahora. Se vuelve a probar con el marco actual antes de descartarlo. |

Los datos de una era vieja no se convierten ni se migran: se reevalúa la idea con una corrida o medición nueva del marco actual.

### 5. Busca los reencuentros

Antes de cerrar, busca si lo que se está evaluando converge con ideas de otras épocas que entonces parecían distintas o fallidas, y anota el punto donde se reencuentran o emergen, con las dos anclas.

Un reencuentro no es una decisión: se registra para que quien diseñe parta de él (skill `buscar-lo-atado`).

## Salida

Una tabla, una fila por evidencia:

| Fuente | Era (fecha, base, clase) | Qué comprobó | Defectos de época | Vigencia | Reencuentro |
|---|---|---|---|---|---|

Debajo, en llano: qué conclusiones del trabajo actual se sostienen solo con evidencia VIGENTE, cuáles dependen de VERIFICAR o REEVALUAR, y qué habría que medir para salir de la duda.

## Instrumentos que ya existen

- `npm run marco:vigencia -- <revision> <graph.json>` («vigencia» (scripts)): comprueba en una revisión si las rutas y símbolos citados por una evidencia siguen existiendo, por identidad, no por texto.
- `git log -S '<cadena>' -- <fichero>`: fecha en que entró o salió una regla o una mecánica.

## Límites

- No re-mide ni lanza corridas: dice qué hay que medir.
- No edita `data/`, `backup/` ni `apps/`.
- No convierte una evidencia SUPERADO en argumento contra una idea, ni una VIGENTE en veredicto de calidad: la calidad la juzga quien tiene autoridad para ello.
