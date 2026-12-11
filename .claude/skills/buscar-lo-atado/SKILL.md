---
name: buscar-lo-atado
description: Usar al ir a marcar algo como «nuevo», al proponer un mecanismo en un diseño, borrador o encargo, o al ir a afirmar que algo «no existe». Busca el concepto por nombre y sinónimos en los índices y en los documentos de diseño, con coste fijo, y declara con ancla si ya estaba construido, decidido o investigado. No se usa al editar dentro de un módulo conocido ni al ejecutar un plan ya cerrado.
---

## Qué hace

Antes de proponer algo como nuevo, busca si ya estaba atado: construido, decidido o investigado. El
fallo que ataca es diseñar desde la conversación y desde búsquedas puntuales: el antecedente existe,
pero nadie lo buscó por concepto. El coste por iteración es fijo: nunca se lee la documentación entera.
Hermanas: `buscar-el-instrumento` mapea mediciones; `verificar-antes-de-veredicto` juzga trabajo
ajeno; esta va antes de proponer algo como nuevo.

## Procedimiento

1. **Fuentes, en este orden.** Rutas bajo `services/agents/docs/`.
   - `architecture/indices/`: la entrada general. `INDICE_NOMBRES.md` por palabra (`Palabra -> entidad > vía > consumidor`, secciones numeradas, homónimos marcados con «no confundir»); `MAPA_BLOQUES.md` por bloque de datos (`bloque -> productor > vía > [intermediarios] > consumidor`, una sección por bloque).
   - `architecture/modulos/`: la entrada por concepto. Un documento por concepto de diseño.
   - `architecture/tecnica/`: cómo funciona el programa por dentro. Capas, flujos, nombres de interfaces y estructuras internas, tanto de LLM como mecánicas.
   - `decisions/` y sus bitácoras: la historia, qué se decidió y por qué. Solo se entra siguiendo un puntero de las anteriores o con el grep del paso 4.
2. **Primero los índices.** Busca el concepto y sus sinónimos (la palabra del usuario, la del código y la del documento) en los dos índices. Lee solo la sección que toca. Si la entrada lleva «no confundir», o si la palabra sale en dos secciones con referentes distintos, es AMBIGUO hasta que digas a cuál te refieres.
3. **Sigue solo el puntero.** Abre el documento al que apunta la entrada, en `modulos/` o `tecnica/`. Como mucho dos y, en cada uno, solo el apartado pertinente, leído entero. A eso se suma la entrada de bitácora si el apartado la cita.
4. **Si los índices no tienen la entrada, un grep acotado.** Busca el término y sus sinónimos en los índices y en los títulos y primeras líneas de `architecture/modulos/`, `architecture/tecnica/`, `architecture/contratos/` y `decisions/`. Lee como mucho dos resultados, y de cada uno solo el apartado acertado. Nunca un documento de arriba abajo.
5. **Tope: los índices, dos documentos y un grep.** Los pasos 3 y 4 se excluyen: el grep solo corre si no hubo puntero. Si con eso no aparece, se declara SIN ANTECEDENTE LOCALIZADO, nunca «no existe». Si la pieza importa, se pide un barrido completo por agente: uno por frente de diseño, no uno por iteración. Ese barrido cubre también las fuentes antiguas o externas que esta skill no recorre.
6. **Declara cada pieza con ancla** (documento y apartado, o la entrada del índice):
   - EXISTE: construido. Se cita y se usa.
   - PARCIAL: existe una parte. Se dice cuál y qué falta.
   - DECIDIDO ANTES: se cita y no se rediseña. Si se quiere revocar, se dice explícitamente y con el motivo original delante.
   - AMBIGUO: la palabra apunta a varios referentes. Se nombra a cuál se refiere antes de usarla.
   - SIN ANTECEDENTE LOCALIZADO: se dice qué términos se buscaron y dónde.
7. **La entrada que falta va al dueño del índice.** Solo por uso: si el paso 2 falló y el antecedente apareció en el paso 4 o en un barrido, se propone a `document_writer_nuevo` una entrada con el concepto, los sinónimos, el documento canónico y los homónimos «no confundir». La sesión no la escribe en el índice salvo que sea ella la dueña. Nada de entradas especulativas. La desambiguación de fondo del vocabulario no es de esta skill: es de la máquina de taxonomía (`consolidador-descifrado` con los `descifrador-*`).

## Admisión

Si una línea dejaría de ser cierta cuando cambie el programa, no va en esta skill; va al índice o a su
documento. La skill solo cambia si cambia el procedimiento.
