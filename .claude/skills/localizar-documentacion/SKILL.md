---
name: localizar-documentacion
description: Usar para localizar una respuesta documental concreta con términos, sinónimos y raíces explícitas, citando documento y apartado sin releer el corpus. No usar para proponer diseño, verificar código, decidir entre referentes ambiguos ni afirmar que algo no existe por no haberlo localizado.
---

## Qué hace

Localiza qué dicen las fuentes documentales sobre una pregunta concreta y con qué
anclas. No propone diseño, no verifica implementación y no elige arbitrariamente
entre significados. Para el corpus del framework sigue el procedimiento acotado
de `buscar-lo-atado`; esta tarea devuelve la respuesta localizada, no una propuesta
de mecanismo.

## Entrada requerida

- Una pregunta concreta.
- Términos usados por el usuario y sinónimos de búsqueda.
- Raíces documentales explícitas.

Si falta la pregunta o las raíces, para y pide el dato. Conserva la palabra del
usuario aunque difiera de la del corpus; declara los sinónimos que añadas.

## Límites

Solo lectura documental. No consultes la documentación interna sin petición expresa
de asumir coordinación. No uses material archivado de `utils/` como norma vigente;
si aparece, decláralo como exclusión o antecedente histórico, según se haya pedido.
No edites `apps/`, `data/` ni `backup/`. No ejecutes pruebas ni builds y no
conviertas una descripción documental en comprobación del código.

## Procedimiento

1. Formula la consulta sin ampliarla y lista términos y sinónimos. Si una palabra
   tiene referentes distintos, conserva todas las acepciones encontradas.
2. Para el corpus del framework, empieza por los dos índices de
   la documentación interna: `INDICE_NOMBRES.md` por palabra y
   `MAPA_BLOQUES.md` por bloque de datos. Lee solo las entradas pertinentes y aplica
   el orden y el tope de `buscar-lo-atado`; no releas el corpus.
3. Sigue los punteros de los índices. Como máximo dos documentos tras los índices
   y, de cada uno, solo los apartados pertinentes, leídos completos. Una entrada de
   bitácora citada por el apartado puede aportar la resolución y su porqué; no
   habilita una lectura general de bitácoras.
4. Solo si los índices no dan puntero, haz un grep acotado con los términos en las
   raíces dadas. Lee como máximo dos resultados pertinentes y solo el apartado
   acertado. No combines el grep con una segunda ronda libre de documentos.
5. Si una raíz distinta del corpus del framework no tiene índices, busca términos y
   sinónimos solo en títulos, índices y encabezados disponibles dentro de esa raíz;
   aplica el mismo tope de dos documentos y declara la estrategia usada.
6. Extrae únicamente lo que responde a la consulta. Cada afirmación documental lleva
   ancla por documento y apartado, no por línea. Distingue cita directa, paráfrasis
   y divergencia entre fuentes.
7. Si un término conduce a referentes distintos y los apartados no resuelven cuál
   responde a la pregunta, clasifica `AMBIGUO` y nombra las opciones. No elijas una
   para producir una respuesta tajante.
8. Si el recorrido acotado no localiza respuesta, usa `SIN ANTECEDENTE LOCALIZADO`.
   Nunca lo conviertas en «no existe»: declara términos, fuentes, exclusiones y lo
   no examinado. No ejecutes pruebas ni builds para suplir documentación ausente;
   si hicieran falta, quedan como comprobaciones pendientes.

## Salida

```
CONSULTA: <pregunta concreta, sin ampliar>
TÉRMINOS BUSCADOS: <términos del usuario y sinónimos, distinguidos>
DOCUMENTOS RELEVANTES: <documento y apartado de cada fuente usada>
RESPUESTA LOCALIZADA: <respuesta documental, con ancla por documento y apartado en cada afirmación>
ANTECEDENTE: EXISTE | PARCIAL | AMBIGUO | SIN ANTECEDENTE LOCALIZADO
NO EXAMINADO: <raíces, documentos, apartados y fuentes excluidos o no alcanzados>
COMPROBACIONES PENDIENTES: <verificación de código, pruebas o builds no realizados, si aplica>
```

`EXISTE` significa que la documentación localizada responde a la consulta;
`PARCIAL`, que solo responde una parte; `AMBIGUO`, que hay referentes distintos
sin criterio documental suficiente; `SIN ANTECEDENTE LOCALIZADO`, que el recorrido
declarado no encontró respuesta. Marca exactamente uno.

## Parada

Para si faltan consulta o raíces, aparece ambigüedad no resuelta por las fuentes,
se alcanza el tope de lectura o haría falta ampliar el corpus. Devuelve el estado
parcial con anclas y límites; no continues con exploración libre.
