---
name: aterrizar-entrega-en-disco
description: Usar al cerrar un despacho para comprobar que el informe declarado existe realmente en la rama de informe del remoto upstream, que el fichero creció y que sus anclas resuelven. No usar para fusionar, integrar, aprobar contenido, ejecutar pruebas ni dar por entregado lo que solo aparece en el chat.
---

## Qué hace

Contrasta la entrega declarada con objetos Git y contenido legible. Aplica la
disciplina de aterrizaje de `cierre-de-despacho` y el contraste de
`cotejar-informe-entrega`; no sustituye una revisión de calidad ni una integración.

## Entrada requerida

- Encargo, remoto upstream, rama exacta `informe/<encargo>` y ruta del informe.
- SHA de entrega declarado o referencia remota ya disponible localmente.
- Base explícita para demostrar crecimiento, y anclas citadas que se deben comprobar.

Si falta encargo, ruta, base o referencia, para y pide el dato. No elijas una rama
por parecido ni des por actual una referencia local sin declarar su procedencia.

## Límites

Lectura de objetos Git ya disponibles y del filesystem sin modificar. No uses
`fetch`, `push`, `merge`, `checkout`, `reset`, `clean`, `restore`, `stash`,
`worktree` ni cambios de rama o configuración. No escribas el informe ni sus anclas.
No edites `apps/`, `data/` ni `backup/`; no consultes la documentación interna sin rol
explícito ni uses `utils/` archivado como norma. No ejecutes pruebas ni builds.

## Procedimiento

1. Resuelve `upstream/informe/<encargo>` con `git rev-parse --verify` y registra el
   SHA completo. Si no está disponible localmente, informa `AUSENTE` o
   `NO CONFIRMADO` según la evidencia; no uses red para completar el cierre.
2. Comprueba que la ruta exacta existe en ese SHA con `git cat-file` o
   `git show <sha>:<ruta>`. Un informe pegado en el mensaje no cuenta como entrega.
3. Compara el contenido con la base explícita: tamaño y diferencia del fichero, no
   solo el mensaje del commit. «Creció» exige contenido añadido respecto de la base;
   un fichero nuevo se declara como tal, sin inventar una base anterior.
4. Extrae las anclas citadas y resuélvelas contra la misma revisión de entrega,
   salvo que el informe declare otra. Distingue ruta, símbolo, enlace y apartado.
   Para afirmaciones de ausencia o cableado, sigue al consumidor real conforme a
   `verificar-antes-de-veredicto`; no confundas falta de cadena con falta de uso.
5. Antes de medir anclas con un script, aplica `buscar-el-instrumento` y lee el
   instrumento. Declara su denominador, cobertura y lo que no comprueba. Si no
   cubre una ancla, déjala no verificada en vez de improvisar una falsa cobertura.
6. Si la referencia o el contenido no pueden leerse, o el volumen supera el alcance,
   para y declara cobertura parcial. No rellenes anclas ni resultados ausentes.

## Salida

```
INFORME PRESENTE | AUSENTE | NO CONFIRMADO
RAMA Y SHA: <upstream/informe/<encargo>> | <SHA completo>
RUTA Y CRECIMIENTO: <ruta> | <nuevo o tamaño base → entrega, con diferencia observada>
ANCLAS VERIFICADAS/TOTAL: <N>/<total extraído>, con anclas y evidencia por fila
LO QUE NO SE PUDO COMPROBAR: <referencia, contenido, anclas o cobertura pendiente>
COMPROBACIONES MECÁNICAS PENDIENTES: <tests, builds o mediciones no ejecutadas>
```

Marca exactamente un estado de presencia. No fusiones, integres, apruebes ni
cambies estado. Un informe presente no implica que sus afirmaciones sean ciertas.

## Parada

Para si falta una entrada, la rama o el fichero no resuelven, no hay base para el
crecimiento, o el contraste excede el alcance. Declara lo no comprobado y no
conviertas la ausencia de evidencia en entrega satisfactoria.
