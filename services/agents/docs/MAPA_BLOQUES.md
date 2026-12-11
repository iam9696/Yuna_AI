# MAPA DE BLOQUES

> **Qué es.** Un marco vacío-por-diseño donde se depositan los hallazgos de los agentes externos, ordenado
> por **bloque** (entidad estructural del sistema). Hermano por bloques del índice de nombres,
> que ordena por palabra.
>
> **Qué NO es.** Ni auditoría, ni informe, ni dictamen. No lleva narrativa, ni historia de Hitos, ni
> «construido el X por Y», ni recomendaciones. Si una entrada necesita explicación, la explicación va a
> otro documento y aquí queda la línea.

## Eje: bloques, nunca hilos

- **Nodo / bloque** = qué entidad (Macro, Orquestador, Cadenas, Runtime, Registry…). Intemporal.
- **Hilo** = una corrida concreta (`bookRunId` / `chapterId` / `trackId` / `stepId` + cuándo). Temporal.

Todo va bajo su bloque. Nada se ordena por corrida, capítulo ni fase. **Una sección no mezcla jamás dos
bloques.** Un artefacto que cruza dos bloques vive en el que lo POSEE y anota el otro como destino dentro
de su propia línea — nunca se duplica la entrada.

Criterio de posesión, fijado aquí para no volver a decidirlo: **posee quien escribe**. Excepción única y
declarada: los ficheros que residen dentro de `apps/<proyecto>/`, `backup/<proyecto>/` o
`data/<proyecto>/` viven en su bloque de árbol (20, 21, 22) y nombran a su productor dentro de la línea.
Así los bloques de código quedan de símbolos y los de árbol quedan de ficheros.

> Estos bloques son nodos estructurales del árbol, no entidades de comportamiento que crucen carpetas.
> Van numerados, no con letra.

## Forma de la entrada

```
<Nombre> -> <productor> > <vía> > [intermediario, ...] > <consumidor final>   [dirección] [procedencia]
```

El daño no vive en los extremos. El productor suele emitir bien y el consumidor final suele manejar bien
lo que recibe; lo que rompe es la pieza que ni produce ni consume: **transforma**. Un intermediario es a
la vez consumidor y emisor, y por eso la ausencia se le cae entre las manos sin que nadie lo note — el de
arriba cree que la entregó y el de abajo cree que nunca vino. Una forma de dos extremos esconde justo ahí.

- **dirección**: `-->` unidireccional · `<-->` bidireccional · `SIN LECTOR` (se emite y nadie lo lee) ·
  `SIN EMISOR` (se lee algo que nadie produce) · `SIN DISPARADOR` (emisor y lector existen, y ningún llamador
  le da la entrada que lo activa).
- **vía**: `core` · `book` · `macro` · `CLI` · `HTTP` · `todas` · `-` (ninguna).
- **intermediarios**: los que están en medio, en orden de recorrido, separados por coma, cada uno con su
  ancla por símbolo. El que **transforma** el dato —recorta, reescribe, colapsa, decide— lo dice en la
  misma línea: `TRANSFORMA` detrás de su ancla. Sin esa marca se lee «lo pasa sin tocarlo»; si eso no se
  comprobó, `SIN VERIFICAR` detrás de ese intermediario, no del hueco entero. Los corchetes del esquema
  marcan el hueco; no se escriben.
- **segunda dirección o matiz**: línea indentada justo debajo, con su propia marca. Nunca en otra sección.
- **ancla por símbolo**: `<ruta-al-fichero>::<símbolo>`. **Nunca `fichero.ts:123`**.
- **procedencia**: `[CODE_VERIFIED]` = comprobado leyendo el código fuente (no ejecutando la suite) ·
  `[EXTRACTED]` = lo afirma un informe y no está verificado aquí. **Nunca las dos en la misma línea.**
  La base contra la que se verificó cada línea la guarda git, no este fichero.
- **la ausencia se conserva**: un consumidor desconocido se escribe `SIN LECTOR`, `PENDIENTE` o
  `SIN VERIFICAR` en seco. Nunca se omite y nunca se rellena a ojo. La marca de procedencia cubre lo
  afirmado; el hueco declara lo que no se comprobó y queda fuera de esa cobertura.
