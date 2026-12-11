---
name: cotejar-informe-entrega
description: Usar al contrastar afirmaciones concretas de un informe de entrega con el diff y el árbol de unas revisiones Git explícitas, fila por fila y con evidencia. No usar para revisar calidad general, dar nota global, recomendar integración ni dar por ejecutados tests o builds sin salida aportada.
---

## Qué hace

Confronta lo que un informe afirma con lo observable en una entrega. El informe
es el objeto de contraste, no una fuente de hechos. Aplica
`verificar-antes-de-veredicto` antes de sostener que algo falta o está roto.

## Entrada requerida

- Informe identificado y disponible.
- Repositorio, base y entrega explícitos.
- Alcance opcional, solo cuando sea necesario para evaluar si el informe cubre
  la entrega; no sirve para añadir una revisión general del código.

Si falta el informe, el repositorio, la base o la entrega, para y pide el dato.
No sustituyas revisiones por `main` o `HEAD` por conveniencia.

## Límites

Git y lectura solamente. No edites, repares, integres, apruebes ni cambies estado.
No edites `apps/`, `data/` ni `backup/`. No consultes la documentación interna sin rol
explícito de coordinación ni tomes el archivo `utils/` como norma vigente. No
ejecutes tests, builds ni puertas: sus afirmaciones se contrastan con la salida
aportada, y cualquier ejecución necesaria queda pendiente.

## Procedimiento

1. Resuelve base y entrega a SHA completos y obtén el inventario y el diff entre
   ambos. Trabaja sobre esas revisiones, no sobre un árbol de trabajo cambiante.
2. Extrae afirmaciones concretas y separables; conserva su formulación y separa:
   - ficheros: creados, modificados, borrados, renombrados o contenidos en rutas;
   - anclas: referencias a rutas, símbolos, enlaces y apartados;
   - comportamiento: llamadas, efectos, conexiones y condiciones observables;
   - pruebas: ejecuciones, resultados, conteos, builds y otras comprobaciones.
3. Contrasta cada afirmación con `git diff`, `git show <sha>:<ruta>` y las
   lecturas del árbol de entrega necesarias. Marca `FUERA DE ALCANCE` solo lo que
   quede fuera de la comparación pedida, no lo que simplemente cueste confirmar.
4. Para una afirmación negativa («no tiene consumidor», «ya no se usa», «no está
   cableado»), no uses la ausencia de una cadena como prueba. Sigue el símbolo al
   consumidor real y lee la llamada; si no llegas a ella dentro del alcance,
   deja la afirmación `NO CONFIRMADA` y declara la búsqueda hecha.
5. Para anclas documentales, busca primero el instrumento con
   `buscar-el-instrumento`. Cuando el alcance sirva, usa el instrumento documental
   existente tras leerlo; no improvises otra implementación. Declara sus entradas,
   denominadores, cobertura y qué clase de ancla o comportamiento no comprueba.
6. No des una prueba o build por ejecutado sin salida aportada que identifique la
   comprobación y su resultado. «Verde», «pasa» o una lista de pruebas sin salida
   quedan `NO CONFIRMADA`. No inventes conteos ni derives éxito de ausencia de errores.
7. Registra también omisiones materiales: cambios visibles en el diff que alteran
   el sentido de las afirmaciones del informe y que este no menciona. No conviertas
   esto en una auditoría de calidad general.
8. Si el material supera lo examinable, para y declara cobertura parcial. Una
   afirmación no examinada no cuenta como confirmada ni como refutada.

## Salida

Una fila por afirmación, con exactamente un estado:

```
AFIRMACIÓN | CONFIRMADA | NO CONFIRMADA | FUERA DE ALCANCE | EVIDENCIA
```

`EVIDENCIA` explica el contraste: revisión, ruta, símbolo, consumidor, salida
aportada o límite concreto. `NO CONFIRMADA` significa que la evidencia no basta;
no equivale a falsa. Marca el estado elegido y deja los demás sin marcar.

Añade:

```
OMISIONES MATERIALES DE LA ENTREGA: <cambios relevantes no mencionados y evidencia>
DENOMINADOR: <afirmaciones examinadas>/<afirmaciones extraídas>, desglosado por estado>
NO PUDE VERIFICAR: <afirmaciones, salidas o zonas no examinadas y motivo>
COMPROBACIONES MECÁNICAS PENDIENTES: <tests, builds u otras medidas no ejecutadas>
```

No emitas nota global, veredicto de aprobación ni recomendación de integración.

## Parada

Para si falta una entrada obligatoria, no puede resolverse una revisión, el
informe no contiene afirmaciones contrastables, o la cobertura exige ampliar el
alcance. Declara lo alcanzado y lo pendiente; no completes por plausibilidad.
