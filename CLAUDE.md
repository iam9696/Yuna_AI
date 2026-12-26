# Reglas del repositorio

Valen para cualquier sesión que toque este árbol. Las reglas de un módulo viven en el `CLAUDE.md` de
su carpeta y no se repiten aquí.

## Dos zonas

- **El LLM genera contenido; el código determinista valida, gobierna el estado, persiste y decide las
  transiciones.** Nada que produce el LLM se convierte en estado sin pasar por un filtro determinista,
  y ningún filtro se debilita ni se sustituye por el juicio de un modelo para que algo pase.
  *Coste:* la autoridad operativa pasa a una zona no reproducible, y un fallo deja de poder
  atribuirse o recuperarse.

## Código

- **El código lleva solo código implementado.** Cero comentarios, guías o referencias a documentos,
  hitos, encargos o fechas, tampoco dentro de cadenas. Única excepción: directivas de herramienta
  (`@ts-expect-error`, `eslint-disable`, `/// <reference>`). *Coste:* la referencia caduca en
  silencio y el siguiente agente la lee como regla vigente.
- **Las reglas de un módulo van a su `CLAUDE.md`; las resoluciones y su porqué (qué se eligió, frente
  a qué y por qué) van a la documentación interna**, nunca al código ni a un
  `CLAUDE.md`. El registro del trabajo (tramos, ramas, conteos de pruebas, lo entregado) no va a ningún
  documento: lo lleva git. *Coste:* lo que se precarga en cada sesión se llena de contexto muerto y las
  reglas vivas dejan de leerse; una bitácora con el registro del trabajo entierra el porqué.
- **La propiedad de un fichero es por su lógica, no por su carpeta.** Un script que mide el engine es
  del dueño del engine aunque viva en `services/agents/scripts/`. *Coste:* el cambio lo hace quien no
  sabe qué se rompe.
- **La lógica nueva va a su sede, no al fichero desde donde se llama.** Un orquestador, un host o una
  raíz de composición (`BookOrchestrator.ts`, `run-via.ts`, `container.ts` y sus semejantes en
  cualquier módulo) solo gana la llamada. Lo que decide, compone o calcula vive en el módulo de su
  responsabilidad y, si no existe, se crea junto a sus hermanos. En el orquestador solo queda lo que es
  suyo de verdad: el orden de las etapas y el paso de una a otra. Un encargo que deja tocar uno de esos
  ficheros nombra en su conjunto de escritura el módulo donde va la lógica. *Coste:* el fichero que
  llama acaba con la lógica de todos, cada limpieza se deshace en pocas semanas y el siguiente cambio no
  sabe qué pieza es de quién.
- **Las rutas del framework y de los proyectos se resuelven con `FrameworkPaths` («paths» (core)),
  nunca a mano ni contra el directorio de trabajo.** `FrameworkPaths.data()` colapsa la cadena `core`
  en la raíz del proyecto y rechaza un proyecto vacío. *Coste:* una ruta armada a mano escribe en una
  carpeta que el runtime no consulta, o en otra distinta según desde dónde se lance.
- **El typecheck se lanza con el binario local: `./node_modules/.bin/tsc -p tsconfig.json`** (y `-v` antes
  para ver la versión), nunca `npx tsc` ni `bun x tsc`. *Coste:* sin `typescript` instalado, `npx`/`bun x`
  descargan el paquete npm `tsc`, que no es el compilador, y dan 0 errores falsos.

## Proyectos objetivo y estado de ejecución

- **El proyecto objetivo vive en `apps/<proyecto>/`: lo escribe la cadena, no se toca a mano y no es
  estado del framework.** *Coste:* un cambio a mano no tiene corrida que lo atribuya ni historial de
  nodos desde el que revertirlo; un fichero del framework guardado ahí se mezcla con el producto.
- **`data/<proyecto>/` y `backup/<proyecto>/` son estado de ejecución que escribe la cadena; no se
  editan a mano.** *Coste:* la corrida siguiente, o la reanudación, parte de un estado que ninguna
  transición produjo.