- **un intermediario sin declarar es un hueco como cualquier otro**: si no sabes qué hay en medio, no
  sabes si la ausencia llegó entera. Sin mirar, `SIN VERIFICAR` en el hueco; comprobado que no hay nadie
  en medio, `-` (el mismo `-` de la vía). **Una línea de tres campos es de las escritas antes de esta
  norma: cuenta como no examinada, nunca como directa.** El formato aplica a lo que llegue y a lo que se
  corrija; las entradas viejas se completan cuando vuelva su lista de corrección, no antes.

## Índice de bloques
| # | Bloque | Ámbito | Capa |
|---|---|---|---|
| 1 | Coordinación entre cadenas — macro/ | X | `MACRO` |
| 2 | Orquestador Book | X | `MIXTO` |
| 3 | Cadenas | X | `SUSTRATO` |
| 4 | Runtime — ejecución de la cadena | X | `PARA_CADENA` |
| 5 | Ensamblaje | X | `MIXTO` |
| 6 | Registro | X | `SUSTRATO` |
| 7 | Parseo y validación | X | `MIXTO` |
| 8 | Prompts | X | `PARA_CADENA` |
| 9 | Config | X | `MIXTO` |
| 10 | Proveedores | X | `SUSTRATO` |
| 11 | Interfaces | X | `-` |
| 12 | Runners — Capa 2 | X | `-` |
| 13 | Techo de gasto | X | `ENTRE_CADENAS` |
| 14 | Lectura y telemetría | X | `SUSTRATO` |
| 15 | Percepción semántica | X | `SUSTRATO` |
| 16 | Entradas externas | X | `SUSTRATO` |
| 17 | Harness | X | `SUSTRATO` |
| 18 | Primitivas | X | `SUSTRATO` |
| 19 | Utilidades | X | `-` |
| 20 | Workspace | X | `-` |
| 21 | Estado de cadena | X | `-` |
| 22 | Datos de pipeline | X | `-` |

---

## BLOQUE 1 — COORDINACIÓN ENTRE CADENAS (macro/)

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   SIN VERIFICAR [CODE_VERIFIED]
X -> X > X > X   TRANSFORMA --> [CODE_VERIFIED]
  X -> X > X > X   SIN EMISOR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   PENDIENTE [EXTRACTED]

---

## BLOQUE 2 — ORQUESTADOR BOOK

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   <--> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   <--> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   [EXTRACTED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   PENDIENTE [EXTRACTED]
  X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   --> [EXTRACTED]
  X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   SIN LECTOR [EXTRACTED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   SIN VERIFICAR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   <--> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   <--> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   SIN LECTOR [CODE_VERIFIED]
X -> X > X > X   SIN EMISOR [EXTRACTED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   TRANSFORMA --> [CODE_VERIFIED]
X -> X > X > X   TRANSFORMA --> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   TRANSFORMA --> [CODE_VERIFIED]
X -> X > X > X   TRANSFORMA --> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   SIN LECTOR [CODE_VERIFIED]
X -> X > X > X   TRANSFORMA --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   SIN LECTOR [CODE_VERIFIED]

---

## BLOQUE 3 — CADENAS

> Ámbito: X.
> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   SIN EMISOR [CODE_VERIFIED]
X -> X > X > X   PENDIENTE [CODE_VERIFIED]

---

## BLOQUE 4 — RUNTIME (EJECUCIÓN DE LA CADENA)

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   SIN LECTOR [EXTRACTED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   SIN LECTOR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   SIN EMISOR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   TRANSFORMA --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   <--> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]

---

## BLOQUE 5 — ENSAMBLAJE

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   PENDIENTE SIN EMISOR [EXTRACTED]

---

## BLOQUE 6 — REGISTRO

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   <--> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]

---

## BLOQUE 7 — PARSEO Y VALIDACIÓN

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [EXTRACTED]
  X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]

---

## BLOQUE 8 — PROMPTS

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   SIN LECTOR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   SIN LECTOR [CODE_VERIFIED]
X -> X > X > X   PENDIENTE [CODE_VERIFIED]
X -> X > X > X   --> [EXTRACTED]

---

## BLOQUE 9 — CONFIG

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   SIN DISPARADOR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   TRANSFORMA --> [CODE_VERIFIED]

---

## BLOQUE 10 — PROVEEDORES

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   SIN LECTOR [EXTRACTED]
X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   SIN LECTOR [CODE_VERIFIED]
X -> X > X > X   SIN VERIFICAR [EXTRACTED]

---

## BLOQUE 11 — INTERFACES

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   <--> [CODE_VERIFIED]
X -> X > X > X   <--> [CODE_VERIFIED]
X -> X > X > X   <--> [CODE_VERIFIED]
X -> X > X > X   SIN LECTOR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]

---

## BLOQUE 12 — RUNNERS (CAPA 2)

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   TRANSFORMA --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]

---

## BLOQUE 13 — TECHO DE GASTO

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   [CODE_VERIFIED]

---

## BLOQUE 14 — LECTURA Y TELEMETRÍA

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   SIN EMISOR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   PENDIENTE SIN EMISOR [CODE_VERIFIED]

---

## BLOQUE 15 — PERCEPCIÓN SEMÁNTICA

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   SIN VERIFICAR [CODE_VERIFIED]
X -> X > X > X   SIN LECTOR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]

---

## BLOQUE 16 — ENTRADAS EXTERNAS

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]

---

## BLOQUE 17 — HARNESS

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   SIN LECTOR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   SIN VERIFICAR [EXTRACTED]
X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]

---

## BLOQUE 18 — PRIMITIVAS

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   SIN LECTOR [CODE_VERIFIED]

---

## BLOQUE 19 — UTILIDADES

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]

---

## BLOQUE 20 — WORKSPACE

> Ámbito: X.

X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   SIN EMISOR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   SIN LECTOR [EXTRACTED]

---

## BLOQUE 21 — ESTADO DE CADENA

> Ámbito: X.
> Ámbito: X.
> Ámbito: X.

X -> X > X > X   SIN EMISOR [CODE_VERIFIED]

---

## BLOQUE 22 — DATOS DE PIPELINE

> Ámbito: X.
> Ámbito: X.

X -> X > X > X   <--> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   <--> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   SIN LECTOR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   SIN LECTOR [CODE_VERIFIED]
X -> X > X > X   <--> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   <--> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   SIN LECTOR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   <--> [CODE_VERIFIED]
  X -> X > X > X   --> [EXTRACTED]
X -> X > X > X   <--> [CODE_VERIFIED]
X -> X > X > X   <--> [CODE_VERIFIED]
  X -> X > X > X   PENDIENTE SIN LECTOR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   SIN LECTOR [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
  X -> X > X > X   <--> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]
X -> X > X > X   --> [CODE_VERIFIED]

---

## Cómo se rellena esto

1. **Primero el bloque, después la línea.** Localiza la entidad que POSEE el artefacto (quien lo escribe;
   si vive en `apps/`, `backup/` o `data/`, su bloque de árbol) y escribe una sola línea ahí. Si el
   hallazgo cruza dos bloques, no lo dupliques: nombra el otro bloque dentro de la propia línea.
2. **Un hallazgo de «X no tiene lector» se escribe con la marca en seco** (`SIN LECTOR` / `SIN EMISOR`),
   nunca borrando la entrada. Un hueco declarado vale más que una casilla rellenada a ojo.
3. **Lo que llega de un informe entra como `[EXTRACTED]` y se queda así** hasta que alguien lo reverifique
   contra el árbol; entonces se reescribe la línea entera como `[CODE_VERIFIED]`. Nunca las dos marcas
   juntas: si el informe afirma más de lo verificado, el exceso va en línea indentada con su propia marca.
4. **Lo que no cabe en una línea no va aquí.** El desglose técnico va al registro de decisiones de su zona,
   la deuda al contrato del módulo dueño y el vocabulario al índice de nombres. Este fichero solo gana o pierde líneas.
